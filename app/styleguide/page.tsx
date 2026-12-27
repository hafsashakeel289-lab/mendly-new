import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/motion/reveal';
import { SplitHeading } from '@/components/motion/split-heading';
import { StyleguideShowcase } from '@/components/sections/styleguide-showcase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { GlowBackground } from '@/components/ui/glow-background';
import { Heading } from '@/components/ui/heading';
import { MendlyLogo } from '@/components/ui/logo';
import { Section } from '@/components/ui/section';
import { siteContent } from '@/content/site';
import { styleguideContent } from '@/content/styleguide';

export const metadata: Metadata = {
  title: 'Styleguide — Mendly Foundation',
  description: 'Internal design system and component preview.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function StyleguidePage() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      {/* Header / Intro — dark with GlowBackground */}
      <Section surface="dark" spacing="md">
        <GlowBackground tone="dark" position="top-right">
          <Container>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F9F4EE]/12 pb-6">
              <Link href="/" aria-label={siteContent.brand.name}>
                <MendlyLogo variant="light" animatedDot height={30} />
              </Link>
              <span className="text-xs text-[#DCE5DA]/75">
                {styleguideContent.noindexNote}
              </span>
            </div>

            <div className="mt-12 max-w-3xl">
              <Eyebrow tone="dark">{styleguideContent.eyebrow}</Eyebrow>
              <Heading as="h1" size="h1" tone="dark" className="mt-3">
                {styleguideContent.title}
              </Heading>
              <p className="mt-5 text-[length:var(--text-body-lg)] leading-[1.68] text-[#F9F4EE]/80">
                {styleguideContent.subtitle}
              </p>
            </div>
          </Container>
        </GlowBackground>
      </Section>

      {/* Colors, Radii, Shadows — cream */}
      <Section surface="cream" spacing="md">
        <Container className="space-y-16">
          <div>
            <Eyebrow tone="cream">Palette</Eyebrow>
            <Heading as="h2" tone="cream" className="mt-2">
              Core color tokens
            </Heading>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {styleguideContent.colors.map((color) => (
                <div
                  key={color.token}
                  className="overflow-hidden rounded-[16px] border border-[#0E2A20]/12 bg-[#FFFFFF] shadow-[var(--shadow-soft-sm)]"
                >
                  <div
                    className={`flex h-28 items-end p-4 ${color.textClass}`}
                    style={{ backgroundColor: color.hex }}
                  >
                    <span className="font-[family-name:var(--font-poppins)] text-sm font-semibold tabular-nums">
                      {color.hex}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                      {color.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#224F3B]/80">
                      {color.token}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#224F3B]">
                      {color.usage}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <Eyebrow tone="cream">Radii</Eyebrow>
              <Heading as="h3" tone="cream" className="mt-2">
                16px &amp; 24px corners
              </Heading>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {styleguideContent.radii.map((r) => (
                  <div
                    key={r.token}
                    className={`border border-[#0E2A20]/18 bg-[#DCE5DA]/60 p-6 ${r.className}`}
                  >
                    <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                      {r.name}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#224F3B]">
                      {r.token}: {r.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Eyebrow tone="cream">Elevation</Eyebrow>
              <Heading as="h3" tone="cream" className="mt-2">
                Soft shadows
              </Heading>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {styleguideContent.shadows.map((sh) => (
                  <div
                    key={sh.token}
                    className={`rounded-[16px] border border-[#0E2A20]/8 bg-[#FFFFFF] p-5 ${sh.className}`}
                  >
                    <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                      {sh.name}
                    </p>
                    <p className="mt-1 text-xs text-[#224F3B]">{sh.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Fluid Type Scale */}
          <div>
            <Eyebrow tone="cream">Typography</Eyebrow>
            <Heading as="h2" tone="cream" className="mt-2">
              Fluid clamp type scale (Poppins + Inter)
            </Heading>
            <div className="mt-8 divide-y divide-[#0E2A20]/12 border-y border-[#0E2A20]/12">
              {styleguideContent.typeScale.map((t) => (
                <div
                  key={t.token}
                  className="grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:items-baseline"
                >
                  <div className="lg:col-span-3">
                    <p className="text-sm font-semibold text-[#0E2A20]">{t.label}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#224F3B]/80">
                      {t.sizeFormula}
                    </p>
                  </div>
                  <div className="lg:col-span-9">
                    <p className={`${t.className} text-[#0E2A20]`}>{t.sample}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spacing tokens */}
          <div>
            <Eyebrow tone="cream">Spacing</Eyebrow>
            <Heading as="h3" tone="cream" className="mt-2">
              Fluid section &amp; container rhythm
            </Heading>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {styleguideContent.spacing.map((sp) => (
                <Card key={sp.token} tone="cream" radius="card">
                  <CardHeader>
                    <CardTitle className="text-base">{sp.name}</CardTitle>
                    <CardDescription className="font-mono text-[11px]">
                      {sp.token}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="font-mono text-xs text-[#224F3B]">
                    {sp.value}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Logo SVGs & Button variants on dark — dark */}
      <Section surface="dark" spacing="md">
        <Container className="space-y-14">
          <div>
            <Eyebrow tone="dark">{styleguideContent.logoSection.eyebrow}</Eyebrow>
            <Heading as="h2" tone="dark" className="mt-2">
              {styleguideContent.logoSection.heading}
            </Heading>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#DCE5DA]/80">
              {styleguideContent.logoSection.note}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-[24px] border border-[#F9F4EE]/15 bg-[#0E2A20] p-8 shadow-[var(--shadow-soft-dark)]">
                <MendlyLogo variant="light" animatedDot height={36} />
                <p className="mt-5 text-xs text-[#DCE5DA]/75">
                  {styleguideContent.logoSection.lightLabel}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#EFB748]">
                  /logo/mendly-light.svg
                </p>
              </div>

              <div className="rounded-[24px] border border-[#0E2A20]/15 bg-[#F9F4EE] p-8">
                <MendlyLogo variant="dark" animatedDot height={36} />
                <p className="mt-5 text-xs text-[#224F3B]">
                  {styleguideContent.logoSection.darkLabel}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#224F3B]/80">
                  /logo/mendly-dark.svg
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-[24px] border border-[#F9F4EE]/15 bg-[#123326] p-8">
                <Image
                  src="/favicon.svg"
                  alt="Mendly favicon"
                  width={48}
                  height={48}
                  referrerPolicy="no-referrer"
                />
                <div className="mt-5">
                  <p className="text-xs text-[#DCE5DA]/75">
                    {styleguideContent.logoSection.faviconLabel}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#EFB748]">
                    /app/icon.svg
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#F9F4EE]/12 pt-12">
            <Eyebrow tone="dark">Buttons</Eyebrow>
            <Heading as="h3" tone="dark" className="mt-2">
              {styleguideContent.componentsSection.darkButtonsLabel}
            </Heading>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-[#F9F4EE]">
              <Button variant="primary">Primary (gold)</Button>
              <Button variant="solid">Solid (forest)</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="link">Link action</Button>
            </div>
          </div>

          <div className="border-t border-[#F9F4EE]/12 pt-12">
            <Eyebrow tone="dark">{styleguideContent.motionSection.eyebrow}</Eyebrow>
            <SplitHeading
              as="h2"
              text={styleguideContent.motionSection.splitSample}
              className="mt-3 font-[family-name:var(--font-poppins)] text-[length:var(--text-h2)] font-semibold leading-[1.15] text-[#F9F4EE]"
            />
            <Reveal y={16} delay={0.1}>
              <p className="mt-4 max-w-2xl text-[length:var(--text-body)] leading-relaxed text-[#DCE5DA]/82">
                {styleguideContent.motionSection.body}
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Buttons on cream + full shadcn/ui interactive showcase */}
      <Section surface="cream" spacing="md">
        <Container className="space-y-12">
          <div>
            <Eyebrow tone="cream">{styleguideContent.componentsSection.eyebrow}</Eyebrow>
            <Heading as="h2" tone="cream" className="mt-2">
              {styleguideContent.componentsSection.heading}
            </Heading>
            <p className="mt-4 text-sm font-medium text-[#224F3B]">
              {styleguideContent.componentsSection.creamButtonsLabel}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-[#0E2A20]">
              <Button variant="solid">Solid (forest)</Button>
              <Button variant="primary">Primary (gold)</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="link">Link action</Button>
            </div>
          </div>

          <StyleguideShowcase />
        </Container>
      </Section>
    </main>
  );
}
