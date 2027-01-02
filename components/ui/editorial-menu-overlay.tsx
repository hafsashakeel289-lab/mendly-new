'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { cn } from '@/lib/utils';

export interface EditorialMenuItem {
  label: string;
  href: string;
}

export interface EditorialMenuOverlayProps {
  items: EditorialMenuItem[];
  triggerLabel?: string;
  closeLabel?: string;
  className?: string;
}

export function EditorialMenuOverlay({
  items,
  triggerLabel = 'Menu',
  closeLabel = 'Close menu',
  className,
}: EditorialMenuOverlayProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className={cn(
            'inline-flex items-center gap-2 rounded-full border border-[#F9F4EE]/22 bg-[#0E2A20]/90 px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] text-[#F9F4EE] transition-colors hover:border-[#EFB748] hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]',
            className,
          )}
        >
          <Menu className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{triggerLabel}</span>
        </button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#0E2A20]/92 backdrop-blur-md" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-4 z-50 mx-auto my-auto flex max-h-[680px] max-w-[780px] flex-col items-center justify-between rounded-[28px] border border-[#F9F4EE]/15 bg-[#0B221A]/95 p-8 text-[#F9F4EE] shadow-[var(--shadow-soft-dark)] focus:outline-none sm:p-12"
        >
          <DialogPrimitive.Title className="sr-only">
            Site navigation
          </DialogPrimitive.Title>

          <DialogPrimitive.Close
            aria-label={closeLabel}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F9F4EE]/22 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-[#DCE5DA] transition-colors hover:border-[#EFB748] hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
          </DialogPrimitive.Close>

          <nav aria-label="Fullscreen" className="my-8 flex flex-col items-center gap-3">
            {items.map((item, idx) => {
              const isHighlighted =
                hoveredHref === item.href || (!hoveredHref && pathname === item.href);

              return (
                <motion.div
                  key={item.href}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.3, delay: idx * 0.04, ease: 'easeOut' }
                  }
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onMouseLeave={() => setHoveredHref(null)}
                    className={cn(
                      'inline-flex items-center gap-4 font-[family-name:var(--font-poppins)] text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium tracking-[-0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]',
                      isHighlighted ? 'text-[#F9F4EE]' : 'text-[#DCE5DA]/55 hover:text-[#F9F4EE]',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-1.5 w-1.5 rounded-full bg-[#EFB748] transition-opacity duration-200',
                        isHighlighted ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-1.5 w-1.5 rounded-full bg-[#EFB748] transition-opacity duration-200',
                        isHighlighted ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Bottom orbiting dot emblem */}
          <div aria-hidden="true" className="relative flex h-10 w-10 items-center justify-center">
            <motion.span
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={
                prefersReduced ? undefined : { duration: 8, repeat: Infinity, ease: 'linear' }
              }
              className="absolute inset-0 rounded-full border border-[#F9F4EE]/30"
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#EFB748]" />
            </motion.span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#F9F4EE]" />
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}