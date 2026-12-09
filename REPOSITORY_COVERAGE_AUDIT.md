

## Persona research checkpoint — grouped base levels 49–70 active

The current research-only Persona coverage remains **113/205**, with **92 remaining**. This is separate from the calendar coverage totals and does not alter monthly closure classifications. The next grouped research unit covers base levels 49–70. Preliminary source review has begun, but no profile in that range is yet complete or added to the coverage total. The existing 90 detailed canonical records and all application data remain unchanged. Full skill-card, inheritance, acquisition, recipe-extraction and Social Link/evolution gate audits remain required before any of the 57 roster entries can be counted as fully researched.
# Inaba Log — Repository Coverage Audit

**Audit date:** 2026-12-03  
**Audited ref:** `research/full-game-database-foundation`  
**Audited commit at start:** `c5ae79a44dc0c463f794ea2f6b3c3494fa675ff1`  
**Purpose:** Establish the existing repository's factual-data inventory, canonical ownership, application consumers, measurable coverage and remaining research gaps before expanding the database.

## Separate player-facing walkthrough readiness layer — adopted 2026-12-03

This coverage audit measures research evidence, not how useful the current UI is to a player. A closed month can still have partial or buried walkthrough information. The new [Player-Facing Walkthrough Completeness Standard](PLAYER_FACING_WALKTHROUGH_STANDARD.md) is a separate audit layer and must not be folded into the 3,978-cell evidence denominator.

For June onward, inspect the existing canonical data and UI consumers and classify important walkthrough information as ready, present-but-buried, partial, missing or evidence-backed not-applicable/source-scoped no-entry. Required domains include story dialogue answers, Social Link rank answers, Marie poems/mini-events, complete quest lifecycle, evidence-backed Persona/skill preparation, and practical daily logistics. Report gaps honestly; do not interpret missing UI as missing research or vice versa.

June/July receive a retrospective readiness assessment only; their monthly closure records and central aggregate classifications remain unchanged. August onward must include this second readiness gate. Data readiness precedes UI prioritization and implementation.

## 1. Audit method and limits

This audit inspected the 14 data modules loaded by `index.html`, all four `app/` modules, the main and lightweight HTML entry points, the smoke-test file, the smoke workflow, and the seven governing research/handoff documents. It then retrieved the recursive Git tree for the audited commit and verified the complete tracked-file inventory.

The original tree response contained 42 entries and 37 blobs before four research-only files were added: `data/calendar-date-universe.js`, `data/early-calendar-research.js`, `data/late-calendar-research.js` and `data/july-13-category-month-closure-audit.js`. The current branch contains 41 tracked files (41 blobs plus the five tree entries). The original 37-blob inventory is augmented by four research-only files: `data/calendar-date-universe.js`, `data/early-calendar-research.js`, `data/late-calendar-research.js` and `data/july-13-category-month-closure-audit.js`. No additional `data/` or `app/` files were omitted from the tree audit.

Record counts below are structural counts from the checked-in source or the existing application coverage audit. They do not establish factual correctness, complete catalogues, platform verification or playthrough completion.

**Current reconciled coverage (2026-12-04):** 306 dates × 13 categories = **3,978 cells**; status totals are **563 not researched, 836 indexed/unverified, 1,750 verified no-entry, 348 conditional, 89 conflicts, 20 save-dependent and 372 source-cross-checked**. December's 351-cell formal matrix contains 92 not-researched cells; the separate player-facing readiness gate remains NOT PASSED. The early 546 cells remain **462 / 8 / 41 / 6 / 4 / 0 / 25**; the 2,496-cell May–November subset is now **9 / 753 / 1,171 / 237 / 82 / 16 / 228**; the late 936 cells remain **0 / 38 / 676 / 81 / 3 / 3 / 135**. July closure contributes 403/403 classified cells with zero not-researched rows. Older totals later in this audit are historical snapshots, not current values.

## 2. Data-module inventory

| File | Top-level structures / observed record counts | Current role and limitations |
|---|---|---|
| `data/may-calendar.js` | 9 date records (May 23–31); source and verification metadata | Datebook slice only; May 1–22 is not covered by this daybook. |
| `data/june-calendar.js` | 30 date-keyed records; weather, slot codes, notes, meetings, missables, forecasts and invitations | June datebook and route-specific candidate data; candidates are not guaranteed appearances. |
| `data/july-calendar.js` | 31 date-keyed records; weather, events, meetings, missables, forecasts and hangouts | July datebook; preserves route conditions and source conflicts. |
| `data/august-september-calendar.js` | 31 August + 30 September date records; weather, meetings, events, missables and invitation notes | Two monthly datebooks; not evidence that all activity categories are complete. |
| `data/october-november-calendar.js` | 31 October + 30 November date records; weather, meetings, events, missables and invitation notes | Two monthly datebooks; not evidence that all activity categories are complete. |
| `data/late-calendar.js` | 8 month definitions generating 199 date-keyed schedule entries (August–February plus March 20), plus weather and rank-choice metadata | Compact later schedule index; not a date-by-date December–March daybook. |
| `data/expansion.js` | 31 July fact rows; 23 Social Link directory rows; 25 third-dungeon Shadow entries; weekday and slot metadata | Mixed legacy expansion data. Contains overlapping calendar, Social Link and enemy reference material. |
| `data/calendar-coverage-audit.js` | 13 category definitions; 93 calendar source-label keys; 306 date labels × 13 categories | Canonical owner for the full 3,978-cell date/category grid, evidence classifications and separate applicability states; applies the November and December monthly classification overlays. |
| `data/november-13-category-month-closure-audit.js` | 30 dates × 13 categories; 390 explicit date/category classifications; source and closure metadata | November Phase 2 monthly classification record, loaded before the central coverage function and reconciled against its existing source-specific states. |
| `data/july-13-category-month-closure-audit.js` | 31 July dates × 13 categories; item acquisition reconciliation and closure metadata | Research-only July monthly closure record; not loaded by the application. |
| `data/daily-life.js` | 69 quest rows; 118 school-answer rows; 5 exam-event rows; 310 date-keyed weather records | Canonical owner for quest, classroom-answer, exam and legacy daily-weather facts. Expected catalogue denominators still require source confirmation. |
| `data/bathhouse.js` | 10 floor records | Steamy Bathhouse floor, enemy and loot index. Does not constitute full dungeon coverage. |
| `data/persona-index.js` | 90 full Persona profile records | Detailed profiles for the base-level 1–40 slice; not all 205 full profiles. |
| `data/persona-fusion.js` | 205 ingredient-index records; 88 normal-fusion result groups; 2 fixed special recipes; Arcana chart and research metadata | Full ingredient-name coverage, but recipe-result coverage is limited to the existing in-range research scope. The previous application audit counted 6,160 normal recipes. |
| `data/persona-skills.js` | 183 skill definitions; 7 inheritance-rule groups | Natural skill catalogue and inheritance metadata. Skill-card acquisition and complete inherited-skill routing are not represented. |
| `data/social-progression.js` | 23 detailed answer records; 5 deadline records; 10 stat milestones; 8 level bands; source metadata | Selected Social Link progression reference, not a complete all-character/all-rank database. |
| `data/calendar-date-universe.js` | 1 canonical universe object; 5 date-range segments; 4 time-jump transitions; 1 out-of-range source record | Research-only date-universe definition; deliberately not loaded by the application. Separates calendar labels, fixed/conditional time jumps, story-only dates and activity-slot applicability. |
| `data/early-calendar-research.js` | 42 early dates; 546 category cells | Research-only April 11–30 and May 1–22 datebook. Reuses existing school, quest, weather and activity owners; not app-loaded. |
| `data/late-calendar-research.js` | 72 late dates; 936 category cells; per-date Social Link day/night candidates and special activity markers | Research-only December–March evidence datebook. All 936 cells have explicit source-scoped statuses; not app-loaded and not a replacement for canonical domain owners. |


### Exhaustive tracked-file tree (verified)

The original recursive tree contained 37 blobs; the current branch contains 40 tracked files after adding the date-universe and early-calendar research files. The original 37 files were:

- **Root and publication:** `.gitignore`, `.nojekyll`, `_headers`, `icon-192.png`, `icon-512.png`, `index.html`, `lite.html`, `manifest.webmanifest`, `sw.js`.
- **Research and project documentation:** `AI_WORKING_README.md`, `FULL_GAME_RESEARCH_DATABASE.md`, `PERSONA_RESEARCH_SPEC.md`, `README.md`, `REPOSITORY_COVERAGE_AUDIT.md`, `ROADMAP.md`, `SOCIAL_LINK_PROGRESSION_RESEARCH.md`, `SOURCES.md`.
- **Application modules (4):** `app/coverage.js`, `app/social-plan.js`, `app/social-progression.js`, `app/strategist.js`.
- **Data modules (14 at tree audit):** `data/august-september-calendar.js`, `data/bathhouse.js`, `data/calendar-coverage-audit.js`, `data/daily-life.js`, `data/expansion.js`, `data/july-calendar.js`, `data/june-calendar.js`, `data/late-calendar.js`, `data/may-calendar.js`, `data/october-november-calendar.js`, `data/persona-fusion.js`, `data/persona-index.js`, `data/persona-skills.js`, `data/social-progression.js`.
- **Tests and workflows:** `.github/workflows/smoke.yml`, `tests/smoke.cjs`.
- **New research-only data files (added after the tree snapshot):** `data/calendar-date-universe.js`, `data/early-calendar-research.js`, `data/late-calendar-research.js`, `data/july-13-category-month-closure-audit.js`.

The tree contained no other files under `data/` or `app/`. The date-universe file is not referenced by `index.html` and does not alter runtime behavior.

### Other embedded data in the application

The main `index.html` also contains reference structures that do not yet have dedicated canonical data modules:

- 32 book entries.
- 10 item-reference rows.
- 6 job summaries.
- 35 general Shadow entries and 9 curated Persona roster picks.
- Rank-choice and other activity/reference structures.

