# Content and rights policy

Applies to everything stored, shown or indexed by the app. Enforced in the data model (`rights_status` on sources, passages and media) and in the import pipeline (DAT-3).

## Principles

1. **Sample data is not content.** The design canvas contains placeholder titles, claims, stance scores and dates. None of it is imported. Every published record is verified against a real source first, and dev fixtures are labelled fake and kept separate (DAT-6).
2. **Never fabricate sources.** If a source, quotation or citation cannot be verified, it is left out and the gap is flagged for the editor.
3. **Prefer authentic and primary material**, then reputable secondary work, and say which tier a source belongs to (`tier: primary | secondary`).

## Rights statuses

| Status          | Meaning                            | Allowed                                                                                             |
| --------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------- |
| `public_domain` | No copyright restriction           | Full text may be stored, shown and indexed for search and recommendations                           |
| `licensed`      | Permission or open license on file | As the license allows; credit shown                                                                 |
| `restricted`    | In copyright, no permission        | Metadata, our own summaries, short excerpts with locator only; **no** full-text storage or indexing |
| `unknown`       | Not yet checked                    | Treated as `restricted` and cannot be published until resolved                                      |

## Excerpts

- Excerpts are short, always carry a locator (page, chapter, verse) and a `verified` flag, and are used to support a specific claim.
- No long passages or paraphrases that substitute for the source.

## Retrieval and embeddings (ADR 007)

- Only our own writing (event narratives, claim summaries, assessor rationales) and `public_domain`/`licensed` text are chunked and embedded.
- `restricted` works contribute only the editor-written claim summaries, never their text.

## Images and generated media

- Every image needs `credit`, `license`, `rights_status` and alt text before it can be published (DAT-4).
- v1 hero imagery is procedural CSS (D8). Any later AI-generated image must be labelled "AI-generated (historically informed)", store its prompt, model and version, and pass review.

## Evidence and stance assessments

- A stance score describes where a text leans, not its quality (D1). Quadrant labels are neutral and symmetric.
- Every assessment shows its method version, assessor and status. A methodology note is required before publishing (SR-8).
- Contested or sensitive topics are presented as grouped positions with sources and no editorial verdict (D6).

## Audience

If this app is used as course material for students, claims that are contested, recent, numerically specific or jurisdiction-specific must be reviewed as student-facing content before they go live. Confirm the audience before M3 content is published.
