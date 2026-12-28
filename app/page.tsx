import fs from 'node:fs';
import path from 'node:path';
import { ConnectingThread } from '@/components/motion/connecting-thread';
import { ClientsStrip } from '@/components/sections/clients-strip';
import { DayTimelineSection } from '@/components/sections/day-timeline-section';
import { FinalCtaSection } from '@/components/sections/final-cta-section';
import { GroupedFaqSection } from '@/components/sections/grouped-faq-section';
import { HeroSection } from '@/components/sections/hero-section';
import { IntegrationsStrip } from '@/components/sections/integrations-strip';
import { LiveDemoSection } from '@/components/sections/live-demo-section';
import { MendlyAgent } from '@/components/sections/mendly-agent';
import { PlansSection } from '@/components/sections/plans-section';
import { ProblemSection } from '@/components/sections/problem-section';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { TimeCalculatorSection } from '@/components/sections/time-calculator-section';
import { TrustRowsSection } from '@/components/sections/trust-rows-section';
import { WhatYouGainSection } from '@/components/sections/what-you-gain-section';
import { WorkflowSection } from '@/components/sections/workflow-section';
import { clientsContent } from '@/content/clients';
import { demoContent } from '@/content/demo';
import { homeContent } from '@/content/home';
import {
  finalCtaUpdatedContent,
  homeTrustContent,
  timeCalculatorContent,
  whatYouGainContent,
} from '@/content/home-sections';
import { integrationsContent } from '@/content/integrations';
import { pricingContent } from '@/content/pricing';
import { siteContent } from '@/content/site';
import { getGroupedFaqItems } from '@/lib/faq-items';
import { buildStructuredData } from '@/lib/seo';

const HERO_IMAGE_EXTENSIONS = /\.(jpe?g|png|webp|avif)$/i;

function getHeroPhotos(): string[] {
  const heroDir = path.join(process.cwd(), 'public', 'hero');
  if (!fs.existsSync(heroDir)) {
    return [];
  }
  return fs
    .readdirSync(heroDir)
    .filter((file) => HERO_IMAGE_EXTENSIONS.test(file))
    .sort()
    .map((file) => `/hero/${file}`);
}

export default function HomePage() {
  const structuredData = buildStructuredData();
  const heroPhotos = getHeroPhotos();
  const groupedFaqs = getGroupedFaqItems();

  return (
    <>
      {structuredData.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}

      <SiteHeader brandName={siteContent.brand.name} nav={siteContent.nav} />

      <main id="main-content" tabIndex={-1} className="relative outline-none">
        <ConnectingThread />
        <div data-agent-state="hello" className="relative z-0">
          <HeroSection
            content={homeContent.hero}
            heroPhotos={heroPhotos}
            leadSources={siteContent.leadSources}
          />
        </div>
        <div data-agent-state="thinking" className="relative z-10">
          <LiveDemoSection content={demoContent} />
        </div>
        <div className="relative z-10">
          <IntegrationsStrip content={integrationsContent} />
          <ClientsStrip content={clientsContent} />
        </div>
        <div
          data-agent-state="listening"
          className="relative z-10 shadow-[0_-24px_64px_-24px_rgba(14,42,32,0.34)]"
        >
          <WorkflowSection content={homeContent.workflow} />
        </div>
        <div data-agent-state="thinking" className="relative z-10">
          <ProblemSection content={homeContent.problem} />
        </div>
        <div data-agent-state="drafting" className="relative z-10">
          <DayTimelineSection content={homeContent.dayTimeline} />
        </div>
        <div data-agent-state="waiting" className="relative z-10">
          <PlansSection content={pricingContent} />
        </div>
        <div data-agent-state="drafting" className="relative z-10">
          <WhatYouGainSection content={whatYouGainContent} />
        </div>
        <div data-agent-state="thinking" className="relative z-10">
          <TimeCalculatorSection
            content={timeCalculatorContent}
            plans={pricingContent.plans}
          />
        </div>
        <div data-agent-state="locked" className="relative z-10">
          <TrustRowsSection content={homeTrustContent} />
        </div>
        <div data-agent-state="locked" className="relative z-10">
          <GroupedFaqSection
            eyebrow={homeContent.faq.eyebrow}
            heading={homeContent.faq.heading}
            subheading={homeContent.faq.subheading}
            items={groupedFaqs}
          />
        </div>
        <div data-agent-state="done" className="relative z-10">
          <FinalCtaSection content={finalCtaUpdatedContent} />
        </div>
      </main>

      <SiteFooter site={siteContent} />
      <MendlyAgent />
    </>
  );
}
