'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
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

const TRAVEL_DURATION_MS = 3000;
const HOLD_DURATION_MS = 2000;

type WavePhase = 'hold' | 'travel';

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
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

  // Animation state kept in refs so rAF runs at 60fps with exact pause/resume
  const phaseRef = useRef<WavePhase>('hold');
  const phaseElapsedRef = useRef(0);
  const fromStepRef = useRef(0);
  const toStepRef = useRef(0);
  const currentLengthRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedPlayStarted, setReducedPlayStarted] = useState(false);
  const [cardHovered, setCardHovered] = useState(false);

  const stepCount = content.steps.length;

  // Under prefers-reduced-motion, do not auto-play until Play is clicked
  const buttonPaused = prefersReduced ? !reducedPlayStarted : userPaused;
  const shouldAdvance = inView && !buttonPaused && !cardHovered;

  const paintAtLength = useCallback((dist: number, showDot: boolean) => {
    const path = goldPathRef.current;
    const dot = tipDotRef.current;
    const { total } = pathMetricsRef.current;
    if (!path || total <= 0) {
      return;
    }

    const clamped = Math.max(0, Math.min(total, dist));
    currentLengthRef.current = clamped;

    path.style.strokeDasharray = `${total}`;
    path.style.strokeDashoffset = `${total - clamped}`;

    if (dot) {
      const pt = path.getPointAtLength(clamped);
      dot.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
      dot.style.opacity = showDot ? '1' : '0';
    }
  }, []);

  // Track visibility across re-entries: start when >=30% visible, restart from step 1 on re-entry after going fully off screen
  const wasInViewRef = useRef(false);
  const isReducedStaticRef = useRef(prefersReduced && !reducedPlayStarted);
  useEffect(() => {
    isReducedStaticRef.current = prefersReduced && !reducedPlayStarted;
  }, [prefersReduced, reducedPlayStarted]);

  // Measure SVG path once on mount & initialize resting visual state
  useEffect(() => {
    const path = goldPathRef.current;
    if (!path) {
      return;
    }

    const metrics = computeStepLengths(
      path,
      content.steps.map((s) => s.x),
    );
    pathMetricsRef.current = metrics;

    const stepLength =
      metrics.lengths[fromStepRef.current] ?? metrics.lengths[0] ?? 0;
    if (prefersReduced && !reducedPlayStarted) {
      path.style.strokeDasharray = `${metrics.total}`;
      path.style.strokeDashoffset = '0';
      const dot = tipDotRef.current;
      if (dot) {
        const pt = path.getPointAtLength(stepLength);
        dot.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
        dot.style.opacity = '1';
      }
      currentLengthRef.current = stepLength;
    } else {
      paintAtLength(stepLength, true);
    }
  }, [content.steps, paintAtLength, prefersReduced, reducedPlayStarted]);

  // IntersectionObserver with [0, 0.3]:
  // - Enter & restart from step 1 once ~30% visible after having been fully off screen
  // - Keep running smoothly even if scroll temporarily dips ratio below 30%
  // - Pause ONLY when fully off screen (!entry.isIntersecting)
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (!entry.isIntersecting) {
          // Fully off screen: pause and arm re-entry restart
          if (wasInViewRef.current) {
            wasInViewRef.current = false;
            setInView(false);
          }
          return;
        }

        if (!wasInViewRef.current && entry.intersectionRatio >= 0.3) {
          // Just came back into view (>= 30%): restart cleanly from step 1
          wasInViewRef.current = true;
          fromStepRef.current = 0;
          toStepRef.current = 0;
          phaseRef.current = 'hold';
          phaseElapsedRef.current = 0;
          lastFrameRef.current = null;
          setActiveStep(0);

          const { total, lengths } = pathMetricsRef.current;
          const startLen = lengths[0] ?? 0;
          if (isReducedStaticRef.current) {
            const path = goldPathRef.current;
            const dot = tipDotRef.current;
            if (path && total > 0) {
              path.style.strokeDasharray = `${total}`;
              path.style.strokeDashoffset = '0';
              if (dot) {
                const pt = path.getPointAtLength(startLen);
                dot.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
                dot.style.opacity = '1';
              }
            }
            currentLengthRef.current = startLen;
          } else {
            paintAtLength(startLen, true);
          }
          setInView(true);
        }
      },
      { threshold: [0, 0.3] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [paintAtLength]);

  // Single guarded requestAnimationFrame loop:
  // For each step: 3s travel with ease-in-out -> arrive (highlight + update card) -> 2s hold
  // Loops 1 -> 2 -> 3 -> 4 -> 5 -> restart at 1
  useEffect(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastFrameRef.current = null;

    if (!shouldAdvance) {
      return;
    }

    let active = true;

    const tick = (now: number) => {
      if (!active) {
        return;
      }

      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      // Cap frame delta so tab switching never causes a huge jump
      const dt = Math.min(100, Math.max(0, now - lastFrameRef.current));
      lastFrameRef.current = now;

      const { lengths, total } = pathMetricsRef.current;
      if (total > 0 && lengths.length === stepCount) {
        phaseElapsedRef.current += dt;

        if (phaseRef.current === 'hold') {
          const holdDist = lengths[fromStepRef.current] ?? 0;
          paintAtLength(holdDist, true);

          if (phaseElapsedRef.current >= HOLD_DURATION_MS) {
            phaseElapsedRef.current = 0;

            if (fromStepRef.current >= stepCount - 1) {
              // After holding on step 5, restart cleanly from step 1
              fromStepRef.current = 0;
              toStepRef.current = 0;
              phaseRef.current = 'hold';
              setActiveStep(0);
              paintAtLength(lengths[0] ?? 0, true);
            } else {
              // Begin 3s eased travel to the next circle
              toStepRef.current = fromStepRef.current + 1;
              phaseRef.current = 'travel';
            }
          }
        } else {
          // 'travel' phase
          const startDist = lengths[fromStepRef.current] ?? 0;
          const endDist = lengths[toStepRef.current] ?? total;
          const t = Math.min(1, phaseElapsedRef.current / TRAVEL_DURATION_MS);
          const eased = easeInOutCubic(t);
          const dist = startDist + (endDist - startDist) * eased;

          paintAtLength(dist, true);

          if (t >= 1) {
            // Arrived at target circle: highlight circle/label and update card
            fromStepRef.current = toStepRef.current;
            phaseRef.current = 'hold';
            phaseElapsedRef.current = 0;
            setActiveStep(toStepRef.current);
            paintAtLength(endDist, true);
          }
        }
      }

      if (active) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
    };
  }, [paintAtLength, shouldAdvance, stepCount]);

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

  // Clicking a step jumps the dot there immediately and continues from that step
  const handleStepClick = (index: number) => {
    const safeIdx = Math.max(0, Math.min(stepCount - 1, index));
    fromStepRef.current = safeIdx;
    toStepRef.current = safeIdx;
    phaseRef.current = 'hold';
    phaseElapsedRef.current = 0;
    lastFrameRef.current = null;

    setActiveStep(safeIdx);

    const { lengths, total } = pathMetricsRef.current;
    const targetDist = lengths[safeIdx] ?? 0;

    if (prefersReduced && !reducedPlayStarted) {
      const path = goldPathRef.current;
      const dot = tipDotRef.current;
      if (path && total > 0) {
        path.style.strokeDasharray = `${total}`;
        path.style.strokeDashoffset = '0';
        if (dot) {
          const pt = path.getPointAtLength(targetDist);
          dot.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
          dot.style.opacity = '1';
        }
      }
      currentLengthRef.current = targetDist;
    } else {
      paintAtLength(targetDist, true);
    }
  };

  const togglePause = () => {
    if (prefersReduced) {
      setReducedPlayStarted((prev) => {
        const next = !prev;
        if (next) {
          // Ensure path and dot sync from current active step when Play starts
          const targetDist =
            pathMetricsRef.current.lengths[fromStepRef.current] ?? 0;
          paintAtLength(targetDist, true);
          lastFrameRef.current = null;
        }
        return next;
      });
      return;
    }
    setUserPaused((prev) => {
      const next = !prev;
      if (!next) {
        lastFrameRef.current = null;
      }
      return next;
    });
  };

  const currentStep = content.steps[activeStep] ?? content.steps[0];
  const bgPaused = prefersReduced || !inView;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      data-bg-paused={bgPaused ? 'true' : 'false'}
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
                strokeDashoffset: prefersReduced ? 0 : 1200,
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

      {/* Desktop richer bottom card: pause ONLY when mouse hovers over this dark card */}
      <div
        aria-live="polite"
        onMouseEnter={() => setCardHovered(true)}
        onMouseLeave={() => setCardHovered(false)}
        className="relative mt-2 hidden h-[196px] w-full max-w-[960px] shrink-0 overflow-hidden rounded-[22px] border border-[#0E2A20]/10 bg-[#14362A] px-7 py-5 text-[#F9F4EE] shadow-[var(--shadow-soft-md)] [@media(min-width:900px)]:flex [@media(min-width:900px)]:flex-col [@media(min-width:900px)]:justify-center"
      >
        {/* Stationary compact Pause / Play control (enabled under prefers-reduced-motion) */}
        <button
          type="button"
          onClick={togglePause}
          aria-pressed={buttonPaused}
          aria-label={
            buttonPaused
              ? `${content.controls.playLabel} step rotation`
              : `${content.controls.pauseLabel} step rotation`
          }
          className="absolute right-5 top-5 z-10 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#F9F4EE]/18 bg-[#0E2A20]/80 px-3 text-[11.5px] font-medium text-[#DCE5DA] transition-colors hover:border-[#EFB748]/55 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
        >
          {buttonPaused ? (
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
