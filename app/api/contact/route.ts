import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { appendToSheet } from '@/lib/sheets'
import { z } from 'zod'

const resend = new Resend(process.env.RESEND_API_KEY)

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(1),
  website: z.string().max(0).optional(), // honeypot
})

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // Honeypot
    if (body.website) {
      return NextResponse.json({ success: true }) // silent drop
    }

    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
    }

    const { firstName, lastName, email, subject, message } = parsed.data
    const fullName = `${firstName} ${lastName ?? ''}`.trim()

    const backgroundTasks: Promise<unknown>[] = []

    // Background task: Send email via Resend
    if (process.env.RESEND_API_KEY && !process.env.RESEND_API_KEY.includes('placeholder')) {
      backgroundTasks.push(
        resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL!,
          to: process.env.ADMIN_NOTIFY_EMAIL!,
          replyTo: email,
          subject: `Contact Form: ${subject} — from ${fullName}`,
          html: `
            <div style="font-family:sans-serif;padding:24px;max-width:600px">
              <h2 style="color:#D4AF37;border-bottom:2px solid #D4AF37;padding-bottom:8px">
                New Contact Form Submission
              </h2>
              <table style="width:100%;border-collapse:collapse;margin-top:16px">
                <tr><td style="color:#666;padding:8px 0;width:120px">Name</td><td><strong>${fullName}</strong></td></tr>
                <tr><td style="color:#666;padding:8px 0">Email</td><td><a href="mailto:${email}">${email}</a></td></tr>
                <tr><td style="color:#666;padding:8px 0">Subject</td><td>${subject}</td></tr>
              </table>
              <div style="margin-top:16px;padding:16px;background:#f5f5f5;border-radius:4px;white-space:pre-wrap">
                ${message.replace(/</g, '&lt;').replace(/>/g, '&gt;')}
              </div>
              <p style="color:#999;font-size:12px;margin-top:16px">
                Reply directly to this email to respond to ${fullName}.
              </p>
            </div>
          `,
        }).catch(err => console.error('Contact email error:', err))
      )
    }

    // Background task: log to Google Sheets
    backgroundTasks.push(
      appendToSheet({
        _sheetTab: 'Contact',
        name: fullName,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString(),
      }).catch(err => console.error('Contact sheets error:', err))
    )

    // Await all tasks concurrently to ensure Vercel doesn't kill them
    await Promise.allSettled(backgroundTasks)

    // Respond immediately after background tasks finish
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
