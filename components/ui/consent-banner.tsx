'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const CONSENT_KEY = 'mendly_analytics_consent';

/**
 * Renders only when cookie-based analytics are explicitly enabled via
 * NEXT_PUBLIC_ANALYTICS_USES_COOKIES=true. Cookie-free Plausible needs no banner.
 */
export function ConsentBanner() {
  const usesCookies = process.env.NEXT_PUBLIC_ANALYTICS_USES_COOKIES === 'true';
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!usesCookies) return;
    const rafId = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem(CONSENT_KEY);
        if (!stored) setOpen(true);
      } catch {
        setOpen(true);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [usesCookies]);

  if (!usesCookies || !open) return null;

  const choose = (value: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Ignore storage errors
    }
    setOpen(false);
  };

  return (
    <aside
      role="dialog"
      aria-label="Analytics consent"
      className="fixed bottom-4 left-4 z-50 max-w-sm rounded-[20px] border border-[#F9F4EE]/20 bg-[#0E2A20] p-5 text-sm text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]"
    >
      <p className="leading-relaxed text-[#F9F4EE]/90">
        We use optional analytics to understand which pages are helpful. No personal data is shared.
      </p>
      <div className="mt-4 flex gap-2">
        <Button
          type="button"
          variant="primary"
          size="sm"
          className="rounded-full"
          onClick={() => choose('accepted')}
        >
          Allow
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full border-[#F9F4EE]/30 text-[#F9F4EE]"
          onClick={() => choose('declined')}
        >
          Decline
        </Button>
      </div>
    </aside>
  );
}
