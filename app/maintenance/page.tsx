"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Clock, Instagram, Facebook, Twitter, Youtube, Mail, Phone } from 'lucide-react';
import { siteConfig, maintenanceConfig } from '@/lib/site.config';
import Image from 'next/image';

export default function MaintenancePage() {
  const { message } = maintenanceConfig;
  const { contact, footer } = siteConfig;

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-between p-6 relative overflow-hidden font-body text-white">
      {/* Background ambient gold glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[80px] pointer-events-none" />
      
      {/* Header / Logo */}
      <header className="w-full max-w-6xl flex justify-center py-6 z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="relative w-48 h-20">
            <Image 
              src="/images/Logo_TFI.png" 
              alt="Trend Fusion India Logo" 
              fill
              className="object-contain"
              priority
            />
          </div>
        </motion.div>
      </header>

      {/* Main Card */}
      <main className="flex-1 flex items-center justify-center w-full max-w-2xl z-10 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full bg-[#111111]/85 border border-[#2A2A2A] rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-md text-center flex flex-col items-center"
        >
          {/* Animated Wrench Icon */}
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 10, 0],
              y: [0, -4, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-16 h-16 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center border border-[#D4AF37]/30 mb-8"
          >
            <Wrench className="w-8 h-8 text-[#D4AF37]" />
          </motion.div>

          {/* Heading */}
          <h1 className="font-accent tracking-widest text-[#D4AF37] text-sm uppercase mb-4">
            Under Maintenance
          </h1>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-6 uppercase tracking-wider leading-tight">
            {"We'll Be Back Soon"}
          </h2>

          <p className="text-[#888888] font-light text-base md:text-lg leading-relaxed max-w-md mb-8">
            {message}
          </p>

          {/* Clock Info Badge */}
          <div className="flex items-center gap-3 text-xs md:text-sm font-semibold tracking-wider uppercase bg-[#1A1A1A] border border-[#2A2A2A] text-white px-5 py-3 rounded-full mb-8">
            <Clock className="w-4 h-4 text-[#D4AF37] animate-pulse" />
            <span>Updates posted on our socials below</span>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full pt-6 border-t border-[#2A2A2A] text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center text-[#D4AF37] border border-[#2A2A2A]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#888888] font-medium">Email Support</p>
                <a href={`mailto:${contact.email}`} className="text-sm font-semibold hover:text-[#D4AF37] transition">
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1A1A1A] rounded-xl flex items-center justify-center text-[#D4AF37] border border-[#2A2A2A]">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#888888] font-medium">Call Us</p>
                <a href={`tel:${contact.phone}`} className="text-sm font-semibold hover:text-[#D4AF37] transition font-body">
                  {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer Socials */}
      <footer className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between py-6 border-t border-[#2A2A2A]/50 z-10 text-center md:text-left gap-4">
        <p className="text-xs text-[#888888]">
          {footer.copyrightText}
        </p>

        <div className="flex items-center gap-4">
          {footer.socialLinks.instagram && (
            <a 
              href={footer.socialLinks.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-lg bg-[#111111] hover:bg-[#D4AF37] hover:text-[#0A0A0A] text-[#888888] border border-[#2A2A2A] flex items-center justify-center transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          )}
          {footer.socialLinks.facebook && (
            <a 
              href={footer.socialLinks.facebook} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-lg bg-[#111111] hover:bg-[#D4AF37] hover:text-[#0A0A0A] text-[#888888] border border-[#2A2A2A] flex items-center justify-center transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          )}
          {footer.socialLinks.twitter && (
            <a 
              href={footer.socialLinks.twitter} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-lg bg-[#111111] hover:bg-[#D4AF37] hover:text-[#0A0A0A] text-[#888888] border border-[#2A2A2A] flex items-center justify-center transition-all duration-300"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          )}
          {footer.socialLinks.youtube && (
            <a 
              href={footer.socialLinks.youtube} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-lg bg-[#111111] hover:bg-[#D4AF37] hover:text-[#0A0A0A] text-[#888888] border border-[#2A2A2A] flex items-center justify-center transition-all duration-300"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
          )}
        </div>
      </footer>
    </div>
  );
}
