
import { siteConfig } from '@/lib/site.config';
import Link from 'next/link';

export default function AboutPreview() {
  const { about } = siteConfig;

  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Text */}
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-bold font-accent tracking-widest mb-6">
              {about.badgeText}
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
              {about.heading}
            </h2>
            <h3 className="font-body text-lg md:text-2xl text-gold-light mb-8">
              {about.subheading}
            </h3>
            <p className="text-muted leading-relaxed mb-8 md:text-lg">
              {about.body}
            </p>
            <Link 
              href="/about" 
              className="inline-block px-8 py-3 bg-white text-black font-accent tracking-wider hover:bg-gray-200 transition-colors rounded text-center"
            >
              READ MORE
            </Link>
          </div>

          {/* Right Placeholder Image (Since specific brand image was not provided yet) */}
          <div className="relative h-[400px] md:h-[500px] w-full rounded overflow-hidden border border-border bg-surface-2 flex items-center justify-center">
            {/* The client can put their specific about image here */}
            <span className="font-display font-bold text-9xl text-white/5 uppercase">TFI</span>
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
          </div>

        </div>
      </div>
    </section>
  );
}
