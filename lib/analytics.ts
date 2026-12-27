export type AnalyticsEventName =
  | 'cta_click'
  | 'plan_select'
  | 'trial_start'
  | 'trial_submit'
  | 'booking_click';

const ALLOWED_KEYS = new Set(['plan', 'location', 'channel', 'status', 'topic']);

export type AnalyticsProps = Record<string, string | number | boolean | undefined>;

/**
 * Strips any unexpected or personal data keys (email, name, phone, message, etc.)
 * before dispatching privacy-friendly events.
 */
export function sanitizeAnalyticsProps(props?: AnalyticsProps): Record<string, string | number | boolean> {
  if (!props) return {};
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) {
    if (!ALLOWED_KEYS.has(key) || value === undefined) continue;
    if (typeof value === 'string') {
      clean[key] = value.slice(0, 64);
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      clean[key] = value;
    }
  }
  return clean;
}

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string | number | boolean> },
    ) => void;
  }
}

export function trackEvent(eventName: AnalyticsEventName, props?: AnalyticsProps): void {
  if (typeof window === 'undefined') return;
  const usesCookies = process.env.NEXT_PUBLIC_ANALYTICS_USES_COOKIES === 'true';
  if (usesCookies) {
    try {
      if (window.localStorage.getItem('mendly_analytics_consent') !== 'accepted') {
        return;
      }
    } catch {
      return;
    }
  }

  const safeProps = sanitizeAnalyticsProps(props);
  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props: safeProps });
  }
}
