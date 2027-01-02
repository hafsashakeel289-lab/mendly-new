import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { ShaderAurora } from '@/components/motion/kendal/shader-aurora';
import { CoworkInteractive } from '@/components/sections/cowork-interactive';
import { FinalCtaSection } from '@/components/sections/final-cta-section';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { finalCtaUpdatedContent } from '@/content/home-sections';
import { coworkPageContent } from '@/content/kendal-pages';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: coworkPageContent.seo.title,
  description: coworkPageContent.seo.description,
  path: '/cowork',
});

export default function CoworkPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Cowork', path: '/cowork' },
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
          <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32">
            <ShaderAurora />
            <HeroOrb />
            <Container className="relative z-10">
              <div className="mx-auto max-w-3xl text-center">
                <Eyebrow tone="dark">{coworkPageContent.eyebrow}</Eyebrow>
                <Heading as="h1" size="display" tone="dark" className="mt-4">
                  {coworkPageContent.heading}
                </Heading>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#DCE5DA]/85 sm:text-lg">
                  {coworkPageContent.subheading}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button asChild variant="primary" size="lg" className="rounded-full">
                    <Link href="/start">{coworkPageContent.primaryCta}</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="rounded-full border-[#F9F4EE]/30 text-[#F9F4EE] hover:bg-[#F9F4EE]/10"
                  >
                    <Link href="/features">{coworkPageContent.secondaryCta}</Link>
                  </Button>
                </div>
              </div>
            </Container>
          </section>

          <CoworkInteractive />
          <FinalCtaSection content={finalCtaUpdatedContent} />
        </main>
      </PageFade>
      <SiteFooter site={siteContent} seamlessTop />
    </>
  );
}