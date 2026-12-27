'use client';

import { useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import {
  Flip,
  gsap,
  registerGsapPlugins,
  ScrollTrigger,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { ProblemContent } from '@/types/content';

interface ProblemSectionProps {
  content: ProblemContent;
}

const SCATTER_CLASSES = [
  'lg:-translate-y-6 lg:-rotate-3',
  'lg:translate-y-8 lg:rotate-2',
  'lg:-translate-y-4 lg:rotate-3',
  'lg:translate-y-6 lg:-rotate-2',
];

export function ProblemSection({ content }: ProblemSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !gridRef.current) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const cards = Array.from(
          gridRef.current?.querySelectorAll<HTMLElement>('[data-scatter-card]') ??
            [],
        );
        if (!cards.length) return;

        // Apply initial scattered offsets, capture Flip state, then snap cleanly into aligned grid on scroll
        cards.forEach((card, i) => {
          card.classList.add(...SCATTER_CLASSES[i % SCATTER_CLASSES.length].split(' '));
        });

        const trigger = ScrollTrigger.create({
          trigger: gridRef.current,
          start: 'top 78%',
          once: true,
          onEnter: () => {
            const state = Flip.getState(cards);
            cards.forEach((card, i) => {
              card.classList.remove(
                ...SCATTER_CLASSES[i % SCATTER_CLASSES.length].split(' '),
              );
            });
            Flip.from(state, {
              duration: 0.78,
              ease: 'power3.out',
              stagger: 0.06,
            });
          },
        });

        return () => {
          trigger.kill();
          cards.forEach((card, i) => {
            card.classList.remove(
              ...SCATTER_CLASSES[i % SCATTER_CLASSES.length].split(' '),
            );
          });
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative overflow-x-clip bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
          <Heading as="h2" tone="dark" className="mt-3">
            {content.heading}
          </Heading>
          <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[#DCE5DA]/78">
            {content.subheading}
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {content.cards.map((card, idx) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            return (
              <div key={card.id} data-scatter-card="" className="will-change-transform">
                <button
                  type="button"
                  data-flipped={isFlipped ? 'true' : 'false'}
                  aria-pressed={isFlipped}
                  onClick={() => toggleCard(card.id)}
                  className="flip-card-scene group block h-[240px] w-full rounded-[24px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748] sm:h-[260px]"
                >
                  <div className="flip-card-inner h-full w-full">
                    {/* Front: Problem */}
                    <div className="flip-card-face absolute inset-0 flex flex-col justify-between rounded-[24px] border border-[#F9F4EE]/15 bg-[#123326] p-6 shadow-[var(--shadow-soft-dark)]">
                      <div>
                        <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold tabular-nums text-[#EFB748]">
                          0{idx + 1}
                        </span>
                        <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-[length:var(--text-h4)] font-semibold leading-snug text-[#F9F4EE]">
                          {card.problem}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#F9F4EE]/12 pt-3 text-xs text-[#DCE5DA]/70">
                        <span>{card.tapHint}</span>
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Back: Answer */}
                    <div className="flip-card-face flip-card-back absolute inset-0 flex flex-col justify-between rounded-[24px] border border-[#EFB748]/55 bg-[#F9F4EE] p-6 text-[#0E2A20] shadow-[var(--shadow-soft-lg)]">
                      <div>
                        <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold tabular-nums text-[#224F3B]">
                          0{idx + 1}
                        </span>
                        <p className="mt-4 font-[family-name:var(--font-poppins)] text-[length:var(--text-h4)] font-semibold leading-snug text-[#0E2A20]">
                          {card.answer}
                        </p>
                        {card.note ? (
                          <p className="mt-2.5 text-xs font-medium text-[#224F3B]">
                            {card.note}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex items-center justify-between border-t border-[#0E2A20]/12 pt-3 text-xs text-[#224F3B]/80">
                        <span>{card.backHint}</span>
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
