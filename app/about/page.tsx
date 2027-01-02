import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, User } from 'lucide-react';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { ShaderAurora } from '@/components/motion/kendal/shader-aurora';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { TrackedLink } from '@/components/ui/tracked-link';
import { aboutPageContent } from '@/content/pages';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: aboutPageContent.seo.title,
  description: aboutPageContent.seo.description,
  path: '/about',
});

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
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
                <Eyebrow tone="dark">{aboutPageContent.eyebrow}</Eyebrow>
                <Heading as="h1" size="display" tone="dark" className="mt-4">
                  {aboutPageContent.heading}
                </Heading>
              </div>
            </Container>
          </section>

          <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
            <Container>
              <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-start">
                <article className="rounded-[24px] border border-dashed border-[#0E2A20]/25 bg-[#DCE5DA]/60 p-6 text-center">
                  <figure className="flex aspect-[4/5] flex-col items-center justify-center">
                    <User className="h-10 w-10 text-[#224F3B]" aria-hidden="true" />
                    <figcaption className="mt-3 text-sm font-medium text-[#224F3B]">
                      {aboutPageContent.photoPlaceholder}
                    </figcaption>
                  </figure>
                </article>

                <article className="rounded-[24px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-8 shadow-[var(--shadow-soft-sm)]">
                  <Eyebrow tone="cream">{aboutPageContent.storyLabel}</Eyebrow>
                  <p className="mt-4 text-base leading-relaxed text-[#224F3B]">
                    {aboutPageContent.storyPlaceholder}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild variant="solid" size="default" className="rounded-full">
                      <TrackedLink
                        href={aboutPageContent.contactHref}
                        event="cta_click"
                        eventProps={{ location: 'about_contact' }}
                      >
                        {aboutPageContent.contactLabel}
                      </TrackedLink>
                    </Button>
                    <Button asChild variant="outline" size="default" className="rounded-full">
                      <TrackedLink
                        href={aboutPageContent.bookingHref}
                        event="booking_click"
                        eventProps={{ location: 'about_booking', topic: 'booking' }}
                      >
                        {aboutPageContent.bookingLabel}
                      </TrackedLink>
                    </Button>
                  </div>

                  <div className="mt-10 border-t border-[#0E2A20]/10 pt-6">
                    <p className="text-xs font-semibold tracking-[0.02em] text-[#224F3B]">
                      {aboutPageContent.internalLinksHeading}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      {aboutPageContent.internalLinks.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1 font-medium text-[#0E2A20] underline-offset-4 hover:underline"
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            </Container>
          </section>
        </main>
      </PageFade>

      <SiteFooter site={siteContent} />
    </>
  );
}