'use client';

import { siteConfig } from '@/lib/site.config';
import CityCard from '@/components/shared/CityCard';

export default function CitiesPage() {
  const activeCities = siteConfig.cities.filter((c) => c.active);

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-4xl md:text-6xl text-white mb-6 uppercase tracking-widest">
            Host Cities
          </h1>
          <p className="text-muted text-lg md:text-xl">
            Find an audition and competition venue near you. We bring the stage to your city.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeCities.map((city, index) => (
            <CityCard key={city.slug} city={city} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
