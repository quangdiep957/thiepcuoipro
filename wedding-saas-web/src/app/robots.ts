import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/api';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/templates', '/mau-thiep/', '/huong-dan', '/demo-'],
        disallow: [
          '/admin',
          '/dashboard',
          '/builder/',
          '/checkout/',
          '/weddings/',
          '/login',
          '/api/',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
