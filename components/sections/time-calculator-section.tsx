'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  ClipboardList,
  FileText,
  MessageSquare,
  Minus,
  Plus,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NumberTicker } from '@/components/ui/number-ticker';
import type {
  CalculatorInputSpec,
  TimeCalculatorContent,
} from '@/content/home-sections';
import type { PricingPlan } from '@/content/pricing';

interface TimeCalculatorSectionProps {
  content: TimeCalculatorContent;
  plans: PricingPlan[];
}

type InputKey = CalculatorInputSpec['id'];

interface RawRowValues {
  count: string;
  minutes: string;
}

const WEEKS_PER_MONTH = 52 / 12;

const MAX_COUNTS: Record<InputKey, number> = {
  followUps: 500,
  listings: 100,
  researchBriefs: 100,
  recaps: 200,
};

const MAX_MINUTES = 180;
const MIN_HOURLY_SLIDER = 20;
const MAX_HOURLY_SLIDER = 200;
const MAX_HOURLY_INPUT = 1000;

function renderTaskIcon(id: InputKey) {
  switch (id) {
    case 'followUps':
      return <MessageSquare className="h-4 w-4 shrink-0 text-[#224F3B]" aria-hidden="true" />;
    case 'listings':
      return <FileText className="h-4 w-4 shrink-0 text-[#224F3B]" aria-hidden="true" />;
    case 'researchBriefs':
      return <Search className="h-4 w-4 shrink-0 text-[#224F3B]" aria-hidden="true" />;
    case 'recaps':
      return <ClipboardList className="h-4 w-4 shrink-0 text-[#224F3B]" aria-hidden="true" />;
  }
}

function sanitizeWholeString(raw: string, max: number): string {
  if (raw === '') return '';
  const digitsOnly = raw.replace(/[^\d]/g, '');
  if (digitsOnly === '') return '';
  const num = Math.min(max, Math.max(0, Number.parseInt(digitsOnly, 10)));
  return Number.isFinite(num) ? String(num) : '0';
}

function parseWhole(raw: string, max: number): number {
  if (raw === '') return 0;
  const num = Number.parseInt(raw, 10);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.min(max, num);
}

function LiveNumber({
  value,
  decimalPlaces = 0,
  reducedMotion,
  className,
}: {
  value: number;
  decimalPlaces?: number;
  reducedMotion: boolean;
  className?: string;
}) {
  if (reducedMotion) {
    return (
      <span className={`inline-block tabular-nums ${className ?? ''}`}>
        {value.toLocaleString('en-US', {
          minimumFractionDigits: decimalPlaces,
          maximumFractionDigits: decimalPlaces,
        })}
      </span>
    );
  }
  return (
    <NumberTicker
      value={value}
      startValue={value}
      decimalPlaces={decimalPlaces}
      className={className}
    />
  );
}

