# ADR 002: Server clusters, client renders

Status: Accepted (M0)

## Decision

**Server clusters, client renders.** `timeline_window(lo, hi, level, layers)` returns ≤~200 items: cards, notes (chips) and clusters with counts. Cards vs notes are driven by `importance` and `min_level`. The client never receives the whole corpus.

## Consequences

Decided in design review and M0 planning. See `docs/architecture.md` for context.
