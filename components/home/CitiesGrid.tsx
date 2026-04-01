import { getActiveCities } from '@/lib/site.config';
import CityCard from '@/components/shared/CityCard';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CitiesGrid() {
  const cities = getActiveCities();

  return (
    <section className="py-24 bg-surface border-t border-border">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-bold font-accent tracking-widest mb-4">
              NATIONAL TOUR 2026
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
              Participating Cities
            </h2>
          </div>
          <Link 
            href="/cities" 
            className="flex items-center gap-2 text-gold hover:text-white font-accent tracking-widest transition-colors shrink-0"
          >
            VIEW ALL CITIES <ArrowRight size={20} />
          </Link>
        </div>

        {/* Cities Grid - 1 Col Mobile -> 2 Col Tablet -> 3 Col Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map((city, index) => (
            <CityCard key={city.slug} city={city} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
