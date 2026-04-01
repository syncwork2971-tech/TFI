'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';
import { TopStrip } from './TopStrip';
import { useRegistration } from '../registration/RegistrationContext';
import { siteConfig } from '@/lib/site.config';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { openModal } = useRegistration();

  const categories = siteConfig.categories.filter(c => c.active);
  const cities = siteConfig.cities.filter(c => c.active);

  return (
    <header className="fixed w-full top-0 z-50 bg-black border-b border-white/10 shadow-lg">
      <TopStrip />
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">

          {/* 1. Left Section: Navigation (Desktop) / Menu (Mobile) */}
          <div className="flex items-center gap-6 flex-1 justify-start">
            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Desktop Nav - Left items */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm font-medium hover:text-gold transition-colors tracking-wide">
                Home
              </Link>
              <Link href="/about" className="text-sm font-medium hover:text-gold transition-colors tracking-wide">
                About Us
              </Link>

              {/* Categories Dropdown */}
              <div className="relative group flex items-center h-full">
                <Link href="/categories" className="flex items-center gap-1 text-sm font-medium hover:text-gold transition-colors tracking-wide py-1">
                  Categories <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                </Link>
                <div className="absolute top-full left-0 hidden group-hover:block bg-black border border-white/10 p-2 rounded shadow-2xl min-w-[220px] backdrop-blur-md z-50">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      className="block px-4 py-2.5 text-xs text-white hover:bg-gold/10 hover:text-gold transition-colors rounded"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Cities Dropdown */}
              <div className="relative group flex items-center h-full">
                <Link href="/cities" className="flex items-center gap-1 text-sm font-medium hover:text-gold transition-colors tracking-wide py-1">
                  Cities <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                </Link>
                <div className="absolute top-full left-0 hidden group-hover:block bg-black border border-white/10 p-2 rounded shadow-2xl min-w-[200px] backdrop-blur-md z-50">
                  {cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/cities/${city.slug}`}
                      className="block px-4 py-2.5 text-xs text-white hover:bg-gold/10 hover:text-gold transition-colors rounded"
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          </div>

          {/* 2. Center Section: Smaller Logo */}
          <div className="flex justify-center flex-none">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/Logo_TFI.png"
                alt="Trend Fusion India Logo"
                width={100}
                height={40}
                className="object-contain"
                priority
              />
            </Link>
          </div>

          {/* 3. Right Section: CTA & Rest of Nav items */}
          <div className="flex items-center gap-6 flex-1 justify-end">
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/gallery" className="text-sm font-medium hover:text-gold transition-colors tracking-wide">
                Gallery
              </Link>
              <Link href="/my-registrations" className="text-sm font-medium hover:text-gold transition-colors tracking-wide">
                My Registrations
              </Link>
              <Link href="/contact" className="text-sm font-medium hover:text-gold transition-colors tracking-wide">
                Contact Us
              </Link>
            </nav>

            {/* CTA - Works on Both Desktop and Mobile layout row edge */}
            <button
              onClick={() => openModal()}
              className="bg-gold hover:bg-gold-light text-black px-4 md:px-6 py-2 rounded text-xs md:text-sm font-bold font-accent tracking-wider transition-colors shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:scale-105"
            >
              REGISTER NOW
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface border-b border-border shadow-2xl z-40">
          <nav className="flex flex-col py-2 max-h-[80vh] overflow-y-auto">
            <Link href="/" onClick={() => setIsOpen(false)} className="px-6 py-3 text-sm font-medium border-b border-border/50 hover:bg-surface-2 hover:text-gold">Home</Link>
            <Link href="/about" onClick={() => setIsOpen(false)} className="px-6 py-3 text-sm font-medium border-b border-border/50 hover:bg-surface-2 hover:text-gold">About Us</Link>

            {/* Mobile Categories Collapsible can be simple Headers too for density */}
            <div className="border-b border-border/50">
              <Link href="/categories" onClick={() => setIsOpen(false)} className="block px-6 py-3 text-xs font-bold font-accent tracking-widest text-gold bg-black/30 hover:bg-black/50 transition-colors">
                COMPETE CATEGORIES
              </Link>
              {categories.map((cat) => (
                <Link key={cat.slug} href={`/categories/${cat.slug}`} onClick={() => setIsOpen(false)} className="px-8 py-2.5 text-xs text-muted hover:text-gold block">{cat.title}</Link>
              ))}
            </div>

            <div className="border-b border-border/50">
              <Link href="/cities" onClick={() => setIsOpen(false)} className="block px-6 py-3 text-xs font-bold font-accent tracking-widest text-gold bg-black/30 hover:bg-black/50 transition-colors">
                AUDITION CITIES
              </Link>
              {cities.map((city) => (
                <Link key={city.slug} href={`/cities/${city.slug}`} onClick={() => setIsOpen(false)} className="px-8 py-2.5 text-xs text-muted hover:text-gold block">{city.name}</Link>
              ))}
            </div>

            <Link href="/gallery" onClick={() => setIsOpen(false)} className="px-6 py-3 text-sm font-medium border-b border-border/50 hover:bg-surface-2 hover:text-gold">Gallery</Link>
            <Link href="/my-registrations" onClick={() => setIsOpen(false)} className="px-6 py-3 text-sm font-medium border-b border-border/50 hover:bg-surface-2 hover:text-gold">My Registrations</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="px-6 py-3 text-sm font-medium border-b border-border/50 hover:bg-surface-2 hover:text-gold">Contact Us</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
