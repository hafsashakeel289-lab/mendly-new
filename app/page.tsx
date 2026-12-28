import { AudienceSection } from '@/components/sections/audience-section';
import { BentoFeaturesSection } from '@/components/sections/bento-features-section';
import { ComputerSection } from '@/components/sections/computer-section';
import { ControlGateSection } from '@/components/sections/control-gate-section';
import { DayTimelineSection } from '@/components/sections/day-timeline-section';
import { FaqSection } from '@/components/sections/faq-section';
import { FinalCtaSection } from '@/components/sections/final-cta-section';
import { ConnectingThread } from '@/components/motion/connecting-thread';
import { HeroSection } from '@/components/sections/hero-section';
import { MendlyAgent } from '@/components/sections/mendly-agent';
import { PricingSection } from '@/components/sections/pricing-section';
import { ProblemSection } from '@/components/sections/problem-section';
import { SiteFooter } from '@/components/sections/site-footer';
import { SiteHeader } from '@/components/sections/site-header';
import { WorkflowSection } from '@/components/sections/workflow-section';
import { homeContent } from '@/content/home';
import { siteContent } from '@/content/site';
import { buildStructuredData } from '@/lib/seo';

export default function HomePage() {
  const structuredData = buildStructuredData();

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
          <HeroSection content={homeContent.hero} />
        </div>
        <div
          data-agent-state="listening"
          className="relative z-10 shadow-[0_-24px_64px_-24px_rgba(14,42,32,0.34)]"
        >
          <WorkflowSection content={homeContent.workflow} />
        </div>
        <div data-agent-state="thinking">
          <ProblemSection content={homeContent.problem} />
        </div>
        <div data-agent-state="drafting">
          <DayTimelineSection content={homeContent.dayTimeline} />
        </div>
        <div data-agent-state="locked">
          <ComputerSection content={homeContent.computer} />
        </div>
        <div data-agent-state="thinking">
          <BentoFeaturesSection content={homeContent.bentoFeatures} />
        </div>
        <div data-agent-state="waiting">
          <ControlGateSection content={homeContent.controlGate} />
        </div>
        <div data-agent-state="drafting">
          <AudienceSection content={homeContent.audience} />
        </div>
        <div data-agent-state="waiting">
          <PricingSection content={homeContent.pricing} />
        </div>
        <div data-agent-state="locked">
          <FaqSection content={homeContent.faq} />
        </div>
        <div data-agent-state="done">
          <FinalCtaSection content={homeContent.finalCta} />
        </div>
      </main>

      <SiteFooter site={siteContent} />
      <MendlyAgent />
    </>
  );
}
