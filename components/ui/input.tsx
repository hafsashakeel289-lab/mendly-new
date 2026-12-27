import * as React from 'react';
import { cn } from '@/lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-12 w-full rounded-md border border-[#0E2A20]/20 bg-[#F9F4EE] px-4 py-2.5 text-[15px] text-[#0E2A20] placeholder:text-[#224F3B]/55 transition-colors focus-visible:border-[#0E2A20] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#EFB748] disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = 'Input';

export { Input };
