'use client';

import { useRef, useState } from 'react';
import {
  Check,
  History,
  Lock,
  OctagonX,
  ShieldCheck,
} from 'lucide-react';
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
import type { ControlGateContent } from '@/types/content';

interface ControlGateSectionProps {
  content: ControlGateContent;
}

const PILLAR_ICONS = [ShieldCheck, OctagonX, History, Lock];

export function ControlGateSection({ content }: ControlGateSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const leftGateRef = useRef<HTMLDivElement>(null);
  const rightGateRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const [gateOpen, setGateOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !stageRef.current) {
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top 72%',
          end: 'bottom 42%',
          scrub: 0.45,
          onUpdate: (self) => {
            const opened = self.progress > 0.55;
            setGateOpen((prev) => (prev === opened ? prev : opened));
          },
        },
      });

      // Step 1: press Approve button
      if (buttonRef.current) {
        tl.to(
          buttonRef.current,
          { scale: 0.92, y: 2, duration: 0.25, ease: 'power1.inOut' },
          0.15,
        ).to(
          buttonRef.current,
          { scale: 1, y: 0, duration: 0.2, ease: 'power1.out' },
          0.42,
        );
      }

      // Step 2: part the two brass gate bars open
      if (leftGateRef.current && rightGateRef.current) {
        tl.to(
          leftGateRef.current,
          { xPercent: -92, opacity: 0.45, duration: 0.45, ease: 'power2.inOut' },
          0.42,
        ).to(
          rightGateRef.current,
          { xPercent: 92, opacity: 0.45, duration: 0.45, ease: 'power2.inOut' },
          0.42,
        );
      }

      // Step 3: glide the message card cleanly through the open gate
      if (cardRef.current) {
        tl.to(
          cardRef.current,
          { y: 52, duration: 0.5, ease: 'power2.out' },
          0.48,
        );
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  const isOpened = prefersReduced || gateOpen;

  return (
    <section
      ref={sectionRef}
      id="trust"
      className="scroll-mt-20 relative overflow-x-clip bg-[#F9F4EE] py-[var(--spacing-section-lg)] text-[#0E2A20]"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Heading + 4 control pillars */}
          <div className="lg:col-span-6">
            <Eyebrow tone="cream">{content.eyebrow}</Eyebrow>
            <Heading as="h2" tone="cream" className="mt-3">
              {content.heading}
            </Heading>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {content.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.id}
                    className="rounded-[16px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-5 shadow-[var(--shadow-soft-sm)]"
                  >
                    <Icon
                      className="h-5 w-5 text-[#224F3B]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#0E2A20]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#224F3B]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Scroll-driven approval gate animation */}
          <div className="lg:col-span-6">
            <div
              ref={stageRef}
              className="relative overflow-hidden rounded-[24px] border border-[#0E2A20]/14 bg-[#0E2A20] px-6 py-10 text-[#F9F4EE] shadow-[var(--shadow-soft-lg)] sm:px-10 sm:py-12"
            >
              <div className="mx-auto max-w-sm">
                {/* Message card waiting at the gate */}
                <div
                  ref={cardRef}
                  className="relative z-10 rounded-[16px] border border-[#F9F4EE]/18 bg-[#F9F4EE] p-5 text-[#0E2A20] shadow-[var(--shadow-soft-md)]"
                >
                  <p className="text-[11px] font-medium text-[#224F3B]">
                    {content.card.label}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-poppins)] text-base font-semibold text-[#0E2A20]">
                    {content.card.recipient}
                  </p>
                  <p className="mt-1.5 text-sm text-[#224F3B]">
                    {content.card.body}
                  </p>
                  <div
                    ref={buttonRef}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-[10px] bg-[#EFB748] px-4 py-2 text-xs font-semibold text-[#0E2A20]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{content.card.buttonLabel}</span>
                  </div>
                </div>

                {/* Brass gate barrier */}
                <div
                  aria-hidden="true"
                  className="relative my-6 grid grid-cols-2 gap-2 overflow-hidden py-1"
                >
                  <div
                    ref={leftGateRef}
                    className="h-2.5 rounded-full bg-[#EFB748]"
                    style={
                      prefersReduced
                        ? { transform: 'translateX(-88%)', opacity: 0.4 }
                        : undefined
                    }
                  />
                  <div
                    ref={rightGateRef}
                    className="h-2.5 rounded-full bg-[#EFB748]"
                    style={
                      prefersReduced
                        ? { transform: 'translateX(88%)', opacity: 0.4 }
                        : undefined
                    }
                  />
                </div>

                {/* Gate status line */}
                <p
                  aria-live="polite"
                  className="mt-8 text-center text-xs font-medium text-[#DCE5DA]"
                >
                  {isOpened
                    ? content.card.gateOpenText
                    : content.card.gateClosedText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
