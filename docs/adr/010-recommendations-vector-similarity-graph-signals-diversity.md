# ADR 010: Recommendations = vector similarity + graph signals + diversity

Status: Accepted (M0)

## Decision

**Recommendations = vector similarity + graph signals + diversity.** The score blends embedding similarity with shared people/places/themes and time proximity, then diversifies results (MMR). Every recommendation is a real record, so there is no generation or hallucination risk.

## Consequences

Decided in design review and M0 planning. See `docs/architecture.md` for context.