export function TimeCalculatorSection({
  content,
  plans,
}: TimeCalculatorSectionProps) {
  const prefersReduced = useReducedMotion();

  const [rawValues, setRawValues] = useState<Record<InputKey, RawRowValues>>(() => ({
    followUps: { count: '15', minutes: '5' },
    listings: { count: '3', minutes: '20' },
    researchBriefs: { count: '2', minutes: '20' },
    recaps: { count: '5', minutes: '8' },
  }));
  const [rawHourlyRate, setRawHourlyRate] = useState<string>(
    String(content.defaultHourlyRate),
  );

  const hourlyRate = parseWhole(rawHourlyRate, MAX_HOURLY_INPUT);

  const calculation = useMemo(() => {
    const counts: Record<InputKey, number> = {
      followUps: parseWhole(rawValues.followUps.count, MAX_COUNTS.followUps),
      listings: parseWhole(rawValues.listings.count, MAX_COUNTS.listings),
      researchBriefs: parseWhole(
        rawValues.researchBriefs.count,
        MAX_COUNTS.researchBriefs,
      ),
      recaps: parseWhole(rawValues.recaps.count, MAX_COUNTS.recaps),
    };

    const minutes: Record<InputKey, number> = {
      followUps: parseWhole(rawValues.followUps.minutes, MAX_MINUTES),
      listings: parseWhole(rawValues.listings.minutes, MAX_MINUTES),
      researchBriefs: parseWhole(rawValues.researchBriefs.minutes, MAX_MINUTES),
      recaps: parseWhole(rawValues.recaps.minutes, MAX_MINUTES),
    };

    const weeklyMinutes =
      counts.followUps * minutes.followUps +
      counts.listings * minutes.listings +
      counts.researchBriefs * minutes.researchBriefs +
      counts.recaps * minutes.recaps;

    const monthlyHours = (weeklyMinutes * WEEKS_PER_MONTH) / 60;
    const monthlyValue = monthlyHours * hourlyRate;

    const monthlyFollowUps = counts.followUps * WEEKS_PER_MONTH;
    const monthlyListings = counts.listings * WEEKS_PER_MONTH;
    const monthlyBriefs = counts.researchBriefs * WEEKS_PER_MONTH;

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

    const barScaleMax = Math.max(
      suggestedPlan.monthlyPrice,
      monthlyValue,
      1,
    );
    const planBarPct = Math.min(100, (suggestedPlan.monthlyPrice / barScaleMax) * 100);
    const valueBarPct = Math.min(100, (monthlyValue / barScaleMax) * 100);

    return {
      monthlyHours,
      monthlyValue,
      roundedValue: Math.round(monthlyValue),
      suggestedPlan,
      exceedsTeam,
      netDifference,
      roundedNet: Math.round(netDifference),
      planBarPct,
      valueBarPct,
    };
  }, [rawValues, hourlyRate, plans]);

  const updateRowInput = (
    key: InputKey,
    field: 'count' | 'minutes',
    raw: string,
  ) => {
    const max = field === 'count' ? MAX_COUNTS[key] : MAX_MINUTES;
    setRawValues((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: sanitizeWholeString(raw, max) },
    }));
  };

  const normalizeRowOnBlur = (key: InputKey, field: 'count' | 'minutes') => {
    setRawValues((prev) => {
      if (prev[key][field] !== '') return prev;
      return {
        ...prev,
        [key]: { ...prev[key], [field]: '0' },
      };
    });
  };

  const stepRow = (key: InputKey, field: 'count' | 'minutes', delta: number) => {
    const max = field === 'count' ? MAX_COUNTS[key] : MAX_MINUTES;
    setRawValues((prev) => {
      const current = parseWhole(prev[key][field], max);
      const next = Math.min(max, Math.max(0, current + delta));
      return {
        ...prev,
        [key]: { ...prev[key], [field]: String(next) },
      };
    });
  };

  const sliderClamped = Math.min(
    MAX_HOURLY_SLIDER,
    Math.max(MIN_HOURLY_SLIDER, hourlyRate),
  );
  const sliderFillPct =
    ((sliderClamped - MIN_HOURLY_SLIDER) /
      (MAX_HOURLY_SLIDER - MIN_HOURLY_SLIDER)) *
    100;

  const isBelowPlan = calculation.roundedNet < 0;
  const displayNetPrefix = calculation.roundedNet > 0 ? '+' : calculation.roundedNet < 0 ? '-' : '';
  const planKey = calculation.exceedsTeam ? 'above' : calculation.suggestedPlan.id;

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="relative flex w-full scroll-mt-[72px] flex-col items-center justify-center overflow-x-clip bg-[#F9F4EE] px-4 pb-24 pt-12 text-[#0E2A20] sm:scroll-mt-[76px] sm:px-6 lg:min-h-[calc(100svh-76px)] lg:py-6 xl:px-[132px] [@media(max-height:749px)]:lg:py-4"
    >
      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="calculator-heading"
            className="font-[family-name:var(--font-poppins)] text-[clamp(26px,3vw,40px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E2A20] [@media(max-height:749px)]:lg:text-[32px]"
          >
            {content.title}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.45] text-[#224F3B] lg:whitespace-nowrap [@media(max-height:749px)]:lg:mt-1">
            {content.subtitle}
          </p>
        </div>

        {/* Two equal-width, equal-height cards (24px gap, 24px radius, 24px padding) */}
        <div className="mt-6 grid w-full grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch [@media(max-height:749px)]:lg:mt-4">
          {/* LEFT CARD (white): Your week */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex h-full flex-col rounded-[24px] border border-[#0E2A20]/14 bg-[#FFFFFF] p-6 shadow-[var(--shadow-soft-md)]"
          >
            <h3 className="font-[family-name:var(--font-poppins)] text-[18px] font-semibold leading-tight text-[#0E2A20]">
              Your week
            </h3>

            {/* Single column header row (never repeated per row) */}
            <div className="mt-4 grid grid-cols-2 items-center gap-3 border-b border-[#0E2A20]/10 pb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#224F3B]/75 sm:grid-cols-[1fr_118px_118px] [@media(max-height:749px)]:lg:mt-3">
              <span className="hidden sm:inline">Task</span>
              <span className="text-center">Per week</span>
              <span className="text-center">Minutes saved each</span>
            </div>

            {/* Four compact rows */}
            <div className="divide-y divide-[#0E2A20]/8">
              {content.inputs.map((item) => {
                const row = rawValues[item.id];
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 items-center gap-2.5 rounded-[10px] py-2.5 transition-colors hover:bg-[#F9F4EE]/70 sm:grid-cols-[1fr_118px_118px] sm:gap-3 sm:px-1 [@media(max-height:749px)]:lg:py-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#DCE5DA]/65">
                        {renderTaskIcon(item.id)}
                      </span>
                      <span className="font-[family-name:var(--font-poppins)] text-[14px] font-medium text-[#0E2A20]">
                        {item.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:contents">
                      {/* Per week stepper (40px height) */}
                      <div className="flex items-center overflow-hidden rounded-[10px] border border-[#0E2A20]/16 bg-[#FFFFFF] focus-within:border-[#EFB748] focus-within:ring-2 focus-within:ring-[#EFB748]/30">
                        <button
                          type="button"
                          onClick={() => stepRow(item.id, 'count', -1)}
                          aria-label={`Decrease ${item.label} per week`}
                          className="flex h-10 w-8 shrink-0 items-center justify-center text-[#224F3B] transition-colors hover:bg-[#DCE5DA]/60 focus-visible:outline-none"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <input
                          id={`calc-count-${item.id}`}
                          type="text"
                          inputMode="numeric"
                          aria-label={`${item.label} per week`}
                          value={row.count}
                          onChange={(e) =>
                            updateRowInput(item.id, 'count', e.target.value)
                          }
                          onBlur={() => normalizeRowOnBlur(item.id, 'count')}
                          className="h-10 min-w-0 flex-1 bg-transparent text-center text-[14px] font-medium tabular-nums text-[#0E2A20] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => stepRow(item.id, 'count', 1)}
                          aria-label={`Increase ${item.label} per week`}
                          className="flex h-10 w-8 shrink-0 items-center justify-center text-[#224F3B] transition-colors hover:bg-[#DCE5DA]/60 focus-visible:outline-none"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Minutes saved each stepper (40px height) */}
                      <div className="flex items-center overflow-hidden rounded-[10px] border border-[#0E2A20]/16 bg-[#FFFFFF] focus-within:border-[#EFB748] focus-within:ring-2 focus-within:ring-[#EFB748]/30">
                        <button
                          type="button"
                          onClick={() => stepRow(item.id, 'minutes', -1)}
                          aria-label={`Decrease ${item.label} minutes saved each`}
                          className="flex h-10 w-8 shrink-0 items-center justify-center text-[#224F3B] transition-colors hover:bg-[#DCE5DA]/60 focus-visible:outline-none"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <input
                          id={`calc-min-${item.id}`}
                          type="text"
                          inputMode="numeric"
                          aria-label={`${item.label} minutes saved each`}
                          value={row.minutes}
                          onChange={(e) =>
                            updateRowInput(item.id, 'minutes', e.target.value)
                          }
                          onBlur={() => normalizeRowOnBlur(item.id, 'minutes')}
                          className="h-10 min-w-0 flex-1 bg-transparent text-center text-[14px] font-medium tabular-nums text-[#0E2A20] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => stepRow(item.id, 'minutes', 1)}
                          aria-label={`Increase ${item.label} minutes saved each`}
                          className="flex h-10 w-8 shrink-0 items-center justify-center text-[#224F3B] transition-colors hover:bg-[#DCE5DA]/60 focus-visible:outline-none"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Value of one hour: slider ($20–$200) + editable number */}
            <div className="mt-auto border-t border-[#0E2A20]/10 pt-4 [@media(max-height:749px)]:lg:pt-3">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="calc-hourly-rate"
                  className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0E2A20]"
                >
                  {content.hourlyLabel}
                </label>
                <div className="flex w-[108px] items-center rounded-[10px] border border-[#0E2A20]/18 bg-[#FFFFFF] px-2.5 focus-within:border-[#EFB748] focus-within:ring-2 focus-within:ring-[#EFB748]/30">
                  <span className="text-[13px] font-medium text-[#224F3B]">$</span>
                  <Input
                    id="calc-hourly-rate"
                    type="text"
                    inputMode="numeric"
                    aria-label="Value of one hour in dollars"
                    value={rawHourlyRate}
                    onChange={(e) =>
                      setRawHourlyRate(
                        sanitizeWholeString(e.target.value, MAX_HOURLY_INPUT),
                      )
                    }
                    onBlur={() => {
                      if (rawHourlyRate === '') setRawHourlyRate('0');
                    }}
                    className="h-9 border-0 bg-transparent px-1.5 text-right text-[14px] font-semibold tabular-nums shadow-none focus-visible:ring-0"
                  />
                </div>
              </div>

              <div className="relative mt-3 flex items-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none h-2 w-full overflow-hidden rounded-full bg-[#DCE5DA]"
                >
                  <div
                    className="h-full rounded-full bg-[#224F3B] transition-[width] duration-[400ms] ease-out motion-reduce:transition-none"
                    style={{ width: `${sliderFillPct}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={MIN_HOURLY_SLIDER}
                  max={MAX_HOURLY_SLIDER}
                  step={5}
                  value={sliderClamped}
                  onChange={(e) => setRawHourlyRate(e.target.value)}
                  aria-label="Adjust value of one hour from 20 to 200 dollars"
                  className="peer absolute inset-0 h-6 w-full cursor-pointer opacity-0"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FFFFFF] bg-[#EFB748] shadow-sm transition-[left,box-shadow] duration-[400ms] ease-out peer-focus-visible:ring-4 peer-focus-visible:ring-[#EFB748]/45 motion-reduce:transition-none"
                  style={{ left: `${sliderFillPct}%` }}
                />
              </div>

              <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[#224F3B]/75">
                <span>$20</span>
                <span>$200</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CARD (#14362A): Your monthly estimate */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
            }
            aria-live="polite"
            aria-atomic="true"
            className="flex h-full flex-col rounded-[24px] border border-[#EFB748]/40 bg-[#14362A] p-6 text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]"
          >
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#EFB748]">
              Your monthly estimate
            </h3>

            {/* Large estimated time value figure (gold when >= plan price, cream when lower) */}
            <div className="mt-2.5 flex items-baseline gap-1.5 tabular-nums">
              <span
                className={`font-[family-name:var(--font-poppins)] text-[clamp(2.25rem,4vw,3.15rem)] font-bold leading-none ${
                  isBelowPlan ? 'text-[#F9F4EE]' : 'text-[#EFB748]'
                }`}
              >
                $
                <LiveNumber
                  value={calculation.roundedValue}
                  reducedMotion={prefersReduced}
                  className={isBelowPlan ? 'text-[#F9F4EE] dark:text-[#F9F4EE]' : 'text-[#EFB748] dark:text-[#EFB748]'}
                />
              </span>
              <span className="text-[14px] text-[#DCE5DA]/80">/month</span>
            </div>

            {/* Detail rows */}
            <dl className="mt-4 space-y-2.5 border-t border-[#F9F4EE]/12 pt-4 text-[14px] [@media(max-height:749px)]:lg:mt-3 [@media(max-height:749px)]:lg:space-y-2 [@media(max-height:749px)]:lg:pt-3">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#DCE5DA]/82">Monthly hours</dt>
                <dd className="font-[family-name:var(--font-poppins)] text-[18px] font-semibold tabular-nums text-[#F9F4EE]">
                  <LiveNumber
                    value={calculation.monthlyHours}
                    decimalPlaces={1}
                    reducedMotion={prefersReduced}
                    className="text-[#F9F4EE] dark:text-[#F9F4EE]"
                  />{' '}
                  hrs
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#DCE5DA]/82">Suggested plan</dt>
                <dd className="text-right font-[family-name:var(--font-poppins)] text-[16px] font-semibold">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={planKey}
                      initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={
                        prefersReduced ? { duration: 0 } : { duration: 0.22 }
                      }
                      className={`inline-block ${
                        calculation.exceedsTeam ? 'text-[#F9F4EE]' : 'text-[#EFB748]'
                      }`}
                    >
                      {calculation.exceedsTeam
                        ? 'Above plan limits'
                        : `${calculation.suggestedPlan.name} (${calculation.suggestedPlan.price}/mo)`}
                    </motion.span>
                  </AnimatePresence>
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#DCE5DA]/82">Value minus plan price</dt>
                <dd
                  className={`font-[family-name:var(--font-poppins)] text-[18px] font-bold tabular-nums ${
                    isBelowPlan ? 'text-[#F9F4EE]' : 'text-[#EFB748]'
                  }`}
                >
                  {displayNetPrefix}$
                  <LiveNumber
                    value={Math.abs(calculation.roundedNet)}
                    reducedMotion={prefersReduced}
                    className={
                      isBelowPlan
                        ? 'text-[#F9F4EE] dark:text-[#F9F4EE]'
                        : 'text-[#EFB748] dark:text-[#EFB748]'
                    }
                  />
                  /mo
                </dd>
              </div>
            </dl>

            {/* Thin comparison bar: plan price against time value */}
            <div className="mt-4 space-y-2 border-t border-[#F9F4EE]/12 pt-4 [@media(max-height:749px)]:lg:mt-3 [@media(max-height:749px)]:lg:pt-3">
              <div>
                <div className="mb-1 flex justify-between text-[11.5px] tabular-nums text-[#DCE5DA]/80">
                  <span>{calculation.suggestedPlan.name} plan price</span>
                  <span>{calculation.suggestedPlan.price}/mo</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F9F4EE]/12">
                  <div
                    className="h-full rounded-full bg-[#DCE5DA]/75 transition-[width] duration-[400ms] ease-out motion-reduce:transition-none"
                    style={{ width: `${calculation.planBarPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[11.5px] tabular-nums text-[#DCE5DA]/80">
                  <span>Estimated time value</span>
                  <span>${calculation.roundedValue.toLocaleString('en-US')}/mo</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F9F4EE]/12">
                  <div
                    className={`h-full rounded-full transition-[width] duration-[400ms] ease-out motion-reduce:transition-none ${
                      isBelowPlan ? 'bg-[#F9F4EE]/70' : 'bg-[#EFB748]'
                    }`}
                    style={{ width: `${calculation.valueBarPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Primary CTA + Disclaimer */}
            <div className="mt-auto pt-5 [@media(max-height:749px)]:lg:pt-4">
              <Button
                asChild
                variant="primary"
                size="lg"
                className="h-11 w-full rounded-full transition-transform duration-200 hover:-translate-y-0.5"
              >
                {calculation.exceedsTeam ? (
                  <Link href="/contact">Talk to us</Link>
                ) : (
                  <Link href={calculation.suggestedPlan.ctaHref}>
                    Start {calculation.suggestedPlan.name} free trial
                  </Link>
                )}
              </Button>

              <p className="mt-3 text-center text-[11.5px] leading-snug text-[#DCE5DA]/75">
                {content.disclaimer}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Single small centered efficiency row below the cards */}
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#224F3B] [@media(max-height:749px)]:lg:mt-3">
          {content.efficiencyPoints.map((point) => (
            <li key={point} className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#224F3B]" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
