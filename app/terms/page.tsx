import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BarChart3, Briefcase, Users } from 'lucide-react';
import { AmbientStars } from '@/components/motion/kendal/ambient-stars';
import { CtaGlowSwell } from '@/components/motion/kendal/cta-glow-swell';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { ScrubHeading } from '@/components/motion/kendal/scrub-heading';
import { Reveal } from '@/components/motion/reveal';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { TrackedLink } from '@/components/ui/tracked-link';
import { teamsContent } from '@/content/pages';
import { pricingContent } from '@/content/pricing';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: teamsContent.seo.title,
  description: teamsContent.seo.description,
  path: '/teams',
});

const ICONS = {
  'lead-rotation': Users,
  deals: Briefcase,
  reports: BarChart3,
} as const;

export default function TeamsPage() {
  const teamPlan = pricingContent.plans.find((plan) => plan.id === 'team');
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Teams', path: '/teams' },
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
          {/* Hero (night) */}
          <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32">
            <AmbientStars />
            <HeroOrb />
            <Container className="relative z-10">
              <div className="mx-auto max-w-3xl text-center">
                <Eyebrow tone="dark">{teamsContent.eyebrow}</Eyebrow>
                <Heading as="h1" size="display" tone="dark" className="mt-4">
                  {teamsContent.heading}
                </Heading>
                <p className="mx-auto mt-6 max-w-[54ch] text-[length:var(--text-body-lg)] leading-[1.68] text-[#F9F4EE]/84">
                  {teamsContent.subheading}
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <Button asChild variant="primary" size="lg" className="rounded-full">
                    <TrackedLink
                      href={teamsContent.bookHref}
                      event="booking_click"
                      eventProps={{ location: 'teams_hero', topic: 'team' }}
                    >
                      {teamsContent.bookCta}
                    </TrackedLink>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="rounded-full border-[#F9F4EE]/30 text-[#F9F4EE] hover:border-[#F9F4EE]/70"
                  >
                    <TrackedLink
                      href={teamsContent.trialHref}
                      event="plan_select"
                      eventProps={{ plan: 'team', location: 'teams_hero' }}
                    >
                      {teamsContent.trialCta}
                    </TrackedLink>
                  </Button>
                </div>
              </div>
            </Container>
          </section>

          {/* Pillars (cream) */}
          <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
            <Container>
              <ScrubHeading className="mx-auto max-w-2xl text-center">
                <Eyebrow tone="cream">{teamsContent.pillarsEyebrow}</Eyebrow>
                <Heading as="h2" tone="cream" className="mt-2">
                  {teamsContent.pillarsHeading}
                </Heading>
              </ScrubHeading>

              <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
                {teamsContent.pillars.map((pillar, idx) => {
                  const Icon = ICONS[pillar.id as keyof typeof ICONS] ?? Users;
                  return (
                    <Reveal key={pillar.id} delay={idx * 0.08} className="h-full">
                      <GlowCard className="h-full border border-[#0E2A20]/12 bg-[#FFFFFF] shadow-[var(--shadow-soft-sm)] hover:border-[#EFB748]/55">
                        <article className="h-full p-7">
                          <div
                            className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#DCE5DA] text-[#0E2A20]"
                            aria-hidden="true"
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.8} />
                          </div>
                          <h3 className="mt-5 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
                            {pillar.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#224F3B]">
                            {pillar.description}
                          </p>
                        </article>
                      </GlowCard>
                    </Reveal>
                  );
                })}
              </div>
            </Container>
          </section>

          {/* Team Plan highlight (night) */}
          {teamPlan ? (
            <section className="relative isolate overflow-hidden bg-[#0E2A20] py-[var(--spacing-section-md)] text-[#F9F4EE]">
              <AmbientStars />
              <CtaGlowSwell />
              <Container className="relative z-10">
                <GlowCard className="mx-auto max-w-2xl border border-[#EFB748]/45 bg-[#123326]">
                  <div className="p-8 text-center sm:p-12">
                    <ScrubHeading>
                      <Eyebrow tone="dark">{teamsContent.planEyebrow}</Eyebrow>
                      <Heading as="h2" tone="dark" className="mt-2">
                        {teamsContent.planHeading}
                      </Heading>
                    </ScrubHeading>
                    <p className="mt-6 font-[family-name:var(--font-poppins)] text-5xl font-semibold tabular-nums">
                      {teamPlan.price}
                      <span className="ml-1 text-base font-normal text-[#DCE5DA]/80">
                        {teamPlan.cadence}
                      </span>
                    </p>
                    <p className="mt-2 text-sm text-[#DCE5DA]/82">
                      {teamPlan.setup} · {teamPlan.users}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                      <Button asChild variant="primary" size="lg" className="rounded-full">
                        <TrackedLink
                          href={teamsContent.bookHref}
                          event="booking_click"
                          eventProps={{ location: 'teams_plan', topic: 'team' }}
                        >
                          {teamsContent.bookCta}
                        </TrackedLink>
                      </Button>
                    </div>
                  </div>
                </GlowCard>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm">
                  {teamsContent.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-[#EFB748] underline-offset-4 hover:underline"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </Container>
            </section>
          ) : null}
        </main>
      </PageFade>

      <SiteFooter site={siteContent} />
    </>
  );
}