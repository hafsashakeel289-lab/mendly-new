'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { SectionReveal } from '@/components/motion/kendal/section-reveal';
import { updatesPageContent } from '@/content/kendal-pages';

export function UpdatesInteractive() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const items =
    activeFilter === 'All'
      ? updatesPageContent.updates
      : updatesPageContent.updates.filter((u) => u.category === activeFilter);

  return (
    <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <div className="flex flex-wrap justify-center gap-2">
          {updatesPageContent.filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                activeFilter === filter
                  ? 'bg-[#0E2A20] text-[#F9F4EE]'
                  : 'border border-[#0E2A20]/15 bg-white text-[#224F3B] hover:border-[#0E2A20]/40'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-6">
          {items.map((upd, idx) => (
            <SectionReveal key={upd.id} delay={idx * 0.06}>
              <GlowCard className="border border-[#0E2A20]/12 bg-white p-7 shadow-[var(--shadow-soft-sm)] sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="rounded-full bg-[#0E2A20] px-3 py-1 text-[#EFB748]">
                    {upd.date}
                  </span>
                  <span className="rounded-full bg-[#DCE5DA] px-3 py-1 text-[#0E2A20]">
                    {upd.category}
                  </span>
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#0E2A20] sm:text-2xl">
                  {upd.title}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#224F3B]">{upd.description}</p>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {upd.bullets.map((b) => (
                    <li
                      key={b}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0E2A20]/12 bg-[#F9F4EE] px-3 py-1 text-xs font-medium text-[#0E2A20]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#224F3B]" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}