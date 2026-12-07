-- MAISON FORMA Supabase Schema
-- Run this in your Supabase SQL Editor when connecting a Supabase backend.

create table if not exists categories (
  id text primary key,
  slug text unique not null,
  name text not null,
  tagline text not null default '',
  description text not null default '',
  accent_color text not null default '#455BFF',
  text_color text not null default '#20201E',
  image text not null default '',
  sort_order integer not null default 1
);

create table if not exists products (
  id text primary key,
  slug text unique not null,
  name text not null,
  category_slug text not null references categories(slug) on update cascade,
  category_name text not null,
  short_description text not null default '',
  design_story text not null default '',
  material text not null default '',
  dimensions text not null default '',
  weight text not null default '',
  year text not null default '2026',
  edition_note text not null default 'Studio Edition',
  featured boolean not null default false,
  layout_size text not null default 'medium',
  accent_color text not null default '#455BFF',
  images jsonb not null default '[]'::jsonb,
  colors jsonb not null default '[]'::jsonb,
  specs jsonb not null default '[]'::jsonb,
  three_d_shape text not null default 'sofa',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists inquiries (
  id text primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  product_slug text,
  product_name text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists site_content (
  id text primary key,
  payload jsonb not null
);

-- Enable Row Level Security
alter table categories enable row level security;
alter table products enable row level security;
alter table inquiries enable row level security;
alter table site_content enable row level security;

-- Public read access for catalog tables
create policy "Public read categories" on categories for select using (true);
create policy "Public read products" on products for select using (true);
create policy "Public read site_content" on site_content for select using (true);

-- Public insert for inquiries (view-only catalog inquiries)
create policy "Public insert inquiries" on inquiries for insert with check (true);

-- Storage bucket for uploaded furniture photography
insert into storage.buckets (id, name, public)
values ('catalog-images', 'catalog-images', true)
on conflict (id) do nothing;

create policy "Public read catalog images"
  on storage.objects for select
  using (bucket_id = 'catalog-images');
