// SERVER ONLY
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendConfirmationEmail(data: {
  name: string
  email: string
  category: string
  city: string
  amountDisplay: string
  razorpayPaymentId: string
}) {
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: data.email,
    subject: `Registration Confirmed — Trend Fusion India`,
    html: `
      <div style="background:#0A0A0A;color:#ffffff;padding:40px;font-family:sans-serif;max-width:600px;margin:0 auto">
        <div style="border-top:3px solid #D4AF37;padding-top:24px;margin-bottom:32px">
          <h1 style="color:#D4AF37;font-size:28px;margin:0">TREND FUSION INDIA</h1>
          <p style="color:#888;margin:4px 0 0">Registration Confirmed</p>
        </div>
        <h2 style="color:#fff;font-size:22px">Dear ${data.name},</h2>
        <p style="color:#ccc;line-height:1.6">
          Your registration for <strong style="color:#D4AF37">${data.category}</strong> 
          in <strong style="color:#D4AF37">${data.city}</strong> is confirmed.
        </p>
        <div style="background:#111;border:1px solid #2A2A2A;border-left:3px solid #D4AF37;padding:20px;margin:24px 0;border-radius:4px">
          <p style="margin:0 0 8px;color:#888;font-size:12px;text-transform:uppercase;letter-spacing:2px">Registration Details</p>
          <table style="width:100%;color:#fff;font-size:14px">
            <tr><td style="color:#888;padding:4px 0">Name</td><td>${data.name}</td></tr>
            <tr><td style="color:#888;padding:4px 0">Category</td><td style="color:#D4AF37">${data.category}</td></tr>
            <tr><td style="color:#888;padding:4px 0">City</td><td>${data.city}</td></tr>
            <tr><td style="color:#888;padding:4px 0">Amount Paid</td><td style="color:#D4AF37">${data.amountDisplay}</td></tr>
            <tr><td style="color:#888;padding:4px 0">Payment ID</td><td style="font-size:12px">${data.razorpayPaymentId}</td></tr>
          </table>
        </div>
        <p style="color:#888;font-size:13px">Keep this email for your records. Our team will reach out with further details.</p>
        <div style="border-top:1px solid #2A2A2A;margin-top:32px;padding-top:16px">
          <p style="color:#555;font-size:12px;margin:0">© 2026 Trend Fusion India. All rights reserved.</p>
        </div>
      </div>
    `,
  })
}

export async function sendAdminNotification(data: Record<string, unknown>) {
  const tableRows = Object.entries(data)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    .filter(([_, value]) => value !== null && value !== '')
    .map(([key, value]) => `
      <tr>
        <td style="padding:12px;border-bottom:1px solid #eee;color:#666;font-weight:600;text-transform:capitalize;width:140px;">
          ${key.replace(/([A-Z])/g, ' $1').trim()}
        </td>
        <td style="padding:12px;border-bottom:1px solid #eee;color:#111;">
          ${value}
        </td>
      </tr>
    `).join('');

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: process.env.ADMIN_NOTIFY_EMAIL!,
    subject: `New Registration — ${data.category} — ${data.name}`,
    html: `
      <div style="font-family:sans-serif;padding:30px;max-width:600px;margin:0 auto;background:#fafafa;border:1px solid #eaeaea;border-radius:8px;">
        <h2 style="color:#D4AF37;border-bottom:2px solid #D4AF37;padding-bottom:12px;margin-top:0;">
          New TFI Registration
        </h2>
        <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:14px;text-align:left;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,0.05);border-radius:6px;overflow:hidden;">
          ${tableRows}
        </table>
        <p style="color:#999;font-size:12px;margin-top:24px;text-align:center;">
          Trend Fusion India Automated Notification system.
        </p>
      </div>
    `,
  })
}

export async function sendMagicLinkEmail(email: string, token: string, baseUrl: string) {
  const verifyLink = `${baseUrl}/api/verify-login?token=${token}`;

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: email,
    subject: `Your Secure Login Link — Trend Fusion India`,
    html: `
      <div style="font-family:sans-serif;padding:40px;max-width:600px;margin:0 auto;background:#0A0A0A;border:1px solid #333;border-top:4px solid #D4AF37;border-radius:8px;text-align:center;">
        <h2 style="color:#D4AF37;margin-top:0;font-size:24px;">Trend Fusion India</h2>
        <p style="color:#ccc;font-size:16px;line-height:1.6;margin-bottom:30px;">
          You requested a secure link to view your registrations. Click the button below to log in directly without a password.
        </p>
        <div style="margin:40px 0;">
          <a href="${verifyLink}" style="background:#D4AF37;color:#000;padding:14px 28px;text-decoration:none;font-weight:bold;border-radius:4px;font-size:15px;text-transform:uppercase;letter-spacing:1px;">
            Access Dashboard
          </a>
        </div>
        <p style="color:#666;font-size:12px;margin-top:40px;">
          This secure link will expire in 15 minutes. If you did not request this, please ignore this email.
        </p>
      </div>
    `,
  })
}
