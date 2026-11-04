begin;
select plan(11);

-- Fixtures (run as the postgres superuser). The signup trigger creates the profiles.
insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'reader@example.test'),
  ('22222222-2222-2222-2222-222222222222', 'editor@example.test'),
  ('33333333-3333-3333-3333-333333333333', 'other@example.test');

select is((select count(*) from public.profiles), 3::bigint,
  'signup trigger creates a profile per auth user');

update public.profiles set role = 'editor' where user_id = '22222222-2222-2222-2222-222222222222';

-- anon has no access at all
set local role anon;
select throws_ok($$select * from public.profiles$$, '42501', null,
  'anon cannot read profiles');
reset role;

-- reader
set local role authenticated;
select set_config('request.jwt.claims',
  '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated","user_role":"reader"}', true);

select is((select count(*) from public.profiles), 1::bigint,
  'reader sees exactly one profile');
select is((select user_id from public.profiles), '11111111-1111-1111-1111-111111111111'::uuid,
  'reader sees their own profile');
select is_empty($$select 1 from public.profiles where user_id = '33333333-3333-3333-3333-333333333333'$$,
  'reader cannot see another user''s profile');
select throws_ok($$update public.profiles set role = 'admin' where user_id = '11111111-1111-1111-1111-111111111111'$$,
  '42501', null, 'reader cannot change their own role');
select lives_ok($$update public.profiles set display_name = 'Reader' where user_id = '11111111-1111-1111-1111-111111111111'$$,
  'reader can edit their own display name');
select is_empty(
  $$with u as (update public.profiles set display_name = 'x'
    where user_id = '33333333-3333-3333-3333-333333333333' returning 1) select 1 from u$$,
  'reader cannot edit another user''s profile');

-- editor
select set_config('request.jwt.claims',
  '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated","user_role":"editor"}', true);
select is((select count(*) from public.profiles), 3::bigint,
  'editor reads all profiles');
reset role;

-- token hook adds the right claim
select is(
  public.custom_access_token_hook(jsonb_build_object(
    'user_id', '22222222-2222-2222-2222-222222222222', 'claims', '{}'::jsonb)) -> 'claims' ->> 'user_role',
  'editor', 'hook adds the editor role claim');
select is(
  public.custom_access_token_hook(jsonb_build_object(
    'user_id', '11111111-1111-1111-1111-111111111111', 'claims', '{}'::jsonb)) -> 'claims' ->> 'user_role',
  'reader', 'hook adds the reader role claim');

select * from finish();
rollback;
