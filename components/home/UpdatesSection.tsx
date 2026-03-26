import { siteConfig } from '@/lib/site.config';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function UpdatesSection() {
  const { updates } = siteConfig;

  return (
    <section className="py-24 bg-surface border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col justify-center text-center gap-6 mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Latest Updates
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Stay up to date with the latest auditions, announcements, and events happening across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {updates.map((update, idx) => (
            <Link 
              key={idx} 
              href={update.link}
              className="group flex flex-col sm:flex-row bg-background border border-border rounded overflow-hidden hover:border-gold/50 transition-colors shadow-lg"
            >
              <div className="relative w-full sm:w-2/5 h-48 sm:h-auto overflow-hidden border-b sm:border-b-0 sm:border-r border-border">
                {/* Fallback pattern if image is missing */}
                <div className="absolute inset-0 bg-surface-2 flex items-center justify-center">
                    <span className="font-display font-bold text-4xl text-white/5 uppercase">NEWS</span>
                </div>
                <Image
                  src={update.image}
                  alt={update.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 z-10"
                  sizes="(max-width: 640px) 100vw, 40vw"
                />
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                <span className="font-accent tracking-widest text-xs text-gold mb-3">
                  {update.date}
                </span>
                <h3 className="font-display font-bold text-xl md:text-2xl text-white group-hover:text-gold transition-colors leading-tight mb-4">
                  {update.title}
                </h3>
                <span className="flex items-center gap-2 text-sm text-muted group-hover:text-white transition-colors uppercase font-accent tracking-wider mt-auto pt-4 border-t border-border/50">
                  Read More <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
