'use client';

import { Fragment, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { PricingComparison } from '@/components/sections/pricing-comparison';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { PlanId, PricingPageContent, PricingPlan } from '@/content/pricing';

interface PlansSectionProps {
  content: PricingPageContent;
}

function getCardStyles(plan: PricingPlan) {
  if (plan.id === 'assistant') {
    return {
      card: 'border-[#0E2A20]/14 bg-[#FFFFFF] text-[#0E2A20] shadow-[var(--shadow-soft-md)] md:min-h-[348px] [@media(max-height:749px)]:md:min-h-[324px]',
      name: 'text-[#0E2A20]',
      tagline: 'text-[#224F3B]',
      price: 'text-[#0E2A20]',
      muted: 'text-[#224F3B]/85',
      divider: 'border-[#0E2A20]/10',
      check: 'text-[#224F3B]',
      monthly: 'text-[#224F3B]',
      primaryBtn:
        'bg-[#0E2A20] text-[#F9F4EE] hover:bg-[#14362A] focus-visible:outline-[#EFB748]',
      detailsBtn:
        'border-[#0E2A20]/22 text-[#0E2A20] hover:border-[#0E2A20] hover:bg-[#DCE5DA]/45',
    };
  }
  if (plan.id === 'growth') {
    return {
      card: 'border-[#224F3B] bg-[#224F3B] text-[#F9F4EE] shadow-[var(--shadow-soft-md)] md:min-h-[396px] [@media(max-height:749px)]:md:min-h-[364px]',
      name: 'text-[#F9F4EE]',
      tagline: 'text-[#EFB748]',
      price: 'text-[#F9F4EE]',
      muted: 'text-[#DCE5DA]/85',
      divider: 'border-[#F9F4EE]/16',
      check: 'text-[#EFB748]',
      monthly: 'text-[#DCE5DA]/90',
      primaryBtn:
        'bg-[#EFB748] text-[#0E2A20] hover:bg-[#f2c161] focus-visible:outline-[#EFB748]',
      detailsBtn:
        'border-[#F9F4EE]/30 text-[#F9F4EE] hover:border-[#EFB748] hover:text-[#EFB748]',
    };
  }
  return {
    card: 'border-[#14362A] bg-[#14362A] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)] md:min-h-[444px] [@media(max-height:749px)]:md:min-h-[404px]',
    name: 'text-[#F9F4EE]',
    tagline: 'text-[#EFB748]',
    price: 'text-[#F9F4EE]',
    muted: 'text-[#DCE5DA]/85',
    divider: 'border-[#F9F4EE]/14',
    check: 'text-[#EFB748]',
    monthly: 'text-[#DCE5DA]/90',
    primaryBtn:
      'bg-[#EFB748] text-[#0E2A20] hover:bg-[#f2c161] focus-visible:outline-[#EFB748]',
    detailsBtn:
      'border-[#F9F4EE]/30 text-[#F9F4EE] hover:border-[#EFB748] hover:text-[#EFB748]',
  };
}

export function PlansSection({ content }: PlansSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('assistant');
  const [compareOpen, setCompareOpen] = useState(false);

  const openDetailsFor = (planId: PlanId) => {
    setSelectedPlan(planId);
    setDetailsOpen(true);
  };

  // Stair entrance: cards rise one by one, then single-headed gold arrows fade in
  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !sectionRef.current) {
        return;
      }

      const cards = sectionRef.current.querySelectorAll<HTMLElement>(
        '[data-stair-plan]',
      );
      const arrows = sectionRef.current.querySelectorAll<HTMLElement>(
        '[data-stair-arrow]',
      );
      if (!cards.length) {
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      tl.from(cards, {
        y: (idx: number) => 22 + idx * 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (arrows.length) {
        tl.from(
          arrows,
          {
            opacity: 0,
            x: -6,
            duration: 0.35,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          '-=0.15',
        );
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: sectionRef, dependencies: [prefersReduced] },
  );

  return (
    <section
      ref={sectionRef}
      id="pricing"
      aria-labelledby="plans-heading"
      className="relative flex w-full scroll-mt-[72px] flex-col items-center justify-center overflow-x-clip bg-[#F9F4EE] px-4 pb-24 pt-12 text-[#0E2A20] sm:scroll-mt-[76px] sm:px-6 lg:min-h-[calc(100svh-76px)] lg:py-6 xl:px-[132px] [@media(max-height:749px)]:lg:py-4"
    >
      <div className="mx-auto flex w-full max-w-[1140px] flex-col items-center">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="plans-heading"
            className="font-[family-name:var(--font-poppins)] text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E2A20] [@media(max-height:749px)]:lg:text-[30px]"
          >
            {content.homeTitle}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.45] text-[#224F3B] sm:text-[16px] [@media(max-height:749px)]:lg:mt-1 [@media(max-height:749px)]:lg:text-[14.5px]">
            {content.homeLine}
          </p>
        </div>

        {/* Stair-shaped cards (bottoms aligned, each taller than the last) with single-headed gold > arrows */}
        <div className="mt-8 grid w-full grid-cols-1 gap-5 md:mt-7 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-end md:gap-2.5 lg:gap-4 [@media(max-height:749px)]:lg:mt-4">
          {content.plans.map((plan, idx) => {
            const s = getCardStyles(plan);
            return (
              <Fragment key={plan.id}>
                <div data-stair-plan="" className="min-w-0">
                  <article
                    className={`flex flex-col justify-between rounded-[22px] border p-5 transition-transform duration-200 ease-out hover:-translate-y-1 sm:p-6 [@media(max-height:749px)]:lg:p-4 ${s.card}`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3
                          className={`font-[family-name:var(--font-poppins)] text-[19px] font-semibold leading-tight ${s.name}`}
                        >
                          {plan.name}
                        </h3>
                        <p className={`text-[12px] font-medium ${s.tagline}`}>
                          &ldquo;{plan.tagline}&rdquo;
                        </p>
                      </div>

                      <div className="mt-3 flex items-baseline gap-1 tabular-nums [@media(max-height:749px)]:lg:mt-2">
                        <span
                          className={`font-[family-name:var(--font-poppins)] text-[clamp(2rem,3vw,2.6rem)] font-bold leading-none ${s.price}`}
                        >
                          {plan.price}
                        </span>
                        <span className={`text-[13px] ${s.muted}`}>
                          {plan.cadence}
                        </span>
                      </div>

                      <p className={`mt-1.5 text-[12.5px] leading-snug ${s.muted}`}>
                        {plan.setupAndUsersLine}
                      </p>

                      <p
                        className={`mt-2.5 border-t pt-2.5 text-[13px] font-medium leading-snug [@media(max-height:749px)]:lg:mt-2 [@media(max-height:749px)]:lg:pt-2 ${s.divider} ${s.name}`}
                      >
                        {plan.whoItIsFor}
                      </p>

                      <ul className="mt-2.5 space-y-1.5 text-[13px] leading-snug [@media(max-height:749px)]:lg:mt-2 [@media(max-height:749px)]:lg:space-y-1">
                        {plan.cardBullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <Check
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${s.check}`}
                              strokeWidth={2.4}
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <p
                        className={`mt-2.5 border-t pt-2 text-[12px] leading-snug [@media(max-height:749px)]:lg:mt-2 [@media(max-height:749px)]:lg:pt-1.5 ${s.divider} ${s.monthly}`}
                      >
                        {plan.monthlyLine}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-col gap-2 [@media(max-height:749px)]:lg:mt-3">
                      <Link
                        href={plan.ctaHref}
                        className={`inline-flex h-10 w-full items-center justify-center rounded-full px-4 text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${s.primaryBtn}`}
                      >
                        {plan.ctaLabel}
                      </Link>
                      <button
                        type="button"
                        onClick={() => openDetailsFor(plan.id)}
                        className={`inline-flex h-9 w-full items-center justify-center rounded-full border px-4 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] ${s.detailsBtn}`}
                      >
                        View details
                      </button>
                    </div>
                  </article>
                </div>

                {/* Single-headed gold > arrow between cards (hidden on mobile) */}
                {idx < content.plans.length - 1 ? (
                  <div
                    data-stair-arrow=""
                    aria-hidden="true"
                    className="hidden items-center justify-center self-center text-[#EFB748] md:flex"
                  >
                    <ChevronRight className="h-6 w-6 lg:h-7 lg:w-7" strokeWidth={2.5} />
                  </div>
                ) : null}
              </Fragment>
            );
          })}
        </div>

        {/* Compare plans button under cards */}
        <div className="mt-6 flex justify-center [@media(max-height:749px)]:lg:mt-3.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => setCompareOpen(true)}
            className="h-10 rounded-full border-[#0E2A20]/28 px-6 text-[13.5px] font-medium text-[#0E2A20] transition-colors hover:border-[#0E2A20] hover:bg-[#DCE5DA]/50 [@media(max-height:749px)]:lg:h-9"
          >
            Compare plans
          </Button>
        </div>
      </div>

      {/* Plan Details Popup (up to 1100px wide, 90svh tall, full screen on mobile) */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent
          closeLabel="Close plan details"
          className="inset-0 flex h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-0 bg-[#F9F4EE] p-0 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:h-auto sm:max-h-[90svh] sm:w-[calc(100%-2rem)] sm:max-w-[1100px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[24px] sm:border sm:border-[#0E2A20]/15"
        >
          <div className="shrink-0 border-b border-[#0E2A20]/12 px-5 pb-3.5 pt-5 pr-14 sm:px-7 sm:pt-6">
            <DialogTitle className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#0E2A20]">
              Plan details
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-[#224F3B]">
              {content.homeLine}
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
                  className="mt-0 rounded-none border-0 bg-transparent p-0"
                >
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="space-y-6"
                  >
                    {/* Header: plan name, price & who it is for */}
                    <div
                      className={`flex flex-col justify-between gap-4 rounded-[18px] p-5 sm:flex-row sm:items-center ${
                        plan.id === 'assistant'
                          ? 'border border-[#0E2A20]/14 bg-[#FFFFFF] text-[#0E2A20]'
                          : plan.id === 'growth'
                            ? 'bg-[#224F3B] text-[#F9F4EE]'
                            : 'bg-[#14362A] text-[#F9F4EE]'
                      }`}
                    >
                      <div>
                        <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-bold">
                          {plan.name}
                        </h3>
                        <p
                          className={`mt-1 text-sm ${
                            plan.id === 'assistant'
                              ? 'text-[#224F3B]'
                              : 'text-[#DCE5DA]/88'
                          }`}
                        >
                          {plan.whoItIsFor}
                        </p>
                      </div>
                      <div className="flex items-baseline gap-1 tabular-nums">
                        <span className="font-[family-name:var(--font-poppins)] text-3xl font-bold">
                          {plan.price}
                        </span>
                        <span
                          className={`text-sm ${
                            plan.id === 'assistant'
                              ? 'text-[#224F3B]'
                              : 'text-[#DCE5DA]/82'
                          }`}
                        >
                          {plan.cadence}
                        </span>
                      </div>
                    </div>

                    {/* What you pay */}
                    <div>
                      <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                        What you pay
                      </h4>
                      <dl className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                        {[
                          { label: 'Monthly', value: `${plan.price}${plan.cadence}` },
                          { label: 'Setup', value: plan.setup },
                          { label: 'Users', value: plan.users },
                          { label: 'Monthly limits', value: plan.monthlyLine },
                          { label: 'Free trial', value: plan.trialLabel },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className="rounded-[12px] border border-[#0E2A20]/10 bg-[#FFFFFF] px-3.5 py-2.5"
                          >
                            <dt className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#224F3B]/75">
                              {item.label}
                            </dt>
                            <dd className="mt-1 text-[13px] font-medium leading-snug text-[#0E2A20]">
                              {item.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* What you get */}
                    <div>
                      <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                        What you get
                      </h4>
                      <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {plan.whatYouGet.map((feat) => (
                          <li
                            key={feat.id}
                            className="flex items-start gap-2 rounded-[12px] border border-[#0E2A20]/10 bg-[#FFFFFF] px-3.5 py-2.5 text-[13.5px] leading-snug text-[#0E2A20]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#224F3B]"
                              aria-hidden="true"
                            />
                            <span>{feat.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Problem | What Mendly does | How you benefit */}
                    <div>
                      <h4 className="sr-only">How {plan.name} helps</h4>

                      {/* Desktop / tablet table with sticky header */}
                      <div className="hidden overflow-hidden rounded-[16px] border border-[#0E2A20]/12 bg-[#FFFFFF] sm:block">
                        <div className="max-h-[340px] overflow-auto">
                          <table className="w-full border-collapse text-left text-[13.5px]">
                            <thead>
                              <tr className="bg-[#DCE5DA] text-[#0E2A20]">
                                <th
                                  scope="col"
                                  className="sticky top-0 z-10 w-1/3 border-b border-[#0E2A20]/12 bg-[#DCE5DA] px-4 py-3 font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.04em]"
                                >
                                  Problem
                                </th>
                                <th
                                  scope="col"
                                  className="sticky top-0 z-10 w-1/3 border-b border-[#0E2A20]/12 bg-[#DCE5DA] px-4 py-3 font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.04em]"
                                >
                                  What Mendly does
                                </th>
                                <th
                                  scope="col"
                                  className="sticky top-0 z-10 w-1/3 border-b border-[#0E2A20]/12 bg-[#DCE5DA] px-4 py-3 font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.04em]"
                                >
                                  How you benefit
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#0E2A20]/10">
                              {plan.valueRows.map((row) => (
                                <tr key={row.id}>
                                  <td className="px-4 py-3 align-top text-[#0E2A20]">
                                    {row.problem}
                                  </td>
                                  <td className="px-4 py-3 align-top text-[#0E2A20]">
                                    {row.whatMendlyDoes}
                                  </td>
                                  <td className="px-4 py-3 align-top font-medium text-[#224F3B]">
                                    {row.benefit}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Mobile: each table row shown as a small card */}
                      <div className="space-y-3 sm:hidden">
                        {plan.valueRows.map((row) => (
                          <div
                            key={row.id}
                            className="space-y-2.5 rounded-[14px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-4 text-[13.5px]"
                          >
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#224F3B]/75">
                                Problem
                              </p>
                              <p className="mt-0.5 leading-snug text-[#0E2A20]">
                                {row.problem}
                              </p>
                            </div>
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#224F3B]/75">
                                What Mendly does
                              </p>
                              <p className="mt-0.5 leading-snug text-[#0E2A20]">
                                {row.whatMendlyDoes}
                              </p>
                            </div>
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#224F3B]/75">
                                How you benefit
                              </p>
                              <p className="mt-0.5 font-medium leading-snug text-[#224F3B]">
                                {row.benefit}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>
              ))}
            </div>

            {/* Bottom Start free trial bar inside popup */}
            <div className="shrink-0 border-t border-[#0E2A20]/12 bg-[#F9F4EE] px-5 py-3.5 sm:px-7">
              {content.plans
                .filter((p) => p.id === selectedPlan)
                .map((plan) => (
                  <div
                    key={plan.id}
                    className="flex flex-col items-stretch justify-between gap-2.5 sm:flex-row sm:items-center"
                  >
                    <p className="text-xs text-[#224F3B]">
                      {plan.name} · {plan.price}
                      {plan.cadence} · {plan.trialLabel}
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
                ))}
            </div>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Compare Plans Popup (full table with sticky header and first column) */}
      <Dialog open={compareOpen} onOpenChange={setCompareOpen}>
        <DialogContent
          closeLabel="Close comparison table"
          className="inset-0 flex h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-0 bg-[#F9F4EE] p-0 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:h-auto sm:max-h-[90svh] sm:w-[calc(100%-2rem)] sm:max-w-[1100px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[24px] sm:border sm:border-[#0E2A20]/15"
        >
          <div className="shrink-0 border-b border-[#0E2A20]/12 px-5 pb-3.5 pt-5 pr-14 sm:px-7 sm:pt-6">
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
