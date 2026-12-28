'use client';

import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  gsap,
  registerGsapPlugins,
  ScrollTrigger,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import type { WhatYouGainContent } from '@/content/home-sections';

interface WhatYouGainSectionProps {
  content: WhatYouGainContent;
}

export function WhatYouGainSection({ content }: WhatYouGainSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const totalCards = content.cards.length;

  useGSAP(
    () => {
      registerGsapPlugins();
      const section = sectionRef.current;
      if (prefersReduced || !section) {
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop pinned stacked deck: >= 900px width AND >= 650px height
      mm.add('(min-width: 900px) and (min-height: 650px)', () => {
        const cards = Array.from(
          section.querySelectorAll<HTMLLIElement>('[data-deck-card]'),
        );
        if (cards.length < 2) {
          return;
        }

        const dims = cards.map((card) =>
          card.querySelector<HTMLDivElement>('[data-deck-dim]'),
        );
        const arrows = cards.map((card) =>
          card.querySelector<HTMLDivElement>('[data-deck-arrow]'),
        );
        const benefits = cards.map((card) =>
          card.querySelector<HTMLDivElement>('[data-deck-benefit]'),
        );

        // Initial resting state: card 1 sits front-and-center, cards 2–5 wait below
        cards.forEach((card, idx) => {
          gsap.set(card, {
            y: idx === 0 ? 0 : 120,
            scale: 1,
            opacity: idx === 0 ? 1 : 0,
            zIndex: idx + 1,
            transformOrigin: 'top center',
          });
          if (dims[idx]) {
            gsap.set(dims[idx], { opacity: 0 });
          }
          if (arrows[idx]) {
            gsap.set(arrows[idx], {
              opacity: idx === 0 ? 1 : 0,
              scale: idx === 0 ? 1 : 0.85,
            });
          }
          if (benefits[idx]) {
            gsap.set(benefits[idx], {
              opacity: idx === 0 ? 1 : 0,
              y: idx === 0 ? 0 : 6,
            });
          }
        });

        // Total duration 5.0 units (~70vh scroll per card -> 350% total), no snapping
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 76px',
            end: '+=350%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              let idx = 0;
              if (p >= 0.74) idx = 4;
              else if (p >= 0.54) idx = 3;
              else if (p >= 0.34) idx = 2;
              else if (p >= 0.14) idx = 1;
              setActiveIndex((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        triggerRef.current = tl.scrollTrigger ?? null;

        for (let i = 0; i < cards.length - 1; i++) {
          const t = i * 1.0 + 0.2;
          const nextCard = cards[i + 1];
          const prevCard = cards[i];
          const prev2Card = i >= 1 ? cards[i - 1] : null;
          const prev3Card = i >= 2 ? cards[i - 2] : null;

          // Incoming card slides up from below and settles on top
          tl.to(
            nextCard,
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
            },
            t,
          );

          // Card directly underneath scales to 0.95, moves up 14px, and dims so its stacked edge shows
          tl.to(
            prevCard,
            {
              scale: 0.95,
              y: -14,
              duration: 0.6,
              ease: 'power2.out',
            },
            t,
          );
          if (dims[i]) {
            tl.to(
              dims[i],
              { opacity: 0.22, duration: 0.6, ease: 'power2.out' },
              t,
            );
          }

          // Two cards deep subtly recedes behind the stacked edge
          if (prev2Card) {
            tl.to(
              prev2Card,
              {
                scale: 0.9,
                y: -26,
                duration: 0.6,
                ease: 'power2.out',
              },
              t,
            );
            if (dims[i - 1]) {
              tl.to(
                dims[i - 1],
                { opacity: 0.42, duration: 0.6, ease: 'power2.out' },
                t,
              );
            }
          }

          // Deeper cards tuck away softly so at most 2 stacked edges show
          if (prev3Card) {
            tl.to(
              prev3Card,
              { opacity: 0, duration: 0.35, ease: 'power1.out' },
              t,
            );
          }

          // Active card's arrow and benefit fade in just after it lands
          const nextArrow = arrows[i + 1];
          const nextBenefit = benefits[i + 1];
          if (nextArrow) {
            tl.to(
              nextArrow,
              {
                opacity: 1,
                scale: 1,
                duration: 0.2,
                ease: 'power2.out',
              },
              t + 0.56,
            );
          }
          if (nextBenefit) {
            tl.to(
              nextBenefit,
              {
                opacity: 1,
                y: 0,
                duration: 0.22,
                ease: 'power2.out',
              },
              t + 0.58,
            );
          }
        }

        // Short hold on card 5 before unpinning (total duration = 5.0)
        tl.to({}, { duration: 0.98 }, 4.02);

        return () => {
          triggerRef.current = null;
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  const handleDotClick = (index: number) => {
    const st = triggerRef.current;
    if (st) {
      // Card 0 rests at 0; cards 1–4 are fully landed with arrow & benefit visible at i / 5
      const targetProgress = index / totalCards;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({
        top: targetY,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      setActiveIndex(index);
      return;
    }

    const card = sectionRef.current?.querySelector<HTMLElement>(
      `[data-deck-card="${index}"]`,
    );
    if (card) {
      card.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }
    setActiveIndex(index);
  };

  // Single HTML ordered list stays in server HTML for SEO and screen readers.
  // Reduced motion keeps all cards stacked normally without overlapping.
  const deckStageClasses = prefersReduced
    ? 'space-y-5'
    : 'space-y-5 [@media(min-width:900px)_and_(min-height:650px)]:relative [@media(min-width:900px)_and_(min-height:650px)]:h-[318px] [@media(min-width:900px)_and_(min-height:650px)]:space-y-0 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:h-[292px]';

  const cardPositionClasses = prefersReduced
    ? 'relative'
    : 'relative [@media(min-width:900px)_and_(min-height:650px)]:absolute [@media(min-width:900px)_and_(min-height:650px)]:inset-0';

  return (
    <section
      ref={sectionRef}
      id="what-you-gain"
      aria-labelledby="what-you-gain-heading"
      className={`relative flex w-full scroll-mt-[72px] flex-col items-center justify-center overflow-x-clip bg-[#DCE5DA] px-4 pb-24 pt-14 text-[#0E2A20] sm:scroll-mt-[76px] sm:px-6 ${
        prefersReduced
          ? 'lg:py-16'
          : '[@media(min-width:900px)_and_(min-height:650px)]:h-[calc(100svh-76px)] [@media(min-width:900px)_and_(min-height:650px)]:py-6 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:py-3'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[960px] flex-col items-center">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl shrink-0 text-center">
          <h2
            id="what-you-gain-heading"
            className="font-[family-name:var(--font-poppins)] text-[clamp(30px,3.5vw,48px)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E2A20] [@media(min-width:900px)_and_(max-height:749px)]:text-[32px]"
          >
            {content.title}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.45] text-[#224F3B] sm:text-[16px] [@media(min-width:900px)_and_(max-height:749px)]:mt-1 [@media(min-width:900px)_and_(max-height:749px)]:text-[14.5px]">
            {content.line}
          </p>
        </div>

        {/* Single semantic card deck (stacked vertically on mobile / short screens / reduced motion) */}
        <div
          className={`mt-8 w-full max-w-[960px] shrink-0 ${
            prefersReduced
              ? ''
              : '[@media(min-width:900px)_and_(min-height:650px)]:mt-5 [@media(min-width:900px)_and_(min-height:650px)]:pt-7 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:mt-3 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:pt-6'
          }`}
        >
          <ol className={`list-none ${deckStageClasses}`}>
            {content.cards.map((card, idx) => (
              <li
                key={card.id}
                data-deck-card={idx}
                className={cardPositionClasses}
              >
                <article className="relative flex h-full w-full flex-col overflow-hidden rounded-[24px] border border-[#0E2A20]/12 bg-[#FFFFFF] shadow-[0_24px_56px_-20px_rgba(14,42,32,0.22)]">
                  {/* Subtle dim overlay for cards receding underneath in the deck */}
                  <div
                    data-deck-dim=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-30 rounded-[24px] bg-[#0E2A20] opacity-0"
                  />

                  {/* Top split halves: Cream "Before" | Gold circle arrow | #14362A "With Mendly" */}
                  <div className="relative grid flex-1 grid-cols-1 md:grid-cols-2">
                    {/* Left half: Before (cream) */}
                    <div className="flex flex-col justify-center bg-[#F9F4EE] px-6 py-6 md:px-9 md:pr-12 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:py-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#224F3B]/75">
                        {content.beforeLabel}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-poppins)] text-[clamp(18px,1.7vw,22px)] font-semibold leading-[1.22] tracking-[-0.015em] text-[#0E2A20]">
                        {card.beforeHeadline}
                      </h3>
                      {card.beforeBody ? (
                        <p className="mt-1.5 text-[14.5px] leading-[1.5] text-[#224F3B]">
                          {card.beforeBody}
                        </p>
                      ) : null}
                    </div>

                    {/* Center: gold circle with single arrow */}
                    <div
                      data-deck-arrow=""
                      aria-hidden="true"
                      className="z-20 -my-5 flex justify-center md:absolute md:left-1/2 md:top-1/2 md:my-0 md:-translate-x-1/2 md:-translate-y-1/2"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-[#FFFFFF]/80 bg-[#EFB748] text-[#0E2A20] shadow-[0_8px_20px_-6px_rgba(14,42,32,0.35)]">
                        <ArrowRight
                          className="h-5 w-5 rotate-90 md:rotate-0"
                          strokeWidth={2.5}
                        />
                      </span>
                    </div>

                    {/* Right half: With Mendly (#14362A) */}
                    <div className="flex flex-col justify-center bg-[#14362A] px-6 py-6 text-[#F9F4EE] md:px-9 md:pl-12 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:py-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EFB748]">
                        {content.withMendlyLabel}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-poppins)] text-[clamp(18px,1.7vw,22px)] font-semibold leading-[1.22] tracking-[-0.015em] text-[#F9F4EE]">
                        {card.withMendlyHeadline}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.5] text-[#DCE5DA]/88">
                        {card.withMendlyBody}
                      </p>
                    </div>
                  </div>

                  {/* Bottom strip: You can ask | Your benefit | Plan badge */}
                  <div className="grid shrink-0 grid-cols-1 gap-3 border-t border-[#0E2A20]/10 bg-[#FFFFFF] px-6 py-4 sm:grid-cols-[1fr_1.2fr_auto] sm:items-center sm:gap-5 md:px-8 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:py-3">
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#224F3B]/72">
                        {content.askLabel}
                      </p>
                      <p className="mt-0.5 text-[13.5px] font-medium leading-snug text-[#0E2A20]">
                        {card.ask}
                      </p>
                    </div>

                    <div data-deck-benefit="" className="min-w-0">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#224F3B]/72">
                        {content.benefitLabel}
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-[#224F3B]">
                        {card.benefit}
                      </p>
                    </div>

                    <div className="flex sm:justify-end">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-[11.5px] font-semibold ${
                          card.plan === 'All plans'
                            ? 'bg-[#DCE5DA] text-[#0E2A20]'
                            : 'bg-[#EFB748]/22 text-[#0E2A20] ring-1 ring-[#EFB748]/60'
                        }`}
                      >
                        {card.plan}
                      </span>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Counter "1 / 5" and five clickable dots */}
        <div
          className={`mt-6 flex shrink-0 items-center justify-center gap-4 ${
            prefersReduced
              ? ''
              : '[@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:mt-3.5'
          }`}
        >
          <span
            aria-live="polite"
            className="text-[13px] font-semibold tabular-nums text-[#0E2A20]"
          >
            {activeIndex + 1} / {totalCards}
          </span>
          <div
            role="group"
            aria-label="Jump to gain card"
            className="flex items-center gap-2"
          >
            {content.cards.map((card, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleDotClick(idx)}
                  aria-label={`Card ${idx + 1}: ${card.beforeHeadline}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] ${
                    isActive
                      ? 'w-7 bg-[#14362A]'
                      : 'w-2.5 bg-[#0E2A20]/25 hover:bg-[#0E2A20]/50'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Small note below the dots */}
        <p className="mt-3 shrink-0 text-center text-[12.5px] leading-snug text-[#224F3B] [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:mt-2">
          {content.footerLine}
        </p>
      </div>
    </section>
  );
}
