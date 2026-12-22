-- NixCoder schema v1 (Sprint 0 Task 4). Run in Supabase SQL editor.
-- RLS deny-by-default; service role in worker only; owner allowlist in app.
create extension if not exists pgcrypto;

create table if not exists settings (
  id int primary key default 1 check (id = 1),
  owner_email text not null,
  kill_switch boolean not null default false,
  freewill_requests_per_day int not null default 20,
  freewill_hours text not null default '23:00-07:00 Asia/Calcutta',
  freewill_max_runtime_min int not null default 120,
  updated_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  prompt text not null,
  status text not null default 'queued'
    check (status in ('queued','claimed','running','review','done','failed','cancelled')),
  idempotency_key text unique,
  claimed_by text, lease_expires_at timestamptz, heartbeat_at timestamptz,
  branch text, diff_hash text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists tasks_status_idx on tasks(status, created_at);

create table if not exists runs (
  id uuid primary key default gen_random_uuid(),
  task_id uuid references tasks(id) on delete cascade,
  step text not null, model text, provider text,
  tokens_in int default 0, tokens_out int default 0,
  status text not null default 'running',
  log text, created_at timestamptz not null default now()
);

create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  title text not null, body text not null, tags text[] default '{}',
  created_at timestamptz not null default now()
);

create table if not exists skills (
  id uuid primary key default gen_random_uuid(),
  name text unique not null, tier int not null default 4,
  status text not null default 'catalogued'
    check (status in ('catalogued','testing','active','retired')),
  eval_score numeric, success_rate numeric, quota_cost numeric,
  version text default '0.1.0', updated_at timestamptz not null default now()
);

create table if not exists eval_results (
  id uuid primary key default gen_random_uuid(),
  suite_version text not null, score numeric not null,
  reference_score numeric, level_percent numeric, eta_days numeric,
  created_at timestamptz not null default now()
);

create table if not exists quota_usage (
  provider text not null, day date not null, requests int not null default 0,
  tokens bigint not null default 0, primary key (provider, day)
);

create table if not exists approvals (
  id uuid primary key default gen_random_uuid(),
  action_type text not null check (action_type in ('merge','publish','money','deploy')),
  content_hash text not null, status text not null default 'pending'
    check (status in ('pending','approved','rejected','used','expired')),
  expires_at timestamptz not null, created_at timestamptz not null default now()
);

create table if not exists freewill_journal (
  id uuid primary key default gen_random_uuid(),
  title text not null, body text, kind text,
  gallery_status text default 'merged'
    check (gallery_status in ('merged','playground','kept','deleted')),
  created_at timestamptz not null default now()
);

create table if not exists audit_log (
  id bigint generated always as identity primary key,
  actor text not null, action text not null, detail jsonb default '{}',
  created_at timestamptz not null default now()
);
-- Append-only: revoke update/delete from anon/authenticated.
revoke update, delete on audit_log from anon, authenticated;

alter table settings enable row level security;
alter table tasks enable row level security;
alter table runs enable row level security;
alter table lessons enable row level security;
alter table skills enable row level security;
alter table eval_results enable row level security;
alter table quota_usage enable row level security;
alter table approvals enable row level security;
alter table freewill_journal enable row level security;
alter table audit_log enable row level security;
-- No anon policies: deny by default. Owner access via server API only.
