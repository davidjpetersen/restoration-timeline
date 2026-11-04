# Backlog

Priority: **P0** = MVP, **P1** = fast follow, **P2** = later/stretch. Size: S ≤2d, M ≈1wk, L ≈2wk. Phase refers to §5. Estimates are rough, for one to two developers.

### E0 Foundations (Phase 0)

- FND-1 P0 S: Repo scaffold (pnpm; `web/`, `supabase/`, `docs/`), TS strict, ESLint/Prettier, Husky.
- FND-2 P0 S: GitHub Actions: lint, typecheck, unit tests, Playwright WebKit smoke, preview deploy.
- FND-3 P0 S: Supabase project and local dev (CLI, migrations, seed, `gen types`). Dev/prod separation.
- FND-4 P0 M: Tailwind v4 theme from design tokens, fonts, shadcn init, base kit (Button, Tabs, Segmented, Pill, Card, Sheet, Command, Avatar, Badge).
- FND-5 P0 M: App shell (sidebar, hero band, tab bar) responsive across iPad landscape/portrait and desktop. Sidebar becomes a rail in portrait.
- FND-6 P0 S: TanStack Router with typed search params. Layout routes per section.
- FND-7 P0 S: PWA manifest, icons, shell caching, iOS meta (standalone, safe areas).
- FND-8 P0 M: Auth (magic link, Apple/Google), role claim, RLS test harness (pgTAP).
- FND-9 P0 S: ADRs 001–010 (from §2) and a "content & rights policy" doc.
- FND-10 P0 M: Storybook with the a11y addon. Touch-target ≥44px audit of the kit.

### E1 Core schema & content pipeline (Phase 1)

- DAT-1 P0 L: Migration v1: periods, events, people, places, themes, join tables, media, RLS.
- DAT-2 P0 M: Time model (`precision`/`certainty`), importance/min_level, GiST range index.
- DAT-3 P0 M: Import pipeline: CSV/JSON → staging → validated upsert (idempotent, dry-run). Seed from verified data only.
- DAT-4 P0 S: Media upload (Storage buckets, rights/credit required, alt text required).
- DAT-5 P1 M: `revisions` audit trail and publish workflow (draft → published).
- DAT-7 P0 L: Verified seed set of ~100 events covering 1820–1846 (D2). Every record sourced and checked before import; scrubber range stays 1780s–1860s.
- DAT-6 P0 S: Seed fixtures for dev (clearly labeled fake) kept apart from real content.

### E2 Timeline (Phases 1–2)

- TL-1 P0 L: `timeline_window` RPC with server-side clustering and cards-vs-notes by level.
- TL-2 P0 L: Timeline canvas at Decade level (ruler, event cards, stems, selected-card glow, dot rail).
- TL-3 P0 M: Event detail side panel (right sheet on iPad, inline on desktop).
- TL-4 P0 L: Four zoom levels (Era/Decade/Year/Month): zoom control, breadcrumb, tap-to-zoom, cluster bubbles.
- TL-5 P0 L: Scrubber with draggable window handles (≥44px hit area), density bars from `timeline_density`, snap + settle semantics.
- TL-6 P0 M: Pinch-to-zoom and pan with `@use-gesture`, tuned for iPad Safari (`touch-action`, no page zoom). Keyboard and mouse-wheel equivalents on desktop.
- TL-7 P0 M: Layers bar (People / Places / Themes toggles) persisted in URL and settings.
- TL-8 P1 L: People lanes (lifespan paths with presence markers).
- TL-9 P1 M: Places strip under the timeline.
- TL-10 P1 L: Deep-dive windows (flag in admin, magnified axis, collapsed quiet-hour bubbles, approximate-range bars, Day/Hour unlock).
- TL-11 P1 M: "Accounts differ on timing" component backed by `event_time_claims`.
- TL-12 P0 S: Dynamic sky/hero backdrop per level, place and season (procedural CSS, no images). This is the v1 hero imagery (D8).
- TL-13 P0 M: Perf budget and profiling on a real iPad: 60fps pan, <100ms window commit, LCP <2.5s.

### E3 Event pages (Phase 1)

- EV-1 P0 M: Event page shell + Overview (key details, narrative, significance, mini-timeline).
- EV-2 P0 M: People/Places/Themes/Sources tabs with counts.
- EV-3 P1 M: Connections tab (event_links) and "In the timeline" neighbours.
- EV-4 P1 M: Evidence tab (claims and passages for the event) and Interpretations tab. `design`.

### E4 People (Phase 1–2)

- PP-1 P0 M: People index and Person page (bio, tags, stats, external records).
- PP-2 P0 M: Life timeline ("Emma's Life") using the shared timeline component at person scope.
- PP-3 P1 M: "A Life in Motion" (residences by place), Key Relationships (time-bounded, as-of selector).
- PP-4 P2 L: Relationship network view. `design`.

