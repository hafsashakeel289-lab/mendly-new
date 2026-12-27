import * as React from 'react';
import { cn } from '@/lib/utils';

export interface MendlyLogoProps {
  variant?: 'light' | 'dark';
  animatedDot?: boolean;
  className?: string;
  height?: number;
}

/**
 * Inline mendly. wordmark styled after /public/assets/aistudio/logo_2a03159a.jpg
 * with the gold dot kept as a separate SVG circle element ([data-logo-dot])
 * so motion can animate it independently.
 */
export function MendlyLogo({
  variant = 'light',
  animatedDot = false,
  className,
  height = 30,
}: MendlyLogoProps) {
  const textColor = variant === 'light' ? '#F9F4EE' : '#1C4932';
  const width = Math.round((212 / 56) * height);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 212 56"
      width={width}
      height={height}
      role="img"
      aria-label="mendly."
      className={cn('block shrink-0', className)}
    >
      <g fill={textColor}>
        <text
          x="2"
          y="39"
          fontFamily="var(--font-poppins), Poppins, ui-sans-serif, system-ui, sans-serif"
          fontSize="42"
          fontWeight="700"
          letterSpacing="-1.6"
        >
          mendly
        </text>
      </g>
      <circle
        data-logo-dot=""
        cx="192"
        cy="34"
        r="6.2"
        fill="#EFB748"
        className={cn(animatedDot && 'mendly-dot-animated')}
      />
    </svg>
  );
}
