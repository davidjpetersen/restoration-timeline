# ADR 004: Honest time model

Status: Accepted (M0)

## Decision

**Honest time model.** Every event stores `starts_at`, `ends_at`, `precision` (year/month/day/hour), and `certainty` (exact/approximate/disputed). Approximate times render as ranges. Per-source time claims power "Accounts differ on timing".

## Consequences

Decided in design review and M0 planning. See `docs/architecture.md` for context.
