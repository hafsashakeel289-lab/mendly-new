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
      return (
        <SiTelegram
          className="h-6 w-6 shrink-0 sm:h-8 sm:w-8"
          aria-hidden="true"
        />
      );
    case 'whatsapp':
      return (
        <SiWhatsapp
          className="h-6 w-6 shrink-0 sm:h-8 sm:w-8"
          aria-hidden="true"
        />
      );
    case 'gmail':
      return (
        <SiGmail
          className="h-6 w-6 shrink-0 sm:h-8 sm:w-8"
          aria-hidden="true"
        />
      );
    case 'google-calendar':
      return (
        <SiGooglecalendar
          className="h-6 w-6 shrink-0 sm:h-8 sm:w-8"
          aria-hidden="true"
        />
      );
    case 'hubspot':
      return (
        <SiHubspot
          className="h-6 w-6 shrink-0 sm:h-8 sm:w-8"
          aria-hidden="true"
        />
      );
    case 'salesforce':
      return (
        <FaSalesforce
          className="h-6 w-auto shrink-0 sm:h-8 sm:w-auto"
          aria-hidden="true"
        />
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
          className="inline-flex h-10 shrink-0 items-center gap-3 whitespace-nowrap rounded-md px-1 text-[#F9F4EE]/70 transition-colors duration-200 hover:text-[#F9F4EE] focus-visible:text-[#F9F4EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
        >
          {icon}
          <span className="font-[family-name:var(--font-poppins)] text-[16px] font-medium leading-none tracking-[-0.01em] sm:text-[20px]">
            {item.name}
          </span>
          {item.status === 'comingSoon' ? (
            <span className="text-[11px] font-semibold uppercase leading-none tracking-[0.08em] text-[#EFB748]/90 sm:text-[14px]">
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

/**
 * Seamless transparent tools marquee placed below the hero SMS note.
 * No pause button; pauses on hover and stays still under prefers-reduced-motion.
 */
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
    <div
      id="integrations"
      aria-label={title}
      className="relative z-10 flex w-full shrink-0 flex-col items-center justify-center bg-transparent px-4 text-[#F9F4EE]"
    >
      <TooltipProvider delayDuration={120}>
        {prefersReduced ? (
          <div className="flex max-w-full items-center justify-center gap-x-[48px] overflow-x-auto px-2 sm:gap-x-[88px]">
            {visibleItems.map((item) => (
              <IntegrationMark
                key={item.id}
                item={item}
                soonLabel={content.soonLabel}
              />
            ))}
          </div>
        ) : (
          <div
            className="relative mx-auto w-full max-w-[1440px] overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }}
          >
            <Marquee
              pauseOnHover
              repeat={4}
              className="p-0 [--duration:42s] [--gap:48px] sm:[--gap:88px]"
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
    </div>
  );
}