These are real existing data and must be reused and audited before deciding whether they should move into dedicated domain files. `lite.html` is a compact entry point and does not load the full data catalogue.

## 3. Application consumers and verification

| Consumer | Current responsibility |
|---|---|
| `index.html` | Main application, data loading, embedded books/items/jobs/activities, calendar, Persona, fusion and save-aware UI. |
| `lite.html` | Lightweight application entry point. |
| `app/strategist.js` | Derived recommendations, quest reminders and roster/skill coverage. |
| `app/coverage.js` | Read-only coverage calculations, date/category summaries and missing-information reporting. |
| `app/social-progression.js` | Social Link answer search, branch identity and visibility filtering. |
| `app/social-plan.js` | Save-aware deadline and stat-milestone display; does not own player progress. |
| `tests/smoke.cjs` | Mocked-DOM regression suite; reads the core docs, data modules and app modules. |
| `.github/workflows/smoke.yml` | Node 22 smoke workflow; triggers on PRs to main and pushes to main/feat branches. |

The main page loads 14 data modules and four application modules. Several facts are therefore shared between static data, inline application structures, the source ledger and calendar audit notes. The integration target should be one canonical fact owner with references from consumers, not a forced migration of every existing structure.

## 4. Measured calendar coverage

### Existing datebook

The existing detailed datebook comprises:

- May 23–31: 9 dates.
- June: 30 dates.
- July: 31 dates.
- August: 31 dates.
- September: 30 dates.
- October: 31 dates.
- November: 30 dates.

**Total: 192 datebook dates**, May 23–November 30, 2011.

The existing calendar coverage matrix has **13 categories × 192 dates = 2,496 classifications**. Its recorded status counts are:

| Classification | Rows |
|---|---:|
| Not researched | 240 |
| Indexed / unverified | 561 |
| Verified no entry | 1,153 |
| Source conflict | 80 |
| Source-cross-checked | 228 |
| Conditional | 223 |
| Save-dependent | 11 |
| **Total** | **2,496** |

These are the existing recorded classifications, not a full-game coverage percentage and not evidence that the 532 source-scoped no-entry rows are universally unavailable.

### Provisional application coverage envelope

`app/coverage.js` currently iterates from April 11, 2011 through March 20, 2012 and removes dates identified by `skippedLateDate()`. The existing smoke output reports 311 regular-route dates in that envelope, 260 dates with indexed time-slot schedules and 308 dates with two indexed weather slots.

This is an **application-defined provisional envelope**, not yet the verified playable date universe for North American Switch Golden. It must not be used as the denominator for a full-game completeness claim until the game's opening, school calendar, story-locked periods, ending/epilogue and postgame date rules are independently established.

### Calendar gaps

- April 11–May 22 has no detailed daybook, although quest and weather records begin earlier.
- December–January has no full date-by-date daybook.
- Later schedule metadata extends into 2012, but does not provide complete date/category evidence.
- The ending, epilogue and postgame date universe has not been formally defined.
- The 2,496-row matrix must be expanded only after the expected date universe is established; do not pre-fill new rows as researched or unavailable.


### Full-game calendar date-universe checkpoint — 2026-12-02

The research-only canonical definition is `data/calendar-date-universe.js`. The supported calendar-label envelope is **April 11, 2011–March 20, 2012 inclusive: 345 calendar labels**. This is not a claim that every date is visited as a separate playable day on every route.

The date model separates:

- February 15, 2012: a story-transition date after Valentine's Day.
- February 16–March 18, 2012: a 32-day fixed fast-forward interval, not 32 ordinary daily activity opportunities.
- March 19, 2012: a story-only packing/departure-preparation date.
- March 20, 2012: the final playable day.
- March 21, 2012: an out-of-range row in the Japanese-guidebook-derived calendar source; excluded from the playable denominator because the same source and multiple English Golden guides identify March 20 as the final day.

Additional internal time jumps must be represented as transitions, not treated as verified no-entry dates: Magatsu Inaba can fast-forward to December 24 if cleared early; December 26 can fast-forward to December 31; January 3 can fast-forward to January 9; and February 15 fast-forwards to March 19. December's early-clear skip is route-dependent.

The current `coverageDates()` helper returns 311 dates by excluding February 15–March 19. That projection omits the two story-only dates together with the 32-day fixed skip and is **not** the full calendar-label universe. Do not use 311 as the full-game date denominator or infer a 13-category matrix denominator yet. Date-level applicability and route-dependent skip rules must be modeled first. The existing 192-date May 23–November 30 daybook and 2,496 classifications remain unchanged.

## 5. Canonical ownership map

| Research domain | Canonical owner to retain | Secondary references / consumers |
|---|---|---|
| Calendar date facts and opportunities | Month-specific `data/*-calendar.js` files | `data/calendar-coverage-audit.js`, `data/late-calendar.js`, `data/expansion.js`, `app/coverage.js`, `index.html` |
| Calendar verification and category states | `data/calendar-coverage-audit.js` | `SOURCES.md`, `app/coverage.js`, Daily Plan |
| Quest catalogue | `data/daily-life.js` (`quests`) | Datebook references, strategist and quest UI |
| School answers and exams | `data/daily-life.js` (`schoolAnswers`, `examEvents`) | Calendar audit, answer UI |
| Weather | `data/daily-life.js` as the legacy general date-keyed weather owner; month-specific weather remains attached to its calendar datebook pending normalization | `data/*-calendar.js`, `data/late-calendar.js`, `app/coverage.js` |
| Persona profiles | `data/persona-index.js` | Fusion ingredient index, skill catalogue, Persona UI |
| Fusion ingredients and recipes | `data/persona-fusion.js` | Persona profiles and fusion UI |
| Skill definitions and inheritance | `data/persona-skills.js` | Persona natural skill progression and strategist |
| Social Link answer/deadline/stat references | `data/social-progression.js` | `data/expansion.js` directory, datebook candidate arrays, `index.html` rank choices, Social Plan |
| Books, jobs and item catalogues | No dedicated module yet; current application owner is embedded `index.html` data | Datebook stock/availability notes and `SOURCES.md` |
| Dungeon floors and loot | `data/bathhouse.js` for Bathhouse floors | Embedded Shadow lists, `data/expansion.js`, combat UI |
| Source provenance | `SOURCES.md` source ledger plus record-level source IDs | All data modules and research specifications |
| Personal save and completion state | Existing local save only | Save-aware application consumers; never static research files |

This is an ownership decision for future consolidation. It does not authorize a schema migration or app rewrite.

## 6. Existing duplication and cross-reference risks

1. **Calendar and weather:** month-specific datebook weather overlaps with `dailyWeather`, legacy `cal`, `laterWeather` and coverage calculations.
2. **Social Link schedules:** `linkDirectory`, daily day/night candidate arrays, calendar audit rows and inline rank-choice structures repeat related schedule and eligibility facts.
3. **Persona and fusion:** the 205-entry fusion ingredient index repeats names, Arcana and level information already present in the 90 full profiles.
4. **Persona skills:** natural skill progressions refer to skill definitions by name/ID; incomplete or inconsistent references could create duplicate skill descriptions.
5. **Books, jobs and items:** catalogue facts live in `index.html`, while datebook and calendar audit entries repeat date-specific stock, shifts, prerequisites and rewards.
6. **Enemies and dungeons:** Shadow summaries occur in inline `index.html` structures, `expansion.js` and Bathhouse floor rows.
7. **Sources:** `SOURCES.md` is a detailed narrative evidence ledger; source IDs and claim-level confidence should remain in the data rather than copying entire source explanations into every consumer.

No duplicate should be deleted until the canonical owner, downstream consumer and all references have been checked.

## 7. Research and verification gaps by domain

| Domain | Existing foundation | Missing / unverified work |
|---|---|---|
| Complete calendar | 192 datebooks; 2,496 May–November classifications; later schedule index | Establish full playable date universe; research early dates, December–January and relevant ending/epilogue/postgame dates; extend matrix using defensible denominators. |
| Social Links | 23 directory rows; selected answer/deadline/stat records; 68 rank-choice target sets across 8 links in the existing app coverage snapshot | All 23 links, every rank and branch, full schedules, phone/invitation events, relationship choices, reversal/reconciliation, deadlines and route dependencies. |
| Books | 32 embedded entries and date-specific audits | Confirm expected full catalogue, every acquisition route, reading sessions, rewards, deadlines and platform conflicts. |
| Quests | 69 quest rows | Establish authoritative expected quest count; audit all prerequisites, items, locations, enemy drops, deadlines and rewards. |
| Personas | 205 names/ingredient entries; 90 detailed profiles | Complete the other 115 profiles; audit acquisition, fusion eligibility, high-level recipes and platform-specific differences. |
| Fusion | 6,160 existing normal recipes in the previous app audit; 2 fixed specials | Out-of-range result coverage, Triangle Spread and special cases, recipe restrictions and inherited-skill chains. |
| Skills/cards | 183 skill definitions; 598 natural progression rows in the previous app audit | Full skill-card catalogue, card acquisition and Shuffle Time ranks, prices, Persona/level conditions and complete inheritance edge cases. |
| Dungeons/combat | 60 Shadow entries; 10 Bathhouse floors; 3 indexed dungeon sections in the existing app audit | Full dungeon/floor/enemy/boss catalogue, affinities, skills, drops, chests, optional encounters and encounter-specific combat data. |
| Items/equipment/shops | 10 embedded item rows and date-specific shop notes | Full item, equipment, material, crafting, shop inventory, prices, stock windows and do-not-sell reference. |
| School/attributes | 118 answer rows; 5 exam records; 10 stat milestones | Expected question/event denominator, all exam dates/results, activity yields and attribute prerequisites. |
| Jobs/activities | 6 job summaries plus date-specific shift and activity audits | Full job catalogue, acceptance gates, shift schedule, pay, rewards, weather/story restrictions and optional activity systems. |
| Completion | No dedicated achievement/ending database | Endings, New Game Plus, achievements, costumes, collectibles and completion requirements. |

