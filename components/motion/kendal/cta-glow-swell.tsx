'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

export function CtaGlowSwell() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? false : { opacity: 0.25, scale: 0.9 }}
      whileInView={{ opacity: 0.85, scale: 1.06 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={
        prefersReduced ? { duration: 0 } : { duration: 0.95, ease: 'easeOut' }
      }
      className="pointer-events-none absolute inset-0 -z-10 will-change-[transform,opacity]"
      style={{
        backgroundImage:
          'radial-gradient(540px circle at 50% 50%, rgba(239, 183, 72, 0.18), rgba(34, 79, 59, 0.28) 48%, transparent 74%)',
      }}
    />
  );
}