### E5 Places & Maps (Phase 2)

- PL-1 P0 M: Places list and Place page.
- PL-2 P0 L: MapLibre map with pins, selection and list sync, PMTiles hosting.
- PL-3 P1 L: Journeys (solid/dashed/colored routes, legend, journey detail).
- PL-4 P1 M: Map follows the timeline window (places relevant to the selected period).
- PL-5 P1 M: Map layers panel. `design`.

### E5b Themes (Phase 2, D3)

- THM-1 P0 M: Themes index page (list of themes with counts).
- THM-2 P0 M: Theme page = timeline filtered to the theme, plus linked people and sources.

### E6 Sources & Evidence (Phase 3)

- SR-1 P0 M: Source library (filters, types, list/detail).
- SR-2 P0 M: Source detail (metadata, author profile, responses and related works).
- SR-3 P0 L: Claims and passages with rights flags and excerpt limits.
- SR-4 P0 L: Assessment model: questions, method versions, claim assessments, derived tentative/not-assessed states.
- SR-5 P0 L: Stance matrix (SVG scatter, neutral symmetric quadrant labels, source chips, focus/selection, selected-claim panel). 44px hit areas on dots.
- SR-6 P1 L: Editor assessment UI (create assessment, attach passages, draft/final).
- SR-7 P1 M: Citation links from events/claims to passages.
- SR-8 P0 S: Finalize neutral, symmetric quadrant labels by position and evidence (e.g. "Sympathetic, thinly evidenced"); drop "Hagiography"/"Polemic" (D1). Keep the "stance, not quality" framing and a methodology note before publishing.

### E7 Search & Recommendations (Phases 1, 4)

- SE-1 P0 M: Keyword search (FTS + trigram) with the Command palette and a full Search page. `design`.
- SE-2 P0 M: Embedding pipeline: `embeddings` table, queue, chunking rules, rights gating, `content_hash` re-embed.
- SE-3 P0 M: `embed-query` Edge Function with rate limit and cache.
- SE-4 P0 M: `search_hybrid` (RRF).
- SE-5 P0 L: `related()`: vector + graph + time proximity + MMR. "Related" rails on Event/Person/Place/Source.
- SE-6 P1 M: Offline eval set (~50 labelled queries / related pairs), precision@k tracking, model comparison spike.
- SE-7 P2 L: Cited Q&A (RAG) limited to rights-cleared text. **Deferred.**

### E8 Workspace (Phase 5)

- WS-1 P0 M: Saved items (bookmark toggle everywhere).
- WS-2 P1 M: Collections. `design`.
- WS-3 P1 M: Notes (anchored to entities/passages). `design`.
- WS-4 P1 S: History and "continue where you left off".
- WS-5 P1 S: Settings (default layers, text size, reduce motion). `design`.

### E9 Admin / editor (Phases 1–3, solo editor)

- AD-1 P0 L: Editor shell, protected routes, entity CRUD (events/people/places/sources/themes) with validation.
- AD-2 P0 M: Relationship pickers (people/places/sources on an event), date-precision input.
- AD-3 P0 M: Publish/unpublish, draft preview.
- AD-4 P1 M: Deep-dive window editor. P1 M: stance-assessment editor (SR-6).
- AD-5 P1 S: Media rights/credit review list.

### E12 Responsive design (Phase 0–2, D5)

- RD-1 P0 M: `design` Portrait iPad layouts: icon-rail sidebar, detail panel as bottom sheet.
- RD-2 P0 M: `design` Wide-desktop layouts: timeline stretches, detail panel docked.
- RD-3 P0 S: Breakpoint and layout-mode rules (dock / sheet / rail) in the app shell.

### E10 Quality, a11y, performance (continuous)

- QA-1 P0: Playwright WebKit iPad flows (open timeline, zoom, select event, open person).
- QA-2 P0: pgTAP RLS tests (anon, reader, editor, other-user isolation).
- QA-3 P0: WCAG 2.1 AA pass (contrast on gradients, focus order, VoiceOver, `aria-label`s on icon buttons, reduced motion).
- QA-4 P1: Error/empty/loading states for every screen. `design`.
- QA-5 P1: Bundle budget, route-level code splitting (map and network lazily loaded).
- QA-6 P1: Sentry, uptime check, backup/restore drill.

### E11 Stretch

- BN-1 P0: Procedural banner per level/place/season (no AI). Delivered by TL-12 (D8).
- BN-2 P2: Curated archival banner selection from `media_assets`.
- BN-3 P2 L: Scene-key cache and generated banners (Edge Function, moderation, review queue, kill switch), per the spec board.
- OF-1 P2 L: Offline era downloads (IndexedDB/SQLite-wasm + sync).
- SS-1 P2 L: SSR/prerender for public pages (Next.js or Vite SSR) and link-preview metadata.
- MU-1 P2: Multi-editor roles, review queue, audit UI.

---
