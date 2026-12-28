'use client';

import { FaSalesforce } from 'react-icons/fa6';
import {
  SiGmail,
  SiGooglecalendar,
  SiHubspot,
  SiTelegram,
  SiWhatsapp,
} from 'react-icons/si';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Container } from '@/components/ui/container';
import { Marquee } from '@/components/ui/marquee';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type {
  IntegrationItem,
  IntegrationLogoKey,
  IntegrationsContent,
} from '@/content/integrations';

interface IntegrationsStripProps {
  content: IntegrationsContent;
}

function renderIntegrationLogo(logo: IntegrationLogoKey) {
  switch (logo) {
    case 'telegram':
      return <SiTelegram className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" aria-hidden="true" />;
    case 'whatsapp':
      return <SiWhatsapp className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" aria-hidden="true" />;
    case 'gmail':
      return <SiGmail className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" aria-hidden="true" />;
    case 'google-calendar':
      return (
        <SiGooglecalendar className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" aria-hidden="true" />
      );
    case 'hubspot':
      return <SiHubspot className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" aria-hidden="true" />;
    case 'salesforce':
      return (
        <FaSalesforce className="h-8 w-auto shrink-0 sm:h-9" aria-hidden="true" />
      );
    case 'pipedrive':
      // Official Pipedrive icon is not included in react-icons; rendered as text only.
      return null;
  }
}

function IntegrationMark({
  item,
  soonLabel,
}: {
  item: IntegrationItem;
  soonLabel: string;
}) {
  const icon = renderIntegrationLogo(item.logo);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className="inline-flex h-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md px-1 text-[#F9F4EE]/55 transition-colors duration-200 hover:text-[#F9F4EE] focus-visible:text-[#F9F4EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
        >
          {icon}
          <span className="font-[family-name:var(--font-poppins)] text-base font-medium tracking-[-0.01em]">
            {item.name}
          </span>
          {item.status === 'comingSoon' ? (
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#EFB748]/85">
              {soonLabel}
            </span>
          ) : null}
        </button>
      </TooltipTrigger>
      <TooltipContent side="top">
        {item.status === 'comingSoon'
          ? `${item.plans} · Coming soon`
          : item.plans}
      </TooltipContent>
    </Tooltip>
  );
}

export function IntegrationsStrip({ content }: IntegrationsStripProps) {
  const prefersReduced = useReducedMotion();

  const visibleItems = content.items.filter((item) => item.status !== 'hidden');
  if (visibleItems.length === 0) {
    return null;
  }

  const hasComingSoon = visibleItems.some(
    (item) => item.status === 'comingSoon',
  );
  const title = hasComingSoon ? content.titleComingSoon : content.titleLive;

  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="relative z-10 border-y border-[#F9F4EE]/10 bg-[#0A1F17] py-14 text-[#F9F4EE] sm:py-16"
    >
      <TooltipProvider delayDuration={120}>
        <Container>
          <div className="mb-8 flex flex-col items-center justify-center gap-3 sm:mb-10">
            <h2
              id="integrations-heading"
              className="text-center text-xs font-medium uppercase tracking-[0.14em] text-[#F9F4EE]/72"
            >
              {title}
            </h2>
          </div>
        </Container>

        {prefersReduced ? (
          <Container>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
              {visibleItems.map((item) => (
                <IntegrationMark
                  key={item.id}
                  item={item}
                  soonLabel={content.soonLabel}
                />
              ))}
            </div>
          </Container>
        ) : (
          <div className="relative mx-auto max-w-[1920px] overflow-hidden">
            {/* Soft left and right edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0A1F17] to-transparent sm:w-28"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0A1F17] to-transparent sm:w-28"
            />

            <Marquee
              pauseOnHover
              repeat={3}
              className="p-0 [--duration:40s] [--gap:3.25rem] sm:[--gap:4rem]"
            >
              {visibleItems.map((item) => (
                <IntegrationMark
                  key={item.id}
                  item={item}
                  soonLabel={content.soonLabel}
                />
              ))}
            </Marquee>
          </div>
        )}
      </TooltipProvider>
    </section>
  );
}
