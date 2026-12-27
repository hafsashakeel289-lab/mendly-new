import { createClient } from '@supabase/supabase-js';

/**
 * Server-only Supabase client helper for waitlist_signups.
 * Never import this file from a client component.
 */
export function createSupabaseWaitlistClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (
    !supabaseUrl ||
    !key ||
    supabaseUrl.includes('[') ||
    !/^https?:\/\//.test(supabaseUrl)
  ) {
    return null;
  }

  return createClient(supabaseUrl, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

/**
 * Strict server-only Supabase client for RLS-locked tables (trial_leads).
 * Only uses SUPABASE_SECRET_KEY — never falls back to a public/publishable key.
 */
export function createSupabaseTrialAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (
    !supabaseUrl ||
    !secretKey ||
    supabaseUrl.includes('[') ||
    secretKey.includes('[') ||
    !/^https?:\/\//.test(supabaseUrl)
  ) {
    return null;
  }

  return createClient(supabaseUrl, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
