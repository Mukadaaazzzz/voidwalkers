-- Minimal upgrade: only if you already have the whitelist table
-- and need the `followed` column for Step 2.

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
