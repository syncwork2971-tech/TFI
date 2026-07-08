'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { siteConfig } from '@/lib/site.config';
import { useRegistration } from './RegistrationContext';

interface InlineRegFormProps {
  defaultCategorySlug?: string;
  defaultCitySlug?: string;
}

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

export default function InlineRegForm({ defaultCategorySlug = '', defaultCitySlug = '' }: InlineRegFormProps) {
  const router = useRouter();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { closeModal } = useRegistration();

  const [category, setCategory] = useState(defaultCategorySlug);
  const [city, setCity] = useState(defaultCitySlug);
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const activeCategories = siteConfig.categories.filter(c => c.active);
  const activeCities = siteConfig.cities.filter(c => c.active);

  const selectedCategoryConfig = siteConfig.categories.find(c => c.slug === category);
  const priceDisplay = selectedCategoryConfig
    ? `₹${(selectedCategoryConfig.price / 100).toLocaleString('en-IN')}`
    : null;

  const isJunior = category === 'tfi-junior';
  const isBusiness = category === 'business-excellence';
  const isBestPhysique = category === 'best-physique';

  const loadRazorpay = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) { resolve(true); return; }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      const payload = {
        firstName: formData.get('firstName') as string,
        lastName: formData.get('lastName') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        // For TFI Junior, gender & age belong to the child — sent separately as kidGender/kidAge
        gender: isJunior ? undefined : formData.get('gender') as string,
        age: isJunior ? undefined : formData.get('age') as string,
        category,
        city,
        website: formData.get('website') as string,
        // TFI Junior
        kidName: formData.get('kidName') as string || undefined,
        kidAge: formData.get('kidAge') as string || undefined,
        kidGender: formData.get('kidGender') as string || undefined,
        // Business Excellence
        companyName: formData.get('companyName') as string || undefined,
        // Best Physique
        weight: formData.get('weight') as string || undefined,
      };

      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const orderData = await orderRes.json();

      if (!orderRes.ok) {
        setError(orderData.error || 'Failed to create order. Please try again.');
        setLoading(false);
        return;
      }

      const loaded = await loadRazorpay();
      if (!loaded) {
        setError('Failed to load payment gateway. Check your internet connection.');
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        order_id: orderData.orderId,
        name: 'Trend Fusion India',
        description: selectedCategoryConfig?.title ?? 'Registration',
        image: '/Logo_TFI.png',
        theme: { color: '#D4AF37' },
        prefill: {
          name: `${payload.firstName} ${payload.lastName}`,
          email: payload.email,
          contact: payload.phone,
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          });

          const verifyData = await verifyRes.json();

          if (verifyRes.ok && verifyData.success) {
            // Close the modal so the global overlay goes away, then route.
            closeModal();
            router.push(
              `/thank-you?name=${encodeURIComponent(verifyData.name)}&category=${encodeURIComponent(verifyData.category)}&city=${encodeURIComponent(verifyData.city)}&paymentId=${verifyData.paymentId}&amount=${encodeURIComponent(verifyData.amount)}`
            );
          } else {
            setError('Payment verification failed. Contact support with your payment ID: ' + response.razorpay_payment_id);
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      });

      rzp.open();

    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center cursor-not-allowed">
          <div className="w-12 h-12 border-4 border-gold/30 border-t-gold rounded-full animate-spin mb-4"></div>
          <h2 className="text-xl font-accent text-gold uppercase tracking-widest animate-pulse">Processing Payment</h2>
          <p className="text-muted mt-2 text-sm">Please do not close or refresh this page...</p>
        </div>
      )}
      <div className="bg-surface border border-gold/20 p-8 rounded shadow-2xl relative overflow-hidden h-fit">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-[100px] pointer-events-none" />
        <h3 className="font-display text-3xl text-gold mb-6 uppercase tracking-widest border-b border-white/10 pb-4">
          Registration Form
        </h3>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-sm">
            {error}
          </div>
        )}

        {priceDisplay && (
          <div className="mb-6 p-3 bg-gold/10 border border-gold/30 rounded flex items-center justify-between">
            <span className="text-sm font-accent tracking-wider text-muted uppercase">Registration Fee</span>
            <span className="text-xl font-accent text-gold tracking-wider">{priceDisplay}</span>
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Honeypot — hidden from humans, traps bots */}
          <input type="text" name="website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

          {/* ─── Category & City ─── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-accent tracking-wider text-muted uppercase">Category</label>
              {defaultCategorySlug ? (
                <>
                  <input type="hidden" name="category" value={category} />
                  <div className="w-full bg-background border border-gold/40 p-3 rounded text-gold flex items-center gap-2">
                    <span className="text-gold/60">🔒</span>
                    {selectedCategoryConfig?.title ?? category}
                  </div>
                </>
              ) : (
                <select name="category" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors appearance-none" required>
                  <option value="" disabled>Select Category</option>
                  {activeCategories.map(c => (
                    <option key={c.slug} value={c.slug}>{c.title}</option>
                  ))}
                </select>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-accent tracking-wider text-muted uppercase">Audition City</label>
              {defaultCitySlug ? (
                <>
                  <input type="hidden" name="city" value={city} />
                  <div className="w-full bg-background border border-gold/40 p-3 rounded text-gold flex items-center gap-2">
                    <span className="text-gold/60">🔒</span>
                    {activeCities.find(c => c.slug === city)?.name ?? city}
                  </div>
                </>
              ) : (
                <select name="city" value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors appearance-none" required>
                  <option value="" disabled>Select City</option>
                  {activeCities.map(c => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* ─── TFI JUNIOR: Child's details FIRST, clearly separated ─── */}
          {isJunior && (
            <div className="p-5 border border-gold/40 bg-gold/5 rounded space-y-4">
              <p className="text-gold font-accent text-sm uppercase tracking-widest border-b border-gold/20 pb-3">
                👶 Child&apos;s Information
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-accent tracking-wider text-gold uppercase">Child&apos;s Full Name</label>
                  <input
                    type="text"
                    name="kidName"
                    placeholder="Enter child's full name"
                    className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-accent tracking-wider text-gold uppercase">Child&apos;s Age</label>
                  <select name="kidAge" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors appearance-none" required>
                    <option value="" disabled defaultValue="">Select Age (3–16)</option>
                    {Array.from({ length: 14 }, (_, i) => i + 3).map(a => (
                      <option key={a} value={String(a)}>{a} years old</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-accent tracking-wider text-gold uppercase">Child&apos;s Gender</label>
                <select name="kidGender" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors appearance-none" required>
                  <option value="" disabled>Select Child&apos;s Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          )}

          {/* ─── Guardian label separator ─── */}
          {isJunior && (
            <p className="text-muted font-accent text-sm uppercase tracking-widest border-b border-border pb-3">
              👤 Parent / Guardian Details
            </p>
          )}

          {/* ─── Name (guardian name for Junior, participant name for others) ─── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-accent tracking-wider text-muted uppercase">
                {isJunior ? 'Guardian First Name' : 'First Name'}
              </label>
              <input type="text" name="firstName" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-accent tracking-wider text-muted uppercase">
                {isJunior ? 'Guardian Last Name' : 'Last Name'}
              </label>
              <input type="text" name="lastName" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" required />
            </div>
          </div>

          {/* ─── Contact ─── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-accent tracking-wider text-muted uppercase">Email Address</label>
              <input type="email" name="email" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-accent tracking-wider text-muted uppercase">Phone Number</label>
              <input type="tel" name="phone" pattern="[6-9][0-9]{9}" title="Enter valid 10-digit Indian mobile number" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" required />
            </div>
          </div>

          {/* ─── Gender & Age — only for non-Junior categories ─── */}
          {!isJunior && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-accent tracking-wider text-muted uppercase">Gender</label>
                <select name="gender" value={gender} onChange={(e) => setGender(e.target.value)} className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors appearance-none" required>
                  <option value="" disabled>Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-accent tracking-wider text-muted uppercase">Age</label>
                <input type="number" name="age" min="1" max="100" value={age} onChange={(e) => setAge(e.target.value)} className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" required />
              </div>
            </div>
          )}

          {/* ─── Business Excellence: Company Name ─── */}
          {isBusiness && (
            <div className="space-y-2">
              <label className="text-sm font-accent tracking-wider text-muted uppercase">Company Name</label>
              <input type="text" name="companyName" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" required />
            </div>
          )}

          {/* ─── Best Physique: Weight ─── */}
          {isBestPhysique && (
            <div className="space-y-2">
              <label className="text-sm font-accent tracking-wider text-muted uppercase">Weight (in kg)</label>
              <input type="number" name="weight" min="30" max="250" placeholder="e.g. 70" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" required />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gold text-black font-accent py-4 rounded font-bold tracking-widest hover:bg-gold-light transition-colors hover:scale-[1.02] shadow-[0_0_15px_rgba(212,175,55,0.3)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? 'PROCESSING...' : 'PROCEED TO PAYMENT'}
          </button>
        </form>
      </div>
    </>
  );
}