All platform claims remain scoped to North American Nintendo Switch as the target. Existing evidence includes guides labelled XBSX, Vita, PC/Steam and Japanese guidebook-derived calendar data. These are supplementary evidence only unless a source independently establishes parity for the exact claim. No general platform-parity statement upgrades a date-specific or acquisition-specific fact to Switch-verified.

## 8. Personal save separation and spoiler safeguards

`SOCIAL_LINK_PROGRESSION_RESEARCH.md` contains a historical user-provided save snapshot. Its own text identifies that snapshot as personal progress, not static game data. Keep it separate from canonical game research and do not copy it into default app state or this inventory's general catalogue.

Future research may contain late-game facts internally. Chat and user-facing application surfaces must retain the existing seven-in-game-day future-detail boundary, encounter identity confirmation, route/branch filters and per-surface spoiler rules. Generic Persona, skill, fusion, enemy and equipment reference information remains governed by the current approved display policy. Research expansion must not change localStorage, save defaults or personal progress.

## 9. CI and PR verification checkpoint

- PR #87 remains open, draft and unmerged. Current PR head: `2ae3d8c364da6d37dbdf3c5443de6166e58dfb9` on `research/june-july-playthrough-readiness`; base: `main` at `ca64427297587d06be27d28c07a8838448b66063`.
- At the latest pre-documentation verification snapshot (`b8c3baff7becc4773c7e6f3e3b673766d604533b`), the research branch was 24 commits ahead of the PR candidate and zero behind. Its nine changed paths relative to PR #87 are seven research/documentation files plus `data/calendar-coverage-audit.js` and the new research-only `data/calendar-date-universe.js`. Comparing against `main` shows the original PR #87 changes are still present; no merge or deployment occurred.
- Smoke #1478 (run ID `46918968064`) ran on older code head `80163e9f97582f7205d7a5d4e118fa5db4bdf7dc` and failed 1 of 809 checks: the July datebook platform-caveat assertion.
- Smoke #1479 (run ID `46924425422`) tested `be18e8cee92250e65c5e64445b22b5a1707749ce` and failed 2 of 811 checks (809 passed): the June 25 Tutor conditional-shift assertion and the July story-blocked external-shifts assertion.
- Smoke #1480 (run ID `46925253108`) tested `338ea6ff6eb08c3295f315944c7e047d402c988e` and failed 3 of 812 checks (809 passed): the same two failures plus the July 17–31 independent event-anchor evidence assertion.
### Static triage of the #1480 assertions

Inspection of the current branch's test predicates and supporting data shows three likely assertion/data-contract mismatches. This is static source inspection, not a successful test rerun:

1. **June 25 Tutor wording:** the test looks for `If you rescue Rise today`, while the current June job-shift note says `If you clear Marukyu Striptease today`. The newer wording identifies the actual condition more precisely; the test should assert that wording rather than revert the data.
2. **July 17–31 evidence boundary:** the test requires the exact sentence `does not change any of the fifteen row classifications`. The source note documents that all fifteen rows remain indexed/unverified, but does not contain that exact sentence. The assertion should verify the recorded classification boundary semantically, or the documentation should use one consistent explicit sentence.
3. **July story-blocked shifts:** the test expects `not a workable shift today`, while the helper emits `not workable today` for unavailable external shifts and a separate `Conditional; confirm...` note for conditional slots. The predicate also treats every non-`Available` slot as blocked, which incorrectly conflates `Conditional` with `Unavailable` / `Home only`. The test should separately assert conditional handling and blocked-slot handling without weakening either requirement.

The PR advanced six commits from the #1480 tested head `338ea6ff6eb08c3295f3159443c7e047d402c988e` to `2ae3d8c364da6d37dbdf3c5443de6166e58dfb9`; the changed files include June calendar data, smoke assertions and documentation. These changes may alter individual outcomes, but no workflow run is associated with the current PR head in the available lookup. Do not mark any of the three assertions resolved until the exact current head is tested.

- Neither historical run verifies the current research branch head. The branch and PR #87 exact-head combined-status lookups returned no status entries, and exact-head workflow-run lookups returned no runs. No local test run was performed in this environment.
- Combined status lookup returned no status entries for the research branch or PR #87 head. Exact-head CI remains unverified. The research branch does not match the workflow's configured push branch filters, so no smoke workflow was triggered by these documentation/research commits.

## 10. Next research sequence

1. Reconcile the two known #1479 failures and three #1480 failures without weakening tests; exact-current-head CI remains outstanding.
2. Complete the date-level applicability model for the 345-label calendar envelope, including internal conditional time jumps and the two story-only dates.
3. Define the 13-category matrix denominator only after date applicability is explicit; retain all existing 2,496 classifications.
4. Research missing early dates and the remaining December–March datebook records in coherent batches.
5. Audit the full Social Link system, then books and quests, before starting additional large catalogues.
6. Complete Persona profiles, fusion, skills and cards while preserving the existing 90-profile foundation.
7. Research dungeons, enemies, combat, items, equipment, shops, school, jobs, activities, endings and NG+.
8. Run schema, stable-ID, reference, provenance, platform and spoiler checks after each coherent research batch.
9. Produce an integration mapping and only then plan small application changes.

**No application rewrite, save migration, merge or deployment is part of this audit.**


## 2026-12-02 — Date applicability denominator correction

The research-only `data/calendar-date-universe.js` now carries a separate applicability model. The corrected fixed-skip set is December 27–30 (4), January 5 (1), January 7–8 (2), and February 16–March 18 (32): **39 fixed skipped labels**. January 4 and January 6 are reached story-occupied dates, not skipped dates; January 9 is a reached return/story date. The earlier January 4–8 five-day skip assumption is superseded.

The 345-label envelope therefore yields **306 route-inclusive date labels** reachable on at least one supported route. This is not an ordinary free-time day count. The full cross-product audit grid is 306 × 13 = **3,978 potential date/category cells**; the existing 192 × 13 = **2,496 classifications** remain untouched, leaving 114 date labels / 1,482 potential cells to research. Applicability is a separate dimension from the existing seven evidence statuses. Story-occupied, restricted, conditional and non-applicable cells must not be silently labelled verified no-entry.

The December 9–23 early-clear transition now preserves the December 23/24 destination disagreement. The current `coverageDates()` 311-date projection is explicitly disqualified as both the full route-inclusive grid and ordinary free-time denominator: it includes seven fixed skipped dates and omits February 15 and March 19 story dates.

The RagingTasmanian walkthrough is listed under Switch on GameFAQs but identifies itself as a Vita guide in its body; TenSquare3 December/January material is XBSX-labelled. Both remain supplementary Golden evidence, not direct North American Switch observations.


## Early calendar and matrix expansion — 2026-12-02

Added research-only `data/early-calendar-research.js` for April 11–30 and May 1–22 (42 date records). The file is not loaded by `index.html`; it does not alter the published app or save state. It reuses quest IDs from `data/daily-life.js`, classroom/exam answer records, and existing reference owners. It records weather, story/free-time state, candidate Social Link references, date events, fusion forecasts, book/shop/job/missable leads and source limitations.

The audit now enumerates the full **306 route-inclusive dates × 13 categories = 3,978 potential cells**, preserving the original 192 May 23–November 30 dates / 2,496 classifications and adding 42 early dates / 546 cells. The late-game batch contributes 72 date labels / 936 cells, all explicitly classified with separate applicability states. The early batch has 462 not researched, 47 indexed/unverified, 25 source-cross-checked, 6 conditional and 6 source conflicts; zero verified-no-entry and zero save-dependent. Current full-grid status counts are 2,030 not researched; 97 indexed/unverified; 1,285 verified no-entry; 146 conditional; 94 source conflicts; 12 save-dependent; 314 source-cross-checked. These totals are generated by the checked-in audit code, not copied from the earlier PR #87 handoff's stale status distribution.

The research-only early datebook preserves the April 29 deadline and story-occupied opening, the early May holidays, exams, investigation restrictions, conditional May 19 dungeon access, and May 21 post-clear evening. It does not claim exhaustive early-month evening hangouts, phone invitations, outings, shop inventories or job shifts. No empty category was marked verified no-entry. Platform evidence is guide-derived; no direct North American Switch capture is claimed.


## Full-game denominator and completed late-game evidence audit — 2026-12-02

The canonical date universe drives the **306 route-inclusive date labels × 13 categories = 3,978 potential cells**. The original 192-date / 2,496-cell May 23–November 30 baseline remains unchanged. The early April 11–May 22 batch adds 42 dates / 546 cells. The late-game batch adds 72 dates / 936 cells, and every late-game date/category cell now has an explicit evidence classification.

Historical pre-reconciliation full-grid status totals: 2,030 not researched; 97 indexed/unverified; 1,285 verified no-entry; 146 conditional; 94 source conflicts; 12 save-dependent; 314 source-cross-checked. The late 936 cells contain 676 verified no-entry, 135 source-cross-checked, 81 conditional, 38 indexed/unverified, 3 source conflicts and 3 save-dependent. The preserved 2,496-cell baseline is now 1,568 not researched, 12 indexed/unverified, 609 verified no-entry, 59 conditional, 85 source conflicts, 9 save-dependent and 154 source-cross-checked. At this late-game checkpoint, the 2,172 not-researched cells were in the preserved baseline and early batch; they were not late-game placeholders.

Late-game provenance was tightened after source review: per-date source arrays now point to the matching month rather than all winter-month guides. The December 3 job example was removed because that date is story-occupied; the December 8 Tutor and December 21 Hospital Janitor examples are retained as conditional/source-listed candidates.

The new research-only `data/late-calendar-research.js` stores 72 date records, per-date day/night Social Link candidate references, Study/Ride/Junes markers, dated fusion forecasts, class/cooking entries, external job-shift candidates, outing and invitation events, missables, shop-stock notes and source-scoped no-entry classifications. It is not loaded by the app and does not replace canonical Social Link, job, book, quest, shop or fusion owners.

