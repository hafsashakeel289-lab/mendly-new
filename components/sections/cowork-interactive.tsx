'use client';

import { useState } from 'react';
import { CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { SectionReveal } from '@/components/motion/kendal/section-reveal';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { coworkPageContent } from '@/content/kendal-pages';

export function CoworkInteractive() {
  const [activeTab, setActiveTab] = useState(coworkPageContent.tabs[0].id);
  const prefersReduced = useReducedMotion();
  const current =
    coworkPageContent.tabs.find((tab) => tab.id === activeTab) ?? coworkPageContent.tabs[0];

  return (
    <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionReveal>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {coworkPageContent.tabs.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#0E2A20] text-[#F9F4EE] shadow-md'
                      : 'border border-[#0E2A20]/15 bg-white text-[#224F3B] hover:border-[#0E2A20]/40'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-[24px] border border-[#0E2A20]/12 bg-white p-8 shadow-[var(--shadow-soft-sm)]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE5DA] px-3 py-1 text-xs font-semibold text-[#0E2A20]">
                <Sparkles className="h-3.5 w-3.5 text-[#224F3B]" aria-hidden="true" />
                {current.label}
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-2xl font-semibold tracking-tight text-[#0E2A20] sm:text-3xl">
                {current.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#224F3B]">{current.description}</p>
            </motion.div>
          </AnimatePresence>

          <div className="rounded-[24px] border border-[#0E2A20]/15 bg-[#0E2A20] p-6 text-[#F9F4EE] shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#F9F4EE]/12 pb-3 text-xs uppercase tracking-wider text-[#DCE5DA]/70">
              <span>Live Cowork Feed (Preview)</span>
              <span className="text-[#EFB748]">Approval Gate Active</span>
            </div>
            <div className="space-y-3">
              {current.items.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-[#F9F4EE]/12 bg-[#224F3B]/45 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#F9F4EE]">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#DCE5DA]/75">{item.meta}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#EFB748]/40 bg-[#EFB748]/15 px-3 py-1 text-xs font-medium text-[#EFB748] sm:self-center">
                    {item.status === 'Approved' || item.status === 'Synced' ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {coworkPageContent.pillars.map((pillar, idx) => (
            <SectionReveal key={pillar.title} delay={idx * 0.08}>
              <GlowCard className="h-full border border-[#0E2A20]/12 bg-white p-7 shadow-[var(--shadow-soft-sm)]">
                <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#224F3B]">{pillar.body}</p>
              </GlowCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}