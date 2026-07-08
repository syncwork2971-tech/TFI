import { NextResponse } from 'next/server'
import crypto from 'crypto'
import Razorpay from 'razorpay'
import { adminDb } from '@/lib/firebase-admin'
import { sendConfirmationEmail, sendAdminNotification } from '@/lib/resend'
import { appendToSheet } from '@/lib/sheets'
import { z } from 'zod'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
})

const schema = z.object({
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data

    // CRITICAL — verify signature before doing anything
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: 'Payment verification failed' }, { status: 400 })
    }

    // Get order details from Razorpay
    const order = await razorpay.orders.fetch(razorpay_order_id)
    const notes = order.notes as Record<string, string>

    const name = `${notes.firstName} ${notes.lastName}`
    const amountDisplay = `₹${(Number(order.amount) / 100).toLocaleString('en-IN')}`

    const registration = {
      firstName: notes.firstName || '',
      lastName: notes.lastName || '',
      name,
      email: notes.email || '',
      phone: notes.phone || '',
      gender: notes.gender || '',
      age: notes.age || '',
      city: notes.city || '',
      citySlug: notes.citySlug || '',
      category: notes.category || '',
      categorySlug: notes.categorySlug || '',
      kidName: notes.kidName || null,
      kidAge: notes.kidAge || null,
      kidGender: notes.kidGender || null,
      companyName: notes.companyName || null,
      weight: notes.weight || null,
      amount: Number(order.amount) || 0,
      amountDisplay,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      status: 'paid',
      createdAt: new Date(),
    }

    // Save to Firestore ONLY if the keys exist and Firebase initialized successfully
    if (process.env.FIREBASE_PROJECT_ID && adminDb) {
      try {
        await adminDb.collection('registrations').add(registration)
      } catch (err) {
         console.error('Firebase save error:', err);
         // Don't fail the payment if DB fails temporarily
      }
    }

    // In Vercel serverless, we MUST await these, otherwise the function dies immediately
    // and the emails/sheets never send. We use Promise.allSettled to run them concurrently.
    const backgroundTasks: Promise<unknown>[] = []

    if (process.env.RESEND_API_KEY && !process.env.RESEND_API_KEY.includes('placeholder')) {
        backgroundTasks.push(
          sendConfirmationEmail({
            name,
            email: notes.email,
            category: notes.category,
            city: notes.city,
            amountDisplay,
            razorpayPaymentId: razorpay_payment_id,
          }).catch(err => console.error('Email error:', err))
        )

        backgroundTasks.push(
          sendAdminNotification(registration).catch(err => console.error('Admin email error:', err))
        )
    }
    
    backgroundTasks.push(
      appendToSheet(registration).catch(err => console.error('Sheets error:', err))
    )

    await Promise.allSettled(backgroundTasks)

    return NextResponse.json({
      success: true,
      name,
      category: notes.category,
      city: notes.city,
      paymentId: razorpay_payment_id,
      amount: amountDisplay,
    })
  } catch (error) {
    console.error('Verify payment error:', error)
    return NextResponse.json({ error: 'Payment verification failed' }, { status: 500 })
  }
}
