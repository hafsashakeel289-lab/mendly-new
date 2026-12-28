'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Pencil, RotateCcw } from 'lucide-react';
import {
  gsap,
  registerGsapPlugins,
  SplitText,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { HeroParticles } from '@/components/three/hero-particles';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { MendlyLogo } from '@/components/ui/logo';
import type { HeroContent } from '@/types/content';

interface HeroSectionProps {
  content: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const particlesParallaxRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const boxRef = useRef<SVGSVGElement>(null);
  const prefersReduced = useReducedMotion();

  // Phone mockup typing state — always starts readable at full message for SSR/no-JS
  // and plays the progressive typing animation once mounted on non-reduced motion.
  const [typedAgentLen, setTypedAgentLen] = useState(
    content.phone.agentMessage.length,
  );
  const [typedMendlyLen, setTypedMendlyLen] = useState(
    content.phone.mendlyMessage.length,
  );
  const [showActions, setShowActions] = useState(true);
  const [previewState, setPreviewState] = useState<'idle' | 'approved' | 'editing'>(
    'idle',
  );

  // Entrance: masked SplitText word rise + DrawSVG box (power3.out, no bounce).
  // Scroll: separate wrappers so no two animations ever share the same element.
  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !sectionRef.current || !headingRef.current) {
        return;
      }

      const mm = gsap.matchMedia();

      // 1) Calm entrance (all viewports with motion enabled)
      const splitTargets =
        headingRef.current.querySelectorAll<HTMLElement>('[data-split-part]');
      const splits: SplitText[] = [];
      const words: Element[] = [];

      splitTargets.forEach((node) => {
        const s = SplitText.create(node, {
          type: 'words',
          mask: 'words',
          wordsClass: 'inline-block will-change-transform',
        });
        splits.push(s);
        words.push(...s.words);
      });

      const introTl = gsap.timeline({ delay: 0.08 });

      if (words.length > 0) {
        introTl.from(words, {
          yPercent: 108,
          duration: 0.76,
          ease: 'power3.out',
          stagger: 0.04,
          clearProps: 'transform',
        });
      }

      if (boxRef.current) {
        const rect = boxRef.current.querySelector('[data-box-outline]');
        const handles = boxRef.current.querySelectorAll('[data-box-handle]');

        if (rect) {
          introTl.from(
            rect,
            {
              drawSVG: '0%',
              duration: 0.72,
              ease: 'power3.out',
            },
            '-=0.3',
          );
        }

        if (handles.length > 0) {
          introTl.from(
            handles,
            {
              scale: 0.5,
              opacity: 0,
              duration: 0.34,
              stagger: 0.04,
              ease: 'power3.out',
              transformOrigin: 'center center',
            },
            '-=0.28',
          );
        }
      }

      // 2) Desktop scroll choreography: gentle scale/fade on content wrapper + slower particle drift on separate wrapper
      mm.add('(min-width: 768px)', () => {
        const cleanups: Array<() => void> = [];

        if (heroContentRef.current) {
          const contentTween = gsap.to(heroContentRef.current, {
            scale: 0.94,
            opacity: 0.32,
            y: 44,
            ease: 'none',
            transformOrigin: 'center top',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
          cleanups.push(() => {
            contentTween.scrollTrigger?.kill();
            contentTween.kill();
            gsap.set(heroContentRef.current, { clearProps: 'transform,opacity' });
          });
        }

        if (particlesParallaxRef.current) {
          const particleTween = gsap.to(particlesParallaxRef.current, {
            y: 56,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
          cleanups.push(() => {
            particleTween.scrollTrigger?.kill();
            particleTween.kill();
            gsap.set(particlesParallaxRef.current, { clearProps: 'transform' });
          });
        }

        return () => {
          cleanups.forEach((fn) => fn());
        };
      });

      return () => {
        introTl.kill();
        splits.forEach((s) => s.revert());
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  // Chat typing animation inside the HTML phone mockup
  useEffect(() => {
    if (prefersReduced) {
      return;
    }

    const agentFull = content.phone.agentMessage;
    const mendlyFull = content.phone.mendlyMessage;
    const timers: number[] = [];

    const startTimer = window.setTimeout(() => {
      setTypedAgentLen(0);
      setTypedMendlyLen(0);
      setShowActions(false);

      let aIdx = 0;
      const agentTick = () => {
        aIdx += 1;
        setTypedAgentLen(aIdx);
        if (aIdx < agentFull.length) {
          timers.push(window.setTimeout(agentTick, 24));
        } else {
          // Pause briefly before Mendly types reply
          timers.push(window.setTimeout(mendlyTick, 360));
        }
      };

      let mIdx = 0;
      const mendlyTick = () => {
        mIdx += 1;
        setTypedMendlyLen(mIdx);
        if (mIdx < mendlyFull.length) {
          timers.push(window.setTimeout(mendlyTick, 34));
        } else {
          timers.push(
            window.setTimeout(() => {
              setShowActions(true);
            }, 160),
          );
        }
      };

      timers.push(window.setTimeout(agentTick, 180));
    }, 320);

    timers.push(startTimer);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReduced, content.phone.agentMessage, content.phone.mendlyMessage]);

  const displayedAgent = prefersReduced
    ? content.phone.agentMessage
    : content.phone.agentMessage.slice(0, typedAgentLen);
  const displayedMendly = prefersReduced
    ? content.phone.mendlyMessage
    : content.phone.mendlyMessage.slice(0, typedMendlyLen);
  const actionsVisible = prefersReduced || showActions;

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate overflow-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      {/* Soft gold and green radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(640px circle at 50% 18%, rgba(239, 183, 72, 0.16), rgba(34, 79, 59, 0.34) 40%, transparent 72%), radial-gradient(520px circle at 22% 72%, rgba(34, 79, 59, 0.42), transparent 68%), radial-gradient(520px circle at 80% 70%, rgba(239, 183, 72, 0.1), transparent 68%)',
        }}
      />

      {/* Slow drifting particles inside dedicated parallax wrapper */}
      <div
        ref={particlesParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 will-change-transform"
      >
        <HeroParticles />
      </div>

      <div ref={heroContentRef} className="relative z-10 will-change-transform">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>

          <h1
            ref={headingRef}
            className="mt-5 font-[family-name:var(--font-poppins)] text-[length:var(--text-display)] font-semibold leading-[1.09] tracking-[-0.025em] text-[#F9F4EE] [text-wrap:balance]"
          >
            <span data-split-part="">{content.headlineBefore}</span>
            <span className="relative mx-1 inline-block px-2.5 py-0.5 align-baseline">
              <span data-split-part="" className="relative z-10 text-[#F9F4EE]">
                {content.headlineHighlight}
              </span>
              {/* Architectural selection box with 4 corner handles */}
              <svg
                ref={boxRef}
                aria-hidden="true"
                viewBox="0 0 260 66"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -inset-x-1 -inset-y-0.5 h-[calc(100%+4px)] w-[calc(100%+8px)] overflow-visible"
              >
                <rect
                  data-box-outline=""
                  x="3"
                  y="3"
                  width="254"
                  height="60"
                  fill="none"
                  stroke="#EFB748"
                  strokeWidth="1.6"
                  strokeOpacity="0.92"
                />
                <rect
                  data-box-handle=""
                  x="-1"
                  y="-1"
                  width="8"
                  height="8"
                  fill="#0E2A20"
                  stroke="#EFB748"
                  strokeWidth="1.6"
                />
                <rect
                  data-box-handle=""
                  x="253"
                  y="-1"
                  width="8"
                  height="8"
                  fill="#0E2A20"
                  stroke="#EFB748"
                  strokeWidth="1.6"
                />
                <rect
                  data-box-handle=""
                  x="-1"
                  y="59"
                  width="8"
                  height="8"
                  fill="#0E2A20"
                  stroke="#EFB748"
                  strokeWidth="1.6"
                />
                <rect
                  data-box-handle=""
                  x="253"
                  y="59"
                  width="8"
                  height="8"
                  fill="#0E2A20"
                  stroke="#EFB748"
                  strokeWidth="1.6"
                />
              </svg>
            </span>
            <span data-split-part="">{content.headlineAfter}</span>
          </h1>

          <p className="mx-auto mt-7 max-w-[60ch] text-[length:var(--text-body-lg)] leading-[1.68] text-[#F9F4EE]/82">
            {content.subheading}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button asChild variant="primary" size="lg" className="rounded-full">
              <Link href={content.primaryCtaHref}>{content.primaryCta}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-[#F9F4EE]/30 text-[#F9F4EE] hover:border-[#F9F4EE]/70 hover:bg-[#F9F4EE]/8"
            >
              <Link href={content.secondaryCtaHref}>{content.secondaryCta}</Link>
            </Button>
          </div>

          <p className="mt-5 text-xs tracking-[0.01em] text-[#DCE5DA]/75">
            {content.channelLine}
          </p>
        </div>

        {/* Centered HTML phone mockup */}
        <div className="mx-auto mt-14 w-full max-w-[330px] sm:mt-16 sm:max-w-[356px]">
          <div className="rounded-[36px] border border-[#F9F4EE]/20 bg-[#091D16] p-3 shadow-[var(--shadow-soft-dark)]">
            <div className="overflow-hidden rounded-[26px] border border-[#F9F4EE]/10 bg-[#0E2A20]">
              {/* Phone status notch */}
              <div className="flex justify-center pt-2.5 pb-1" aria-hidden="true">
                <div className="h-4 w-20 rounded-full bg-[#091D16]" />
              </div>

              {/* Chat header */}
              <div className="flex items-center justify-between border-b border-[#F9F4EE]/12 px-4 pb-3 pt-2">
                <MendlyLogo variant="light" height={20} />
                <span className="text-[11px] text-[#DCE5DA]/72">
                  {content.phone.headerSubtitle}
                </span>
              </div>

              {/* Chat body */}
              <div className="min-h-[250px] space-y-4 px-4 py-5 text-left">
                {/* Agent message */}
                <div className="flex flex-col items-end">
                  <span className="mb-1 text-[10px] text-[#DCE5DA]/60">
                    {content.phone.agentLabel}
                  </span>
                  <div className="min-h-[44px] max-w-[88%] rounded-[16px] rounded-tr-[4px] bg-[#224F3B] px-3.5 py-2.5 text-[14px] leading-relaxed text-[#F9F4EE]">
                    {displayedAgent || '\u00A0'}
                  </div>
                </div>

                {/* Mendly reply */}
                {displayedMendly.length > 0 || actionsVisible ? (
                  <div className="flex flex-col items-start">
                    <span className="mb-1 text-[10px] text-[#EFB748]">
                      {content.phone.mendlyLabel}
                    </span>
                    <div className="w-full max-w-[92%] rounded-[16px] rounded-tl-[4px] border border-[#F9F4EE]/15 bg-[#123326] p-3.5 text-[14px] leading-relaxed text-[#F9F4EE]">
                      <p className="min-h-[22px]">{displayedMendly}</p>

                      <div
                        className={`mt-3.5 flex flex-wrap items-center gap-2 transition-opacity duration-200 ${
                          actionsVisible ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <Button
                          type="button"
                          variant="primary"
                          size="sm"
                          onClick={() => setPreviewState('approved')}
                          className="h-8 rounded-[10px] px-3.5 text-xs"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{content.phone.approveLabel}</span>
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setPreviewState('editing')}
                          className="h-8 rounded-[10px] border-[#F9F4EE]/28 px-3.5 text-xs text-[#F9F4EE] hover:border-[#F9F4EE]/65"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          <span>{content.phone.editLabel}</span>
                        </Button>
                      </div>

                      {previewState !== 'idle' ? (
                        <div className="mt-3 flex items-start justify-between gap-2 border-t border-[#F9F4EE]/12 pt-2.5 text-[11px] leading-snug text-[#DCE5DA]/85">
                          <p>
                            {previewState === 'approved'
                              ? content.phone.approvedNotice
                              : content.phone.editingNotice}
                          </p>
                          <button
                            type="button"
                            aria-label={content.phone.resetLabel}
                            onClick={() => setPreviewState('idle')}
                            className="shrink-0 rounded p-1 text-[#EFB748] hover:bg-[#F9F4EE]/8"
                          >
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Container>
      </div>
    </section>
  );
}
