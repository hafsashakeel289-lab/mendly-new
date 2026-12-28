'use client';

import * as React from 'react';
import * as RechartsPrimitive from 'recharts';
import { cn } from '@/lib/utils';

export type ChartConfig = Record<
  string,
  {
    label: React.ReactNode;
    color: string;
  }
>;

interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  config: ChartConfig;
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >['children'];
}

export function ChartContainer({
  config,
  className,
  children,
  ...props
}: ChartContainerProps) {
  const styleVars = React.useMemo(() => {
    const vars: Record<string, string> = {};
    Object.entries(config).forEach(([key, value]) => {
      vars[`--color-${key}`] = value.color;
    });
    return vars as React.CSSProperties;
  }, [config]);

  return (
    <div
      style={styleVars}
      className={cn('w-full text-xs', className)}
      {...props}
    >
      <RechartsPrimitive.ResponsiveContainer width="100%" height="100%">
        {children}
      </RechartsPrimitive.ResponsiveContainer>
    </div>
  );
}

const ChartTooltip = RechartsPrimitive.Tooltip;

interface TooltipPayloadEntry {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
  payload?: { fill?: string; name?: string };
}

interface ChartTooltipContentProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
  className?: string;
}

export function ChartTooltipContent({
  active,
  payload,
  label,
  className,
}: ChartTooltipContentProps) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div
      className={cn(
        'rounded-[10px] border border-[#F9F4EE]/18 bg-[#0E2A20]/95 px-2.5 py-2 text-[11px] text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]',
        className,
      )}
    >
      {label ? <p className="mb-1 font-medium text-[#EFB748]">{label}</p> : null}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={`${entry.name ?? idx}`} className="flex items-center gap-2">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: entry.payload?.fill ?? entry.color ?? '#EFB748' }}
              aria-hidden="true"
            />
            <span className="text-[#F9F4EE]/80">{entry.name}:</span>
            <span className="font-semibold tabular-nums text-[#F9F4EE]">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export { ChartTooltip };
