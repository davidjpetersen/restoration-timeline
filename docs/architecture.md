# Architecture

```
iPad Safari / Desktop browsers (PWA)
  React 19 + TS + Vite SPA
  ├─ UI: Tailwind v4 + shadcn/ui (Radix) + custom timeline/map/matrix
  ├─ Routing + URL state: TanStack Router (typed search params)
  ├─ Server state: TanStack Query    Local UI state: Zustand
  └─ Service worker (Workbox): app shell + recent reads
            │ HTTPS (supabase-js, anon/authed JWT)
Supabase
  ├─ Postgres: content tables + RLS, PostGIS, pgvector (halfvec + HNSW), pg_trgm, FTS
  │     RPCs: timeline_window(), search_hybrid(), related(), person_life(), journey_geojson()
  ├─ Auth: magic link + Sign in with Apple/Google; role claim in app_metadata
  ├─ Storage: media (public CDN), map tiles (PMTiles), banner cache
  ├─ Edge Functions (Deno): embed-query, embed-worker, import/seed, [stretch] banner-gen
  ├─ pgmq + pg_cron: embedding queue, density-histogram refresh, snapshot export
  └─ Realtime: not needed in v1
```

### Stack choices and rationale

| Concern | Choice | Why / notes |
|---|---|---|
| Build | **Vite + React 19 + TypeScript (strict)** | Matches the SPA decision. Fast HMR, simple static deploy. |
| Router | **TanStack Router** | Timeline view state (level, window lo/hi, selected event, layers) is URL state, so every view is a deep link. Typed search params fit this. React Router is an acceptable fallback. |
| Data | **TanStack Query + supabase-js** with generated DB types (`supabase gen types`) | Cache keyed by *quantized* window. Prefetch neighbours. |
| UI kit | **Tailwind v4 + shadcn/ui**. **Keep it.** | shadcn covers the chrome: Tabs, ToggleGroup (segmented control), Sheet/Drawer (vaul, bottom sheets on iPad), Command (search), Popover, Tooltip, Sonner. The signature surfaces (timeline, scrubber, stance matrix, lanes) are custom and are not a component-library problem. |
| Design tokens | Map the canvas CSS vars into the Tailwind `@theme`: Charcoal #1C1F24, Ivory #F8F4EA, Parchment #EFE6DB, Taupe #D6C7B2. Section accents: Timeline #7B6FF0, People #4B7A5A, Places #3C7BA8, Events #C7963B, Conflict #B85C57. Fonts: Playfair Display (headings/narrative) and Inter (UI). | Each section owns one accent, so it is a token per section. |
| Timeline render | DOM + SVG with `d3-scale`/`d3-array`, pointer events via `@use-gesture/react`; `motion` for lift/crossfade | A few hundred nodes at most, because the server clusters. Canvas is only a fallback if profiling on an iPad shows a problem. |
| Map | **MapLibre GL JS** + self-hosted **PMTiles** (Protomaps) in Storage | No per-load fees and no token. Style can be made period-appropriate. Journeys are GeoJSON layers (solid = known, dashed = estimated). |
| Network view | `d3-force` (or Cytoscape) on the relationship graph | Deferred past MVP. |
| PWA | `vite-plugin-pwa` (Workbox) | Add-to-Home-Screen on iPad, shell caching. Note that iOS can evict storage, so don't promise offline. |
| Testing | Vitest + Testing Library, MSW, **Playwright with WebKit** (iPad viewport and touch), pgTAP for RLS and RPCs, Storybook for kit and a11y (axe) | Safari/WebKit is the real target, so it is tested explicitly. |
| Quality | ESLint, Prettier, `tsc --noEmit`, GitHub Actions CI, Supabase CLI migrations, preview deploys | |
| Observability | Sentry (frontend), Supabase logs | |

### Key architectural decisions (to be written up as ADRs)

1. **URL is the source of truth for the view.** `?level=decade&lo=1820&hi=1830&sel=evt_…&layers=people,places`. Gestures update transient state, then commit to the URL on settle.
2. **Server clusters, client renders.** `timeline_window(lo, hi, level, layers)` returns ≤~200 items: cards, notes (chips) and clusters with counts. Cards vs notes are driven by `importance` and `min_level`. The client never receives the whole corpus.
3. **Density histogram for the scrubber** is a materialized view (events per bucket), refreshed on publish.
4. **Honest time model.** Every event stores `starts_at`, `ends_at`, `precision` (year/month/day/hour), and `certainty` (exact/approximate/disputed). Approximate times render as ranges. Per-source time claims power "Accounts differ on timing".
5. **Deep-dive windows** are editor-flagged. Day/Hour zoom unlocks only inside them.
6. **RLS everywhere.** Anonymous users read `status='published'` content. Editors (role claim) read and write drafts. Users own their workspace rows. Nothing writes with the service key from the browser.
7. **Rights-aware retrieval (important).** Sources carry a `rights_status`. Only our own writing (event narratives, claim summaries, assessor rationales) and public-domain or licensed text are chunked and embedded. We do **not** index or reproduce full text of copyrighted books (e.g. 20th/21st-century biographies). Passages store short excerpts and locators only, within fair-use norms, with a "verify before publishing" flag.
8. **pgvector kept proportionate.** The corpus is thousands of rows, not millions. Use `halfvec` + HNSW anyway (cheap, future-proof). Embeddings live in one `embeddings` table keyed by (entity, chunk, model) so models can be swapped by re-embedding in the background.
9. **Provider-abstracted embeddings** behind an Edge Function. Default candidate: OpenAI `text-embedding-3-small` (1536 → `halfvec(1536)`); zero-cost alternative: Supabase built-in `gte-small` (384). Decide in a Phase 4 spike on a small labelled eval set.
10. **Recommendations = vector similarity + graph signals + diversity.** The score blends embedding similarity with shared people/places/themes and time proximity, then diversifies results (MMR). Every recommendation is a real record, so there is no generation or hallucination risk.

---

