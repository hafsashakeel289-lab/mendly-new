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
            // Cards 2 & 3 (idx 1, 2): cream front / green back; Cards 1 & 4 (idx 0, 3): green front / cream back
            const isCreamFront = idx === 1 || idx === 2;

            const frontSurface = isCreamFront
              ? 'border-[#0E2A20]/12 bg-[#F9F4EE] text-[#0E2A20] shadow-[var(--shadow-soft-lg)]'
              : 'border-[#F9F4EE]/15 bg-[#1F4D3A] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]';
            const backSurface = isCreamFront
              ? 'border-[#EFB748]/45 bg-[#1F4D3A] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]'
              : 'border-[#EFB748]/55 bg-[#F9F4EE] text-[#0E2A20] shadow-[var(--shadow-soft-lg)]';

            const frontNumColor = isCreamFront ? 'text-[#224F3B]' : 'text-[#EFB748]';
            const frontLabelColor = isCreamFront ? 'text-[#224F3B]/80' : 'text-[#EFB748]';
            const frontTitleColor = isCreamFront ? 'text-[#0E2A20]' : 'text-[#F9F4EE]';
            const frontBodyColor = isCreamFront ? 'text-[#224F3B]' : 'text-[#DCE5DA]/88';
            const frontFooterColor = isCreamFront
              ? 'border-[#0E2A20]/12 text-[#224F3B]/80'
              : 'border-[#F9F4EE]/14 text-[#DCE5DA]/80';

            const backLabelColor = isCreamFront ? 'text-[#EFB748]' : 'text-[#224F3B]';
            const backTitleColor = isCreamFront ? 'text-[#F9F4EE]' : 'text-[#0E2A20]';
            const backBodyColor = isCreamFront ? 'text-[#DCE5DA]/90' : 'text-[#224F3B]';
            const backFooterColor = isCreamFront
              ? 'border-[#F9F4EE]/14 text-[#DCE5DA]/80'
              : 'border-[#0E2A20]/12 text-[#224F3B]/80';

            return (
              <div key={card.id} data-scatter-card="" className="will-change-transform">
                <button
                  type="button"
                  data-flipped={isFlipped ? 'true' : 'false'}
                  aria-pressed={isFlipped}
                  onClick={() => toggleCard(card.id)}
                  className="flip-card-scene group block h-[310px] w-full cursor-pointer rounded-[24px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748] sm:h-[320px] lg:h-[330px]"
                >
                  <div className="flip-card-inner h-full w-full">
                    {/* Front: Problem */}
                    <div
                      className={`flip-card-face absolute inset-0 flex flex-col justify-between rounded-[24px] border p-6 ${frontSurface}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-[family-name:var(--font-poppins)] text-xs font-semibold tabular-nums ${frontNumColor}`}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={`text-[10.5px] font-semibold uppercase tracking-[0.12em] ${frontLabelColor}`}
                          >
                            THE PROBLEM
                          </span>
                        </div>
                        <h3
                          className={`mt-4 font-[family-name:var(--font-poppins)] text-[length:var(--text-h4)] font-semibold leading-snug ${frontTitleColor}`}
                        >
                          {card.problem}
                        </h3>
                        {card.problemDescription ? (
                          <p
                            className={`mt-2.5 text-[14px] leading-[1.5] ${frontBodyColor}`}
                          >
                            {card.problemDescription}
                          </p>
                        ) : null}
                      </div>

                      <div
                        className={`flex items-center justify-between border-t pt-3 text-xs ${frontFooterColor}`}
                      >
                        <span>{card.tapHint}</span>
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Back: How Mendly helps */}
                    <div
                      className={`flip-card-face flip-card-back absolute inset-0 flex flex-col justify-between rounded-[24px] border p-6 ${backSurface}`}
                    >
                      <div>
                        <span
                          className={`block text-[10.5px] font-semibold uppercase tracking-[0.12em] ${backLabelColor}`}
                        >
                          HOW MENDLY HELPS
                        </span>
                        <h3
                          className={`mt-4 font-[family-name:var(--font-poppins)] text-[length:var(--text-h4)] font-semibold leading-snug ${backTitleColor}`}
                        >
                          {card.answer}
                        </h3>
                        {card.answerDescription ? (
                          <p
                            className={`mt-2.5 text-[14px] leading-[1.5] ${backBodyColor}`}
                          >
                            {card.answerDescription}
                          </p>
                        ) : null}
                      </div>

                      <div
                        className={`flex items-center justify-between border-t pt-3 text-xs ${backFooterColor}`}
                      >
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
