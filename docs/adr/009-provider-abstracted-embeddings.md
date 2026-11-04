# ADR 009: Provider-abstracted embeddings

Status: Proposed

## Decision

**Provider-abstracted embeddings** behind an Edge Function. Default candidate: OpenAI `text-embedding-3-small` (1536 → `halfvec(1536)`); zero-cost alternative: Supabase built-in `gte-small` (384). Decide in a Phase 4 spike on a small labelled eval set.

## Consequences

Open until the Phase 4 spike (SE-6) compares models on a labelled eval set.