No-entry classifications are deliberately scoped: books means no new acquisition date; fusion means no forecast listed; classroom/cooking means no dated answer or preparation prompt; phone invitations means no phone-call entry; Day Off Invites means no entry in that specific index; shop stock means no dated stock-change event; jobs means no eligible external shift under the published weekday/time/weather rules. These do not imply that reading, studying, normal shopping, at-home work or ordinary Social Link progression are unavailable.

Preserved source conflicts: December 23 versus 24 for the Marie/Hollow Forest prerequisite wording; December 22 conservative Christmas cutoff versus December 24 absolute dungeon deadline; January 8 Tanaka resource date versus January 10 accessible broadcast; and February 13 versus 14 Valentine's invitation trigger. The guidebook-derived Golden Calendar has a research warning and inconsistent weekday labels in some Points and Stats rows. TenSquare3 is XBSX-labelled cross-platform Golden material, Quest Compendium's job page is not fully checked, and Neoseeker pages were indexed-only in this pass.

The full smoke suite was not run on this research branch. `tests/smoke.cjs` now contains targeted assertions for the 306-date universe, all 3,978 cells, 546 early cells, 936 late cells, the preserved 2,496 baseline, fixed skips, source conflicts and category-specific late evidence. Targeted runtime checks and JavaScript syntax checks are recorded in the handoff.


Late-game provenance IDs were reconciled with `SOURCES.md`; the duplicate `goldenCalendar` registry row was removed, the Vita GameFAQs Activities reference was registered, and all source IDs used by the 936 late cells now resolve. A new smoke assertion checks registry uniqueness and late-cell provenance references.


## 2026-12-02 — August fusion forecast category batch

The canonical `data/calendar-coverage-audit.js` now classifies all 31 August 2011 `fusionForecast` cells. The batch reuses the existing August–September daybook and registered sources; no new domain dataset was added.

| August fusion forecast | Cells |
|---|---:|
| Source-cross-checked | 16 |
| Source conflicts | 2 |
| Source-scoped no-entry | 13 |
| Not researched | 0 |
| **Total** | **31** |

The two conflicts remain August 2 (stat increase claim) and August 6 (Null Exhaust / Null Enervate). The TenSquare3 index omission for August 29 is documented without overriding the two-source positive claim. Full-grid not-researched is now 2,141/3,978; the fusion-forecast category has 137 not-researched cells remaining. This is research classification, not direct Switch verification or application integration.


## 2026-12-02 — August–September fusion forecast batches

The canonical `data/calendar-coverage-audit.js` now classifies all 61 August–September `fusionForecast` cells.

| Month | Cross-checked | Source conflicts | Source-scoped no-entry | Not researched | Total |
|---|---:|---:|---:|---:|---:|
| August | 16 | 2 | 13 | 0 | 31 |
| September | 18 | 0 | 12 | 0 | 30 |
| **Combined** | **34** | **2** | **25** | **0** | **61** |

Fusion-forecast not-researched count: 107. Full-grid not-researched count: 2,111/3,978. The August 2/August 6 disagreements remain open. September 21's Golden Calendar typo is preserved in the evidence note, with TenSquare3 supplying the complete effect. Research status does not imply direct Switch verification or integration readiness.


## 2026-12-02 — September classroom and cooking category batch

The canonical `data/calendar-coverage-audit.js` now classifies all 30 September `classroomCooking` cells while reusing the answer and lunch records in `data/daily-life.js`.

| Classification | Cells |
|---|---:|
| Source-cross-checked | 7 |
| Conditional (dungeon-clear gated lunches) | 3 |
| Source-scoped no-entry | 20 |
| Not researched | 0 |
| **Total** | **30** |

Ten existing indexed answer/lunch records were upgraded to cross-checked or conditional; twenty unresearched dates received source-scoped no-entry findings. The category's not-researched count is now 144. Full-grid not-researched is 2,091/3,978. The three lunch prerequisite gates remain explicit; no canonical school/cooking data was duplicated.


## 2026-12-02 — Research regression checks

Updated the aggregate smoke expectations to the current 3,978-cell status totals and added four checks covering the August and September evidence batches, including the two retained August source conflicts and September dungeon-clear-gated lunches. `tests/smoke.cjs` now contains 778 checks. No full smoke run was performed; the research branch is not included in the existing workflow's `main` / `feat/**` triggers. Targeted syntax and date/category audit validation passed.


## 2026-12-02 — October–November fusion forecast batches

| Month | Cross-checked | Source conflicts | Source-scoped no-entry | Not researched | Total |
|---|---:|---:|---:|---:|---:|
| October | 14 | 0 | 17 | 0 | 31 |
| November | 15 | 0 | 15 | 0 | 30 |
| **Combined** | **29** | **0** | **32** | **0** | **61** |

Together with the August–September batch, the full August–November fusion-forecast category is 122/122 classified: 63 cross-checked, two retained August conflicts and 57 source-scoped no-entry. Fusion forecast has 46 not-researched cells remaining. At that earlier checkpoint, full-grid not-researched was 2,030/3,978; subsequent audits changed the matrix. Shared weekday typos on Oct 16/23 and Nov 13/20 are documented without misclassifying matching date/effect data as conflicts.


## Current category gaps after August–November research — 2026-12-02

| Category / workstream | Latest state |
|---|---:|
| Walkthrough candidate reconciliation | 70 date cells still require independent candidate matching; 122 Aug–Nov rows remain indexed_unverified |
| Study activities | 0 not-researched cells; all 66 formerly open cells classified |
| Fusion forecasts | 46 not-researched cells |
| Classroom/cooking | Prior reported gap 144; current runtime summary reports 95, requiring aggregate reconciliation |
| Evening hangouts | 143 not-researched cells after 21 Aug–Nov date entries indexed |
| Optional outings | 155 not-researched cells after 9 Aug–Nov date entries indexed |

The August–November fusion-forecast cells and September classroom/cooking research remain preserved. The 70 walkthrough figure is a candidate-reconciliation workstream, not a trustworthy runtime not-researched count: the generic source-presence fallback currently marks every date as having a walkthrough reference. The previously reported 1,786/3,978 unknown total is provisional; the latest runtime summary is discrepant and must be reconciled before use.


## August–November walkthrough-reference and study-activity audit — 2026-12-02

- Walkthrough references: 122/122 August–November date cells indexed as indexed_unverified. The daytime/nighttime candidates remain separate and candidate-only. Complete independent candidate-by-candidate matching is still outstanding; do not claim this category is fully verified.
- Study activities: 122/122 cells classified: 12 conditional special study/school activities, two source-cross-checked Social Link Study dates, 108 source-scoped no-special-study dates. Ordinary solo studying remains possible when the actual schedule permits and is not ruled out by no-entry.
- Remaining category gaps: 70 walkthrough references; 66 study activities; 164 evening hangouts; 164 optional outings; 144 classroom/cooking; 46 fusion forecasts.
- Updated full-grid totals: 1,786 not researched; 219 indexed/unverified; 1,393 verified no-entry; 158 conditional; 94 conflicts; 12 save-dependent; 316 cross-checked.


## Special-study completion and August–November social-activity evidence — 2026-12-02

### Special study activities

The remaining 66 study-activity date cells have now been classified in `data/calendar-coverage-audit.js`:

- Early calendar: 42 dates (April 11–30 and May 1–22). Forty-one are source-scoped no-special-study findings; May 2 remains an explicit source conflict. Neoseeker's May walkthrough says Yosuke and Chie are study candidates, while TenSquare3's per-Social-Link optional-event index records a Study marker under Chariot/Chie only. The sources may describe a group activity versus a per-link marker, but this is not resolved.
- Remaining July: 24 dates (July 1–10 and July 18–31), all source-scoped no-special-study findings.
- The 66-cell gap is closed. Across the full 306-date study category, the current runtime summary reports 0 not researched, 278 verified no-entry, 19 conditional, 2 source conflicts and 7 source-cross-checked.
- These no-entry findings concern special Social Link/group Study events only. They do not imply ordinary solo desk study is unavailable. Date applicability and free time remain separate.
- The completed August–November study audit is preserved: 12 conditional school/homework activities, two cross-checked Social Link Study dates and 108 source-scoped no-special-study dates.

### Walkthrough candidate cross-checks

Sixteen date-specific Adachi candidates across August–November are now cross-checked against RPG Site's Adachi guide and the Golden calendar wiki. The data retains daytime Junes candidates separately from nighttime rank-up candidates. Rank 1–2 and rank 6 events are afternoon; ranks 3–5 are evening at the Moel Gas Station; generic hangouts are daytime only; at most one rank-up can occur per day; rank 6 must be reached by November 1. August 23, September 1 and October 6 are night-only rank-up candidates because daytime is occupied by protagonist commitments.

This is a targeted candidate check, not full walkthrough reconciliation. All 122 August–November walkthrough-reference cells remain `indexed_unverified`; the existing daytime and nighttime candidate lists remain candidate-only. Neoseeker's monthly references may be search-indexed with direct retrieval blocked, TenSquare3 is XBSX-labelled shared Golden material, and the Golden Calendar is Japanese guidebook-derived with date-accuracy caveats.

### First August–November hangout and outing index

- 21 evening-hangout date entries are indexed from TenSquare3's one-route Social Activities Breakdown. They are conditional candidates, occupy the evening slot, and are not exhaustive or guaranteed. Per-link previous-event, rank and romance conditions remain authoritative where recorded in the optional-events index.
- Nine optional-outing date entries are indexed: four movie candidates and five scooter-ride candidates. Scooter progression and prior-ride requirements remain relevant. A listed outing date does not establish the invitation trigger or accepted state.
- Seven Day Off Invites index entries are stored separately. The index alone does not prove a phone trigger, acceptance or completed outing. Do not merge these entries with `phoneInvitations`, `invitationTriggers` or `optionalOutings`.

