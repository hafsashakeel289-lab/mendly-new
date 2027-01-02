import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { SectionReveal } from '@/components/motion/kendal/section-reveal';
import { ShaderAurora } from '@/components/motion/kendal/shader-aurora';
import { FinalCtaSection } from '@/components/sections/final-cta-section';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { finalCtaUpdatedContent } from '@/content/home-sections';
import { solutionsOverviewContent } from '@/content/kendal-pages';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: solutionsOverviewContent.seo.title,
  description: solutionsOverviewContent.seo.description,
  path: '/solutions',
});

export default function SolutionsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Solutions', path: '/solutions' },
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
                <Eyebrow tone="dark">{solutionsOverviewContent.eyebrow}</Eyebrow>
                <Heading as="h1" size="display" tone="dark" className="mt-4">
                  {solutionsOverviewContent.heading}
                </Heading>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#DCE5DA]/85 sm:text-lg">
                  {solutionsOverviewContent.subheading}
                </p>
              </div>
            </Container>
          </section>

          <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
            <Container>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {solutionsOverviewContent.roles.map((role, idx) => (
                  <SectionReveal key={role.href} delay={idx * 0.06}>
                    <GlowCard className="h-full border border-[#0E2A20]/12 bg-white p-8 shadow-[var(--shadow-soft-sm)]">
                      <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#0E2A20]">
                        {role.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#224F3B]">{role.summary}</p>
                      <Link
                        href={role.href}
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2A20] underline-offset-4 hover:underline"
                      >
                        <span>Explore workflow</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </GlowCard>
                  </SectionReveal>
                ))}
              </div>
            </Container>
          </section>

          <FinalCtaSection content={finalCtaUpdatedContent} />
        </main>
      </PageFade>
      <SiteFooter site={siteContent} seamlessTop />
    </>
  );
}