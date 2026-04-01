import Image from 'next/image';
import Link from 'next/link';

interface CityCardProps {
  city: {
    slug: string;
    name: string;
    image: string;
  };
  index?: number;
}

export default function CityCard({ city, index = 0 }: CityCardProps) {
  return (
    <Link href={`/cities/${city.slug}`} className="group relative h-80 w-full block rounded overflow-hidden shadow-2xl border border-border/50 hover:border-gold/30 transition-colors">
      
      {/* City Background Image */}
      <Image 
        src={city.image} 
        alt={city.name} 
        fill 
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Dark Overlay for Text Legibility */}
      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
      
      {/* Subtle Premium Color Tint Overlay */}
      <div className={`absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-700 bg-gradient-to-br ${
        [
          'from-blue-600/40 via-transparent to-transparent', 
          'from-emerald-600/40 via-transparent to-transparent', 
          'from-purple-600/40 via-transparent to-transparent', 
          'from-rose-600/40 via-transparent to-transparent',
          'from-amber-600/40 via-transparent to-transparent',
          'from-cyan-600/40 via-transparent to-transparent',
          'from-orange-600/40 via-transparent to-transparent',
          'from-indigo-600/40 via-transparent to-transparent',
          'from-teal-600/40 via-transparent to-transparent',
          'from-fuchsia-600/40 via-transparent to-transparent'
        ][index % 10]
      }`} />
      
      {/* Subtle overlay glow on hover */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      {/* Centered Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
        <h3 className="font-display text-4xl md:text-6xl font-bold text-white mb-4 group-hover:text-gold transition-all duration-500 md:group-hover:-translate-y-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] md:group-hover:scale-110">
          {city.name}
        </h3>
        <p className="font-accent tracking-widest text-gold text-xs uppercase flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-500">
          Explore City <span>→</span>
        </p>
      </div>

    </Link>
  );
}
