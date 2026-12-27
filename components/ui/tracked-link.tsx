'use client';

import Link, { type LinkProps } from 'next/link';
import type { ReactNode } from 'react';
import {
  trackEvent,
  type AnalyticsEventName,
  type AnalyticsProps,
} from '@/lib/analytics';

interface TrackedLinkProps extends LinkProps {
  event: AnalyticsEventName;
  eventProps?: AnalyticsProps;
  className?: string;
  children: ReactNode;
}

export function TrackedLink({
  event,
  eventProps,
  className,
  children,
  onClick,
  ...props
}: TrackedLinkProps) {
  return (
    <Link
      {...props}
      className={className}
      onClick={(e) => {
        trackEvent(event, eventProps);
        onClick?.(e);
      }}
    >
      {children}
    </Link>
  );
}
