'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { siteConfig } from '@/lib/site.config';
import { useEffect, useState } from 'react';
import { useRegistration } from '../registration/RegistrationContext';

export default function HeroSection() {
  const { hero } = siteConfig;
  const [currentImage, setCurrentImage] = useState(0);
  const { openModal } = useRegistration();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % hero.images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [hero.images.length]);

  return (
    <section className="relative h-auto md:h-screen w-full overflow-hidden bg-background">

      {/* Background Images — 3:2 aspect on mobile for better visibility */}
      <div className="relative md:absolute md:inset-0 w-full aspect-[3/3] md:aspect-auto md:h-full overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImage}
            initial={{ x: '100%', opacity: 0.8 }}
            animate={{ x: '0%', opacity: 1 }}
            exit={{ x: '-100%', opacity: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={hero.images[currentImage].url}
              alt={hero.images[currentImage].alt}
              fill
              priority={currentImage === 0}
              className="object-cover object-top md:object-cover md:object-center opacity-100 transition-all duration-1000 brightness-[1.05] contrast-[1.05] saturate-[1.1]"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Desktop gradient: Refined to be clearer at the top ── */}
      <div
        className="absolute inset-0 z-10 hidden md:block"
        style={{
          background:
            'linear-gradient(to top, #0A0A0A 0%, #0A0A0A 5%, rgba(10,10,10,0.8) 20%, rgba(10,10,10,0.2) 50%, transparent 80%)',
        }}
      />

      {/* Mobile bottom fade — shifted down to keep the face/top of image clear */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10 md:hidden" />

      {/* ── Content — Overlayed/Pinned ── */}
      <div className="relative md:absolute md:bottom-0 md:left-0 md:right-0 z-20 w-full">
        <div className="container mx-auto px-4 text-center pb-12 pt-8 md:pt-0 md:pb-16 flex flex-col items-center">

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display font-bold text-2xl md:text-5xl lg:text-6xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold mb-3 md:mb-4 uppercase drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-body text-sm md:text-base lg:text-lg text-white/90 mb-7 md:mb-8 max-w-2xl mx-auto font-light tracking-wide drop-shadow-md px-2"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5"
          >
            <button
              onClick={() => openModal()}
              className="w-full sm:w-auto px-7 md:px-10 py-3 md:py-4 bg-gold hover:bg-gold-light text-black font-accent text-sm md:text-base tracking-widest transition-all rounded shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(212,175,55,0.7)] hover:-translate-y-1 font-bold"
            >
              {hero.ctaPrimaryText}
            </button>

            <a
              href="#categories"
              className="w-full sm:w-auto px-7 md:px-10 py-3 md:py-4 border-2 border-gold text-gold hover:bg-gold/20 font-accent text-sm md:text-base tracking-widest transition-all rounded hover:-translate-y-1 font-bold bg-black/30 backdrop-blur-sm text-center flex items-center justify-center"
            >
              {hero.ctaSecondaryText}
            </a>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
