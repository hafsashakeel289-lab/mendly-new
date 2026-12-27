import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqDirectory } from '@/components/sections/faq-directory';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { faqPageContent } from '@/content/pages';
import { siteContent } from '@/content/site';
import { getGroupedFaqItems } from '@/lib/faq-items';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: faqPageContent.seo.title,
  description: faqPageContent.seo.description,
  path: '/faq',
});

export default function FaqPage() {
  const items = getGroupedFaqItems();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ]);
  const faqSchema = buildFaqJsonLd(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <section className="bg-[#0E2A20] pb-16 pt-28 text-[#F9F4EE] sm:pb-20 sm:pt-32">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow tone="dark">{faqPageContent.eyebrow}</Eyebrow>
              <Heading as="h1" size="display" tone="dark" className="mt-4">
                {faqPageContent.heading}
              </Heading>
              <p className="mt-5 text-[length:var(--text-body-lg)] text-[#F9F4EE]/82">
                {faqPageContent.subheading}
              </p>
            </div>
          </Container>
        </section>

        <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
          <Container>
            <FaqDirectory content={faqPageContent} items={items} />
          </Container>
        </section>

        <section className="bg-[#0E2A20] py-[var(--spacing-section-md)] text-[#F9F4EE]">
          <Container>
            <div className="mx-auto max-w-xl text-center">
              <Heading as="h2" tone="dark">
                {faqPageContent.ctaHeading}
              </Heading>
              <div className="mt-7">
                <Button asChild variant="primary" size="lg" className="rounded-full">
                  <Link href={faqPageContent.ctaHref}>{faqPageContent.ctaLabel}</Link>
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooter site={siteContent} />
    </>
  );
}
