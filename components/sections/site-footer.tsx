import Link from 'next/link';
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react';
import { FooterAmbientContinuation } from '@/components/sections/cta-footer-backdrop';
import { MendlyLogo } from '@/components/ui/logo';
import type { SiteContent, SocialLinks } from '@/types/content';

interface SiteFooterProps {
  site: SiteContent;
  /** When true, removes the top divider and continues the Final CTA glow/waves faintly */
  seamlessTop?: boolean;
}

function isRealValue(value?: string): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !/^\[.*\]$/.test(trimmed);
}

function isSafeExternalUrl(value?: string): value is string {
  if (!isRealValue(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function normalizeTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

const SOCIAL_META: {
  key: keyof SocialLinks;
  label: string;
  Icon: typeof Linkedin;
}[] = [
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'x', label: 'X', Icon: Twitter },
  { key: 'youtube', label: 'YouTube', Icon: Youtube },
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
];

export function SiteFooter({ site, seamlessTop = false }: SiteFooterProps) {
  const email = isRealValue(site.contactEmail) ? site.contactEmail.trim() : '';
  const phone = isRealValue(site.contactPhone) ? site.contactPhone.trim() : '';
  const legalName = isRealValue(site.legalName) ? site.legalName.trim() : '';
  const businessAddress = isRealValue(site.businessAddress)
    ? site.businessAddress.trim()
    : '';

  const activeSocials = SOCIAL_META.map(({ key, label, Icon }) => {
    const href = site.socialLinks?.[key];
    return isSafeExternalUrl(href) ? { key, label, Icon, href } : null;
  }).filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <footer
      className={`relative z-[35] overflow-hidden bg-[#0E2A20] pb-24 pt-14 text-[#F9F4EE] sm:pb-24 sm:pt-16 lg:pb-12 ${
        seamlessTop ? '' : 'border-t border-[#F9F4EE]/12'
      }`}
    >
      {seamlessTop ? <FooterAmbientContinuation /> : null}
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr_1fr] lg:gap-12">
          {/* Column 1: Brand, tagline, real email/phone/social links only */}
          <div className="max-w-xs sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label={site.brand.name}
              className="inline-flex min-h-[44px] items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748] lg:min-h-0"
            >
              <MendlyLogo variant="light" height={28} />
            </Link>
            <p className="mt-4 text-[14.5px] leading-[1.6] text-[#DCE5DA]/82">
              {site.footer.tagline}
            </p>

            {email || phone ? (
              <div className="mt-5 flex flex-col items-start gap-1 text-[14px]">
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-[#DCE5DA]/86 transition-colors duration-300 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] lg:min-h-[32px]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#EFB748]" aria-hidden="true" />
                    <span className="gold-underline-text">{email}</span>
                  </a>
                ) : null}
                {phone ? (
                  <a
                    href={normalizeTelHref(phone)}
                    className="inline-flex min-h-[44px] items-center gap-2 text-[#DCE5DA]/86 transition-colors duration-300 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] lg:min-h-[32px]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#EFB748]" aria-hidden="true" />
                    <span className="gold-underline-text">{phone}</span>
                  </a>
                ) : null}
              </div>
            ) : null}

            {activeSocials.length > 0 ? (
              <div className="mt-5 flex items-center gap-2.5">
                {activeSocials.map(({ key, label, Icon, href }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F9F4EE]/18 text-[#DCE5DA]/85 transition-colors hover:border-[#EFB748]/70 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] lg:h-9 lg:w-9"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Columns 2–5: Product, Company, Legal */}
          {site.footer.columns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.14em] text-[#EFB748]">
                {column.heading}
              </h2>
              <ul className="mt-3 flex flex-col gap-0.5 text-[14.5px] text-[#DCE5DA]/82 lg:mt-4 lg:gap-1.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[44px] w-full items-center transition-colors duration-300 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] lg:min-h-[32px] lg:w-auto"
                    >
                      <span className="gold-underline-text">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom line + disclaimer */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#F9F4EE]/12 pt-6 text-[12.5px] leading-[1.6] text-[#DCE5DA]/68 lg:flex-row lg:items-center lg:justify-between">
          <p>
            {site.footer.copyrightPrefix} {site.footer.copyrightYear}
            {legalName ? ` ${legalName}.` : ''}
            {businessAddress ? ` ${businessAddress}` : ''}
          </p>
          <p className="max-w-2xl lg:text-right">{site.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
