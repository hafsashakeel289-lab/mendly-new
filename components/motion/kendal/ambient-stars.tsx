'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

interface Star {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  color: string;
}

const STAR_COLORS = ['#EFB748', '#DCE5DA', '#F9F4EE', '#4B7D65'];

export function AmbientStars({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;

    const mq = window.matchMedia('(min-width: 900px)');
    if (!mq.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];

    const seedStars = () => {
      const count = Math.min(76, Math.max(32, Math.round((width * height) / 14000)));
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.14 - Math.random() * 0.28,
        baseAlpha: 0.26 + Math.random() * 0.36,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.025,
        color: STAR_COLORS[i % STAR_COLORS.length],
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    };

    const render = () => {
      if (!isVisible || !isTabActive || !mq.matches) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.speed;
        if (s.y < -6) {
          s.y = height + 6;
          s.x = Math.random() * width;
        }
        if (s.x < -6) s.x = width + 6;
        if (s.x > width + 6) s.x = -6;

        const twinkle = 0.65 + 0.35 * Math.sin(s.phase);
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    const start = () => {
      if (rafId === 0 && isVisible && isTabActive && mq.matches) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const stop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive) start();
      else stop();
    };

    const onMqChange = () => {
      if (mq.matches) {
        resize();
        start();
      } else {
        stop();
        ctx.clearRect(0, 0, width, height);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) start();
        else stop();
      },
      { threshold: 0 },
    );

    resize();
    io.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    mq.addEventListener('change', onMqChange);
    start();

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      mq.removeEventListener('change', onMqChange);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 hidden h-full w-full min-[900px]:block ${className}`}
    />
  );
}