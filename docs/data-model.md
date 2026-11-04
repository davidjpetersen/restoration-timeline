# Data model

Conventions: UUID PKs, `slug` unique on public entities, `status` (`draft|published|archived`) + `created_by/updated_by/updated_at`, RLS on every table, FK-indexed join tables. A generic `revisions` table (entity, id, snapshot jsonb, editor, at) gives an audit trail cheaply.

### Entity-relationship overview

```
periods ─< events >─ event_people >─ people ─< person_relationships
   │          │  └─ event_places >─ places ─< place_periods
   │          ├─ event_themes >─ themes        └─ journeys ─< journey_stops
   │          ├─ event_links (event↔event "Connections")
   │          ├─ event_time_claims (per-source time ranges)
   │          └─ deep_dive_windows
   └─ events ─ event_sources >─ sources ─< source_authors >─ people(author)
                                  │ ├─< source_relations (responds_to / later_work / cites)
                                  │ └─< passages
                                  └─< claims ─< claim_assessments >─ assessments >─ questions
                                         └─ claim_passages / claim_events
media_assets  (used by events, people, places, sources, banners)
embeddings    (entity_type, entity_id, chunk_idx, model, halfvec)
banner_scenes (scene_key PK, … status, media_id, prompt/model/version, credit)   [stretch]
profiles / saved_items / collections(+items) / notes / view_history / user_settings
```

### Tables (essential columns)

**Time & structure**

- `periods(id, slug, title, tagline, kind[era|period], starts_on, ends_on, parent_id, accent)`. Examples: "1820s, The Restoration Begins", "Early Church (1830–1831)".
- `themes(id, slug, name, parent_id, summary)`.
- `events(id, slug, title, summary, narrative_md, significance jsonb[], period_id, primary_place_id, starts_at timestamptz, ends_at, precision, certainty, importance smallint, min_level, kind[key|note], cover_media_id, status)`. GiST index on `tstzrange(starts_at, coalesce(ends_at, starts_at))`.
- `event_people(event_id, person_id, role)`, `event_places(event_id, place_id, role)`, `event_themes`, `event_sources(event_id, source_id, passage_id?, note)`.
- `event_links(from_event_id, to_event_id, relation[precedes|causes|related|response_to], note)`. This backs "Connections (12)" and the network view.
- `event_time_claims(event_id, source_id, starts_at, ends_at, note)` for the "accounts differ on timing" bars.
- `deep_dive_windows(id, event_id?, label, starts_at, ends_at, magnification, tz)`. Hour-level data also needs the place's IANA tz.

**People**

- `people(id, slug, name, kind[figure|author|both], born_on/died_on + precision, birth_place_id, death_place_id, summary, bio_md, portrait_media_id, status)`. Authors such as a biographer live here too, so the "author profile" is the same entity.
- `person_roles(person_id, title, starts_on, ends_on)` for pills like "First Relief Society President".
- `person_relationships(a_id, b_id, type, label_a_to_b, label_b_to_a, starts_on, ends_on)`, e.g. "Mother-in-law", "Later husband". Time-bounded, so "Key relationships (c. 1842)" is a query.
- `person_residences(person_id, place_id, starts_on, ends_on)` for "A Life in Motion".
- `person_external_records(person_id, provider, label, url)`.

**Places & journeys**

- `places(id, slug, name, kind, geom geography(Point), region geography?, summary, tz, cover_media_id, status)`; `place_periods(place_id, starts_on, ends_on, significance[key|related])`.
- `journeys(id, slug, title, starts_on, ends_on, certainty[known|estimated], path geography(LineString)?)`, `journey_stops(journey_id, seq, place_id, arrived_on, departed_on)`, `journey_people`.

**Sources, claims, evidence**

- `sources(id, slug, title, subtitle, kind[book|article|document|revelation|interview|pamphlet|…], tier[primary|secondary], published_year, edition, publisher, genre, summary, citation_text, external_url, rights_status, cover_media_id, status)`.
- `source_authors(source_id, person_id, ordinal)`, `source_relations(from_id, to_id, relation[responds_to|later_work|cites|essays_on], note)`.
- `passages(id, source_id, locator, excerpt_short, rights_status, verified boolean)`.
- `claims(id, source_id, code 'C-007', text, topic, status)`; `claim_passages`; `claim_events/people/places` link claims to the graph.
- `questions(id, slug, text, scope)`, e.g. "How was the Book of Mormon translated?".
- `method_versions(id, version, rubric jsonb, published_on)`.
- `assessments(id, question_id, method_version_id, assessor_id, scope, status[draft|final], assessed_at)`.
- `claim_assessments(assessment_id, claim_id, stance numeric[0..1], grounding numeric[0..1], rationale, passage_count)`. Display state is derived: _assessed_ (≥3 passages) / _tentative_ (<3) / _not assessed_ (no row). `assessment_passages` links the supporting passages.
- `interpretations(id, event_id, title, summary, lean)` + `interpretation_claims` (the Event page "Interpretations" tab; Conflict accent).

**Media & AI**

- `media_assets(id, storage_path, kind, alt_text, credit, license, rights_status, source_url, width, height, ai_generated, status)`.
- `embeddings(id, entity_type, entity_id, chunk_idx, model, content_hash, embedding halfvec(1536), created_at)`; HNSW (`halfvec_cosine_ops`), unique `(entity_type, entity_id, chunk_idx, model)`. A queue (pgmq) re-embeds on `content_hash` change.
- Search: generated `tsvector` columns + `pg_trgm` on titles/names. `search_hybrid()` fuses keyword and vector ranks with Reciprocal Rank Fusion.
- `banner_scenes(scene_key pk = sha256(styleVersion, level, periodBucket, placeId, season, themeIds[0..2]), style_version, level, period_bucket, place_id, season, status[draft|approved|rejected|failed], media_id, prompt, model, model_version, credit, reviewed_by)` plus a small `banner_budget` table. Only in the stretch phase.

**User workspace (owner-only RLS)**

- `profiles(user_id, display_name, role[reader|editor|admin])`, `saved_items(user_id, entity_type, entity_id)`, `collections` and `collection_items`, `notes(user_id, entity_type, entity_id, body_md, anchor jsonb)`, `view_history`, `user_settings(layers, last_window)`.

### Key RPCs and views

`timeline_window`, `timeline_density` (materialized), `person_life`, `journey_geojson`, `search_hybrid`, `related(entity_type, id, k)`, `stance_matrix(question_id, assessment_id)`.

---
