'use client';

import { useEffect, useRef, useState } from 'react';

interface StaticDot {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
}

/** Deterministic light scattering of tiny static gold dots hugging the primary wave */
const GOLD_GRAIN_DOTS: StaticDot[] = [
  { cx: 140, cy: 146, r: 1.1, opacity: 0.35 },
  { cx: 185, cy: 162, r: 0.9, opacity: 0.4 },
  { cx: 224, cy: 138, r: 1.3, opacity: 0.3 },
  { cx: 268, cy: 158, r: 1.0, opacity: 0.42 },
  { cx: 312, cy: 148, r: 1.4, opacity: 0.34 },
  { cx: 356, cy: 170, r: 0.95, opacity: 0.45 },
  { cx: 398, cy: 164, r: 1.2, opacity: 0.36 },
  { cx: 448, cy: 182, r: 1.0, opacity: 0.42 },
  { cx: 492, cy: 172, r: 1.35, opacity: 0.3 },
  { cx: 538, cy: 186, r: 1.1, opacity: 0.44 },
  { cx: 584, cy: 178, r: 0.95, opacity: 0.38 },
  { cx: 632, cy: 192, r: 1.25, opacity: 0.32 },
  { cx: 676, cy: 168, r: 1.0, opacity: 0.45 },
  { cx: 722, cy: 180, r: 1.4, opacity: 0.3 },
  { cx: 768, cy: 160, r: 1.05, opacity: 0.4 },
  { cx: 814, cy: 172, r: 0.9, opacity: 0.36 },
  { cx: 862, cy: 150, r: 1.3, opacity: 0.42 },
  { cx: 910, cy: 164, r: 1.0, opacity: 0.34 },
  { cx: 956, cy: 144, r: 1.2, opacity: 0.46 },
  { cx: 1004, cy: 158, r: 0.95, opacity: 0.35 },
  { cx: 1052, cy: 142, r: 1.35, opacity: 0.4 },
  { cx: 1098, cy: 162, r: 1.0, opacity: 0.32 },
  { cx: 1142, cy: 154, r: 1.2, opacity: 0.42 },
  { cx: 1188, cy: 174, r: 0.95, opacity: 0.36 },
  { cx: 1236, cy: 166, r: 1.25, opacity: 0.3 },
  { cx: 1284, cy: 178, r: 1.0, opacity: 0.38 },
  { cx: 342, cy: 132, r: 0.9, opacity: 0.28 },
  { cx: 518, cy: 148, r: 1.15, opacity: 0.26 },
  { cx: 704, cy: 146, r: 0.95, opacity: 0.3 },
  { cx: 892, cy: 134, r: 1.1, opacity: 0.28 },
  { cx: 1076, cy: 132, r: 0.9, opacity: 0.26 },
  { cx: 612, cy: 156, r: 0.85, opacity: 0.32 },
  { cx: 794, cy: 140, r: 1.0, opacity: 0.3 },
  { cx: 422, cy: 152, r: 0.95, opacity: 0.3 },
  { cx: 980, cy: 172, r: 1.05, opacity: 0.28 },
];

export function useInViewPause(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}

/**
 * Main ambient layer inside the Final CTA:
 * - One blurred breathing gold glow behind headline & buttons (6%–12%, 8s)
 * - 3 flowing wave lines (2 on mobile, 3 on sm+) drifting seamlessly (28s–35s)
 * - Light static gold grain along the wave fading at edges (hidden on mobile)
 */
