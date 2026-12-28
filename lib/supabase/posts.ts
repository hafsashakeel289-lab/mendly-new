import { createClient } from '@supabase/supabase-js';

export function createSupabasePostsPublicClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publicKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || supabaseUrl.includes('[') || !/^https?:\/\//.test(supabaseUrl)) {
    console.error('Missing or invalid env var: NEXT_PUBLIC_SUPABASE_URL');
    return null;
  }

  if (!publicKey || publicKey.includes('[')) {
    console.error(
      'Missing or invalid env var: NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY',
    );
    return null;
  }

  return createClient(supabaseUrl, publicKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export function createSupabasePostsAdminClient() {
  if (typeof window !== 'undefined') {
    throw new Error('createSupabasePostsAdminClient is server-only.');
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const secretKey =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || supabaseUrl.includes('[') || !/^https?:\/\//.test(supabaseUrl)) {
    console.error('Missing or invalid env var: NEXT_PUBLIC_SUPABASE_URL');
    return null;
  }

  if (!secretKey || secretKey.includes('[')) {
    console.error(
      'Missing or invalid env var: SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY',
    );
    return null;
  }

  return createClient(supabaseUrl, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}