### Aggregate coverage reconciliation warning

Historical runtime snapshot before generic-source fallback correction: `calendarCoverageAuditSummary()` returned **1,528 not researched; 359 indexed/unverified; 1,458 verified no-entry; 168 conditional; 107 source conflicts; 14 save-dependent; and 344 source-cross-checked** across 3,978 cells. This does not reconcile with the previously reported snapshot of **1,786 / 219 / 1,393 / 158 / 94 / 12 / 316** or the preserved May–November baseline. Do not silently replace either set of totals.

A likely status-mapping issue needs a dedicated audit: the generic `walkthroughReferences` fallback currently treats any datebook `record.sources` list as an indexed walkthrough reference, producing zero runtime not-researched cells for that category despite the separately reported 70-cell reconciliation gap. Classroom/cooking totals also differ from the previous snapshot. Reconcile category-level status derivation and the aggregate assertions before using full-grid totals as authoritative or beginning broad integration.

The smoke file now contains 794 assertions. JavaScript syntax and map-level validation passed, but the full smoke suite was not run. The existing aggregate assertions have not been weakened or silently rewritten to fit the divergent runtime summary.

## 2026-12-02 — Coverage reconciliation checkpoint

The previous aggregate snapshots `1,786 / 219 / 1,393 / 158 / 94 / 12 / 316` and `1,528 / 359 / 1,458 / 168 / 107 / 14 / 344` are historical and superseded. The second reflected an over-broad walkthrough fallback; the current code no longer counts generic datebook provenance as a date-specific walkthrough reference. The full-context CI summary now reports `1,417 / 435 / 1,504 / 166 / 100 / 12 / 344`.

**Current 3,978-cell status totals:** 471 not researched; 799 indexed/unverified; 1,888 verified no-entry; 325 conditional; 89 source conflicts; 18 save-dependent; 388 source-cross-checked.

**Category derivation checks**
- Walkthrough references: 51 not researched, 164 indexed/unverified, 3 conflicts, 88 source-cross-checked. Early datebook source lists no longer automatically create walkthrough entries.
- Classroom/cooking: 95 not researched, 27 indexed/unverified, 119 verified no-entry, 3 conditional, 62 source-cross-checked. Answer payloads continue to come from canonical daily-life answer data.
- Evening hangouts: 75 per-link candidate dates and 267 candidate records across 12 Social Links; separate 21-date one-route schedule retained; 46 source-scoped no-entry dates across the 122-date August–November window.
- Phone invitations: 6 incoming phone invitation dates; phone-call evidence covers 12 dates. Invitation triggers and accepted-invite follow-ups remain distinct.
- Optional outings: 46 Neoseeker party-member scooter ride date/character candidates; 7 movie route-date candidates; 4 movie invitation trigger dates; 3 November follow-up outing-choice dates. Five scooter candidates cross-match TenSquare3's route example.

**Walkthrough work remaining:** 34 partial daytime/nighttime candidate comparisons are now recorded; these are partial route comparisons, not blanket validation. The 16 Adachi checks remain targeted only. The broader 70-date reconciliation remains open.

Do not treat these status totals as a percentage-complete claim. Indexed, conditional, source-scoped no-entry, and source-cross-checked are different evidence states.


## 2026-12-02 — Early-calendar evening hangout candidate extraction

Added research-only `data/early-calendar-evening-hangouts.js`. The first positive-candidate extraction covers 18 unique early-calendar dates across eight character/route records: Yosuke, Yukiko, Chie, Daisuke/Football, Kou/Basketball, Ai, Ayane/Music and Yumi/Drama. Sequence-B previous-event requirements and the documented Kou rank / Yumi relationship gates are retained. Every row remains an indexed, conditional candidate and explicitly non-exhaustive.

This is not yet a full early-calendar hangout audit: no-entry dates have not been verified, and the extraction does not alter the 3,978-cell aggregate or replace the existing August–November per-link dataset. The new file is research-only and is not loaded by the app. Add regression checks for the new data's shape, route conditions and provenance; the full smoke suite should run on the research branch after the test update.


## Reconciled category status after late-hangout index — 2026-12-02

The full smoke harness reports the same 306-date / 3,978-cell aggregate after the late-game candidate index: **1,417 not researched / 435 indexed-unverified / 1,504 verified no-entry / 166 conditional / 100 source conflict / 12 save-dependent / 344 source-cross-checked**. The new candidate index does not alter the matrix because it is not a date-complete availability audit.

Current full-grid category counts (status order: not researched / indexed-unverified / verified no-entry / conditional / source conflict / save-dependent / source-cross-checked):

| Category | 306-date status counts |
|---|---|
| Walkthrough references | 51 / 164 / 0 / 0 / 3 / 0 / 88 |
| Evening hangouts | 42 / 100 / 103 / 18 / 20 / 0 / 23 |
| Phone invitations | 148 / 10 / 136 / 3 / 9 / 0 / 0 |
| Day Off Invites | 155 / 7 / 139 / 3 / 1 / 1 / 0 |
| Invitation triggers | 147 / 12 / 130 / 6 / 10 / 1 / 0 |
| Other optional outings | 111 / 54 / 101 / 33 / 5 / 1 / 1 |
| Study activities | 0 / 0 / 278 / 19 / 2 / 0 / 7 |
| Classroom/cooking | 95 / 27 / 119 / 3 / 0 / 0 / 62 |
| Books | 152 / 12 / 133 / 4 / 0 / 1 / 4 |
| Fusion forecasts | 46 / 1 / 124 / 0 / 5 / 0 / 130 |
| Missables | 149 / 10 / 118 / 19 / 3 / 6 / 1 |
| Shop stock | 159 / 24 / 89 / 15 / 4 / 0 / 15 |
| Job shifts | 162 / 14 / 34 / 43 / 38 / 2 / 13 |

The old shorthand “70-date walkthrough backlog” is not a complete measure of the current category. The recalculated 306-date grid contains 51 not-researched, 164 indexed/unverified and 3 conflict walkthrough rows; 88 are source-cross-checked. Keep the 34 partial date comparisons and 16 targeted Adachi checks as separate evidence sets. Neither partial set promotes an entire date's candidate roster to complete verification. The smoke suite also continues to enforce 75 unique Aug–Nov per-link hangout candidate dates and 46 source-scoped no-entry dates within that 122-date period.


## Same-guide optional activity cross-check — 2026-12-03

Added `data/social-activities-breakdown-audit.js` as a separate evidence index. Eight April/May hangout date/character pairs overlap the early per-link Optional Events index: April 24 Chie, April 25 Daisuke, May 4 Chie, May 23 Daisuke, May 25 Chie, May 27 Ayane, May 29 Yukiko and May 31 Ai. The corroboration is between two sections of the same TenSquare3 guide and must not be described as independent-source verification or a complete availability roster.

Four late optional-outing candidates are newly indexed from the same consolidated list: Yukiko bike rides on January 14 and 21, Naoto movie outing on January 30 (`Obatar`), and Rise bike ride on January 31. Invitation triggers and acceptance are not separately specified. The entries remain `indexed_unverified`, and no 3,978-cell statuses were changed.


## Early hangout date and January outing audit — 2026-12-03

The new research-only `data/early-hangout-and-january-outing-date-audit.js` compares all 18 early April/May per-link hangout candidate dates (39 candidate rows) with the Golden Calendar's separate evening-availability matrix and the April/May SAMURAI GAMERS selected daily summaries.

| Matrix comparison | Dates |
|---|---|
| Evening slot listed for all candidate(s) | 6: Apr 19, Apr 24, May 3, May 24, May 25, May 31 |
| Conditional matrix availability | 1: May 29 |
| Mixed evidence within the date | 2: May 20, May 27 |
| Matrix omission/daytime-only/story-slot discrepancy | 9: Apr 20, Apr 22, Apr 25, Apr 29, May 1, May 2, May 4, May 23, May 30 |

Separately, search-indexed Neoseeker April/May daily walkthrough rosters compare daytime and nighttime candidates on all 18 dates: 14 dates include the optional-event candidate character(s) in the evening/night pool; April 22 is daytime-only for Yosuke; May 24's selected route lists only Dojima at night; April 29 is story-restricted; and May 1's selected route enters the TV and loses the evening slot. These are route-specific roster comparisons. An ordinary nighttime Social Link candidate is not itself the optional Evening Hangout scene, and a selected-route omission is not proof of universal unavailability.

For January, the GameFAQs RagingTasmanian guide page indexed under Nintendo Switch, but whose guide body identifies itself as Vita, lists scooter-ride availability for Yukiko on January 14/21 and Rise on January 31. Treat this as guide evidence, not direct Switch capture. The January 30 Naoto / Obatar movie outing is performed in TenSquare3's detailed January daily walkthrough and is also listed in its consolidated breakdown and movie catalogue; an independent PS Vita speedrun guide also lists Movie: Naoto on January 30. The January 31 Rise Hot Spring activity is offered in the TenSquare3 daily route and listed in the independent PS Vita guide. The GameFAQs guide page (Switch-indexed, Vita-body) omits the movie from its selected January 30 route, which is not a negative finding. The date/character candidates are now cross-checked, but all four invitation trigger/receipt/acceptance chains remain unestablished. Selected route actions are preserved separately from invitation acceptance.

No date-category statuses were promoted in the 3,978-cell matrix. The new records preserve candidate-only evidence and source discrepancies; the aggregate remains 1,417 / 435 / 1,504 / 166 / 100 / 12 / 344.
## February final evening hangout group — 2026-12-03

The detailed TenSquare3 February walkthrough and its consolidated Social Activities Breakdown agree on a two-night split: three final evening choices on February 1 and three on February 2 (six character/date choices total). This is same-guide cross-section corroboration only. Relationship status changes the scene; save/reload is suggested to view the alternate scene. The maxed-link note belongs to the walkthrough's selected route, not a universal prerequisite.

