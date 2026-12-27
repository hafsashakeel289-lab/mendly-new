'use client';

import { useRef, useState } from 'react';
import {
  FileSearch,
  ListChecks,
  MessageSquareText,
  PenLine,
} from 'lucide-react';
import { Flip, gsap, registerGsapPlugins } from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { SplitHeading } from '@/components/motion/split-heading';
import type { CapabilitiesContent } from '@/types/content';

interface CapabilitiesSectionProps {
  content: CapabilitiesContent;
}

const CAPABILITY_ICONS = [
  PenLine,
  MessageSquareText,
  FileSearch,
  ListChecks,
];

export function CapabilitiesSection({ content }: CapabilitiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const indicatorWrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const activeItem = content.items[activeIndex] ?? content.items[0];

  const handleSelect = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    registerGsapPlugins();

    if (prefersReduced || !indicatorWrapRef.current) {
      setActiveIndex(nextIndex);
      return;
    }

    const state = Flip.getState(
      indicatorWrapRef.current.querySelectorAll('[data-flip-id="cap-indicator"]'),
    );

    setActiveIndex(nextIndex);

    requestAnimationFrame(() => {
      if (!indicatorWrapRef.current) return;
      const nextIndicator = indicatorWrapRef.current.querySelectorAll(
        '[data-flip-id="cap-indicator"]',
      );
      if (nextIndicator.length > 0) {
        Flip.from(state, {
          targets: nextIndicator,
          duration: 0.36,
          ease: 'power2.out',
        });
      }
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
        );
      }
    });
  };

  return (
    <section
      id="capabilities"
      className="section-dark border-y border-[#F9F4EE]/10 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#EFB748]">
            {content.eyebrow}
          </p>
          <SplitHeading
            as="h2"
            text={content.heading}
            className="mt-3 font-[family-name:var(--font-poppins)] text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F9F4EE]"
          />
          <p className="mt-5 text-[16px] leading-[1.68] text-[#F9F4EE]/78">
            {content.subheading}
          </p>
        </div>

        {/* Interactive Flip tab bar */}
        <div
          ref={indicatorWrapRef}
          role="tablist"
          aria-label={content.tabListLabel}
          className="mt-12 grid grid-cols-1 gap-2 border-b border-[#F9F4EE]/15 pb-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {content.items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                id={`tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${item.id}`}
                onClick={() => handleSelect(idx)}
                className={`relative flex min-h-[52px] items-center gap-3 rounded-md px-4 py-3 text-left text-sm font-medium transition-colors ${
                  isSelected
                    ? 'text-[#0E2A20]'
                    : 'text-[#F9F4EE]/78 hover:bg-[#F9F4EE]/6 hover:text-[#F9F4EE]'
                }`}
              >
                {isSelected ? (
                  <span
                    data-flip-id="cap-indicator"
                    aria-hidden="true"
                    className="absolute inset-0 -z-0 rounded-md bg-[#EFB748]"
                  />
                ) : null}
                <Icon
                  className="relative z-10 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap truncate">
                  {item.index}. {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active capability detail + chat preview */}
        <div
          ref={panelRef}
          role="tabpanel"
          id={`panel-${activeItem.id}`}
          aria-labelledby={`tab-${activeItem.id}`}
          className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <p className="text-sm tabular-nums text-[#EFB748]">
              {activeItem.index} · {activeItem.label}
            </p>
            <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-[clamp(1.45rem,2.3vw,2rem)] font-semibold leading-[1.2] text-[#F9F4EE]">
              {activeItem.title}
            </h3>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#F9F4EE]/80">
              {activeItem.summary}
            </p>
            <p className="mt-8 border-t border-[#F9F4EE]/15 pt-5 text-sm leading-relaxed text-[#DCE5DA]/85">
              {activeItem.outcomeNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-[#F9F4EE]/15 bg-[#123326]">
              <div className="flex items-center justify-between border-b border-[#F9F4EE]/12 px-5 py-4 text-xs text-[#DCE5DA]/80">
                <span>{activeItem.channelLabel}</span>
                <span>{activeItem.exampleCaption}</span>
              </div>

              <div className="space-y-5 p-5 sm:p-7">
                {activeItem.messages.map((msg, i) => (
                  <div
                    key={`${activeItem.id}-msg-${i}`}
                    className={`flex flex-col ${
                      msg.sender === 'agent' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <span className="mb-1.5 text-[11px] text-[#DCE5DA]/65">
                      {msg.meta}
                    </span>
                    <div
                      className={`max-w-[90%] rounded-lg px-4 py-3 text-[15px] leading-relaxed sm:max-w-[82%] ${
                        msg.sender === 'agent'
                          ? 'bg-[#224F3B] text-[#F9F4EE]'
                          : 'border border-[#F9F4EE]/15 bg-[#0E2A20] text-[#F9F4EE]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {activeItem.draftBox ? (
                  <div className="mt-2 rounded-lg border border-[#DCE5DA]/25 bg-[#F9F4EE] p-5 text-[#0E2A20] sm:p-6">
                    <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                      {activeItem.draftBox.heading}
                    </p>
                    <div className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-[#224F3B]">
                      {activeItem.draftBox.lines.map((line, i) => (
                        <p key={`${activeItem.id}-line-${i}`}>{line}</p>
                      ))}
                    </div>
                    <p className="mt-4 border-t border-[#0E2A20]/12 pt-3 text-xs text-[#224F3B]/85">
                      {activeItem.draftBox.footer}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
