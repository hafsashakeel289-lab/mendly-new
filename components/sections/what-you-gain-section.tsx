'use client';

import { useRef } from 'react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { WhatYouGainContent } from '@/content/home-sections';

interface WhatYouGainSectionProps {
  content: WhatYouGainContent;
}

export function WhatYouGainSection({ content }: WhatYouGainSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !sectionRef.current) return;

      const rows = sectionRef.current.querySelectorAll<HTMLElement>('[data-gain-row]');
      const cleanups: Array<() => void> = [];

      rows.forEach((row) => {
        const line = row.querySelector('[data-gain-arrow-line]');
        const head = row.querySelector('[data-gain-arrow-head]');
        const rightCard = row.querySelector('[data-gain-right]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 82%',
            once: true,
          },
        });

        if (line) {
          tl.from(line, {
            drawSVG: '0%',
            duration: 0.52,
            ease: 'power3.out',
          });
        }
        if (head) {
          tl.from(
            head,
            {
              opacity: 0,
              duration: 0.2,
              ease: 'power2.out',
            },
            '-=0.12',
          );
        }
        if (rightCard) {
          tl.from(
            rightCard,
            {
              x: 24,
              opacity: 0,
              duration: 0.55,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.15',
          );
        }

        cleanups.push(() => {
          tl.scrollTrigger?.kill();
          tl.kill();
        });
      });

      return () => {
        cleanups.forEach((fn) => fn());
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  return (
    <section
      ref={sectionRef}
      id="what-you-gain"
      aria-labelledby="what-you-gain-heading"
      className="relative overflow-x-clip bg-[#DCE5DA] py-[var(--spacing-section-lg)] text-[#0E2A20]"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="cream">{content.eyebrow}</Eyebrow>
          <Heading as="h2" id="what-you-gain-heading" tone="cream" className="mt-3">
            {content.heading}
          </Heading>
        </div>

        <div className="mt-12 space-y-4">
          {content.rows.map((row) => (
            <div
              key={row.id}
              data-gain-row=""
              className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_76px_1fr] md:gap-4"
            >
              {/* Today card */}
              <div className="rounded-[20px] border border-[#0E2A20]/12 bg-[#F9F4EE] p-6 shadow-[var(--shadow-soft-sm)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#224F3B]/75">
                  {content.todayLabel}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#0E2A20]">
                  {row.today}
                </p>
              </div>

              {/* Drawn gold arrow */}
              <div
                aria-hidden="true"
                className="flex justify-center py-1 md:py-0"
              >
                <svg
                  width="64"
                  height="24"
                  viewBox="0 0 64 24"
                  fill="none"
                  className="rotate-90 md:rotate-0"
                >
                  <line
                    data-gain-arrow-line=""
                    x1="2"
                    y1="12"
                    x2="56"
                    y2="12"
                    stroke="#EFB748"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    data-gain-arrow-head=""
                    d="M49 5L57 12L49 19"
                    stroke="#EFB748"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* With Mendly card */}
              <div
                data-gain-right=""
                className="rounded-[20px] border border-[#EFB748]/45 bg-[#14362A] p-6 text-[#F9F4EE] shadow-[var(--shadow-soft-md)]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EFB748]">
                  {content.withMendlyLabel}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#F9F4EE]">
                  {row.withMendly}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
