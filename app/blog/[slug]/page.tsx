import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { ReadingProgress } from '@/components/blog/reading-progress';
import { AmbientStars } from '@/components/motion/kendal/ambient-stars';
import { CtaGlowSwell } from '@/components/motion/kendal/cta-glow-swell';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { ScrubHeading } from '@/components/motion/kendal/scrub-heading';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { siteContent } from '@/content/site';
import { getPublishedPostBySlug } from '@/lib/blog/queries';
import { buildBreadcrumbJsonLd, buildPageMetadata, getSiteUrl } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return buildPageMetadata({
      title: 'Article Not Found | Mendly',
      description: 'The requested article could not be found.',
      path: `/blog/${slug}`,
      noindex: true,
    });
  }

  return buildPageMetadata({
    title: `${post.title} | Mendly Blog`,
    description: post.summary,
    path: `/blog/${post.slug}`,
  });
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((p: string) => p.trim())
    .filter(Boolean);

  const baseUrl = getSiteUrl();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.summary,
    author: { '@type': 'Person', name: post.author },
    datePublished: post.created_at,
    dateModified: post.updated_at || post.created_at,
    ...(baseUrl ? { mainEntityOfPage: `${baseUrl}/blog/${post.slug}` } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <ReadingProgress />
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />

      <PageFade>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-16 pt-28 text-[#F9F4EE] sm:pb-20 sm:pt-32">
            <AmbientStars />
            <HeroOrb />
            <Container width="narrow" className="relative z-10">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm text-[#DCE5DA]/80 transition-colors hover:text-[#EFB748]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All articles</span>
              </Link>
              <Eyebrow tone="dark" className="mt-8">{post.category}</Eyebrow>
              <Heading as="h1" size="h1" tone="dark" className="mt-3">{post.title}</Heading>
              <p className="mt-6 text-sm text-[#DCE5DA]/82">
                {post.author} · {formatDate(post.created_at)} · {post.read_time}
              </p>
            </Container>
          </section>

          <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
            <Container width="narrow">
              <article className="prose prose-lg max-w-none space-y-6 text-[length:var(--text-body-lg)] leading-[1.78] text-[#224F3B]">
                {paragraphs.map((paragraph: string, i: number) => (
                  <p key={i} className="whitespace-pre-line">{paragraph}</p>
                ))}
              </article>

              <div className="relative isolate mt-14 overflow-hidden rounded-[24px] border border-[#0E2A20]/14 bg-[#0E2A20] p-8 text-center text-[#F9F4EE] shadow-[var(--shadow-soft-dark)] sm:p-10">
                <AmbientStars />
                <CtaGlowSwell />
                <ScrubHeading className="relative z-10">
                  <Heading as="h2" size="h3" tone="dark">
                    Your next follow-up is one message away.
                  </Heading>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#DCE5DA]/85">
                    Try Mendly free for 7 days. Guided setup with a real person.
                  </p>
                  <div className="mt-7">
                    <Button asChild variant="primary" size="lg" className="rounded-full">
                      <Link href="/start">Start 7-day free trial</Link>
                    </Button>
                  </div>
                </ScrubHeading>
              </div>
            </Container>
          </section>
        </main>
      </PageFade>

      <SiteFooter site={siteContent} />
    </>
  );
}