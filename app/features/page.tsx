import type { Metadata } from 'next';
import Link from 'next/link';
import { FeaturesShowcase } from '@/components/features/features-showcase';
import { FeaturesUseCases } from '@/components/features/features-use-cases';
import { AmbientStars } from '@/components/motion/kendal/ambient-stars';
import { CtaGlowSwell } from '@/components/motion/kendal/cta-glow-swell';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { ScrubHeading } from '@/components/motion/kendal/scrub-heading';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { featuresPageContent } from '@/content/features';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: featuresPageContent.seo.title,
  description: featuresPageContent.seo.description,
  path: '/features',
});

export default function FeaturesPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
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
          {/* Hero */}
          <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32">
            <AmbientStars />
            <HeroOrb />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                backgroundImage:
                  'radial-gradient(620px circle at 50% 18%, rgba(239, 183, 72, 0.14), rgba(34, 79, 59, 0.34) 44%, transparent 74%)',
              }}
            />
            <Container>
              <div className="mx-auto max-w-3xl text-center">
                <Eyebrow tone="dark">{featuresPageContent.hero.eyebrow}</Eyebrow>
                <Heading as="h1" size="display" tone="dark" className="mt-4">
                  {featuresPageContent.hero.heading}
                </Heading>
                <p className="mx-auto mt-5 max-w-[46ch] text-[length:var(--text-body-lg)] text-[#F9F4EE]/82">
                  {featuresPageContent.hero.subheading}
                </p>
              </div>
            </Container>
          </section>

          {/* 7 Feature groups + sticky side menu */}
          <FeaturesShowcase groups={featuresPageContent.groups} />

          {/* Who uses Mendly + One ordinary Tuesday */}
          <FeaturesUseCases />

          {/* Closing */}
          <section className="relative isolate overflow-hidden bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]">
            <AmbientStars />
            <CtaGlowSwell />
            <Container width="narrow" className="text-center">
              <ScrubHeading>
                <Heading as="h2" tone="dark">
                  {featuresPageContent.closing.heading}
                </Heading>
              </ScrubHeading>
              <div className="mt-8">
                <Button asChild variant="primary" size="lg" className="rounded-full px-8">
                  <Link href={featuresPageContent.closing.buttonHref}>
                    {featuresPageContent.closing.buttonLabel}
                  </Link>
                </Button>
              </div>
            </Container>
          </section>
        </main>
      </PageFade>

      <SiteFooter site={siteContent} />
    </>
  );
}