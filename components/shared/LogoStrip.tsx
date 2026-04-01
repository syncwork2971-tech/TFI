'use client';

import Image from 'next/image';

interface LogoStripProps {
  items: Array<{ name: string; logo: string; url: string }>;
  speed?: 'normal' | 'fast' | 'slow';
  isStatic?: boolean;
  noFade?: boolean;
}

export default function LogoStrip({
  items,
  speed = 'normal',
  isStatic = false,
  noFade = false
}: LogoStripProps) {
  const speedClass = isStatic ? '' : {
    normal: 'animate-scroll',
    fast: 'animate-scroll-fast',
    slow: 'animate-scroll-slow',
  }[speed];

  // Only duplicate items if we're scrolling
  const displayItems = isStatic ? items : [...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden bg-surface py-8 border-y border-border">
      <div className={`relative flex w-full ${isStatic ? 'justify-center' : ''}`}>
        <div className={`flex w-max shrink-0 gap-16 ${isStatic ? 'px-4' : 'pr-16 hover:pause'} shrink-0 ${speedClass}`}>
          {displayItems.map((item, i) => (
            <a
              key={`${item.name}-${i}`}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`relative w-36 h-20 transition-all ${noFade ? 'grayscale-0 opacity-100' : 'grayscale opacity-60 hover:grayscale-0 hover:opacity-100'
                }`}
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
