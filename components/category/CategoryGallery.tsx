'use client';

import { useState } from 'react';
import Image from 'next/image';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import 'yet-another-react-lightbox/styles.css';
import { optimizeUrl } from '@/lib/cloudinary';

interface CategoryGalleryProps {
  images: string[];
  categoryTitle: string;
}


export default function CategoryGallery({ images, categoryTitle }: CategoryGalleryProps) {
  const [index, setIndex] = useState(-1);

  if (!images || images.length === 0) {
    return null;
  }

  const slides = images.map((src) => ({
    src: optimizeUrl(src, 'full'), // Use massive resolution for Lightbox zooming
    alt: `${categoryTitle} Gallery Image`,
  }));

  return (
    <section className="py-16">
      <div className="mb-12 text-center sm:text-left">
        <h2 className="font-display font-bold text-3xl text-gold uppercase tracking-[0.2em] mb-4">
          {categoryTitle} Gallery
        </h2>
        <p className="text-muted max-w-2xl mx-auto sm:mx-0">
          A glimpse into the world of {categoryTitle}. Explore the talent, style, and moments that define this category.
        </p>
      </div>

      {/* Strict 4-column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((src, i) => (
          <div 
            key={i} 
            className="relative overflow-hidden rounded group border border-border hover:border-gold/50 transition-all duration-500 bg-surface cursor-pointer shadow-lg hover:shadow-gold/15"
            onClick={() => setIndex(i)}
          >
            <div className="relative w-full aspect-[4/5]">
              <Image 
                src={optimizeUrl(src, 'grid')} 
                alt={`${categoryTitle} - Image ${i + 1}`} 
                fill
                unoptimized={true} // SKIP VERCEL LIMITS
                className="object-cover group-hover:scale-110 transition-transform duration-1000"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                <div className="w-12 h-12 rounded-full bg-gold/90 text-black flex items-center justify-center scale-75 group-hover:scale-100 transition-transform shadow-2xl">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Lightbox
        index={index}
        open={index >= 0}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Zoom, Fullscreen]}
        zoom={{
          maxZoomPixelRatio: 3, // Allow zooming in 3x for high detail
          scrollToZoom: true,   // Allow mouse scroll to zoom
        }}
      />
    </section>
  );
}

