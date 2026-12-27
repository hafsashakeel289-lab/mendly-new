'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, registerGsapPlugins, useGSAP } from './gsap-register';
import { useReducedMotion } from './use-reduced-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  once?: boolean;
}

export function Reveal({
  children,
  className,
  y = 20,
  delay = 0,
  once = true,
}: RevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = containerRef.current;
      if (!el || prefersReduced) {
        return;
      }

      gsap.from(el, {
        y,
        opacity: 0,
        duration: 0.65,
        delay,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once,
        },
      });
    },
    { scope: containerRef, dependencies: [prefersReduced, y, delay, once] },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
