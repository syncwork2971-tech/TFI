/* eslint-disable @typescript-eslint/no-explicit-any */
import { getSessionEmail, clearSessionCookie, checkIsAdmin } from '@/lib/auth'
import { adminDb } from '@/lib/firebase-admin'
import MagicLinkForm from './MagicLinkForm'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { siteConfig } from '@/lib/site.config'

export default async function MyRegistrationsPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const email = await getSessionEmail()
  const isAdmin = email ? checkIsAdmin(email) : false
  const selectedCategory = searchParams?.category || ''

  // 1. Unauthenticated State: Show the Login Form
  if (!email) {
    return (
      <main className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center">
        <div className="w-full max-w-md">
          <h1 className="text-4xl md:text-5xl font-display text-gold mb-6 text-center uppercase tracking-widest">
            My Registrations
          </h1>
          <p className="text-muted text-center mb-8">
            Enter the email and phone number you used during registration to access your dashboard.
          </p>

          <MagicLinkForm />
        </div>
      </main>
    )
  }

  // 2. Authenticated State: Fetch registrations securely from Firestore
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let registrations: any[] = []
  if (adminDb) {
    let query = adminDb.collection('registrations') as any

    if (!isAdmin) {
      query = query.where('email', '==', email)
    } else if (selectedCategory) {
      query = query.where('categorySlug', '==', selectedCategory)
    }

    const snapshot = await query.get()
    registrations = snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }))

    // Sort manually in memory so we don't crash Firebase by forcing it to build a composite index
    registrations.sort((a: any, b: any) => {
      const timeA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : 0
      const timeB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : 0
      return timeB - timeA
    })
  }

  // Server Action to Logout
  async function logout() {
    'use server'
    await clearSessionCookie()
    redirect('/my-registrations')
  }

  return (
    <main className="min-h-screen pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-display text-gold uppercase tracking-widest mb-2">
            {isAdmin ? 'Admin Dashboard' : 'Your Dashboard'}
          </h1>
          <p className="text-muted">
            Logged in {isAdmin ? 'as Administrator' : 'securely'} as <span className="text-white font-semibold">{email}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          {isAdmin && (
            <form method="GET" action="/my-registrations" className="flex items-center gap-2">
              <select
                name="category"
                defaultValue={selectedCategory}
                className="bg-surface border border-gold/30 text-white p-3 rounded focus:outline-none focus:border-gold font-accent uppercase tracking-wider text-xs"
              >
                <option value="">All Categories</option>
                {siteConfig.categories.map(cat => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.title}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="bg-gold text-black font-accent px-4 py-3 rounded text-xs font-bold tracking-wider uppercase hover:bg-gold-light transition-colors"
              >
                Filter
              </button>
            </form>
          )}
          <form action={logout}>
            <button type="submit" className="text-sm font-accent text-gold/80 hover:text-gold border border-gold/30 hover:border-gold px-4 py-3 rounded transition-colors uppercase tracking-widest">
              Log Out
            </button>
          </form>
        </div>
      </div>

      {registrations.length === 0 ? (
        <div className="bg-surface border border-border p-12 text-center rounded">
          <p className="text-muted mb-6">We couldn&apos;t find any registrations associated with {email}.</p>
          <Link href="/categories" className="inline-block bg-gold text-black font-accent px-8 py-3 rounded font-bold tracking-widest uppercase hover:bg-gold-light transition-colors">
            Register Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {registrations.map(reg => (
            <div key={reg.id} className="bg-surface border border-gold/20 p-6 flex flex-col justify-between rounded relative overflow-hidden group hover:border-gold/50 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-[100px] pointer-events-none group-hover:bg-gold/10 transition-colors" />

              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="inline-block bg-gold/10 text-gold border border-gold/20 px-3 py-1 rounded text-xs font-accent uppercase tracking-widest mb-3">
                    {reg.status === 'paid' ? 'Confirmed' : reg.status}
                  </div>
                  <h3 className="text-2xl font-display text-white mb-1">{reg.name}</h3>
                  <p className="text-gold uppercase tracking-widest text-sm">{reg.category}</p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-accent text-white">{reg.amountDisplay}</div>
                  <div className="text-xs text-muted mt-1">{new Date(reg.createdAt.toDate()).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border mt-auto">
                <div>
                  <div className="text-xs font-accent text-muted uppercase tracking-widest mb-1">City</div>
                  <div className="text-sm text-white">{reg.city}</div>
                </div>
                <div>
                  <div className="text-xs font-accent text-muted uppercase tracking-widest mb-1">Payment ID</div>
                  <div className="text-sm text-white font-mono text-xs">{reg.razorpayPaymentId || 'N/A'}</div>
                </div>
                {reg.kidName && (
                  <div className="col-span-2 pt-2">
                    <div className="text-xs font-accent text-gold uppercase tracking-widest mb-1">Child Details</div>
                    <div className="text-sm text-white">{reg.kidName} ({reg.kidAge} yrs, {reg.kidGender})</div>
                  </div>
                )}
                {reg.weight && (
                  <div className="col-span-2 pt-2">
                    <div className="text-xs font-accent text-gold uppercase tracking-widest mb-1">Weight</div>
                    <div className="text-sm text-white">{reg.weight} kg</div>
                  </div>
                )}
                {isAdmin && (
                  <div className="col-span-2 pt-2 border-t border-white/10 mt-2">
                    <div className="text-xs font-accent text-gold uppercase tracking-widest mb-1">Contact Details (Admin Only)</div>
                    <div className="text-sm text-white">
                      Email: <span className="font-semibold">{reg.email}</span> | Phone: <span className="font-semibold">{reg.phone}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
