-- Run this in Supabase: SQL Editor → New query → Run
-- Safe to re-run.

create table if not exists public.whitelist (
  id bigint generated always as identity primary key,
  wallet text not null,
  created_at timestamptz not null default now(),
  followed boolean not null default false,
  liked boolean not null default false,
  commented boolean not null default false,
  reposted boolean not null default false,
  engaged_at timestamptz,
  constraint whitelist_wallet_unique unique (wallet)
);

create unique index if not exists whitelist_wallet_lower_idx
  on public.whitelist (lower(wallet));

-- Upgrade existing table
alter table public.whitelist
  add column if not exists followed boolean not null default false;

alter table public.whitelist
  add column if not exists liked boolean not null default false;

alter table public.whitelist
  add column if not exists commented boolean not null default false;

alter table public.whitelist
  add column if not exists reposted boolean not null default false;

alter table public.whitelist
  add column if not exists engaged_at timestamptz;

alter table public.whitelist enable row level security;
