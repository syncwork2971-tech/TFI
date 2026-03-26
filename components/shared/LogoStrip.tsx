'use client';

import Image from 'next/image';

interface LogoStripProps {
  items: Array<{ name: string; logo: string; url: string }>;
  speed?: 'normal' | 'fast' | 'slow';
}

export default function LogoStrip({ items, speed = 'normal' }: LogoStripProps) {
  const speedClass = {
    normal: 'animate-scroll',
    fast: 'animate-scroll-fast',
    slow: 'animate-scroll-slow',
  }[speed];

  // Duplicate items for seamless infinite scroll
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden bg-surface py-8 border-y border-border">
      <div className="relative flex w-full">
        <div className={`flex w-max shrink-0 gap-16 pr-16 hover:pause shrink-0 ${speedClass}`}>
          {duplicatedItems.map((item, i) => (
            <a 
              key={`${item.name}-${i}`} 
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-32 h-16 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all"
            >
              <Image 
                src={item.logo} 
                alt={item.name} 
                fill 
                className="object-contain"
                sizes="128px"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
