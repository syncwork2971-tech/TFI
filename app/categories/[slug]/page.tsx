import { siteConfig } from '@/lib/site.config';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Calendar, Users, Target } from 'lucide-react';
import CategoryCard from '@/components/shared/CategoryCard';
import InlineRegForm from '@/components/registration/InlineRegForm';
import CategoryGallery from '@/components/category/CategoryGallery';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return siteConfig.categories.map((c) => ({ slug: c.slug }));
}

export default function CategoryDetail({ params }: { params: { slug: string } }) {
  const category = siteConfig.categories.find(c => c.slug === params.slug);

  if (!category) return notFound();

  const otherCategories = siteConfig.categories.filter((c) => c.slug !== category.slug && c.active);

  return (
    <main className="bg-background min-h-screen pb-24">
      {/* Hero Header */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-border bg-surface">
        {/* Mobile Image Background (Hidden on Desktop) */}
        <div className="absolute inset-0 opacity-25 md:hidden">
          <Image src={category.image} alt={category.title} fill className="object-cover object-top" />
        </div>

        {/* Desktop Textured Background (Hidden on Mobile) */}
        <div
          className="absolute inset-0 hidden md:block opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF37' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute inset-0 hidden md:block bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-background/80 to-background" />

        {/* Universal Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent md:bg-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted font-accent tracking-wider mb-8">
            <Link href="/" className="hover:text-gold transition-colors">HOME</Link>
            <ChevronRight size={14} />
            <Link href="/categories" className="hover:text-gold transition-colors">CATEGORIES</Link>
            <ChevronRight size={14} />
            <span className="text-gold">{category.title.toUpperCase()}</span>
          </div>

          <div className="max-w-4xl">
            <div className="inline-block px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-bold font-accent tracking-widest mb-6">
              {category.tagline}
            </div>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white mb-6 tracking-wide">
              {category.title}
            </h1>
            <p className="font-body text-xl md:text-2xl text-muted leading-relaxed font-light mb-8 max-w-2xl">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      {/* Content & Form Shell */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-12">

            <div className="space-y-12">
              <div className="bg-surface border border-gold/10 rounded p-8 flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-border">
                  <div className="flex flex-col gap-2 sm:px-4 first:px-0">
                    <div className="flex items-center gap-2 text-gold mb-2">
                      <Target size={20} /> <span className="font-accent tracking-widest text-sm">GENDER</span>
                    </div>
                    <span className="text-white font-medium">{category.gender}</span>
                  </div>
                  <div className="flex flex-col gap-2 sm:px-4 pt-4 sm:pt-0">
                    <div className="flex items-center gap-2 text-gold mb-2">
                      <Users size={20} /> <span className="font-accent tracking-widest text-sm">AGE GROUP</span>
                    </div>
                    <span className="text-white font-medium">{category.ageGroup}</span>
                  </div>
                  <div className="flex flex-col gap-2 sm:px-4 pt-4 sm:pt-0">
                    <div className="flex items-center gap-2 text-gold mb-2">
                      <Calendar size={20} /> <span className="font-accent tracking-widest text-sm">ELIGIBILITY</span>
                    </div>
                    <span className="text-white font-medium">{category.eligibility}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <InlineRegForm defaultCategorySlug={category.slug} />
            </div>
          </div>
        </div>

        {/* Category-Specific Gallery — Moved out of max-w-4xl to be wider */}
        <div className="container mx-auto px-4 mt-16">
          <CategoryGallery
            images={(category as Record<string, unknown>).gallery as string[] || []}
            categoryTitle={category.title}
          />
        </div>
      </section>

      {/* Others */}
      <section className="py-16 border-t border-border bg-surface">
        <div className="container mx-auto px-4">
          <h2 className="font-display font-bold text-3xl text-white mb-8">Other Categories</h2>
          <div className="flex overflow-x-auto gap-6 pb-8 custom-scrollbar snap-x">
            {otherCategories.map((cat) => (
              <div key={cat.slug} className="w-[300px] shrink-0 snap-start">
                <CategoryCard category={cat} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
