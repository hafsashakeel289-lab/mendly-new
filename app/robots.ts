// import type { MetadataRoute } from 'next';
// import { getSiteUrl } from '@/lib/seo';

// export default function robots(): MetadataRoute.Robots {
//   const baseUrl = getSiteUrl();
//   return {
//     rules: {
//       userAgent: '*',
//       allow: '/',
//       disallow: ['/api/', '/styleguide', '/privacy', '/terms', '/sms-terms'],
//     },
//     ...(baseUrl ? { sitemap: `${baseUrl}/sitemap.xml` } : {}),
//   };
// }
import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin', '/admin/', '/styleguide', '/privacy', '/terms', '/sms-terms'],
    },
    ...(baseUrl ? { sitemap: `${baseUrl}/sitemap.xml` } : {}),
  };
}