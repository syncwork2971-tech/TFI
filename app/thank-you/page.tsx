'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

function ThankYouContent() {
  const searchParams = useSearchParams();
  
  const name = searchParams.get('name') || 'Guest';
  const category = searchParams.get('category') || 'N/A';
  const city = searchParams.get('city') || 'N/A';
  const paymentId = searchParams.get('paymentId') || 'N/A';
  const amount = searchParams.get('amount') || 'N/A';

  const whatsappText = `I just registered for ${category} at Trend Fusion India!`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="pt-32 pb-24 min-h-[80vh] bg-background flex flex-col items-center justify-center px-4">
      <div className="max-w-xl w-full bg-surface border border-gold/20 p-8 sm:p-12 rounded-lg shadow-2xl relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-[100px] pointer-events-none" />
        
        <div className="flex justify-center mb-6">
          <CheckCircle size={80} color="#D4AF37" className="animate-pulse" />
        </div>
        
        <h1 className="font-display text-4xl md:text-5xl text-gold mb-2 uppercase tracking-widest">
          Registration Confirmed!
        </h1>
        
        <p className="text-muted font-accent mb-8">
          A confirmation email has been sent to your email address.
        </p>

        <div className="bg-[#111] border border-[#2A2A2A] border-l-[3px] border-l-gold p-6 text-left mb-8 rounded">
          <p className="text-muted text-xs uppercase tracking-[2px] mb-4">Registration Details</p>
          <div className="space-y-3">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-muted">Name</span>
              <span className="text-white font-medium">{name}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-muted">Category</span>
              <span className="text-gold font-medium">{category}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-muted">City</span>
              <span className="text-white font-medium">{city}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-muted">Amount Paid</span>
              <span className="text-gold font-medium">{amount}</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-muted">Payment ID</span>
              <span className="text-white text-sm font-mono truncate max-w-[150px] sm:max-w-[200px] text-right">{paymentId}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-green-600 hover:bg-green-500 text-white font-accent py-4 px-6 rounded font-bold tracking-wider transition-colors shadow-lg"
          >
            SHARE ON WHATSAPP
          </a>
          <Link
            href="/categories"
            className="flex-1 bg-transparent border border-gold text-gold hover:bg-gold/10 font-accent py-4 px-6 rounded font-bold tracking-wider transition-colors"
          >
            EXPLORE CATEGORIES
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-32 pb-24 flex items-center justify-center text-gold font-accent">Loading details...</div>}>
      <ThankYouContent />
    </Suspense>
  );
}
