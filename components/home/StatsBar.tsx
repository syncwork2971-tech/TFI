'use client';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { siteConfig } from '@/lib/site.config';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (isInView) {
      const start = 0;
      const end = value;
      const duration = 2000;
      let startTimestamp: number | null = null;

      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        // Easing function (easeOutQuart)
        const ease = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(ease * (end - start) + start));

        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };

      window.requestAnimationFrame(step);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="font-display font-bold text-5xl md:text-6xl text-gold mb-2">
      {count}{suffix}
    </div>
  );
}

export default function StatsBar() {
  const { stats } = siteConfig;

  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-border">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center text-center pt-8 md:pt-0 first:pt-0">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <span className="font-accent tracking-widest text-muted text-sm uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
