# Risks and open items

1. **Content licensing.** Biographies and images may be copyrighted. The design shows quoted passages and cover art. Plan: excerpts only with locators, rights flags on `sources`, `passages` and `media_assets`, and no full-text indexing of copyrighted works. Needs your policy decision.
2. **Contested and sensitive subject matter** (translation, martyrdom, plural marriage). The stance matrix is an editorial judgment tool. Labels like "Hagiography" and "Polemic" are loaded, and method version and assessor are shown to mitigate this. Needs a methodology doc and a product review (SR-8) before publishing.
3. **Sample data in the design is not real content.** Titles, claims, stance scores and dates in the canvas are placeholders. Every published record has to be verified from real sources before import. The plan does not fabricate content or citations.
4. **iPad Safari performance and gestures** (pinch vs. page zoom, rubber banding, safe areas, storage eviction). Mitigation: Playwright WebKit plus real-device profiling from Phase 1.
5. **Time modelling edge cases:** approximate ranges, per-source disagreement, local time zones for hour-level events.
6. **Proportionality of AI infrastructure.** With a few thousand rows an exact scan would do. HNSW and the queue are cheap insurance, but don't build more than the eval justifies.
7. **If this becomes course material for students,** content claims would need review as student-facing (contested, numerically specific, jurisdiction/date-specific). Confirm the audience before Phase 3 content goes live.
8. **Embedding provider and cost** is undecided (see ADR 9).

