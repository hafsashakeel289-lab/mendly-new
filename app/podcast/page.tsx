import type { Metadata } from 'next';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { ShaderAurora } from '@/components/motion/kendal/shader-aurora';
import { FinalCtaSection } from '@/components/sections/final-cta-section';
import { PodcastInteractive } from '@/components/sections/podcast-interactive';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { finalCtaUpdatedContent } from '@/content/home-sections';
import { podcastPageContent } from '@/content/kendal-pages';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: podcastPageContent.seo.title,
  description: podcastPageContent.seo.description,
  path: '/podcast',
});

export default function PodcastPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Podcast', path: '/podcast' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }}
      />
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />
      <PageFade>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32">
            <ShaderAurora />
            <HeroOrb />
            <Container className="relative z-10">
              <div className="mx-auto max-w-3xl text-center">
                <Eyebrow tone="dark">{podcastPageContent.eyebrow}</Eyebrow>
                <Heading as="h1" size="display" tone="dark" className="mt-4">
                  {podcastPageContent.heading}
                </Heading>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#DCE5DA]/85 sm:text-lg">
                  {podcastPageContent.subheading}
                </p>
              </div>
            </Container>
          </section>

          <PodcastInteractive />
          <FinalCtaSection content={finalCtaUpdatedContent} />
        </main>
      </PageFade>
      <SiteFooter site={siteContent} seamlessTop />
    </>
  );
}