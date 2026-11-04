# ADR 007: Rights-aware retrieval (important)

Status: Accepted (M0)

## Decision

**Rights-aware retrieval (important).** Sources carry a `rights_status`. Only our own writing (event narratives, claim summaries, assessor rationales) and public-domain or licensed text are chunked and embedded. We do **not** index or reproduce full text of copyrighted books (e.g. 20th/21st-century biographies). Passages store short excerpts and locators only, within fair-use norms, with a "verify before publishing" flag.

## Consequences

Decided in design review and M0 planning. See `docs/architecture.md` for context.
