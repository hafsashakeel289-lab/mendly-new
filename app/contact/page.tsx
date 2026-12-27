import type { Metadata } from 'next';
import { ContactForm } from '@/components/sections/contact-form';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { contactPageContent } from '@/content/pages';
import { siteContent } from '@/content/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import type { ContactTopic } from '@/lib/validation/contact';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: contactPageContent.seo.title,
  description: contactPageContent.seo.description,
  path: '/contact',
});

function resolveTopic(raw: string | string[] | undefined): ContactTopic {
  const val = (Array.isArray(raw) ? raw[0] : raw)?.trim().toLowerCase();
  if (
    val === 'team' ||
    val === 'brokerage' ||
    val === 'booking' ||
    val === 'security'
  ) {
    return val;
  }
  return 'general';
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialTopic = resolveTopic(params.topic);
  const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY?.trim() ?? '';
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
        }}
      />
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />

      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] outline-none sm:pb-24 sm:pt-32"
      >
        <Container>
          <div className="mx-auto max-w-xl">
            <div className="mb-10 text-center">
              <Eyebrow tone="dark">{contactPageContent.eyebrow}</Eyebrow>
              <Heading as="h1" size="h1" tone="dark" className="mt-3">
                {contactPageContent.heading}
              </Heading>
              <p className="mx-auto mt-4 max-w-[46ch] text-[length:var(--text-body-lg)] leading-relaxed text-[#F9F4EE]/82">
                {contactPageContent.subheading}
              </p>
            </div>

            <ContactForm
              initialTopic={initialTopic}
              turnstileSiteKey={turnstileSiteKey}
            />

            <p className="mt-8 text-center text-sm text-[#DCE5DA]/80">
              {contactPageContent.directNotePrefix}
              <span className="font-semibold text-[#EFB748]">
                {contactPageContent.directEmail}
              </span>
            </p>
          </div>
        </Container>
      </main>

      <SiteFooter site={siteContent} />
    </>
  );
}
