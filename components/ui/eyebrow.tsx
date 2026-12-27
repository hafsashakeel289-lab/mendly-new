import * as React from 'react';
import { cn } from '@/lib/utils';

export interface EyebrowProps extends React.HTMLAttributes<HTMLParagraphElement> {
  tone?: 'dark' | 'cream';
}

export function Eyebrow({
  tone = 'cream',
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <p
      className={cn(
        'text-[length:var(--text-eyebrow)] font-medium tracking-[0.02em]',
        tone === 'dark' ? 'text-[#EFB748]' : 'text-[#224F3B]',
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}
