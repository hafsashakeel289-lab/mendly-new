'use client';

import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, Check } from 'lucide-react';
import { submitTrialLead } from '@/app/start/actions';
import { TurnstileWidget } from '@/components/sections/turnstile-widget';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  startContent,
  US_STATES,
  type TrialPlan,
} from '@/content/start';
import { trackEvent } from '@/lib/analytics';
import {
  formatUsPhoneDisplay,
  trialLeadSchema,
  type TrialLeadFormValues,
} from '@/lib/validation/trial-lead';

interface StartTrialFormProps {
  initialPlan: TrialPlan;
  turnstileSiteKey: string;
  initialBookingUrl: string | null;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export function StartTrialForm({
  initialPlan,
  turnstileSiteKey,
  initialBookingUrl,
  utmSource,
  utmMedium,
  utmCampaign,
}: StartTrialFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [bookingUrl, setBookingUrl] = useState<string | null>(initialBookingUrl);
  const [serverError, setServerError] = useState<string | null>(null);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  useEffect(() => {
    trackEvent('trial_start', { plan: initialPlan, location: 'start_page' });
  }, [initialPlan]);

  useEffect(() => {
    if (!submitted) return;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, [submitted]);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TrialLeadFormValues>({
    resolver: zodResolver(trialLeadSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      state: '',
      businessType: 'solo',
      plan: initialPlan,
      chatApp: 'telegram',
      smsConsent: false,
      companyWebsite: '',
      turnstileToken: '',
      utmSource: utmSource ?? '',
      utmMedium: utmMedium ?? '',
      utmCampaign: utmCampaign ?? '',
    },
  });

  const handleTurnstileToken = useCallback(
    (token: string) => {
      setValue('turnstileToken', token, { shouldValidate: false });
    },
    [setValue],
  );

  const onSubmit = async (values: TrialLeadFormValues) => {
    setServerError(null);

    if (turnstileSiteKey && !values.turnstileToken) {
      setServerError(startContent.verificationMissing);
      return;
    }

    try {
      const result = await submitTrialLead(values);

      if (result.ok) {
        trackEvent('trial_submit', {
          plan: values.plan,
          channel: values.chatApp,
          status: 'success',
        });
        if (result.bookingUrl) {
          setBookingUrl(result.bookingUrl);
        }
        setSubmitted(true);
        return;
      }

      if (result.fieldErrors) {
        for (const [key, msg] of Object.entries(result.fieldErrors)) {
          if (msg) {
            setError(key as keyof TrialLeadFormValues, { message: msg });
          }
        }
      }

      trackEvent('trial_submit', {
        plan: values.plan,
        channel: values.chatApp,
        status: result.code,
      });
      setServerError(result.message);
      setTurnstileResetKey((prev) => prev + 1);
    } catch {
      setServerError(startContent.errorMessage);
      setTurnstileResetKey((prev) => prev + 1);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[24px] border border-[#0E2A20]/14 bg-[#F9F4EE] p-8 text-center text-[#0E2A20] shadow-[var(--shadow-soft-dark)] sm:p-12"
      >
        <div
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#224F3B] text-[#EFB748]"
          aria-hidden="true"
        >
          <Check className="h-6 w-6" strokeWidth={2.4} />
        </div>

        <h2 className="mt-6 font-[family-name:var(--font-poppins)] text-[length:var(--text-h2)] font-semibold leading-tight text-[#0E2A20]">
          {startContent.success.heading}
        </h2>

        <p className="mx-auto mt-3 max-w-md text-[length:var(--text-body)] leading-relaxed text-[#224F3B]">
          {startContent.success.body}
        </p>

        {bookingUrl ? (
          <div className="mt-8">
            <Button asChild variant="solid" size="lg" className="rounded-full">
              <a
                href={bookingUrl}
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('booking_click', { location: 'trial_success' })
                }
              >
                <span>{startContent.success.bookingLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        ) : (
          <p className="mt-6 text-sm text-[#224F3B]">
            {startContent.success.bookingMissing}
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[24px] border border-[#0E2A20]/14 bg-[#F9F4EE] p-6 text-[#0E2A20] shadow-[var(--shadow-soft-dark)] sm:p-10"
    >
      {/* Hidden honeypot field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('companyWebsite')}
        />
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="trial-name">{startContent.fields.name.label}</Label>
            <Input
              id="trial-name"
              type="text"
              autoComplete="name"
              placeholder={startContent.fields.name.placeholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'trial-name-error' : undefined}
              className="rounded-[16px] bg-[#FFFFFF]"
              {...register('name')}
            />
            {errors.name ? (
              <p id="trial-name-error" className="text-xs text-[#8C2D19]">
                {errors.name.message}
              </p>
            ) : null}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="trial-email">
              {startContent.fields.email.label}
            </Label>
            <Input
              id="trial-email"
              type="email"
              autoComplete="email"
              placeholder={startContent.fields.email.placeholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'trial-email-error' : undefined}
              className="rounded-[16px] bg-[#FFFFFF]"
              {...register('email')}
            />
            {errors.email ? (
              <p id="trial-email-error" className="text-xs text-[#8C2D19]">
                {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Mobile (US format) */}
          <div className="space-y-2">
            <Label htmlFor="trial-phone">
              {startContent.fields.phone.label}
            </Label>
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <Input
                  id="trial-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder={startContent.fields.phone.placeholder}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? 'trial-phone-error' : undefined
                  }
                  className="rounded-[16px] bg-[#FFFFFF] tabular-nums"
                  value={field.value}
                  onChange={(event) => {
                    field.onChange(formatUsPhoneDisplay(event.target.value));
                  }}
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.phone ? (
              <p id="trial-phone-error" className="text-xs text-[#8C2D19]">
                {errors.phone.message}
              </p>
            ) : null}
          </div>

          {/* State */}
          <div className="space-y-2">
            <Label htmlFor="trial-state">
              {startContent.fields.state.label}
            </Label>
            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="trial-state"
                    aria-invalid={Boolean(errors.state)}
                    aria-describedby={
                      errors.state ? 'trial-state-error' : undefined
                    }
                    className="rounded-[16px] bg-[#FFFFFF]"
                  >
                    <SelectValue
                      placeholder={startContent.fields.state.placeholder}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {US_STATES.map((st) => (
                      <SelectItem key={st.code} value={st.code}>
                        {st.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.state ? (
              <p id="trial-state-error" className="text-xs text-[#8C2D19]">
                {errors.state.message}
              </p>
            ) : null}
          </div>
        </div>

        {/* Solo or Team */}
        <div className="space-y-2">
          <Label>{startContent.fields.businessType.label}</Label>
          <Controller
            name="businessType"
            control={control}
            render={({ field }) => (
              <div
                role="radiogroup"
                aria-label={startContent.fields.businessType.label}
                className="grid grid-cols-2 gap-3"
              >
                {startContent.fields.businessType.options.map((opt) => {
                  const selected = field.value === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => field.onChange(opt.value)}
                      className={`h-12 rounded-[16px] border text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] ${
                        selected
                          ? 'border-[#0E2A20] bg-[#0E2A20] text-[#F9F4EE]'
                          : 'border-[#0E2A20]/20 bg-[#FFFFFF] text-[#0E2A20] hover:border-[#0E2A20]/45'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}
          />
          {errors.businessType ? (
            <p className="text-xs text-[#8C2D19]">
              {errors.businessType.message}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Plan */}
          <div className="space-y-2">
            <Label htmlFor="trial-plan">{startContent.fields.plan.label}</Label>
            <Controller
              name="plan"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="trial-plan"
                    aria-invalid={Boolean(errors.plan)}
                    className="rounded-[16px] bg-[#FFFFFF]"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {startContent.fields.plan.options.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.plan ? (
              <p className="text-xs text-[#8C2D19]">{errors.plan.message}</p>
            ) : null}
          </div>

          {/* Chat app */}
          <div className="space-y-2">
            <Label>{startContent.fields.chatApp.label}</Label>
            <Controller
              name="chatApp"
              control={control}
              render={({ field }) => (
                <div
                  role="radiogroup"
                  aria-label={startContent.fields.chatApp.label}
                  className="grid grid-cols-2 gap-3"
                >
                  {startContent.fields.chatApp.options.map((opt) => {
                    const selected = field.value === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => field.onChange(opt.value)}
                        className={`h-12 rounded-[16px] border text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] ${
                          selected
                            ? 'border-[#0E2A20] bg-[#0E2A20] text-[#F9F4EE]'
                            : 'border-[#0E2A20]/20 bg-[#FFFFFF] text-[#0E2A20] hover:border-[#0E2A20]/45'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}
            />
            {errors.chatApp ? (
              <p className="text-xs text-[#8C2D19]">{errors.chatApp.message}</p>
            ) : null}
          </div>
        </div>

        {/* Optional unticked SMS consent checkbox */}
        <div className="flex items-start gap-3 rounded-[16px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-4">
          <Controller
            name="smsConsent"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="trial-sms-consent"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                className="mt-0.5"
              />
            )}
          />
          <Label
            htmlFor="trial-sms-consent"
            className="text-xs font-normal leading-relaxed text-[#224F3B]"
          >
            {startContent.smsConsentText}
          </Label>
        </div>

        {/* Cloudflare Turnstile */}
        {turnstileSiteKey ? (
          <div className="space-y-2">
            <span className="sr-only">{startContent.verificationLabel}</span>
            <TurnstileWidget
              siteKey={turnstileSiteKey}
              resetKey={turnstileResetKey}
              onTokenChange={handleTurnstileToken}
            />
          </div>
        ) : null}

        {serverError ? (
          <p
            role="alert"
            className="rounded-[14px] border border-[#8C2D19]/30 bg-[#8C2D19]/8 px-4 py-3 text-sm text-[#6E2112]"
          >
            {serverError}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="solid"
          size="lg"
          disabled={isSubmitting}
          className="h-12 w-full rounded-full"
        >
          {isSubmitting ? startContent.submittingLabel : startContent.submitLabel}
        </Button>
      </div>
    </form>
  );
}
