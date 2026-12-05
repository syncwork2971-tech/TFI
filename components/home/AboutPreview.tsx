import { siteConfig } from '@/lib/site.config';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPreview() {
  const { about } = siteConfig;

  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-20 items-center">

          {/* Left Text */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="inline-block px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-[10px] md:text-xs font-bold font-accent tracking-widest mb-6">
              {about.badgeText}
            </div>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4 md:mb-6 uppercase tracking-wider leading-tight">
              {about.heading}
            </h2>
            <h3 className="font-body text-base md:text-2xl text-gold-light mb-6 md:mb-8 font-light italic">
              {about.subheading}
            </h3>
            <p className="text-muted leading-relaxed mb-8 md:mb-10 text-sm md:text-lg font-light">
              {about.body}
            </p>
            <Link
              href="/about"
              className="inline-block px-8 py-3 md:px-10 md:py-4 bg-white text-black font-accent tracking-widest font-bold hover:bg-gold hover:text-black transition-all duration-300 rounded shadow-lg hover:shadow-gold/20 text-xs md:text-base"
            >
              READ MORE
            </Link>
          </div>

          {/* Right Poster Image */}
          <div className="order-1 lg:order-2 relative aspect-[3/4] md:aspect-[4/3] w-full max-w-md mx-auto lg:max-w-none rounded overflow-hidden group">
            <Image
              src="https://res.cloudinary.com/dmxhjifpo/image/upload/v1796460314/Trend_Fusion_India__Grand_Finale_xcyrva.png"
              alt="Trend Fusion India Universal Poster"
              fill
              className="object-contain transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
}
