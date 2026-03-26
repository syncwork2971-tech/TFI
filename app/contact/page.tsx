'use client';

import { useState } from 'react';
import { siteConfig } from '@/lib/site.config';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, CheckCircle } from 'lucide-react';

const SocialIcon = ({ platform }: { platform: string }) => {
  switch (platform.toLowerCase()) {
    case 'facebook': return <Facebook size={20} />;
    case 'instagram': return <Instagram size={20} />;
    case 'twitter': return <Twitter size={20} />;
    case 'youtube': return <Youtube size={20} />;
    default: return <span className="font-accent text-sm tracking-wider uppercase">{platform.slice(0, 2)}</span>;
  }
};

export default function ContactPage() {
  const { contact } = siteConfig;
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      subject: formData.get('subject') as string,
      message: formData.get('message') as string,
      website: formData.get('website') as string, // honeypot
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitted(true);
        form.reset();
      } else {
        setError(data.error || 'Failed to send. Please try again or email us directly.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <h1 className="font-display font-bold text-4xl md:text-6xl text-white mb-6 uppercase tracking-widest">
            Contact Us
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Have questions about auditions, sponsorships, or the event timeline? Reach out to the Trend Fusion India team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <div className="space-y-12">
            <h2 className="font-display text-3xl text-gold uppercase tracking-widest">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded bg-surface border border-gold/20 flex items-center justify-center shrink-0">
                  <Phone className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-accent tracking-widest text-muted text-sm mb-1 uppercase">Phone</h4>
                  <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="text-white text-xl hover:text-gold transition-colors font-light">
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded bg-surface border border-gold/20 flex items-center justify-center shrink-0">
                  <Mail className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-accent tracking-widest text-muted text-sm mb-1 uppercase">Email</h4>
                  <a href={`mailto:${contact.email}`} className="text-white text-xl hover:text-gold transition-colors font-light">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded bg-surface border border-gold/20 flex items-center justify-center shrink-0">
                  <MapPin className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-accent tracking-widest text-muted text-sm mb-1 uppercase">Office</h4>
                  <address className="text-white text-xl font-light not-italic leading-relaxed opacity-90">
                    {contact.address}
                  </address>
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t border-border">
              <h4 className="font-accent tracking-widest text-muted text-sm mb-6 uppercase">Follow our journey</h4>
              <div className="flex gap-4">
                {Object.entries(siteConfig.footer.socialLinks).map(([platform, url]) => (
                  <a 
                    key={platform} 
                    href={url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-gold/20 hover:border-gold hover:bg-gold/5 flex items-center justify-center text-gold transition-all"
                  >
                    <SocialIcon platform={platform} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-surface border border-gold/10 p-8 rounded shadow-2xl h-fit">
            <h3 className="font-display text-2xl text-white mb-8 border-b border-border pb-4">Drop a Message</h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <CheckCircle size={64} color="#D4AF37" />
                <h4 className="font-display text-2xl text-gold uppercase tracking-wider">Message Sent!</h4>
                <p className="text-muted">Our team will get back to you shortly.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm font-accent text-gold/70 hover:text-gold underline tracking-wider"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Honeypot */}
                <input type="text" name="website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-sm">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-accent tracking-wider text-muted uppercase">First Name</label>
                    <input type="text" name="firstName" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-accent tracking-wider text-muted uppercase">Last Name</label>
                    <input type="text" name="lastName" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-accent tracking-wider text-muted uppercase">Email Address</label>
                  <input type="email" name="email" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-accent tracking-wider text-muted uppercase">Subject</label>
                  <select name="subject" className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors appearance-none">
                    <option value="Sponsorship">Sponsorship Inquiry</option>
                    <option value="Participation">Participation Details</option>
                    <option value="Media">Media / Press</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-accent tracking-wider text-muted uppercase">Message</label>
                  <textarea name="message" rows={5} className="w-full bg-background border border-border p-3 rounded text-white focus:outline-none focus:border-gold transition-colors resize-none" required></textarea>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold text-black font-accent py-4 rounded font-bold tracking-widest hover:bg-gold-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'SENDING...' : 'SEND MESSAGE'}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Map */}
        <div className="mt-20 border-t border-border/30 pt-16">
          <div className="rounded overflow-hidden shadow-2xl border border-gold/10">
            <iframe 
              src={contact.mapEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15225.5604168037!2d78.43577785!3d17.4338421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90cbb1739c9f%3A0x67c0f1665a3c1094!2sBanjara%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"} 
              width="100%" 
              height="450" 
              style={{ border: 0, borderRadius: '8px' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
