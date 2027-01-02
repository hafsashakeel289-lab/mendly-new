'use client';

import { useState } from 'react';
import { Mic, Pause, Play } from 'lucide-react';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { SectionReveal } from '@/components/motion/kendal/section-reveal';
import { podcastPageContent } from '@/content/kendal-pages';

export function PodcastInteractive() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const featured = podcastPageContent.episodes[0];

  return (
    <section className="bg-[#F9F4EE] py-[var(--spacing-section-md)] text-[#0E2A20]">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <SectionReveal>
          <div className="rounded-[28px] border border-[#0E2A20]/15 bg-[#0E2A20] p-8 text-[#F9F4EE] shadow-xl sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EFB748] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0E2A20]">
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                {podcastPageContent.featuredLabel} • {featured.number}
              </span>
              <span className="text-xs font-medium text-[#DCE5DA]/80">{featured.duration}</span>
            </div>
            <h2 className="mt-5 font-[family-name:var(--font-poppins)] text-2xl font-semibold sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-[#EFB748]">{featured.guest}</p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#DCE5DA]/85">
              {featured.summary}
            </p>
            <button
              type="button"
              onClick={() => setPlayingId(playingId === featured.id ? null : featured.id)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#EFB748] px-6 py-3 text-sm font-semibold text-[#0E2A20] transition-transform hover:scale-[1.02]"
            >
              {playingId === featured.id ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  Pause preview
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Play preview
                </>
              )}
            </button>
          </div>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {podcastPageContent.episodes.map((ep, idx) => {
            const isPlaying = playingId === ep.id;
            return (
              <SectionReveal key={ep.id} delay={idx * 0.07}>
                <GlowCard className="h-full border border-[#0E2A20]/12 bg-white p-7 shadow-[var(--shadow-soft-sm)]">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#224F3B]">
                    <span className="rounded-full bg-[#DCE5DA] px-2.5 py-1 text-[#0E2A20]">
                      {ep.number} • {ep.topic}
                    </span>
                    <span>{ep.duration}</span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
                    {ep.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#224F3B]">{ep.guest}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#224F3B]">{ep.summary}</p>
                  <button
                    type="button"
                    onClick={() => setPlayingId(isPlaying ? null : ep.id)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#0E2A20]/20 px-4 py-2 text-xs font-semibold text-[#0E2A20] transition-colors hover:bg-[#0E2A20] hover:text-[#F9F4EE]"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? 'Playing preview…' : 'Listen to episode'}</span>
                  </button>
                </GlowCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}