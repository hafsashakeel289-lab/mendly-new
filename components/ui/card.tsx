import * as React from 'react';
import { cn } from '@/lib/utils';

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    tone?: 'cream' | 'dark' | 'sage';
    radius?: 'card' | 'panel';
  }
>(({ className, tone = 'cream', radius = 'card', ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'border transition-colors',
      radius === 'panel' ? 'rounded-[24px]' : 'rounded-[16px]',
      tone === 'dark'
        ? 'border-[#F9F4EE]/15 bg-[#123326] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]'
        : tone === 'sage'
          ? 'border-[#0E2A20]/12 bg-[#DCE5DA] text-[#0E2A20] shadow-[var(--shadow-soft-sm)]'
          : 'border-[#0E2A20]/12 bg-[#FFFFFF] text-[#0E2A20] shadow-[var(--shadow-soft-md)]',
      className,
    )}
    {...props}
  />
));
Card.displayName = 'Card';

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      'font-[family-name:var(--font-poppins)] text-lg font-semibold leading-snug tracking-tight',
      className,
    )}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm leading-relaxed opacity-80', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-0', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
