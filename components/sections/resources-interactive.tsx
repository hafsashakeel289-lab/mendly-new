'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { SectionReveal } from '@/components/motion/kendal/section-reveal';
import { resourcesPageContent } from '@/content/kendal-pages';

export function ResourcesInteractive() {
  const [selected, setSelected] = useState<string>('All');

  const filtered =
    selected === 'All'
      ? resourcesPageContent.items
      : resourcesPageContent.items.filter((item) => item.category === selected);

  return (
    <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {resourcesPageContent.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                selected === cat
                  ? 'bg-[#0E2A20] text-[#F9F4EE]'
                  : 'border border-[#0E2A20]/15 bg-white text-[#224F3B] hover:border-[#0E2A20]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <SectionReveal key={item.id} delay={idx * 0.05}>
              <GlowCard className="h-full border border-[#0E2A20]/12 bg-white p-7 shadow-[var(--shadow-soft-sm)]">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#224F3B]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE5DA] px-2.5 py-1 text-[#0E2A20]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.category}
                  </span>
                  <span>{item.readTime}</span>
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#224F3B]">{item.description}</p>
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2A20] underline-offset-4 hover:underline"
                >
                  <span>Open resource</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </GlowCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
