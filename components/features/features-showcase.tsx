'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { ScrubHeading } from '@/components/motion/kendal/scrub-heading';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import type { FeatureGroup, PlanTag } from '@/content/features';
import { featuresPageContent } from '@/content/features';

interface FeaturesShowcaseProps {
  groups: FeatureGroup[];
}

function planBadgeClass(plan: PlanTag): string {
  if (plan === 'Team') {
    return 'bg-[#0E2A20] text-[#EFB748]';
  }
  if (plan === 'Growth and Team') {
    return 'bg-[#224F3B] text-[#F9F4EE]';
  }
  return 'bg-[#DCE5DA] text-[#0E2A20]';
}

export function FeaturesShowcase({ groups }: FeaturesShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(groups[0]?.id ?? '');

  useEffect(() => {
    const sections = groups
      .map((g) => document.getElementById(g.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0.01 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [groups]);

  return (
    <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky side menu with smooth sliding pill */}
          <aside className="hidden lg:col-span-4 lg:block">
            <nav
              aria-label={featuresPageContent.menuLabel}
              className="sticky top-28 rounded-[24px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-4 shadow-[var(--shadow-soft-sm)]"
            >
              <ul className="space-y-1">
                {groups.map((group) => {
                  const isActive = activeId === group.id;
                  return (
                    <li key={group.id}>
                      <a
                        href={`#${group.id}`}
                        className={`relative flex items-center gap-3 rounded-[14px] px-4 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'text-[#F9F4EE]'
                            : 'text-[#224F3B] hover:bg-[#DCE5DA]/60 hover:text-[#0E2A20]'
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId={prefersReduced ? undefined : 'features-active-pill'}
                            transition={
                              prefersReduced
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 380, damping: 32 }
                            }
                            aria-hidden="true"
                            className="absolute inset-0 rounded-[14px] bg-[#0E2A20]"
                          />
                        ) : null}
                        <span
                          className={`relative z-10 text-xs font-semibold tabular-nums ${
                            isActive ? 'text-[#EFB748]' : 'text-[#224F3B]/70'
                          }`}
                        >
                          {group.index}
                        </span>
                        <span className="relative z-10">{group.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* 7 Feature groups */}
          <div className="space-y-14 lg:col-span-8">
            {groups.map((group) => (
              <motion.section
                key={group.id}
                id={group.id}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                }
                className="scroll-mt-28"
              >
                <GlowCard className="rounded-[24px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-7 shadow-[var(--shadow-soft-sm)] hover:border-[#EFB748]/60 sm:p-9">
                  <ScrubHeading>
                    <div className="flex items-baseline gap-3 border-b border-[#0E2A20]/10 pb-4">
                      <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold tabular-nums text-[#224F3B]">
                        {group.index}
                      </span>
                      <Heading as="h2" size="h3" tone="cream">
                        {group.title}
                      </Heading>
                    </div>
                  </ScrubHeading>

                  <ul className="mt-6 divide-y divide-[#0E2A20]/10">
                    {group.items.map((item, idx) => (
                      <motion.li
                        key={item.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : {
                                duration: 0.42,
                                delay: Math.min(idx * 0.08, 0.35),
                                ease: 'easeOut',
                              }
                        }
                        className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <div className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCE5DA] text-[#0E2A20]"
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={2.3} />
                          </span>
                          <span className="text-[length:var(--text-body)] leading-relaxed text-[#0E2A20]">
                            {item.text}
                          </span>
                        </div>
                        <motion.span
                          initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : {
                                  duration: 0.3,
                                  delay: Math.min(idx * 0.08 + 0.12, 0.48),
                                  ease: 'easeOut',
                                }
                          }
                          className={`inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 text-xs font-medium ${planBadgeClass(
                            item.plan,
                          )}`}
                        >
                          {item.plan}
                        </motion.span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Group 6: Sample chart draw-in */}
                  {group.id === 'briefings-and-reports' ? (
                    <div className="mt-8 rounded-[20px] border border-[#0E2A20]/12 bg-[#0E2A20] p-6 text-[#F9F4EE]">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#F9F4EE]">
                          {featuresPageContent.sampleCharts.heading}
                        </p>
                        <motion.span
                          animate={prefersReduced ? undefined : { opacity: [0.65, 1, 0.65] }}
                          transition={
                            prefersReduced
                              ? undefined
                              : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                          }
                          className="rounded-full border border-[#EFB748]/45 px-2.5 py-0.5 text-[11px] font-medium text-[#EFB748]"
                        >
                          {featuresPageContent.sampleCharts.label}
                        </motion.span>
                      </div>

                      <div
                        className="mt-6 grid h-36 grid-cols-5 items-end gap-3 border-b border-[#F9F4EE]/15 pb-3"
                        role="img"
                        aria-label={`${featuresPageContent.sampleCharts.heading} (${featuresPageContent.sampleCharts.label})`}
                      >
                        {featuresPageContent.sampleCharts.bars.map((bar, idx) => (
                          <div key={bar.day} className="flex h-full flex-col items-center justify-end gap-2">
                            <motion.div
                              initial={prefersReduced ? false : { scaleY: 0, opacity: 0.2 }}
                              whileInView={{ scaleY: 1, opacity: 1 }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={
                                prefersReduced
                                  ? { duration: 0 }
                                  : {
                                      duration: 0.65,
                                      delay: idx * 0.1,
                                      ease: [0.22, 1, 0.36, 1],
                                    }
                              }
                              style={{
                                height: `${Math.round(bar.ratio * 100)}%`,
                                transformOrigin: 'bottom',
                              }}
                              className="w-full max-w-[40px] rounded-t-[8px] bg-[#EFB748]"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 grid grid-cols-5 gap-3 text-center text-xs text-[#DCE5DA]/78">
                        {featuresPageContent.sampleCharts.bars.map((bar) => (
                          <span key={bar.day}>{bar.day}</span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {/* Group 7: Connected lines + pulsing gold dot */}
                  {group.id === 'connections' ? (
                    <div
                      role="img"
                      aria-label={featuresPageContent.connectionsDiagram.label}
                      className="mt-8 rounded-[20px] border border-[#0E2A20]/12 bg-[#0E2A20] p-6 text-[#F9F4EE]"
                    >
                      <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[1fr_auto]">
                        <div className="space-y-3">
                          {featuresPageContent.connectionsDiagram.systems.map((sys, idx) => (
                            <div key={sys.name} className="flex items-center gap-3">
                              <motion.div
                                initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={
                                  prefersReduced
                                    ? { duration: 0 }
                                    : { duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }
                                }
                                className="min-w-0 flex-1 rounded-[14px] border border-[#F9F4EE]/15 bg-[#123326] px-4 py-2.5"
                              >
                                <p className="truncate text-xs font-semibold text-[#F9F4EE]">
                                  {sys.name}
                                </p>
                                <p className="text-[11px] text-[#DCE5DA]/75">{sys.plan}</p>
                              </motion.div>
                              <motion.div
                                aria-hidden="true"
                                initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
                                whileInView={{ scaleX: 1, opacity: 1 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={
                                  prefersReduced
                                    ? { duration: 0 }
                                    : { duration: 0.55, delay: 0.15 + idx * 0.12, ease: 'easeOut' }
                                }
                                style={{ transformOrigin: 'left' }}
                                className="hidden h-[2px] w-14 shrink-0 bg-[#EFB748] sm:block"
                              />
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-col items-center justify-center rounded-[20px] border border-[#EFB748]/40 bg-[#123326] px-6 py-6">
                          <motion.span
                            aria-hidden="true"
                            animate={
                              prefersReduced
                                ? undefined
                                : { scale: [1, 1.25, 1], opacity: [0.8, 1, 0.8] }
                            }
                            transition={
                              prefersReduced
                                ? undefined
                                : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                            }
                            className="h-5 w-5 rounded-full bg-[#EFB748] shadow-[0_0_24px_rgba(239,183,72,0.85)]"
                          />
                          <span className="mt-2 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#F9F4EE]">
                            {featuresPageContent.connectionsDiagram.centerLabel}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </GlowCard>
              </motion.section>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}