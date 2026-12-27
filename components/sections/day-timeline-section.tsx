'use client';

import { useRef, useState } from 'react';
import {
  gsap,
  registerGsapPlugins,
  ScrollTrigger,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { DayTimelineContent } from '@/types/content';

interface DayTimelineSectionProps {
  content: DayTimelineContent;
}

export function DayTimelineSection({ content }: DayTimelineSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [darkPhase, setDarkPhase] = useState(false);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !sectionRef.current || !trackRef.current) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 120);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(900, getScrollDistance() + 300)}`,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const shouldBeDark = self.progress > 0.42;
              setDarkPhase((prev) => (prev === shouldBeDark ? prev : shouldBeDark));
            },
          },
        });

        tl.to(
          track,
          {
            x: () => -getScrollDistance(),
            ease: 'none',
          },
          0,
        );

        tl.fromTo(
          section,
          { backgroundColor: '#F9F4EE' },
          { backgroundColor: '#0E2A20', ease: 'none' },
          0,
        );

        if (barRef.current) {
          tl.fromTo(
            barRef.current,
            { scaleX: 0.06 },
            { scaleX: 1, ease: 'none' },
            0,
          );
        }

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set(section, { clearProps: 'backgroundColor' });
          setDarkPhase(false);
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced, content.items.length] },
  );

  return (
    <section
      ref={sectionRef}
      id="day-with-mendly"
      className="relative overflow-x-clip bg-gradient-to-b from-[#F9F4EE] via-[#DCE5DA] to-[#0E2A20] py-[var(--spacing-section-md)] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:bg-[#F9F4EE] lg:bg-none lg:py-16"
    >
      <Container>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow
              tone={darkPhase ? 'dark' : 'cream'}
              className="transition-colors duration-300"
            >
              {content.eyebrow}
            </Eyebrow>
            <Heading
              as="h2"
              tone={darkPhase ? 'dark' : 'cream'}
              className="mt-3 transition-colors duration-300"
            >
              {content.heading}
            </Heading>
          </div>
          <p
            className={`text-sm font-medium transition-colors duration-300 ${
              darkPhase ? 'text-[#DCE5DA]/85' : 'text-[#224F3B]'
            }`}
          >
            {content.label}
          </p>
        </div>

        {/* Desktop horizontal progress rail */}
        <div
          aria-hidden="true"
          className={`mt-10 hidden h-[2px] w-full overflow-hidden rounded-full lg:block ${
            darkPhase ? 'bg-[#F9F4EE]/15' : 'bg-[#0E2A20]/12'
          }`}
        >
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#EFB748]"
            style={{ transform: 'scaleX(0.06)' }}
          />
        </div>
      </Container>

      {/* Desktop horizontal track / Mobile vertical timeline */}
      <div className="mt-10 px-[var(--spacing-container-x)] lg:mt-12 lg:overflow-hidden lg:px-12">
        <div
          ref={trackRef}
          className="relative flex flex-col gap-5 border-l border-[#0E2A20]/18 pl-6 lg:w-max lg:flex-row lg:gap-7 lg:border-l-0 lg:pl-0"
        >
          {content.items.map((item) => (
            <article
              key={item.time}
              className={`relative rounded-[24px] border p-7 transition-colors duration-300 lg:w-[360px] lg:shrink-0 lg:p-8 ${
                darkPhase
                  ? 'border-[#F9F4EE]/15 bg-[#123326] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]'
                  : 'border-[#0E2A20]/12 bg-[#FFFFFF]/95 text-[#0E2A20] shadow-[var(--shadow-soft-md)]'
              }`}
            >
              {/* Mobile timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-[#F9F4EE] bg-[#EFB748] lg:hidden"
              />
              <p
                className={`font-[family-name:var(--font-poppins)] text-sm font-semibold tabular-nums ${
                  darkPhase ? 'text-[#EFB748]' : 'text-[#224F3B]'
                }`}
              >
                {item.time}
              </p>
              <h3
                className={`mt-4 font-[family-name:var(--font-poppins)] text-[length:var(--text-h3)] font-semibold leading-snug ${
                  darkPhase ? 'text-[#F9F4EE]' : 'text-[#0E2A20]'
                }`}
              >
                {item.prompt}
              </h3>
              <p
                className={`mt-3 text-[15px] leading-relaxed ${
                  darkPhase ? 'text-[#DCE5DA]/85' : 'text-[#224F3B]'
                }`}
              >
                {item.result}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
