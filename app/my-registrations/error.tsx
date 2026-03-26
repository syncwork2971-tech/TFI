'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="min-h-screen pt-32 pb-12 px-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-md bg-surface border border-red-500/20 p-8 rounded shadow-2xl text-center">
        <div className="text-4xl mb-4">⚠️</div>
        <h1 className="text-2xl font-display text-gold mb-4 uppercase tracking-widest">
          Something went wrong
        </h1>
        <p className="text-muted text-sm mb-8">
          We encountered an unexpected error while trying to load your dashboard. 
          Please try again or contact support if the issue persists.
        </p>
        
        <button
          onClick={() => reset()}
          className="bg-gold text-black font-accent py-3 px-8 rounded font-bold tracking-widest hover:bg-gold-light transition-colors uppercase text-sm"
        >
          Try Again
        </button>
      </div>
    </main>
  )
}
