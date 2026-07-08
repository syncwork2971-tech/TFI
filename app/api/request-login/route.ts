import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { z } from 'zod'
import { checkIsAdminCredentials } from '@/lib/auth'

const schema = z.object({
  email: z.string().email(),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit Indian mobile number'),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Valid email and 10-digit phone number are required' }, { status: 400 })
    }

    const { email, phone } = parsed.data

    if (!adminDb) {
      console.warn("Firebase adminDb not initialized for login");
      return NextResponse.json({ error: 'System maintenance. Try later.' }, { status: 500 })
    }

    const isAdmin = checkIsAdminCredentials(email, phone)

    if (!isAdmin) {
      // Check if a registration exists with this email and phone number
      const snapshot = await adminDb
        .collection('registrations')
        .where('email', '==', email.trim())
        .where('phone', '==', phone.trim())
        .limit(1)
        .get()

      if (snapshot.empty) {
        return NextResponse.json(
          { error: 'No matching registration found with this email and phone number.' },
          { status: 400 }
        )
      }
    }

    // Create response and set session cookie directly
    const res = NextResponse.json({ success: true, message: 'Logged in successfully!' })
    
    res.cookies.set('tfi_session_email', email.trim(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    })

    return res
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ error: 'Failed to authenticate' }, { status: 500 })
  }
}
