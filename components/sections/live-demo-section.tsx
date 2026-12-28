'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Mic, Pause, Play, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { NumberTicker } from '@/components/ui/number-ticker';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { DemoContent, DemoSceneId } from '@/content/demo';

interface LiveDemoSectionProps {
  content: DemoContent;
}

type ScenePhase = 'me' | 'typing' | 'reply' | 'approve' | 'update';

const SCENE_DURATION_MS = 6200;

const WAVEFORM_BARS = [35, 68, 92, 54, 84, 46, 72, 95, 60, 42, 76, 48];

const DynamicDemoCharts = dynamic(
  () => import('./demo-charts').then((mod) => mod.DemoCharts),
  {
    ssr: false,
    loading: () => (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" aria-hidden="true">
        <div className="h-[186px] rounded-[16px] border border-[#F9F4EE]/12 bg-[#123326]/70" />
        <div className="h-[186px] rounded-[16px] border border-[#F9F4EE]/12 bg-[#123326]/70" />
      </div>
    ),
  },
);

function StatValue({
  value,
  reducedMotion,
}: {
  value: number;
  reducedMotion: boolean;
}) {
  if (reducedMotion) {
    return (
      <span className="inline-block tabular-nums tracking-tight text-[#F9F4EE]">
        {value}
      </span>
    );
  }
  return (
    <NumberTicker
      value={value}
      startValue={value}
      className="tracking-tight text-[#F9F4EE] dark:text-[#F9F4EE]"
    />
  );
}

