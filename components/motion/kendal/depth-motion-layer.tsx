'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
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

const DEPTH_PLANES = [
  { x: '8%', y: '18%', w: 124, h: 82, rot: -10, depth: 36, delay: 0 },
  { x: '82%', y: '22%', w: 140, h: 90, rot: 9, depth: 48, delay: 1.1 },
  { x: '12%', y: '68%', w: 112, h: 74, rot: 7, depth: 28, delay: 2.2 },
  { x: '80%', y: '66%', w: 132, h: 84, rot: -8, depth: 42, delay: 0.7 },
];

function isDarkSection(el: HTMLElement): boolean {
  const bg = getComputedStyle(el).backgroundColor;
  const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return false;
  return 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]) < 75;
}

export function DepthMotionLayer() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const planesWrapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const main = document.querySelector('main');
    const canvas = canvasRef.current;
    const planesWrap = planesWrapRef.current;
    if (!main || !canvas) return;

    const mq = window.matchMedia('(min-width: 900px)');
    const isDesktop = mq.matches;
    const ctx = canvas.getContext('2d');

    registerGsapPlugins();
    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];
    const cleanups: Array<() => void> = [];

    // 1. Scroll-in 3D perspective reveal on cards & panels (simple fade under 900px)
    const cards = Array.from(
      main.querySelectorAll<HTMLElement>('article, details, [data-bento-card]'),
    ).filter((el) => !el.closest('#day-with-mendly, #how-it-works, #problem, [data-no-scrub]'));

    cards.forEach((el, idx) => {
      const tween = gsap.from(el, {
        y: isDesktop ? 28 : 12,
        opacity: 0,
        ...(isDesktop ? { scale: 0.97, rotateX: 7, transformPerspective: 1000 } : {}),
        duration: isDesktop ? 0.65 : 0.4,
        delay: isDesktop ? (idx % 3) * 0.07 : 0,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 89%',
          once: true,
        },
      });
      tweens.push(tween);
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    // 2. Crisp blur-to-sharp headings (desktop only, finishes early at top 78%)
    const headings = isDesktop
      ? Array.from(main.querySelectorAll<HTMLElement>('h2')).filter(
          (el) => !el.closest('[data-no-scrub]'),
        )
      : [];

    headings.forEach((el) => {
      const tween = gsap.fromTo(
        el,
        { opacity: 0.5, filter: 'blur(3px)', y: 12 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            end: 'top 78%',
            scrub: 0.35,
          },
        },
      );
      tweens.push(tween);
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    // 3. Desktop 3D mouse tilt + gold spotlight + magnetic buttons + 3D depth planes + stars
    let rafId = 0;
    if (isDesktop && ctx) {
      const darkSections = Array.from(main.querySelectorAll('section')).filter(isDarkSection);

      // 3D card tilt + cursor spotlight
      cards.forEach((card) => {
        const prevTrans = card.style.transition;
        const prevBg = card.style.backgroundImage;
        const prevShadow = card.style.boxShadow;
        card.style.transition = prevTrans
          ? `${prevTrans}, transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease-out`
          : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease-out';

        const onMove = (e: PointerEvent) => {
          if (e.pointerType === 'touch') return;
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const rx = (py - 0.5) * -5.5;
          const ry = (px - 0.5) * 5.5;
          card.style.backgroundImage = `radial-gradient(240px circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, rgba(239, 183, 72, 0.16), transparent 72%)`;
          card.style.boxShadow = '0 18px 40px -16px rgba(239, 183, 72, 0.22)';
          card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, 0)`;
        };
        const onLeave = () => {
          card.style.backgroundImage = prevBg;
          card.style.boxShadow = prevShadow;
          card.style.transform = '';
        };
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
          card.style.backgroundImage = prevBg;
          card.style.boxShadow = prevShadow;
          card.style.transition = prevTrans;
          card.style.transform = '';
        });
      });

      // Magnetic CTA buttons
      const ctaBtns = Array.from(
        main.querySelectorAll<HTMLElement>('a[class*="rounded-full"], button[class*="rounded-full"]'),
      );
      ctaBtns.forEach((btn) => {
        const prevTrans = btn.style.transition;
        btn.style.transition = prevTrans ? `${prevTrans}, transform 180ms ease-out` : 'transform 180ms ease-out';
        const onMove = (e: PointerEvent) => {
          if (e.pointerType === 'touch') return;
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.02)`;
        };
        const onLeave = () => {
          btn.style.transform = '';
        };
        btn.addEventListener('pointermove', onMove);
        btn.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          btn.removeEventListener('pointermove', onMove);
          btn.removeEventListener('pointerleave', onLeave);
          btn.style.transition = prevTrans;
          btn.style.transform = '';
        });
      });

      // Starfield + floating 3D perspective planes
      let w = 0;
      let h = 0;
      let tabActive = !document.hidden;
      let stars: Star[] = [];
      let mx = 0;
      let my = 0;
      let cx = 0;
      let cy = 0;
      let t = 0;

      const planeEls = planesWrap
        ? Array.from(planesWrap.querySelectorAll<HTMLElement>('[data-depth-plane]'))
        : [];

      const onPointer = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        mx = e.clientX / (w || 1) - 0.5;
        my = e.clientY / (h || 1) - 0.5;
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        stars = Array.from({ length: 64 }, (_, i) => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 1.6,
          vx: (Math.random() - 0.5) * 0.2,
          vy: -0.14 - Math.random() * 0.22,
          alpha: 0.28 + Math.random() * 0.36,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.022,
          color: STAR_COLORS[i % STAR_COLORS.length],
        }));
      };

      const draw = () => {
        if (!tabActive || !mq.matches) {
          rafId = 0;
          return;
        }
        t += 0.016;
        cx += (mx - cx) * 0.06;
        cy += (my - cy) * 0.06;

        ctx.clearRect(0, 0, w, h);

        // Show 3D floating depth planes only while inside the hero viewport
        if (planesWrap) {
          const heroAlpha = Math.max(0, 1 - window.scrollY / (h * 0.72));
          planesWrap.style.opacity = heroAlpha.toFixed(3);
          planeEls.forEach((pEl, idx) => {
            const spec = DEPTH_PLANES[idx];
            if (!spec) return;
            const floatY = Math.sin(t * 1.1 + spec.delay) * 10;
            const px = cx * spec.depth;
            const py = cy * spec.depth + floatY;
            pEl.style.transform = `perspective(1000px) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotateX(${(-cy * 10).toFixed(1)}deg) rotateY(${(cx * 12).toFixed(1)}deg) rotateZ(${spec.rot}deg)`;
          });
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

      resize();
      window.addEventListener('resize', resize, { passive: true });
      window.addEventListener('pointermove', onPointer, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      rafId = window.requestAnimationFrame(draw);

      cleanups.push(() => {
        if (rafId !== 0) window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointer);
        document.removeEventListener('visibilitychange', onVisibility);
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
      triggers.forEach((st) => st.kill());
      tweens.forEach((t) => t.kill());
      gsap.set([...cards, ...headings], { clearProps: 'transform,opacity,filter' });
    };
  }, [pathname, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 hidden h-full w-full min-[900px]:block"
      />
      {/* 3D floating perspective depth planes behind hero edges */}
      <div
        ref={planesWrapRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden min-[900px]:block"
      >
        {DEPTH_PLANES.map((p, idx) => (
          <div
            key={idx}
            data-depth-plane=""
            style={{ left: p.x, top: p.y, width: p.w, height: p.h }}
            className="absolute rounded-[18px] border border-[#EFB748]/18 bg-[#123326]/35 shadow-[0_24px_48px_-18px_rgba(4,14,10,0.45)] backdrop-blur-[2px] will-change-transform"
          >
            <span className="m-3 block h-1.5 w-8 rounded-full bg-[#EFB748]/45" />
            <span className="mx-3 block h-1 w-14 rounded-full bg-[#DCE5DA]/20" />
          </div>
        ))}
      </div>
    </>
  );
}