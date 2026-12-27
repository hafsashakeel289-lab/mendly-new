-- Create contact_messages table for Mendly /contact submissions
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 3 and 254),
  topic text not null check (topic in ('general', 'team', 'brokerage', 'booking', 'security')),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  source text not null default 'contact_page',
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security: only server-side secret key inserts are allowed.
-- No anonymous SELECT/INSERT/UPDATE/DELETE policies are granted to protect visitor messages.
alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from anon, authenticated;
