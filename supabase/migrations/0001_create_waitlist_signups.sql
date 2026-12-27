-- Create waitlist_signups table for Mendly early access requests
create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 3 and 254),
  channel text not null check (channel in ('telegram', 'whatsapp', 'either')),
  market text check (market is null or char_length(market) <= 120),
  note text check (note is null or char_length(note) <= 500),
  created_at timestamptz not null default now()
);

-- Case-insensitive unique index to prevent duplicate signups
create unique index if not exists waitlist_signups_email_lower_idx
  on public.waitlist_signups (lower(email));

-- Enable Row Level Security
alter table public.waitlist_signups enable row level security;

-- Allow anonymous/public insert only when validated by table constraints.
-- Never allow anonymous SELECT/UPDATE/DELETE to protect subscriber contact details.
drop policy if exists "Allow public waitlist insert" on public.waitlist_signups;
create policy "Allow public waitlist insert"
  on public.waitlist_signups
  for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) between 2 and 120
    and char_length(trim(email)) between 3 and 254
    and channel in ('telegram', 'whatsapp', 'either')
  );
