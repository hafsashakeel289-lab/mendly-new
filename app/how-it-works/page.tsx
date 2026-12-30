import type { Metadata } from 'next';
import { HowItWorksContent } from '@/components/how-it-works/how-it-works-content';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { howItWorksPageContent as howItWorksContent } from '@/content/how-it-works-page';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: howItWorksContent.seo.title,
  description: howItWorksContent.seo.description,
  path: '/how-it-works',
});

export default function HowItWorksPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'How it works', path: '/how-it-works' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
        }}
      />
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />
      <PageFade>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <HowItWorksContent />
        </main>
      </PageFade>
      <SiteFooter site={siteContent} />
    </>
  );
}