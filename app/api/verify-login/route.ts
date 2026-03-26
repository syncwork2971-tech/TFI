import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { setSessionCookie } from '@/lib/auth'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const rawToken = searchParams.get('token')

    if (!rawToken) {
      return NextResponse.redirect(new URL('/my-registrations?error=invalid_token', req.url))
    }

    // Clean token from any trailing characters, whitespace, or copy-paste artifacts
    const token = rawToken.trim().replace(/[^a-f0-9]/gi, '')

    if (!adminDb) {
      return NextResponse.redirect(new URL('/my-registrations?error=system_error', req.url))
    }

    // Find the token
    const snapshot = await adminDb
      .collection('magic_links')
      .where('token', '==', token)
      .limit(1)
      .get()

    if (snapshot.empty) {
      return NextResponse.redirect(new URL('/my-registrations?error=invalid_token', req.url))
    }

    const linkDoc = snapshot.docs[0]
    const linkData = linkDoc.data()

    // Check expiration (Tokens are valid for full 15 minutes to survive email scanners)
    if (new Date() > linkData.expiresAt.toDate()) {
      return NextResponse.redirect(new URL('/my-registrations?error=expired', req.url))
    }

    // Create the redirect response first
    const res = NextResponse.redirect(new URL('/my-registrations', req.url))

    // Explicitly attach the session cookie to the response object to prevent
    // Next.js bugs where cookies().set doesn't reliably persist through redirects
    res.cookies.set('tfi_session_email', linkData.email, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    })

    return res

  } catch (error) {
    console.error('Verify login error:', error)
    return NextResponse.redirect(new URL('/my-registrations?error=system_error', req.url))
  }
}
