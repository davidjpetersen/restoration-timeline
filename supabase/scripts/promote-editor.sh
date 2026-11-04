#!/usr/bin/env bash
# Make an existing local user an editor: pnpm db:promote you@example.com
# The user must have signed in once (magic link) so a profile exists. Local dev database only.
set -euo pipefail
email="${1:?usage: pnpm db:promote <email>}"
url="${DATABASE_URL:-postgresql://postgres:postgres@127.0.0.1:54322/postgres}"
psql "$url" -v email="$email" <<'SQL'
update public.profiles set role = 'editor'
where user_id = (select id from auth.users where email = :'email');
SQL
