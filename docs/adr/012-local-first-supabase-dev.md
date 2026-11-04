# ADR 012: Develop against a local Supabase stack first

Status: Accepted (M0)

## Decision

Schema, seed data and pgTAP tests live in `supabase/` and run against the local stack (`supabase start`, Docker). No hosted Supabase project exists during M0.

## Consequences

- Migrations are the single source of truth; nothing is edited in a dashboard.
- A Vercel preview shows the shell but cannot sign in until a hosted project exists with the `VITE_SUPABASE_*` variables set. Create one hosted dev project before M1 so an editor can enter content from an iPad.
- The CI `db` job is the authoritative place the migrations and RLS tests run end to end.
