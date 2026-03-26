import { siteConfig } from '@/lib/site.config';
import Image from 'next/image';

export default function MediaLounge() {
  const { mediaLounge } = siteConfig;

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Media Lounge
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Trend Fusion India in the headlines. Read what the top fashion and business publications are saying about the platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {mediaLounge.map((article, idx) => (
            <a 
              key={idx} 
              href={article.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col bg-surface border border-border rounded overflow-hidden hover:border-gold/50 transition-colors shadow-lg h-full"
            >
              <div className="relative h-48 w-full overflow-hidden border-b border-border">
                {/* Fallback pattern if image is missing */}
                <div className="absolute inset-0 bg-surface-2 flex items-center justify-center">
                    <span className="font-display font-bold text-4xl text-white/5 uppercase">PRESS</span>
                </div>
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 z-10"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between font-accent tracking-widest text-xs text-gold mb-4">
                  <span className="uppercase">{article.publication}</span>
                  <span>{article.date}</span>
                </div>
                <h3 className="font-display font-bold text-2xl text-white group-hover:text-gold transition-colors leading-tight">
                  {article.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
