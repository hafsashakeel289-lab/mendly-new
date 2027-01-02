'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { gsap, registerGsapPlugins } from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

const ROWS = 6;
const COLS = 10;
const TOTAL_TILES = ROWS * COLS;

export default function RootTemplate({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const [showPixels, setShowPixels] = useState(true);

  useEffect(() => {
    if (prefersReduced || window.innerWidth < 900) {
      const id = window.requestAnimationFrame(() => setShowPixels(false));
      return () => window.cancelAnimationFrame(id);
    }

    const grid = gridRef.current;
    if (!grid) return;

    registerGsapPlugins();
    const tiles = Array.from(grid.querySelectorAll<HTMLElement>('[data-pixel-tile]'));
    if (!tiles.length) return;

    const tween = gsap.to(tiles, {
      scale: 0,
      opacity: 0,
      duration: 0.34,
      ease: 'power2.inOut',
      stagger: {
        amount: 0.32,
        from: 'center',
        grid: [ROWS, COLS],
      },
      onComplete: () => setShowPixels(false),
    });

    const safetyTimer = window.setTimeout(() => {
      setShowPixels(false);
    }, 950);

    return () => {
      window.clearTimeout(safetyTimer);
      tween.kill();
    };
  }, [prefersReduced]);

  return (
    <>
      {showPixels && !prefersReduced ? (
        <div
          ref={gridRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[45] hidden grid-cols-10 grid-rows-6 min-[900px]:grid"
        >
          {Array.from({ length: TOTAL_TILES }, (_, i) => (
            <div
              key={i}
              data-pixel-tile=""
              className={
                i % 3 === 0
                  ? 'bg-[#0E2A20] will-change-[transform,opacity]'
                  : 'bg-[#224F3B] will-change-[transform,opacity]'
              }
            />
          ))}
        </div>
      ) : null}

      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          prefersReduced ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
      >
        {children}
      </motion.div>
    </>
  );
}