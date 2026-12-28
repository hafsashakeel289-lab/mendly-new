'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  gsap,
  registerGsapPlugins,
  ScrollTrigger,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import {
  HOW_IT_WORKS_VIEWBOX,
  HOW_IT_WORKS_WAVE_PATH,
  type HowItWorksWaveContent,
} from '@/content/how-it-works';

interface HowItWorksWaveProps {
  content: HowItWorksWaveContent;
}

const ACTIVE_RING_SHADOW =
  '0 0 0 6px rgba(239, 183, 72, 0.30), 0 0 0 2px #EFB748';
const NO_RING_SHADOW = '0 0 0 0 rgba(239, 183, 72, 0), 0 0 0 0 #EFB748';

export function HowItWorksWave({ content }: HowItWorksWaveProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const goldPathRef = useRef<SVGPathElement>(null);
  const tipDotRef = useRef<SVGGElement>(null);

  const mobileListRef = useRef<HTMLOListElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  const desktopTriggerRef = useRef<ScrollTrigger | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      registerGsapPlugins();
      const section = sectionRef.current;
      if (!section) {
        return;
      }

      const circleEls = Array.from(
        section.querySelectorAll<HTMLButtonElement>('[data-wave-circle]'),
      );
      const copyEls = Array.from(
        section.querySelectorAll<HTMLDivElement>('[data-wave-copy]'),
      );
      const mobileItems = Array.from(
        section.querySelectorAll<HTMLLIElement>('[data-mobile-step]'),
      );
      const goldPath = goldPathRef.current;
      const tipDot = tipDotRef.current;

      // Reduced motion: show finished diagram with zero animation or pinning
      if (prefersReduced) {
        if (goldPath) {
          gsap.set(goldPath, { drawSVG: '100%' });
        }
        if (tipDot) {
          gsap.set(tipDot, { opacity: 0 });
        }
        circleEls.forEach((circle, idx) => {
          gsap.set(circle, {
            backgroundColor: '#224F3B',
            borderColor: '#224F3B',
            color: '#F9F4EE',
            boxShadow: idx === activeStep ? ACTIVE_RING_SHADOW : NO_RING_SHADOW,
            scale: 1,
          });
        });
        copyEls.forEach((copy) => {
          gsap.set(copy, { opacity: 1, y: 0 });
        });
        if (mobileLineRef.current) {
          gsap.set(mobileLineRef.current, {
            scaleY: 1,
            transformOrigin: 'top center',
          });
        }
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop pinned wave: >= 900px width AND >= 650px height
      mm.add('(min-width: 900px) and (min-height: 650px)', () => {
        if (!goldPath || !tipDot || circleEls.length < 5) {
          return;
        }

        // Initial resting state: step 1 active, steps 2–5 pale & text hidden, line undrawn
        gsap.set(goldPath, { drawSVG: '0%' });
        gsap.set(tipDot, {
          opacity: 0,
          x: 0,
          y: 0,
          motionPath: {
            path: goldPath,
            align: goldPath,
            alignOrigin: [0.5, 0.5],
            start: 0,
            end: 0,
          },
        });

        circleEls.forEach((circle, idx) => {
          if (idx === 0) {
            gsap.set(circle, {
              backgroundColor: '#224F3B',
              borderColor: '#224F3B',
              color: '#F9F4EE',
              boxShadow: ACTIVE_RING_SHADOW,
              scale: 1,
            });
          } else {
            gsap.set(circle, {
              backgroundColor: '#E8EFE7',
              borderColor: '#DCE5DA',
              color: '#5C7769',
              boxShadow: NO_RING_SHADOW,
              scale: 1,
            });
          }
        });

        copyEls.forEach((copy, idx) => {
          gsap.set(copy, {
            opacity: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 16,
          });
        });

        // Timeline: 5 steps (~60vh scroll each -> 300% total)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 76px',
            end: '+=300%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              let idx = 0;
              if (p >= 0.78) idx = 4;
              else if (p >= 0.57) idx = 3;
              else if (p >= 0.36) idx = 2;
              else if (p >= 0.16) idx = 1;
              setActiveStep((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        desktopTriggerRef.current = tl.scrollTrigger ?? null;

        // Show glowing tip dot right as drawing leaves step 1
        tl.to(tipDot, { opacity: 1, duration: 0.08, ease: 'none' }, 0);

        const segments = [
          { startPct: 0, endPct: 0.25, t: 0.0, stepIdx: 1 },
          { startPct: 0.25, endPct: 0.5, t: 1.0, stepIdx: 2 },
          { startPct: 0.5, endPct: 0.75, t: 2.0, stepIdx: 3 },
          { startPct: 0.75, endPct: 1.0, t: 3.0, stepIdx: 4 },
        ];

        segments.forEach(({ startPct, endPct, t, stepIdx }) => {
          const prevCircle = circleEls[stepIdx - 1];
          const nextCircle = circleEls[stepIdx];
          const nextCopy = copyEls[stepIdx];

          // Draw gold line along the wave segment
          tl.to(
            goldPath,
            {
              drawSVG: `${endPct * 100}%`,
              duration: 0.85,
              ease: 'none',
            },
            t,
          );

          // Move glowing tip dot in lockstep along the exact same SVG path
          tl.to(
            tipDot,
            {
              motionPath: {
                path: goldPath,
                align: goldPath,
                alignOrigin: [0.5, 0.5],
                start: startPct,
                end: endPct,
              },
              duration: 0.85,
              ease: 'none',
            },
            t,
          );

          // When gold line arrives: swap active gold ring, fill green, brief 1.1x pop, fade up copy 16px
          if (prevCircle) {
            tl.to(
              prevCircle,
              {
                boxShadow: NO_RING_SHADOW,
                duration: 0.16,
                ease: 'power1.out',
              },
              t + 0.78,
            );
          }

          if (nextCircle) {
            tl.to(
              nextCircle,
              {
                backgroundColor: '#224F3B',
                borderColor: '#224F3B',
                color: '#F9F4EE',
                boxShadow: ACTIVE_RING_SHADOW,
                duration: 0.18,
                ease: 'power2.out',
              },
              t + 0.78,
            );
            tl.to(
              nextCircle,
              { scale: 1.1, duration: 0.1, ease: 'power2.out' },
              t + 0.78,
            );
            tl.to(
              nextCircle,
              { scale: 1, duration: 0.12, ease: 'power2.inOut' },
              t + 0.88,
            );
          }

          if (nextCopy) {
            tl.to(
              nextCopy,
              {
                opacity: 1,
                y: 0,
                duration: 0.22,
                ease: 'power2.out',
              },
              t + 0.78,
            );
          }
        });

        // Fade out tip dot gently, then hold briefly before unpinning
        tl.to(tipDot, { opacity: 0, duration: 0.18, ease: 'power1.out' }, 3.92);
        tl.to({}, { duration: 0.55 }, 4.05);

        return () => {
          desktopTriggerRef.current = null;
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      // Mobile / short screens (< 900px width OR < 650px height): NO pinning, vertical line fills on scroll
      mm.add('(max-width: 899px), (max-height: 649px)', () => {
        const list = mobileListRef.current;
        const fillLine = mobileLineRef.current;

        const cleanups: Array<() => void> = [];

        if (list && fillLine) {
          gsap.set(fillLine, { scaleY: 0, transformOrigin: 'top center' });
          const lineTween = gsap.to(fillLine, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: list,
              start: 'top 78%',
              end: 'bottom 68%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
          cleanups.push(() => {
            lineTween.scrollTrigger?.kill();
            lineTween.kill();
          });
        }

        mobileItems.forEach((item, idx) => {
          const st = ScrollTrigger.create({
            trigger: item,
            start: 'top 75%',
            onEnter: () => setActiveStep((prev) => (prev === idx ? prev : idx)),
            onEnterBack: () =>
              setActiveStep((prev) => (prev === idx ? prev : idx)),
          });
          cleanups.push(() => st.kill());
        });

        return () => {
          cleanups.forEach((fn) => fn());
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  const handleStepClick = (index: number) => {
    const st = desktopTriggerRef.current;
    if (st) {
      // Exact timeline positions across the 5 steps
      const targetProgress = index === 0 ? 0 : Math.min(0.9, index * 0.21);
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({
        top: targetY,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      setActiveStep(index);
      return;
    }

    // Fallback when unpinned (mobile / short screen / reduced motion)
    const target = sectionRef.current?.querySelector<HTMLElement>(
      `[data-mobile-step="${index}"]`,
    );
    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }
    setActiveStep(index);
  };

  const currentStep = content.steps[activeStep] ?? content.steps[0];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative isolate flex w-full scroll-mt-[72px] flex-col items-center overflow-x-clip bg-[#F9F4EE] px-5 pb-24 pt-10 text-[#0E2A20] sm:scroll-mt-[76px] sm:px-8 [@media(min-width:900px)_and_(min-height:650px)]:h-[calc(100svh-76px)] [@media(min-width:900px)_and_(min-height:650px)]:justify-between [@media(min-width:900px)_and_(min-height:650px)]:pb-6 [@media(min-width:900px)_and_(min-height:650px)]:pt-[32px] [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:pb-4 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:pt-[28px]"
    >
      {/* Header anchored ~32px below the top on desktop */}
      <div className="mx-auto max-w-2xl shrink-0 text-center">
        <h2
          id="how-it-works-heading"
          className="font-[family-name:var(--font-poppins)] text-[clamp(28px,3vw,40px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E2A20] [@media(min-width:900px)_and_(max-height:749px)]:text-[30px]"
        >
          {content.title}
        </h2>
        <p className="mt-1.5 text-[15px] leading-[1.45] text-[#224F3B] sm:text-[16px] [@media(min-width:900px)_and_(max-height:749px)]:mt-1 [@media(min-width:900px)_and_(max-height:749px)]:text-[14.5px]">
          {content.line}
        </p>
      </div>

      {/* DESKTOP 5-STEP WAVE (>= 900px width AND >= 650px height) */}
      <div className="mt-3 hidden w-full max-w-[1120px] shrink-0 [@media(min-width:900px)_and_(min-height:650px)]:block [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:mt-2 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:max-w-[900px]">
        <div className="relative aspect-[1100/340] w-full">
          {/* Smooth SVG curve: wide sage track + thinner gold line + glowing tip dot */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${HOW_IT_WORKS_VIEWBOX.width} ${HOW_IT_WORKS_VIEWBOX.height}`}
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {/* Base sage track */}
            <path
              d={HOW_IT_WORKS_WAVE_PATH}
              fill="none"
              stroke="#DCE5DA"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Thinner gold animated line on top */}
            <path
              ref={goldPathRef}
              d={HOW_IT_WORKS_WAVE_PATH}
              fill="none"
              stroke="#EFB748"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Small glowing dot tracking the tip via GSAP MotionPath */}
            <g ref={tipDotRef} style={{ opacity: 0 }}>
              <circle r="11" fill="#EFB748" opacity="0.28" />
              <circle
                r="5.5"
                fill="#EFB748"
                stroke="#F9F4EE"
                strokeWidth="1.5"
              />
            </g>
          </svg>

          {/* Real HTML ordered list locked 1:1 to exact viewBox percentage coordinates */}
          <ol className="relative h-full w-full list-none">
            {content.steps.map((step, idx) => {
              const leftPct = (step.x / HOW_IT_WORKS_VIEWBOX.width) * 100;
              const topPct = (step.y / HOW_IT_WORKS_VIEWBOX.height) * 100;
              const isHigh = step.position === 'high';
              const isCurrent = activeStep === idx;

              return (
                <li
                  key={step.number}
                  className="absolute h-0 w-0"
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                >
                  {/* Step circle centered directly on the exact curve point */}
                  <button
                    type="button"
                    data-wave-circle=""
                    onClick={() => handleStepClick(idx)}
                    aria-label={`Step ${step.number}: ${step.title}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className="absolute left-0 top-0 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#DCE5DA] bg-[#E8EFE7] font-[family-name:var(--font-poppins)] text-[15px] font-bold tabular-nums text-[#5C7769] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748] lg:h-12 lg:w-12 lg:text-[16px]"
                  >
                    {step.number}
                  </button>

                  {/* Real HTML title + description placed strictly ABOVE (1, 3, 5) or BELOW (2, 4) */}
                  <div
                    data-wave-copy=""
                    className={`pointer-events-none absolute left-0 w-[180px] -translate-x-1/2 text-center lg:w-[210px] ${
                      isHigh
                        ? 'bottom-[38px] [@media(max-height:749px)]:bottom-[34px]'
                        : 'top-[38px] [@media(max-height:749px)]:top-[34px]'
                    }`}
                  >
                    <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-tight text-[#0E2A20] lg:text-[17px]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.4] text-[#224F3B] lg:text-[13.5px]">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Desktop bottom active-step detail card: max 960px, fixed ~120px height, #14362A, cream text */}
      <div
        aria-live="polite"
        className="mt-3 hidden h-[120px] w-full max-w-[960px] shrink-0 overflow-hidden rounded-[20px] border border-[#0E2A20]/10 bg-[#14362A] px-7 text-[#F9F4EE] shadow-[var(--shadow-soft-md)] [@media(min-width:900px)_and_(min-height:650px)]:flex [@media(min-width:900px)_and_(min-height:650px)]:items-center [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:mt-2 [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:h-[112px] [@media(min-width:900px)_and_(min-height:650px)_and_(max-height:749px)]:px-6"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.number}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex w-full items-center gap-5"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#EFB748]/55 bg-[#0E2A20] font-[family-name:var(--font-poppins)] text-[18px] font-bold tabular-nums text-[#EFB748]">
              {currentStep.number}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <h3 className="font-[family-name:var(--font-poppins)] text-[18px] font-semibold leading-tight text-[#F9F4EE] [@media(max-height:749px)]:text-[17px]">
                  {currentStep.title}
                </h3>
                <p className="text-[13px] text-[#EFB748]">
                  <span className="font-semibold uppercase tracking-[0.08em]">
                    {content.exampleLabel}:
                  </span>{' '}
                  <span className="text-[#F9F4EE]/92">
                    {currentStep.example}
                  </span>
                </p>
              </div>
              <p className="mt-1.5 text-[14.5px] leading-[1.45] text-[#DCE5DA]/90 [@media(max-height:749px)]:mt-1 [@media(max-height:749px)]:text-[13.5px]">
                {currentStep.detail}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* MOBILE & SHORT SCREENS (< 900px width OR < 650px height): NO pinning, each detail directly under its step */}
      <div className="mt-8 w-full max-w-[540px] [@media(min-width:900px)_and_(min-height:650px)]:hidden">
        <div className="relative">
          {/* Base sage vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-[21px] top-5 w-[6px] rounded-full bg-[#DCE5DA]"
          />
          {/* Gold fill line driven by ScrollTrigger */}
          <div
            ref={mobileLineRef}
            aria-hidden="true"
            className="absolute bottom-5 left-[22px] top-5 w-[4px] rounded-full bg-[#EFB748]"
            style={{ transformOrigin: 'top center' }}
          />

          <ol ref={mobileListRef} className="relative space-y-6 list-none">
            {content.steps.map((step, idx) => {
              const isCurrent = activeStep === idx;
              return (
                <li
                  key={step.number}
                  data-mobile-step={idx}
                  className="relative flex items-start gap-4"
                >
                  <button
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    aria-label={`Step ${step.number}: ${step.title}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 font-[family-name:var(--font-poppins)] text-[15px] font-bold tabular-nums transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748] ${
                      isCurrent
                        ? 'border-[#224F3B] bg-[#224F3B] text-[#F9F4EE] shadow-[0_0_0_5px_rgba(239,183,72,0.28),0_0_0_2px_#EFB748]'
                        : 'border-[#224F3B] bg-[#224F3B] text-[#F9F4EE]'
                    }`}
                  >
                    {step.number}
                  </button>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-snug text-[#0E2A20]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-[1.5] text-[#224F3B]">
                      {step.description}
                    </p>
                    <div className="mt-2.5 rounded-[14px] border border-[#0E2A20]/10 bg-[#14362A] p-3.5 text-[#F9F4EE]">
                      <p className="text-[13.5px] leading-[1.5] text-[#DCE5DA]/92">
                        {step.detail}
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#EFB748]">
                        <span className="font-semibold uppercase tracking-[0.06em]">
                          {content.exampleLabel}:
                        </span>{' '}
                        <span className="text-[#F9F4EE]/92">
                          {step.example}
                        </span>
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
