'use client';

import { useRef, type PointerEvent } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { Reveal } from '@/components/motion/reveal';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { featuresPageContent } from '@/content/features';

export function FeaturesUseCases() {
  const prefersReduced = useReducedMotion();
  const timelineSectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !timelineSectionRef.current || !trackRef.current) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const section = timelineSectionRef.current;
        if (!track || !section) return;

        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 120);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(850, getDistance() + 260)}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: timelineSectionRef, dependencies: [prefersReduced] },
  );

  const handleCardPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${rx.toFixed(
      2,
    )}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handleCardPointerLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <>
      {/* Who uses Mendly */}
      <section className="bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow tone="dark">{featuresPageContent.useCases.eyebrow}</Eyebrow>
            <Heading as="h2" tone="dark" className="mt-3">
              {featuresPageContent.useCases.heading}
            </Heading>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuresPageContent.useCases.cards.map((card, idx) => (
              <Reveal key={card.id} y={16} delay={idx * 0.06} className="h-full">
                <article
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={handleCardPointerLeave}
                  className="flex h-full flex-col justify-between rounded-[24px] border border-[#F9F4EE]/15 bg-[#123326] p-8 shadow-[var(--shadow-soft-dark)] transition-transform duration-200 ease-out will-change-transform"
                >
                  <div>
                    <Heading as="h3" size="h3" tone="dark">
                      {card.title}
                    </Heading>
                    <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[#DCE5DA]/86">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-8">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EFB748] underline-offset-4 hover:underline"
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* One ordinary Tuesday horizontal timeline */}
      <section
        ref={timelineSectionRef}
        className="relative overflow-x-clip bg-[#DCE5DA] py-[var(--spacing-section-md)] text-[#0E2A20] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-16"
      >
        <Container>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow tone="cream">{featuresPageContent.tuesday.eyebrow}</Eyebrow>
              <Heading as="h2" tone="cream" className="mt-3">
                {featuresPageContent.tuesday.heading}
              </Heading>
            </div>
            <p className="text-sm font-medium text-[#224F3B]">
              {featuresPageContent.tuesday.label}
            </p>
          </div>
        </Container>

        <div className="mt-10 px-[var(--spacing-container-x)] lg:mt-12 lg:overflow-hidden lg:px-12">
          <div
            ref={trackRef}
            className="relative flex flex-col gap-5 border-l border-[#0E2A20]/18 pl-6 lg:w-max lg:flex-row lg:gap-7 lg:border-l-0 lg:pl-0"
          >
            {featuresPageContent.tuesday.items.map((item) => (
              <Reveal key={item.time} y={12}>
                <article className="relative rounded-[24px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-7 shadow-[var(--shadow-soft-md)] lg:w-[350px] lg:shrink-0 lg:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-[#DCE5DA] bg-[#EFB748] lg:hidden"
                  />
                  <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold tabular-nums text-[#224F3B]">
                    {item.time}
                  </p>
                  <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-[length:var(--text-h4)] font-semibold leading-snug text-[#0E2A20]">
                    {item.prompt}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#224F3B]">
                    {item.result}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}