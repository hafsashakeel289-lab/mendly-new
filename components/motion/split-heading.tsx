'use client';

import { useRef } from 'react';
import {
  gsap,
  registerGsapPlugins,
  SplitText,
  useGSAP,
} from './gsap-register';
import { useReducedMotion } from './use-reduced-motion';

interface SplitHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  text: string;
  className?: string;
  triggerOnScroll?: boolean;
  delay?: number;
}

export function SplitHeading({
  as: Tag = 'h2',
  text,
  className,
  triggerOnScroll = true,
  delay = 0,
}: SplitHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = headingRef.current;
      if (!el || prefersReduced) {
        return;
      }

      const split = SplitText.create(el, {
        type: 'lines,words',
        mask: 'lines',
        linesClass: 'split-line',
      });

      const anim = gsap.from(split.words, {
        yPercent: 105,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.032,
        delay,
        ...(triggerOnScroll
          ? {
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          : {}),
      });

      return () => {
        anim.kill();
        split.revert();
      };
    },
    { scope: headingRef, dependencies: [prefersReduced, triggerOnScroll, delay, text] },
  );

  return (
    <Tag ref={headingRef} className={className}>
      {text}
    </Tag>
  );
}
