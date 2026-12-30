'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

export function HeroOrb({ className = '' }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReduced) return;

    const mq = window.matchMedia('(min-width: 900px)');
    if (!mq.matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !mq.matches) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 46;
      targetY = (e.clientY / window.innerHeight - 0.5) * 30;
      if (rafId === 0) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-12 z-0 hidden -translate-x-1/2 will-change-transform min-[900px]:block ${className}`}
    >
      <motion.div
        animate={{ y: [0, -12, 0], scale: [1, 1.07, 1], opacity: [0.65, 0.95, 0.65] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="h-36 w-36 rounded-full blur-xl"
        style={{
          backgroundImage:
            'radial-gradient(circle at 40% 35%, rgba(239, 183, 72, 0.72), rgba(75, 125, 101, 0.52) 52%, transparent 76%)',
        }}
      />
    </div>
  );
}