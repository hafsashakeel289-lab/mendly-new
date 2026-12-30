'use client';

import { useRef, type PointerEvent } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { AmbientStars } from '@/components/motion/kendal/ambient-stars';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { ScrubHeading } from '@/components/motion/kendal/scrub-heading';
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
  const progressBarRef = useRef<HTMLDivElement>(null);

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

        const tl = gsap.timeline({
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

        tl.to(track, { x: () => -getDistance(), ease: 'none' }, 0);
        if (progressBarRef.current) {
          tl.fromTo(progressBarRef.current, { scaleX: 0.08 }, { scaleX: 1, ease: 'none' }, 0);
        }

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: timelineSectionRef, dependencies: [prefersReduced] },
  );

  const handleCardPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || window.innerWidth < 900) return;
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
      <section className="relative isolate overflow-hidden bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]">
        <AmbientStars />
        <Container className="relative z-10">
          <ScrubHeading className="max-w-2xl">
            <Eyebrow tone="dark">{featuresPageContent.useCases.eyebrow}</Eyebrow>
            <Heading as="h2" tone="dark" className="mt-3">
              {featuresPageContent.useCases.heading}
            </Heading>
          </ScrubHeading>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuresPageContent.useCases.cards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }
                }
                className="h-full"
              >
                <GlowCard className="h-full rounded-[24px] border border-[#F9F4EE]/15 bg-[#123326] shadow-[var(--shadow-soft-dark)] hover:border-[#EFB748]/55">
                  <article
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                    className="flex h-full flex-col justify-between p-8 transition-transform duration-200 ease-out will-change-transform"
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
                </GlowCard>
              </motion.div>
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
          <ScrubHeading className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow tone="cream">{featuresPageContent.tuesday.eyebrow}</Eyebrow>
              <Heading as="h2" tone="cream" className="mt-3">
                {featuresPageContent.tuesday.heading}
              </Heading>
            </div>
            <p className="text-sm font-medium text-[#224F3B]">
              {featuresPageContent.tuesday.label}
            </p>
          </ScrubHeading>

          {/* Desktop horizontal scroll line */}
          <div
            aria-hidden="true"
            className="mt-8 hidden h-[2px] w-full overflow-hidden rounded-full bg-[#0E2A20]/12 lg:block"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#EFB748]"
              style={{ transform: 'scaleX(0.08)' }}
            />
          </div>
        </Container>

        <div className="mt-10 px-[var(--spacing-container-x)] lg:mt-12 lg:overflow-hidden lg:px-12">
          <div
            ref={trackRef}
            className="relative flex flex-col gap-5 border-l border-[#0E2A20]/18 pl-6 lg:w-max lg:flex-row lg:gap-7 lg:border-l-0 lg:pl-0"
          >
            {featuresPageContent.tuesday.items.map((item) => (
              <Reveal key={item.time} y={14}>
                <GlowCard className="rounded-[24px] border border-[#0E2A20]/12 bg-[#FFFFFF] shadow-[var(--shadow-soft-md)] hover:border-[#EFB748]/60 lg:w-[350px] lg:shrink-0">
                  <article className="relative p-7 lg:p-8">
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
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}