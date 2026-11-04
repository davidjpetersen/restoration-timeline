# Restoration Timeline: planning docs

## Context

The repo (`davidjpetersen/restoration-timeline`) is empty. The only spec is the iPad design canvas (12 boards: shell/kit, Timeline, Event, People, Places, Sources, 4-level Zoom, Zoom interactive, Evidence & Stance matrix, Deep-dive hour view, Living-banners spec).

This is a planning-only pass, with no application code. The outcome is an agreed architecture, data model, prioritized backlog and phased roadmap. After approval these are written to `docs/` in the repo.

**Decisions already made (from you):**

| Topic          | Decision                                                                     |
| -------------- | ---------------------------------------------------------------------------- |
| Delivery       | Installable PWA **SPA** now (Vite + React), keep URLs SSR-friendly for later |
| Authoring      | Solo editor with an in-app admin (draft/published), no review queue in v1    |
| Offline        | Online-only v1; cache the app shell and recent reads only                    |
| pgvector scope | Hybrid search + "related items" recommendations. Cited Q&A (RAG) is deferred |

**Targets:** iPad (landscape 1180×820 is the design baseline; portrait and iPad Pro too) and desktop (≥1280). Touch first, pointer and keyboard supported.

---

## Index

- [design-inventory.md](design-inventory.md)
- [architecture.md](architecture.md)
- [data-model.md](data-model.md)
- [backlog.md](backlog.md)
- [roadmap.md](roadmap.md)
- [design-decisions.md](design-decisions.md)
- [risks.md](risks.md)
- [adr/](adr/): one stub per key decision
