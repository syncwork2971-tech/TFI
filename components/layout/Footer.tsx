import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { siteConfig } from '@/lib/site.config';

export default function Footer() {
  const { footer, contact } = siteConfig;

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand & Socials */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="inline-block">
              <Image 
                src="/images/Logo_TFI.png" 
                alt="Trend Fusion India Logo" 
                width={160} 
                height={50} 
                className="object-contain"
              />
            </Link>
            <p className="text-muted text-sm pr-4">
              {footer.tagline}
            </p>
            <div className="flex items-center gap-4">
              <a href={footer.socialLinks.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Facebook size={18} />
              </a>
              <a href={footer.socialLinks.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Instagram size={18} />
              </a>
              <a href={footer.socialLinks.twitter} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Twitter size={18} />
              </a>
              <a href={footer.socialLinks.youtube} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-xl mb-6 tracking-wide">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted text-sm hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-display font-bold text-xl mb-6 tracking-wide">Contact Us</h4>
            <address className="not-italic flex flex-col gap-3 text-muted text-sm">
              <p>{contact.address}</p>
              <p>
                Email: <a href={`mailto:${contact.email}`} className="hover:text-gold transition-colors">{contact.email}</a>
              </p>
              <p>
                Phone: <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="hover:text-gold transition-colors">{contact.phone}</a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm text-center md:text-left">
            {footer.copyrightText}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {footer.legalLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-muted text-xs hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
