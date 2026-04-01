'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRegistration } from '../registration/RegistrationContext';

interface CategoryCardProps {
  category: {
    slug: string;
    title: string;
    tagline: string;
    shortDesc: string;
    image: string;
    price: number;
    ageGroup: string;
  };
  showPrice?: boolean; // default true — set false on home page
}

export default function CategoryCard({ category, showPrice = true }: CategoryCardProps) {
  const { openModal } = useRegistration();
  const displayPrice = `₹${(category.price / 100).toLocaleString('en-IN')}`;

  return (
    <div className="group bg-surface border border-border rounded overflow-hidden hover:border-gold/50 transition-colors flex flex-col h-full shadow-lg">

      {/* Image Area — portrait 3:4 to match the official category posters */}
      <Link href={`/categories/${category.slug}`} className="relative w-full block overflow-hidden" style={{ aspectRatio: '3/4' }}>
        <Image
          src={category.image}
          alt={category.title}
          fill
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="bg-gold text-black text-xs font-bold px-2 py-1 uppercase tracking-wider font-accent">
            {category.tagline}
          </span>
        </div>
      </Link>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-display font-bold text-2xl mb-2 text-white group-hover:text-gold transition-colors">
          <Link href={`/categories/${category.slug}`}>{category.title}</Link>
        </h3>

        {showPrice && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-gold-light font-medium">{displayPrice}</span>
            <span className="text-muted text-xs">•</span>
            <span className="text-muted text-xs">{category.ageGroup}</span>
          </div>
        )}
        {!showPrice && (
          <div className="mb-4">
            <span className="text-muted text-xs">{category.ageGroup}</span>
          </div>
        )}

        <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
          {category.shortDesc}
        </p>

        {/* Action Area */}
        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border">
          <button 
            onClick={() => openModal(category.slug)}
            className="flex-1 bg-gold hover:bg-gold-light text-black font-accent py-2 text-sm tracking-widest transition-colors rounded font-bold"
          >
            REGISTER
          </button>
          <Link href={`/categories/${category.slug}`} className="flex-1 text-center font-accent text-sm tracking-widest text-white hover:text-gold transition-colors py-2 border border-border rounded">
            DETAILS
          </Link>
        </div>
      </div>
    </div>
  );
}
