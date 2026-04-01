'use client';

import { siteConfig } from '@/lib/site.config';
import StatsBar from '@/components/home/StatsBar';
import LogoStrip from '@/components/shared/LogoStrip';
import { useRegistration } from '@/components/registration/RegistrationContext';

export default function AboutPage() {
  const { about } = siteConfig;
  const { openModal } = useRegistration();

  return (
    <main className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-50" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-bold font-accent tracking-widest mb-6">
            {about.badgeText}
          </div>
          <h1 className="font-display font-bold text-3xl md:text-7xl text-white mb-4 uppercase tracking-wider">
            {about.heading}
          </h1>
          <p className="font-accent text-lg md:text-2xl text-gold-light tracking-wide max-w-3xl mx-auto px-2">
            {about.subheading}
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 bg-surface border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-8 text-center uppercase tracking-widest">
              The Brand Story
            </h2>
            <div className="w-full bg-background border border-border p-8 md:p-12 rounded shadow-2xl">
              <p className="text-muted text-lg md:text-xl leading-relaxed text-center font-light mb-8">
                {about.body}
              </p>
              <div className="flex flex-col items-center justify-center p-6 border-t border-border mt-8">
                <span className="font-display font-bold text-5xl md:text-6xl text-white/10 uppercase tracking-[0.5em] select-none">
                  TFI
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsBar />

      {/* Mission & Vision */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-surface border border-gold/20 p-10 rounded relative overflow-hidden group hover:border-gold/50 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-[100px] pointer-events-none" />
              <h3 className="font-display text-3xl text-gold mb-4 uppercase tracking-widest">Our Vision</h3>
              <p className="text-muted leading-relaxed relative z-10 text-lg">
                To discover, groom, and promote India&apos;s hidden talent by providing a professional national stage, ensuring every participant gets equal opportunity to shine, connect, and launch their careers in fashion, entertainment, and business.
              </p>
            </div>
            <div className="bg-surface border border-gold/20 p-10 rounded relative overflow-hidden group hover:border-gold/50 transition-colors">
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/5 rounded-tr-[100px] pointer-events-none" />
              <h3 className="font-display text-3xl text-gold mb-4 uppercase tracking-widest">Our Mission</h3>
              <p className="text-muted leading-relaxed relative z-10 text-lg">
                To create the most prestigious, transparent, and opportunity-rich competition platforms across India. We aim to bridge the gap between aspiring talent and industry leaders, fostering growth, confidence, and real-world success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Media Partners & Sponsors combined directly in page */}
      {siteConfig.mediaPartners.enabled && (
        <div className="py-12 bg-surface-2 border-y border-border">
          <div className="container mx-auto px-4 mb-4 text-center">
            <h4 className="font-accent tracking-widest text-gold text-sm uppercase">Official Media Partners</h4>
          </div>
          <LogoStrip items={siteConfig.mediaPartners.items} speed="normal" />
        </div>
      )}
      {siteConfig.sponsors.enabled && (
        <div className="py-12 bg-background">
          <div className="container mx-auto px-4 mb-4 text-center">
            <h4 className="font-accent tracking-widest text-gold text-sm uppercase">Our Sponsors</h4>
          </div>
          <LogoStrip 
            items={siteConfig.sponsors.items} 
            isStatic={true}
            noFade={true}
          />
        </div>
      )}

      {/* Registration CTA */}
      <section className="py-20 bg-surface border-t border-border">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="font-display font-bold text-2xl md:text-4xl text-white mb-4 uppercase tracking-widest">
            Join the Legacy
          </h2>
          <p className="text-muted text-base mb-8">
            Take the first step towards your dreams. Registrations for the upcoming season are now open.
          </p>
          <button 
            onClick={() => openModal()}
            className="inline-block bg-gold text-black font-accent tracking-widest font-bold py-3.5 px-10 rounded hover:bg-gold-light transition-colors text-base shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:scale-105"
          >
            REGISTER NOW
          </button>
        </div>
      </section>

    </main>
  );
}
