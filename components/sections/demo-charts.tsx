'use client';

import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  Sector,
  XAxis,
  YAxis,
  type PieSectorDataItem,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import type { DemoBarPoint, DemoSourcePoint } from '@/content/demo';

export interface DemoChartsProps {
  barTitle: string;
  barData: DemoBarPoint[];
  barSummaryBase: string;
  barSummaryUpdated: string;
  donutTitle: string;
  donutData: DemoSourcePoint[];
  donutSummaryBase: string;
  donutSummaryUpdated: string;
  useUpdatedData: boolean;
  highlightReport: boolean;
  reducedMotion: boolean;
}

const barChartConfig: ChartConfig = {
  leads: { label: 'New leads', color: '#EFB748' },
};

const RADIAN = Math.PI / 180;

export function DemoCharts({
  barTitle,
  barData,
  barSummaryBase,
  barSummaryUpdated,
  donutTitle,
  donutData,
  donutSummaryBase,
  donutSummaryUpdated,
  useUpdatedData,
  highlightReport,
  reducedMotion,
}: DemoChartsProps) {
  const barSeries = useMemo(
    () =>
      barData.map((point) => ({
        day: point.day,
        leads: useUpdatedData ? point.updated : point.base,
        changed: useUpdatedData && point.updated !== point.base,
      })),
    [barData, useUpdatedData],
  );

  const donutSeries = useMemo(
    () =>
      donutData.map((point) => ({
        id: point.id,
        name: point.name,
        value: useUpdatedData ? point.updated : point.base,
        fill: point.color,
      })),
    [donutData, useUpdatedData],
  );

  const donutConfig = useMemo<ChartConfig>(() => {
    const cfg: ChartConfig = {};
    donutData.forEach((d) => {
      cfg[d.id] = { label: d.name, color: d.color };
    });
    return cfg;
  }, [donutData]);

  const totalLeads = useMemo(
    () => donutSeries.reduce((acc, item) => acc + item.value, 0),
    [donutSeries],
  );

  const renderDonutSector = (props: PieSectorDataItem) => {
    const {
      cx = 0,
      cy = 0,
      innerRadius = 0,
      outerRadius = 0,
      startAngle = 0,
      endAngle = 0,
      fill = '#EFB748',
      midAngle = 0,
      payload,
    } = props as PieSectorDataItem & { payload?: { id?: string } };

    const isWebsite = payload?.id === 'website';
    const lifted = highlightReport && isWebsite;
    const offset = lifted ? 6 : 0;
    const dx = Math.cos(-midAngle * RADIAN) * offset;
    const dy = Math.sin(-midAngle * RADIAN) * offset;

    return (
      <Sector
        cx={cx + dx}
        cy={cy + dy}
        innerRadius={innerRadius}
        outerRadius={lifted ? outerRadius + 4 : outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        stroke={lifted ? '#F9F4EE' : '#123326'}
        strokeWidth={lifted ? 1.5 : 1}
        style={{
          transition: reducedMotion ? 'none' : 'all 450ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
    );
  };

  return (
    <div className="grid min-h-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:flex-1 lg:gap-2.5">
      {/* Bar chart: new leads Mon–Fri */}
      <div
        className={`flex min-h-0 flex-col rounded-[14px] border p-2.5 transition-colors duration-500 [@media(max-height:749px)]:p-2 ${
          highlightReport
            ? 'border-[#EFB748]/70 bg-[#173D2E] shadow-[0_0_24px_-8px_rgba(239,183,72,0.45)]'
            : 'border-[#F9F4EE]/12 bg-[#123326]/90'
        }`}
      >
        <div className="mb-1.5 flex shrink-0 items-center justify-between gap-2 [@media(max-height:749px)]:mb-1">
          <h4 className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold leading-tight tracking-tight text-[#F9F4EE]">
            {barTitle}
          </h4>
          <span className="text-[11px] font-medium leading-tight tabular-nums text-[#EFB748]">
            {useUpdatedData ? 'Fri +1' : 'Mon–Fri'}
          </span>
        </div>

        <p className="sr-only">
          {useUpdatedData ? barSummaryUpdated : barSummaryBase}
        </p>

        <ChartContainer
          config={barChartConfig}
          className="h-[112px] w-full shrink-0 lg:h-full lg:min-h-[116px] lg:flex-1 lg:shrink [@media(max-height:749px)]:lg:min-h-[96px]"
          aria-label={useUpdatedData ? barSummaryUpdated : barSummaryBase}
        >
          <BarChart
            data={barSeries}
            margin={{ top: 6, right: 4, left: -24, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              stroke="rgba(249, 244, 238, 0.08)"
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#DCE5DA', fontSize: 11 }}
            />
            <YAxis
              domain={[0, 4]}
              ticks={[0, 1, 2, 3, 4]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'rgba(220, 229, 218, 0.65)', fontSize: 10 }}
            />
            <ChartTooltip
              cursor={{ fill: 'rgba(249, 244, 238, 0.05)' }}
              content={<ChartTooltipContent />}
            />
            <Bar
              dataKey="leads"
              name="New leads"
              radius={[6, 6, 0, 0]}
              barSize={24}
              isAnimationActive={!reducedMotion}
              animationDuration={500}
              animationEasing="ease-out"
            >
              {barSeries.map((entry) => (
                <Cell
                  key={entry.day}
                  fill={entry.changed || highlightReport ? '#EFB748' : '#3C7A5C'}
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </div>

      {/* Donut chart: lead sources */}
      <div
        className={`flex min-h-0 flex-col rounded-[14px] border p-2.5 transition-colors duration-500 [@media(max-height:749px)]:p-2 ${
          highlightReport
            ? 'border-[#EFB748]/70 bg-[#173D2E] shadow-[0_0_24px_-8px_rgba(239,183,72,0.45)]'
            : 'border-[#F9F4EE]/12 bg-[#123326]/90'
        }`}
      >
        <div className="mb-1.5 flex shrink-0 items-center justify-between gap-2 [@media(max-height:749px)]:mb-1">
          <h4 className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold leading-tight tracking-tight text-[#F9F4EE]">
            {donutTitle}
          </h4>
          <span className="text-[11px] font-medium leading-tight tabular-nums text-[#DCE5DA]/80">
            {highlightReport ? 'Top: Website (5)' : `${totalLeads} total`}
          </span>
        </div>

        <p className="sr-only">
          {useUpdatedData ? donutSummaryUpdated : donutSummaryBase}
        </p>

        <div className="grid h-[112px] min-h-0 shrink-0 grid-cols-[108px_1fr] items-center gap-2 lg:h-full lg:min-h-[116px] lg:flex-1 lg:shrink lg:grid-cols-[minmax(96px,44%)_1fr] [@media(max-height:749px)]:lg:min-h-[96px]">
          <ChartContainer
            config={donutConfig}
            className="h-[112px] w-full lg:h-full"
            aria-label={useUpdatedData ? donutSummaryUpdated : donutSummaryBase}
          >
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Pie
                data={donutSeries}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="52%"
                outerRadius="82%"
                paddingAngle={2}
                stroke="none"
                shape={renderDonutSector}
                isAnimationActive={!reducedMotion}
                animationDuration={500}
                animationEasing="ease-out"
              >
                {donutSeries.map((entry) => (
                  <Cell key={entry.id} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>

          <ul className="space-y-0.5 text-[11px] leading-tight lg:space-y-1 xl:text-[12px]">
            {donutSeries.map((entry) => {
              const emphasize =
                (highlightReport && entry.id === 'website') ||
                (useUpdatedData && entry.id === 'added');
              return (
                <li
                  key={entry.id}
                  className={`flex items-center justify-between gap-2 rounded px-1 py-0.5 transition-colors ${
                    emphasize ? 'bg-[#EFB748]/14 text-[#F9F4EE]' : 'text-[#DCE5DA]/85'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: entry.fill }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{entry.name}</span>
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums text-[#F9F4EE]">
                    {entry.value}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
