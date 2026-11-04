# ADR 006: RLS everywhere

Status: Accepted (M0)

## Decision

**RLS everywhere.** Anonymous users read `status='published'` content. Editors (role claim) read and write drafts. Users own their workspace rows. Nothing writes with the service key from the browser.

## Consequences

Decided in design review and M0 planning. See `docs/architecture.md` for context.
