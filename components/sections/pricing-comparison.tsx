'use client';

import { Check, Minus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type {
  ComparisonValue,
  PlanId,
  PricingPageContent,
} from '@/content/pricing';

interface PricingComparisonProps {
  comparison: PricingPageContent['comparison'];
  plans: PricingPageContent['plans'];
  inDialog?: boolean;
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
          className={
            highlighted ? 'h-5 w-5 text-[#EFB748]' : 'h-5 w-5 text-[#224F3B]'
          }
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
          className={
            highlighted ? 'h-4 w-4 text-[#F9F4EE]/35' : 'h-4 w-4 text-[#0E2A20]/30'
          }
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

export function PricingComparison({
  comparison,
  plans,
  inDialog = false,
}: PricingComparisonProps) {
  const stickyTopClass = inDialog ? 'top-0' : 'top-[74px]';
  return (
    <div>
      {/* Mobile: one plan at a time via accessible Tabs */}
      <div className="md:hidden">
        <p className="mb-4 text-sm text-[#224F3B]">{comparison.mobileHint}</p>
        <Tabs defaultValue="growth" className="w-full">
          <TabsList className="grid w-full grid-cols-3 rounded-[16px] bg-[#DCE5DA] p-1">
            {plans.map((plan) => (
              <TabsTrigger
                key={plan.id}
                value={plan.id}
                className="rounded-[12px] text-xs font-semibold sm:text-sm"
              >
                {plan.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {plans.map((plan) => (
            <TabsContent
              key={plan.id}
              value={plan.id}
              className={`mt-4 rounded-[20px] border p-0 overflow-hidden ${
                plan.highlighted
                  ? 'border-[#EFB748] bg-[#0E2A20] text-[#F9F4EE]'
                  : 'border-[#0E2A20]/14 bg-[#FFFFFF] text-[#0E2A20]'
              }`}
            >
              <div
                className={`border-b px-5 py-4 ${
                  plan.highlighted
                    ? 'border-[#F9F4EE]/12'
                    : 'border-[#0E2A20]/10'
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
                        plan.highlighted
                          ? 'text-[#DCE5DA]/78'
                          : 'text-[#224F3B]'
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
                        plan.highlighted
                          ? 'text-[#DCE5DA]/78'
                          : 'text-[#224F3B]'
                      }`}
                    >
                      {plan.cadence}
                    </span>
                  </div>
                </div>
              </div>

              <dl
                className={`divide-y ${
                  plan.highlighted
                    ? 'divide-[#F9F4EE]/10'
                    : 'divide-[#0E2A20]/10'
                }`}
              >
                {comparison.rows.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between gap-4 px-5 py-3.5"
                  >
                    <dt
                      className={`text-sm ${
                        plan.highlighted
                          ? 'text-[#F9F4EE]/86'
                          : 'text-[#224F3B]'
                      }`}
                    >
                      <span>{row.feature}</span>
                      {row.status === 'comingSoon' ? (
                        <span className="ml-2 inline-block text-[10px] font-semibold uppercase tracking-[0.06em] text-[#EFB748]">
                          Coming soon
                        </span>
                      ) : null}
                    </dt>
                    <dd className="shrink-0 text-right tabular-nums">
                      <ValueCell
                        value={row.values[plan.id]}
                        yesLabel={comparison.yesLabel}
                        noLabel={comparison.noLabel}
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

      {/* Desktop: real accessible table with sticky header and sticky feature column */}
      <div className="hidden md:block">
        <div
          className={`rounded-[24px] border border-[#0E2A20]/14 bg-[#FFFFFF] shadow-[var(--shadow-soft-md)] ${
            inDialog ? 'overflow-visible' : 'overflow-x-auto md:overflow-x-visible'
          }`}
        >
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-sm tabular-nums">
            <caption className="sr-only">{comparison.caption}</caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className={`sticky ${stickyTopClass} left-0 z-30 w-[34%] rounded-tl-[24px] border-b border-r border-[#0E2A20]/12 bg-[#F9F4EE] px-6 py-5 align-bottom font-[family-name:var(--font-poppins)] text-xs font-semibold tracking-[0.02em] text-[#224F3B]`}
                >
                  {comparison.featureColumnLabel}
                </th>
                {plans.map((plan, index) => {
                  const isLast = index === plans.length - 1;
                  return (
                    <th
                      key={plan.id}
                      scope="col"
                      className={`sticky ${stickyTopClass} z-20 w-[22%] border-b px-5 py-5 text-center align-bottom ${
                        isLast ? 'rounded-tr-[24px]' : ''
                      } ${
                        plan.highlighted
                          ? 'border-[#EFB748]/40 bg-[#0E2A20] text-[#F9F4EE]'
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
                            plan.highlighted
                              ? 'text-[#EFB748]'
                              : 'text-[#0E2A20]'
                          }`}
                        >
                          {plan.name}
                        </span>
                        <span
                          className={`text-xs font-normal ${
                            plan.highlighted
                              ? 'text-[#DCE5DA]/82'
                              : 'text-[#224F3B]'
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
              {comparison.rows.map((row, rowIndex) => {
                const isLastRow = rowIndex === comparison.rows.length - 1;
                return (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-[#DCE5DA]/20"
                  >
                    <th
                      scope="row"
                      className={`sticky left-0 z-10 border-r border-[#0E2A20]/10 bg-[#FFFFFF] px-6 py-4 text-left font-medium text-[#0E2A20] ${
                        isLastRow
                          ? 'rounded-bl-[24px]'
                          : 'border-b border-[#0E2A20]/10'
                      }`}
                    >
                      <span>{row.feature}</span>
                      {row.status === 'comingSoon' ? (
                        <span className="ml-2 inline-block text-[10px] font-semibold uppercase tracking-[0.06em] text-[#224F3B]/80">
                          Coming soon
                        </span>
                      ) : null}
                    </th>
                    {plans.map((plan, colIndex) => {
                      const planId: PlanId = plan.id;
                      const isBottomRight =
                        isLastRow && colIndex === plans.length - 1;
                      return (
                        <td
                          key={planId}
                          className={`px-5 py-4 text-center align-middle ${
                            isBottomRight ? 'rounded-br-[24px]' : ''
                          } ${
                            plan.highlighted
                              ? isLastRow
                                ? 'bg-[#0E2A20] text-[#F9F4EE]'
                                : 'border-b border-[#F9F4EE]/12 bg-[#0E2A20] text-[#F9F4EE]'
                              : isLastRow
                                ? ''
                                : 'border-b border-[#0E2A20]/10'
                          }`}
                        >
                          <ValueCell
                            value={row.values[planId]}
                            yesLabel={comparison.yesLabel}
                            noLabel={comparison.noLabel}
                            highlighted={Boolean(plan.highlighted)}
                          />
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
