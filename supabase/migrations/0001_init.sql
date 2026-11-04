-- M0 baseline: user profiles, app roles, and the JWT role claim used by RLS.
-- Content tables (events, people, places, ...) arrive in M1 (DAT-1).

create type public.app_role as enum ('reader', 'editor', 'admin');

create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  role public.app_role not null default 'reader',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Role helpers read the signed JWT claim set by custom_access_token_hook (never user-editable).
create function public.current_app_role()
returns public.app_role
language sql
stable
as $$
  select coalesce(nullif(auth.jwt() ->> 'user_role', ''), 'reader')::public.app_role
$$;

create function public.is_editor()
returns boolean
language sql
stable
as $$
  select public.current_app_role() in ('editor', 'admin')
$$;

-- Every new auth user gets a reader profile.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id) values (new.id);
  return new;
end
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Privileges: anon has none. Signed-in users can read (subject to RLS) and edit only display_name.
-- Role changes are made with the service role or SQL, never by the user.
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;

create policy "read own profile" on public.profiles
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy "editors read all profiles" on public.profiles
  for select to authenticated
  using ((select public.is_editor()));

create policy "update own profile" on public.profiles
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Supabase Auth calls this hook to add the `user_role` claim to every access token.
create function public.custom_access_token_hook(event jsonb)
returns jsonb
language plpgsql
stable
as $$
declare
  claims jsonb := event -> 'claims';
  found_role public.app_role;
begin
  select p.role into found_role
  from public.profiles p
  where p.user_id = (event ->> 'user_id')::uuid;

  claims := jsonb_set(claims, '{user_role}', to_jsonb(coalesce(found_role, 'reader')::text));
  return jsonb_set(event, '{claims}', claims);
end
$$;

grant usage on schema public to supabase_auth_admin;
grant execute on function public.custom_access_token_hook(jsonb) to supabase_auth_admin;
revoke execute on function public.custom_access_token_hook(jsonb) from authenticated, anon, public;
grant select on public.profiles to supabase_auth_admin;

create policy "auth admin reads profiles for the token hook" on public.profiles
  for select to supabase_auth_admin
  using (true);
