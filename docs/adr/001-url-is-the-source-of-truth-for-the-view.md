# ADR 001: URL is the source of truth for the view

Status: Accepted (M0)

## Decision

**URL is the source of truth for the view.** `?level=decade&lo=1820&hi=1830&sel=evt_…&layers=people,places`. Gestures update transient state, then commit to the URL on settle.

## Consequences

Decided in design review and M0 planning. See `docs/architecture.md` for context.