These final group events remain distinct from the ordinary per-Social-Link Optional Events candidates on the same dates. No independent Switch capture or accepted player choice is established. The Strength `03/01` source anomaly remains unresolved. This is a two-date addition to the late-game research, not completion of the 41-date December–February audit.


## Early hangout and January outing clarification — 2026-12-02

The 18-date / 39-row early candidate audit remains unchanged. Direct TenSquare3 Optional Events evidence confirms Yosuke April 22/29, the May Yosuke and Yukiko A/B sequences, and the mutually exclusive Ayane/Music versus Yumi/Drama Sun candidates on May 20/27. The Day markers in the Golden Calendar refer to ordinary Social Link schedule availability; they do not negate optional evening scenes. “See Previous Hangout” remains attached only to explicit follow-up rows.

April 22, April 29 and May 1 remain route/source conflicts with different explanations: daytime-only ordinary Yosuke availability and evening reading; story/deadline-occupied evening; and TV exploration consuming the selected route's evening. May 24's selected-route Dojima-only night roster does not establish universal unavailability for the separately indexed Yosuke/Ai optional events.

January 14/21 Yukiko scooter rides are availability-only; January 30 Naoto/Obatar and January 31 Rise Hot Springs are actions performed in a selected TenSquare3 route. The evidence model keeps activity date/availability, inbound trigger, receipt, acceptance and source-route performance distinct. No invitation chain has been established and no trigger was inferred.

The 41-date December–February per-link candidate audit remains separate from the February 1/2 three-character final-hangout groups. The Strength 03/01 raw-date anomaly remains unnormalized. No 3,978-cell totals changed.


## Full-game walkthrough-reference coverage recalculation — 2026-12-02

The dedicated 306-date `walkthroughReferences` category currently totals **51 not researched / 164 indexed-unverified / 3 source conflicts / 88 source-cross-checked**. These four states sum to all 306 date rows. The 34 selected-route comparisons and 16 targeted Adachi checks remain separate partial/targeted evidence and are not counted as full-date verification. Search-indexed Neoseeker excerpts remain indexed/unverified where direct date-specific evidence is unavailable. This does not alter the 3,978-cell aggregate (1,417 / 435 / 1,504 / 166 / 100 / 12 / 344).

## January outing independent gameplay evidence — 2026-12-02

The January 14 and January 21 Yukiko scooter-ride records now include a separate timestamped PS4 gameplay observation showing the completed Hot Springs outings. This is independent cross-playthrough evidence for completed activity on those dates, not direct North American Switch capture. The existing GameFAQs Switch-indexed/Vita-body guide remains caveated. Invitation trigger, receipt and acceptance remain unestablished; the full 3,978-cell matrix is unchanged.


## Early optional hangout evidence supplement — 2026-12-02

Added `data/early-hangout-discrepancy-followup.js` as a research-only supplement for six early discrepancy records (April 22, April 29, May 1, May 20, May 24 and May 27). The original early hangout audit remains 18 dates / 39 candidate rows; this supplement does not replace or delete any candidates. May 1 Chie's evening scene now has independent gameplay footage, while April 29 Yosuke remains a source conflict. May 20/27 preserve the mutually exclusive Sun routes and the Yumi condition disagreement. Invitation stages remain unestablished. No full-grid counts or application files changed.

## Post-audit research-only additions (2026-12-02)

The structural inventory above is a dated snapshot and predates the latest research-only follow-ups. Subsequent additions now include `data/january-outing-evidence-followup.js`, `data/august-invitation-crosscheck.js`, and `data/september-october-evidence-followup.js`, alongside the earlier early-calendar/hangout research files. These additions are not loaded by the application and do not change runtime behavior or the 3,978-cell status totals. Recount the tracked tree before using the historical file-count statements as current inventory.


## October daily walkthrough and quest/reward follow-up (2026-12-02)

Added `data/october-walkthrough-date-audit-followup.js` as a research-only supplement. It adds full-month daily-source coverage references, platform/access caveats, quest 46–53 date/reward conflicts, costume and exam-reward conditions, Fox good-mood dates, and a selected-route Tutor-job acceptance record. It does not replace the canonical October datebook or alter any coverage cell. The 3,978-cell baseline is unchanged. October remains open; no application/runtime files were changed.


## October Tanaka, books and optional-activity metadata follow-up (2026-12-02)

Added `data/october-shop-book-optional-metadata-followup.js`. This is a research-only item-level supplement for Tanaka's five October broadcasts, book availability/session evidence, and metadata-only optional phone/evening/study candidate rows. It preserves Oct 2 Tanaka Bait/Bread Crumbs label conflict, Oct 30 single-source status, Farewell to Man Oct 9/10/12 acquisition conflict, Catching Bugs incomplete three-chapter session trail, and Oct 12/13 study date/roster disagreement. It does not establish ordinary shop stock or close October; no coverage cell or 3,978-cell aggregate changed.


## October Social Link matrix and shop inventory follow-up (2026-12-03)

Added `data/october-social-shop-matrix-followup.js`. The Golden calendar availability matrix is recorded for all 31 October dates, including literal conditional markers and footnotes. This is a source-layer crosscheck only, not proof of exhaustive availability. Fortune Oct 21/22, Oct 12/13 study candidates, and conditional Oct 2/16/23 phone/ride states remain separate. The Vita Shiroku Store table lists no new October consumable unlock after its Aug 13 additions. Daidara and Pub stock remain material/gem-dependent without dated October inventories. The full 13-category October reconciliation remains incomplete. No coverage-cell classifications or 3,978-cell aggregate changed.


## Dec 2 October optional-event follow-up

Added `data/october-optional-event-candidate-followup.js` as a research-only positive candidate index for optional evening events. This improves source indexing for October but does not justify changing any of the 3,978-cell evidence classifications: candidate presence is conditional, and source omissions are not proof of absence. Ordinary rank-up availability, invitation stages, date-slot restrictions and direct Switch confirmation remain separate work. October is not closed; November and December have not been advanced in this batch.


## Dec 2 October Social Link schedule-rule follow-up

Added `data/october-rank-up-schedule-rules-followup.js` to preserve general Social Link weekday and restriction rules. It supports future candidate filtering but does not close any date/category cell by itself. The Strength/Sun pre-exam boundary is unresolved; no aggregate classification changes are authorized. October remains open, and November/December have not been advanced in this batch.


## October ordinary rank-up date overlay — 2026-12-03

Added `data/october-ordinary-rankup-date-overlay.js` as a research-only 31-date rules intersection. It records weekday/weather candidate sets, investigation and exam gates, the provisional Strength/Sun pre-exam boundary, and separate selected-route day/night candidate arrays. The Oct 20 selected-route daytime list conflicts with the exam-block restriction and remains unresolved. This is a new evidence layer, not a coverage-ledger reclassification; no 3,978-cell status or aggregate changed. October remains open and no application/runtime files were modified.


## October exam and phone invitation state correction — 2026-12-03

Corrected `data/october-ordinary-rankup-date-overlay.js` using an independent Japanese chronology: Oct 16 is not an exam date; Oct 20 is the final exam date but retains an after-school free-action slot. Ordinary daytime candidates are suppressed only on Oct 14, 15 and Oct 17–19. Added `data/october-phone-invitation-state-crosscheck.js` for metadata-only invitation records on Oct 2, 16, 23 and 31. These are research-only supplements and do not reclassify any of the 3,978 evidence cells. October remains open; no application/runtime files changed.


## October Tanaka broadcast-date conflict — 2026-12-03

Added `data/october-tanaka-date-conflict-followup.js`. The same bundle pair is listed on Oct 30 by TenSquare3 and other indexed references, and on Oct 31 by Game8 and AppMedia. The Oct 31 claim is not resolved by the Sunday-only broadcast mechanic stated on Game8's Tanaka page. Preserve both dates; this supersedes the prior Oct 30 single-source note. Research-only supplement; no 3,978-cell status changed. October remains open.


## October movie invitation and book-session evidence — 2026-12-03

Added `data/october-movie-book-session-followup.js` as a research-only metadata supplement. Neoseeker's indexed October 1 entry supports a Kanji movie-text trigger candidate, while TenSquare3's Movies & Dolls resource confirms only the monthly October movie and favourite, not the trigger date. The inspected October 12 TenSquare3 optional-activity index row is a Study entry, not a movie outing. Therefore the apparent October 1 / October 12 discrepancy is not established as two dates for one movie event: retain October 1 as a selected-walkthrough trigger candidate and keep the October 12 Study activity separate. Receipt, acceptance, outing availability and completion remain unverified.

