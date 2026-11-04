# Roadmap

| Phase                                  | Theme                     | Contents                                                                    | Exit milestone                                                                                                              |
| -------------------------------------- | ------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **0. Foundations** (≈2 wk)             | Tooling and shell         | E0, ADRs, design-gap triage                                                 | **M0:** shell deployed, installable on iPad, CI green, auth + RLS tests                                                     |
| **1. Read-only core** (≈5 wk)          | Browse real content       | DAT-1..4, 6, 7; RD-1..3; TL-1..3, TL-12; EV-1..2; PP-1; PL-1; SE-1; AD-1..3 | **M1:** an editor can enter events; anyone can browse the Decade timeline, event, person, place pages and search by keyword |
| **2. Time & space** (≈5 wk)            | The signature interaction | TL-4..11, 13; THM-1..2; PL-2..4; PP-2..3; EV-3                              | **M2:** full Era→Month zoom, scrubber, lanes, deep-dive window, map + journeys, perf budget met on iPad                     |
| **3. Sources & evidence** (≈5 wk)      | Scholarly layer           | E6 (SR-1..8), AD-4, EV-4                                                    | **M3:** source library, claims, stance matrix, editor assessments; rights policy enforced                                   |
| **4. Intelligence** (≈3–4 wk)          | pgvector                  | SE-2..6                                                                     | **M4:** hybrid search and "Related" rails on every entity, with eval metrics recorded                                       |
| **5. Workspace & beta polish** (≈4 wk) | Retention and quality     | E8, QA-3..6, design-gap screens                                             | **M5:** public beta                                                                                                         |
| **Later**                              | Stretch                   | Banners, offline, SSR, RAG, network view, multi-editor                      | Re-prioritized after beta                                                                                                   |

**Sequencing rationale:**

- Foundation and the content pipeline come before pixel work, because every screen depends on real data and the RPCs.
- The timeline (the riskiest UX) starts in Phase 1 at a single level, so iPad gesture and performance risk is found early.
- pgvector comes after there is enough real content to evaluate retrieval against. Keyword search ships first.
- The sources and evidence layer is the most editorially sensitive, so it comes after the browsing core is stable.

---
