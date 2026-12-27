import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: 'default' | 'narrow' | 'wide';
}

export function Container({
  width = 'default',
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-[var(--spacing-container-x)]',
        width === 'narrow' && 'max-w-[820px]',
        width === 'default' && 'max-w-[1280px]',
        width === 'wide' && 'max-w-[1440px]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
