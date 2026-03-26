'use client'

import { useState } from 'react'

export default function MagicLinkForm({ initialError }: { initialError?: string }) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(initialError || '')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/request-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to request magic link')
      }

      setSuccess(true)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="bg-gold/10 border border-gold/30 p-8 rounded text-center">
        <div className="text-4xl mb-4">✨</div>
        <h3 className="text-xl font-accent text-gold uppercase tracking-widest mb-2">Check Your Inbox</h3>
        <p className="text-white">
          If <span className="font-semibold text-gold">{email}</span> exists in our system, we&apos;ve sent a magic link to it.
          Click the link in the email to instantly securely view your registrations!
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-border p-8 rounded shadow-2xl space-y-6">
      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-sm text-center">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <label className="text-sm font-accent tracking-wider text-muted uppercase block">Your Registered Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. yourname@example.com"
          className="w-full bg-background border border-border p-4 rounded text-white focus:outline-none focus:border-gold transition-colors text-lg"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading || !email}
        className="w-full bg-gold text-black font-accent py-4 rounded font-bold tracking-widest hover:bg-gold-light transition-colors hover:scale-[1.02] shadow-[0_0_15px_rgba(212,175,55,0.3)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 uppercase"
      >
        {loading ? 'SENDING MAGIC LINK...' : 'SEND MAGIC LINK'}
      </button>

      <p className="text-xs text-muted text-center leading-relaxed">
        For your security, we use passwordless login. A single-use magic link will be sent directly to your inbox.
      </p>
    </form>
  )
}
