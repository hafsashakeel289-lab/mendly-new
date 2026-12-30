'use client';

import { useRef, type ReactNode } from 'react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

export function ScrubHeading({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = ref.current;
      if (!el || prefersReduced) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 900px)', () => {
        const tween = gsap.fromTo(
          el,
          { opacity: 0.28, filter: 'blur(6px)', y: 12 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: 'top 48%',
              scrub: 0.45,
            },
          },
        );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(el, { clearProps: 'opacity,filter,transform' });
        };
      });

      mm.add('(max-width: 899px)', () => {
        const tween = gsap.from(el, {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [prefersReduced] },
  );

  return (
    <div ref={ref} className={`will-change-[opacity,filter,transform] ${className}`}>
      {children}
    </div>
  );
}