Farewell to Man remains disputed across October 9 (Vita Item List), October 10 (Golden item page), and October 12 (both TenSquare3 book catalogue orderings, selected walkthrough evidence and Privespa's October 12 bookstore chronology). Catching Bugs is a three-chapter book; the October 7 selected-route completion marker does not provide the complete reading-session trail, and two sessions are required even with Hyperspeed Reading. No date/category status or 3,978-cell aggregate changed. October remains open; no runtime files changed.


## October 13-category month-level closure — 2026-12-03

Added `data/october-13-category-month-closure-audit.js`. All 31 October dates were reviewed across all 13 established categories (403 date/category cells). The month-level reconciliation pass is closed, with explicit source-specific candidate records, conditional gates, story/time-slot restrictions, conflicts and residual evidence gaps. This is a research review checkpoint, not proof of exhaustive availability or direct North American Switch observation.

No `calendar-coverage-audit.js` classifications or 3,978-cell aggregate totals were changed. The remaining October disagreements stay documented: Quest 46 part number; Quests 48–50 and 51–52 dates; Power Rocks/Fine Coal acquisition constraint; Fortune Oct 21/22; Male Gekkou Uniform Oct 20/24; Farewell to Man Oct 9/10/12; Catching Bugs session chronology; Tanaka Oct 2 item label and Oct 30/31 broadcast date; Oct 12/13 study date/roster; Oct 1 movie-text trigger versus Oct 12 movie outing candidate; and Oct 15/16 Yosuke invitation trigger timing.

Movie-index clarification: TenSquare3's per-Social-Link Optional Events table lists Study on Oct 12, while the separate Social Activities Breakdown / Movies table lists a Kanji movie outing candidate on Oct 12. Neoseeker's Oct 1 indexed entry lists a Kanji movie-text trigger candidate. These records may represent distinct stages, but the trigger/receipt/acceptance/completion chain is not proven. Keep both source records.

Tanaka date clarification: Oct 30 is listed by TenSquare3 and indexed Tanaka tables; Game8 and AppMedia list the same two-bundle pair on Oct 31. Preserve the competing dates and do not create duplicate bundles. October is now closed for this month-level review; November may proceed without promoting these unresolved claims.


## November–December 2011 month-level reconciliation closure — 2026-12-03

Added two research-only month audits:
- `data/november-13-category-month-closure-audit.js`: 30 dates × 13 categories = 390 reviewed date/category cells.
- `data/december-13-category-month-closure-audit.js`: 31 calendar labels × 13 categories = 403 reviewed cells. Dec27–30 are fixed skipped labels, not verified no-entry; 52 cells are not applicable under the route-inclusive calendar model. December's route-inclusive subset is 27 dates / 351 cells.

The month-level reviews are closed. These counts describe research review, not new central coverage classifications. The central `calendar-coverage-audit.js` remains unchanged; no 3,978-cell aggregate totals were recalculated or promoted.

November's main unresolved claims remain Quest54 date, Quest53 first-availability mention, Quest55/56/57/58 prerequisite/reward disagreements, the Nov16/17 quest cutoff boundary and speculative Quest53 inclusion, weather granularity differences, and save-dependent invitation/visit states. The Nov22 room-entry trigger, Strength phone call and Yosuke Day invite are distinct. Nov23 Chie and Nov24 Rise Day invites remain separate. Nanako visit candidates continue through Nov27. Optional evening-hangout candidates remain per-link and metadata-only.

December's critical route distinctions remain: Dec3–7 story/investigation restrictions; Dec8 access and ordinary-slot return; Dec9–23 conditional ordinary free time only if Magatsu Inaba is uncleared; Dec22 recommended Christmas cutoff; Dec23 optional-route prerequisite deadline; Dec24 absolute rescue deadline; Dec25/26 story restrictions; Dec27–30 fixed skipped interval; Dec31 story-occupied event. The early-clear destination conflict Dec23 versus Dec24 remains unresolved. Per-link optional evening-hangout candidate dates are retained separately from ordinary night availability.

No direct North American Switch date-by-date capture is claimed. TenSquare3 remains XBSX-labelled shared Golden evidence; Zoel and the costume checklist remain Vita supplementary evidence; Neoseeker remains indexed-only where direct retrieval is blocked; the Golden Calendar retains its Japanese-guidebook discrepancy warning. No aggregate coverage totals changed.


### Optional-event index reconciliation addendum — 2026-12-03

A second pass through the full TenSquare3 per-link Optional Events index expanded the candidate union. November optional evening-hangout candidates are now recorded on Nov1,2,3,7,8,9,10,12,13,14,15,16,17,21,22,23,24,25,26,27. December per-link candidates are recorded on Dec8–23. These are date unions across different Social Link sections, not a claim that every link has an event on every date. Prior-event, rank and romance conditions remain attached in the source index; no hangout content is copied.

November 22 phone-call evidence includes separate Yosuke and Strength invite branches. The Yosuke call requires room entry to receive it and acceptance of the Yosuke invite; the Strength row has its own acceptance condition. Keep both separate from the Golden Calendar's room-entry special-invite marker and the Nov22/23/24 daytime Yosuke/Chie/Rise invite entries.

The November and December closure datasets were corrected to retain these expanded per-link date unions. No central coverage classifications or aggregate totals changed.


## January 2012 month closure — 2026-12-03

The new `data/january-13-category-month-closure-audit.js` reviews all 31 January labels across all 13 categories (403 date/category cells). It distinguishes 28 route-inclusive dates (364 cells) from January 5, 7 and 8 fixed skips (39 cells). It reuses the existing late-calendar category records and adds no new central coverage classifications. The 3,978-cell denominator and aggregate status counts are unchanged. January source conflicts and gaps are documented in `FULL_GAME_RESEARCH_DATABASE.md`, `SOURCES.md` and `AI_WORKING_README.md`. January is closed for this month-level reconciliation pass; next chronological scope is February 1–15, then March 19–20.

January per-link Optional Events candidate union: 21 dates (January 10–21 except January 22, plus January 23–31). The positive rows and their character/route sequence and relationship/rank conditions remain in `data/late-calendar-evening-hangouts.js`; this is distinct from the Golden Calendar Arcana availability matrix and is not exhaustive.


## February 1–15 and March 19–20 month-level closure (2026-12-03)

A research-only audit now reviews 17 late-calendar labels × 13 categories = 221 date/category cells: February 1–15 (195) and March 19–20 (26). This is a reconciliation view over the existing 3,978-cell grid, not an additional denominator or a promotion of aggregate status classifications. It reuses `data/late-calendar-research.js`, `data/late-calendar-evening-hangouts.js`, `data/february-final-evening-hangouts-audit.js`, `data/late-calendar.js`, `data/calendar-date-universe.js`, `data/calendar-coverage-audit.js`, `data/daily-life.js` and embedded book/job/item references.

February 1–5 distinguish ordinary/conditional activity slots, the February 4 homework continuation and restricted evening, the February 5 Tanaka broadcast, and dated optional-event candidates. February 6–10 are exam-restricted; February 10 is the final exam day. February 11–12 are ski-trip story dates. February 13 is conditional Marie/Hollow Forest access after the Aeon Rank 10 and January 2 Margaret prerequisites; source wording is retained. February 14 is exam-results/Valentine's event date. The Valentine's invitation trigger conflict remains February 13 (Neoseeker) versus February 14 (TenSquare3 and Zoel Vita guide). February 15 is a story transition, not a free-time date.

March 19 is packing/departure preparation after the 32-day February 16–March 18 skip. March 20 is the final playable day. Farewell activity remains metadata-only. March 21 remains a source outlier. No direct North American Switch capture is claimed. No aggregate coverage totals changed; no tests were run.


## 2026-12-03 — April first-pass research audit inventory

Added research-only `data/april-13-category-research-audit.js`. It records 20 April date labels × 13 categories = 260 first-pass review cells. The file is not loaded by the application and does not change the central coverage grid, any category status, denominator or aggregate totals. It is a source-reconciliation/triage record, not a month-closure dataset. The early-calendar foundation still requires April and May category-level work before the earliest-calendar block can be considered reconciled.


## April 2011 candidate and acquisition follow-up — 2026-12-03

Added `data/april-reconciliation-followup.js` as a research-only supplement to the existing April 13-category first-pass audit and early-calendar data. It records April 18–29 ordinary candidate comparisons, the April 24 Strength invitation stages, nine forecast cross-checks, April 18–23 stock/book/job details and the April 20/22/25/29 optional-evening evidence state. The existing canonical datebook and forecast records remain the owners; no duplicate forecast catalogue or new coverage-denominator cells were created.

Corrected the April 25 optional-evening matrix comparison: Strength is marked Night in the Golden Calendar and Kou/Daisuke appear in Neoseeker's night candidate list. This supports the slot, not proof of the optional event itself. April 20, April 22 and April 29 remain qualified conflicts/candidates.

The April block remains a 260-cell first-pass review over the existing 3,978-cell grid. Aggregate totals and classifications are unchanged. Follow-up evidence now source-scopes special Study as no-entry in TenSquare3's per-link index; identifies the April 17 Jersey, Teddie's three item grants and Yosuke's ¥5,000 cash reward; itemizes conditional missables; records six Pub exchange requirements, eight Shiroku Store stock items/prices and three April 20 bookstore items/prices. Preserve the Daisuke 04/25 weekday conflict and unresolved first jewel-based equipment exchange date (hXcHector's April 19 visit is a fishing-side-quest bug trade; the Fandom source claims April 20 for jewel exchange). Remaining April gaps include optional-outing scope, April 24 route-specific phone ambiguity, April 29 early-clear availability, classroom/cooking, job shifts, ordinary candidate/route reconciliation and walkthrough-reference evidence. Research-only follow-up files are not loaded by the application and do not affect saves or runtime behavior.


## July 2011 monthly closure — 2026-12-03

The new research-only file `data/july-13-category-month-closure-audit.js` records the complete 31-date × 13-category denominator (403 cells), all category classifications, item/acquisition distinctions and remaining source limitations. July status totals are **0 not researched / 35 indexed-unverified / 235 verified no-entry / 18 source conflicts / 69 source-cross-checked / 45 conditional / 1 save-dependent**.

The 17 formerly unresearched cells were all Fusion Forecast dates and now have source-scoped no-forecast findings. The 31 job-shift rows are conditional candidates; the Pub Dishwasher gate/pay disagreement is localized within the job detail. July 26 Jack Frost Doll rotation/permanent-missable semantics remain a source conflict. The 15 July 17–31 walkthrough rows remain indexed/unverified because Neoseeker direct retrieval is blocked and independent sources are not exhaustive candidate rosters. The 18 shop-stock rows remain indexed/unverified for the same non-exhaustive inventory reason.

April and May were not touched or marked complete; June was not reopened. August is the next eligible month. PR #87 remains separate and unmodified. No application implementation, player save, localStorage/save schema, merge or deployment was changed.

## August 2011 central coverage update — 2026-12-03

August 1–31 is now classified in the existing 3,978-cell grid across all 13 canonical categories (403 August cells). This is a status update to the existing denominator, not a new set of rows.

**August-only status totals:** 225 verified no-entry (source-scoped), 73 indexed/unverified, 63 conditional, 35 source-cross-checked, 5 source-conflict, 2 save-dependent and 0 not-researched.

**Full-grid status totals after the August update:**

