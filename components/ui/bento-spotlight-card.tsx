'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { cn } from '@/lib/utils';

export interface BentoSpotlightCardProps {
  eyebrow?: string;
  title: string;
  description?: string;
  href: string;
  icon?: ReactNode;
  variant?: 'dark' | 'accent';
  className?: string;
}

export function BentoSpotlightCard({
  eyebrow,
  title,
  description,
  href,
  icon,
  variant = 'dark',
  className,
}: BentoSpotlightCardProps) {
  const glowRef = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !glowRef.current) return;
    if (window.innerWidth < 900) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.opacity = '1';
    glowRef.current.style.backgroundImage = `radial-gradient(240px circle at ${x}px ${y}px, rgba(239, 183, 72, 0.24), transparent 70%)`;
  };

  const onLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = '0';
  };

  const isAccent = variant === 'accent';

  return (
    <Link
      href={href}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn(
        'group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border p-7 transition-[transform,border-color,box-shadow] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]',
        !prefersReduced && 'min-[900px]:hover:-translate-y-1',
        isAccent
          ? 'border-[#EFB748] bg-[#EFB748] text-[#0E2A20] shadow-[var(--shadow-soft-md)]'
          : 'border-[#F9F4EE]/15 bg-[#123326] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)] hover:border-[#EFB748]/65',
        className,
      )}
    >
      {/* Dotted outer texture revealed on hover/focus (opacity only) */}
      {!isAccent ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{
            backgroundImage: 'radial-gradient(rgba(239, 183, 72, 0.25) 1px, transparent 1px)',
            backgroundSize: '10px 10px',
            maskImage: 'radial-gradient(circle at 85% 85%, black, transparent 68%)',
            WebkitMaskImage: 'radial-gradient(circle at 85% 85%, black, transparent 68%)',
          }}
        />
      ) : null}

      {/* Cursor spotlight */}
      <span
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200"
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        {eyebrow ? (
          <span
            className={cn(
              'text-[11px] font-semibold uppercase tracking-[0.12em]',
              isAccent ? 'text-[#0E2A20]/75' : 'text-[#EFB748]',
            )}
          >
            {eyebrow}
          </span>
        ) : (
          <span />
        )}
        {icon ? <div className="opacity-85">{icon}</div> : null}
      </div>

      <div className="relative z-10 mt-10 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-[family-name:var(--font-poppins)] text-[length:var(--text-h3)] font-semibold leading-tight">
            {title}
          </h3>
          {description ? (
            <p
              className={cn(
                'mt-2 text-xs leading-relaxed',
                isAccent ? 'text-[#0E2A20]/80' : 'text-[#DCE5DA]/80',
              )}
            >
              {description}
            </p>
          ) : null}
        </div>

        <span
          aria-hidden="true"
          className={cn(
            'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200',
            !prefersReduced && 'group-hover:translate-x-0.5',
            isAccent
              ? 'bg-[#0E2A20] text-[#EFB748]'
              : 'bg-[#F9F4EE]/12 text-[#F9F4EE] group-hover:bg-[#EFB748] group-hover:text-[#0E2A20]',
          )}
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}