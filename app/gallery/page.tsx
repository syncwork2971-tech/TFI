'use client';

import { useState } from 'react';
import { siteConfig } from '@/lib/site.config';
import Image from 'next/image';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';

function getYouTubeId(urlOrId: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
  const match = urlOrId.match(regExp);
  if (match && match[2].length === 11) {
    return match[2];
  }
  return urlOrId;
}

export default function GalleryPage() {
  const { photos, videos } = siteConfig.gallery;
  const [index, setIndex] = useState(-1);

  const slides = photos.map(photo => ({
    src: photo.url,
    alt: photo.caption || "Gallery Photo",
  }));

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-4xl md:text-6xl text-white mb-6 uppercase tracking-widest">
            Media Lounge
          </h1>
          <p className="text-muted text-lg md:text-xl">
            Relive the greatest moments. Explore exclusive photos and videos from past events and auditions.
          </p>
        </div>

        {/* CSS Masonry Photos */}
        <div className="mb-24">
          <h2 className="font-display font-bold text-3xl text-gold mb-8 uppercase tracking-widest border-b border-border pb-4">
            Photo Gallery
          </h2>
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {photos.map((photo, i) => (
              <div 
                key={i} 
                className="break-inside-avoid relative overflow-hidden rounded group border border-border hover:border-gold/50 transition-colors bg-surface pt-[100%] cursor-pointer"
                onClick={() => setIndex(i)}
              >
                <Image 
                  src={photo.url} 
                  alt={photo.caption || "Gallery Photo"} 
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="w-10 h-10 rounded-full bg-gold/80 text-black flex items-center justify-center scale-75 group-hover:scale-100 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-maximize-2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div>
          <h2 className="font-display font-bold text-3xl text-gold mb-8 uppercase tracking-widest border-b border-border pb-4">
            Video Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <div key={index} className="bg-surface border border-gold/10 p-2 rounded shadow-xl">
                <div className="relative pt-[56.25%] overflow-hidden rounded bg-black">
                  <iframe 
                    src={`https://www.youtube.com/embed/${getYouTubeId(video.youtubeId)}?rel=0`}
                    title={video.title || "YouTube video player"}
                    className="absolute top-0 left-0 w-full h-full border-none"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <Lightbox
          index={index}
          open={index >= 0}
          close={() => setIndex(-1)}
          slides={slides}
          plugins={[Zoom]}
        />
      </div>
    </main>
  );
}
