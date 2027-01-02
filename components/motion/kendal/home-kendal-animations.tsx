'use client';

import { useEffect, useRef } from 'react';
import { gsap, registerGsapPlugins, ScrollTrigger } from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { MendlyOrbSphere } from '@/components/ui/mendly-orb-sphere';

interface Star {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  speed: number;
  color: string;
}

const STAR_COLORS = ['#EFB748', '#DCE5DA', '#F9F4EE', '#4B7D65'];

function isDarkSection(el: HTMLElement): boolean {
  const bg = getComputedStyle(el).backgroundColor;
  const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return false;
  return 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]) < 75;
}

export function HomeKendalAnimations() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbWrapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const mq = window.matchMedia('(min-width: 900px)');
    if (!mq.matches) return;

    const canvas = canvasRef.current;
    const orbWrap = orbWrapRef.current;
    const main = document.querySelector('main');
    if (!canvas || !main) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = 0;
    let h = 0;
    let tabActive = !document.hidden;
    let stars: Star[] = [];
    const darkSections = Array.from(main.querySelectorAll('section')).filter(isDarkSection);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: 68 }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 1.7,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.14 - Math.random() * 0.24,
        alpha: 0.28 + Math.random() * 0.36,
        phase: Math.random() * Math.PI * 2,
        speed: 0.014 + Math.random() * 0.022,
        color: STAR_COLORS[i % STAR_COLORS.length],
      }));
    };

    const draw = () => {
      if (!tabActive || !mq.matches) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, w, h);

      if (orbWrap) {
        const heroFade = Math.max(0, 1 - window.scrollY / (h * 0.7));
        orbWrap.style.opacity = (heroFade * 0.42).toFixed(3);
      }

      const visibleRects = darkSections
        .map((sec) => sec.getBoundingClientRect())
        .filter((r) => r.bottom > 0 && r.top < h && r.height > 40);

      if (visibleRects.length > 0) {
        ctx.save();
        ctx.beginPath();
        for (const r of visibleRects) {
          ctx.rect(r.left, r.top, r.width, r.height);
        }
        ctx.clip();

        for (const s of stars) {
          s.x += s.vx;
          s.y += s.vy;
          s.phase += s.speed;
          if (s.y < -6) {
            s.y = h + 6;
            s.x = Math.random() * w;
          }
          if (s.x < -6) s.x = w + 6;
          if (s.x > w + 6) s.x = -6;

          const twinkle = 0.6 + 0.4 * Math.sin(s.phase);
          ctx.globalAlpha = s.alpha * twinkle;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      tabActive = !document.hidden;
      if (tabActive && rafId === 0) rafId = window.requestAnimationFrame(draw);
      if (!tabActive && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    registerGsapPlugins();
    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];

    // 1. Crisp blur-to-sharp headings (finishes early at top 78% so headings never stay blurry)
    const headings = Array.from(main.querySelectorAll<HTMLElement>('h2')).filter(
      (el) => !el.closest('[data-no-scrub]'),
    );
    headings.forEach((el) => {
      const tween = gsap.fromTo(
        el,
        { opacity: 0.45, filter: 'blur(3px)', y: 14 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            end: 'top 76%',
            scrub: 0.35,
          },
        },
      );
      tweens.push(tween);
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    // 2. Smooth scroll-entry transitions for cards & panels (skip pinned/timeline/carousel blocks)
    const animCards = Array.from(main.querySelectorAll<HTMLElement>('article, details')).filter(
      (el) => !el.closest('#day-with-mendly, #how-it-works, #problem'),
    );
    animCards.forEach((el, idx) => {
      const tween = gsap.from(el, {
        y: 26,
        scale: 0.98,
        opacity: 0,
        duration: 0.62,
        delay: (idx % 3) * 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
      tweens.push(tween);
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    // 3. Cursor gold spotlight + hover lift on cards
    const interactiveCards = Array.from(
      main.querySelectorAll<HTMLElement>('article, [data-bento-card]'),
    );
    const cardCleanups = interactiveCards.map((card) => {
      const prevTransition = card.style.transition;
      const prevBg = card.style.backgroundImage;
      const prevShadow = card.style.boxShadow;
      card.style.transition = prevTransition
        ? `${prevTransition}, transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease-out`
        : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease-out';

      const onMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.backgroundImage = `radial-gradient(260px circle at ${x}px ${y}px, rgba(239, 183, 72, 0.16), transparent 72%)`;
        card.style.boxShadow = '0 14px 36px -12px rgba(239, 183, 72, 0.22)';
        card.style.transform = 'translate3d(0, -4px, 0)';
      };
      const onLeave = () => {
        card.style.backgroundImage = prevBg;
        card.style.boxShadow = prevShadow;
        card.style.transform = '';
      };
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerleave', onLeave);
      return () => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
        card.style.backgroundImage = prevBg;
        card.style.boxShadow = prevShadow;
        card.style.transition = prevTransition;
        card.style.transform = '';
      };
    });

    // 4. Subtle hover pop on primary CTA buttons (transform only)
    const buttons = Array.from(main.querySelectorAll<HTMLElement>('a[class*="rounded-full"], button[class*="rounded-full"]'));
    const btnCleanups = buttons.map((btn) => {
      const prevTrans = btn.style.transition;
      btn.style.transition = prevTrans ? `${prevTrans}, transform 180ms ease-out` : 'transform 180ms ease-out';
      const onEnter = () => {
        btn.style.transform = 'translate3d(0, -2px, 0) scale(1.02)';
      };
      const onLeave = () => {
        btn.style.transform = '';
      };
      btn.addEventListener('pointerenter', onEnter);
      btn.addEventListener('pointerleave', onLeave);
      return () => {
        btn.removeEventListener('pointerenter', onEnter);
        btn.removeEventListener('pointerleave', onLeave);
        btn.style.transition = prevTrans;
        btn.style.transform = '';
      };
    });

    // 5. Final CTA soft glow swell
    const lastSection = darkSections[darkSections.length - 1];
    const glowAnim = lastSection
      ? gsap.fromTo(
          lastSection,
          { opacity: 0.78 },
          {
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: lastSection, start: 'top 88%', end: 'top 55%', scrub: 0.45 },
          },
        )
      : null;
    if (glowAnim?.scrollTrigger) triggers.push(glowAnim.scrollTrigger);

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      cardCleanups.forEach((fn) => fn());
      btnCleanups.forEach((fn) => fn());
      triggers.forEach((st) => st.kill());
      tweens.forEach((t) => t.kill());
      glowAnim?.kill();
      gsap.set([...headings, ...animCards], { clearProps: 'opacity,filter,transform' });
      if (lastSection) gsap.set(lastSection, { clearProps: 'opacity' });
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 hidden h-full w-full min-[900px]:block"
      />
      <div
        ref={orbWrapRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-16 z-10 hidden -translate-x-1/2 opacity-40 will-change-opacity min-[900px]:block"
      >
        <MendlyOrbSphere size="md" />
      </div>
    </>
  );
}