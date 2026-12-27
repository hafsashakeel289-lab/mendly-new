import type { Metadata } from 'next';
import Link from 'next/link';
import { PricingComparison } from '@/components/sections/pricing-comparison';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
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

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* Hero & Plan cards (night) */}
        <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              backgroundImage:
                'radial-gradient(640px circle at 50% 16%, rgba(239, 183, 72, 0.14), rgba(34, 79, 59, 0.34) 42%, transparent 74%)',
            }}
          />

          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow tone="dark">{pricingContent.eyebrow}</Eyebrow>
              <Heading as="h1" size="display" tone="dark" className="mt-4">
                {pricingContent.heading}
              </Heading>
              <p className="mx-auto mt-6 max-w-[54ch] text-[length:var(--text-body-lg)] leading-[1.68] text-[#F9F4EE]/82">
                {pricingContent.subheading}
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:items-stretch lg:gap-7">
              {pricingContent.plans.map((plan) => (
                <div key={plan.id} className="relative h-full">
                  {plan.highlighted ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 -z-0 rounded-[32px] opacity-85 blur-2xl"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 50% 42%, rgba(239, 183, 72, 0.34), rgba(239, 183, 72, 0.06) 62%, transparent 82%)',
                      }}
                    />
                  ) : null}

                  <article
                    className={`relative z-10 flex h-full flex-col justify-between rounded-[24px] border p-8 sm:p-9 ${
                      plan.highlighted
                        ? 'border-[#EFB748] bg-[#123326] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]'
                        : 'border-[#F9F4EE]/16 bg-[#0B221A] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <h2
                          className={`font-[family-name:var(--font-poppins)] text-xl font-semibold ${
                            plan.highlighted
                              ? 'text-[#EFB748]'
                              : 'text-[#F9F4EE]'
                          }`}
                        >
                          {plan.name}
                        </h2>
                        {plan.badge ? (
                          <span className="text-xs font-semibold tracking-[0.02em] text-[#EFB748]">
                            {plan.badge}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-2 text-sm text-[#DCE5DA]/82">
                        {plan.tagline}
                      </p>

                      <div className="mt-7 flex items-baseline gap-1.5 tabular-nums">
                        <span className="font-[family-name:var(--font-poppins)] text-[clamp(2.3rem,3.6vw,3rem)] font-semibold leading-none text-[#F9F4EE]">
                          {plan.price}
                        </span>
                        <span className="text-sm text-[#DCE5DA]/78">
                          {plan.cadence}
                        </span>
                      </div>

                      <dl className="mt-6 space-y-2.5 border-t border-[#F9F4EE]/12 pt-5 text-sm">
                        <div className="flex items-baseline justify-between gap-3">
                          <dt className="text-[#DCE5DA]/68">
                            {pricingContent.setupLabel}
                          </dt>
                          <dd className="text-right font-medium text-[#F9F4EE]">
                            {plan.setup}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-3">
                          <dt className="text-[#DCE5DA]/68">
                            {pricingContent.usersLabel}
                          </dt>
                          <dd className="text-right font-medium text-[#F9F4EE]">
                            {plan.users}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-8">
                      <Button
                        asChild
                        variant={plan.highlighted ? 'primary' : 'outline'}
                        size="lg"
                        className={`w-full rounded-full ${
                          plan.highlighted
                            ? ''
                            : 'border-[#F9F4EE]/28 text-[#F9F4EE] hover:border-[#F9F4EE]/70 hover:bg-[#F9F4EE]/8'
                        }`}
                      >
                        <Link href={plan.ctaHref}>{plan.ctaLabel}</Link>
                      </Button>
                    </div>
                  </article>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-[#DCE5DA]/78">
              {pricingContent.trialNote}
            </p>
          </Container>
        </section>

        {/* Comparison section (cream) */}
        <section className="relative bg-[#F9F4EE] py-[var(--spacing-section-lg)] text-[#0E2A20]">
          <Container>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Eyebrow tone="cream">{pricingContent.comparison.eyebrow}</Eyebrow>
              <Heading as="h2" tone="cream" className="mt-3">
                {pricingContent.comparison.heading}
              </Heading>
            </div>

            <PricingComparison
              comparison={pricingContent.comparison}
              plans={pricingContent.plans}
            />
          </Container>
        </section>

        {/* Questions (sage) */}
        <section className="relative overflow-x-clip bg-[#DCE5DA] py-[var(--spacing-section-md)] text-[#0E2A20]">
          <Container>
            <div className="mx-auto max-w-3xl">
              <div className="text-center">
                <Eyebrow tone="cream">{pricingContent.questions.eyebrow}</Eyebrow>
                <Heading as="h2" tone="cream" className="mt-3">
                  {pricingContent.questions.heading}
                </Heading>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {pricingContent.questions.items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-[20px] border border-[#0E2A20]/12 bg-[#F9F4EE] p-6 shadow-[var(--shadow-soft-sm)]"
                  >
                    <h3 className="font-[family-name:var(--font-poppins)] text-base font-semibold text-[#0E2A20]">
                      {item.question}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#224F3B]">
                      {item.answer}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Closing CTA (night) */}
        <section className="relative overflow-x-clip bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <Heading as="h2" tone="dark">
                {pricingContent.cta.heading}
              </Heading>
              <div className="mt-8">
                <Button asChild variant="primary" size="lg" className="rounded-full">
                  <Link href={pricingContent.cta.buttonHref}>
                    {pricingContent.cta.buttonLabel}
                  </Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-[#DCE5DA]/78">
                {pricingContent.cta.note}
              </p>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooter site={siteContent} />
    </>
  );
}
