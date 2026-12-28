'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

export function ReadingProgress() {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    let rafId = 0;

    const update = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0);
      rafId = 0;
    };

    const onScroll = () => {
      if (rafId === 0) rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div
        className="h-full w-full origin-left bg-[#EFB748] will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}