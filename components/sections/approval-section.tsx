'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Check, Pause, Pencil, RotateCcw } from 'lucide-react';
import { SplitHeading } from '@/components/motion/split-heading';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { ApprovalContent } from '@/types/content';

interface ApprovalSectionProps {
  content: ApprovalContent;
}

type ReviewStatus = 'draft' | 'approved' | 'held';

export function ApprovalSection({ content }: ApprovalSectionProps) {
  const { preview } = content;
  const [status, setStatus] = useState<ReviewStatus>('draft');
  const [draftText, setDraftText] = useState(preview.draftBody);
  const [editing, setEditing] = useState(false);
  const [bufferText, setBufferText] = useState(preview.draftBody);

  const statusText =
    status === 'approved'
      ? preview.statusApproved
      : status === 'held'
        ? preview.statusHeld
        : preview.statusDraft;

  const statusNote =
    status === 'approved'
      ? preview.approvedNote
      : status === 'held'
        ? preview.heldNote
        : preview.draftNote;

  const handleOpenEdit = () => {
    setBufferText(draftText);
    setEditing(true);
    setStatus('draft');
  };

  const handleSaveEdit = () => {
    const trimmed = bufferText.trim();
    if (trimmed.length > 0) {
      setDraftText(trimmed);
    }
    setEditing(false);
    setStatus('draft');
  };

  const handleReset = () => {
    setDraftText(preview.draftBody);
    setBufferText(preview.draftBody);
    setEditing(false);
    setStatus('draft');
  };

  return (
    <section
      id="approval"
      className="section-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial copy + desk image */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#224F3B]">
              {content.eyebrow}
            </p>
            <SplitHeading
              as="h2"
              text={content.heading}
              className="mt-3 font-[family-name:var(--font-poppins)] text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0E2A20]"
            />
            <p className="mt-5 text-[16px] leading-[1.68] text-[#224F3B]">
              {content.subheading}
            </p>

            <dl className="mt-9 space-y-6 border-t border-[#0E2A20]/12 pt-8">
              {content.principles.map((item) => (
                <div key={item.title}>
                  <dt className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#0E2A20]">
                    {item.title}
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-[#224F3B]">
                    {item.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: image + interactive approval review card */}
          <div className="space-y-8 lg:col-span-7">
            <figure className="overflow-hidden rounded-lg border border-[#0E2A20]/12 bg-[#DCE5DA]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="px-5 py-3 text-xs text-[#224F3B]">
                {content.image.caption}
              </figcaption>
            </figure>

            {/* Interactive Draft Approval Gate */}
            <div className="rounded-lg border border-[#0E2A20]/15 bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E2A20]/12 pb-4">
                <p className="text-xs font-medium text-[#224F3B]">
                  {preview.label}
                </p>
                <p
                  aria-live="polite"
                  className={`text-xs font-semibold ${
                    status === 'approved'
                      ? 'text-[#0E2A20]'
                      : status === 'held'
                        ? 'text-[#224F3B]/75'
                        : 'text-[#875f0e]'
                  }`}
                >
                  {statusText}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2 text-xs text-[#224F3B] sm:grid-cols-3">
                <div>
                  <span className="text-[#224F3B]/65">{preview.recipientLabel}: </span>
                  <span className="font-medium text-[#0E2A20]">{preview.recipientValue}</span>
                </div>
                <div>
                  <span className="text-[#224F3B]/65">{preview.channelLabel}: </span>
                  <span className="font-medium text-[#0E2A20]">{preview.channelValue}</span>
                </div>
                <div>
                  <span className="text-[#224F3B]/65">{preview.subjectLabel}: </span>
                  <span className="font-medium text-[#0E2A20]">{preview.subjectValue}</span>
                </div>
              </div>

              <div className="mt-5">
                {editing ? (
                  <div className="space-y-3">
                    <Textarea
                      value={bufferText}
                      onChange={(e) => setBufferText(e.target.value)}
                      rows={4}
                      aria-label={preview.editLabel}
                    />
                    <div className="flex flex-wrap gap-3">
                      <Button type="button" size="sm" variant="dark" onClick={handleSaveEdit}>
                        {preview.saveEditLabel}
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outlineDark"
                        onClick={() => setEditing(false)}
                      >
                        {preview.cancelEditLabel}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="rounded-md bg-[#F9F4EE] p-4 text-[15px] leading-[1.68] text-[#0E2A20]">
                    {draftText}
                  </p>
                )}
              </div>

              {!editing ? (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    size="sm"
                    variant="dark"
                    onClick={() => setStatus('approved')}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{preview.approveLabel}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outlineDark"
                    onClick={handleOpenEdit}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{preview.editLabel}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outlineDark"
                    onClick={() => setStatus('held')}
                  >
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{preview.holdLabel}</span>
                  </Button>
                  {status !== 'draft' || draftText !== preview.draftBody ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghostDark"
                      onClick={handleReset}
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{preview.resetLabel}</span>
                    </Button>
                  ) : null}
                </div>
              ) : null}

              <div className="mt-5 border-t border-[#0E2A20]/10 pt-4 text-xs leading-relaxed text-[#224F3B]">
                <p>{statusNote}</p>
                <p className="mt-1 text-[#224F3B]/70">{preview.disclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
