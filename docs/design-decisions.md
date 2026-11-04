# Design review decisions

| #   | Topic                  | Decision                                                                                                     |
| --- | ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| D1  | Matrix quadrant labels | Neutral, symmetric labels by position and evidence; drop "Hagiography"/"Polemic"                             |
| D2  | Content scope          | Curate core arc 1820–1846 (~100 verified events); scrubber stays 1780s–1860s                                 |
| D3  | Themes                 | Themes index + theme page that is the timeline filtered to the theme, plus linked people/sources             |
| D4  | Touch targets          | Keep visuals; every control gets a ≥44px hit area; minimum text ~12px                                        |
| D5  | Responsive             | Landscape/desktop: docked detail panel, stretching timeline. Portrait iPad: bottom sheet + icon-rail sidebar |
| D6  | Interpretations        | Grouped positions side by side, each citing claims and sources, no editorial verdict                         |
| D7  | Deep-dive windows      | Editor flags manually in admin                                                                               |
| D8  | Hero imagery           | Procedural gradient hero only in v1                                                                          |
| D9  | Color scheme           | Light only in v1; no dark mode                                                                               |
| D10 | Search                 | Both a sidebar Search page and a command palette                                                             |

## Deliberately unspecified (deferred)

Left open on purpose. "Needed by" is the point where building stalls without a decision.

| Item                              | Needed by                    | Default if still undecided                                       |
| --------------------------------- | ---------------------------- | ---------------------------------------------------------------- |
| Sign-in screens                   | Phase 0 (FND-8 auth)         | Use the Supabase/shadcn default form, styled with the kit tokens |
| Empty, loading and error states   | Phase 1 (first real screens) | Shared skeleton, empty and error components in the kit           |
| Event "Connections" visual        | Phase 2 (EV-3)               | Simple linked list; network view stays P2                        |
| People Map and Relationships tabs | Phase 2 (PP-3)               | Hide the tabs until designed                                     |
| Settings contents                 | Phase 5 (WS-5)               | Default layers, text size, reduce motion                         |
