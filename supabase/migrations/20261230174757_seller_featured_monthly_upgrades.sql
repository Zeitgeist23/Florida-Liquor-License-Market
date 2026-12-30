create table public.seller_featured_upgrades (
  id uuid primary key default gen_random_uuid(),
  listing_id bigint not null,
  submission_id uuid not null,
  source_ref text not null,
  seller_email text not null,
  state text not null default 'creating' check (state in ('creating','checkout_open','pending','active','past_due','canceled','expired')),
  stripe_checkout_id text unique,
  stripe_subscription_id text unique,
  stripe_customer_id text,
  stripe_latest_invoice_id text,
  stripe_latest_charge_id text,
  paid_through timestamptz,
  cancel_at_period_end boolean not null default false,
  risk_hold boolean not null default false,
  risk_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index seller_featured_one_open_listing
  on public.seller_featured_upgrades (listing_id)
  where state not in ('canceled','expired');
create index seller_featured_submission_idx on public.seller_featured_upgrades(submission_id,created_at desc);
create index seller_featured_paid_idx on public.seller_featured_upgrades(paid_through) where state='active' and risk_hold=false;
alter table public.seller_featured_upgrades enable row level security;
revoke all on public.seller_featured_upgrades from public, anon, authenticated;
grant select,insert,update on public.seller_featured_upgrades to service_role;
notify pgrst, 'reload schema';
