'use client';

import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> & {
    tone?: 'dark' | 'cream';
  }
>(({ className, tone = 'dark', ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      'border-b',
      tone === 'cream' ? 'border-[#0E2A20]/15' : 'border-[#F9F4EE]/15',
      className,
    )}
    {...props}
  />
));
AccordionItem.displayName = 'AccordionItem';

const AccordionTrigger = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> & {
    tone?: 'dark' | 'cream';
  }
>(({ className, children, tone = 'dark', ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        'flex flex-1 items-center justify-between gap-6 py-5 text-left text-[17px] font-medium leading-snug transition-colors [&[data-state=open]>svg]:rotate-180',
        tone === 'cream'
          ? 'text-[#0E2A20] hover:text-[#224F3B]'
          : 'text-[#F9F4EE] hover:text-[#EFB748]',
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown
        className={cn(
          'h-5 w-5 shrink-0 transition-transform duration-200',
          tone === 'cream' ? 'text-[#224F3B]' : 'text-[#EFB748]',
        )}
        aria-hidden="true"
      />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content> & {
    tone?: 'dark' | 'cream';
  }
>(({ className, children, tone = 'dark', ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn(
      'overflow-hidden text-[15px] leading-relaxed data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
      tone === 'cream' ? 'text-[#224F3B]' : 'text-[#F9F4EE]/78',
    )}
    {...props}
  >
    <div className={cn('pb-6 pr-8', className)}>{children}</div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
