'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, registerGsapPlugins } from './gsap-register';
import { useReducedMotion } from './use-reduced-motion';

const SESSION_KEY = 'mendly_preloader_seen';

/**
 * First-visit-per-session preloader under 1 second:
 * - Gold dot drops in, wordmark `mendly` fades in beside it, overlay clears quickly.
 * - Never delays SSR page rendering (pointer-events-none overlay mounted lazily only when unseen).
 * - Completely skipped when prefers-reduced-motion is enabled.
 */
export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReduced) {
      return;
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      setVisible(true);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!visible || !overlayRef.current || !dotRef.current || !wordRef.current) {
      return;
    }

    registerGsapPlugins();

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
      },
    });

    // Total sequence: ~0.78s (comfortably under 1 second)
    tl.fromTo(
      dotRef.current,
      { y: -38, opacity: 0, scale: 0.7 },
      { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'power3.out' },
    )
      .fromTo(
        wordRef.current,
        { opacity: 0, x: -8 },
        { opacity: 1, x: 0, duration: 0.24, ease: 'power2.out' },
        '-=0.12',
      )
      .to(
        overlayRef.current,
        { opacity: 0, duration: 0.24, ease: 'power2.inOut' },
        '+=0.14',
      );

    return () => {
      tl.kill();
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#0E2A20]"
    >
      <div className="flex items-baseline gap-0.5 font-[family-name:var(--font-poppins)] text-[2.4rem] font-semibold tracking-[-0.03em] text-[#F9F4EE]">
        <span ref={wordRef} className="opacity-0">
          mendly
        </span>
        <span
          ref={dotRef}
          className="inline-block h-[10px] w-[10px] rounded-full bg-[#EFB748]"
        />
      </div>
    </div>
  );
}
