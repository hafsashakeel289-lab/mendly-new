import Link from 'next/link';
import { Reveal } from '@/components/motion/reveal';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { GlowBackground } from '@/components/ui/glow-background';
import { Heading } from '@/components/ui/heading';
import type { FinalCtaContent } from '@/types/content';

interface FinalCtaSectionProps {
  content: FinalCtaContent;
}

export function FinalCtaSection({ content }: FinalCtaSectionProps) {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#0E2A20] text-[#F9F4EE]"
    >
      <GlowBackground
        tone="dark"
        position="center"
        className="py-[var(--spacing-section-lg)]"
      >
        <Container width="narrow" className="text-center">
          <Reveal y={16}>
            <Heading as="h2" size="h1" tone="dark">
              {content.heading}
            </Heading>
            <div className="mt-9">
              <Button
                asChild
                variant="primary"
                size="lg"
                className="rounded-full px-8"
              >
                <Link href={content.ctaHref}>{content.ctaLabel}</Link>
              </Button>
            </div>
            <p className="mt-5 text-sm text-[#DCE5DA]/78">{content.note}</p>
          </Reveal>
        </Container>
      </GlowBackground>
    </section>
  );
}
