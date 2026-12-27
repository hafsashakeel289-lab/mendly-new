'use client';

import { useCallback, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react';
import { submitContactMessage } from '@/app/contact/actions';
import { TurnstileWidget } from '@/components/sections/turnstile-widget';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { contactPageContent } from '@/content/pages';
import { trackEvent } from '@/lib/analytics';
import {
  contactSchema,
  type ContactFormValues,
  type ContactTopic,
} from '@/lib/validation/contact';

interface ContactFormProps {
  initialTopic: ContactTopic;
  turnstileSiteKey: string;
}

export function ContactForm({ initialTopic, turnstileSiteKey }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      topic: initialTopic,
      message: '',
      companyWebsite: '',
      turnstileToken: '',
    },
  });

  const handleTurnstileToken = useCallback(
    (token: string) => {
      setValue('turnstileToken', token, { shouldValidate: false });
    },
    [setValue],
  );

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    if (turnstileSiteKey && !values.turnstileToken) {
      setServerError(contactPageContent.verificationMissing);
      return;
    }

    try {
      const result = await submitContactMessage(values);
      if (result.ok) {
        trackEvent(
          values.topic === 'booking' || values.topic === 'team'
            ? 'booking_click'
            : 'cta_click',
          { location: 'contact_form', topic: values.topic },
        );
        setSubmitted(true);
        return;
      }

      if (result.fieldErrors) {
        for (const [key, msg] of Object.entries(result.fieldErrors)) {
          if (msg) {
            setError(key as keyof ContactFormValues, { message: msg });
          }
        }
      }
      setServerError(result.message);
      setTurnstileResetKey((prev) => prev + 1);
    } catch {
      setServerError(contactPageContent.errorMessage);
      setTurnstileResetKey((prev) => prev + 1);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[24px] border border-[#0E2A20]/14 bg-[#F9F4EE] p-8 text-center text-[#0E2A20] shadow-[var(--shadow-soft-dark)] sm:p-10"
      >
        <div
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#224F3B] text-[#F9F4EE]"
          aria-hidden="true"
        >
          <Check className="h-6 w-6" strokeWidth={2.4} />
        </div>
        <h2 className="mt-5 font-[family-name:var(--font-poppins)] text-[length:var(--text-h2)] font-semibold text-[#0E2A20]">
          {contactPageContent.successHeading}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#224F3B]">
          {contactPageContent.successBody}
        </p>
        <div className="mt-7">
          <Button
            type="button"
            variant="solid"
            size="default"
            className="rounded-full"
            onClick={() => {
              reset({
                name: '',
                email: '',
                topic: initialTopic,
                message: '',
                companyWebsite: '',
                turnstileToken: '',
              });
              setSubmitted(false);
            }}
          >
            {contactPageContent.resetLabel}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[24px] border border-[#0E2A20]/14 bg-[#F9F4EE] p-6 text-[#0E2A20] shadow-[var(--shadow-soft-dark)] sm:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="contact-website">{contactPageContent.fields.honeypotLabel}</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('companyWebsite')}
        />
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="contact-name">{contactPageContent.fields.nameLabel}</Label>
            <Input
              id="contact-name"
              type="text"
              autoComplete="name"
              placeholder={contactPageContent.fields.namePlaceholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className="rounded-[16px] bg-[#FFFFFF]"
              {...register('name')}
            />
            {errors.name ? (
              <p id="contact-name-error" className="text-xs text-[#8C2D19]">
                {errors.name.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-email">{contactPageContent.fields.emailLabel}</Label>
            <Input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder={contactPageContent.fields.emailPlaceholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className="rounded-[16px] bg-[#FFFFFF]"
              {...register('email')}
            />
            {errors.email ? (
              <p id="contact-email-error" className="text-xs text-[#8C2D19]">
                {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-topic">{contactPageContent.fields.topicLabel}</Label>
          <Controller
            name="topic"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="contact-topic"
                  aria-invalid={Boolean(errors.topic)}
                  className="rounded-[16px] bg-[#FFFFFF]"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {contactPageContent.fields.topicOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.topic ? (
            <p className="text-xs text-[#8C2D19]">{errors.topic.message}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-message">{contactPageContent.fields.messageLabel}</Label>
          <Textarea
            id="contact-message"
            rows={5}
            placeholder={contactPageContent.fields.messagePlaceholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className="rounded-[16px] bg-[#FFFFFF]"
            {...register('message')}
          />
          {errors.message ? (
            <p id="contact-message-error" className="text-xs text-[#8C2D19]">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        {turnstileSiteKey ? (
          <TurnstileWidget
            siteKey={turnstileSiteKey}
            resetKey={turnstileResetKey}
            onTokenChange={handleTurnstileToken}
          />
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
          {isSubmitting
            ? contactPageContent.submittingLabel
            : contactPageContent.submitLabel}
        </Button>
      </div>
    </form>
  );
}
