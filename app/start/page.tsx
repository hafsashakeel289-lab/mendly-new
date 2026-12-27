import type { Metadata } from 'next';
import Link from 'next/link';
import { StartTrialForm } from '@/components/sections/start-trial-form';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { MendlyLogo } from '@/components/ui/logo';
import { startContent, type TrialPlan } from '@/content/start';
import { isValidSafeHttpUrl } from '@/lib/validation/trial-lead';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: startContent.seo.title,
  description: startContent.seo.description,
  robots: {
    index: true,
    follow: true,
  },
};

function resolvePlan(raw: string | string[] | undefined): TrialPlan {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const normalized = value?.trim().toLowerCase();
  if (
    normalized === 'assistant' ||
    normalized === 'growth' ||
    normalized === 'team'
  ) {
    return normalized;
  }
  return 'growth';
}

function readSingleParam(raw: string | string[] | undefined): string | undefined {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const trimmed = value?.trim().slice(0, 120);
  return trimmed && trimmed.length > 0 ? trimmed : undefined;
}

interface StartPageProps {
  searchParams: Promise<{
    plan?: string | string[];
    utm_source?: string | string[];
    utm_medium?: string | string[];
    utm_campaign?: string | string[];
  }>;
}

export default async function StartPage({ searchParams }: StartPageProps) {
  const params = await searchParams;
  const initialPlan = resolvePlan(params.plan);
  const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY?.trim() ?? '';
  const bookingUrlRaw = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  const initialBookingUrl = isValidSafeHttpUrl(bookingUrlRaw)
    ? bookingUrlRaw
    : null;

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-[#0E2A20] text-[#F9F4EE]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(620px circle at 50% 10%, rgba(239, 183, 72, 0.14), rgba(34, 79, 59, 0.34) 44%, transparent 74%)',
        }}
      />

      {/* Logo-only header — no main navigation */}
      <header className="py-7 sm:py-9">
        <Container className="flex items-center justify-center">
          <Link
            href="/"
            aria-label="Mendly home"
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
          >
            <MendlyLogo variant="light" height={28} />
          </Link>
        </Container>
      </header>

      <main id="main-content" tabIndex={-1} className="pb-20 pt-2 outline-none sm:pb-24 sm:pt-4">
        <Container>
          <div className="mx-auto max-w-xl">
            <div className="mb-9 text-center sm:mb-11">
              <Eyebrow tone="dark">{startContent.eyebrow}</Eyebrow>
              <Heading as="h1" size="h1" tone="dark" className="mt-3">
                {startContent.heading}
              </Heading>
              <p className="mx-auto mt-4 max-w-[44ch] text-[length:var(--text-body-lg)] leading-relaxed text-[#F9F4EE]/82">
                {startContent.subheading}
              </p>
            </div>

            <StartTrialForm
              initialPlan={initialPlan}
              turnstileSiteKey={turnstileSiteKey}
              initialBookingUrl={initialBookingUrl}
              utmSource={readSingleParam(params.utm_source)}
              utmMedium={readSingleParam(params.utm_medium)}
              utmCampaign={readSingleParam(params.utm_campaign)}
            />
          </div>
        </Container>
      </main>
    </div>
  );
}
