import * as React from 'react';
import { cn } from '@/lib/utils';

export interface MendlyLogoProps {
  variant?: 'light' | 'dark';
  animatedDot?: boolean;
  className?: string;
  height?: number;
}

/**
 * Inline mendly. wordmark with the gold dot rendered as a separate element
 * ([data-logo-dot]) touching the word on the baseline so font-metric drift
 * never creates a gap and motion can animate it independently.
 */
export function MendlyLogo({
  variant = 'light',
  animatedDot = false,
  className,
  height = 30,
}: MendlyLogoProps) {
  const textColor = variant === 'light' ? '#F9F4EE' : '#1C4932';
  const fontSize = Math.round(height * 0.82);

  return (
    <span
      role="img"
      aria-label="mendly."
      className={cn(
        'inline-flex shrink-0 select-none items-center font-[family-name:var(--font-poppins)] font-bold leading-none tracking-[-0.04em]',
        className,
      )}
      style={{ color: textColor, fontSize: `${fontSize}px`, height: `${height}px` }}
    >
      <span className="inline-flex items-baseline leading-none">
        mendly
        <span
          data-logo-dot=""
          aria-hidden="true"
          className={cn(
            'ml-[0.03em] inline-block h-[0.23em] w-[0.23em] shrink-0 rounded-full bg-[#EFB748]',
            animatedDot && 'mendly-dot-animated',
          )}
        />
      </span>
    </span>
  );
}
