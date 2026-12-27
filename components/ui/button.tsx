import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-[16px] text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        // Foundation variants requested:
        primary: 'bg-[#EFB748] text-[#0E2A20] hover:bg-[#f4c668]',
        solid: 'bg-[#224F3B] text-[#F9F4EE] hover:bg-[#0E2A20]',
        outline:
          'border border-current/28 bg-transparent text-current hover:border-current/65 hover:bg-current/6',
        link: 'h-auto p-0 text-current underline-offset-4 hover:underline',

        // Compatibility aliases used across existing sections:
        default: 'bg-[#EFB748] text-[#0E2A20] hover:bg-[#f4c668]',
        dark: 'bg-[#0E2A20] text-[#F9F4EE] hover:bg-[#224F3B]',
        forest: 'bg-[#224F3B] text-[#F9F4EE] hover:bg-[#0E2A20]',
        outlineLight:
          'border border-[#F9F4EE]/30 text-[#F9F4EE] bg-transparent hover:border-[#F9F4EE]/70 hover:bg-[#F9F4EE]/8',
        outlineDark:
          'border border-[#0E2A20]/25 text-[#0E2A20] bg-transparent hover:border-[#0E2A20]/60 hover:bg-[#0E2A20]/5',
        ghostLight: 'text-[#F9F4EE]/85 hover:text-[#F9F4EE] hover:bg-[#F9F4EE]/8',
        ghostDark: 'text-[#0E2A20]/80 hover:text-[#0E2A20] hover:bg-[#0E2A20]/6',
      },
      size: {
        default: 'h-11 px-6 py-2.5',
        sm: 'h-9 px-4 py-2 text-xs',
        lg: 'h-12 px-7 py-3 text-[15px]',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size }),
          variant === 'link' && 'h-auto px-0 py-0',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
