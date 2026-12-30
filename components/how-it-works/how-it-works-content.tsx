'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import {
  gsap,
  registerGsapPlugins,
  useGSAP,
} from '@/components/motion/gsap-register';
import { AmbientStars } from '@/components/motion/kendal/ambient-stars';
import { CtaGlowSwell } from '@/components/motion/kendal/cta-glow-swell';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { HeroOrb } from '@/components/motion/kendal/hero-orb';
import { ScrubHeading } from '@/components/motion/kendal/scrub-heading';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { howItWorksPageContent as howItWorksContent } from '@/content/how-it-works-page';

export function HowItWorksContent() {
  const prefersReduced = useReducedMotion();
  const setupRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [litStep, setLitStep] = useState(0);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReduced || !setupRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const tween = gsap.fromTo(
          lineRef.current,
          { scaleY: 0.05 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: setupRef.current,
              start: 'top 68%',
              end: 'bottom 68%',
              scrub: 0.4,
              onUpdate: (self) => {
                const idx = Math.min(
                  howItWorksContent.setup.steps.length - 1,
                  Math.floor(self.progress * howItWorksContent.setup.steps.length),
                );
                setLitStep((prev) => (prev === idx ? prev : idx));
              },
            },
          },
        );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: setupRef, dependencies: [prefersReduced] },
  );

  return (
    <>
      {/* 6.1 Hero */}
      <section className="relative isolate overflow-x-clip bg-[#0E2A20] pb-20 pt-28 text-[#F9F4EE] sm:pb-24 sm:pt-32">
        <AmbientStars />
        <HeroOrb />
        <Container className="relative z-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={prefersReduced ? { duration: 0 } : { duration: 0.55, ease: 'easeOut' }}
            className="mx-auto max-w-3xl text-center"
          >
            <Eyebrow tone="dark">{howItWorksContent.hero.eyebrow}</Eyebrow>
            <Heading as="h1" size="display" tone="dark" className="mt-4">
              {howItWorksContent.hero.heading}
            </Heading>
            <p className="mx-auto mt-5 max-w-[48ch] text-[length:var(--text-body-lg)] text-[#F9F4EE]/82">
              {howItWorksContent.hero.subheading}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* 6.2 Setup — gold path draws downward & lights up each step */}
      <section ref={setupRef} className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
        <Container width="narrow">
          <ScrubHeading className="text-center">
            <Eyebrow tone="cream">{howItWorksContent.setup.eyebrow}</Eyebrow>
            <Heading as="h2" tone="cream" className="mt-2">
              {howItWorksContent.setup.heading}
            </Heading>
          </ScrubHeading>

          <div className="relative mt-12">
            <div aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-[2px] bg-[#0E2A20]/12" />
            <div
              ref={lineRef}
              aria-hidden="true"
              className="absolute bottom-6 left-[19px] top-6 w-[2px] origin-top bg-[#EFB748]"
              style={{ transform: prefersReduced ? 'scaleY(1)' : 'scaleY(0.15)' }}
            />

            <ol className="space-y-5">
              {howItWorksContent.setup.steps.map((step, idx) => {
                const isLit = prefersReduced || idx <= litStep;
                return (
                  <motion.li
                    key={step.index}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }
                    }
                    className="relative pl-14"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors duration-300 ${
                        isLit
                          ? 'border-[#EFB748] bg-[#EFB748] text-[#0E2A20]'
                          : 'border-[#0E2A20]/20 bg-[#FFFFFF] text-[#224F3B]'
                      }`}
                    >
                      {step.index}
                    </span>

                    <GlowCard
                      radiusClass="rounded-[20px]"
                      className={`border transition-colors duration-300 ${
                        isLit
                          ? 'border-[#EFB748]/60 bg-[#FFFFFF] shadow-[var(--shadow-soft-md)]'
                          : 'border-[#0E2A20]/12 bg-[#FFFFFF]/85 shadow-[var(--shadow-soft-sm)]'
                      }`}
                    >
                      <div className="p-6">
                        <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#224F3B]">{step.detail}</p>
                      </div>
                    </GlowCard>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </Container>
      </section>

      {/* 6.3 Try asking */}
      <section className="relative isolate overflow-hidden bg-[#0E2A20] py-[var(--spacing-section-md)] text-[#F9F4EE]">
        <AmbientStars />
        <Container width="narrow" className="relative z-10">
          <ScrubHeading className="text-center">
            <Eyebrow tone="dark">{howItWorksContent.tryAsking.eyebrow}</Eyebrow>
            <Heading as="h2" tone="dark" className="mt-2">
              {howItWorksContent.tryAsking.heading}
            </Heading>
          </ScrubHeading>

          <Tabs defaultValue="listings" className="mt-10">
            <TabsList className="grid w-full grid-cols-2 rounded-[18px] bg-[#123326] p-1.5 sm:grid-cols-4">
              {howItWorksContent.tryAsking.tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="rounded-[12px] text-[#DCE5DA] data-[state=active]:bg-[#EFB748] data-[state=active]:text-[#0E2A20]"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {howItWorksContent.tryAsking.tabs.map((tab) => (
              <TabsContent
                key={tab.id}
                value={tab.id}
                className="mt-5 rounded-[24px] border border-[#F9F4EE]/15 bg-[#123326] p-6 text-[#F9F4EE] sm:p-8"
              >
                <div className="mb-4 flex items-center justify-between gap-2 text-xs text-[#DCE5DA]/75">
                  <span>{howItWorksContent.tryAsking.exampleLabel}</span>
                  {tab.badge ? (
                    <span className="rounded-full border border-[#EFB748]/45 px-2.5 py-0.5 text-[#EFB748]">
                      {tab.badge}
                    </span>
                  ) : null}
                </div>

                <div className="space-y-4">
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={prefersReduced ? { duration: 0 } : { duration: 0.3 }}
                    className="ml-auto max-w-[85%] rounded-[16px] rounded-tr-[4px] bg-[#224F3B] p-4"
                  >
                    <p className="text-[11px] text-[#DCE5DA]/70">{howItWorksContent.tryAsking.youLabel}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#F9F4EE]">{tab.prompt}</p>
                  </motion.div>

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={prefersReduced ? { duration: 0 } : { duration: 0.35, delay: 0.14 }}
                    className="max-w-[85%] rounded-[16px] rounded-tl-[4px] border border-[#F9F4EE]/15 bg-[#0E2A20] p-4"
                  >
                    <p className="text-[11px] text-[#EFB748]">{howItWorksContent.tryAsking.mendlyLabel}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#DCE5DA]/90">{tab.reply}</p>
                  </motion.div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Container>
      </section>

      {/* 6.4 What needs your approval — two columns with a gate */}
      <section className="bg-[#DCE5DA] py-[var(--spacing-section-md)] text-[#0E2A20]">
        <Container>
          <ScrubHeading className="mx-auto max-w-2xl text-center">
            <Eyebrow tone="cream">{howItWorksContent.approval.eyebrow}</Eyebrow>
            <Heading as="h2" tone="cream" className="mt-2">
              {howItWorksContent.approval.heading}
            </Heading>
          </ScrubHeading>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
            <GlowCard className="border border-[#0E2A20]/12 bg-[#FFFFFF] p-7 shadow-[var(--shadow-soft-sm)]">
              <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
                {howItWorksContent.approval.prepareHeading}
              </h3>
              <ul className="mt-5 space-y-3">
                {howItWorksContent.approval.prepareItems.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-[#224F3B]">
                    <Check className="h-4 w-4 text-[#224F3B]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>

            <div className="flex flex-col items-center justify-center gap-2 py-2">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#EFB748] bg-[#0E2A20] text-[#EFB748] shadow-[var(--shadow-soft-md)]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-[#0E2A20]">
                {howItWorksContent.approval.gateLabel}
              </span>
            </div>

            <GlowCard className="border border-[#EFB748]/55 bg-[#0E2A20] p-7 text-[#F9F4EE] shadow-[var(--shadow-soft-dark)]">
              <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#EFB748]">
                {howItWorksContent.approval.approveHeading}
              </h3>
              <ul className="mt-5 space-y-3">
                {howItWorksContent.approval.approveItems.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-[#DCE5DA]">
                    <Check className="h-4 w-4 text-[#EFB748]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </div>
        </Container>
      </section>

      {/* 6.5 Call to action */}
      <section className="relative isolate overflow-hidden bg-[#0E2A20] py-[var(--spacing-section-lg)] text-[#F9F4EE]">
        <AmbientStars />
        <CtaGlowSwell />
        <Container width="narrow" className="relative z-10 text-center">
          <ScrubHeading>
            <Heading as="h2" tone="dark">
              {howItWorksContent.cta.heading}
            </Heading>
          </ScrubHeading>
          <div className="mt-8">
            <Button asChild variant="primary" size="lg" className="rounded-full px-8">
              <Link href={howItWorksContent.cta.buttonHref}>
                {howItWorksContent.cta.buttonLabel}
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}