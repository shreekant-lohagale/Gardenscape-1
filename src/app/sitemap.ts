import type { MetadataRoute } from 'next';
import { CATALOG_ITEMS } from '@/data/catalog';
import { PROJECTS } from '@/data/projects';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/projects`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/estimator`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/plant-finder`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/shop`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    // Uncomment once these 4 dedicated pages exist in src/app/:
    // { url: `${SITE_URL}/services/turnkey-landscaping`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    // { url: `${SITE_URL}/services/garden-maintenance-amc`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    // { url: `${SITE_URL}/wholesale-nursery`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    // { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const catalogRoutes: MetadataRoute.Sitemap = CATALOG_ITEMS.map((item) => ({
    url: `${SITE_URL}/shop/${item.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes, ...catalogRoutes];
}