import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium leading-tight transition-colors focus:outline-none focus:ring-2 focus:ring-[#EFB748] focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[#EFB748] text-[#0E2A20]',
        secondary: 'border-transparent bg-[#224F3B] text-[#F9F4EE]',
        outline: 'border-[#F9F4EE]/22 bg-[#F9F4EE]/[0.06] text-[#F9F4EE]',
        goldOutline: 'border-[#EFB748]/45 bg-[#EFB748]/12 text-[#EFB748]',
        cream: 'border-[#0E2A20]/14 bg-[#F9F4EE] text-[#0E2A20]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
