'use client';

import { useEffect, useRef } from 'react';
import { gsap, registerGsapPlugins, ScrollTrigger } from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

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
  const r = Number(m[1]);
  const g = Number(m[2]);
  const b = Number(m[3]);
  // Low luminance = dark section (Night #0E2A20 / Forest #224F3B)
  return 0.299 * r + 0.587 * g + 0.114 * b < 75;
}

export function HomeKendalAnimations() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const mq = window.matchMedia('(min-width: 900px)');
    if (!mq.matches) return;

    const canvas = canvasRef.current;
    const orb = orbRef.current;
    const main = document.querySelector('main');
    if (!canvas || !main) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Twinkling starfield clipped strictly to dark sections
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

    // 2. Hero floating orb following cursor
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let floatT = 0;

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      tx = (e.clientX / w - 0.5) * 52;
      ty = (e.clientY / h - 0.5) * 32;
    };

    const draw = () => {
      if (!tabActive || !mq.matches) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, w, h);

      // Update orb transform + fade out past hero
      if (orb) {
        floatT += 0.02;
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        const floatY = Math.sin(floatT) * 10;
        const heroFade = Math.max(0, 1 - window.scrollY / (h * 0.72));
        orb.style.opacity = (heroFade * 0.85).toFixed(3);
        orb.style.transform = `translate3d(calc(-50% + ${cx.toFixed(1)}px), ${(cy + floatY).toFixed(1)}px, 0)`;
      }

      // Clip stars inside visible dark sections only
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

    // 3. Scroll-linked blur-to-sharp headings (skip pinned/hero h1)
    registerGsapPlugins();
    const triggers: ScrollTrigger[] = [];
    const headings = Array.from(main.querySelectorAll('h2')).filter(
      (el) => !el.closest('[data-no-scrub]'),
    );

    const anims = headings.map((el) => {
      const tween = gsap.fromTo(
        el,
        { opacity: 0.3, filter: 'blur(5px)', y: 12 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            end: 'top 52%',
            scrub: 0.45,
          },
        },
      );
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
      return tween;
    });

    // 4. Final dark CTA soft glow swell
    const lastSection = darkSections[darkSections.length - 1];
    const glowAnim = lastSection
      ? gsap.fromTo(
          lastSection,
          { opacity: 0.72 },
          {
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: lastSection, start: 'top 85%', end: 'top 40%', scrub: 0.5 },
          },
        )
      : null;
    if (glowAnim?.scrollTrigger) triggers.push(glowAnim.scrollTrigger);

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      triggers.forEach((st) => st.kill());
      anims.forEach((t) => {
        t.kill();
      });
      glowAnim?.kill();
      gsap.set(headings, { clearProps: 'opacity,filter,transform' });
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
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-20 z-10 hidden h-40 w-40 rounded-full blur-2xl will-change-transform min-[900px]:block"
        style={{
          transform: 'translate3d(-50%, 0, 0)',
          backgroundImage:
            'radial-gradient(circle at 40% 35%, rgba(239, 183, 72, 0.55), rgba(75, 125, 101, 0.42) 55%, transparent 78%)',
        }}
      />
    </>
  );
}