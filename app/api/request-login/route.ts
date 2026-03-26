import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { sendMagicLinkEmail } from '@/lib/resend'
import { generateSecureToken } from '@/lib/auth'
import { ratelimit } from '@/lib/upstash'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
})

export async function POST(req: Request) {
  try {
    // strict rate limit (2 requests per 10 min)
    const ip = req.headers.get('x-forwarded-for') ?? '127.0.0.1'
    
    // Fallback if redis is down
    if (ratelimit) {
      const { success } = await ratelimit.limit(`magic_${ip}`)
      if (!success) {
        return NextResponse.json(
          { error: 'Too many requests. Please wait 10 minutes.' },
          { status: 429 }
        )
      }
    }

    const body = await req.json()
    const parsed = schema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 })
    }

    const { email } = parsed.data

    // Check if the email exists in our registrations DB first
    // This prevents sending emails to random people who never registered
    if (adminDb) {
      const snapshot = await adminDb
        .collection('registrations')
        .where('email', '==', email)
        .limit(1)
        .get()

      if (snapshot.empty) {
        // Return 200 to prevent exposing whether an email exists, but DO NOT send email
        return NextResponse.json({ success: true, message: 'If the email exists, a link was sent.' })
      }
    } else {
      console.warn("Firebase adminDb not initialized for Magic Links");
      return NextResponse.json({ error: 'System maintenance. Try later.' }, { status: 500 })
    }

    // Generate token
    const token = generateSecureToken()
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000) // 15 minutes

    // Store in Firestore
    await adminDb.collection('magic_links').add({
      email,
      token,
      expiresAt,
      createdAt: new Date(),
    })

    // Send the email with dynamic origin support for production
    const origin = new URL(req.url).origin
    await sendMagicLinkEmail(email, token, origin)

    return NextResponse.json({ success: true, message: 'Link sent!' })
  } catch (error) {
    console.error('Magic link error:', error)
    return NextResponse.json({ error: 'Failed to request link' }, { status: 500 })
  }
}
