# Developer setup

## Prerequisites

- Node 22 (`.nvmrc`) and pnpm 10 (`corepack enable`)
- Docker Desktop (only for the local database)

## Web app

```bash
pnpm install
pnpm dev            # http://localhost:5173
```

Checks (all run in CI):

```bash
pnpm lint
pnpm typecheck
pnpm test           # Vitest unit tests
pnpm build
pnpm --filter web build-storybook && pnpm e2e   # Playwright + axe + 44px hit-area audit
pnpm --filter web storybook                     # http://localhost:6006
```

`pnpm e2e` uses Chromium locally and WebKit in CI (`PW_BROWSER=webkit`), so iPad Safari behaviour is verified in CI.

## Local database (Supabase)

```bash
pnpm db:start       # supabase start; prints the API URL and anon key
pnpm db:reset       # re-apply migrations and seed
pnpm db:test        # pgTAP tests in supabase/tests
pnpm db:types       # regenerate web/src/lib/database.types.ts
pnpm db:stop
```

Copy `web/.env.example` to `web/.env.local` and set `VITE_SUPABASE_ANON_KEY` from `supabase start`. Magic-link emails appear in Inbucket at http://127.0.0.1:54324.

To make yourself an editor locally, sign in once, then:

```bash
pnpm db:promote you@example.com
```

Without the env vars the app still runs; the sign-in page says sign-in is not configured.

## Deploying

The app deploys through Vercel's Git integration (ADR 011): project root `web/`, build command `pnpm build`, output `dist`. Open the preview URL in Safari on an iPad and use Share, then Add to Home Screen, to check installability.
