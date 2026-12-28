'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Minus } from 'lucide-react';
import { motion } from 'motion/react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type {
  ComparisonValue,
  PlanId,
  PricingPageContent,
} from '@/content/pricing';

interface PricingAnimatedProps {
  content: PricingPageContent;
}

function ValueCell({
  value,
  yesLabel,
  noLabel,
  highlighted = false,
}: {
  value: ComparisonValue;
  yesLabel: string;
  noLabel: string;
  highlighted?: boolean;
}) {
  if (value.kind === 'yes') {
    return (
      <span className="inline-flex items-center justify-center">
        <Check
          className={highlighted ? 'h-5 w-5 text-[#EFB748]' : 'h-5 w-5 text-[#224F3B]'}
          strokeWidth={2.2}
          aria-hidden="true"
        />
        <span className="sr-only">{yesLabel}</span>
      </span>
    );
  }

  if (value.kind === 'no') {
    return (
      <span className="inline-flex items-center justify-center">
        <Minus
          className={highlighted ? 'h-4 w-4 text-[#F9F4EE]/35' : 'h-4 w-4 text-[#0E2A20]/30'}
          strokeWidth={2}
          aria-hidden="true"
        />
        <span className="sr-only">{noLabel}</span>
      </span>
    );
  }

  return (
    <span
      className={
        highlighted
          ? 'text-sm font-medium text-[#F9F4EE]'
          : 'text-sm font-medium text-[#0E2A20]'
      }
    >
      {value.label}
    </span>
  );
}