export function FinalCtaBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Breathing soft gold glow behind headline and buttons */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="cta-bg-anim cta-glow-breathe h-[420px] w-[min(92vw,760px)] rounded-full blur-[96px]"
          style={{
            background:
              'radial-gradient(ellipse at center, #EFB748 0%, rgba(239, 183, 72, 0.45) 45%, rgba(239, 183, 72, 0) 74%)',
          }}
        />
      </div>

      {/* Lower flowing waves + static gold grain */}
      <div
        className="absolute inset-x-0 bottom-0 h-[220px]"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 28%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 28%, black 100%)',
        }}
      >
        {/* Static gold grain along the wave (hidden on mobile, fades at edges) */}
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute inset-0 hidden h-full w-full sm:block"
        >
          <defs>
            <linearGradient id="cta-grain-fade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="16%" stopColor="white" stopOpacity="1" />
              <stop offset="84%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <mask id="cta-grain-mask">
              <rect width="1440" height="220" fill="url(#cta-grain-fade)" />
            </mask>
          </defs>
          <g mask="url(#cta-grain-mask)">
            {GOLD_GRAIN_DOTS.map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.cx}
                cy={dot.cy}
                r={dot.r}
                fill="#EFB748"
                opacity={dot.opacity}
              />
            ))}
          </g>
        </svg>

        {/* Wave 1: gold (#EFB748), 14% opacity, 28s loop */}
        <div className="cta-bg-anim cta-wave-a absolute inset-x-0 bottom-0 flex w-[200%] opacity-[0.14]">
          {[0, 1].map((dup) => (
            <svg
              key={`cta-w1-${dup}`}
              viewBox="0 0 1440 220"
              preserveAspectRatio="none"
              className="h-[220px] w-1/2 shrink-0"
            >
              <path
                d="M0 156 C 240 120, 480 198, 720 162 C 960 126, 1200 194, 1440 156"
                fill="none"
                stroke="#EFB748"
                strokeWidth="1.5"
              />
            </svg>
          ))}
        </div>

        {/* Wave 2: pale green (#A8C9B0), 12% opacity, 33s reverse loop */}
        <div className="cta-bg-anim cta-wave-b absolute inset-x-0 bottom-0 flex w-[200%] opacity-[0.12]">
          {[0, 1].map((dup) => (
            <svg
              key={`cta-w2-${dup}`}
              viewBox="0 0 1440 220"
              preserveAspectRatio="none"
              className="h-[220px] w-1/2 shrink-0"
            >
              <path
                d="M0 178 C 240 212, 480 142, 720 176 C 960 210, 1200 146, 1440 178"
                fill="none"
                stroke="#A8C9B0"
                strokeWidth="1.35"
              />
            </svg>
          ))}
        </div>

        {/* Wave 3: soft gold (#EFB748), 9% opacity, 35s loop (desktop/tablet only; mobile uses 2 lines) */}
        <div className="cta-bg-anim cta-wave-c absolute inset-x-0 bottom-0 hidden w-[200%] opacity-[0.09] sm:flex">
          {[0, 1].map((dup) => (
            <svg
              key={`cta-w3-${dup}`}
              viewBox="0 0 1440 220"
              preserveAspectRatio="none"
              className="h-[220px] w-1/2 shrink-0"
            >
              <path
                d="M0 198 C 240 168, 480 218, 720 192 C 960 166, 1200 214, 1440 198"
                fill="none"
                stroke="#EFB748"
                strokeWidth="1.1"
              />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Faint continuation of the CTA glow and wave lines inside the top of the home footer.
 * Fades completely out before the bottom copyright/disclaimer row so links stay crisp.
 */
export function FooterAmbientContinuation() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewPause(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-cta-bg-paused={inView ? 'false' : 'true'}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.32) 38%, transparent 72%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.32) 38%, transparent 72%)',
      }}
    >
      {/* Very faint top-edge continuation of the breathing gold glow */}
      <div className="absolute inset-x-0 -top-[180px] flex justify-center">
        <div
          className="cta-bg-anim cta-glow-breathe h-[340px] w-[min(92vw,720px)] rounded-full blur-[100px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(239, 183, 72, 0.8) 0%, rgba(239, 183, 72, 0) 72%)',
          }}
        />
      </div>

      {/* Faint echoing lines continuing across upper footer (2 on mobile, 3 on sm+) */}
      <div className="cta-bg-anim cta-wave-a absolute inset-x-0 top-0 flex w-[200%] opacity-[0.07]">
        {[0, 1].map((dup) => (
          <svg
            key={`ft-w1-${dup}`}
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="h-[150px] w-1/2 shrink-0"
          >
            <path
              d="M0 18 C 240 62, 480 6, 720 48 C 960 90, 1200 18, 1440 18"
              fill="none"
              stroke="#EFB748"
              strokeWidth="1.25"
            />
          </svg>
        ))}
      </div>

      <div className="cta-bg-anim cta-wave-b absolute inset-x-0 top-0 flex w-[200%] opacity-[0.06]">
        {[0, 1].map((dup) => (
          <svg
            key={`ft-w2-${dup}`}
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="h-[160px] w-1/2 shrink-0"
          >
            <path
              d="M0 44 C 240 8, 480 86, 720 58 C 960 30, 1200 96, 1440 44"
              fill="none"
              stroke="#A8C9B0"
              strokeWidth="1.15"
            />
          </svg>
        ))}
      </div>

      <div className="cta-bg-anim cta-wave-c absolute inset-x-0 top-0 hidden w-[200%] opacity-[0.05] sm:flex">
        {[0, 1].map((dup) => (
          <svg
            key={`ft-w3-${dup}`}
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="h-[160px] w-1/2 shrink-0"
          >
            <path
              d="M0 78 C 240 112, 480 54, 720 88 C 960 122, 1200 62, 1440 78"
              fill="none"
              stroke="#EFB748"
              strokeWidth="1"
            />
          </svg>
        ))}
      </div>
    </div>
  );
}
