import type { Metadata } from 'next';
import { LegalTemplate } from '@/components/sections/legal-template';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { smsTermsPageContent } from '@/content/pages';
import { siteContent } from '@/content/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: smsTermsPageContent.seo.title,
  description: smsTermsPageContent.seo.description,
  path: '/sms-terms',
  noindex: true,
});

export default function SmsTermsPage() {
  return (
    <>
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <LegalTemplate content={smsTermsPageContent} />
      </main>
      <SiteFooter site={siteContent} />
    </>
  );
}
