'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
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

const AUTO_ADVANCE_MS = 5000;
const ACTIVE_RING_SHADOW =
  '0 0 0 6px rgba(239, 183, 72, 0.30), 0 0 0 2px #EFB748';
const NO_RING_SHADOW = '0 0 0 0 rgba(239, 183, 72, 0), 0 0 0 0 #EFB748';

export function HowItWorksWave({ content }: HowItWorksWaveProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const goldPathRef = useRef<SVGPathElement>(null);
  const tipDotRef = useRef<SVGGElement>(null);
  const mobileListRef = useRef<HTMLOListElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  const progressPctRef = useRef(0);
  const stepAnimRef = useRef<gsap.core.Timeline | null>(null);
  const hasMountedWaveRef = useRef(false);

  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const stepCount = content.steps.length;
  const isPlaying =
    !prefersReduced && inView && !userPaused && !hovered && !focused;

  // Track visibility so auto-advance and background animations pause when off screen
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Auto-advance every 5 seconds while visible and not paused/hovered/focused
  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % stepCount);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(id);
  }, [isPlaying, stepCount]);

  // Keep mobile vertical line filling on scroll (no pinning)
  useGSAP(
    () => {
      registerGsapPlugins();
      const fillLine = mobileLineRef.current;
      const list = mobileListRef.current;

      if (prefersReduced) {
        if (fillLine) {
          gsap.set(fillLine, { scaleY: 1, transformOrigin: 'top center' });
        }
        return;
      }

      const mm = gsap.matchMedia();
      mm.add('(max-width: 899px)', () => {
        if (!list || !fillLine) {
          return;
        }
        gsap.set(fillLine, { scaleY: 0, transformOrigin: 'top center' });
        const tween = gsap.to(fillLine, {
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
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  // Animate desktop gold line + traveling gold dot + circle states on step changes
  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const goldPath = goldPathRef.current;
    const tipDot = tipDotRef.current;
    if (!section || !goldPath || !tipDot) {
      return;
    }

    const circleEls = Array.from(
      section.querySelectorAll<HTMLButtonElement>('[data-wave-circle]'),
    );

    stepAnimRef.current?.kill();
    stepAnimRef.current = null;

    const targetPct = activeStep / Math.max(1, stepCount - 1);

    const applyCircleStyles = (animated: boolean) => {
      circleEls.forEach((circle, idx) => {
        const isCurrent = idx === activeStep;
        const isPast = idx < activeStep;
        const props = {
          backgroundColor: isCurrent || isPast ? '#224F3B' : '#E8EFE7',
          borderColor: isCurrent
            ? '#EFB748'
            : isPast
              ? '#224F3B'
              : '#C5D1C3',
          color: isCurrent || isPast ? '#F9F4EE' : '#3E5B4D',
          boxShadow: isCurrent ? ACTIVE_RING_SHADOW : NO_RING_SHADOW,
          scale: isCurrent ? 1.06 : 1,
        };

        if (animated) {
          gsap.to(circle, {
            ...props,
            duration: 0.28,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        } else {
          gsap.set(circle, props);
        }
      });
    };

    // Reduced motion: complete diagram statically with zero travel
    if (prefersReduced) {
      gsap.set(goldPath, { drawSVG: '100%' });
      gsap.set(tipDot, { opacity: 0 });
      progressPctRef.current = targetPct;
      applyCircleStyles(false);
      hasMountedWaveRef.current = true;
      return;
    }

    // First mount: place dot cleanly at step 1 without a jarring jump
    if (!hasMountedWaveRef.current) {
      hasMountedWaveRef.current = true;
      progressPctRef.current = targetPct;
      gsap.set(goldPath, { drawSVG: `${targetPct * 100}%` });
      gsap.set(tipDot, {
        opacity: 1,
        motionPath: {
          path: goldPath,
          align: goldPath,
          alignOrigin: [0.5, 0.5],
          start: targetPct,
          end: targetPct,
        },
      });
      applyCircleStyles(false);
      return;
    }

    const startPct = progressPctRef.current;
    const isWrapToStart = activeStep === 0 && startPct > 0.5;
    const tl = gsap.timeline({
      onComplete: () => {
        progressPctRef.current = targetPct;
      },
    });
    stepAnimRef.current = tl;

    if (isWrapToStart) {
      // Smoothly reset path and return dot to step 1 on loop restart
      tl.to(tipDot, { opacity: 0, duration: 0.2, ease: 'power1.out' }, 0);
      tl.to(goldPath, { drawSVG: '0%', duration: 0.45, ease: 'power2.inOut' }, 0);
      tl.set(
        tipDot,
        {
          motionPath: {
            path: goldPath,
            align: goldPath,
            alignOrigin: [0.5, 0.5],
            start: 0,
            end: 0,
          },
        },
        0.46,
      );
      tl.to(tipDot, { opacity: 1, duration: 0.22, ease: 'power1.out' }, 0.46);
      tl.call(() => applyCircleStyles(true), undefined, 0.46);
    } else {
      const distance = Math.abs(targetPct - startPct);
      const travelDuration = Math.max(0.45, Math.min(1.05, distance * 3.4));

      tl.to(
        goldPath,
        {
          drawSVG: `${targetPct * 100}%`,
          duration: travelDuration,
          ease: 'power2.inOut',
        },
        0,
      );
      tl.to(
        tipDot,
        {
          opacity: 1,
          motionPath: {
            path: goldPath,
            align: goldPath,
            alignOrigin: [0.5, 0.5],
            start: startPct,
            end: targetPct,
          },
          duration: travelDuration,
          ease: 'power2.inOut',
        },
        0,
      );
      tl.call(
        () => applyCircleStyles(true),
        undefined,
        Math.max(0, travelDuration - 0.14),
      );
    }

    progressPctRef.current = targetPct;

    return () => {
      tl.kill();
    };
  }, [activeStep, prefersReduced, stepCount]);

  const handleStepClick = (index: number) => {
    setActiveStep(index);
  };

  const togglePause = () => {
    if (prefersReduced) {
      return;
    }
    setUserPaused((prev) => !prev);
  };

  const currentStep = content.steps[activeStep] ?? content.steps[0];
  const bgPaused = prefersReduced || !inView;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      data-bg-paused={bgPaused ? 'true' : 'false'}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      className="relative isolate flex w-full scroll-mt-[72px] flex-col items-center justify-center overflow-x-clip bg-[#F9F4EE] px-5 pb-20 pt-10 text-[#0E2A20] sm:scroll-mt-[76px] sm:px-8 [@media(min-width:900px)]:min-h-[calc(100svh-76px)] [@media(min-width:900px)]:pb-[clamp(24px,3.2vh,36px)] [@media(min-width:900px)]:pt-[clamp(24px,3.8vh,40px)]"
    >
      {/* Subtle background layer: 3 drifting wave lines + 2 soft glows (transform & opacity only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Soft green glow */}
        <div
          className="hiw-bg-drift hiw-glow-a absolute -left-[8%] top-[12%] h-[420px] w-[420px] rounded-full blur-[96px]"
          style={{
            background:
              'radial-gradient(circle, rgba(34, 79, 59, 0.14) 0%, rgba(34, 79, 59, 0) 70%)',
          }}
        />
        {/* Soft gold glow */}
        <div
          className="hiw-bg-drift hiw-glow-b absolute -right-[6%] bottom-[8%] h-[460px] w-[460px] rounded-full blur-[104px]"
          style={{
            background:
              'radial-gradient(circle, rgba(239, 183, 72, 0.16) 0%, rgba(239, 183, 72, 0) 70%)',
          }}
        />

        {/* Flowing wave 1 (pale green, 8% opacity) */}
        <div className="hiw-bg-drift hiw-wave-slow absolute left-0 top-[20%] flex w-[200%] opacity-[0.08]">
          {[0, 1].map((dup) => (
            <svg
              key={`w1-${dup}`}
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="h-[110px] w-1/2 shrink-0"
            >
              <path
                d="M0 60 C 180 12, 360 108, 540 60 C 720 12, 900 108, 1080 60 C 1260 12, 1380 84, 1440 60"
                fill="none"
                stroke="#224F3B"
                strokeWidth="1.75"
              />
            </svg>
          ))}
        </div>

        {/* Flowing wave 2 (gold, 9% opacity) */}
        <div className="hiw-bg-drift hiw-wave-gold absolute left-0 top-[50%] flex w-[200%] opacity-[0.09]">
          {[0, 1].map((dup) => (
            <svg
              key={`w2-${dup}`}
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="h-[120px] w-1/2 shrink-0"
            >
              <path
                d="M0 60 C 240 104, 480 16, 720 60 C 960 104, 1200 16, 1440 60"
                fill="none"
                stroke="#EFB748"
                strokeWidth="1.5"
              />
            </svg>
          ))}
        </div>

        {/* Flowing wave 3 (pale green, 6% opacity) */}
        <div className="hiw-bg-drift hiw-wave-mid absolute left-0 bottom-[14%] flex w-[200%] opacity-[0.06]">
          {[0, 1].map((dup) => (
            <svg
              key={`w3-${dup}`}
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="h-[100px] w-1/2 shrink-0"
            >
              <path
                d="M0 58 C 180 96, 360 22, 540 58 C 720 96, 900 22, 1080 58 C 1260 96, 1380 42, 1440 58"
                fill="none"
                stroke="#224F3B"
                strokeWidth="1.5"
              />
            </svg>
          ))}
        </div>
      </div>

      {/* Header */}
      <div className="mx-auto max-w-2xl shrink-0 text-center">
        <h2
          id="how-it-works-heading"
          className="font-[family-name:var(--font-poppins)] text-[clamp(28px,3vw,40px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E2A20]"
        >
          {content.title}
        </h2>
        <p className="mt-1.5 text-[15px] leading-[1.45] text-[#224F3B] sm:text-[16px]">
          {content.line}
        </p>
      </div>

      {/* DESKTOP 5-STEP WAVE (>= 900px) — all five steps visible at all times */}
      <div className="mt-3 hidden w-full max-w-[1060px] shrink-0 [@media(min-width:900px)]:block [@media(min-width:900px)_and_(max-height:799px)]:mt-2 [@media(min-width:900px)_and_(max-height:799px)]:max-w-[940px]">
        <div className="relative aspect-[1100/340] w-full">
          {/* Smooth SVG curve: wide sage track + thinner gold line + glowing traveling dot */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${HOW_IT_WORKS_VIEWBOX.width} ${HOW_IT_WORKS_VIEWBOX.height}`}
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <path
              d={HOW_IT_WORKS_WAVE_PATH}
              fill="none"
              stroke="#DCE5DA"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              ref={goldPathRef}
              d={HOW_IT_WORKS_WAVE_PATH}
              fill="none"
              stroke="#EFB748"
              strokeWidth="4"
              strokeLinecap="round"
            />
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
                    className="absolute left-0 top-0 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#C5D1C3] bg-[#E8EFE7] font-[family-name:var(--font-poppins)] text-[15px] font-bold tabular-nums text-[#3E5B4D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748] lg:h-12 lg:w-12 lg:text-[16px]"
                  >
                    {step.number}
                  </button>

                  {/* Title + description always visible: ABOVE (1, 3, 5) or BELOW (2, 4) */}
                  <button
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    aria-hidden="true"
                    tabIndex={-1}
                    className={`absolute left-0 w-[190px] -translate-x-1/2 cursor-pointer rounded-[12px] px-2.5 py-1.5 text-center transition-all duration-300 lg:w-[214px] ${
                      isHigh
                        ? 'bottom-[34px]'
                        : 'top-[34px]'
                    } ${
                      isCurrent
                        ? 'bg-[#EFB748]/14 opacity-100 ring-1 ring-[#EFB748]/45'
                        : 'opacity-65 hover:opacity-90'
                    }`}
                  >
                    <h3 className="font-[family-name:var(--font-poppins)] text-[15.5px] font-semibold leading-tight text-[#0E2A20] lg:text-[16.5px]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[1.35] text-[#224F3B] lg:text-[13px]">
                      {step.description}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Desktop richer bottom card: fixed height so nothing jumps between steps */}
      <div
        aria-live="polite"
        className="relative mt-2 hidden h-[196px] w-full max-w-[960px] shrink-0 overflow-hidden rounded-[22px] border border-[#0E2A20]/10 bg-[#14362A] px-7 py-5 text-[#F9F4EE] shadow-[var(--shadow-soft-md)] [@media(min-width:900px)]:flex [@media(min-width:900px)]:flex-col [@media(min-width:900px)]:justify-center"
      >
        {/* Stationary compact Pause / Play control */}
        <button
          type="button"
          onClick={togglePause}
          disabled={prefersReduced}
          aria-pressed={userPaused}
          aria-label={
            userPaused
              ? `${content.controls.playLabel} step rotation`
              : `${content.controls.pauseLabel} step rotation`
          }
          className="absolute right-5 top-5 z-10 inline-flex h-8 items-center gap-1.5 rounded-full border border-[#F9F4EE]/18 bg-[#0E2A20]/80 px-3 text-[11.5px] font-medium text-[#DCE5DA] transition-colors hover:border-[#EFB748]/55 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {userPaused || prefersReduced ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>{content.controls.playLabel}</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>{content.controls.pauseLabel}</span>
            </>
          )}
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.number}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex w-full flex-col justify-center"
          >
            {/* Card header: step number, title, description */}
            <div className="flex items-center gap-4 pr-24">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#EFB748]/55 bg-[#0E2A20] font-[family-name:var(--font-poppins)] text-[17px] font-bold tabular-nums text-[#EFB748]">
                {currentStep.number}
              </span>
              <div className="min-w-0">
                <h3 className="font-[family-name:var(--font-poppins)] text-[19px] font-semibold leading-tight text-[#F9F4EE]">
                  {currentStep.title}
                </h3>
                <p className="mt-0.5 text-[14.5px] leading-[1.4] text-[#DCE5DA]/90">
                  {currentStep.detail}
                </p>
              </div>
            </div>

            {/* Three short columns: You, Mendly, What you get */}
            <div className="mt-4 grid grid-cols-3 gap-6 border-t border-[#F9F4EE]/12 pt-3.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EFB748]">
                  {content.columns.you}
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.4] text-[#F9F4EE]/95">
                  {currentStep.you}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EFB748]">
                  {content.columns.mendly}
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.4] text-[#F9F4EE]/95">
                  {currentStep.mendly}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EFB748]">
                  {content.columns.outcome}
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.4] text-[#F9F4EE]/95">
                  {currentStep.outcome}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop note under card */}
      <p className="mt-3 hidden max-w-2xl text-center text-[12px] leading-[1.45] text-[#2E4A3D] [@media(min-width:900px)]:block">
        {content.desktopNote}
      </p>

      {/* MOBILE (< 900px): vertical timeline with all five steps and each explanation underneath */}
      <div className="mt-8 w-full max-w-[540px] [@media(min-width:900px)]:hidden">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-[21px] top-5 w-[6px] rounded-full bg-[#DCE5DA]"
          />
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
                        ? 'border-[#EFB748] bg-[#224F3B] text-[#F9F4EE] shadow-[0_0_0_5px_rgba(239,183,72,0.28),0_0_0_2px_#EFB748]'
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
                      <p className="text-[13.5px] leading-[1.45] text-[#DCE5DA]/92">
                        {step.detail}
                      </p>
                      <dl className="mt-3 space-y-2 border-t border-[#F9F4EE]/12 pt-2.5 text-[12.5px] leading-[1.4]">
                        <div>
                          <dt className="font-semibold uppercase tracking-[0.06em] text-[#EFB748]">
                            {content.columns.you}
                          </dt>
                          <dd className="mt-0.5 text-[#F9F4EE]/92">
                            {step.you}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold uppercase tracking-[0.06em] text-[#EFB748]">
                            {content.columns.mendly}
                          </dt>
                          <dd className="mt-0.5 text-[#F9F4EE]/92">
                            {step.mendly}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold uppercase tracking-[0.06em] text-[#EFB748]">
                            {content.columns.outcome}
                          </dt>
                          <dd className="mt-0.5 text-[#F9F4EE]/92">
                            {step.outcome}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="mt-6 text-center text-[12px] leading-[1.45] text-[#2E4A3D]">
          {content.desktopNote}
        </p>
      </div>
    </section>
  );
}
