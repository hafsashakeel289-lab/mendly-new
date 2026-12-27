import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { TrackedLink } from '@/components/ui/tracked-link';
import { homeContent } from '@/content/home';
import { soloAgentsContent } from '@/content/pages';
import { pricingContent } from '@/content/pricing';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: soloAgentsContent.seo.title,
  description: soloAgentsContent.seo.description,
  path: '/solo-agents',
});

export default function SoloAgentsPage() {
  const soloPlans = pricingContent.plans.filter(
    (plan) => plan.id === 'assistant' || plan.id === 'growth',
  );
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Solo agents', path: '/solo-agents' },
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

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* Hero (night) */}
        <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow tone="dark">{soloAgentsContent.eyebrow}</Eyebrow>
              <Heading as="h1" size="display" tone="dark" className="mt-4">
                {soloAgentsContent.heading}
              </Heading>
              <p className="mx-auto mt-6 max-w-[56ch] text-[length:var(--text-body-lg)] leading-[1.68] text-[#F9F4EE]/84">
                {soloAgentsContent.subheading}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button asChild variant="primary" size="lg" className="rounded-full">
                  <TrackedLink
                    href={soloAgentsContent.trialHref}
                    event="cta_click"
                    eventProps={{ location: 'solo_hero', plan: 'growth' }}
                  >
                    {soloAgentsContent.trialCta}
                  </TrackedLink>
                </Button>
              </div>
            </div>
          </Container>
        </section>

        {/* A typical day (cream) */}
        <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
          <Container>
            <div className="mx-auto max-w-3xl">
              <Eyebrow tone="cream">{soloAgentsContent.dayEyebrow}</Eyebrow>
              <Heading as="h2" tone="cream" className="mt-2">
                {soloAgentsContent.dayHeading}
              </Heading>

              <ol className="mt-10 space-y-4">
                {homeContent.dayTimeline.items.map((item, idx) => (
                  <li key={item.time}>
                    <Reveal delay={idx * 0.04}>
                      <div className="rounded-[20px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-6 shadow-[var(--shadow-soft-sm)] sm:flex sm:items-baseline sm:gap-6">
                        <span className="shrink-0 font-[family-name:var(--font-poppins)] text-sm font-semibold tabular-nums text-[#224F3B]">
                          {item.time}
                        </span>
                        <div className="mt-1 sm:mt-0">
                          <p className="font-[family-name:var(--font-poppins)] text-base font-semibold text-[#0E2A20]">
                            {item.prompt}
                          </p>
                          <p className="mt-1 text-sm text-[#224F3B]">{item.result}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        {/* Assistant & Growth plans (night) */}
        <section className="bg-[#0E2A20] py-[var(--spacing-section-md)] text-[#F9F4EE]">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow tone="dark">{soloAgentsContent.plansEyebrow}</Eyebrow>
              <Heading as="h2" tone="dark" className="mt-2">
                {soloAgentsContent.plansHeading}
              </Heading>
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
              {soloPlans.map((plan) => (
                <article
                  key={plan.id}
                  className={`flex h-full flex-col justify-between rounded-[24px] border p-8 ${
                    plan.highlighted
                      ? 'border-[#EFB748] bg-[#123326]'
                      : 'border-[#F9F4EE]/16 bg-[#0B221A]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-[family-name:var(--font-poppins)] text-xl font-semibold ${
                          plan.highlighted ? 'text-[#EFB748]' : 'text-[#F9F4EE]'
                        }`}
                      >
                        {plan.name}
                      </h3>
                      {plan.badge ? (
                        <span className="text-xs font-semibold text-[#EFB748]">
                          {plan.badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm text-[#DCE5DA]/82">{plan.tagline}</p>
                    <p className="mt-6 font-[family-name:var(--font-poppins)] text-4xl font-semibold tabular-nums">
                      {plan.price}
                      <span className="ml-1 text-sm font-normal text-[#DCE5DA]/78">
                        {plan.cadence}
                      </span>
                    </p>
                    <p className="mt-2 text-sm text-[#DCE5DA]/78">
                      {plan.setup} · {plan.users}
                    </p>
                  </div>

                  <div className="mt-8">
                    <Button
                      asChild
                      variant={plan.highlighted ? 'primary' : 'outline'}
                      size="lg"
                      className={`w-full rounded-full ${
                        plan.highlighted
                          ? ''
                          : 'border-[#F9F4EE]/30 text-[#F9F4EE] hover:border-[#F9F4EE]/70'
                      }`}
                    >
                      <TrackedLink
                        href={`/start?plan=${plan.id}`}
                        event="plan_select"
                        eventProps={{ plan: plan.id, location: 'solo_agents' }}
                      >
                        {plan.ctaLabel}
                      </TrackedLink>
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-8 text-center text-sm text-[#DCE5DA]/78">
              {soloAgentsContent.plansNote}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm">
              {soloAgentsContent.links.map((link) => (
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
      </main>

      <SiteFooter site={siteContent} />
    </>
  );
}
