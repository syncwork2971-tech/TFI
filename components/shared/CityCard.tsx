import Image from 'next/image';
import Link from 'next/link';

interface CityCardProps {
  city: {
    slug: string;
    name: string;
    image: string;
  };
}

export default function CityCard({ city }: CityCardProps) {
  return (
    <Link href={`/cities/${city.slug}`} className="group relative h-80 w-full block rounded overflow-hidden shadow-lg border border-border/50">
      <Image
        src={city.image}
        alt={city.name}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-700"
        sizes="(max-width: 768px) 100vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
      
      <div className="absolute bottom-6 left-6 right-6">
        <h3 className="font-display text-4xl font-bold text-white mb-2 group-hover:text-gold transition-colors">
          {city.name}
        </h3>
        <p className="font-accent tracking-widest text-gold-light text-sm uppercase flex items-center gap-2">
          Explore City <span className="group-hover:translate-x-2 transition-transform">→</span>
        </p>
      </div>
    </Link>
  );
}
