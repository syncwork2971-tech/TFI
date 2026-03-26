import { siteConfig } from '@/lib/site.config';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, MapPin, CalendarDays } from 'lucide-react';
import CategoryCard from '@/components/shared/CategoryCard';
import InlineRegForm from '@/components/registration/InlineRegForm';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return siteConfig.cities.map((c) => ({ city: c.slug }));
}

export default function CityDetail({ params }: { params: { city: string } }) {
  const city = siteConfig.cities.find(c => c.slug === params.city);
  if (!city) return notFound();

  const activeCategories = siteConfig.categories.filter((c) => c.active);


  return (
    <main className="bg-background min-h-screen pb-24">
      {/* Hero Header */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image src={city.image} alt={city.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/40" />
        
        <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-end pb-16">
          <div className="flex items-center gap-2 text-sm text-white/70 font-accent tracking-wider mb-6">
            <Link href="/" className="hover:text-gold transition-colors">HOME</Link>
            <ChevronRight size={14} />
            <Link href="/cities" className="hover:text-gold transition-colors">CITIES</Link>
            <ChevronRight size={14} />
            <span className="text-gold">{city.name.toUpperCase()}</span>
          </div>

          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-4 tracking-wide flex items-center gap-4">
              <MapPin className="text-gold" size={48} /> {city.name}
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90 leading-relaxed font-light">
              TFI is bringing the biggest talent stage to {city.name}. Auditions and selections will be held across multiple categories. Are you ready to represent {city.name}?
            </p>
          </div>
        </div>
      </section>

      {/* Info Strip */}
      <section className="border-y border-border bg-surface">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start md:items-center">
             <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <CalendarDays className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-accent tracking-widest text-sm text-muted mb-1">AUDITION DATE</h4>
                  <p className="text-white text-lg font-medium">To Be Announced</p>
                </div>
             </div>
             <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-accent tracking-widest text-sm text-muted mb-1">VENUE</h4>
                  <p className="text-white text-lg font-medium">Coming Soon</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <InlineRegForm defaultCitySlug={city.slug} />
        </div>
      </section>

      {/* Categories in this city */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            Categories Available in {city.name}
          </h2>
          <p className="text-muted mb-12 max-w-2xl">
            Select a category below to view details and register for the {city.name} event.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeCategories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
