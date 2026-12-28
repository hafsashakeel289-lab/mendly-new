import Link from 'next/link';
import { Reveal } from '@/components/motion/reveal';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import type { FinalCtaContent } from '@/types/content';

interface FinalCtaSectionProps {
  content: FinalCtaContent;
}

export function FinalCtaSection({ content }: FinalCtaSectionProps) {
  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]"
    >
      {/* Subtle gold grain wave (zero Three.js, calm and still under reduced motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(900px 360px at 50% 92%, rgba(239, 183, 72, 0.24), rgba(34, 79, 59, 0.36) 46%, transparent 78%)',
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[240px] w-full opacity-55 sm:h-[280px]"
      >
        <defs>
          <linearGradient id="mendly-gold-wave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EFB748" stopOpacity="0.06" />
            <stop offset="45%" stopColor="#EFB748" stopOpacity="0.34" />
            <stop offset="75%" stopColor="#224F3B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#EFB748" stopOpacity="0.08" />
          </linearGradient>
          <filter id="mendly-gold-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.1" />
            </feComponentTransfer>
          </filter>
        </defs>
        <path
          d="M0,210 C280,110 560,290 900,175 C1120,100 1290,190 1440,145 L1440,320 L0,320 Z"
          fill="url(#mendly-gold-wave)"
        />
        <rect
          width="1440"
          height="320"
          filter="url(#mendly-gold-grain)"
          opacity="0.5"
        />
      </svg>

      <Container width="narrow" className="relative z-10 text-center">
        <Reveal y={16}>
          <Heading as="h2" size="h1" tone="dark">
            {content.heading}
          </Heading>
          <div className="mt-9">
            <Button
              asChild
              variant="primary"
              size="lg"
              className="rounded-full px-8 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Link href={content.ctaHref}>{content.ctaLabel}</Link>
            </Button>
          </div>
          <p className="mt-5 text-sm text-[#DCE5DA]/78">{content.note}</p>
        </Reveal>
      </Container>
    </section>
  );
}
