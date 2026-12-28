'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { HomeTrustContent } from '@/content/home-sections';

interface TrustRowsSectionProps {
  content: HomeTrustContent;
}

export function TrustRowsSection({ content }: TrustRowsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      const section = sectionRef.current;
      const line = lineRef.current;
      if (!section || !line) return;

      if (prefersReduced) {
        gsap.set(line, { drawSVG: '100%' });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const list = section.querySelector<HTMLElement>('[data-trust-list]');
        if (!list) return;

        const lineTween = gsap.fromTo(
          line,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: list,
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );

        return () => {
          lineTween.scrollTrigger?.kill();
          lineTween.kill();
        };
      });

      const rows = section.querySelectorAll<HTMLElement>('[data-trust-row]');
      const rowTween = gsap.from(rows, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
      });

      return () => {
        rowTween.scrollTrigger?.kill();
        rowTween.kill();
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  return (
    <section
      ref={sectionRef}
      id="trust"
      aria-labelledby="home-trust-heading"
      className="relative overflow-x-clip bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
            <Heading as="h2" id="home-trust-heading" tone="dark" className="mt-3">
              {content.heading}
            </Heading>
            <p className="mt-4 text-[15px] leading-[1.68] text-[#DCE5DA]/80">
              {content.subheading}
            </p>
            <div className="mt-6">
              <Link
                href={content.linkHref}
                className="inline-flex items-center text-sm font-medium text-[#EFB748] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
              >
                {content.linkLabel}
              </Link>
            </div>
          </div>

          <div data-trust-list="" className="relative lg:col-span-8">
            {/* Gold vertical progress line filling down on scroll */}
            <svg
              aria-hidden="true"
              viewBox="0 0 4 600"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-4 left-[18px] top-4 hidden h-[calc(100%-32px)] w-1 md:block"
            >
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="600"
                stroke="#EFB748"
                strokeOpacity="0.18"
                strokeWidth="2"
              />
              <line
                ref={lineRef}
                x1="2"
                y1="0"
                x2="2"
                y2="600"
                stroke="#EFB748"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <ol className="space-y-4">
              {content.rows.map((row) => (
                <li
                  key={row.number}
                  data-trust-row=""
                  className="relative flex items-start gap-4 rounded-[20px] border border-[#F9F4EE]/12 bg-[#14362A] p-5 sm:gap-5 sm:p-6 md:pl-14"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EFB748]/55 bg-[#0E2A20] font-[family-name:var(--font-poppins)] text-xs font-semibold tabular-nums text-[#EFB748] md:absolute md:left-0.5 md:top-6"
                  >
                    {row.number}
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-snug text-[#F9F4EE]">
                      {row.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#DCE5DA]/82">
                      {row.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
