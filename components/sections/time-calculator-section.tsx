'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { TimeCalculatorContent } from '@/content/home-sections';
import type { PricingPlan } from '@/content/pricing';

interface TimeCalculatorSectionProps {
  content: TimeCalculatorContent;
  plans: PricingPlan[];
}

type InputKey = 'followUps' | 'listings' | 'researchBriefs' | 'recaps';

interface InputValues {
  count: number;
  minutes: number;
}

const WEEKS_PER_MONTH = 52 / 12;

function formatCurrencySigned(value: number) {
  const rounded = Math.round(value);
  const abs = Math.abs(rounded).toLocaleString('en-US');
  if (rounded < 0) return `-$${abs}`;
  if (rounded > 0) return `+$${abs}`;
  return '$0';
}

function clampNonNegative(raw: string): number {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return parsed;
}

export function TimeCalculatorSection({
  content,
  plans,
}: TimeCalculatorSectionProps) {
  const [values, setValues] = useState<Record<InputKey, InputValues>>(() => ({
    followUps: { count: 15, minutes: 5 },
    listings: { count: 3, minutes: 20 },
    researchBriefs: { count: 2, minutes: 20 },
    recaps: { count: 5, minutes: 8 },
  }));
  const [hourlyRate, setHourlyRate] = useState<number>(content.defaultHourlyRate);

  const calculation = useMemo(() => {
    const weeklyMinutes =
      values.followUps.count * values.followUps.minutes +
      values.listings.count * values.listings.minutes +
      values.researchBriefs.count * values.researchBriefs.minutes +
      values.recaps.count * values.recaps.minutes;

    const monthlyHours = (weeklyMinutes * WEEKS_PER_MONTH) / 60;
    const monthlyValue = monthlyHours * hourlyRate;

    const monthlyFollowUps = values.followUps.count * WEEKS_PER_MONTH;
    const monthlyListings = values.listings.count * WEEKS_PER_MONTH;
    const monthlyBriefs = values.researchBriefs.count * WEEKS_PER_MONTH;

    const sortedPlans = [...plans].sort((a, b) => a.monthlyPrice - b.monthlyPrice);
    const matchingPlan = sortedPlans.find(
      (plan) =>
        monthlyFollowUps <= plan.monthlyLimits.followUps &&
        monthlyListings <= plan.monthlyLimits.listings &&
        monthlyBriefs <= plan.monthlyLimits.researchBriefs,
    );
    const suggestedPlan = matchingPlan ?? sortedPlans[sortedPlans.length - 1];
    const exceedsTeam = !matchingPlan;
    const netDifference = monthlyValue - suggestedPlan.monthlyPrice;

    return {
      monthlyHours,
      monthlyValue,
      monthlyFollowUps,
      monthlyListings,
      monthlyBriefs,
      suggestedPlan,
      exceedsTeam,
      netDifference,
    };
  }, [values, hourlyRate, plans]);

  const updateRow = (key: InputKey, field: 'count' | 'minutes', raw: string) => {
    const num = clampNonNegative(raw);
    setValues((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: num },
    }));
  };

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="relative overflow-x-clip bg-[#F9F4EE] py-[var(--spacing-section-lg)] text-[#0E2A20]"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="cream">{content.eyebrow}</Eyebrow>
          <Heading as="h2" id="calculator-heading" tone="cream" className="mt-3">
            {content.title}
          </Heading>
          <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.6] text-[#224F3B]">
            {content.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Editable inputs */}
          <div className="rounded-[24px] border border-[#0E2A20]/14 bg-[#FFFFFF] p-6 shadow-[var(--shadow-soft-md)] sm:p-8 lg:col-span-7">
            <div className="space-y-5">
              {content.inputs.map((item) => {
                const row = values[item.id];
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 items-end gap-3 border-b border-[#0E2A20]/10 pb-5 last:border-b-0 last:pb-0 sm:grid-cols-[1fr_110px_110px]"
                  >
                    <div>
                      <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#0E2A20]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#224F3B]">{item.unitLabel}</p>
                    </div>

                    <div>
                      <Label
                        htmlFor={`calc-count-${item.id}`}
                        className="mb-1.5 block text-xs text-[#224F3B]"
                      >
                        Count / week
                      </Label>
                      <Input
                        id={`calc-count-${item.id}`}
                        type="number"
                        min={0}
                        step={1}
                        inputMode="numeric"
                        value={row.count}
                        onChange={(e) => updateRow(item.id, 'count', e.target.value)}
                        className="h-10 tabular-nums"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor={`calc-min-${item.id}`}
                        className="mb-1.5 block text-xs text-[#224F3B]"
                      >
                        Minutes each
                      </Label>
                      <Input
                        id={`calc-min-${item.id}`}
                        type="number"
                        min={0}
                        step={1}
                        inputMode="numeric"
                        value={row.minutes}
                        onChange={(e) => updateRow(item.id, 'minutes', e.target.value)}
                        className="h-10 tabular-nums"
                      />
                    </div>
                  </div>
                );
              })}

              <div className="flex flex-col justify-between gap-3 pt-2 sm:flex-row sm:items-end">
                <div className="max-w-[240px] flex-1">
                  <Label
                    htmlFor="calc-hourly-rate"
                    className="mb-1.5 block text-sm font-semibold text-[#0E2A20]"
                  >
                    {content.hourlyLabel}
                  </Label>
                  <Input
                    id="calc-hourly-rate"
                    type="number"
                    min={0}
                    step={5}
                    inputMode="numeric"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(clampNonNegative(e.target.value))}
                    className="h-10 tabular-nums"
                  />
                </div>

                <div className="text-xs text-[#224F3B]">
                  <p className="font-medium text-[#0E2A20]">
                    {content.efficiencyHeading}
                  </p>
                  <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                    {content.efficiencyPoints.map((point) => (
                      <li key={point} className="inline-flex items-center gap-1">
                        <Check
                          className="h-3.5 w-3.5 text-[#224F3B]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Live estimate summary */}
          <div className="rounded-[24px] border border-[#EFB748]/45 bg-[#14362A] p-6 text-[#F9F4EE] shadow-[var(--shadow-soft-dark)] sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#EFB748]">
              Monthly estimate
            </p>

            <dl className="mt-5 space-y-4">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#F9F4EE]/12 pb-4">
                <dt className="text-sm text-[#DCE5DA]/85">Monthly hours</dt>
                <dd className="font-[family-name:var(--font-poppins)] text-2xl font-bold tabular-nums text-[#F9F4EE]">
                  {calculation.monthlyHours.toFixed(1)} hrs
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 border-b border-[#F9F4EE]/12 pb-4">
                <dt className="text-sm text-[#DCE5DA]/85">Estimated value</dt>
                <dd className="font-[family-name:var(--font-poppins)] text-2xl font-bold tabular-nums text-[#F9F4EE]">
                  ${Math.round(calculation.monthlyValue).toLocaleString('en-US')}/mo
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 border-b border-[#F9F4EE]/12 pb-4">
                <dt className="text-sm text-[#DCE5DA]/85">
                  Lowest fitting plan
                </dt>
                <dd className="text-right">
                  <p className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#EFB748]">
                    {calculation.suggestedPlan.name} ({calculation.suggestedPlan.price}/mo)
                  </p>
                  {calculation.exceedsTeam ? (
                    <p className="mt-0.5 text-[11px] text-[#DCE5DA]/75">
                      Volume exceeds Team monthly limits
                    </p>
                  ) : null}
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-sm font-medium text-[#F9F4EE]">
                  Value minus plan price
                </dt>
                <dd
                  className={`font-[family-name:var(--font-poppins)] text-2xl font-bold tabular-nums ${
                    calculation.netDifference < 0
                      ? 'text-[#F9F4EE]'
                      : 'text-[#EFB748]'
                  }`}
                >
                  {formatCurrencySigned(calculation.netDifference)}/mo
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-[11px] leading-relaxed text-[#DCE5DA]/75">
              Est. monthly volume: {Math.round(calculation.monthlyFollowUps)} follow-ups,{' '}
              {Math.round(calculation.monthlyListings)} listings,{' '}
              {Math.round(calculation.monthlyBriefs)} research briefs.
            </p>

            <div className="mt-6">
              <Button
                asChild
                variant="primary"
                size="lg"
                className="w-full rounded-full"
              >
                <Link href={calculation.suggestedPlan.ctaHref}>
                  Start {calculation.suggestedPlan.name} free trial
                </Link>
              </Button>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#DCE5DA]/75">
              {content.disclaimer}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
