'use client';

import Link from 'next/link';
import { ArrowRight, FileText, FolderLock, Laptop, Smartphone } from 'lucide-react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import type { ComputerContent } from '@/types/content';

interface ComputerSectionProps {
  content: ComputerContent;
}

export function ComputerSection({ content }: ComputerSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="your-computer"
      className="relative overflow-x-clip bg-[#F9F4EE] py-[var(--spacing-section-lg)] text-[#0E2A20]"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial copy */}
          <div className="lg:col-span-5">
            <Eyebrow tone="cream">{content.eyebrow}</Eyebrow>
            <Heading as="h2" tone="cream" className="mt-3">
              {content.heading}
            </Heading>
            <Reveal y={14} delay={0.08}>
              <p className="mt-5 text-[length:var(--text-body-lg)] leading-[1.68] text-[#224F3B]">
                {content.body}
              </p>
              <div className="mt-7">
                <Link
                  href={content.linkHref}
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-[#0E2A20] underline underline-offset-4 transition-colors hover:text-[#224F3B]"
                >
                  <span>{content.linkLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Phone ↔ Laptop CSS 3D + SVG gold beam visual */}
          <div className="lg:col-span-7">
            <div
              role="img"
              aria-label={content.diagramLabel}
              className="relative overflow-hidden rounded-[24px] border border-[#0E2A20]/12 bg-[#0E2A20] p-6 text-[#F9F4EE] shadow-[var(--shadow-soft-lg)] sm:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(420px circle at 50% 45%, rgba(239, 183, 72, 0.16), transparent 72%)',
                }}
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-8 sm:grid-cols-[150px_1fr_210px] sm:gap-4">
                {/* Phone card */}
                <div className="mx-auto w-[148px] rounded-[24px] border border-[#F9F4EE]/22 bg-[#123326] p-3.5 shadow-[var(--shadow-soft-dark)] sm:mx-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#EFB748]">
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{content.phoneLabel}</span>
                  </div>
                  <div className="mt-3 rounded-[12px] bg-[#224F3B] p-2.5 text-[11px] leading-snug text-[#F9F4EE]">
                    {content.phoneRequest}
                  </div>
                </div>

                {/* Gold beam SVG bridge + flying file card */}
                <div className="relative flex flex-col items-center justify-center py-2">
                  <svg
                    viewBox="0 0 240 60"
                    fill="none"
                    className="h-12 w-full max-w-[240px]"
                    aria-hidden="true"
                  >
                    <path
                      d="M 8 34 Q 120 4 232 34"
                      stroke="#F9F4EE"
                      strokeOpacity="0.18"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 8 34 Q 120 4 232 34"
                      stroke="#EFB748"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      className={prefersReduced ? '' : 'computer-beam-animated'}
                    />
                    <circle cx="8" cy="34" r="3.5" fill="#EFB748" />
                    <circle cx="232" cy="34" r="3.5" fill="#EFB748" />
                  </svg>

                  {/* Returning file card */}
                  <div
                    className={`mt-1 inline-flex items-center gap-2 rounded-[12px] border border-[#EFB748]/45 bg-[#F9F4EE] px-3 py-2 text-[11px] font-medium text-[#0E2A20] shadow-[var(--shadow-soft-md)] ${
                      prefersReduced ? '' : 'sm:relative sm:left-[88px] computer-file-animated'
                    }`}
                  >
                    <FileText
                      className="h-3.5 w-3.5 shrink-0 text-[#224F3B]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{content.fileBadge}</span>
                  </div>
                </div>

                {/* Laptop card */}
                <div className="mx-auto w-full max-w-[216px] sm:mx-0">
                  <div className="rounded-t-[16px] border border-[#F9F4EE]/22 bg-[#123326] p-4 shadow-[var(--shadow-soft-dark)]">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#DCE5DA]">
                      <Laptop className="h-3.5 w-3.5 text-[#EFB748]" aria-hidden="true" />
                      <span>{content.laptopLabel}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-2 rounded-[12px] border border-[#F9F4EE]/12 bg-[#0E2A20] px-3 py-2.5 text-[11px] text-[#DCE5DA]/85">
                      <FolderLock
                        className="h-3.5 w-3.5 shrink-0 text-[#EFB748]"
                        aria-hidden="true"
                      />
                      <span>{content.laptopFolder}</span>
                    </div>
                  </div>
                  <div className="mx-auto h-2.5 w-[108%] -translate-x-[3.7%] rounded-b-[10px] border border-t-0 border-[#F9F4EE]/18 bg-[#224F3B]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
