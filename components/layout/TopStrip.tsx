'use client';
import { Mail, Phone } from 'lucide-react';

import { siteConfig } from '@/lib/site.config';

export function TopStrip() {
  return (
    <div className="bg-surface-2 text-muted text-[10px] md:text-xs py-2 border-b border-border">
      <div className="container mx-auto px-4 flex justify-between md:justify-end gap-4 md:gap-6">
        <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
          <Mail size={14} />
          {siteConfig.contact.email}
        </a>
        <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-white transition-colors">
          <Phone size={14} />
          {siteConfig.contact.phone}
        </a>
      </div>
    </div>
  );
}
