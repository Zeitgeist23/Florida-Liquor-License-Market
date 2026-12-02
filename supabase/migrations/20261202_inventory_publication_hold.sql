alter table public.listings add column if not exists publication_hold boolean not null default false;
