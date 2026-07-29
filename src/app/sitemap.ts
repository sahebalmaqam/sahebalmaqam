import type { MetadataRoute } from 'next';
import { SECTION_IDS } from '@/shared/constants/section-ids';

const ALL_SECTIONS = Object.values(SECTION_IDS).filter((v) => v !== 'home');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sahebalmaqam.com';
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
  ];

  const sectionRoutes: MetadataRoute.Sitemap = ALL_SECTIONS.map((section) => ({
    url: `${baseUrl}/${section}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...sectionRoutes];
}
