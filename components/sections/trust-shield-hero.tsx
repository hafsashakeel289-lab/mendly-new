'use client';

import { useRef } from 'react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { TrustPageContent } from '@/content/trust';

interface TrustShieldHeroProps {
  content: Pick<
    TrustPageContent,
    'eyebrow' | 'heading' | 'subheading' | 'shieldAriaLabel'
  >;
}

export function TrustShieldHero({ content }: TrustShieldHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !sectionRef.current) {
        return;
      }

      const outerRing = sectionRef.current.querySelector('[data-shield-ring]');
      const innerArc = sectionRef.current.querySelector('[data-shield-arc]');
      const shieldBody = sectionRef.current.querySelector('[data-shield-body]');
      const dot = sectionRef.current.querySelector('[data-gold-dot]');

      const tl = gsap.timeline({ delay: 0.1 });

      if (dot) {
        tl.from(dot, {
          scale: 0.65,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.out',
          transformOrigin: 'center center',
        });
      }

      if (innerArc) {
        tl.from(
          innerArc,
          {
            drawSVG: '0%',
            duration: 0.85,
            ease: 'power2.inOut',
          },
          '-=0.15',
        );
      }

      if (shieldBody) {
        tl.from(
          shieldBody,
          {
            drawSVG: '0%',
            duration: 0.95,
            ease: 'power2.inOut',
          },
          '-=0.65',
        );
      }

      if (outerRing) {
        tl.from(
          outerRing,
          {
            drawSVG: '0%',
            duration: 1.05,
            ease: 'power2.out',
          },
          '-=0.72',
        );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(560px circle at 50% 42%, rgba(239, 183, 72, 0.14), rgba(34, 79, 59, 0.36) 44%, transparent 74%)',
        }}
      />

      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
          <Heading as="h1" size="display" tone="dark" className="mt-4">
            {content.heading}
          </Heading>
          <p className="mx-auto mt-6 max-w-[52ch] text-[length:var(--text-body-lg)] leading-[1.68] text-[#F9F4EE]/82">
            {content.subheading}
          </p>

          {/* Shield ring forming around the Mendly gold dot */}
          <div className="mx-auto mt-14 flex h-[220px] w-[220px] items-center justify-center sm:mt-16 sm:h-[250px] sm:w-[250px]">
            <svg
              role="img"
              aria-label={content.shieldAriaLabel}
              viewBox="0 0 240 240"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <radialGradient id="trustDotGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#EFB748" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#EFB748" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#EFB748" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="120" cy="120" r="88" fill="url(#trustDotGlow)" />

              {/* Subtle dashed base ring */}
              <circle
                cx="120"
                cy="120"
                r="98"
                fill="none"
                stroke="#DCE5DA"
                strokeOpacity="0.16"
                strokeWidth="1"
              />

              {/* Outer protective ring drawn by GSAP DrawSVG */}
              <circle
                data-shield-ring=""
                cx="120"
                cy="120"
                r="98"
                fill="none"
                stroke="#EFB748"
                strokeOpacity="0.7"
                strokeWidth="1.75"
                strokeLinecap="round"
                transform="rotate(-90 120 120)"
              />

              {/* Inner orbital ring */}
              <circle
                data-shield-arc=""
                cx="120"
                cy="120"
                r="76"
                fill="none"
                stroke="#DCE5DA"
                strokeOpacity="0.45"
                strokeWidth="1.25"
                strokeLinecap="round"
                transform="rotate(-90 120 120)"
              />

              {/* Shield contour enclosing the gold dot */}
              <path
                data-shield-body=""
                d="M120 64 L164 80 V116 C164 148 145 168 120 180 C95 168 76 148 76 116 V80 Z"
                fill="rgba(34, 79, 59, 0.28)"
                stroke="#EFB748"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* Mendly gold dot */}
              <circle
                data-gold-dot=""
                cx="120"
                cy="122"
                r="14"
                fill="#EFB748"
              />
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
}
