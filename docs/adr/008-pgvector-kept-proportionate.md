# ADR 008: pgvector kept proportionate

Status: Proposed

## Decision

**pgvector kept proportionate.** The corpus is thousands of rows, not millions. Use `halfvec` + HNSW anyway (cheap, future-proof). Embeddings live in one `embeddings` table keyed by (entity, chunk, model) so models can be swapped by re-embedding in the background.

## Consequences

To be completed before Phase 1.
