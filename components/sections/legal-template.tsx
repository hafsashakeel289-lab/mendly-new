import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { LegalPageContent } from '@/content/pages';

export function LegalTemplate({ content }: { content: LegalPageContent }) {
  return (
    <>
      <section className="relative bg-[#0E2A20] pb-16 pt-28 text-[#F9F4EE] sm:pb-20 sm:pt-32">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
            <Heading as="h1" size="h1" tone="dark" className="mt-3">
              {content.heading}
            </Heading>
            <p className="mt-4 text-sm text-[#DCE5DA]/80">{content.updatedLabel}</p>
            <p className="mt-4 rounded-[16px] border border-[#EFB748]/35 bg-[#123326] px-4 py-3 text-sm leading-relaxed text-[#F9F4EE]/90">
              {content.notice}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8">
            {content.sections.map((section) => (
              <article
                key={section.heading}
                className="rounded-[20px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-7 shadow-[var(--shadow-soft-sm)]"
              >
                <h2 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
                  {section.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#224F3B]">
                  {section.placeholder}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
