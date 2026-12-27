import Image from 'next/image';
import { Reveal } from '@/components/motion/reveal';
import { SplitHeading } from '@/components/motion/split-heading';
import { Button } from '@/components/ui/button';
import type { EnvironmentBandContent } from '@/types/content';

interface EnvironmentBandProps {
  content: EnvironmentBandContent;
}

export function EnvironmentBand({ content }: EnvironmentBandProps) {
  return (
    <section className="section-forest relative isolate overflow-hidden">
      <div className="relative min-h-[460px] w-full sm:min-h-[520px] lg:min-h-[580px]">
        <Image
          src={content.image.src}
          alt={content.image.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Measured scrim ensuring crisp WCAG contrast over photography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E2A20]/90 via-[#0E2A20]/68 to-[#0E2A20]/30"
        />

        <div className="relative z-10 mx-auto flex min-h-[460px] max-w-[1280px] items-center px-5 py-20 sm:min-h-[520px] sm:px-8 lg:min-h-[580px] lg:px-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#EFB748]">
              {content.eyebrow}
            </p>
            <SplitHeading
              as="h2"
              text={content.heading}
              className="mt-4 font-[family-name:var(--font-poppins)] text-[clamp(1.85rem,3.4vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#F9F4EE]"
            />
            <Reveal y={14} delay={0.12}>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#F9F4EE]/86">
                {content.body}
              </p>
              <div className="mt-8">
                <Button asChild size="lg">
                  <a href={content.ctaHref}>{content.ctaLabel}</a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
