import { siteConfig } from '@/lib/site.config';

export default function VisionSection() {
  const { vision } = siteConfig;

  return (
    <section className="py-24 bg-surface-2 relative overflow-hidden border-y border-border">
      {/* Decorative Gold Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-gold mb-6 uppercase tracking-widest">
          {vision.heading}
        </h2>
        <h3 className="font-accent text-xl md:text-2xl text-white mb-8 tracking-wider">
          {vision.subheading}
        </h3>
        <p className="font-body text-xl md:text-2xl text-muted leading-relaxed font-light">
          {`"${vision.body}"`}
        </p>
      </div>
    </section>
  );
}
