-- Fresh-install baseline matching the existing web app. Existing hosted projects require
-- schema comparison and migration-history adoption, never replay of scripts/legacy.
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  bio text,
  avatar_url text,
  grid_ratio text not null default 'square' check (grid_ratio in ('square', 'portrait')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  caption text,
  subtitle text,
  grid_position integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published')),
  scheduled_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.post_media (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  media_url text not null,
  media_type text not null check (media_type in ('image', 'video')),
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_profiles_user_id on public.profiles(user_id);
create index if not exists idx_posts_profile_id on public.posts(profile_id);
create index if not exists idx_posts_grid_position on public.posts(profile_id, grid_position);
create index if not exists idx_post_media_post_id on public.post_media(post_id, position);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.post_media enable row level security;

do $$ begin
  create policy profiles_owner on public.profiles for all to authenticated
    using (user_id = auth.uid()) with check (user_id = auth.uid());
exception when duplicate_object then null; end $$;

do $$ begin
  create policy posts_owner on public.posts for all to authenticated
    using (exists (select 1 from public.profiles p where p.id = profile_id and p.user_id = auth.uid()))
    with check (exists (select 1 from public.profiles p where p.id = profile_id and p.user_id = auth.uid()));
exception when duplicate_object then null; end $$;

do $$ begin
  create policy post_media_owner on public.post_media for all to authenticated
    using (exists (select 1 from public.posts p join public.profiles a on a.id = p.profile_id
      where p.id = post_id and a.user_id = auth.uid()))
    with check (exists (select 1 from public.posts p join public.profiles a on a.id = p.profile_id
      where p.id = post_id and a.user_id = auth.uid()));
exception when duplicate_object then null; end $$;

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles, public.posts, public.post_media to authenticated;

-- Public reads preserve the current getPublicUrl-based web client. Private signed media
-- requires a coordinated client/storage migration before launch; do not put private media here.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('posts', 'posts', true, 52428800, array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/quicktime']),
  ('avatars', 'avatars', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

do $$ begin
  create policy gridflow_media_read on storage.objects for select
    using (bucket_id in ('posts', 'avatars'));
exception when duplicate_object then null; end $$;

do $$ begin
  create policy gridflow_media_insert on storage.objects for insert to authenticated
    with check (bucket_id in ('posts', 'avatars') and exists
      (select 1 from public.profiles p where p.id::text = (storage.foldername(name))[1] and p.user_id = auth.uid()));
exception when duplicate_object then null; end $$;

do $$ begin
  create policy gridflow_media_update on storage.objects for update to authenticated
    using (bucket_id in ('posts', 'avatars') and exists
      (select 1 from public.profiles p where p.id::text = (storage.foldername(name))[1] and p.user_id = auth.uid()))
    with check (bucket_id in ('posts', 'avatars') and exists
      (select 1 from public.profiles p where p.id::text = (storage.foldername(name))[1] and p.user_id = auth.uid()));
exception when duplicate_object then null; end $$;

do $$ begin
  create policy gridflow_media_delete on storage.objects for delete to authenticated
    using (bucket_id in ('posts', 'avatars') and exists
      (select 1 from public.profiles p where p.id::text = (storage.foldername(name))[1] and p.user_id = auth.uid()));
exception when duplicate_object then null; end $$;
