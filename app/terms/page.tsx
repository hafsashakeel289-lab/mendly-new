import type { Metadata } from 'next';
import { LegalTemplate } from '@/components/sections/legal-template';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { termsPageContent } from '@/content/pages';
import { siteContent } from '@/content/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: termsPageContent.seo.title,
  description: termsPageContent.seo.description,
  path: '/terms',
  noindex: true,
});

export default function TermsPage() {
  return (
    <>
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <LegalTemplate content={termsPageContent} />
      </main>
      <SiteFooter site={siteContent} />
    </>
  );
}
