import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site.config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/thank-you', '/_next/'],
    },
    sitemap: `${siteConfig.seo.siteUrl}/sitemap.xml`,
  };
}
