import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Lock, MessageSquare, Shield } from 'lucide-react';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { TrustShieldHero } from '@/components/sections/trust-shield-hero';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { siteContent } from '@/content/site';
import { trustContent } from '@/content/trust';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Trust & Security | Mendly AI Assistant',
  description: trustContent.seo.description,
  path: '/trust',
});

const PILLAR_ICONS = {
  'computer-access': Shield,
  'your-data': Lock,
  'messaging-and-calls': MessageSquare,
} as const;

export default function TrustPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Trust', path: '/trust' },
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
        <TrustShieldHero
          content={{
            eyebrow: trustContent.eyebrow,
            heading: trustContent.heading,
            subheading: trustContent.subheading,
            shieldAriaLabel: trustContent.shieldAriaLabel,
          }}
        />

        {trustContent.pillars.map((pillar, index) => {
          const isDark = index % 2 === 1;
          const Icon =
            PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Shield;

          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className={`relative overflow-x-clip py-[var(--spacing-section-md)] ${
                isDark
                  ? 'bg-[#0E2A20] text-[#F9F4EE]'
                  : 'bg-[#F9F4EE] text-[#0E2A20]'
              }`}
            >
              <Container>
                <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] md:items-start md:gap-12">
                  <div>
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-[16px] ${
                        isDark
                          ? 'bg-[#224F3B] text-[#EFB748]'
                          : 'bg-[#DCE5DA] text-[#0E2A20]'
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <Eyebrow tone={isDark ? 'dark' : 'cream'} className="mt-5">
                      {pillar.eyebrow}
                    </Eyebrow>
                    <Heading
                      as="h2"
                      tone={isDark ? 'dark' : 'cream'}
                      className="mt-2"
                    >
                      {pillar.heading}
                    </Heading>
                  </div>

                  <div
                    className={`rounded-[24px] border p-7 sm:p-8 ${
                      isDark
                        ? 'border-[#F9F4EE]/14 bg-[#123326]'
                        : 'border-[#0E2A20]/12 bg-[#FFFFFF] shadow-[var(--shadow-soft-sm)]'
                    }`}
                  >
                    <ul className="space-y-4">
                      {pillar.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isDark
                                ? 'bg-[#EFB748]/20 text-[#EFB748]'
                                : 'bg-[#224F3B]/12 text-[#224F3B]'
                            }`}
                            aria-hidden="true"
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                          </span>
                          <span
                            className={`text-[length:var(--text-body)] leading-relaxed ${
                              isDark ? 'text-[#F9F4EE]/88' : 'text-[#0E2A20]'
                            }`}
                          >
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {pillar.placeholderNote ? (
                      <p
                        className={`mt-6 border-t pt-5 text-sm leading-relaxed ${
                          isDark
                            ? 'border-[#F9F4EE]/12 text-[#DCE5DA]/78'
                            : 'border-[#0E2A20]/10 text-[#224F3B]'
                        }`}
                      >
                        {pillar.placeholderNote}
                      </p>
                    ) : null}
                  </div>
                </div>
              </Container>
            </section>
          );
        })}

        {/* Security question CTA (night) */}
        <section className="relative overflow-x-clip bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow tone="dark">{trustContent.cta.eyebrow}</Eyebrow>
              <Heading as="h2" tone="dark" className="mt-3">
                {trustContent.cta.heading}
              </Heading>
              <p className="mt-5 text-[length:var(--text-body-lg)] leading-relaxed text-[#DCE5DA]/88">
                {trustContent.cta.prefix}
                <span className="font-semibold text-[#EFB748]">
                  {trustContent.cta.emailPlaceholder}
                </span>
                {trustContent.cta.suffix}
              </p>
              <div className="mt-8">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full border-[#F9F4EE]/30 text-[#F9F4EE] hover:border-[#F9F4EE]/70 hover:bg-[#F9F4EE]/8"
                >
                  <Link href={trustContent.cta.secondaryLinkHref}>
                    {trustContent.cta.secondaryLinkLabel}
                  </Link>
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