export function PricingAnimated({ content }: PricingAnimatedProps) {
  const prefersReduced = useReducedMotion();
  const cardsWrapRef = useRef<HTMLDivElement>(null);
  const [hoveredPlan, setHoveredPlan] = useState<PlanId | null>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !cardsWrapRef.current) return;

      const cards = cardsWrapRef.current.querySelectorAll<HTMLElement>(
        '[data-pricing-stair]',
      );
      if (!cards.length) return;

      gsap.from(cards, {
        y: (idx: number) => 22 + idx * 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: cardsWrapRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: cardsWrapRef, dependencies: [prefersReduced] },
  );

  return (
    <>
      {/* Hero & Plan cards */}
      <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              'radial-gradient(640px circle at 50% 16%, rgba(239, 183, 72, 0.14), rgba(34, 79, 59, 0.34) 42%, transparent 74%)',
          }}
        />

        <Container>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={prefersReduced ? { duration: 0 } : { duration: 0.6, ease: 'easeOut' }}
            className="mx-auto max-w-3xl text-center"
          >
            <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
            <Heading as="h1" size="display" tone="dark" className="mt-4">
              {content.heading}
            </Heading>
            <p className="mx-auto mt-6 max-w-[54ch] text-[length:var(--text-body-lg)] leading-[1.68] text-[#F9F4EE]/82">
              {content.subheading}
            </p>
          </motion.div>

          <div
            ref={cardsWrapRef}
            className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:items-stretch lg:gap-7"
          >
            {content.plans.map((plan) => (
              <div key={plan.id} data-pricing-stair="" className="relative h-full">
                {plan.highlighted ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 -z-0 rounded-[32px] opacity-85 blur-2xl"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 50% 42%, rgba(239, 183, 72, 0.34), rgba(239, 183, 72, 0.06) 62%, transparent 82%)',
                    }}
                  />
                ) : null}

                <article
                  className={`relative z-10 flex h-full flex-col justify-between rounded-[24px] border p-8 transition-transform duration-200 ease-out sm:p-9 ${
                    prefersReduced ? '' : 'hover:-translate-y-1.5'
                  } ${
                    plan.highlighted
                      ? 'border-[#EFB748]/55 bg-[#123326] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]'
                      : 'border-[#F9F4EE]/16 bg-[#0B221A] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]'
                  }`}
                >
                  {/* Animated gold border pulse on Growth (opacity only) */}
                  {plan.highlighted ? (
                    <motion.span
                      aria-hidden="true"
                      animate={
                        prefersReduced ? { opacity: 1 } : { opacity: [0.35, 1, 0.35] }
                      }
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                      }
                      className="pointer-events-none absolute inset-0 rounded-[24px] border-2 border-[#EFB748]"
                    />
                  ) : null}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <h2
                        className={`font-[family-name:var(--font-poppins)] text-xl font-semibold ${
                          plan.highlighted ? 'text-[#EFB748]' : 'text-[#F9F4EE]'
                        }`}
                      >
                        {plan.name}
                      </h2>
                      {plan.badge ? (
                        <span className="rounded-full border border-[#EFB748]/45 bg-[#EFB748]/12 px-2.5 py-0.5 text-xs font-semibold tracking-[0.02em] text-[#EFB748]">
                          {plan.badge}
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-2 text-sm text-[#DCE5DA]/82">{plan.tagline}</p>

                    <div className="mt-7 flex items-baseline gap-1.5 tabular-nums">
                      <span className="font-[family-name:var(--font-poppins)] text-[clamp(2.3rem,3.6vw,3rem)] font-semibold leading-none text-[#F9F4EE]">
                        {plan.price}
                      </span>
                      <span className="text-sm text-[#DCE5DA]/78">{plan.cadence}</span>
                    </div>

                    <dl className="mt-6 space-y-2.5 border-t border-[#F9F4EE]/12 pt-5 text-sm">
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[#DCE5DA]/68">{content.setupLabel}</dt>
                        <dd className="text-right font-medium text-[#F9F4EE]">
                          {plan.setup}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[#DCE5DA]/68">{content.usersLabel}</dt>
                        <dd className="text-right font-medium text-[#F9F4EE]">
                          {plan.users}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="relative z-10 mt-8">
                    <Button
                      asChild
                      variant={plan.highlighted ? 'primary' : 'outline'}
                      size="lg"
                      className={`w-full rounded-full ${
                        plan.highlighted
                          ? ''
                          : 'border-[#F9F4EE]/28 text-[#F9F4EE] hover:border-[#F9F4EE]/70 hover:bg-[#F9F4EE]/8'
                      }`}
                    >
                      <Link href={plan.ctaHref}>{plan.ctaLabel}</Link>
                    </Button>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-[#DCE5DA]/78">
            {content.trialNote}
          </p>
        </Container>
      </section>

      {/* Compare table: sticky header, column highlight on hover, rows fade in */}
      <section className="relative bg-[#F9F4EE] py-[var(--spacing-section-lg)] text-[#0E2A20]">
        <Container>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow tone="cream">{content.comparison.eyebrow}</Eyebrow>
            <Heading as="h2" tone="cream" className="mt-3">
              {content.comparison.heading}
            </Heading>
          </div>

          {/* Mobile Tabs */}
          <div className="md:hidden">
            <p className="mb-4 text-sm text-[#224F3B]">{content.comparison.mobileHint}</p>
            <Tabs defaultValue="growth" className="w-full">
              <TabsList className="grid w-full grid-cols-3 rounded-[16px] bg-[#DCE5DA] p-1">
                {content.plans.map((plan) => (
                  <TabsTrigger
                    key={plan.id}
                    value={plan.id}
                    className="rounded-[12px] text-xs font-semibold sm:text-sm"
                  >
                    {plan.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {content.plans.map((plan) => (
                <TabsContent
                  key={plan.id}
                  value={plan.id}
                  className={`mt-4 overflow-hidden rounded-[20px] border p-0 ${
                    plan.highlighted
                      ? 'border-[#EFB748] bg-[#0E2A20] text-[#F9F4EE]'
                      : 'border-[#0E2A20]/14 bg-[#FFFFFF] text-[#0E2A20]'
                  }`}
                >
                  <div
                    className={`border-b px-5 py-4 ${
                      plan.highlighted ? 'border-[#F9F4EE]/12' : 'border-[#0E2A20]/10'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <p
                          className={`font-[family-name:var(--font-poppins)] text-lg font-semibold ${
                            plan.highlighted ? 'text-[#EFB748]' : 'text-[#0E2A20]'
                          }`}
                        >
                          {plan.name}
                        </p>
                        <p
                          className={`mt-0.5 text-xs ${
                            plan.highlighted ? 'text-[#DCE5DA]/78' : 'text-[#224F3B]'
                          }`}
                        >
                          {plan.tagline}
                        </p>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-[family-name:var(--font-poppins)] text-xl font-semibold">
                          {plan.price}
                        </span>
                        <span
                          className={`ml-0.5 text-xs ${
                            plan.highlighted ? 'text-[#DCE5DA]/78' : 'text-[#224F3B]'
                          }`}
                        >
                          {plan.cadence}
                        </span>
                      </div>
                    </div>
                  </div>

                  <dl
                    className={`divide-y ${
                      plan.highlighted ? 'divide-[#F9F4EE]/10' : 'divide-[#0E2A20]/10'
                    }`}
                  >
                    {content.comparison.rows.map((row) => (
                      <div
                        key={row.id}
                        className="flex items-center justify-between gap-4 px-5 py-3.5"
                      >
                        <dt
                          className={`text-sm ${
                            plan.highlighted ? 'text-[#F9F4EE]/86' : 'text-[#224F3B]'
                          }`}
                        >
                          {row.feature}
                        </dt>
                        <dd className="shrink-0 text-right tabular-nums">
                          <ValueCell
                            value={row.values[plan.id]}
                            yesLabel={content.comparison.yesLabel}
                            noLabel={content.comparison.noLabel}
                            highlighted={Boolean(plan.highlighted)}
                          />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Desktop sticky header table with column highlight on hover & row fade-in */}
          <div className="hidden md:block">
            <div className="rounded-[24px] border border-[#0E2A20]/14 bg-[#FFFFFF] shadow-[var(--shadow-soft-md)]">
              <table
                onMouseLeave={() => setHoveredPlan(null)}
                className="w-full border-separate border-spacing-0 text-left text-sm tabular-nums"
              >
                <caption className="sr-only">{content.comparison.caption}</caption>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="sticky top-[74px] z-20 w-[34%] rounded-tl-[24px] border-b border-[#0E2A20]/12 bg-[#F9F4EE] px-6 py-5 align-bottom font-[family-name:var(--font-poppins)] text-xs font-semibold tracking-[0.02em] text-[#224F3B]"
                    >
                      {content.comparison.featureColumnLabel}
                    </th>
                    {content.plans.map((plan, index) => {
                      const isLast = index === content.plans.length - 1;
                      const isHovered = hoveredPlan === plan.id;
                      return (
                        <th
                          key={plan.id}
                          scope="col"
                          onMouseEnter={() => setHoveredPlan(plan.id)}
                          className={`sticky top-[74px] z-20 w-[22%] border-b px-5 py-5 text-center align-bottom transition-colors ${
                            isLast ? 'rounded-tr-[24px]' : ''
                          } ${
                            plan.highlighted
                              ? isHovered
                                ? 'border-[#EFB748] bg-[#163d2e] text-[#F9F4EE]'
                                : 'border-[#EFB748]/40 bg-[#0E2A20] text-[#F9F4EE]'
                              : isHovered
                                ? 'border-[#0E2A20]/20 bg-[#DCE5DA]/75 text-[#0E2A20]'
                                : 'border-[#0E2A20]/12 bg-[#F9F4EE] text-[#0E2A20]'
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            {plan.badge ? (
                              <span className="mb-1 text-[11px] font-medium tracking-[0.04em] text-[#EFB748]">
                                {plan.badge}
                              </span>
                            ) : null}
                            <span
                              className={`font-[family-name:var(--font-poppins)] text-base font-semibold ${
                                plan.highlighted ? 'text-[#EFB748]' : 'text-[#0E2A20]'
                              }`}
                            >
                              {plan.name}
                            </span>
                            <span
                              className={`text-xs font-normal ${
                                plan.highlighted ? 'text-[#DCE5DA]/82' : 'text-[#224F3B]'
                              }`}
                            >
                              {plan.price}
                              {plan.cadence}
                            </span>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {content.comparison.rows.map((row, rowIndex) => {
                    const isLastRow = rowIndex === content.comparison.rows.length - 1;
                    return (
                      <motion.tr
                        key={row.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { duration: 0.35, delay: Math.min(rowIndex * 0.03, 0.24), ease: 'easeOut' }
                        }
                      >
                        <th
                          scope="row"
                          className={`px-6 py-4 text-left font-medium text-[#0E2A20] ${
                            isLastRow ? 'rounded-bl-[24px]' : 'border-b border-[#0E2A20]/10'
                          }`}
                        >
                          {row.feature}
                        </th>
                        {content.plans.map((plan, colIndex) => {
                          const planId: PlanId = plan.id;
                          const isHovered = hoveredPlan === planId;
                          const isBottomRight =
                            isLastRow && colIndex === content.plans.length - 1;
                          return (
                            <td
                              key={planId}
                              onMouseEnter={() => setHoveredPlan(planId)}
                              className={`px-5 py-4 text-center align-middle transition-colors ${
                                isBottomRight ? 'rounded-br-[24px]' : ''
                              } ${
                                plan.highlighted
                                  ? `${isLastRow ? '' : 'border-b border-[#F9F4EE]/12 '} ${
                                      isHovered ? 'bg-[#163d2e]' : 'bg-[#0E2A20]'
                                    } text-[#F9F4EE]`
                                  : `${isLastRow ? '' : 'border-b border-[#0E2A20]/10 '} ${
                                      isHovered ? 'bg-[#DCE5DA]/45' : ''
                                    }`
                              }`}
                            >
                              <ValueCell
                                value={row.values[planId]}
                                yesLabel={content.comparison.yesLabel}
                                noLabel={content.comparison.noLabel}
                                highlighted={Boolean(plan.highlighted)}
                              />
                            </td>
                          );
                        })}
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing questions as an Accordion */}
      <section className="relative overflow-x-clip bg-[#DCE5DA] py-[var(--spacing-section-md)] text-[#0E2A20]">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <Eyebrow tone="cream">{content.questions.eyebrow}</Eyebrow>
              <Heading as="h2" tone="cream" className="mt-3">
                {content.questions.heading}
              </Heading>
            </div>

            <div className="mt-10 rounded-[24px] border border-[#0E2A20]/12 bg-[#F9F4EE] px-6 py-2 shadow-[var(--shadow-soft-sm)] sm:px-8">
              <Accordion type="single" collapsible>
                {content.questions.items.map((item) => (
                  <AccordionItem key={item.id} value={item.id} tone="cream" className="last:border-b-0">
                    <AccordionTrigger tone="cream">{item.question}</AccordionTrigger>
                    <AccordionContent tone="cream">{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-x-clip bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]">
        <Container>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={prefersReduced ? { duration: 0 } : { duration: 0.5, ease: 'easeOut' }}
            className="mx-auto max-w-2xl text-center"
          >
            <Heading as="h2" tone="dark">
              {content.cta.heading}
            </Heading>
            <div className="mt-8">
              <Button asChild variant="primary" size="lg" className="rounded-full">
                <Link href={content.cta.buttonHref}>{content.cta.buttonLabel}</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-[#DCE5DA]/78">{content.cta.note}</p>
          </motion.div>
        </Container>
      </section>
    </>
  );
}