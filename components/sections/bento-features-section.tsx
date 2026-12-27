'use client';

import { useRef, type PointerEvent } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Flame,
  Home,
  Users,
} from 'lucide-react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { BentoFeaturesContent } from '@/types/content';

interface BentoFeaturesSectionProps {
  content: BentoFeaturesContent;
}

const ICONS = [CheckCircle2, Home, Flame, Users, BarChart3];

export function BentoFeaturesSection({ content }: BentoFeaturesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !sectionRef.current) return;

      const cards = sectionRef.current.querySelectorAll('[data-bento-card]');
      if (!cards.length) return;

      gsap.from(cards, {
        y: 24,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <section
      ref={sectionRef}
      id="features"
      className="scroll-mt-20 relative overflow-x-clip bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]"
    >
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
            <Heading as="h2" tone="dark" className="mt-3">
              {content.heading}
            </Heading>
          </div>
          <p className="text-xs text-[#DCE5DA]/72">{content.note}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {content.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const spanClass =
              item.span === 'wide' ? 'lg:col-span-6' : 'lg:col-span-4';

            return (
              <article
                key={item.id}
                data-bento-card=""
                onPointerMove={handlePointerMove}
                className={`bento-glow-card flex min-h-[200px] flex-col justify-between rounded-[24px] border border-[#F9F4EE]/14 bg-[#123326] p-7 shadow-[var(--shadow-soft-dark)] transition-colors duration-200 ${spanClass}`}
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#EFB748]/25 bg-[#0E2A20] text-[#EFB748]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="mt-8">
                  <h3 className="font-[family-name:var(--font-poppins)] text-[length:var(--text-h3)] font-semibold leading-snug text-[#F9F4EE]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#DCE5DA]/82">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
