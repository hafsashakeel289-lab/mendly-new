import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AdminDashboard } from '@/components/blog/admin-dashboard';
import { SiteHeader } from '@/components/sections/site-header';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { siteContent } from '@/content/site';
import { getAllPostsForAdmin } from '@/lib/blog/queries';
import { isAdminAuthenticated } from '@/lib/security/admin-auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog Admin | Mendly',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  const posts = await getAllPostsForAdmin();

  return (
    <>
      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <section className="bg-[#0E2A20] pb-14 pt-28 text-[#F9F4EE] sm:pb-16 sm:pt-32">
          <Container>
            <Eyebrow tone="dark">Admin</Eyebrow>
            <Heading as="h1" size="h1" tone="dark" className="mt-2">
              Blog Manager
            </Heading>
          </Container>
        </section>
        <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
          <Container>
            <AdminDashboard initialPosts={posts} />
          </Container>
        </section>
      </main>
    </>
  );
}