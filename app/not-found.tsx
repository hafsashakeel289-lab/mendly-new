import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { GlowBackground } from '@/components/ui/glow-background';
import { Heading } from '@/components/ui/heading';
import { MendlyLogo } from '@/components/ui/logo';
import { Section } from '@/components/ui/section';
import { siteContent } from '@/content/site';

export default function NotFound() {
  return (
    <Section surface="dark" spacing="none" className="min-h-screen">
      <GlowBackground
        tone="dark"
        position="center"
        className="flex min-h-screen items-center justify-center py-20"
      >
        <Container width="narrow" className="text-center">
          <Link
            href="/"
            aria-label={siteContent.brand.name}
            className="inline-flex items-center justify-center"
          >
            <MendlyLogo variant="light" animatedDot height={32} />
          </Link>

          <Eyebrow tone="dark" className="mt-10 tabular-nums">
            {siteContent.notFound.eyebrow}
          </Eyebrow>
          <Heading as="h1" size="h1" tone="dark" className="mt-3">
            {siteContent.notFound.heading}
          </Heading>
          <p className="mx-auto mt-4 max-w-md text-[length:var(--text-body)] leading-relaxed text-[#DCE5DA]/80">
            {siteContent.notFound.body}
          </p>

          <div className="mt-8">
            <Button asChild variant="primary" size="lg" className="rounded-full">
              <Link href="/">{siteContent.notFound.homeCta}</Link>
            </Button>
          </div>
        </Container>
      </GlowBackground>
    </Section>
  );
}
