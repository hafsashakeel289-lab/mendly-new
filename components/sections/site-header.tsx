'use client';
import { EditorialMenuOverlay } from '@/components/ui/editorial-menu-overlay';
import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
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
  const lastScrollYRef = useRef(0);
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

      // Always visible near the top of the page
      if (currentY < 64) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-6 ${
        hidden && !prefersReduced ? '-translate-y-[140%]' : 'translate-y-0'
      }`}
    >
      <div className="pointer-events-auto mx-auto flex h-14 max-w-[920px] items-center justify-between gap-6 rounded-full border border-[#F9F4EE]/20 bg-[#0E2A20]/95 px-5 shadow-[var(--shadow-soft-dark)] backdrop-blur-md sm:h-15 sm:px-6">
        {/* Zone 1: mendly. logo with separate gold dot */}
        <Link
          href="/"
          aria-label={brandName}
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
        >
          <MendlyLogo variant="light" height={24} />
        </Link>

        {/* Zone 2: Desktop pill navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-[#F9F4EE]/85 md:flex"
        >
          {nav.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 rounded-full py-1 transition-colors duration-200 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + Mobile Sheet trigger */}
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
              className="flex flex-col justify-between border-[#F9F4EE]/15 bg-[#0E2A20] text-[#F9F4EE] [&>button]:text-[#F9F4EE]/80 [&>button:hover]:bg-[#224F3B] [&>button:hover]:text-[#F9F4EE]"
            >
              <div>
                <SheetHeader className="border-b border-[#F9F4EE]/12 pb-5">
                  <SheetTitle className="text-left">
                    <MendlyLogo variant="light" height={28} />
                  </SheetTitle>
                </SheetHeader>

                <nav aria-label="Mobile" className="mt-6 flex flex-col">
                  {nav.items.map((item, idx) => (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        style={
                          prefersReduced
                            ? undefined
                            : {
                                animationDelay: `${60 + idx * 55}ms`,
                              }
                        }
                        className={`flex min-h-[52px] items-center border-b border-[#F9F4EE]/10 font-[family-name:var(--font-poppins)] text-xl font-medium text-[#F9F4EE] transition-colors hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] ${
                          prefersReduced ? '' : 'sheet-link-stagger'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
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
