'use client';

import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Info } from 'lucide-react';
import { SplitHeading } from '@/components/motion/split-heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { waitlistSchema, type WaitlistSchemaInput } from '@/lib/validation/waitlist';
import type { WaitlistContent } from '@/types/content';
import type { WaitlistApiResponse } from '@/types/waitlist';

interface WaitlistSectionProps {
  content: WaitlistContent;
}

export function WaitlistSection({ content }: WaitlistSectionProps) {
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'success' | 'not_configured' | 'error';
    message: string;
  }>({ status: 'idle', message: '' });

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistSchemaInput>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      fullName: '',
      email: '',
      channel: 'telegram',
      market: '',
      note: '',
      website: '',
    },
  });

  const selectedChannel = useWatch({ control, name: 'channel' });

  const onSubmit = async (values: WaitlistSchemaInput) => {
    setSubmitState({ status: 'idle', message: '' });

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await res.json()) as WaitlistApiResponse;

      if (res.ok && data.ok) {
        setSubmitState({ status: 'success', message: data.message });
        return;
      }

      if (data.fieldErrors) {
        for (const [key, messages] of Object.entries(data.fieldErrors)) {
          if (messages && messages.length > 0) {
            setError(key as keyof WaitlistSchemaInput, {
              type: 'server',
              message: messages[0],
            });
          }
        }
      }

      if (data.code === 'NOT_CONFIGURED') {
        setSubmitState({ status: 'not_configured', message: data.message });
        return;
      }

      setSubmitState({
        status: 'error',
        message: data.message || content.errorTitle,
      });
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Network error. Please check your connection and try again.',
      });
    }
  };

  const handleResetForm = () => {
    reset();
    setSubmitState({ status: 'idle', message: '' });
  };

  return (
    <section
      id="waitlist"
      className="section-sage py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#224F3B]">
              {content.eyebrow}
            </p>
            <SplitHeading
              as="h2"
              text={content.heading}
              className="mt-3 font-[family-name:var(--font-poppins)] text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#0E2A20]"
            />
            <p className="mt-5 text-[16px] leading-[1.68] text-[#224F3B]">
              {content.subheading}
            </p>
            <p className="mt-8 border-t border-[#0E2A20]/15 pt-5 text-xs leading-relaxed text-[#224F3B]/85">
              {content.privacyNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#0E2A20]/15 bg-[#F9F4EE] p-6 sm:p-9">
              {submitState.status === 'success' ? (
                <div className="py-6" role="status" aria-live="polite">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0E2A20] text-[#EFB748]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-poppins)] text-2xl font-semibold text-[#0E2A20]">
                    {content.successTitle}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#224F3B]">
                    {submitState.message || content.successBody}
                  </p>
                  <div className="mt-7">
                    <Button
                      type="button"
                      variant="outlineDark"
                      onClick={handleResetForm}
                    >
                      {content.resetLabel}
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-6"
                >
                  {/* Honeypot field hidden from human users */}
                  <div className="hidden" aria-hidden="true">
                    <Label htmlFor="website">{content.fields.honeypotLabel}</Label>
                    <input
                      id="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register('website')}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">
                        {content.fields.nameLabel}
                      </Label>
                      <Input
                        id="fullName"
                        autoComplete="name"
                        placeholder={content.fields.namePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        {...register('fullName')}
                      />
                      {errors.fullName ? (
                        <p className="text-xs text-[#8f2424]" role="alert">
                          {errors.fullName.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">{content.fields.emailLabel}</Label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder={content.fields.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        {...register('email')}
                      />
                      {errors.email ? (
                        <p className="text-xs text-[#8f2424]" role="alert">
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <Label>{content.fields.channelLabel}</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {content.fields.channelOptions.map((option) => {
                        const active = selectedChannel === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              setValue('channel', option.value, {
                                shouldValidate: true,
                              })
                            }
                            className={`flex min-h-[44px] items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors whitespace-nowrap ${
                              active
                                ? 'border-[#0E2A20] bg-[#0E2A20] text-[#F9F4EE]'
                                : 'border-[#0E2A20]/20 bg-transparent text-[#0E2A20] hover:border-[#0E2A20]/50'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                    {errors.channel ? (
                      <p className="text-xs text-[#8f2424]" role="alert">
                        {errors.channel.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="market">{content.fields.marketLabel}</Label>
                    <Input
                      id="market"
                      placeholder={content.fields.marketPlaceholder}
                      aria-invalid={Boolean(errors.market)}
                      {...register('market')}
                    />
                    {errors.market ? (
                      <p className="text-xs text-[#8f2424]" role="alert">
                        {errors.market.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="note">{content.fields.noteLabel}</Label>
                    <Textarea
                      id="note"
                      placeholder={content.fields.notePlaceholder}
                      aria-invalid={Boolean(errors.note)}
                      {...register('note')}
                    />
                    {errors.note ? (
                      <p className="text-xs text-[#8f2424]" role="alert">
                        {errors.note.message}
                      </p>
                    ) : null}
                  </div>

                  {submitState.status === 'not_configured' ? (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-md border border-[#224F3B]/30 bg-[#DCE5DA]/65 p-4 text-xs leading-relaxed text-[#0E2A20]"
                    >
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#224F3B]"
                        aria-hidden="true"
                      />
                      <p>{submitState.message}</p>
                    </div>
                  ) : null}

                  {submitState.status === 'error' ? (
                    <div
                      role="alert"
                      className="rounded-md border border-[#8f2424]/30 bg-[#f9e7e7] p-4 text-xs leading-relaxed text-[#6b1a1a]"
                    >
                      <p className="font-semibold">{content.errorTitle}</p>
                      <p className="mt-1">{submitState.message}</p>
                    </div>
                  ) : null}

                  <Button
                    type="submit"
                    variant="dark"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    {isSubmitting
                      ? content.submittingLabel
                      : content.submitLabel}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
