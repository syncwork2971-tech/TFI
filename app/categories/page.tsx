'use client';

import { siteConfig } from '@/lib/site.config';
import CategoryCard from '@/components/shared/CategoryCard';

export default function CategoriesPage() {
  const activeCategories = siteConfig.categories.filter((c) => c.active);

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-4xl md:text-6xl text-white mb-6 uppercase tracking-widest">
            Categories
          </h1>
          <p className="text-muted text-lg md:text-xl">
            Explore our elite competition categories designed to discover the best talent across India.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeCategories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </div>
    </main>
  );
}
