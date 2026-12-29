'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, MessageSquare } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Marquee } from '@/components/ui/marquee';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { IntegrationsStrip } from '@/components/sections/integrations-strip';
import type { IntegrationsContent } from '@/content/integrations';
import type { HeroContent, LeadSourceIconKey, LeadSourceItem } from '@/types/content';

interface HeroSectionProps {
  content: HeroContent;
  heroPhotos: string[];
  leadSources: LeadSourceItem[];
  integrations: IntegrationsContent;
}

const PLACEHOLDER_SHADES = ['#14362A', '#194032', '#1C4737', '#133227', '#1A4435', '#15392C'];
const TILES_PER_ROW = 6;

function renderLeadIcon(icon: LeadSourceIconKey) {
  switch (icon) {
    case 'email':
      return <Mail className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'sms':
      return <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'whatsapp':
      return <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

interface PhotoWallRowProps {
  photos: string[];
  rowIndex: number;
  durationClass: string;
  reverse?: boolean;
  paused: boolean;
  extraClassName?: string;
}

function PhotoWallRow({
  photos,
  rowIndex,
  durationClass,
  reverse = false,
  paused,
  extraClassName,
}: PhotoWallRowProps) {
  const hasPhotos = photos.length > 0;
  const tileCount = hasPhotos ? Math.max(TILES_PER_ROW, photos.length) : TILES_PER_ROW;

  return (
    <Marquee
      reverse={reverse}
      repeat={4}
      className={[
        'p-0 [--gap:24px]',
        durationClass,
        paused ? '[&>div]:[animation-play-state:paused]' : '',
        extraClassName ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {Array.from({ length: tileCount }, (_, i) => {
        const shade = PLACEHOLDER_SHADES[(i + rowIndex * 2) % PLACEHOLDER_SHADES.length];
        const photoSrc = hasPhotos
          ? photos[(i + rowIndex * 2) % photos.length]
          : null;

        return (
          <div
            key={`${rowIndex}-${i}`}
            className="relative h-[184px] w-[256px] shrink-0 overflow-hidden rounded-[16px] border border-[#F9F4EE]/[0.06] sm:h-[212px] sm:w-[296px] lg:h-[244px] lg:w-[340px] xl:h-[276px] xl:w-[386px]"
            style={{ backgroundColor: shade }}
          >
            {photoSrc ? (
              <Image
                src={photoSrc}
                alt=""
                aria-hidden="true"
                fill
                loading="lazy"
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 296px, (max-width: 1280px) 340px, 386px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            ) : null}
          </div>
        );
      })}
    </Marquee>
  );
}

export function HeroSection({
  content,
  heroPhotos,
  leadSources,
  integrations,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wallParallaxRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const boxWrapRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<SVGSVGElement>(null);
  const prefersReduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [boxSize, setBoxSize] = useState({ w: 400, h: 96 });

  useEffect(() => {
    const el = boxWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') {
      return;
    }
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBoxSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    const raf = window.requestAnimationFrame(update);
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  // Pause marquee rows when hero scrolls off screen
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // One-time staggered entrance (H1 remains visible without JS because gsap.from runs after mount)
  // + slow scroll parallax on the photo wall wrapper (never stacked on the same element).
  useGSAP(
    () => {
      registerGsapPlugins();
      const section = sectionRef.current;
      if (prefersReduced || !section) {
        return;
      }

      const items = section.querySelectorAll<HTMLElement>('[data-hero-enter]');
      const introTween =
        items.length > 0
          ? gsap.from(items, {
              y: 24,
              opacity: 0,
              duration: 0.72,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            })
          : null;

      // Restore highlight box draw after headline appears (~0.8s draw, then 4 corner handles)
      const boxTl = gsap.timeline({ delay: 0.55 });
      if (boxRef.current) {
        const outline = boxRef.current.querySelector('[data-box-outline]');
        const handles = section.querySelectorAll<HTMLElement>('[data-box-handle]');
        if (outline) {
          boxTl.from(outline, {
            drawSVG: '0%',
            duration: 0.8,
            ease: 'power2.inOut',
          });
        }
        if (handles.length > 0) {
          boxTl.from(
            handles,
            {
              scale: 0.4,
              opacity: 0,
              duration: 0.3,
              stagger: 0.04,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.1',
          );
        }
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const wall = wallParallaxRef.current;
        if (!wall) {
          return;
        }

        const wallTween = gsap.to(wall, {
          y: 56,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          wallTween.scrollTrigger?.kill();
          wallTween.kill();
          gsap.set(wall, { clearProps: 'transform' });
        };
      });

      return () => {
        introTween?.kill();
        boxTl.kill();
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  // Desktop-only slow mouse-following glow (zero React re-renders)
  useEffect(() => {
    const glow = glowRef.current;
    const section = sectionRef.current;
    if (prefersReduced || !glow || !section) {
      return;
    }

    const desktopPointer = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    if (!desktopPointer.matches) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let running = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;
      glow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const schedule = () => {
      if (!running && inView && !document.hidden) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = (event.clientX - (rect.left + rect.width / 2)) * 0.28;
      targetY = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
      schedule();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [prefersReduced, inView]);

  const rowsPaused = prefersReduced || !inView;

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-clip bg-[#0E2A20] text-[#F9F4EE] lg:h-[100svh] lg:min-h-[620px]"
    >
      {/* Layer 2: Tilted photo wall in its own scroll parallax wrapper */}
      <div
        ref={wallParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 -z-30 overflow-hidden will-change-transform"
      >
        <div className="flex h-full w-full -rotate-[8deg] scale-[1.24] flex-col justify-center gap-6">
          <PhotoWallRow
            photos={heroPhotos}
            rowIndex={0}
            durationClass="[--duration:68s]"
            paused={rowsPaused}
          />
          <PhotoWallRow
            photos={heroPhotos}
            rowIndex={1}
            durationClass="[--duration:76s]"
            reverse
            paused={rowsPaused}
          />
          <PhotoWallRow
            photos={heroPhotos}
            rowIndex={2}
            durationClass="[--duration:62s]"
            paused={rowsPaused}
            extraClassName="hidden md:flex"
          />
        </div>
      </div>

      {/* Layer 3: Deep green gradient overlay (~70%, darkest behind text for WCAG AA) + bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 62% at 50% 45%, rgba(8, 25, 18, 0.78) 0%, rgba(14, 42, 32, 0.70) 58%, rgba(14, 42, 32, 0.74) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, rgba(14, 42, 32, 0.56) 0%, rgba(14, 42, 32, 0.06) 24%, rgba(14, 42, 32, 0.18) 72%, #0E2A20 100%)',
        }}
      />

      {/* Layer 4: Large, very soft forest + faint gold glow (follows mouse slowly on desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
      >
        <div
          ref={glowRef}
          className="h-[580px] w-[760px] rounded-full blur-[110px] will-change-transform sm:h-[680px] sm:w-[920px]"
          style={{
            background:
              'radial-gradient(circle at 46% 48%, rgba(34, 79, 59, 0.56) 0%, rgba(239, 183, 72, 0.14) 38%, rgba(34, 79, 59, 0.18) 62%, transparent 78%)',
          }}
        />
      </div>

      {/* Layer 5: Centered content + tool-logo strip in normal flow */}
      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center pb-[clamp(36px,8svh,64px)] pt-[84px] sm:justify-end sm:pb-[clamp(36px,10.35vh,100px)] sm:pt-[clamp(80px,9.5vh,92px)] [@media(max-height:799px)]:pt-[76px]">
        <div className="mx-auto w-full max-w-[850px] px-[var(--spacing-container-x)] text-center">
        <p
          data-hero-enter=""
          className="text-[14px] font-medium leading-snug tracking-[0.01em] text-[#EFB748]"
        >
          {content.eyebrow}
        </p>

        <h1
          data-hero-enter=""
          className="mt-[14px] font-[family-name:var(--font-poppins)] text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-[#F9F4EE] sm:text-[clamp(36px,min(4.6vw,8svh),68px)] [@media(max-height:799px)]:mt-[10px] [@media(max-height:799px)]:text-[28px] sm:[@media(max-height:799px)]:text-[clamp(30px,min(4.1vw,6.6svh),50px)] [text-wrap:balance]"
        >
          <span className="block">Run your real estate business </span>
          <span className="mt-1.5 inline-flex max-w-full items-baseline justify-center whitespace-nowrap sm:mt-2 [@media(max-height:799px)]:mt-1">
            <span
              ref={boxWrapRef}
              className="relative inline-block px-3 pb-1.5 pt-0.5 leading-[1.1] sm:px-3.5 sm:pb-2 sm:pt-0.5 [@media(max-height:799px)]:pb-1.5"
            >
              <span className="relative z-10 text-[#F9F4EE]">
                by text or voice
              </span>
              {/* Crisp 2px gold selection rectangle matched 1:1 to rendered dimensions */}
              <svg
                ref={boxRef}
                aria-hidden="true"
                viewBox={`0 0 ${boxSize.w} ${boxSize.h}`}
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                <rect
                  data-box-outline=""
                  x="1"
                  y="1"
                  width={Math.max(1, boxSize.w - 2)}
                  height={Math.max(1, boxSize.h - 2)}
                  fill="none"
                  stroke="#EFB748"
                  strokeWidth="2"
                />
              </svg>
              {/* Four crisp hollow square corner handles */}
              <span
                data-box-handle=""
                aria-hidden="true"
                className="pointer-events-none absolute -left-[5px] -top-[5px] h-2.5 w-2.5 border-2 border-[#EFB748] bg-[#0E2A20]"
              />
              <span
                data-box-handle=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-[5px] -top-[5px] h-2.5 w-2.5 border-2 border-[#EFB748] bg-[#0E2A20]"
              />
              <span
                data-box-handle=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[5px] -left-[5px] h-2.5 w-2.5 border-2 border-[#EFB748] bg-[#0E2A20]"
              />
              <span
                data-box-handle=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[5px] -right-[5px] h-2.5 w-2.5 border-2 border-[#EFB748] bg-[#0E2A20]"
              />
            </span>
            <span className="ml-[6px] shrink-0 text-[#F9F4EE]">.</span>
          </span>
        </h1>

        <p
          data-hero-enter=""
          className="mx-auto mt-[18px] max-w-[640px] text-[16px] leading-[1.55] text-[#F9F4EE]/80 sm:text-[17px] [@media(max-height:799px)]:mt-[12px]"
        >
          {content.subheading}
        </p>

        <div
          data-hero-enter=""
          className="mt-[24px] flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5 [@media(max-height:799px)]:mt-[16px]"
        >
          <Link
            href={content.primaryCtaHref}
            className="inline-flex h-[46px] items-center justify-center rounded-full bg-[#EFB748] px-7 text-[15px] font-semibold text-[#0E2A20] shadow-[0_10px_28px_-10px_rgba(239,183,72,0.5)] transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#f2c161] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
          >
            {content.primaryCta}
          </Link>

          <Link
            href="/features"
            className="inline-flex h-[46px] items-center justify-center rounded-full border border-[#F9F4EE]/35 bg-[#F9F4EE]/10 px-7 text-[15px] font-medium text-[#F9F4EE] backdrop-blur-md transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#F9F4EE]/60 hover:bg-[#F9F4EE]/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
          >
            See all features
          </Link>
        </div>

        <p
          data-hero-enter=""
          className="mt-[14px] text-center text-[13px] tracking-[0.01em] text-[#F9F4EE]/86 [@media(max-height:799px)]:mt-[10px]"
        >
          Nothing is sent without your approval
        </p>

        {/* Lead source strip */}
        <div
          data-hero-enter=""
          className="mt-[18px] flex flex-col items-center gap-1.5 [@media(max-height:799px)]:mt-[12px]"
        >
          <TooltipProvider delayDuration={150}>
            <div className="inline-flex min-h-[44px] flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#F9F4EE]/18 bg-[#F9F4EE]/[0.08] px-3.5 py-1.5 backdrop-blur-md sm:h-11 sm:gap-3 sm:py-0">
              <span className="text-[13px] font-medium tracking-[0.01em] text-[#F9F4EE]/85">
                Leads flow in from
              </span>
              <div className="flex items-center gap-1.5">
                {leadSources.map((source) => (
                  <Tooltip key={source.id}>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        aria-label={source.ariaLabel}
                        className="flex h-7 w-7 items-center justify-center rounded-[8px] border border-[#F9F4EE]/16 bg-[#0E2A20]/70 text-[#F9F4EE] transition-colors duration-200 hover:border-[#EFB748]/55 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
                      >
                        {renderLeadIcon(source.icon)}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      {source.tooltip}
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </div>
          </TooltipProvider>

          <p className="text-[11px] tracking-[0.01em] text-[#F9F4EE]/72">
            SMS on Growth and Team plans.
          </p>
        </div>
        </div>

        {/* Tool-logo marquee directly below the SMS note with flexible spacing */}
        <div className="mt-[clamp(32px,7svh,56px)] w-full sm:mt-[clamp(32px,11.6vh,112px)]">
          <IntegrationsStrip content={integrations} />
        </div>
      </div>
    </section>
  );
}
