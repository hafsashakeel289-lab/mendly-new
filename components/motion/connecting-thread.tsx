'use client';

import { useEffect, useRef, useState } from 'react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

const RAIL_INSET_TOP = 104;
const RAIL_INSET_BOTTOM = 112;

interface SectionMarker {
  id: string;
  offsetY: number;
}

export function ConnectingThread() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGLineElement>(null);
  const prefersReduced = useReducedMotion();

  const [railHeight, setRailHeight] = useState(0);
  const [markers, setMarkers] = useState<SectionMarker[]>([]);

  // Measure host <main> height and section seam positions via ResizeObserver
  useEffect(() => {
    const node = containerRef.current;
    const host = node?.parentElement;
    if (!host) {
      return;
    }

    const measure = () => {
      const hostRect = host.getBoundingClientRect();
      const nextHeight = Math.round(host.scrollHeight);
      setRailHeight((prev) =>
        Math.abs(prev - nextHeight) > 2 ? nextHeight : prev,
      );

      const anchors = Array.from(
        host.querySelectorAll<HTMLElement>('[data-agent-state]'),
      );
      const nextMarkers = anchors
        .map((el, index) => {
          const rect = el.getBoundingClientRect();
          const top = rect.top - hostRect.top;
          const clamped = Math.max(
            RAIL_INSET_TOP,
            Math.min(nextHeight - RAIL_INSET_BOTTOM, Math.round(top + 56)),
          );
          return {
            id: `${index}-${el.dataset.agentState ?? 'node'}`,
            offsetY: clamped,
          };
        })
        .slice(1);

      setMarkers(nextMarkers);
    };

    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(host);

    const rafId = window.requestAnimationFrame(measure);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const lineStartY = RAIL_INSET_TOP;
  const lineEndY = Math.max(lineStartY + 1, railHeight - RAIL_INSET_BOTTOM);

  // Scrubbed DrawSVG gold line (no moving orb)
  useGSAP(
    () => {
      registerGsapPlugins();
      const node = containerRef.current;
      const host = node?.parentElement;
      const lineEl = pathRef.current;
      if (
        !host ||
        !lineEl ||
        railHeight <= RAIL_INSET_TOP + RAIL_INSET_BOTTOM
      ) {
        return;
      }

      const mm = gsap.matchMedia();

      // Reduced motion: show full drawn line statically
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(lineEl, { drawSVG: '100%' });
        return () => {
          gsap.set(lineEl, { clearProps: 'strokeDashoffset,strokeDasharray' });
        };
      });

      // Desktop / tablet motion: thin gold line draws itself with scrub ~ 1
      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          const lineTween = gsap.fromTo(
            lineEl,
            { drawSVG: '0%' },
            {
              drawSVG: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: host,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1,
                invalidateOnRefresh: true,
              },
            },
          );

          return () => {
            lineTween.scrollTrigger?.kill();
            lineTween.kill();
          };
        },
      );

      return () => {
        mm.revert();
      };
    },
    {
      scope: containerRef,
      dependencies: [railHeight, prefersReduced],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1 z-30 hidden w-7 md:block lg:left-2 xl:left-4"
    >
      {railHeight > RAIL_INSET_TOP + RAIL_INSET_BOTTOM ? (
        <svg
          width="28"
          height={railHeight}
          viewBox={`0 0 28 ${railHeight}`}
          fill="none"
          className="block h-full w-7 overflow-visible"
        >
          {/* Subtle base rail visible on both Night and Cream sections */}
          <line
            x1="14"
            y1={lineStartY}
            x2="14"
            y2={lineEndY}
            stroke="#EFB748"
            strokeOpacity="0.22"
            strokeWidth="1"
          />

          {/* Small static anchor ticks between sections */}
          {markers.map((marker) => (
            <circle
              key={marker.id}
              cx="14"
              cy={marker.offsetY}
              r="2"
              fill="#EFB748"
              fillOpacity="0.35"
            />
          ))}

          {/* Active gold line drawn with DrawSVG on scroll */}
          <line
            ref={pathRef}
            x1="14"
            y1={lineStartY}
            x2="14"
            y2={lineEndY}
            stroke="#EFB748"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ) : null}
    </div>
  );
}
