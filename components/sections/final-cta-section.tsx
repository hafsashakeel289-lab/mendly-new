'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import {
  FinalCtaBackdrop,
  useInViewPause,
} from '@/components/sections/cta-footer-backdrop';
import { Button } from '@/components/ui/button';
import type { FinalCtaContent } from '@/types/content';

interface FinalCtaSectionProps {
  content: FinalCtaContent;
}

export function FinalCtaSection({ content }: FinalCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const inView = useInViewPause(sectionRef);

  const revealInitial = prefersReduced ? false : { opacity: 0, y: 12 };
  const revealAnimate = { opacity: 1, y: 0 };
  const viewportConfig = { once: true, amount: 0.3 } as const;
  const baseEase = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="final-cta-heading"
      data-cta-bg-paused={prefersReduced || !inView ? 'true' : 'false'}
      className="relative isolate flex min-h-[60svh] scroll-mt-[72px] flex-col items-center justify-center overflow-hidden bg-[#0E2A20] px-5 py-20 text-center text-[#F9F4EE] sm:scroll-mt-[76px] sm:px-8 sm:py-24"
    >
      <FinalCtaBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-[1000px]">
        <motion.h2
          id="final-cta-heading"
          initial={revealInitial}
          whileInView={revealAnimate}
          viewport={viewportConfig}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.8, delay: 0, ease: baseEase }
          }
          className="font-[family-name:var(--font-poppins)] text-[clamp(28px,3.5vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F9F4EE] lg:whitespace-nowrap"
        >
          {content.heading}
        </motion.h2>

        <motion.p
          initial={revealInitial}
          whileInView={revealAnimate}
          viewport={viewportConfig}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.8, delay: 0.12, ease: baseEase }
          }
          className="mx-auto mt-4 max-w-[48ch] text-[16px] leading-[1.6] text-[#DCE5DA]/86 sm:mt-5 sm:text-[17px]"
        >
          {content.note}
        </motion.p>

        <motion.div
          initial={revealInitial}
          whileInView={revealAnimate}
          viewport={viewportConfig}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.8, delay: 0.24, ease: baseEase }
          }
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:mt-9 sm:flex-row sm:gap-7"
        >
          <Button
            asChild
            variant="primary"
            size="lg"
            className="w-full rounded-full px-8 transition-[transform,box-shadow,background-color] duration-300 ease-out hover:-translate-y-[2px] hover:shadow-[0_12px_32px_-6px_rgba(239,183,72,0.52)] sm:w-auto"
          >
            <Link href={content.ctaHref}>{content.ctaLabel}</Link>
          </Button>
          {content.secondaryLabel && content.secondaryHref ? (
            <Link
              href={content.secondaryHref}
              className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[#F9F4EE] transition-colors duration-300 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
            >
              <span className="gold-underline-text">{content.secondaryLabel}</span>
            </Link>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
