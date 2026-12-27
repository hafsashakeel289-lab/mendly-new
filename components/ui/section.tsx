import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  surface?: 'dark' | 'cream';
  spacing?: 'sm' | 'md' | 'lg' | 'none';
}

export function Section({
  surface = 'cream',
  spacing = 'md',
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        'relative overflow-x-clip',
        surface === 'dark'
          ? 'bg-[#0E2A20] text-[#F9F4EE]'
          : 'bg-[#F9F4EE] text-[#0E2A20]',
        spacing === 'sm' && 'py-[var(--spacing-section-sm)]',
        spacing === 'md' && 'py-[var(--spacing-section-md)]',
        spacing === 'lg' && 'py-[var(--spacing-section-lg)]',
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
