-- ============================================================================
-- СХЕМА БАЗЫ ДАННЫХ ДЛЯ SUPABASE (БЕСПЛАТНЫЙ ТАРИФ)
-- Вставьте этот код в Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

create extension if not exists "uuid-ossp";

create table if not exists public.library_settings (
  id text primary key default 'default',
  ai_mode boolean default true,
  gemini_api_key text default '',
  two_rows_always boolean default true,
  reserve_percent integer default 5,
  eye_level_min integer default 6,
  eye_level_max integer default 8,
  genre_order jsonb default '[]'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists public.family_members (
  id text primary key,
  name text not null,
  avatar text default 'А',
  role text default 'member',
  can_scan boolean default true,
  can_edit boolean default true,
  can_move boolean default true,
  can_config boolean default false,
  prioritize_eye_level boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.collections (
  id text primary key,
  title text not null,
  author text not null,
  genre text not null,
  series_type text default 'author',
  total_volumes integer default 0,
  notes text default '',
  created_at timestamptz default now()
);

create table if not exists public.books (
  id text primary key,
  title text not null,
  author text not null,
  genre text not null,
  subgenre text default '',
  annotation text default '',
  isbn text default '',
  year text default '',
  pages integer default 300,
  height_cm numeric(5,2) default 21.0,
  width_cm numeric(5,2) default 14.0,
  thickness_cm numeric(5,2) default 2.5,
  binding text default 'normal',
  collection_id text references public.collections(id) on delete set null,
  volume_number integer,
  cover_data text default '',
  cabinet_id text,
  shelf_number integer,
  row_position text default 'front',
  slot_index integer default 0,
  is_pinned boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.book_reviews (
  id text primary key,
  book_id text references public.books(id) on delete cascade,
  member_id text references public.family_members(id) on delete cascade,
  status text default 'unread',
  reaction text default 'none',
  rating integer check (rating >= 0 and rating <= 10) default 0,
  updated_at timestamptz default now(),
  unique(book_id, member_id)
);

alter table public.library_settings enable row level security;
alter table public.family_members enable row level security;
alter table public.collections enable row level security;
alter table public.books enable row level security;
alter table public.book_reviews enable row level security;

create policy "Family full access settings" on public.library_settings for all using (true) with check (true);
create policy "Family full access members" on public.family_members for all using (true) with check (true);
create policy "Family full access collections" on public.collections for all using (true) with check (true);
create policy "Family full access books" on public.books for all using (true) with check (true);
create policy "Family full access reviews" on public.book_reviews for all using (true) with check (true);

insert into public.library_settings (id, ai_mode, two_rows_always, series_together)
values ('default', true, true, true)
on conflict (id) do nothing;
