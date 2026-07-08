'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function MagicLinkForm({ initialError }: { initialError?: string }) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(initialError || '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/request-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to verify credentials')
      }

      // Refresh the page so the Server Component reads the new cookie and renders the dashboard
      router.refresh()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-border p-8 rounded shadow-2xl space-y-6">
      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-sm text-center">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <label className="text-sm font-accent tracking-wider text-muted uppercase block font-semibold">Registered Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. yourname@example.com"
          className="w-full bg-background border border-border p-4 rounded text-white focus:outline-none focus:border-gold transition-colors text-lg"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-accent tracking-wider text-muted uppercase block font-semibold">Registered Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 9876543210"
          pattern="[6-9][0-9]{9}"
          title="Enter valid 10-digit Indian mobile number"
          className="w-full bg-background border border-border p-4 rounded text-white focus:outline-none focus:border-gold transition-colors text-lg"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading || !email || !phone}
        className="w-full bg-gold text-black font-accent py-4 rounded font-bold tracking-widest hover:bg-gold-light transition-colors hover:scale-[1.02] shadow-[0_0_15px_rgba(212,175,55,0.3)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 uppercase"
      >
        {loading ? 'VERIFYING...' : 'VIEW REGISTRATIONS'}
      </button>

      <p className="text-xs text-muted text-center leading-relaxed">
        Verify your identity instantly. Enter the email and 10-digit phone number you provided during registration.
      </p>
    </form>
  )
}
