import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/api';
import { TEMPLATE_SEO_CATALOG } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/templates`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/huong-dan`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ];

  const templateSeoPages: MetadataRoute.Sitemap = TEMPLATE_SEO_CATALOG.map((tpl) => ({
    url: `${SITE_URL}/mau-thiep/${tpl.code}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const demoPages: MetadataRoute.Sitemap = TEMPLATE_SEO_CATALOG.map((tpl) => ({
    url: `${SITE_URL}/${tpl.previewSlug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...templateSeoPages, ...demoPages];
}
