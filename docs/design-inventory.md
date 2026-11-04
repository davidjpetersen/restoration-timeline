# Design inventory

**Navigation (sidebar, 190px):** Timeline, People, Places, Themes, Sources, Search. My Workspace has Saved, Collections, Notes, History. Settings is at the bottom.

**Screens designed:**

- Timeline: decade nav, ruler, event cards, people lanes, places strip, layers bar, scrubber/zoom window, detail side panel.
- Time zoom: Era (clusters) → Decade (cards + notes) → Year → Month. Pinch, tap-to-zoom, and a draggable window on the scrubber.
- Deep-dive windows: Day/Hour levels exist only inside editor-flagged "dense" windows (e.g. June 27, 1844). They use a magnified axis, approximate time ranges, and "accounts differ" bars.
- Event page: Overview, Evidence, Interpretations, People, Places, Sources, Connections.
- People page: bio, life timeline, "A Life in Motion" by place, relationships, external records.
- Places and Maps: map, journeys (known/estimated routes), layers.
- Sources: library list, detail, claims, responses/related works.
- Evidence & Stance matrix: claims plotted by stance (sympathetic↔skeptical) × grounding (evidence), with assessments.
- Stretch: living banners (generated or archival hero images, cached by "scene key").

**Design gaps to resolve before or during build (not designed):** Themes page, Search screen, Saved/Collections/Notes/History, Settings, the Interpretations and Connections tabs, People → Map and Relationships (network) tabs, portrait/iPad-Pro layouts, loading/empty/error states, sign-in, editor/admin screens. These are backlog items tagged `design`.

**Design QA findings to carry forward:**

- Several controls are 32–38px. The target is ≥44px (scrubber handles are 32px wide).
- Many labels are 10.5–11px.
- White text sits on gradient skies and needs a contrast check.
- Sample data in the mockups is explicitly "Sample · draft" and is **not** real content.

---
