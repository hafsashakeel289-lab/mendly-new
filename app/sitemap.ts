import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl() ?? 'https://example.com';
  const lastModified = new Date();

  const routes: { path: string; priority: number }[] = [
    { path: '', priority: 1 },
    { path: '/pricing', priority: 0.9 },
    { path: '/trust', priority: 0.85 },
    { path: '/solo-agents', priority: 0.85 },
    { path: '/teams', priority: 0.85 },
    { path: '/faq', priority: 0.8 },
    { path: '/about', priority: 0.7 },
    { path: '/contact', priority: 0.7 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: route.priority,
  }));
}
