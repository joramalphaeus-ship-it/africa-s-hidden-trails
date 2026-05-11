
-- PROFILES
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  membership text not null default 'free' check (membership in ('free','silver','gold','platinum')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email,'@',1)), new.raw_user_meta_data->>'avatar_url')
  on conflict (id) do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- updated_at helper
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- SAVED TRIPS
create table public.saved_trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  destination_name text not null,
  country text,
  image_url text,
  notes text,
  created_at timestamptz not null default now()
);
alter table public.saved_trips enable row level security;
create policy "Users view own saved trips" on public.saved_trips for select using (auth.uid() = user_id);
create policy "Users create own saved trips" on public.saved_trips for insert with check (auth.uid() = user_id);
create policy "Users delete own saved trips" on public.saved_trips for delete using (auth.uid() = user_id);

-- COMMUNITY POSTS
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  excerpt text,
  body text not null,
  cover_url text,
  country text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.posts enable row level security;
create policy "Anyone can read published posts" on public.posts for select using (published = true or auth.uid() = author_id);
create policy "Users create own posts" on public.posts for insert with check (auth.uid() = author_id);
create policy "Users update own posts" on public.posts for update using (auth.uid() = author_id);
create policy "Users delete own posts" on public.posts for delete using (auth.uid() = author_id);
create trigger posts_updated_at before update on public.posts
  for each row execute function public.set_updated_at();

-- MPESA TRANSACTIONS
create table public.mpesa_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  phone text not null,
  amount numeric(12,2) not null,
  reference text not null,
  description text,
  checkout_request_id text,
  merchant_request_id text,
  status text not null default 'pending' check (status in ('pending','success','failed','cancelled')),
  result_desc text,
  mpesa_receipt text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.mpesa_transactions enable row level security;
create policy "Users view own transactions" on public.mpesa_transactions for select using (auth.uid() = user_id);
create policy "Users insert own transactions" on public.mpesa_transactions for insert with check (auth.uid() = user_id);
create trigger mpesa_updated_at before update on public.mpesa_transactions
  for each row execute function public.set_updated_at();
create index mpesa_checkout_idx on public.mpesa_transactions(checkout_request_id);
