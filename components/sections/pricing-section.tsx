'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { PricingContent } from '@/types/content';

interface PricingSectionProps {
  content: PricingContent;
}

export function PricingSection({ content }: PricingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !sectionRef.current) return;

      const cards = sectionRef.current.querySelectorAll<HTMLElement>(
        '[data-stair-card]',
      );
      if (!cards.length) return;

      // Staircase rise: progressively offset start positions settling cleanly into row
      gsap.from(cards, {
        y: (idx: number) => 22 + idx * 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="scroll-mt-20 relative overflow-x-clip bg-[#F9F4EE] py-[var(--spacing-section-lg)] text-[#0E2A20]"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="cream">{content.eyebrow}</Eyebrow>
          <Heading as="h2" tone="cream" className="mt-3">
            {content.heading}
          </Heading>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:items-stretch lg:gap-7">
          {content.tiers.map((tier) => (
            <div key={tier.id} data-stair-card="" className="relative h-full">
              {/* Soft gold glow strictly behind Growth card */}
              {tier.highlighted ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 -z-0 rounded-[32px] opacity-80 blur-2xl"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 50% 45%, rgba(239, 183, 72, 0.38), rgba(239, 183, 72, 0.08) 60%, transparent 80%)',
                  }}
                />
              ) : null}

              <article
                className={`relative z-10 flex h-full flex-col justify-between rounded-[24px] border p-8 sm:p-10 ${
                  tier.highlighted
                    ? 'border-[#EFB748] bg-[#0E2A20] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]'
                    : 'border-[#0E2A20]/14 bg-[#FFFFFF] text-[#0E2A20] shadow-[var(--shadow-soft-md)]'
                }`}
              >
                <div>
                  <h3
                    className={`font-[family-name:var(--font-poppins)] text-xl font-semibold ${
                      tier.highlighted ? 'text-[#EFB748]' : 'text-[#0E2A20]'
                    }`}
                  >
                    {tier.name}
                  </h3>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span
                      className={`font-[family-name:var(--font-poppins)] text-[clamp(2.25rem,3.6vw,3rem)] font-semibold leading-none tabular-nums ${
                        tier.highlighted ? 'text-[#F9F4EE]' : 'text-[#0E2A20]'
                      }`}
                    >
                      {tier.price}
                    </span>
                    <span
                      className={`text-sm ${
                        tier.highlighted ? 'text-[#DCE5DA]/78' : 'text-[#224F3B]'
                      }`}
                    >
                      {tier.cadence}
                    </span>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-5 text-center">
          <p className="text-sm text-[#224F3B]">{content.note}</p>
          <Button asChild variant="solid" size="lg" className="rounded-full">
            <Link href={content.compareHref}>{content.compareLabel}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
