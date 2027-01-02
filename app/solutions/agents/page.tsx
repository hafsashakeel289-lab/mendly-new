import type { Metadata } from 'next';
import { FinalCtaSection } from '@/components/sections/final-cta-section';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { SolutionRoleTemplate } from '@/components/sections/solution-role-template';
import { finalCtaUpdatedContent } from '@/content/home-sections';
import { solutionRoles } from '@/content/kendal-pages';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

const role = solutionRoles.agents;

export const metadata: Metadata = buildPageMetadata({
  title: `${role.label} | Mendly Solutions`,
  description: role.subheading,
  path: `/solutions/${role.slug}`,
});

export default function AgentsSolutionPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Solutions', path: '/solutions' },
    { name: role.label, path: `/solutions/${role.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }}
      />
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />
      <SolutionRoleTemplate role={role} />
      <FinalCtaSection content={finalCtaUpdatedContent} />
      <SiteFooter site={siteContent} seamlessTop />
    </>
  );
}