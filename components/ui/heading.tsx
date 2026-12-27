import * as React from 'react';
import { cn } from '@/lib/utils';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  size?: 'display' | 'h1' | 'h2' | 'h3' | 'h4';
  tone?: 'dark' | 'cream';
}

export function Heading({
  as: Tag = 'h2',
  size,
  tone = 'cream',
  className,
  children,
  ...props
}: HeadingProps) {
  const resolvedSize = size ?? Tag;

  return (
    <Tag
      className={cn(
        'font-[family-name:var(--font-poppins)] font-semibold [text-wrap:balance]',
        resolvedSize === 'display' &&
          'text-[length:var(--text-display)] leading-[1.06] tracking-[-0.025em]',
        resolvedSize === 'h1' &&
          'text-[length:var(--text-h1)] leading-[1.1] tracking-[-0.022em]',
        resolvedSize === 'h2' &&
          'text-[length:var(--text-h2)] leading-[1.15] tracking-[-0.02em]',
        resolvedSize === 'h3' &&
          'text-[length:var(--text-h3)] leading-[1.24] tracking-[-0.015em]',
        resolvedSize === 'h4' &&
          'text-[length:var(--text-h4)] leading-[1.3]',
        tone === 'dark' ? 'text-[#F9F4EE]' : 'text-[#0E2A20]',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
