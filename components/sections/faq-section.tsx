import { ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { FaqContent } from '@/types/content';

interface FaqSectionProps {
  content: FaqContent;
}

/**
 * Native <details>/<summary> accordion keeps every answer present directly
 * in the server-rendered HTML for technical SEO and zero-JS accessibility.
 */
export function FaqSection({ content }: FaqSectionProps) {
  return (
    <section
      id="faq"
      className="scroll-mt-20 relative overflow-x-clip bg-[#DCE5DA] py-[var(--spacing-section-lg)] text-[#0E2A20]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow tone="cream">{content.eyebrow}</Eyebrow>
            <Heading as="h2" tone="cream" className="mt-3">
              {content.heading}
            </Heading>
            <p className="mt-4 text-[15px] leading-[1.68] text-[#224F3B]">
              {content.subheading}
            </p>
          </div>

          <div className="border-t border-[#0E2A20]/16 lg:col-span-8">
            {content.items.map((item) => (
              <details
                key={item.id}
                className="group border-b border-[#0E2A20]/16"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-[family-name:var(--font-poppins)] text-[17px] font-medium leading-snug text-[#0E2A20] transition-colors hover:text-[#224F3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#224F3B] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-6 pr-8 text-[15px] leading-relaxed text-[#224F3B]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
