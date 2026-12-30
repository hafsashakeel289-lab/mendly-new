import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AdminLoginForm } from '@/components/blog/admin-login-form';
import { AmbientStars } from '@/components/motion/kendal/ambient-stars';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { MendlyLogo } from '@/components/ui/logo';
import { isAdminAuthenticated } from '@/lib/security/admin-auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Sign In | Mendly',
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect('/admin');
  }

  return (
    <PageFade>
      <main
        id="main-content"
        tabIndex={-1}
        className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-[#0E2A20] py-16 text-[#F9F4EE] outline-none"
      >
        <AmbientStars />
        <HeroOrb />
        <Container className="relative z-10">
          <div className="mx-auto max-w-md">
            <div className="mb-8 flex flex-col items-center text-center">
              <Link href="/" aria-label="Mendly home" className="mb-6">
                <MendlyLogo variant="light" height={28} />
              </Link>
              <Eyebrow tone="dark">Blog admin</Eyebrow>
              <Heading as="h1" size="h2" tone="dark" className="mt-2">
                Mendly Editorial
              </Heading>
            </div>
            <AdminLoginForm />
          </div>
        </Container>
      </main>
    </PageFade>
  );
}