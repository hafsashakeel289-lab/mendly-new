CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.trial_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 254),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 10 AND 24),
  state text NOT NULL CHECK (char_length(state) = 2),
  business_type text NOT NULL CHECK (business_type IN ('solo', 'team')),
  plan text NOT NULL CHECK (plan IN ('assistant', 'growth', 'team')),
  chat_app text NOT NULL CHECK (chat_app IN ('telegram', 'whatsapp')),
  sms_consent boolean NOT NULL DEFAULT false,
  consent_text text,
  consent_at timestamptz,
  source text NOT NULL DEFAULT 'start_page' CHECK (char_length(source) <= 64),
  utm_source text CHECK (utm_source IS NULL OR char_length(utm_source) <= 120),
  utm_medium text CHECK (utm_medium IS NULL OR char_length(utm_medium) <= 120),
  utm_campaign text CHECK (utm_campaign IS NULL OR char_length(utm_campaign) <= 120),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'scheduled', 'active', 'archived'))
);

CREATE UNIQUE INDEX IF NOT EXISTS trial_leads_email_lower_uidx
  ON public.trial_leads (lower(email));

ALTER TABLE public.trial_leads ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.trial_leads FROM anon;
REVOKE ALL ON TABLE public.trial_leads FROM authenticated;
