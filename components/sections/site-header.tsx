'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MendlyLogo } from '@/components/ui/logo';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import type { SiteContent } from '@/types/content';

interface SiteHeaderProps {
  brandName: string;
  nav: SiteContent['nav'];
}

export function SiteHeader({ brandName, nav }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const lastScrollYRef = useRef(0);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      if (menuOpen) {
        setHidden(false);
        return;
      }

      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      if (currentY < 64) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
        setOpenDropdown(null);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-6 ${
        hidden && !prefersReduced ? '-translate-y-[140%]' : 'translate-y-0'
      }`}
    >
      <div className="pointer-events-auto relative mx-auto flex h-14 max-w-[980px] items-center justify-between gap-4 rounded-full border border-[#F9F4EE]/20 bg-[#0E2A20]/95 px-5 shadow-[var(--shadow-soft-dark)] backdrop-blur-md sm:h-15 sm:px-6">
        <Link
          href="/"
          aria-label={brandName}
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
        >
          <MendlyLogo variant="light" height={24} />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm font-medium text-[#F9F4EE]/85 md:flex"
        >
          {nav.items.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full py-1 transition-colors duration-200 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="rounded-full bg-[#EFB748] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0E2A20]">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full py-1 transition-colors duration-200 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#EFB748]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {isOpen ? (
                    <motion.div
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-1/2 top-full mt-3 w-[440px] -translate-x-1/2 rounded-2xl border border-[#F9F4EE]/18 bg-[#0E2A20]/98 p-3 shadow-2xl backdrop-blur-xl"
                    >
                      <div className="grid grid-cols-2 gap-1.5">
                        {item.children!.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="group rounded-xl p-2.5 transition-colors hover:bg-[#224F3B]/65"
                          >
                            <p className="text-[13.5px] font-semibold text-[#F9F4EE] transition-colors group-hover:text-[#EFB748]">
                              {child.label}
                            </p>
                            {child.description ? (
                              <p className="mt-0.5 text-[11.5px] leading-snug text-[#DCE5DA]/72">
                                {child.description}
                              </p>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            asChild
            variant="primary"
            size="sm"
            className="hidden rounded-full px-5 sm:inline-flex"
          >
            <Link href={nav.primaryCtaHref}>{nav.primaryCta}</Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={nav.menuOpenLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F9F4EE]/22 text-[#F9F4EE] transition-colors hover:border-[#EFB748] hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] md:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              closeLabel={nav.menuCloseLabel}
              className="flex flex-col justify-between overflow-y-auto border-[#F9F4EE]/15 bg-[#0E2A20] text-[#F9F4EE] [&>button]:text-[#F9F4EE]/80 [&>button:hover]:bg-[#224F3B] [&>button:hover]:text-[#F9F4EE]"
            >
              <div>
                <SheetHeader className="border-b border-[#F9F4EE]/12 pb-5">
                  <SheetTitle className="text-left">
                    <MendlyLogo variant="light" height={28} />
                  </SheetTitle>
                </SheetHeader>

                <nav aria-label="Mobile" className="mt-4 flex flex-col">
                  {nav.items.map((item, idx) => {
                    const hasChildren = Boolean(item.children?.length);
                    const expanded = mobileExpanded === item.label;

                    if (!hasChildren) {
                      return (
                        <SheetClose asChild key={item.href}>
                          <Link
                            href={item.href}
                            style={prefersReduced ? undefined : { animationDelay: `${60 + idx * 50}ms` }}
                            className={`flex min-h-[52px] items-center justify-between border-b border-[#F9F4EE]/10 font-[family-name:var(--font-poppins)] text-xl font-medium text-[#F9F4EE] transition-colors hover:text-[#EFB748] ${
                              prefersReduced ? '' : 'sheet-link-stagger'
                            }`}
                          >
                            <span>{item.label}</span>
                            {item.badge ? (
                              <span className="rounded-full bg-[#EFB748] px-2 py-0.5 text-[11px] font-bold uppercase text-[#0E2A20]">
                                {item.badge}
                              </span>
                            ) : null}
                          </Link>
                        </SheetClose>
                      );
                    }

                    return (
                      <div key={item.label} className="border-b border-[#F9F4EE]/10">
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(expanded ? null : item.label)}
                          className="flex min-h-[52px] w-full items-center justify-between font-[family-name:var(--font-poppins)] text-xl font-medium text-[#F9F4EE] transition-colors hover:text-[#EFB748]"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              expanded ? 'rotate-180 text-[#EFB748]' : ''
                            }`}
                          />
                        </button>
                        {expanded ? (
                          <div className="mb-3 flex flex-col gap-1 pl-3">
                            {item.children!.map((child) => (
                              <SheetClose asChild key={child.href}>
                                <Link
                                  href={child.href}
                                  className="rounded-lg py-2 text-[15px] text-[#DCE5DA]/85 transition-colors hover:text-[#EFB748]"
                                >
                                  {child.label}
                                </Link>
                              </SheetClose>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6">
                <SheetClose asChild>
                  <Button asChild variant="primary" size="lg" className="w-full rounded-full">
                    <Link href={nav.primaryCtaHref}>{nav.primaryCta}</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}