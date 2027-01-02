'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, registerGsapPlugins } from '@/components/motion/gsap-register';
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
const PIXEL_ROWS = 4;
const PIXEL_COLS = 10;
const PIXEL_COUNT = PIXEL_ROWS * PIXEL_COLS;

export function FooterKendalAnimations() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const pixelGridRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const footer = document.querySelector('footer');
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    const line = lineRef.current;
    const pixelGrid = pixelGridRef.current;
    if (!footer || !canvas) return;

    const mq = window.matchMedia('(min-width: 900px)');
    const ctx = canvas.getContext('2d');
    registerGsapPlugins();

    // Footer columns & blocks
    const navs = Array.from(footer.querySelectorAll<HTMLElement>('nav'));
    const gridParent = navs[0]?.parentElement;
    const columnBlocks = gridParent
      ? Array.from(gridParent.children).filter((el): el is HTMLElement => el instanceof HTMLElement)
      : Array.from(footer.children).filter((el): el is HTMLElement => el instanceof HTMLElement);

    const setHiddenState = () => {
      columnBlocks.forEach((el) => {
        el.style.transition = 'none';
        el.style.opacity = '0';
        el.style.transform = mq.matches ? 'translate3d(0, 26px, 0)' : 'translate3d(0, 10px, 0)';
        el.style.filter = mq.matches ? 'blur(4px)' : 'none';
      });
    };

    const setVisibleState = () => {
      columnBlocks.forEach((el, idx) => {
        const delay = mq.matches ? 120 + idx * 80 : idx * 40;
        el.style.transition = `opacity 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, filter 650ms ease-out ${delay}ms`;
        el.style.opacity = '1';
        el.style.transform = 'translate3d(0, 0, 0)';
        el.style.filter = 'blur(0px)';
      });
    };

    if (footer.getBoundingClientRect().top > window.innerHeight * 0.92) {
      setHiddenState();
    }

    // Link hover glide (desktop)
    const links = mq.matches ? Array.from(footer.querySelectorAll<HTMLElement>('a')) : [];
    const linkCleanups = links.map((a) => {
      a.style.transition = 'transform 180ms ease-out, color 180ms ease-out';
      const onEnter = () => {
        a.style.transform = 'translate3d(5px, 0, 0)';
      };
      const onLeave = () => {
        a.style.transform = '';
      };
      a.addEventListener('pointerenter', onEnter);
      a.addEventListener('pointerleave', onLeave);
      return () => {
        a.removeEventListener('pointerenter', onEnter);
        a.removeEventListener('pointerleave', onLeave);
        a.style.transform = '';
      };
    });

    // Pixel transition state for footer
    let pixelTween: gsap.core.Tween | null = null;
    let pixelDone = false;
    let pixelSafetyTimer = 0;

    const resetPixels = () => {
      if (!pixelGrid) return;
      pixelDone = false;
      pixelTween?.kill();
      window.clearTimeout(pixelSafetyTimer);
      const tiles = Array.from(pixelGrid.querySelectorAll<HTMLElement>('[data-footer-pixel]'));
      gsap.set(tiles, { scale: 1, opacity: 1 });
      pixelGrid.style.display = 'none';
    };

    const playPixels = () => {
      if (!pixelGrid || !mq.matches || pixelDone) return;
      const tiles = Array.from(pixelGrid.querySelectorAll<HTMLElement>('[data-footer-pixel]'));
      if (!tiles.length) return;

      pixelDone = true;
      pixelGrid.style.display = 'grid';
      gsap.set(tiles, { scale: 1, opacity: 1 });

      pixelTween = gsap.to(tiles, {
        scale: 0,
        opacity: 0,
        duration: 0.34,
        ease: 'power2.inOut',
        stagger: {
          amount: 0.34,
          from: 'center',
          grid: [PIXEL_ROWS, PIXEL_COLS],
        },
        onComplete: () => {
          pixelGrid.style.display = 'none';
        },
      });

      pixelSafetyTimer = window.setTimeout(() => {
        pixelGrid.style.display = 'none';
      }, 950);
    };

    // Stars + top gold line/glow + pixel overlay synced to <footer> rect
    let rafId = 0;
    let footerVisible = false;
    let tabActive = !document.hidden;
    let w = 0;
    let h = 0;
    let stars: Star[] = [];

    const resize = () => {
      if (!mq.matches) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: 56 }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.1 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.14 - Math.random() * 0.24,
        alpha: 0.32 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        speed: 0.018 + Math.random() * 0.022,
        color: STAR_COLORS[i % STAR_COLORS.length],
      }));
    };

    const draw = () => {
      if (!ctx || !footerVisible || !tabActive || !mq.matches) {
        rafId = 0;
        return;
      }

      const rect = footer.getBoundingClientRect();
      ctx.clearRect(0, 0, w, h);

      // Keep pixel overlay glued to footer bounds while dissolving
      if (pixelGrid && pixelGrid.style.display !== 'none') {
        pixelGrid.style.width = `${rect.width}px`;
        pixelGrid.style.height = `${rect.height}px`;
        pixelGrid.style.transform = `translate3d(${rect.left.toFixed(1)}px, ${rect.top.toFixed(1)}px, 0)`;
      }

      const p = Math.min(1, Math.max(0, (h - rect.top) / Math.min(rect.height, 260)));
      if (line) {
        line.style.transform = `translate3d(0, ${rect.top.toFixed(1)}px, 0) scaleX(${(0.2 + p * 0.8).toFixed(3)})`;
        line.style.opacity = (p * 0.95).toFixed(3);
      }
      if (glow) {
        glow.style.transform = `translate3d(-50%, ${rect.top.toFixed(1)}px, 0) scale(${(0.92 + p * 0.14).toFixed(3)})`;
        glow.style.opacity = (p * 0.75).toFixed(3);
      }

      if (rect.bottom > 0 && rect.top < h) {
        const top = Math.max(0, rect.top);
        const bottom = Math.min(h, rect.bottom);
        ctx.save();
        ctx.beginPath();
        ctx.rect(rect.left, top, rect.width, bottom - top);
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

    const start = () => {
      if (rafId === 0 && footerVisible && tabActive && mq.matches) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const stop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (line) line.style.opacity = '0';
      if (glow) glow.style.opacity = '0';
      ctx?.clearRect(0, 0, w, h);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        footerVisible = entry.isIntersecting;
        if (footerVisible) {
          window.requestAnimationFrame(() => {
            setVisibleState();
            playPixels();
          });
          resize();
          start();
        } else {
          stop();
          if (entry.boundingClientRect.top > window.innerHeight * 0.95) {
            setHiddenState();
            resetPixels();
          }
        }
      },
      { threshold: 0.08 },
    );

    const onVisibility = () => {
      tabActive = !document.hidden;
      if (tabActive) start();
      else stop();
    };

    resize();
    io.observe(footer);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      io.disconnect();
      pixelTween?.kill();
      window.clearTimeout(pixelSafetyTimer);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      linkCleanups.forEach((fn) => fn());
      columnBlocks.forEach((el) => {
        el.style.transition = '';
        el.style.opacity = '';
        el.style.transform = '';
        el.style.filter = '';
      });
    };
  }, [pathname, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden h-full w-full min-[900px]:block"
      />
      {/* Footer-scoped Pixel Dissolve Grid */}
      <div
        ref={pixelGridRef}
        aria-hidden="true"
        style={{ display: 'none' }}
        className="pointer-events-none fixed left-0 top-0 z-30 grid-cols-10 grid-rows-4 will-change-transform"
      >
        {Array.from({ length: PIXEL_COUNT }, (_, i) => (
          <div
            key={i}
            data-footer-pixel=""
            className={
              i % 7 === 0
                ? 'bg-[#EFB748]/25 will-change-[transform,opacity]'
                : i % 2 === 0
                  ? 'bg-[#0E2A20] will-change-[transform,opacity]'
                  : 'bg-[#224F3B] will-change-[transform,opacity]'
            }
          />
        ))}
      </div>
      <div
        ref={lineRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 hidden h-[2px] origin-center opacity-0 will-change-[transform,opacity] min-[900px]:block"
        style={{
          backgroundImage:
            'linear-gradient(90deg, transparent, rgba(239, 183, 72, 0.9), transparent)',
        }}
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-0 z-30 hidden h-44 w-[620px] rounded-full opacity-0 blur-3xl will-change-[transform,opacity] min-[900px]:block"
        style={{
          transform: 'translate3d(-50%, 0, 0)',
          backgroundImage:
            'radial-gradient(circle, rgba(239, 183, 72, 0.24), rgba(34, 79, 59, 0.16) 55%, transparent 76%)',
        }}
      />
    </>
  );
}