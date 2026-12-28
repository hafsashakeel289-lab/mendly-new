import type { MetadataRoute } from 'next';
import { getPublishedPostsForSitemap } from '@/lib/blog/queries';
import { getSiteUrl } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl() ?? 'https://example.com';
  const lastModified = new Date();

  const routes: { path: string; priority: number }[] = [
    { path: '', priority: 1 },
    { path: '/features', priority: 0.9 },
    { path: '/pricing', priority: 0.9 },
    { path: '/blog', priority: 0.85 },
  
    { path: '/solo-agents', priority: 0.85 },
    { path: '/teams', priority: 0.85 },
    { path: '/faq', priority: 0.8 },
    { path: '/about', priority: 0.7 },
    { path: '/contact', priority: 0.7 },
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: route.priority,
  }));

  const posts = await getPublishedPostsForSitemap();
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated_at || post.created_at),
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [...staticEntries, ...postEntries];
}