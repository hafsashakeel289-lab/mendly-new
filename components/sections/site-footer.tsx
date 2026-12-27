import Link from 'next/link';
import { MendlyLogo } from '@/components/ui/logo';
import type { SiteContent } from '@/types/content';

interface SiteFooterProps {
  site: SiteContent;
}

export function SiteFooter({ site }: SiteFooterProps) {
  return (
    <footer className="border-t border-[#F9F4EE]/12 bg-[#0E2A20] py-16 text-[#F9F4EE] sm:py-20">
      <div className="mx-auto max-w-[1280px] px-[var(--spacing-container-x)]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Brand lockup + exact tagline */}
          <div className="max-w-md">
            <Link
              href="/"
              aria-label={site.brand.name}
              className="inline-flex items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
            >
              <MendlyLogo variant="light" height={28} />
            </Link>
            <p className="mt-4 text-[15px] leading-relaxed text-[#F9F4EE]/86">
              {site.footer.tagline}
            </p>
            <p className="mt-3 text-xs text-[#DCE5DA]/68">
              {site.contactEmail}
            </p>
          </div>

          {/* All requested footer links */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm text-[#DCE5DA]/82 sm:grid-cols-4 lg:gap-x-8"
          >
            {site.footer.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="whitespace-nowrap py-1 transition-colors hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Copyright + required disclaimer */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#F9F4EE]/12 pt-6 text-xs leading-relaxed text-[#DCE5DA]/68 md:flex-row md:items-center md:justify-between">
          <p>
            {site.footer.copyrightPrefix} {site.footer.copyrightYear}{' '}
            {site.legalName}
          </p>
          <p className="max-w-2xl md:text-right">{site.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
