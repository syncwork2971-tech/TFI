import { getActiveCategories } from '@/lib/site.config';
import CategoryCard from '@/components/shared/CategoryCard';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CategoriesGrid() {
  const categories = getActiveCategories();

  return (
    <section id="categories" className="py-24 bg-background">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
              TFI Prestigious Titles
            </h2>
            <p className="text-muted text-lg max-w-2xl">
              Choose your stage. With 8 Prestigious Titles spanning fashion, talent, fitness, and business, there&apos;s a platform for every ambition.
            </p>
          </div>
          <Link
            href="/categories"
            className="flex items-center gap-2 text-gold hover:text-white font-accent tracking-widest transition-colors shrink-0"
          >
            EXPLORE ALL <ArrowRight size={20} />
          </Link>
        </div>

        {/* Categories Grid - 1 Col Mobile -> 2 Col Tablet -> 4 Col Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} showPrice={false} />
          ))}
        </div>

      </div>
    </section>
  );
}
