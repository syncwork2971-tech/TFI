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
    }, 5000); // 5 seconds per slide
    return () => clearInterval(interval);
  }, [hero.images.length]);

  return (
    <section className="relative h-auto md:h-screen w-full flex flex-col md:items-center md:justify-center overflow-hidden bg-background">
      
      {/* Background Images - Stacked top on Mobile, Absolute on desktop */}
      <div className="relative md:absolute md:inset-0 w-full aspect-[3/4] md:aspect-auto md:h-full overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImage}
            initial={{ x: "100%", opacity: 0.8 }}
            animate={{ x: "0%", opacity: 1 }}
            exit={{ x: "-100%", opacity: 0.5 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={hero.images[currentImage].url}
              alt={hero.images[currentImage].alt}
              fill
              priority={currentImage === 0}
              className="object-cover object-top md:object-cover md:object-center opacity-80 md:opacity-60"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dark Gradient Overlay for desktop layout overlay text, smaller on mobile */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent z-10 hidden md:block" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background to-transparent z-10 md:hidden" />

      {/* Content grouped bottom */}
      <div className="relative z-20 container mx-auto px-4 text-center flex flex-col pt-10 md:pt-0 justify-end h-full pb-20 md:pb-40 bg-background md:bg-transparent">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-bold text-3xl md:text-7xl lg:text-8xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold mb-4 md:mb-6 uppercase drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]"
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-base md:text-xl lg:text-2xl text-white/90 mb-8 md:mb-12 max-w-2xl mx-auto font-light tracking-wide shadow-black drop-shadow-md px-2"
        >
          {hero.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mb-8 md:mb-0"
        >
          <button 
            onClick={() => openModal()}
            className="w-full sm:w-auto px-6 md:px-10 py-3 md:py-5 bg-gold hover:bg-gold-light text-black font-accent text-sm md:text-xl tracking-widest transition-all rounded shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(212,175,55,0.7)] hover:-translate-y-1 font-bold"
          >
            {hero.ctaPrimaryText}
          </button>
          
          <a 
            href="#categories" 
            className="w-full sm:w-auto px-6 md:px-10 py-3 md:py-5 border-2 border-gold text-gold hover:bg-gold/20 font-accent text-sm md:text-xl tracking-widest transition-all rounded hover:-translate-y-1 font-bold bg-black/30 backdrop-blur-sm text-center flex items-center justify-center"
          >
            {hero.ctaSecondaryText}
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator - Hidden on Mobile spacing bounds issues */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 z-20 hidden md:flex"
      >
        <span className="text-gold text-xs uppercase tracking-widest font-bold">Scroll</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[2px] h-12 bg-gradient-to-b from-gold via-gold to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
