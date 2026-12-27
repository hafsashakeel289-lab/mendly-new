import * as React from 'react';
import { cn } from '@/lib/utils';

export interface GlowBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'dark' | 'cream';
  position?: 'top-right' | 'center' | 'top-left';
}

export function GlowBackground({
  tone = 'dark',
  position = 'top-right',
  className,
  children,
  ...props
}: GlowBackgroundProps) {
  const glowOrigin =
    position === 'center'
      ? '50% 45%'
      : position === 'top-left'
        ? '18% 18%'
        : '82% 20%';

  const backgroundImage =
    tone === 'dark'
      ? `radial-gradient(620px circle at ${glowOrigin}, rgba(239, 183, 72, 0.14), rgba(34, 79, 59, 0.28) 42%, transparent 72%)`
      : `radial-gradient(620px circle at ${glowOrigin}, rgba(220, 229, 218, 0.72), rgba(239, 183, 72, 0.1) 46%, transparent 74%)`;

  return (
    <div className={cn('relative isolate overflow-hidden', className)} {...props}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ backgroundImage }}
      />
      {children}
    </div>
  );
}
