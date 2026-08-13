-- Run this in Supabase: SQL Editor → New query → Run

create table if not exists public.whitelist (
  id bigint generated always as identity primary key,
  wallet text not null,
  created_at timestamptz not null default now(),
  constraint whitelist_wallet_unique unique (wallet)
);

-- Case-insensitive uniqueness for 0x addresses
create unique index if not exists whitelist_wallet_lower_idx
  on public.whitelist (lower(wallet));

-- Lock table down: only the service role (server) can read/write
alter table public.whitelist enable row level security;

-- No public policies = anon/authenticated cannot access.
-- Your Next.js API uses the service role key and bypasses RLS.
