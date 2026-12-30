import type { Metadata } from 'next';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { PricingAnimated } from '@/components/pricing/pricing-animated';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { pricingContent } from '@/content/pricing';
import { siteContent } from '@/content/site';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSoftwareApplicationJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Pricing | Mendly AI Assistant Plans',
  description: pricingContent.seo.description,
  path: '/pricing',
});

export default function PricingPage() {
  const schemas = [
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ]),
    buildSoftwareApplicationJsonLd(),
  ];

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />
      <PageFade>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <PricingAnimated content={pricingContent} />
        </main>
      </PageFade>
      <SiteFooter site={siteContent} />
    </>
  );
}