export function LiveDemoSection({ content }: LiveDemoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState<ScenePhase>('update');
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [beamKey, setBeamKey] = useState(0);

  const timersRef = useRef<number[]>([]);
  const advanceTimerRef = useRef<number | null>(null);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  // Start observing visibility (starts when 40% visible; pauses when off screen)
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          setHasEntered(true);
        }
      },
      { threshold: [0, 0.15, 0.4, 0.6] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isRunning =
    !prefersReduced && hasEntered && inView && autoplay && !hovered && !focused;

  // Orchestrate beat sequence inside the active scene when autoplay is running
  useEffect(() => {
    clearScheduled();

    if (prefersReduced || !isRunning) {
      return;
    }

    const scene = content.scenes[activeIndex];
    const startId = window.setTimeout(() => {
      setPhase('me');

      const t1 = window.setTimeout(() => {
        setPhase('typing');
      }, 550);

      const t2 = window.setTimeout(() => {
        setPhase('reply');
      }, 1350);

      if (scene?.id === 'follow-up') {
        const t3 = window.setTimeout(() => {
          setPhase('approve');
        }, 2450);

        const t4 = window.setTimeout(() => {
          setBeamKey((k) => k + 1);
          setPhase('update');
        }, 2800);

        timersRef.current.push(t1, t2, t3, t4);
      } else {
        const t3 = window.setTimeout(() => {
          setBeamKey((k) => k + 1);
          setPhase('update');
        }, 1950);

        timersRef.current.push(t1, t2, t3);
      }

      advanceTimerRef.current = window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % content.scenes.length);
      }, SCENE_DURATION_MS);
    }, 0);

    timersRef.current.push(startId);

    return clearScheduled;
  }, [activeIndex, isRunning, prefersReduced, content.scenes, clearScheduled]);

  const handleTabChange = (value: string) => {
    const idx = content.scenes.findIndex((s) => s.id === (value as DemoSceneId));
    if (idx === -1) return;
    clearScheduled();
    setAutoplay(false);
    setActiveIndex(idx);
    setPhase('update');
    if (!prefersReduced) {
      setBeamKey((k) => k + 1);
    }
  };

  const togglePlay = () => {
    if (prefersReduced) {
      return;
    }
    setHasEntered(true);
    setAutoplay((prev) => !prev);
  };

  const scene = content.scenes[activeIndex] ?? content.scenes[0];
  const effectivePhase: ScenePhase =
    prefersReduced || !isRunning ? 'update' : phase;

  const showTyping = effectivePhase === 'typing';
  const showReply =
    effectivePhase === 'reply' ||
    effectivePhase === 'approve' ||
    effectivePhase === 'update';
  const showApproved =
    scene.id === 'follow-up' &&
    (effectivePhase === 'approve' || effectivePhase === 'update');
  const dashboardActive = effectivePhase === 'update';

  // Cumulative data state across the 4-scene story with clean reset at Scene 1:
  // Scene 1: base (12 / 3 / 5 / 2, New 5, Fri 2, Added 0)
  // Scene 2: Omar added once dashboard updates (13 / 3 / 5 / 2, New 6, Fri 3, Added 1)
  // Scene 3: starts with Omar, Follow-ups 5 -> 4 once Approved
  // Scene 4: keeps Omar + approved follow-up (13 / 3 / 4 / 2, New 6, Fri 3, Added 1), highlights charts & lifts Website slice
  const hasOmar =
    activeIndex === 2 ||
    activeIndex === 3 ||
    (activeIndex === 1 && dashboardActive);
  const hasFollowUpSent =
    activeIndex === 3 || (activeIndex === 2 && dashboardActive);
  const glowStats = activeIndex === 0 && dashboardActive;
  const showFloatingCard = activeIndex === 0 && dashboardActive;
  const highlightReport = activeIndex === 3 && dashboardActive;

  const stats = {
    newLeads: hasOmar
      ? content.dashboard.baseStats.newLeads + 1
      : content.dashboard.baseStats.newLeads,
    hotLeads: content.dashboard.baseStats.hotLeads,
    followUps: hasFollowUpSent
      ? content.dashboard.baseStats.followUps - 1
      : content.dashboard.baseStats.followUps,
    dealsClosing: content.dashboard.baseStats.dealsClosing,
  };

  return (
    <section
      ref={sectionRef}
      id="live-demo"
      aria-labelledby="live-demo-heading"
      className="relative isolate z-10 overflow-x-clip bg-[#0E2A20] py-[var(--spacing-section-md)] text-[#F9F4EE]"
    >
      {/* Soft ambient forest glow behind the glass frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(720px circle at 50% 42%, rgba(34, 79, 59, 0.42), transparent 68%), radial-gradient(460px circle at 76% 62%, rgba(239, 183, 72, 0.08), transparent 70%)',
        }}
      />

      <Container>
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[13px] font-medium tracking-[0.01em] text-[#EFB748]">
            {content.sampleLabel}
          </p>
          <h2
            id="live-demo-heading"
            className="mt-3 font-[family-name:var(--font-poppins)] text-[length:var(--text-h2)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F9F4EE] [text-wrap:balance]"
          >
            {content.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-[length:var(--text-body-lg)] leading-[1.6] text-[#F9F4EE]/78">
            {content.subtitle}
          </p>
        </div>

        {/* Interactive glass frame */}
        <div
          className="relative mt-10 rounded-[24px] border border-[#F9F4EE]/16 bg-[#0F2F23]/75 p-3 shadow-[0_28px_72px_-24px_rgba(4,14,10,0.65)] backdrop-blur-xl sm:p-4 lg:p-5"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
        >
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-5">
            {/* Gold light beam connector (horizontal on desktop, vertical on mobile) */}
            {beamKey > 0 && !prefersReduced ? (
              <>
                <motion.span
                  key={`beam-h-${beamKey}`}
                  aria-hidden="true"
                  initial={{ x: '-40%', opacity: 0 }}
                  animate={{ x: '220%', opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-[34%] top-1/2 z-30 hidden h-[2px] w-16 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#EFB748] to-transparent shadow-[0_0_12px_rgba(239,183,72,0.9)] lg:block"
                />
                <motion.span
                  key={`beam-v-${beamKey}`}
                  aria-hidden="true"
                  initial={{ y: '-20%', opacity: 0 }}
                  animate={{ y: '180%', opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-1/2 top-[340px] z-30 h-10 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-transparent via-[#EFB748] to-transparent shadow-[0_0_12px_rgba(239,183,72,0.9)] lg:hidden"
                />
              </>
            ) : null}

            {/* Left panel: Chat (35% on desktop, top on mobile, fixed height to prevent jump) */}
            <div className="flex h-[356px] w-full flex-col overflow-hidden rounded-[18px] border border-[#F9F4EE]/12 bg-[#0B2219]/90 lg:h-[560px] lg:w-[35%] lg:shrink-0">
              {/* Neutral Mendly chat header (no WhatsApp logo or design) */}
              <div className="flex items-center justify-between gap-2 border-b border-[#F9F4EE]/10 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EFB748]/40 bg-[#14362A] text-[#EFB748]"
                    aria-hidden="true"
                  >
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold leading-tight text-[#F9F4EE]">
                      {content.chat.name}
                    </p>
                    <p className="truncate text-[11px] leading-tight text-[#DCE5DA]/72">
                      {content.chat.subtitle}
                    </p>
                  </div>
                </div>
                <Badge
                  variant="goldOutline"
                  className="shrink-0 px-2 py-0.5 text-[10px]"
                >
                  {content.chat.channelBadge}
                </Badge>
              </div>

              {/* Chat transcript */}
              <div
                className="flex flex-1 flex-col justify-start gap-3 overflow-y-auto px-4 py-4"
                aria-live="polite"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scene.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="flex flex-col gap-3"
                  >
                    {/* My message */}
                    <div className="flex flex-col items-end">
                      <span className="mb-1 text-[10px] font-medium text-[#DCE5DA]/65">
                        {content.chat.meLabel}
                      </span>
                      <div className="max-w-[90%] rounded-[16px] rounded-tr-[4px] bg-[#224F3B] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#F9F4EE]">
                        {scene.hasVoiceWaveform ? (
                          <div className="mb-2 flex items-center gap-2 border-b border-[#F9F4EE]/12 pb-2">
                            <span
                              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFB748] text-[#0E2A20]"
                              aria-hidden="true"
                            >
                              <Mic className="h-3 w-3" />
                            </span>
                            <div
                              className="flex h-5 flex-1 items-center gap-[3px]"
                              aria-hidden="true"
                            >
                              {WAVEFORM_BARS.map((height, idx) => (
                                <span
                                  key={idx}
                                  className="w-[3px] rounded-full bg-[#EFB748]/85"
                                  style={{ height: `${height}%` }}
                                />
                              ))}
                            </div>
                            <span className="text-[10px] tabular-nums text-[#DCE5DA]/75">
                              {content.chat.voiceLabel}
                            </span>
                          </div>
                        ) : null}
                        <p>{scene.userMessage}</p>
                      </div>
                    </div>

                    {/* Typing indicator (0.8s beat) */}
                    {showTyping ? (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col items-start"
                        aria-label={content.chat.typingLabel}
                      >
                        <span className="mb-1 text-[10px] font-medium text-[#EFB748]">
                          {content.chat.mendlyLabel}
                        </span>
                        <div className="inline-flex items-center gap-1.5 rounded-[16px] rounded-tl-[4px] border border-[#F9F4EE]/12 bg-[#123326] px-4 py-3">
                          {[0, 1, 2].map((dot) => (
                            <motion.span
                              key={dot}
                              animate={{ opacity: [0.35, 1, 0.35] }}
                              transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                delay: dot * 0.16,
                                ease: 'easeInOut',
                              }}
                              className="h-1.5 w-1.5 rounded-full bg-[#EFB748]"
                            />
                          ))}
                        </div>
                      </motion.div>
                    ) : null}

                    {/* Mendly reply */}
                    {showReply ? (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                        }
                        className="flex flex-col items-start"
                      >
                        <span className="mb-1 text-[10px] font-medium text-[#EFB748]">
                          {content.chat.mendlyLabel}
                        </span>
                        <div className="w-full max-w-[95%] rounded-[16px] rounded-tl-[4px] border border-[#F9F4EE]/14 bg-[#123326] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#F9F4EE]">
                          <p>{scene.mendlyReply}</p>

                          {/* Scene 3 interactive draft card */}
                          {scene.draftPreview ? (
                            <div className="mt-2.5 rounded-[12px] border border-[#F9F4EE]/12 bg-[#0E2A20] p-2.5">
                              <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#EFB748]">
                                Draft to {scene.draftPreview.recipient}
                              </p>
                              <p className="mt-1 text-[12px] leading-snug text-[#F9F4EE]/88">
                                {scene.draftPreview.body}
                              </p>
                              <div className="mt-2.5 flex items-center gap-2">
                                <span
                                  className={`inline-flex h-7 items-center gap-1 rounded-full px-3 text-[11px] font-semibold transition-transform duration-200 ${
                                    showApproved
                                      ? 'scale-95 bg-[#EFB748] text-[#0E2A20]'
                                      : 'bg-[#EFB748] text-[#0E2A20]'
                                  }`}
                                >
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                  {scene.draftPreview.approveLabel}
                                </span>
                                <span className="inline-flex h-7 items-center rounded-full border border-[#F9F4EE]/22 px-3 text-[11px] font-medium text-[#F9F4EE]/82">
                                  {scene.draftPreview.editLabel}
                                </span>
                              </div>
                            </div>
                          ) : null}
                        </div>

                        {/* Scene 3 confirmation message after Approve is pressed */}
                        {scene.draftPreview && showApproved ? (
                          <motion.div
                            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={
                              prefersReduced
                                ? { duration: 0 }
                                : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                            }
                            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#EFB748]/40 bg-[#EFB748]/14 px-3 py-1 text-[11px] font-medium text-[#EFB748]"
                          >
                            <Check className="h-3 w-3" aria-hidden="true" />
                            <span>{scene.draftPreview.approvedReply}</span>
                          </motion.div>
                        ) : null}
                      </motion.div>
                    ) : null}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Compact scene status line */}
              <div className="border-t border-[#F9F4EE]/10 px-4 py-2.5 text-[11px] leading-snug text-[#DCE5DA]/75">
                {scene.caption}
              </div>
            </div>

            {/* Right panel: Dashboard (65% on desktop, simplified below on mobile) */}
            <div className="relative flex w-full flex-col justify-between gap-3 rounded-[18px] border border-[#F9F4EE]/12 bg-[#0B2219]/82 p-3.5 sm:p-4 lg:h-[560px] lg:w-[65%]">
              {/* Top bar */}
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#F9F4EE]">
                  {content.dashboard.title}
                </h3>
                <Badge variant="secondary" className="text-[10px]">
                  {content.dashboard.liveLabel}
                </Badge>
              </div>

              {/* Scene 1 floating hot-lead card */}
              <AnimatePresence>
                {showFloatingCard && scene.floatingCard ? (
                  <motion.div
                    initial={
                      prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }
                    }
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="pointer-events-none z-20 flex items-center gap-2.5 self-start rounded-[14px] border border-[#EFB748]/55 bg-[#14362A]/96 px-3.5 py-2 shadow-[0_12px_30px_-10px_rgba(239,183,72,0.45)] lg:absolute lg:right-4 lg:top-11"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFB748] text-xs font-bold tabular-nums text-[#0E2A20]">
                      {scene.floatingCard.score}
                    </span>
                    <div className="leading-tight">
                      <p className="text-xs font-semibold text-[#F9F4EE]">
                        {scene.floatingCard.score} · {scene.floatingCard.badge} ·{' '}
                        {scene.floatingCard.name}
                      </p>
                      <p className="text-[11px] text-[#DCE5DA]/78">
                        {scene.floatingCard.note}
                      </p>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {/* 4 Stat cards */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  {
                    id: 'newLeads',
                    label: content.dashboard.statLabels.newLeads,
                    value: stats.newLeads,
                    glow: activeIndex === 1 && dashboardActive,
                  },
                  {
                    id: 'hotLeads',
                    label: content.dashboard.statLabels.hotLeads,
                    value: stats.hotLeads,
                    glow: glowStats,
                  },
                  {
                    id: 'followUps',
                    label: content.dashboard.statLabels.followUps,
                    value: stats.followUps,
                    glow: glowStats || (activeIndex === 2 && dashboardActive),
                  },
                  {
                    id: 'dealsClosing',
                    label: content.dashboard.statLabels.dealsClosing,
                    value: stats.dealsClosing,
                    glow: false,
                  },
                ].map((stat) => (
                  <Card
                    key={stat.id}
                    tone="dark"
                    className={`rounded-[14px] border p-3 transition-all duration-500 ${
                      stat.glow
                        ? 'border-[#EFB748]/75 bg-[#173E2F] shadow-[0_0_24px_-6px_rgba(239,183,72,0.5)]'
                        : 'border-[#F9F4EE]/12 bg-[#123326]/90 shadow-none'
                    }`}
                  >
                    <p className="min-h-[28px] text-[11px] leading-tight text-[#DCE5DA]/78">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-2xl font-bold leading-none">
                      <StatValue
                        value={stat.value}
                        reducedMotion={prefersReduced}
                      />
                    </p>
                  </Card>
                ))}
              </div>

              {/* Pipeline strip (simplified counts on mobile, cards visible on sm+) */}
              <div className="rounded-[16px] border border-[#F9F4EE]/12 bg-[#123326]/70 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="font-[family-name:var(--font-poppins)] text-xs font-semibold text-[#F9F4EE]">
                    {content.dashboard.pipelineHeading}
                  </h4>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {content.dashboard.stages.map((stage) => {
                    const count =
                      stage.id === 'new' && hasOmar
                        ? stage.baseCount + 1
                        : stage.baseCount;

                    return (
                      <div
                        key={stage.id}
                        className="rounded-[12px] border border-[#F9F4EE]/10 bg-[#0E2A20]/70 p-2"
                      >
                        <div className="flex items-center justify-between gap-1 text-[11px]">
                          <span className="font-medium text-[#DCE5DA]/85">
                            {stage.label}
                          </span>
                          <span className="font-semibold tabular-nums text-[#EFB748]">
                            <StatValue
                              value={count}
                              reducedMotion={prefersReduced}
                            />
                          </span>
                        </div>

                        <div className="mt-1.5 hidden space-y-1.5 sm:block">
                          {stage.id === 'new' && hasOmar ? (
                            <motion.div
                              key="omar-card"
                              initial={
                                prefersReduced
                                  ? false
                                  : { opacity: 0, x: -16 }
                              }
                              animate={{ opacity: 1, x: 0 }}
                              transition={
                                prefersReduced
                                  ? { duration: 0 }
                                  : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                              }
                              className="rounded-[8px] border border-[#EFB748]/55 bg-[#194032] px-2 py-1.5 text-[10px] leading-tight"
                            >
                              <p className="font-semibold text-[#F9F4EE]">
                                {content.dashboard.omarLead.name}
                              </p>
                              <p className="text-[#EFB748]">
                                {content.dashboard.omarLead.detail}
                              </p>
                            </motion.div>
                          ) : null}

                          {stage.leads.slice(0, stage.id === 'new' && hasOmar ? 1 : 2).map((lead) => {
                            const highlightLena =
                              activeIndex === 2 &&
                              lead.id === 'lena' &&
                              dashboardActive;
                            const highlightAmira =
                              activeIndex === 0 &&
                              lead.id === 'amira' &&
                              dashboardActive;

                            return (
                              <div
                                key={lead.id}
                                className={`rounded-[8px] border px-2 py-1.5 text-[10px] leading-tight transition-colors duration-300 ${
                                  highlightLena || highlightAmira
                                    ? 'border-[#EFB748]/60 bg-[#194032]'
                                    : 'border-[#F9F4EE]/10 bg-[#123326]'
                                }`}
                              >
                                <p className="truncate font-medium text-[#F9F4EE]">
                                  {lead.name}
                                </p>
                                <p className="truncate text-[#DCE5DA]/70">
                                  {lead.detail}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Lazy-loaded Recharts Bar + Donut charts */}
              <DynamicDemoCharts
                barTitle={content.dashboard.charts.barTitle}
                barData={content.dashboard.charts.barData}
                barSummaryBase={content.dashboard.charts.barSummaryBase}
                barSummaryUpdated={content.dashboard.charts.barSummaryUpdated}
                donutTitle={content.dashboard.charts.donutTitle}
                donutData={content.dashboard.charts.donutData}
                donutSummaryBase={content.dashboard.charts.donutSummaryBase}
                donutSummaryUpdated={
                  content.dashboard.charts.donutSummaryUpdated
                }
                useUpdatedData={hasOmar}
                highlightReport={highlightReport}
                reducedMotion={prefersReduced}
              />
            </div>
          </div>
        </div>

        {/* Scene tabs + Pause/Play control under the frame */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Tabs
            value={scene.id}
            onValueChange={handleTabChange}
            aria-label={content.controls.tabsAriaLabel}
          >
            <TabsList className="bg-[#123326] p-1 text-[#F9F4EE]">
              {content.scenes.map((item) => (
                <TabsTrigger
                  key={item.id}
                  value={item.id}
                  className="rounded-[12px] px-3.5 py-2 text-xs font-medium text-[#DCE5DA]/85 hover:text-[#F9F4EE] data-[state=active]:bg-[#EFB748] data-[state=active]:text-[#0E2A20] sm:px-4 sm:text-sm"
                >
                  {item.tabLabel}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <button
            type="button"
            onClick={togglePlay}
            disabled={prefersReduced}
            aria-pressed={!autoplay}
            aria-label={
              autoplay ? content.controls.pauseLabel : content.controls.playLabel
            }
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#F9F4EE]/20 bg-[#123326] px-4 text-xs font-medium text-[#F9F4EE] transition-colors hover:border-[#EFB748]/55 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {autoplay && !prefersReduced ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>
        </div>
      </Container>
    </section>
  );
}
