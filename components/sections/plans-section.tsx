'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { PricingComparison } from '@/components/sections/pricing-comparison';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { PlanId, PricingPageContent } from '@/content/pricing';

interface PlansSectionProps {
  content: PricingPageContent;
}

export function PlansSection({ content }: PlansSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('growth');
  const [compareOpen, setCompareOpen] = useState(false);

  const openDetailsFor = (planId: PlanId) => {
    setSelectedPlan(planId);
    setDetailsOpen(true);
  };

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !sectionRef.current) return;

      const cards = sectionRef.current.querySelectorAll<HTMLElement>(
        '[data-stair-plan]',
      );
      if (!cards.length) return;

      gsap.from(cards, {
        y: (idx: number) => 24 + idx * 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  return (
    <section
      ref={sectionRef}
      id="pricing"
      aria-labelledby="plans-heading"
      className="scroll-mt-20 relative overflow-x-clip bg-[#F9F4EE] py-[var(--spacing-section-lg)] text-[#0E2A20]"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="cream">{content.eyebrow}</Eyebrow>
          <Heading as="h2" id="plans-heading" tone="cream" className="mt-3">
            {content.heading}
          </Heading>
          <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.6] text-[#224F3B]">
            {content.subheading}
          </p>
        </div>

        {/* Three stair-shaped plan cards (visually stepped on desktop) */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-end lg:gap-7">
          {content.plans.map((plan, idx) => {
            const stairClass =
              idx === 0
                ? 'md:mt-12'
                : idx === 1
                  ? 'md:mt-6'
                  : 'md:mt-0';

            return (
              <div
                key={plan.id}
                data-stair-plan=""
                className={`relative ${stairClass}`}
              >
                {plan.highlighted ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 -z-0 rounded-[32px] opacity-80 blur-2xl"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 50% 45%, rgba(239, 183, 72, 0.36), rgba(239, 183, 72, 0.08) 60%, transparent 80%)',
                    }}
                  />
                ) : null}

                <article
                  className={`relative z-10 flex flex-col justify-between rounded-[24px] border p-7 transition-colors duration-300 sm:p-8 ${
                    plan.highlighted
                      ? 'border-[#EFB748] bg-[#14362A] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)] md:min-h-[430px]'
                      : 'border-[#0E2A20]/14 bg-[#FFFFFF] text-[#0E2A20] shadow-[var(--shadow-soft-md)] md:min-h-[395px]'
                  } ${idx === 2 ? 'md:min-h-[465px]' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3
                        className={`font-[family-name:var(--font-poppins)] text-xl font-semibold ${
                          plan.highlighted ? 'text-[#EFB748]' : 'text-[#0E2A20]'
                        }`}
                      >
                        {plan.name}
                      </h3>
                      {plan.badge ? (
                        <Badge variant="default" className="text-[11px]">
                          {plan.badge}
                        </Badge>
                      ) : null}
                    </div>

                    <p
                      className={`mt-2 text-sm ${
                        plan.highlighted ? 'text-[#DCE5DA]/82' : 'text-[#224F3B]'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5 tabular-nums">
                      <span
                        className={`font-[family-name:var(--font-poppins)] text-[clamp(2.25rem,3.6vw,3rem)] font-bold leading-none ${
                          plan.highlighted ? 'text-[#F9F4EE]' : 'text-[#0E2A20]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-sm ${
                          plan.highlighted ? 'text-[#DCE5DA]/80' : 'text-[#224F3B]'
                        }`}
                      >
                        {plan.cadence}
                      </span>
                    </div>

                    <dl
                      className={`mt-5 space-y-2 border-t pt-4 text-sm ${
                        plan.highlighted
                          ? 'border-[#F9F4EE]/12'
                          : 'border-[#0E2A20]/10'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <dt
                          className={
                            plan.highlighted
                              ? 'text-[#DCE5DA]/72'
                              : 'text-[#224F3B]'
                          }
                        >
                          {content.setupLabel}
                        </dt>
                        <dd className="text-right font-medium">{plan.setup}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt
                          className={
                            plan.highlighted
                              ? 'text-[#DCE5DA]/72'
                              : 'text-[#224F3B]'
                          }
                        >
                          {content.usersLabel}
                        </dt>
                        <dd className="text-right font-medium">{plan.users}</dd>
                      </div>
                    </dl>

                    <p
                      className={`mt-4 text-xs font-medium ${
                        plan.highlighted ? 'text-[#EFB748]' : 'text-[#224F3B]'
                      }`}
                    >
                      {plan.trialLabel}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col gap-2.5">
                    <Button
                      asChild
                      variant={plan.highlighted ? 'primary' : 'solid'}
                      size="lg"
                      className="w-full rounded-full transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <Link href={plan.ctaHref}>{plan.ctaLabel}</Link>
                    </Button>
                    <button
                      type="button"
                      onClick={() => openDetailsFor(plan.id)}
                      className={`inline-flex h-11 w-full items-center justify-center rounded-full border text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] ${
                        plan.highlighted
                          ? 'border-[#F9F4EE]/28 text-[#F9F4EE] hover:border-[#EFB748] hover:text-[#EFB748]'
                          : 'border-[#0E2A20]/22 text-[#0E2A20] hover:border-[#0E2A20] hover:bg-[#DCE5DA]/45'
                      }`}
                    >
                      See full details
                    </button>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Compare plans dialog trigger */}
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-[#224F3B]">{content.trialNote}</p>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => setCompareOpen(true)}
            className="rounded-full border-[#0E2A20]/25 text-[#0E2A20] transition-colors duration-300 hover:border-[#0E2A20] hover:bg-[#DCE5DA]/50"
          >
            Compare plans
          </Button>
        </div>
      </Container>

      {/* Plan Details Dialog (full screen on mobile, tabbed, internal scroll) */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent
          closeLabel="Close plan details"
          className="inset-0 flex h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-0 bg-[#F9F4EE] p-0 transition-opacity duration-300 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:h-auto sm:max-h-[88vh] sm:w-[calc(100%-2rem)] sm:max-w-3xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[24px] sm:border sm:border-[#0E2A20]/15"
        >
          <div className="shrink-0 border-b border-[#0E2A20]/12 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
            <DialogTitle className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#0E2A20]">
              Plan details
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-[#224F3B]">
              Compare included features, limits, and how each plan helps.
            </DialogDescription>
          </div>

          <Tabs
            value={selectedPlan}
            onValueChange={(v) => setSelectedPlan(v as PlanId)}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="shrink-0 border-b border-[#0E2A20]/10 px-5 py-3 sm:px-7">
              <TabsList className="grid w-full grid-cols-3 rounded-[14px] bg-[#DCE5DA] p-1">
                {content.plans.map((plan) => (
                  <TabsTrigger
                    key={plan.id}
                    value={plan.id}
                    className="rounded-[10px] text-xs font-semibold sm:text-sm"
                  >
                    {plan.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {content.plans.map((plan) => (
                <TabsContent
                  key={plan.id}
                  value={plan.id}
                  className="mt-0 space-y-6 rounded-none border-0 bg-transparent p-0"
                >
                  {/* Price, setup, limits */}
                  <div className="flex flex-col justify-between gap-4 rounded-[16px] border border-[#0E2A20]/12 bg-[#14362A] p-5 text-[#F9F4EE] sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#EFB748]">
                          {plan.name}
                        </h3>
                        {plan.badge ? (
                          <Badge variant="default" className="text-[10px]">
                            {plan.badge}
                          </Badge>
                        ) : null}
                      </div>
                      <p className="mt-1 text-sm text-[#DCE5DA]/85">
                        {plan.setup} · {plan.users}
                      </p>
                      <p className="mt-1 text-xs text-[#EFB748]/95">
                        {plan.limitsSummary}
                      </p>
                    </div>
                    <div className="flex items-baseline gap-1 tabular-nums">
                      <span className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#F9F4EE]">
                        {plan.price}
                      </span>
                      <span className="text-xs text-[#DCE5DA]/80">
                        {plan.cadence}
                      </span>
                    </div>
                  </div>

                  {/* Who it is for */}
                  <div>
                    <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                      Who it is for
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#224F3B]">
                      {plan.whoItIsFor}
                    </p>
                  </div>

                  {/* What you get */}
                  <div>
                    <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                      What you get
                    </h4>
                    <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {plan.whatYouGet.map((feat) => (
                        <li
                          key={feat.id}
                          className="flex items-start gap-2 rounded-[12px] border border-[#0E2A20]/10 bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#0E2A20]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#224F3B]"
                            aria-hidden="true"
                          />
                          <span className="leading-snug">
                            {feat.label}
                            {feat.status === 'comingSoon' ? (
                              <span className="ml-2 inline-block rounded-full bg-[#DCE5DA] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] text-[#224F3B]">
                                Coming soon
                              </span>
                            ) : null}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Problem / What Mendly does / How you benefit */}
                  <div>
                    <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                      How it helps
                    </h4>
                    <div className="mt-2.5 space-y-3">
                      {plan.valueRows.map((row) => (
                        <div
                          key={row.id}
                          className="grid grid-cols-1 gap-3 rounded-[14px] border border-[#0E2A20]/10 bg-[#FFFFFF] p-4 text-sm sm:grid-cols-3"
                        >
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#224F3B]/75">
                              Problem
                            </p>
                            <p className="mt-1 leading-snug text-[#0E2A20]">
                              {row.problem}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#224F3B]/75">
                              What Mendly does
                            </p>
                            <p className="mt-1 leading-snug text-[#0E2A20]">
                              {row.whatMendlyDoes}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#224F3B]/75">
                              How you benefit
                            </p>
                            <p className="mt-1 leading-snug text-[#224F3B]">
                              {row.benefit}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#0E2A20]/12 pt-4 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#224F3B]">
                      {plan.trialLabel} · {plan.setup}
                    </p>
                    <Button
                      asChild
                      variant="primary"
                      size="lg"
                      className="rounded-full"
                    >
                      <Link href={plan.ctaHref}>{plan.ctaLabel}</Link>
                    </Button>
                  </div>
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Large Compare Plans Dialog with sticky header and sticky feature column */}
      <Dialog open={compareOpen} onOpenChange={setCompareOpen}>
        <DialogContent
          closeLabel="Close comparison table"
          className="inset-0 flex h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-0 bg-[#F9F4EE] p-0 transition-opacity duration-300 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:h-auto sm:max-h-[88vh] sm:w-[calc(100%-2rem)] sm:max-w-5xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[24px] sm:border sm:border-[#0E2A20]/15"
        >
          <div className="shrink-0 border-b border-[#0E2A20]/12 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
            <DialogTitle className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#0E2A20]">
              {content.comparison.heading}
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-[#224F3B]">
              {content.comparison.caption}
            </DialogDescription>
          </div>
          <div className="min-h-0 flex-1 overflow-auto p-4 sm:p-6">
            <PricingComparison
              comparison={content.comparison}
              plans={content.plans}
              inDialog
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
