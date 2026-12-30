'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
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

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Find exact arc-length distances along the SVG path matching each step's center x */
function computeStepLengths(
  path: SVGPathElement,
  stepXs: number[],
): { total: number; lengths: number[] } {
  const total = path.getTotalLength();
  const sampleCount = 400;
  const lengths = stepXs.map((targetX, idx) => {
    if (idx === 0) return 0;
    if (idx === stepXs.length - 1) return total;

    let bestDist = total * (idx / (stepXs.length - 1));
    let bestDiff = Infinity;
    for (let i = 0; i <= sampleCount; i++) {
      const dist = (i / sampleCount) * total;
      const pt = path.getPointAtLength(dist);
      const diff = Math.abs(pt.x - targetX);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestDist = dist;
      }
    }
    return bestDist;
  });

  return { total, lengths };
}

export function HowItWorksWave({ content }: HowItWorksWaveProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const goldPathRef = useRef<SVGPathElement>(null);
  const tipDotRef = useRef<SVGGElement>(null);
  const mobileListRef = useRef<HTMLOListElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  const pathMetricsRef = useRef<{ total: number; lengths: number[] }>({
    total: 0,
    lengths: [],
  });
  const activeStepRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [inView, setInView] = useState(false);

  const stepCount = content.steps.length;

  const paintAtProgress = useCallback(
    (progress: number) => {
      const path = goldPathRef.current;
      const dot = tipDotRef.current;
      const { total, lengths } = pathMetricsRef.current;
      if (!path || total <= 0) {
        return;
      }

      const clampedProgress = clamp(progress, 0, 1);
      const dist = clampedProgress * total;

      path.style.strokeDasharray = `${total}`;
      path.style.strokeDashoffset = `${total - dist}`;

      if (dot) {
        const pt = path.getPointAtLength(dist);
        dot.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
        dot.style.opacity = '1';
      }

      // Active step advances as the dot reaches each circle (and reverses scrolling up)
      if (lengths.length === stepCount) {
        const tolerance = total * 0.008;
        let nextStep = 0;
        for (let i = 0; i < stepCount; i++) {
          if (dist >= (lengths[i] ?? 0) - tolerance) {
            nextStep = i;
          }
        }
        if (nextStep !== activeStepRef.current) {
          activeStepRef.current = nextStep;
          setActiveStep(nextStep);
        }
      }
    },
    [stepCount],
  );

  // Measure SVG path & drive gold dot + line directly from window scroll position
  useEffect(() => {
    const wrapper = sectionRef.current;
    const path = goldPathRef.current;
    if (!wrapper || !path) {
      return;
    }

    pathMetricsRef.current = computeStepLengths(
      path,
      content.steps.map((s) => s.x),
    );

    const desktopMq = window.matchMedia('(min-width: 900px)');

    const updateFromScroll = () => {
      rafRef.current = null;
      if (!desktopMq.matches) {
        return;
      }
      const rect = wrapper.getBoundingClientRect();
      const maxScroll = wrapper.offsetHeight - window.innerHeight;
      const progress = maxScroll > 0 ? clamp(-rect.top / maxScroll, 0, 1) : 0;
      paintAtProgress(progress);
    };

    const scheduleUpdate = () => {
      if (rafRef.current !== null) {
        return;
      }
      rafRef.current = window.requestAnimationFrame(updateFromScroll);
    };

    // Sync initial state on mount
    updateFromScroll();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    desktopMq.addEventListener('change', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      desktopMq.removeEventListener('change', scheduleUpdate);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [content.steps, paintAtProgress]);

  // Pause decorative background CSS drift when off screen (does not affect dot)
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
      { threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Mobile (< 900px): highlight each step as it scrolls into view (no pinning)
  useEffect(() => {
    const list = mobileListRef.current;
    if (!list || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const mobileMq = window.matchMedia('(max-width: 899px)');
    let observer: IntersectionObserver | null = null;

    const attach = () => {
      observer?.disconnect();
      observer = null;
      if (!mobileMq.matches) {
        return;
      }

      const items = Array.from(
        list.querySelectorAll<HTMLLIElement>('[data-mobile-step]'),
      );
      if (items.length === 0) {
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          const topEntry = visible[0];
          if (!topEntry) return;
          const idx = Number(
            (topEntry.target as HTMLElement).dataset.mobileStep,
          );
          if (Number.isFinite(idx) && idx !== activeStepRef.current) {
            activeStepRef.current = idx;
            setActiveStep(idx);
          }
        },
        { rootMargin: '-28% 0px -48% 0px', threshold: 0 },
      );

      items.forEach((item) => observer?.observe(item));
    };

    attach();
    mobileMq.addEventListener('change', attach);

    return () => {
      mobileMq.removeEventListener('change', attach);
      observer?.disconnect();
    };
  }, [stepCount]);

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

  // Clicking a step smooth-scrolls to that step's exact scroll position
  const handleStepClick = (index: number) => {
    const safeIdx = clamp(index, 0, stepCount - 1);
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    if (window.matchMedia('(max-width: 899px)').matches) {
      const targetEl = mobileListRef.current?.querySelector<HTMLElement>(
        `[data-mobile-step="${safeIdx}"]`,
      );
      if (targetEl) {
        targetEl.scrollIntoView({ behavior, block: 'center' });
      }
      return;
    }

    const wrapper = sectionRef.current;
    if (!wrapper) {
      return;
    }

    const { lengths, total } = pathMetricsRef.current;
    const fraction =
      total > 0 && lengths.length === stepCount
        ? (lengths[safeIdx] ?? 0) / total
        : safeIdx / Math.max(1, stepCount - 1);

    const wrapperTopDoc = wrapper.getBoundingClientRect().top + window.scrollY;
    const maxScroll = Math.max(0, wrapper.offsetHeight - window.innerHeight);
    const targetY = wrapperTopDoc + fraction * maxScroll;

    window.scrollTo({ top: targetY, behavior });
  };

  const currentStep = content.steps[activeStep] ?? content.steps[0];
  const bgPaused = prefersReduced || !inView;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      data-bg-paused={bgPaused ? 'true' : 'false'}
      className="relative w-full scroll-mt-[72px] bg-[#F9F4EE] text-[#0E2A20] overflow-x-clip sm:scroll-mt-[76px] [@media(min-width:900px)]:h-[350vh]"
    >
      {/* Desktop pinned container (100vh sticky); flows naturally on mobile */}
      <div className="relative isolate flex w-full flex-col items-center justify-center px-5 pb-20 pt-10 sm:px-8 [@media(min-width:900px)]:sticky [@media(min-width:900px)]:top-0 [@media(min-width:900px)]:h-screen [@media(min-width:900px)]:overflow-x-clip [@media(min-width:900px)]:pb-[clamp(14px,2.2vh,24px)] [@media(min-width:900px)]:pt-[clamp(76px,10.5vh,92px)]">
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
          className="font-[family-name:var(--font-poppins)] text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E2A20]"
        >
          {content.title}
        </h2>
        <p className="mt-1.5 text-[15px] leading-[1.4] text-[#224F3B] sm:text-[16px]">
          {content.line}
        </p>
      </div>

      {/* DESKTOP 5-STEP WAVE (>= 900px) — all five steps visible at all times */}
      <div className="mt-[clamp(6px,1.2vh,14px)] hidden w-full max-w-[min(1060px,calc(100vw-4rem),calc(39vh*1100/340))] shrink-0 [@media(min-width:900px)]:block">
        <div className="relative aspect-[1100/340] w-full">
          {/* Smooth SVG curve: wide sage track + gold line filled behind moving dot */}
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
              style={{
                strokeDasharray: 1200,
                strokeDashoffset: 1200,
              }}
            />
            {/* Glowing gold dot moved smoothly along exact SVG path via getPointAtLength() */}
            <g
              ref={tipDotRef}
              transform={`translate(${content.steps[0]?.x ?? 110}, ${content.steps[0]?.y ?? 140})`}
              style={{ opacity: 0 }}
            >
              <circle r="15" fill="#EFB748" opacity="0.18" />
              <circle r="10" fill="#EFB748" opacity="0.34" />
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
              const isPast = idx < activeStep;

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
                    className={`absolute left-0 top-0 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 font-[family-name:var(--font-poppins)] text-[15px] font-bold tabular-nums transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748] lg:h-12 lg:w-12 lg:text-[16px] ${
                      isCurrent
                        ? 'scale-105 border-[#EFB748] bg-[#224F3B] text-[#F9F4EE] shadow-[0_0_0_6px_rgba(239,183,72,0.30),0_0_0_2px_#EFB748]'
                        : isPast
                          ? 'scale-100 border-[#224F3B] bg-[#224F3B] text-[#F9F4EE] shadow-none'
                          : 'scale-100 border-[#C5D1C3] bg-[#E8EFE7] text-[#3E5B4D] shadow-none'
                    }`}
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
                      isHigh ? 'bottom-[34px]' : 'top-[34px]'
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

      {/* Desktop richer bottom card (updates directly with scroll step) */}
      <div
        aria-live="polite"
        className="relative mt-[clamp(6px,1.2vh,12px)] hidden h-[clamp(168px,23vh,196px)] w-full max-w-[960px] shrink-0 overflow-hidden rounded-[22px] border border-[#0E2A20]/10 bg-[#14362A] px-7 py-4 text-[#F9F4EE] shadow-[var(--shadow-soft-md)] [@media(min-width:900px)]:flex [@media(min-width:900px)]:flex-col [@media(min-width:900px)]:justify-center"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.number}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex w-full flex-col justify-center"
          >
            {/* Card header: step number, title, description */}
            <div className="flex items-center gap-4">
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
            <div className="mt-3.5 grid grid-cols-3 gap-6 border-t border-[#F9F4EE]/12 pt-3">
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
      <p className="mt-[clamp(8px,1.2vh,12px)] hidden max-w-2xl shrink-0 text-center text-[12px] leading-[1.45] text-[#2E4A3D] [@media(min-width:900px)]:block">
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
                    <h3
                      className={`font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-snug transition-colors duration-200 ${
                        isCurrent ? 'text-[#0E2A20]' : 'text-[#2E4A3D]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-[1.5] text-[#224F3B]">
                      {step.description}
                    </p>
                    <div
                      className={`mt-2.5 rounded-[14px] border bg-[#14362A] p-3.5 text-[#F9F4EE] transition-colors duration-200 ${
                        isCurrent
                          ? 'border-[#EFB748]/55 shadow-[0_0_0_1px_rgba(239,183,72,0.25)]'
                          : 'border-[#0E2A20]/10'
                      }`}
                    >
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
      </div>
    </section>
  );
}
