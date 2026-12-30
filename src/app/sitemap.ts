import type { MetadataRoute } from 'next';
import { CATALOG_ITEMS } from '@/data/catalog';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gardenscape-1.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/shop`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/estimator`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
  ];

  const catalogRoutes: MetadataRoute.Sitemap = CATALOG_ITEMS.map((item) => ({
    url: `${SITE_URL}/shop/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...catalogRoutes];
}
