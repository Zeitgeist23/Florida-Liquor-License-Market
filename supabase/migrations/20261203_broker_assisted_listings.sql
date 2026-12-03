alter table public.listings
  add column if not exists pinned_on_listings_page boolean not null default false,
  drop constraint listings_inventory_class_check,
  add constraint listings_inventory_class_check
    check (inventory_class in ('market', 'direct_seller', 'fllm_exclusive', 'broker_assisted'));

comment on column public.listings.inventory_class is
  'Marketplace inventory classification, including nonexclusive broker-assisted listings.';
