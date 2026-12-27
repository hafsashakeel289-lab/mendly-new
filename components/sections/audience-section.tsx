import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { AudienceContent } from '@/types/content';

interface AudienceSectionProps {
  content: AudienceContent;
}

export function AudienceSection({ content }: AudienceSectionProps) {
  return (
    <section
      id="who-it-is-for"
      className="relative overflow-x-clip bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]"
    >
      <Container>
        <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {content.cards.map((card, idx) => (
            <Reveal key={card.id} y={18} delay={idx * 0.08} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-[24px] border border-[#F9F4EE]/15 bg-[#123326] p-8 shadow-[var(--shadow-soft-dark)] sm:p-10">
                <div>
                  <Heading as="h2" size="h2" tone="dark">
                    {card.title}
                  </Heading>
                  <p className="mt-4 max-w-[40ch] text-[length:var(--text-body-lg)] leading-[1.65] text-[#DCE5DA]/86">
                    {card.description}
                  </p>
                </div>
                <div className="mt-9">
                  <Link
                    href={card.ctaHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#EFB748] transition-colors hover:text-[#f4c668] hover:underline underline-offset-4"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-[15px] text-[#DCE5DA]/82">
          <span className="font-semibold text-[#F9F4EE]">
            {content.brokerageLine.prefix}
          </span>{' '}
          {content.brokerageLine.body}{' '}
          <Link
            href={content.brokerageLine.linkHref}
            className="font-medium text-[#EFB748] underline underline-offset-4 transition-colors hover:text-[#f4c668]"
          >
            {content.brokerageLine.linkLabel}
          </Link>
        </p>
      </Container>
    </section>
  );
}
