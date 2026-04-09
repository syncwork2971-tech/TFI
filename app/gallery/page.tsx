'use client';

import { useState, useMemo } from 'react';
import { siteConfig } from '@/lib/site.config';
import Image from 'next/image';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import 'yet-another-react-lightbox/styles.css';
import { optimizeUrl } from '@/lib/cloudinary';

function getYouTubeId(urlOrId: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
  const match = urlOrId.match(regExp);
  if (match && match[2].length === 11) {
    return match[2];
  }
  return urlOrId;
}

export default function GalleryPage() {
  const { categories, gallery } = siteConfig;
  const [index, setIndex] = useState(-1);

  // Aggregate all images from all categories
  const photos = useMemo(() => {
    const categoryPhotos = categories.flatMap(cat => cat.gallery || []);
    const directPhotos = (gallery.photos || [])
      .map(p => p.url)
      .filter(url => url.includes('cloudinary.com')); // Keep only Cloudinary photos from direct list
    
    // Combine and remove duplicates
    const allUniquePhotos = Array.from(new Set([...categoryPhotos, ...directPhotos]));
    
    return allUniquePhotos.map(url => ({
      url,
      caption: "TFI Gallery Moment"
    }));
  }, [categories, gallery.photos]);

  const slides = useMemo(() => photos.map(photo => ({
    src: optimizeUrl(photo.url, 'full'),
    alt: photo.caption || "Gallery Photo",
  })), [photos]);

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

        {/* Strict 4-column Grid Photos */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-white/10 pb-4">
            <h2 className="font-display font-bold text-3xl text-gold uppercase tracking-widest">
              Photo Gallery
            </h2>
            <p className="text-muted text-sm mt-2 md:mt-0 uppercase tracking-wider">
              {photos.length} Captured Moments
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {photos.map((photo, i) => (
              <div 
                key={i} 
                className="relative overflow-hidden rounded group border border-white/5 hover:border-gold/30 transition-all duration-500 bg-surface/50 cursor-pointer shadow-xl hover:shadow-gold/5"
                onClick={() => setIndex(i)}
              >
                <div className="relative w-full aspect-[4/5]">
                  <Image 
                    src={optimizeUrl(photo.url, 'grid')} 
                    alt={photo.caption || "Gallery Photo"} 
                    fill
                    unoptimized={true} // SKIP VERCEL LIMITS
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                    <div className="w-12 h-12 rounded-full bg-gold/90 text-black flex items-center justify-center scale-75 group-hover:scale-100 transition-transform shadow-2xl">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div>
          <h2 className="font-display font-bold text-3xl text-gold mb-8 uppercase tracking-widest border-b border-white/10 pb-4">
            Video Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gallery.videos.map((video, index) => (
              <div key={index} className="bg-surface/30 border border-white/5 p-3 rounded-xl shadow-2xl backdrop-blur-sm hover:border-gold/20 transition-colors">
                <div className="relative pt-[56.25%] overflow-hidden rounded-lg bg-black ring-1 ring-white/10">
                  <iframe 
                    src={`https://www.youtube.com/embed/${getYouTubeId(video.youtubeId)}?rel=0`}
                    title={video.title || "YouTube video player"}
                    className="absolute top-0 left-0 w-full h-full border-none"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <p className="text-white/80 text-sm mt-4 font-medium px-1 tracking-wide">{video.title}</p>
              </div>
            ))}
          </div>
        </div>

        <Lightbox
          index={index}
          open={index >= 0}
          close={() => setIndex(-1)}
          slides={slides}
          plugins={[Zoom, Fullscreen]}
          zoom={{
            maxZoomPixelRatio: 3,
            scrollToZoom: true,
          }}
        />
      </div>
    </main>
  );
}