| Status | Cells |
|---|---:|
| Not researched | 1,152 |
| Indexed/unverified | 433 |
| Verified no-entry | 1,700 |
| Conditional | 243 |
| Source conflict | 73 |
| Save-dependent | 14 |
| Source-cross-checked | 363 |
| **Total** | **3,978** |

The 306-date × 13-category denominator remains 3,978. The aggregate now reflects the August date-level classifications; it does not promote indexed candidates or conditional shifts to verified facts.

August's per-category counts are recorded in data/august-13-category-month-closure-audit.js. The central coverage function's August overrides distinguish source-scoped no-entry, indexed/unverified candidate rosters, route/acceptance-dependent invitations, save-dependent deadlines, shop-stock conflicts and conditional job shifts. August 9's vending refill is a source conflict; August 21 The Divine Way is a source conflict in both Books and Missables.

The full smoke suite after the final August data/test update must be recorded against the exact final research-branch head. The current research branch must not be merged or deployed. June/July closure records and April/May skip boundaries remain protected. September remains blocked by the separate August player-facing readiness gate.


## September 2011 monthly closure integration — 2026-12-03

The central calendar coverage grid now consumes the September monthly evidence classifications. September contributes 390 cells (30 dates × 13 categories), all classified. Monthly status totals: 222 verified no-entry, 92 indexed/unverified, 34 source-cross-checked, 6 source conflicts and 36 conditional entries; zero not researched.

The full-game coverage grid remains 3,978 rows. Its current exact status totals are:

| Status | Rows |
|---|---:|
| Not researched | 939 |
| Indexed, unverified | 447 |
| Verified no entry | 1,852 |
| Conditional entry | 275 |
| Source conflict | 79 |
| Save-dependent | 14 |
| Source-cross-checked | 372 |
| **Total** | **3,978** |

The August–November date-specific walkthrough window still covers 122 dates; 118 remain indexed/unverified and four September dates are explicitly source conflicts (Quest 44 floor band; Sep 26–28 weather/Quest 45/46 timing). Applicability remains available: conflicts concern source content, not whether a date-specific reference exists.

The September 11 Pyro Jack Doll reminder is surfaced within the date's Daily Plan; the September 17 mandatory investigation sequence is kept separate from optional missables. Quest 41–46 lifecycle integration is save-aware. The seven-day future-detail boundary and metadata-only hangout/outing policy are unchanged.

**Gate:** data closure, player-facing readiness and exact-head smoke PASS (1,020/1,020). October is next eligible and remains unstarted.


## October 2011 formal central coverage closure — 2026-12-03

- The October monthly audit supplies explicit statuses for all **403/403** date/category cells; zero October cells remain not researched.
- October split: 243 indexed/unverified, 79 verified no-entry, 13 source conflicts, 32 source-cross-checked and 36 conditional.
- Existing August–September and other non-October statuses were preserved. October-specific positive candidates override only their own date/category cells; unlisted non-exhaustive indexes remain indexed/unverified, not verified no-entry.
- The October audit is loaded before the canonical coverage consumer and finalized after datebook answer data initializes. The Daily Plan and Guide coverage view use the same central classification owner.
- Current full grid: 306 dates × 13 categories = 3,978 cells; 702 / 607 / 1,870 / 310 / 87 / 14 / 388 (not researched / indexed-unverified / verified no-entry / conditional / source conflict / save-dependent / source-cross-checked).
- Exact-head smoke #2056 passed **1,039/1,039** on closure commit `9b595fd3fcabf773c104475ceb33e86da94956f3` ([run #2056](https://github.com/smudge3000/p0gger0n1/actions/runs/47205757087)). November is next eligible but has not been started. No deployment or PR #87 change was performed.


## November 2011 Phase 2 central coverage reconciliation — 2026-12-03

The November month audit now supplies **390 explicit date/category rows** (30 dates × 13 categories) and is loaded before the central coverage consumer. The smoke regression compares every November row against the live grid; all 390 statuses must match.

| November status | Cells |
|---|---:|
| Not researched | 0 |
| Indexed / unverified | 271 |
| Verified no-entry | 48 |
| Source conflict | 8 |
| Source-cross-checked | 13 |
| Conditional entry | 37 |
| Save-dependent | 13 |
| **Total** | **390** |

The classifications preserve source-scoped omissions, conditional and save-dependent opportunities, and irreducible source conflicts. They do not claim direct North American Switch verification.

**Full 3,978-cell runtime totals after November integration:**

| Status | Cells |
|---|---:|
| Not researched | 471 |
| Indexed / unverified | 799 |
| Verified no-entry | 1,888 |
| Conditional entry | 324 |
| Source conflict | 89 |
| Save-dependent | 19 |
| Source-cross-checked | 388 |
| **Total** | **3,978** |

The November Daily Plan now surfaces date-specific answers, book acquisitions, Tanaka offers, selected-route job examples, quest prerequisites/rewards and critical deadlines with their source/save-state caveats. The separate player-facing readiness gate is PASS with documented evidence limits. Exact-head Actions verification remains pending; November remains OPEN and December remains BLOCKED until the regression suite and exact-head smoke both pass.

## Persona coverage scope update — 2026-12-04

The full Persona research target is now **all 205 Persona 4 Golden Personas at every base level**. The original level-1–40 data foundation remains historical and intact.

Current canonical coverage is unchanged:
- 205 Persona names in the ingredient index.
- 90 detailed profiles in the canonical Persona index.
- 115 summary-only Persona entries.
- 183 natural-skill definitions and 598 natural progression rows.
- 6,160 normal recipes for 88 in-range results and two fixed special recipes.

Research coverage beyond the original implementation foundation is tracked separately in [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md): 11 profiles at levels 41–44 carried forward from the previous text-only batch, plus two newly researched level-45 profiles. These do not count as integrated canonical profile records. The new batch adds 35 researched progression rows and identifies seven natural-skill definitions absent from the current skill catalogue. It reports 248 and 108 source-listed normal recipes for the five results across levels 45–46; full recipe extraction remains open.

The remaining research includes 99 unresearched profiles, the full higher-level recipe matrix, skill-card acquisition normalization, inheritance edge cases, worked inherited-skill chains and the separately scoped fusion-mechanics workstream. No application data or code was changed in this update.

## Persona research checkpoint — 2026-12-04 (level 46 complete)

The current research log now covers 106 of 205 profiles when the 11 previously completed text-only profiles are included: 90 existing canonical profiles, 11 carried-forward profiles from levels 41–44, two newly researched profiles at level 45 and three at level 46. The canonical profile module still contains 90 records; no data integration has occurred.

The level-45 and level-46 research adds 35 natural progression rows and identifies seven natural-skill definitions absent from the existing catalogue. The five newly researched profiles have 653 source-reported normal recipe pairs in total. Full pair extraction and formula validation remain open. Skill-card normalization, inheritance edge cases, worked inherited-skill chains and the separate fusion-mechanics workstream remain open.

The next research batch is the four unresearched profiles at base level 47. See PERSONA_DATABASE_RESEARCH.md for the detailed notes and source caveats. Do not repeat the completed level-41–46 profiles.



## Persona research coverage update — 2026-12-04 (level 47)

The Persona research denominator remains **205**. Research coverage is **110/205**: 90 existing canonical profiles, 11 carried forward from the prior text-only batch, and nine additional researched profiles across levels 45–47. **95 profiles remain.** The level-47 batch adds 26 natural progression rows, six missing natural-skill definitions and 699 source-reported normal recipe pairs; full extraction/validation remains incomplete. The research-only crosswalk now includes 23 Arcana Rank-10 Social Link reward Personas and seven party-member Persona evolution chains. These are required profile subsets, not additional denominator entries. The canonical Persona index remains at 90 profiles and the application modules remain unchanged.


## Full Persona research progress — 2026-12-04 (level 48 complete)

The repository's Persona research target is all 205 Golden compendium entries, not only the original 1–40 implementation range. Current research coverage is **113/205**, with **92 remaining**. The original 90 canonical detailed records are unchanged; the 11 carried-forward text-only profiles and 12 newly researched profiles are recorded in [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md).

Levels 41–48 are complete for the current pass. The level-48 batch contributes 22 natural progression rows, five new missing skill definitions, and 706 source-reported normal fusion pairs. The cumulative missing-definition backlog is 18 unique skills and cumulative reported normal recipe count across levels 45–48 is 2,058. The complete recipe sets, full skill-card acquisition normalization, inheritance edge cases, worked inherited-skill chains and remaining fusion mechanics are still open.

The 23 Arcana Rank-10 reward Personas and seven party-member evolution chains are included in the same 205-profile scope. No canonical data modules or application code were changed.


## Persona research update — grouped 49–70 source audit (2026-12-04)

The detailed research log now contains an expanded source-audit checkpoint for the active 57-entry batch. Overall coverage remains **113/205** (92 remaining); **0/57** profiles in the batch meet the complete standard, with **18 partially reviewed** and **39 requiring full profile audit** under the current handoff classification. The log records source-reported recipe counts for the preliminary 49–55 interval, separates fixed special-fusion results from normal two-Persona counts, and flags a roster/crosswalk denominator reconciliation still required. These source checks do not count as completed profiles. All remaining profile fields, skill-card acquisition, per-skill inheritance, complete recipe extraction, prerequisites and Social Link/evolution gates remain open. No canonical data, application code, UI, tests, save structures, PRs or deployments were changed.


## Persona 49–70 skill-card crosswalk update — 2026-12-04

The detailed Persona research log now includes a direct crosswalk of registered Golden skill-card catalogue entries to Chagall donor Personas within the active 49–70 band, with card price, Shuffle Time rank and the catalogue's donor-level field kept distinct from Persona base level. This is supporting evidence only; natural progression, donor-level semantics, first-acquisition route and all remaining profile fields still require profile-level verification. Batch completion remains 0/57 fully researched, 18 partially reviewed, 39 requiring full profile audit; overall coverage remains 113/205. No profile has been promoted based on this catalogue crosswalk.
