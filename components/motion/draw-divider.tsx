'use client';

import { useRef } from 'react';
import { gsap, registerGsapPlugins, useGSAP } from './gsap-register';
import { useReducedMotion } from './use-reduced-motion';

interface DrawDividerProps {
  className?: string;
  strokeColor?: string;
  orientation?: 'horizontal' | 'workflow';
}

export function DrawDivider({
  className,
  strokeColor = '#224F3B',
  orientation = 'horizontal',
}: DrawDividerProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      const container = wrapRef.current;
      if (!container || prefersReduced) {
        return;
      }

      const paths = container.querySelectorAll<SVGPathElement | SVGLineElement>(
        '[data-draw-path]',
      );
      if (!paths.length) return;

      gsap.from(paths, {
        drawSVG: '0%',
        duration: 1.0,
        ease: 'power2.inOut',
        stagger: 0.14,
        scrollTrigger: {
          trigger: container,
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: wrapRef, dependencies: [prefersReduced] },
  );

  if (orientation === 'workflow') {
    return (
      <div ref={wrapRef} className={className} aria-hidden="true">
        <svg
          viewBox="0 0 1200 64"
          fill="none"
          className="h-12 w-full"
          preserveAspectRatio="none"
        >
          <path
            data-draw-path=""
            d="M 40 32 H 1160"
            stroke={strokeColor}
            strokeOpacity="0.28"
            strokeWidth="1.25"
          />
          <path
            data-draw-path=""
            d="M 40 32 C 180 32, 220 12, 400 12 C 580 12, 620 52, 800 52 C 980 52, 1020 32, 1160 32"
            stroke="#EFB748"
            strokeWidth="1.75"
          />
          <circle cx="40" cy="32" r="4" fill="#0E2A20" />
          <circle cx="600" cy="32" r="4" fill="#224F3B" />
          <circle cx="1160" cy="32" r="5" fill="#EFB748" />
        </svg>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <svg
        viewBox="0 0 1200 2"
        fill="none"
        className="h-[2px] w-full"
        preserveAspectRatio="none"
      >
        <line
          data-draw-path=""
          x1="0"
          y1="1"
          x2="1200"
          y2="1"
          stroke={strokeColor}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
