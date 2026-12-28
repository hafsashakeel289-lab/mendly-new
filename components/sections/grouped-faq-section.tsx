import { ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { FaqGroupName, GroupedFaqItem } from '@/lib/faq-items';

interface GroupedFaqSectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  items: GroupedFaqItem[];
}

const GROUP_ORDER: FaqGroupName[] = [
  'Product',
  'Computer access',
  'Pricing',
  'Data',
  'Compliance',
];

/**
 * Grouped native <details>/<summary> accordion keeps every question and answer
 * directly in server-rendered HTML for SEO and zero-JS keyboard accessibility.
 */
export function GroupedFaqSection({
  eyebrow,
  heading,
  subheading,
  items,
}: GroupedFaqSectionProps) {
  const groups = GROUP_ORDER.map((group) => ({
    name: group,
    items: items.filter((item) => item.group === group),
  })).filter((g) => g.items.length > 0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 relative overflow-x-clip bg-[#DCE5DA] py-[var(--spacing-section-lg)] text-[#0E2A20]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow tone="cream">{eyebrow}</Eyebrow>
            <Heading as="h2" id="faq-heading" tone="cream" className="mt-3">
              {heading}
            </Heading>
            <p className="mt-4 text-[15px] leading-[1.68] text-[#224F3B]">
              {subheading}
            </p>
          </div>

          <div className="space-y-10 lg:col-span-8">
            {groups.map((group) => (
              <div key={group.name}>
                <h3 className="mb-3 font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.12em] text-[#224F3B]">
                  {group.name}
                </h3>
                <div className="border-t border-[#0E2A20]/16">
                  {group.items.map((item) => (
                    <details
                      key={item.id}
                      className="group border-b border-[#0E2A20]/16"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-[family-name:var(--font-poppins)] text-[17px] font-medium leading-snug text-[#0E2A20] transition-colors hover:text-[#224F3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] [&::-webkit-details-marker]:hidden">
                        <span>{item.question}</span>
                        <ChevronDown
                          className="h-5 w-5 shrink-0 text-[#224F3B] transition-transform duration-200 group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <p className="pb-5 pr-8 text-[15px] leading-relaxed text-[#224F3B]">
                        {item.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
