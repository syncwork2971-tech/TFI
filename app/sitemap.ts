import { MetadataRoute } from 'next';
import { getActiveCategories, getActiveCities, siteConfig } from '@/lib/site.config';

export default function sitemap(): MetadataRoute.Sitemap {
  const categories = getActiveCategories();
  const cities = getActiveCities();

  const staticPages = [
    '',
    '/about',
    '/categories',
    '/cities',
    '/gallery',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/refund-policy',
  ].map((route) => ({
    url: `${siteConfig.seo.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const categoryPages = categories.map((c) => ({
    url: `${siteConfig.seo.siteUrl}/categories/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const cityPages = cities.map((c) => ({
    url: `${siteConfig.seo.siteUrl}/cities/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...cityPages];
}
