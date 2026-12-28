'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react';
import Link from 'next/link';
import Autoplay from 'embla-carousel-autoplay';
import {
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  FolderLock,
  OctagonX,
  Pause,
  Play,
  Scale,
  ScrollText,
  ShieldCheck,
} from 'lucide-react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import type { HomeTrustContent, TrustIconKey } from '@/content/home-sections';

const AUTOPLAY_DELAY_MS = 6000;

interface TrustRowsSectionProps {
  content: HomeTrustContent;
}

function TrustCardIcon({
  iconKey,
  className,
}: {
  iconKey: TrustIconKey;
  className?: string;
}) {
  const props = {
    'data-trust-icon': '',
    'aria-hidden': true as const,
    strokeWidth: 1.65,
    className: cn('text-[#EFB748]', className),
  };

  switch (iconKey) {
    case 'folder-lock':
      return <FolderLock {...props} />;
    case 'circle-check':
      return <CircleCheck {...props} />;
    case 'scroll-text':
      return <ScrollText {...props} />;
    case 'octagon-x':
      return <OctagonX {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'scale':
      return <Scale {...props} />;
  }
}

export function TrustRowsSection({ content }: TrustRowsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const autoplayPlugins = useMemo(
    () => [
      Autoplay({
        delay: AUTOPLAY_DELAY_MS,
        playOnInit: false,
        stopOnInteraction: true,
        stopOnMouseEnter: false,
      }),
    ],
    [],
  );
  const dragStartIndexRef = useRef<number | null>(null);
  const activeAnimRef = useRef<gsap.core.Timeline | null>(null);
  const hasPlayedInitialCardAnimRef = useRef(false);

  const prefersReduced = useReducedMotion();

  const [api, setApi] = useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [userStopped, setUserStopped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const isPlaying =
    !prefersReduced &&
    isInView &&
    !userStopped &&
    !isHovered &&
    !isFocused &&
    !isDragging;

  // Observe section visibility so autoplay only starts when visible and pauses off screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Wire Embla selection + manual drag/swipe detection.
  useEffect(() => {
    if (!api) return;

    const handleSelect = () => {
      const next = api.selectedScrollSnap();
      setActiveIndex(next);
      if (dragStartIndexRef.current !== null) {
        dragStartIndexRef.current = null;
        setUserStopped(true);
      }
    };

    const handlePointerDown = () => {
      setIsDragging(true);
      dragStartIndexRef.current = api.selectedScrollSnap();
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    const handleSettle = () => {
      dragStartIndexRef.current = null;
    };

    api.on('select', handleSelect);
    api.on('reInit', handleSelect);
    api.on('pointerDown', handlePointerDown);
    api.on('pointerUp', handlePointerUp);
    api.on('settle', handleSettle);

    return () => {
      api.off('select', handleSelect);
      api.off('reInit', handleSelect);
      api.off('pointerDown', handlePointerDown);
      api.off('pointerUp', handlePointerUp);
      api.off('settle', handleSettle);
    };
  }, [api]);

  // Deterministically control Embla Autoplay plugin.
  useEffect(() => {
    if (!api) return;
    const autoplay = api.plugins()?.autoplay;
    if (!autoplay) return;

    if (isPlaying) {
      autoplay.play();
    } else {
      autoplay.stop();
    }
  }, [api, isPlaying]);

  // Section entrance: header fades up, then carousel track slides in from right (no pinning).
  useGSAP(
    () => {
      registerGsapPlugins();
      const section = sectionRef.current;
      if (!section || prefersReduced) return;

      const headerItems = section.querySelectorAll<HTMLElement>(
        '[data-trust-header]',
      );
      const track = section.querySelector<HTMLElement>('[data-trust-track]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      if (headerItems.length > 0) {
        tl.from(headerItems, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      if (track) {
        tl.from(
          track,
          {
            x: 48,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          headerItems.length > 0 ? '-=0.25' : 0,
        );
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  // Active slide icon draw (once) + staggered text fade-up (0.08s stagger).
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced || !isInView) return;

    // Wait for initial visibility before drawing the active card once, and re-run on every slide change.
    hasPlayedInitialCardAnimRef.current = true;
    registerGsapPlugins();

    if (activeAnimRef.current) {
      activeAnimRef.current.kill();
      activeAnimRef.current = null;
    }

    // Ensure every card's icon paths and text are reset before animating the newly active card.
    const allShapes = section.querySelectorAll<SVGGeometryElement>(
      'svg[data-trust-icon] path, svg[data-trust-icon] circle, svg[data-trust-icon] rect, svg[data-trust-icon] line, svg[data-trust-icon] polyline, svg[data-trust-icon] polygon',
    );
    const allTexts = section.querySelectorAll<HTMLElement>('[data-trust-text]');
    gsap.set(allShapes, { drawSVG: '100%' });
    gsap.set(allTexts, { clearProps: 'transform,opacity' });

    const activeCard = section.querySelector<HTMLElement>(
      `[data-trust-card="${activeIndex}"]`,
    );
    if (!activeCard) return;

    const iconShapes = activeCard.querySelectorAll<SVGGeometryElement>(
      'svg[data-trust-icon] path, svg[data-trust-icon] circle, svg[data-trust-icon] rect, svg[data-trust-icon] line, svg[data-trust-icon] polyline, svg[data-trust-icon] polygon',
    );
    const textItems =
      activeCard.querySelectorAll<HTMLElement>('[data-trust-text]');

    const tl = gsap.timeline();
    if (iconShapes.length > 0) {
      tl.fromTo(
        iconShapes,
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          duration: 0.65,
          stagger: 0.04,
          ease: 'power2.out',
        },
      );
    }

    if (textItems.length > 0) {
      tl.fromTo(
        textItems,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
        iconShapes.length > 0 ? 0.16 : 0,
      );
    }

    activeAnimRef.current = tl;

    return () => {
      tl.kill();
      if (hasPlayedInitialCardAnimRef.current) {
        gsap.set(iconShapes, { drawSVG: '100%' });
        gsap.set(textItems, { clearProps: 'transform,opacity' });
      }
    };
  }, [activeIndex, isInView, prefersReduced]);

  const stopAutoplayByUser = useCallback(() => {
    setUserStopped(true);
    api?.plugins()?.autoplay?.stop();
  }, [api]);

  const handlePrev = useCallback(() => {
    stopAutoplayByUser();
    api?.scrollPrev();
  }, [api, stopAutoplayByUser]);

  const handleNext = useCallback(() => {
    stopAutoplayByUser();
    api?.scrollNext();
  }, [api, stopAutoplayByUser]);

  const handleDotClick = useCallback(
    (index: number) => {
      stopAutoplayByUser();
      api?.scrollTo(index);
    },
    [api, stopAutoplayByUser],
  );

  const handleTogglePlay = useCallback(() => {
    if (prefersReduced) return;
    setUserStopped((prev) => !prev);
  }, [prefersReduced]);

  const handleSectionKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        event.stopPropagation();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        event.stopPropagation();
        handleNext();
      }
    },
    [handlePrev, handleNext],
  );

  const handleFocusCapture = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlurCapture = useCallback(
    (event: FocusEvent<HTMLDivElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
        setIsFocused(false);
      }
    },
    [],
  );

  const total = content.rows.length;

  return (
    <section
      ref={sectionRef}
      id="trust"
      aria-labelledby="home-trust-heading"
      onKeyDownCapture={handleSectionKeyDown}
      className="relative flex min-h-[calc(100svh-72px)] scroll-mt-[72px] flex-col items-center justify-center overflow-x-clip bg-[#0E2A20] px-0 pb-24 pt-12 text-[#F9F4EE] sm:min-h-[calc(100svh-76px)] sm:scroll-mt-[76px] sm:pb-24 sm:pt-12 lg:pb-12 lg:pt-10 [@media(max-height:749px)]:py-3"
    >
      {/* Centered header */}
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 text-center sm:px-8">
        <p
          data-trust-header=""
          className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#EFB748] [@media(max-height:749px)]:text-[11px]"
        >
          {content.eyebrow}
        </p>
        <h2
          id="home-trust-heading"
          data-trust-header=""
          className="mt-2.5 whitespace-nowrap font-[family-name:var(--font-poppins)] text-[clamp(30px,3.5vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F9F4EE] [@media(max-height:749px)]:mt-1.5 [@media(max-height:749px)]:text-[clamp(28px,3vw,38px)]"
        >
          {content.heading}
        </h2>
        <p
          data-trust-header=""
          className="mt-2.5 text-[15px] leading-[1.55] text-[#DCE5DA]/82 sm:text-[16px] [@media(max-height:749px)]:mt-1.5 [@media(max-height:749px)]:text-[14px]"
        >
          {content.subheading}
        </p>
      </div>

      {/* Horizontal Embla Carousel */}
      <div
        data-trust-track=""
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
        className="relative mt-7 w-full max-w-[1440px] sm:mt-8 [@media(max-height:749px)]:mt-4"
      >
        {/* Soft left & right edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-[#0E2A20] via-[#0E2A20]/70 to-transparent sm:w-20 lg:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-[#0E2A20] via-[#0E2A20]/70 to-transparent sm:w-20 lg:w-36"
        />

        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: 'center', duration: 30 }}
          plugins={autoplayPlugins}
          aria-label="Trust and control safeguards"
          className="w-full"
        >
          <CarouselContent
            className="-ml-4 items-stretch py-3 sm:-ml-6 sm:py-4 [@media(max-height:749px)]:py-2"
            viewportClassName="px-0"
          >
            {content.rows.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <CarouselItem
                  key={item.number}
                  aria-label={`${idx + 1} of ${total}: ${item.title}`}
                  className="flex basis-[84%] pl-4 sm:basis-[68%] sm:pl-6 md:basis-[544px] lg:basis-[544px]"
                >
                  <article
                    data-trust-card={idx}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative flex w-full flex-col justify-between overflow-hidden rounded-[24px] border bg-[#14362A] p-6 text-left transition-[transform,opacity,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-7 [@media(max-height:749px)]:p-5',
                      prefersReduced
                        ? isActive
                          ? 'scale-100 border-[#EFB748] opacity-100 shadow-[0_0_28px_-10px_rgba(239,183,72,0.32)]'
                          : 'scale-100 border-[#F9F4EE]/18 opacity-100'
                        : isActive
                          ? 'z-10 scale-100 border-[#EFB748] opacity-100 shadow-[0_0_38px_-10px_rgba(239,183,72,0.38)]'
                          : 'scale-[0.9] border-[#F9F4EE]/14 opacity-50',
                    )}
                  >
                    {/* Top row: large icon + number */}
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#EFB748]/28 bg-[#0E2A20]/80 sm:h-16 sm:w-16 [@media(max-height:749px)]:h-12 [@media(max-height:749px)]:w-12">
                          <TrustCardIcon
                            iconKey={item.iconKey}
                            className="h-7 w-7 sm:h-8 sm:w-8 [@media(max-height:749px)]:h-6 [@media(max-height:749px)]:w-6"
                          />
                        </div>
                        <span
                          data-trust-text=""
                          className="font-[family-name:var(--font-poppins)] text-sm font-semibold tracking-[0.08em] tabular-nums text-[#EFB748]/90"
                        >
                          {item.number}
                        </span>
                      </div>

                      <h3
                        data-trust-text=""
                        className="mt-5 font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#F9F4EE] sm:text-[22px] [@media(max-height:749px)]:mt-3.5 [@media(max-height:749px)]:text-[19px]"
                      >
                        {item.title}
                      </h3>

                      <p
                        data-trust-text=""
                        className="mt-2.5 text-[14.5px] leading-[1.6] text-[#DCE5DA]/86 sm:text-[15px] [@media(max-height:749px)]:mt-2 [@media(max-height:749px)]:text-[13.5px] [@media(max-height:749px)]:leading-[1.5]"
                      >
                        {item.description}
                      </p>
                    </div>

                    {/* What this means for you */}
                    <div
                      data-trust-text=""
                      className="mt-5 border-t border-[#F9F4EE]/12 pt-4 [@media(max-height:749px)]:mt-3.5 [@media(max-height:749px)]:pt-3"
                    >
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#EFB748]/85">
                        {content.forYouLabel}
                      </p>
                      <p className="mt-1 text-[14px] font-medium leading-[1.5] text-[#F9F4EE] [@media(max-height:749px)]:text-[13px]">
                        {item.forYou}
                      </p>
                    </div>

                    {/* Gold 6s progress line along bottom edge of active card */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#EFB748]/14"
                    >
                      {isActive && !prefersReduced && isPlaying ? (
                        <div
                          key={`progress-${activeIndex}-playing`}
                          className="h-full w-full origin-left bg-[#EFB748]"
                          style={{
                            animation: `trust-progress-fill ${AUTOPLAY_DELAY_MS}ms linear forwards`,
                          }}
                        />
                      ) : null}
                    </div>
                  </article>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Compact controls row: arrows, dots, pause/play icon */}
      <div className="mt-5 flex items-center justify-center gap-2.5 px-5 sm:mt-6 sm:gap-3 [@media(max-height:749px)]:mt-3">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous safeguard"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F9F4EE]/22 bg-[#14362A]/75 text-[#F9F4EE] transition-colors hover:border-[#EFB748]/70 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] [@media(max-height:749px)]:h-8 [@media(max-height:749px)]:w-8"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div
          role="tablist"
          aria-label="Choose a safeguard"
          className="flex items-center gap-1.5 rounded-full border border-[#F9F4EE]/14 bg-[#14362A]/70 px-3 py-2"
        >
          {content.rows.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-current={isActive ? 'true' : undefined}
                aria-label={`Go to safeguard ${idx + 1} of ${total}: ${item.title}`}
                onClick={() => handleDotClick(idx)}
                className={cn(
                  'h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]',
                  isActive
                    ? 'w-6 bg-[#EFB748]'
                    : 'w-2 bg-[#DCE5DA]/35 hover:bg-[#DCE5DA]/65',
                )}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next safeguard"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F9F4EE]/22 bg-[#14362A]/75 text-[#F9F4EE] transition-colors hover:border-[#EFB748]/70 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] [@media(max-height:749px)]:h-8 [@media(max-height:749px)]:w-8"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>

        {!prefersReduced ? (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-pressed={userStopped}
            aria-label={userStopped ? 'Play slideshow' : 'Pause slideshow'}
            title={userStopped ? 'Play slideshow' : 'Pause slideshow'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F9F4EE]/22 bg-[#14362A]/75 text-[#DCE5DA] transition-colors hover:border-[#EFB748]/70 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] [@media(max-height:749px)]:h-8 [@media(max-height:749px)]:w-8"
          >
            {userStopped ? (
              <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>

      {/* Bottom link */}
      <div className="mt-4 text-center sm:mt-5 [@media(max-height:749px)]:mt-2.5">
        <Link
          href={content.linkHref}
          className="inline-flex items-center text-[14px] font-medium text-[#EFB748] underline-offset-4 transition-opacity hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
        >
          {content.linkLabel}
        </Link>
      </div>
    </section>
  );
}
