import Link from 'next/link';
import { Reveal } from '@/components/motion/reveal';
import { Button } from '@/components/ui/button';
import type { FinalCtaContent } from '@/types/content';

interface FinalCtaSectionProps {
  content: FinalCtaContent;
}

export function FinalCtaSection({ content }: FinalCtaSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="final-cta-heading"
      className="relative flex min-h-[60svh] scroll-mt-[72px] flex-col items-center justify-center bg-[#14362A] px-5 py-20 text-center text-[#F9F4EE] sm:scroll-mt-[76px] sm:px-8 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1000px]">
        <Reveal y={16}>
          <h2
            id="final-cta-heading"
            className="font-[family-name:var(--font-poppins)] text-[clamp(28px,3.5vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F9F4EE] lg:whitespace-nowrap"
          >
            {content.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-[16px] leading-[1.6] text-[#DCE5DA]/86 sm:mt-5 sm:text-[17px]">
            {content.note}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:mt-9 sm:flex-row sm:gap-7">
            <Button
              asChild
              variant="primary"
              size="lg"
              className="w-full rounded-full px-8 sm:w-auto"
            >
              <Link href={content.ctaHref}>{content.ctaLabel}</Link>
            </Button>
            {content.secondaryLabel && content.secondaryHref ? (
              <Link
                href={content.secondaryHref}
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[#F9F4EE] underline-offset-4 transition-colors hover:text-[#EFB748] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
              >
                {content.secondaryLabel}
              </Link>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
