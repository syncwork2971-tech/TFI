import { cookies } from 'next/headers'
import crypto from 'crypto'

const SESSION_COOKIE_NAME = 'tfi_session_email'

export function generateSecureToken() {
  return crypto.randomBytes(32).toString('hex')
}

// Just simulating a basic secure cookie session based on email for the "My Registrations" portal.
// A full auth server isn't necessary for this specific use-case.
export async function setSessionCookie(email: string) {
  cookies().set(SESSION_COOKIE_NAME, email, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  })
}

export async function getSessionEmail() {
  return cookies().get(SESSION_COOKIE_NAME)?.value || null
}

export async function clearSessionCookie() {
  cookies().delete(SESSION_COOKIE_NAME)
}

// ─── ADMIN CONFIGURATION (Environment-driven, Server-Side Only) ───
export function checkIsAdmin(email: string) {
  const envEmails = process.env.ADMIN_EMAILS || 'ayaanmalikbboy@gmail.com'
  const adminEmails = envEmails.split(',').map(e => e.trim().toLowerCase())
  return adminEmails.includes(email.trim().toLowerCase())
}

export function checkIsAdminCredentials(email: string, phone: string) {
  const envEmails = process.env.ADMIN_EMAILS || 'ayaanmalikbboy@gmail.com'
  const envPhones = process.env.ADMIN_PHONES || '7095401085'
  
  const adminEmails = envEmails.split(',').map(e => e.trim().toLowerCase())
  const adminPhones = envPhones.split(',').map(p => p.trim())
  
  const index = adminEmails.indexOf(email.trim().toLowerCase())
  return index !== -1 && adminPhones[index] === phone.trim()
}
