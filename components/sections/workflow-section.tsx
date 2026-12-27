'use client';

import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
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
import { MendlyLogo } from '@/components/ui/logo';
import type { WorkflowContent } from '@/types/content';

interface WorkflowSectionProps {
  content: WorkflowContent;
}

export function WorkflowSection({ content }: WorkflowSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !sectionRef.current) {
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop only: pin section, advance steps on scroll, draw gold line
      mm.add('(min-width: 1024px)', () => {
        const trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            const nextIdx = Math.min(
              content.steps.length - 1,
              Math.floor(p * content.steps.length),
            );
            setActiveStep((prev) => (prev === nextIdx ? prev : nextIdx));

            if (progressLineRef.current) {
              gsap.set(progressLineRef.current, {
                scaleY: Math.max(0.05, p),
                transformOrigin: 'top center',
              });
            }
          },
        });

        return () => {
          trigger.kill();
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced, content.steps.length] },
  );

  const current = content.steps[activeStep] ?? content.steps[0];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="scroll-mt-20 bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20] lg:flex lg:min-h-[100svh] lg:items-center lg:py-16"
    >
      <Container>
        <div className="max-w-2xl">
          <Eyebrow tone="cream">{content.eyebrow}</Eyebrow>
          <Heading as="h2" tone="cream" className="mt-3">
            {content.heading}
          </Heading>
          <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.65] text-[#224F3B]">
            {content.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-16">
          {/* 4 steps with gold progress line */}
          <div className="relative lg:col-span-7">
            {/* Base hairline rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[15px] top-6 w-[2px] bg-[#0E2A20]/12"
            />
            {/* Animated gold progress line */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="absolute bottom-6 left-[15px] top-6 w-[2px] bg-[#EFB748] transition-transform duration-300 lg:transition-none"
              style={{
                transformOrigin: 'top center',
                transform: `scaleY(${(activeStep + 1) / content.steps.length})`,
              }}
            />

            <ol className="space-y-4">
              {content.steps.map((step, idx) => {
                const isActive = idx === activeStep;
                const isPast = idx < activeStep;
                return (
                  <li key={step.index} className="relative pl-12">
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-4 flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors duration-200 ${
                        isActive
                          ? 'border-[#EFB748] bg-[#EFB748] text-[#0E2A20]'
                          : isPast
                            ? 'border-[#0E2A20] bg-[#0E2A20] text-[#F9F4EE]'
                            : 'border-[#0E2A20]/20 bg-[#F9F4EE] text-[#224F3B]'
                      }`}
                    >
                      {isPast ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        step.index
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`w-full rounded-[16px] border px-5 py-4 text-left transition-colors duration-200 ${
                        isActive
                          ? 'border-[#0E2A20]/18 bg-[#FFFFFF] shadow-[var(--shadow-soft-md)]'
                          : 'border-transparent bg-transparent hover:bg-[#DCE5DA]/45'
                      }`}
                    >
                      <h3 className="font-[family-name:var(--font-poppins)] text-[length:var(--text-h4)] font-semibold text-[#0E2A20]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#224F3B]">
                        {step.description}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Dynamic phone screen synced to active step */}
          <div className="mx-auto w-full max-w-[330px] lg:col-span-5 lg:max-w-[348px]">
            <div className="rounded-[34px] border border-[#0E2A20]/15 bg-[#0E2A20] p-3 shadow-[var(--shadow-soft-lg)]">
              <div className="overflow-hidden rounded-[24px] bg-[#133326] text-[#F9F4EE]">
                <div className="flex justify-center pt-2.5 pb-1" aria-hidden="true">
                  <div className="h-4 w-20 rounded-full bg-[#0E2A20]" />
                </div>

                <div className="flex items-center justify-between border-b border-[#F9F4EE]/12 px-5 pb-3 pt-2">
                  <MendlyLogo variant="light" height={20} />
                  <span className="text-[11px] text-[#DCE5DA]/75">
                    {content.phoneSubheader}
                  </span>
                </div>

                <div
                  key={current.index}
                  className="min-h-[296px] p-5 transition-opacity duration-200"
                >
                  <p className="text-[11px] font-medium tabular-nums text-[#EFB748]">
                    {current.screenBadge}
                  </p>

                  <div className="mt-5 rounded-[16px] bg-[#224F3B] p-4">
                    <p className="text-[10px] text-[#DCE5DA]/70">
                      {current.screenSender}
                    </p>
                    <p className="mt-1 text-[14px] leading-relaxed text-[#F9F4EE]">
                      {current.screenPrompt}
                    </p>
                  </div>

                  <div className="mt-4 rounded-[16px] border border-[#F9F4EE]/15 bg-[#0E2A20] p-4">
                    <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#F9F4EE]">
                      {current.screenReplyTitle}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#DCE5DA]/82">
                      {current.screenReplyBody}
                    </p>

                    {current.screenActions ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {current.screenActions.map((action, i) => (
                          <span
                            key={action}
                            className={`rounded-[10px] px-3 py-1.5 text-xs font-medium ${
                              i === 0
                                ? 'bg-[#EFB748] text-[#0E2A20]'
                                : 'border border-[#F9F4EE]/25 text-[#F9F4EE]'
                            }`}
                          >
                            {action}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    {current.screenStatus ? (
                      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EFB748]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{current.screenStatus}</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
