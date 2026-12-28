import fs from 'node:fs';
import path from 'node:path';
import { ConnectingThread } from '@/components/motion/connecting-thread';
import { ClientsStrip } from '@/components/sections/clients-strip';
import { DayTimelineSection } from '@/components/sections/day-timeline-section';
import { FinalCtaSection } from '@/components/sections/final-cta-section';
import { HomeFaqSection } from '@/components/sections/home-faq-section';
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
import { HowItWorksWave } from '@/components/sections/how-it-works-wave';
import { clientsContent } from '@/content/clients';
import { demoContent } from '@/content/demo';
import { homeContent } from '@/content/home';
import {
  finalCtaUpdatedContent,
  homeFaqContent,
  homeTrustContent,
  timeCalculatorContent,
  whatYouGainContent,
} from '@/content/home-sections';
import { howItWorksWaveContent } from '@/content/how-it-works';
import { integrationsContent } from '@/content/integrations';
import { pricingContent } from '@/content/pricing';
import { siteContent } from '@/content/site';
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
        <div className="relative z-10">
          <IntegrationsStrip content={integrationsContent} />
        </div>
        <div data-agent-state="thinking" className="relative z-10">
          <LiveDemoSection content={demoContent} />
        </div>
        <div className="relative z-10">
          <ClientsStrip content={clientsContent} />
        </div>
        <div
          data-agent-state="listening"
          className="relative z-10 shadow-[0_-24px_64px_-24px_rgba(14,42,32,0.34)]"
        >
          <HowItWorksWave content={howItWorksWaveContent} />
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
          <HomeFaqSection content={homeFaqContent} />
        </div>
        <div data-agent-state="done" className="relative z-[35]">
          <FinalCtaSection content={finalCtaUpdatedContent} />
        </div>
      </main>

      <SiteFooter site={siteContent} />
      <MendlyAgent />
    </>
  );
}
