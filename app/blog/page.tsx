import type { Metadata } from 'next';
import { BlogIndex } from '@/components/blog/blog-index';
import { AmbientStars } from '@/components/motion/kendal/ambient-stars';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { Reveal } from '@/components/motion/reveal';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { siteContent } from '@/content/site';
import { getPublishedPosts } from '@/lib/blog/queries';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: 'Blog | Mendly AI Assistant for Real Estate Agents',
  description:
    'Guides and practical notes for US real estate agents on follow-ups, listing workflows, and staying organized from your phone.',
  path: '/blog',
});

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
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

      <PageFade>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-16 pt-28 text-[#F9F4EE] sm:pb-20 sm:pt-32">
            <AmbientStars />
            <HeroOrb />
            <Container className="relative z-10">
              <div className="mx-auto max-w-2xl text-center">
                <Eyebrow tone="dark">Blog</Eyebrow>
                <Heading as="h1" size="display" tone="dark" className="mt-4">
                  Notes for working agents.
                </Heading>
                <p className="mt-5 text-[length:var(--text-body-lg)] text-[#F9F4EE]/82">
                  Practical workflows for follow-ups, listings, and running your day from chat.
                </p>
              </div>
            </Container>
          </section>

          <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
            <Container>
              <Reveal y={14}>
                <BlogIndex posts={posts} />
              </Reveal>
            </Container>
          </section>
        </main>
      </PageFade>

      <SiteFooter site={siteContent} />
    </>
  );
}