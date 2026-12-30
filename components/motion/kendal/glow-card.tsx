'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

export function GlowCard({
  children,
  className = '',
  radiusClass = 'rounded-[24px]',
}: {
  children: ReactNode;
  className?: string;
  radiusClass?: string;
}) {
  const glowRef = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !glowRef.current) return;
    if (window.innerWidth < 900) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.opacity = '1';
    glowRef.current.style.backgroundImage = `radial-gradient(240px circle at ${x}px ${y}px, rgba(239, 183, 72, 0.2), transparent 70%)`;
  };

  const onLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative overflow-hidden transition-transform duration-200 ease-out ${radiusClass} ${
        prefersReduced ? '' : 'min-[900px]:hover:-translate-y-1'
      } ${className}`}
    >
      <span
        ref={glowRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-200 ${radiusClass}`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}