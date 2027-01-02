'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { PageFade } from '@/components/motion/kendal/page-fade';
import { SectionReveal } from '@/components/motion/kendal/section-reveal';
import { ShaderAurora } from '@/components/motion/kendal/shader-aurora';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { TrackedLink } from '@/components/ui/tracked-link';
import { solutionRoles, type SolutionRoleData } from '@/content/kendal-pages';

export function SolutionRoleTemplate({ role }: { role: SolutionRoleData }) {
  const [activeWorkflow, setActiveWorkflow] = useState(role.workflows[0].id);
  const prefersReduced = useReducedMotion();
  const current =
    role.workflows.find((w) => w.id === activeWorkflow) ?? role.workflows[0];
  const otherRoles = Object.values(solutionRoles).filter((r) => r.slug !== role.slug);

  return (
    <PageFade>
      <main id="main-content" tabIndex={-1} className="outline-none">
        <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32">
          <ShaderAurora />
          <HeroOrb />
          <Container className="relative z-10">
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow tone="dark">{role.eyebrow}</Eyebrow>
              <Heading as="h1" size="display" tone="dark" className="mt-4">
                {role.headline}
              </Heading>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#DCE5DA]/85 sm:text-lg">
                {role.subheading}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild variant="primary" size="lg" className="rounded-full">
                  <TrackedLink
                    href="/start"
                    event="cta_click"
                    eventProps={{ location: `solution_${role.slug}_start` }}
                  >
                    Start 7-day free trial
                  </TrackedLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full border-[#F9F4EE]/30 text-[#F9F4EE] hover:bg-[#F9F4EE]/10"
                >
                  <Link href="/features">See all features</Link>
                </Button>
              </div>
            </div>

            <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
              {role.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-[#F9F4EE]/15 bg-[#224F3B]/35 p-5 text-center backdrop-blur-sm"
                >
                  <p className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-[#EFB748]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs text-[#DCE5DA]/80">{m.label}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
          <Container>
            <div className="flex flex-wrap justify-center gap-2">
              {role.workflows.map((wf) => (
                <button
                  key={wf.id}
                  type="button"
                  onClick={() => setActiveWorkflow(wf.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                    wf.id === activeWorkflow
                      ? 'bg-[#0E2A20] text-[#F9F4EE]'
                      : 'border border-[#0E2A20]/15 bg-white text-[#224F3B] hover:border-[#0E2A20]/35'
                  }`}
                >
                  {wf.tab}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 rounded-[28px] border border-[#0E2A20]/12 bg-white p-7 shadow-[var(--shadow-soft-sm)] lg:grid-cols-2 lg:items-center lg:p-10"
              >
                <div>
                  <h2 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold text-[#0E2A20]">
                    {current.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#224F3B]">
                    {current.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {current.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5 text-sm font-medium text-[#0E2A20]">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#DCE5DA] text-[#0E2A20]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#0E2A20] p-6 text-[#F9F4EE]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#EFB748]">
                    {current.previewSender}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[#F9F4EE]">
                    {current.previewMessage}
                  </p>
                  <div className="mt-5 inline-flex rounded-full border border-[#EFB748]/40 bg-[#EFB748]/15 px-3 py-1 text-xs font-medium text-[#EFB748]">
                    {current.previewStatus}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
              {role.pillars.map((pillar, i) => (
                <SectionReveal key={pillar.title} delay={i * 0.08}>
                  <GlowCard className="h-full border border-[#0E2A20]/12 bg-white p-7 shadow-[var(--shadow-soft-sm)]">
                    <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#224F3B]">{pillar.body}</p>
                  </GlowCard>
                </SectionReveal>
              ))}
            </div>

            <div className="mx-auto mt-14 max-w-5xl border-t border-[#0E2A20]/12 pt-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#224F3B]">
                Explore other solutions
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {otherRoles.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/solutions/${other.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0E2A20]/15 bg-white px-4 py-2 text-sm font-medium text-[#0E2A20] transition-colors hover:border-[#0E2A20] hover:bg-[#DCE5DA]/50"
                  >
                    <span>{other.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>
    </PageFade>
  );
}