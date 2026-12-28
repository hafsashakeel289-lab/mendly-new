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
      return <SiTelegram className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case 'whatsapp':
      return <SiWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case 'gmail':
      return <SiGmail className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case 'google-calendar':
      return (
        <SiGooglecalendar className="h-5 w-5 shrink-0" aria-hidden="true" />
      );
    case 'hubspot':
      return <SiHubspot className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case 'salesforce':
      return (
        <FaSalesforce className="h-5 w-auto shrink-0" aria-hidden="true" />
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
          className="inline-flex h-7 shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-1 text-[#F9F4EE]/70 transition-colors duration-200 hover:text-[#F9F4EE] focus-visible:text-[#F9F4EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
        >
          {icon}
          <span className="font-[family-name:var(--font-poppins)] text-[13px] font-medium leading-none tracking-[-0.01em]">
            {item.name}
          </span>
          {item.status === 'comingSoon' ? (
            <span className="text-[10px] font-semibold uppercase leading-none tracking-[0.08em] text-[#EFB748]/90">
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
 * Slim transparent tools marquee integrated at the bottom of the hero (64–72px high).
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
      aria-labelledby="integrations-heading"
      className="relative z-10 flex h-[68px] max-h-[72px] min-h-[64px] w-full shrink-0 flex-col items-center justify-center gap-1.5 border-t border-[#F9F4EE]/12 bg-transparent px-4 text-[#F9F4EE] [@media(max-height:799px)]:h-[64px]"
    >
      <TooltipProvider delayDuration={120}>
        <p
          id="integrations-heading"
          className="text-center text-[12px] font-medium uppercase leading-none tracking-[0.12em] text-[#F9F4EE]/76"
        >
          {title}
        </p>

        {prefersReduced ? (
          <div className="flex max-w-full items-center justify-center gap-x-6 overflow-x-auto px-2">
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
              className="p-0 [--duration:42s] [--gap:2.5rem] sm:[--gap:3.25rem]"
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
