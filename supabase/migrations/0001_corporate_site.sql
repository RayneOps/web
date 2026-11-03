-- RayneOps corporate site: early access, newsletter, privacy requests, admin audit.
--
-- Access model: every table has row-level security enabled and NO policies. The public
-- anon and authenticated roles therefore cannot read or write anything. The website reaches
-- these tables only through the server-side service-role key (SUPABASE_SERVICE_ROLE_KEY),
-- which is never sent to the browser. Tokens are stored as SHA-256 hashes only.

create extension if not exists pgcrypto;

create table if not exists public.cohorts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  status text not null default 'draft'
    check (status in ('draft', 'scheduled', 'open', 'closed', 'active')),
  starts_at timestamptz,
  authorized_at timestamptz,
  authorized_by text,
  created_at timestamptz not null default now()
);

create table if not exists public.early_access_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 254),
  email_normalized text not null unique,
  organization text,
  role text,
  intended_use text not null check (char_length(intended_use) between 10 and 2000),
  experience_level text check (experience_level in ('beginner', 'intermediate', 'advanced', 'professional')),
  status text not null default 'submitted'
    check (status in ('submitted', 'under_review', 'approved', 'waitlisted', 'declined', 'invited', 'active', 'expired', 'withdrawn')),
  cohort_id uuid references public.cohorts(id) on delete set null,
  consent_terms_at timestamptz not null,
  consent_marketing_at timestamptz,
  consent_text_version text not null,
  -- Hash of the applicant-only manage link used for feedback, testimonial, and withdrawal pages.
  manage_token_hash text unique,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.early_access_invitations (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.early_access_applications(id) on delete cascade,
  -- Null until the invitation is dispatched; the plain token exists only in the email.
  token_hash text unique,
  status text not null default 'scheduled'
    check (status in ('scheduled', 'sent', 'redeemed', 'revoked', 'expired')),
  scheduled_for timestamptz not null,
  sent_at timestamptz,
  expires_at timestamptz not null,
  redeemed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.trial_activations (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null unique references public.early_access_applications(id) on delete cascade,
  activated_at timestamptz not null,
  expires_at timestamptz not null,
  status text not null default 'active' check (status in ('active', 'expired', 'revoked')),
  source text not null default 'raynechat-backend',
  created_at timestamptz not null default now()
);

create table if not exists public.trial_feedback (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.early_access_applications(id) on delete cascade,
  rating smallint check (rating between 1 and 5),
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.early_access_applications(id) on delete cascade,
  body text not null check (char_length(body) between 10 and 1000),
  display_name text,
  publication_permission boolean not null default false,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected', 'published')),
  created_at timestamptz not null default now()
);

create table if not exists public.continuation_interest (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null unique references public.early_access_applications(id) on delete cascade,
  interest text not null check (interest in ('yes', 'maybe', 'no')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  email_normalized text not null unique,
  status text not null default 'pending'
    check (status in ('pending', 'subscribed', 'unsubscribed')),
  consent_at timestamptz not null,
  consent_text_version text not null,
  source text not null default 'website',
  topics jsonb not null default '{"ai_tools": true, "open_source": true, "engineering": true, "technology_news": false}'::jsonb,
  confirm_token_hash text,
  confirm_expires_at timestamptz,
  manage_token_hash text unique,
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.privacy_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  request_type text not null
    check (request_type in ('delete_early_access', 'delete_newsletter', 'access', 'other')),
  details text check (char_length(details) <= 2000),
  status text not null default 'received'
    check (status in ('received', 'in_progress', 'completed', 'rejected')),
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists public.admin_audit_log (
  id bigint generated always as identity primary key,
  actor text not null,
  action text not null,
  entity text not null,
  entity_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

create index if not exists early_access_invitations_due_idx
  on public.early_access_invitations (status, scheduled_for);
create index if not exists early_access_applications_status_idx
  on public.early_access_applications (status);
create index if not exists newsletter_subscribers_status_idx
  on public.newsletter_subscribers (status);

alter table public.cohorts enable row level security;
alter table public.early_access_applications enable row level security;
alter table public.early_access_invitations enable row level security;
alter table public.trial_activations enable row level security;
alter table public.trial_feedback enable row level security;
alter table public.testimonials enable row level security;
alter table public.continuation_interest enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.privacy_requests enable row level security;
alter table public.admin_audit_log enable row level security;

-- Atomic single-use redemption. Returns the row only when the invitation was sent, unexpired,
-- and not yet redeemed, so two concurrent clicks cannot both succeed.
create or replace function public.redeem_invitation(p_token_hash text)
returns setof public.early_access_invitations
language sql
security definer
set search_path = public
as $$
  update public.early_access_invitations
     set status = 'redeemed', redeemed_at = now()
   where token_hash = p_token_hash
     and status = 'sent'
     and expires_at > now()
  returning *;
$$;

revoke all on function public.redeem_invitation(text) from public, anon, authenticated;
