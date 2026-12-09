## Persona research checkpoint — 2026-12-04

The full research target is **226 individual Persona forms**: 205 standalone Golden demon records plus 21 party-member evolution forms. All 205 standalone records have profile-level structured reconciliation in sections 57–76; all 21 party forms have source-based profile notes in sections 69 and 78. Section 79 records the final shared-gap audit and explicitly preserves unresolved fields. This is not final full-profile acceptance.

The pinned Golden dataset's highest standalone base level is 93; all party forms are also below level 100. No records need to be invented for levels 94–100, and no scope beyond level 100 is authorized. Reuse the pinned Aqiu384 revision and existing research; do not regenerate the 8,178 completed normal-fusion pairs.

---
# Inaba Log — Full-Game Research Database and Integration Plan

**Status:** Research foundation / architecture audit  
**Scope adopted:** Persona 4 Golden full playable game calendar and reference systems  
**Target build:** North American Nintendo Switch version; other platforms are supplementary evidence only  
**Branch lineage:** `research/full-game-database-foundation`; PR #87 remains separate and untouched  
**Last audited:** 2026-12-03

**Current reconciled baseline (2026-12-04):** 306 dates × 13 categories = **3,978 cells**. Status totals (not researched / indexed-unverified / verified no-entry / conditional / source conflict / save-dependent / source-cross-checked): **471 / 825 / 1,840 / 350 / 89 / 20 / 383**. December Phase 2 remains active and open: 351 applicable cells, zero not researched; 52 fixed skips remain separately not applicable. The separate player-facing readiness gate is NOT PASSED. The 42-date early block (546 cells) is **462 / 8 / 41 / 6 / 4 / 0 / 25**; the 192-date May 23–November 30 block (2,496 cells) is now **9 / 753 / 1,171 / 237 / 82 / 16 / 228** after the November Phase 2 classifications; the 72-date late block (936 cells) remains **0 / 38 / 676 / 81 / 3 / 3 / 135**. Earlier aggregate snapshots retained below are historical and superseded by this full-application reconciliation.

## Player-facing walkthrough completeness — permanent requirement (2026-12-03)

The research foundation must ultimately power a useful daily walkthrough, not just a date/category evidence matrix. The separate [Player-Facing Walkthrough Completeness Standard](PLAYER_FACING_WALKTHROUGH_STANDARD.md) governs this quality layer for June 2011 onward.

Required information includes exact story prompts/responses and optimal answers where supported; comprehensive Social Link rank-answer coverage; Marie poem and mini-event triggers; full quest unlock, prerequisite, NPC/location, item-acquisition, step, hand-in, reward and deadline lifecycle; evidence-backed Persona/skill preparation for mandatory encounters; and practical daily activities, stock, prices, locations, weather and time-slot conditions.

Do not infer that the data is complete because the calendar is populated. First audit canonical owners and classify information as ready, present-but-buried, partial or missing. Only then determine whether the remaining work is research/data or UI presentation. The UI should prioritize critical missables/deadlines, exact answers/actions, preparation, best use of today's time, useful extras and expandable reference details.

June and July monthly research closures remain final; perform a separate retrospective readiness audit without reopening their closure gates or changing their aggregate classifications. August and subsequent months must meet both the existing research closure gate and this player-facing readiness review. Preserve the seven-day spoiler boundary and metadata-only optional hangout policy.

## April 11–30 reconciliation checkpoint — 2026-12-02

April's 260-cell first-pass category review remains open. The current follow-up:
- Source-scopes special Study as no-entry in TenSquare3's reviewed per-link index for April 11–30, while explicitly separating ordinary solo study.
- Preserves the TenSquare3 Daisuke day-off row as a 04/25 Sunday versus actual Monday date conflict; it is not merged with the April 24 Strength phone trigger or April 25 evening candidate.
- Identifies the April 17 Yasogami High Jersey as a story-event acquisition and preserves source-specific handoff/location wording.
- Records April 25 White Miso and Ginger Pork conditions separately from the April 29 rescue deadline.
- Itemizes six April 18 Shiroku Pub exchanges and jewel requirements, distinguishing stock date, Pub visit, jewel acquisition, sufficient inventory, exchange action and item acquisition. The earliest jewel-based equipment exchange date remains unresolved: hXcHector's April 19 visit is a fishing-side-quest bug trade; the Fandom source claims April 20 for jewel exchange.
- Retains unresolved April 24 route-specific phone rows and April 20/22/25/29 optional-evening discrepancies.

This does not close April or change the 3,978-cell aggregate. Before May 1–22, finish source-scoped closure checks for ordinary candidates, optional outings, missables, classroom/cooking, job shifts and walkthrough references. Bookstore stock/prices and Golden Shiroku Store stock/prices are now itemized; purchase, exchange and reading remain separate player actions. Do not promote selected-route omissions to absence or claim direct North American Switch verification.

## Current monthly closure status — 2026-12-04

- April and May remain strictly deferred by the user; neither is marked complete by omission.
- June and July remain closed; August's research closure and player-facing readiness review are complete; September is closed at 390/390 with readiness PASS; October is closed at 403/403 with readiness PASS; November is CLOSED.
- December 2011 Phase 2 is the only active monthly batch. Its formal 351-cell matrix now has zero not-researched cells after evidence-backed, source-scoped classifications; its separate player-facing readiness gate is NOT PASSED. Do not treat source-scoped no-entry as universal absence or close December until the player-facing gate passes.
- After December genuinely closes, the user wants a separate player-informed UI/content improvement pass, followed later by the remaining full-game research. That sequence is queued, not active.
- PR #87 remains untouched; no merge, deployment or publication is authorized.

## 1. Purpose and scope authority

This document establishes the full-game research foundation for Inaba Log. It supersedes earlier project statements that limited the daily calendar to May 23 onward or required separate authorization for December–January calendar research.

Research the entire playable Persona 4 Golden calendar, including dates before May 23, all currently unsupported date ranges, and relevant later/epilogue dates where applicable. Research the full game's reusable reference systems as well. The intended target is North American Nintendo Switch Persona 4 Golden. Record platform, source access, and compatibility caveats for every relevant claim.

This is a research-scope change, not permission to rewrite the application, change the player's save, alter the existing localStorage format, merge a PR, or deploy. Research future content internally without revealing story discoveries in chat or bypassing the application's encounter and seven-day spoiler protections.

The player's personal save state is separate from static game research. Do not infer or commit a current save date, route, roster, inventory, rescue state, or completion state from historical handoffs.

## 2. Repository audit and preserved foundation

The audit was performed against the current PR #87 candidate tree, not only the published `main` branch. Existing work must be preserved and reconciled before new research is added.

### Existing repository structure

| Area | Existing files | Current role |
| --- | --- | --- |
| Calendar | `data/calendar-date-universe.js`, `data/early-calendar-research.js` and `data/late-calendar-research.js` (research-only date universe and early/late evidence datebooks), `data/may-calendar.js`, `june-calendar.js`, `july-calendar.js`, `august-september-calendar.js`, `october-november-calendar.js`, `late-calendar.js`, `expansion.js` | Datebook entries, weather, schedule/slot codes, candidate meetings, events, missables and later-month schedule references |
| Calendar audit | `data/calendar-coverage-audit.js`, `app/coverage.js` | Date/category coverage classifications, source-scoped findings, coverage presentation |
| Daily-life reference | `data/daily-life.js`, `data/bathhouse.js` | Quest records, classroom/exam data, weather and selected dungeon/floor reference |
| Persona | `data/persona-index.js`, `data/persona-fusion.js`, `data/persona-skills.js` | Persona profiles, ingredient/recipe indexes, fusion rules, skill definitions and inheritance rules |
| Social progression | `data/social-progression.js`, `app/social-progression.js`, `app/social-plan.js` | Selected rank dialogue, deadlines, stat milestones and level-pacing references |
| Application | `index.html`, `lite.html`, `app/*` | Existing application and rendering modules |
| Verification | `tests/smoke.cjs`, `.github/workflows/smoke.yml` | Mocked-DOM regression suite and GitHub Actions workflow |
| Provenance and operating docs | `SOURCES.md`, `README.md`, `ROADMAP.md`, `AI_WORKING_README.md`, `PERSONA_RESEARCH_SPEC.md`, `SOCIAL_LINK_PROGRESSION_RESEARCH.md` | Source registry, project status, research requirements and handoff instructions |

The repository is currently a compact static application with factual datasets in plain JavaScript files. Do not introduce a database server, framework migration, or large new abstraction solely to satisfy the research objective.

### Existing research that must be reused

- The full route-inclusive date/category grid now covers 306 dates × 13 categories = 3,978 potential cells.
- The original May 23–November 30 block retains 192 dates / 2,496 classifications. April 11–May 22 adds 42 dates / 546 cells. The December–March block has 72 dates / 936 cells, all explicitly classified with separate applicability and source-scope notes.
- Previously reported full-grid snapshot (before the latest study/social-activity work): **1,786 / 219 / 1,393 / 158 / 94 / 12 / 316** in the standard status order. The preserved May–November baseline was previously reported as **1,324 / 134 / 717 / 71 / 85 / 9 / 156**. These snapshots are now in reconciliation: the current runtime summary differs, so neither should be treated as the final aggregate until category status derivation and regression assertions are reconciled.
- The existing May–June and July audits, named candidate work, books, shop-stock, job-shift, invitation, outing and optional-evening research must be reused rather than restarted. PR #87 remains a separate open draft and is not modified by this research branch.
- The existing detailed daybook runs May 23–November 30. Later schedule/slot references exist separately, including an August 2011–March 2012 compact schedule index; those are not equivalent to complete date-by-date event research.
- The existing Persona Index makes all 205 standalone canonical names searchable, but detailed profiles currently cover a 90-profile base-level 1–40 slice; the other 115 standalone entries are summary-only. The 21 party evolution forms are tracked separately. Existing normal-fusion and fixed-special recipe research also focuses on in-range results.
- The current skill catalogue represents natural skill definitions/progression for the existing Persona slice. Skill-card acquisition, full inheritance edge cases and recipe-specific inherited-skill routes remain incomplete or deferred.
- Social Link progression data contains selected answer, deadline, stat and level-pacing records. It is not a complete all-character, all-rank dialogue and event database.
- The quest, classroom and exam records in `data/daily-life.js` are existing reusable sources, but full-catalogue completeness must be measured before it is claimed.
- The source registry is extensive. Preserve source IDs and historical conflict notes; do not replace them with a new untraceable list.

## 3. Canonical data strategy

Use a **small set of domain datasets plus a central research index**, not one enormous file and not a separate file for every subtopic.

The first pass should retain existing files as canonical wherever they already own the facts. New data files should be created only when an actual domain has no sensible home or the current structure prevents reliable cross-referencing.

### Proposed canonical domains

| Domain | Canonical home / approach | Key relationships |
| --- | --- | --- |
| Calendar and availability | Extend existing month/daybook files and calendar audit; create missing date ranges without duplicating reference facts | Date → activity, event, schedule, weather, source and condition IDs |
| Social Links | Extend `data/social-progression.js` or a focused companion dataset after schema review | Character/Arcana → rank, dialogue, schedule, invitation, deadline and prerequisite |
| Books | Reuse existing datebook/source records initially; create a canonical book catalogue only if no complete stable catalogue exists | Book → acquisition source, date/window, reading sessions, reward, deadline |
| Quests | Audit and normalize `quests` in `data/daily-life.js` | Quest → prerequisite quest, item, enemy, location, deadline, reward |
| Personas | Extend `data/persona-index.js` and existing fusion index | Persona → Arcana, level, profile, skills, affinities, acquisition and recipe |
| Fusion | Extend `data/persona-fusion.js` | Recipe → ingredient Persona IDs, result Persona ID, rule and restrictions |
| Skills and cards | Extend `data/persona-skills.js`; add skill-card acquisition records only after source/schema audit | Skill → effect, cost, inheritance; card → skill, source and acquisition condition |
| Dungeons, enemies and combat | Audit `data/bathhouse.js` and existing encounter references; add a reusable enemy/floor dataset if needed | Dungeon/floor → enemy, affinity, skill, drop, chest, boss and restriction |
| Items, equipment and shops | Identify existing embedded records before creating a normalized catalogue | Item → source/drop/chest/shop; equipment → materials and crafting; shop → stock window |
| School, attributes and exams | Extend `data/daily-life.js` or a dedicated school reference if it becomes independently large | Question → date/context/answer; activity → stat yield; exam → schedule/reward |
| Jobs and optional activities | Reuse datebook and daily-life records, normalizing shared job/activity definitions | Activity → schedule, weather, stat gate, reward and date availability |
| Completion and miscellaneous | Add only after system inventory identifies real gaps | Unlock/ending/achievement → prerequisite and source |

### Record contract

New or materially revised canonical records should use stable IDs and the smallest set of applicable fields:

- `id`: stable machine-readable identifier.
- `name` / `canonicalName`: canonical display name where applicable.
- `domain` and `recordType`.
- `platformScope` / `versionScope`.
- `date`, `startDate`, `endDate`, or progression window where relevant.
- `prerequisiteIds`, `conditionIds`, `dependencyIds`, and typed cross-reference IDs.
- `sourceIds` and claim-level provenance where a record contains claims with different evidence.
- `verificationStatus`, `confidence`, `lastChecked`, and explicit conflict/limitation notes.
- `spoilerTier` or the existing equivalent when content is story-, route-, encounter- or date-sensitive.

Do not force every record to carry irrelevant fields. Preserve existing schemas unless a measured problem justifies migration. Prefer references to canonical records over duplicated requirements or copied prose.

### Provenance and classification

Retain existing classifications and use them consistently:

- Verified.
- Cross-checked.
- Conditional.
- Save-dependent.
- Source conflict.
- Indexed/unverified.
- Not researched.
- Verified no entry / confirmed unavailable, where a defined audit scope and adequate evidence support that conclusion.

A source being indexed or searchable does not make a claim verified. A source omission, blank array, empty slot, missing record, or inaccessible page is not proof of absence. A researched record is not automatically verified; a verified record is not automatically integration-ready.

## 4. Coverage model

Maintain separate measurements for:

1. **Research coverage:** whether a defined record/date/category has been investigated.
2. **Verification coverage:** the evidence status of each claim.
3. **Integration readiness:** whether schema, dependencies, provenance and spoiler handling are sufficient for application use.
4. **Application implementation:** whether the app actually consumes and correctly renders the record.

Report counts with explicit denominators. Do not calculate a percentage where the full expected catalogue or date range has not yet been established.

### Calendar coverage

First establish the exact playable date universe for North American Switch Golden, including opening dates, school calendar, holidays, story-locked days, ending/epilogue period and any date-specific postgame activities. Keep source-derived date facts distinct from an inferred date range.

Then build a date × category matrix across the complete date universe. Preserve the existing 13 categories and their definitions unless an audit identifies a justified correction. Add earlier dates and later dates as research records rather than pretending the existing 192-date matrix covers the whole game.

Each matrix row must distinguish positive evidence, source-scoped no-entry findings, conditional opportunities, save-dependent availability, conflicts, indexed-only evidence and unresearched categories. Do not infer universal absence from a guide's empty day.

### Domain coverage

For every catalogue, first establish an expected denominator (for example, total Persona count, quest count, book count, skill count or enemy count) using the strongest available game-specific reference. Track records discovered, records with minimum fields, records source-reviewed, cross-checked records, conflicts and unresearched records separately.

For the 226 individual-form target (205 standalone +21 party), keep standalone index coverage separate from party-form coverage, full profile coverage, fusion coverage, skill coverage, acquisition coverage and platform verification. Do not report a complete 205-profile compendium merely because 205 names are searchable.

## 5. Research order and batch definition

1. Finish and preserve the current PR #87 work; verify its current exact head and resolve its outstanding CI failure before claiming it is ready.
2. Audit the repository and create a full-game domain/coverage inventory. Confirm every existing dataset's owner, record count, schema, source coverage and downstream consumers.
3. Establish the complete playable calendar date universe and category matrix, including previously excluded early dates and later/epilogue coverage.
4. Research and reconcile Social Link schedules, rank progression, dialogue, invitations, phone events, branches, deadlines and reversal/reconciliation mechanics.
5. Complete book, quest, school/exam, job, shop, item and optional-activity catalogues, cross-referencing calendar availability.
6. Complete Persona catalogue profiles, fusion, skills and skill-card research, preserving the current 90-profile foundation.
7. Complete dungeon, enemy, combat, drop, equipment and crafting reference domains.
8. Complete endings, New Game Plus, achievements, costumes and remaining completion systems.
9. Cross-reference all domains, resolve what can be resolved, preserve the rest as conflicts, and publish a measurable readiness audit.
10. Plan small application integration batches only after the research datasets have passed integrity and provenance validation.

A batch should have a bounded domain or date range, explicit expected records, a source plan, and a completion criterion. Do not repeatedly research or re-enter the same fact in calendar notes, feature modules and documentation.

## 6. Source verification rules

- Target North American Nintendo Switch Persona 4 Golden.
- Use in-game evidence and platform-specific sources where available.
- Use other platform guides as supplementary evidence, with their platform stated.
- Preserve existing source keys and the `SOURCES.md` ledger.
- Record the exact claim supported by a source, not merely that a page was consulted.
- Cross-check important claims independently when possible.
- Retain source conflicts with both claims, platform context and the evidence needed to resolve them.
- Distinguish direct observation, source-derived fact, inference, editorial recommendation and unknown.
- Do not invent missing values to complete a schema.

## 7. Spoiler and save-state boundaries

Complete future research may exist in the repository. It must not be surfaced indiscriminately in the application or in chat.

- Preserve the maximum seven-in-game-day future-detail boundary in the Daily Plan.
- Preserve encounter identity confirmation and all existing per-surface spoiler filters.
- Generic Persona, skill, fusion, enemy and equipment reference information may remain visible where already permitted by the current research specification.
- Gate story events, future character revelations, acquisition routes and progression-sensitive details using the existing controls.
- Do not expose hidden content through counts, search snippets, summaries, cross-links, default views or source-note previews.
- Do not change the localStorage key, save schema, personal defaults, roster, inventory, saved plans or journal as part of research.
- Keep the player's save and progress outside committed static research datasets.

## 8. Efficient validation strategy

During research batches, validate only what the change affects:

- Schema and required fields.
- Stable ID uniqueness and reference resolution.
- Date coverage, date ordering and category denominator.
- Duplicate records and canonical-name collisions.
- Prerequisite/dependency references and graph integrity.
- Source IDs, source status, platform scope and confidence.
- Cross-domain relationships.
- Spoiler classification and visibility metadata where relevant.

During application integration, run relevant unit/targeted tests after each coherent code batch. Documentation-only and isolated data-only edits do not automatically require rerunning the entire mocked-DOM smoke suite.

At the end of a research/integration phase, run one comprehensive data-integrity validation and the full required smoke suite on the exact final branch head. Do not weaken tests or skip required verification. Fewer redundant test runs must not mean less confidence.

Record the test command, branch, exact commit SHA, run ID, result and what it covers. Distinguish mocked-DOM tests, static data validation, real-browser QA and GitHub Pages deployment verification.

## 9. Integration contract

The research datasets must be usable independently of the daily planner. The planner should query canonical records through stable IDs and date/condition relationships. It should not own a second copy of a Social Link's rank gate, a quest's reward, a book's acquisition condition, or a Persona's skill list.

Before integration, produce a mapping from each canonical domain to its application consumer, identify duplicated embedded data and obsolete representations, and list missing UI behavior. Prefer incremental adapters and migrations that preserve existing functionality. No large rewrite is authorized merely because research coverage expands.

## 10. Current limitations and first audit deliverables

This is an architecture and scope checkpoint, not a claim that the game has now been fully researched.

The next audit must produce:

- A complete file-by-file data inventory with record counts and top-level schema.
- A domain-by-domain expected denominator and research/verification status.
- A complete playable calendar date-universe definition.
- A cross-reference map between calendar, Social Links, quests, books, jobs, items, Persona and dungeon records.
- A list of existing duplicate facts and the canonical owner for each.
- A gap list distinguishing absent research from absent application functionality.
- A staged integration plan.
- A spoiler-safety audit plan for all existing surfaces.

No 100% coverage claim is justified by the current May–November datebook or the 1–40 Persona profile slice. The present database is a strong starting foundation, not the finished full-game database.

## 11. Checkpoint and change history

- 2026-12-02: Adopted the user's full-game research directive. Supersedes the May 23 calendar starting restriction and the separate December–January authorization gate.
- 2026-12-02: Audited the current PR #87 candidate tree and identified the existing canonical data files listed above. Preserved the 2,496-row wider-calendar audit and existing Persona/Social Link work as partial foundations.
- 2026-12-02: Created a successor research branch from the current PR #87 candidate. PR #87 remains open, draft and unmerged; this branch does not merge it or change `main`.


## 12. Repository coverage audit results — 2026-12-02

The first verified application-loaded data inventory and canonical ownership map are now recorded in [REPOSITORY_COVERAGE_AUDIT.md](REPOSITORY_COVERAGE_AUDIT.md).

Key findings:

- Fourteen data modules are loaded by the main application. The audit records their structural counts, current roles, limitations and known overlaps.
- The existing detailed daybook covers 192 dates from May 23 through November 30, 2011. The 13-category matrix contains 2,496 rows with 240 not researched, 561 indexed/unverified, 1,153 verified no entry, 80 source conflicts, 228 source-cross-checked, 223 conditional and 11 save-dependent classifications.
- The existing application defines a provisional April 11, 2011–March 20, 2012 date envelope, but this is not yet a verified expected playable date universe. Do not use it as a full-game denominator.
- Existing reusable foundations include 69 quest rows, 118 school-answer rows, 5 exam rows, 310 weather records, 90 full Persona profiles, 205 Persona ingredient entries, 183 skill definitions and 23 Social Link directory rows.
- Books, jobs and item references still partly live inside `index.html`; the 32-book, 6-job and 10-item structures must be audited before any migration.
- The canonical ownership map, duplication risks, platform caveats and domain gaps are documented in the audit report.
- The repository inventory is complete for the 14 application-loaded data modules and known consumers. A recursive Git tree listing was not available in the audit environment, so confirmation of unused/orphaned files remains outstanding.
- Smoke #1478 and #1480 were inspected as historical runs on older code heads. The exact run #1479 and exact-head CI state remain unresolved; see the audit report. No historical result is being treated as a pass for the current branch.
- No application, save schema, localStorage, merge or deployment changes were made.

The exact #1479 run and exhaustive repository tree are now resolved. The next phase is to model date-level applicability across the 345-label calendar universe and establish a defensible 13-category matrix denominator before adding new calendar rows or starting another large catalogue.


## 13. Complete calendar date-universe foundation — 2026-12-02

The first full-game calendar denominator research is recorded in [`data/calendar-date-universe.js`](data/calendar-date-universe.js). It defines the North American Nintendo Switch target and the **345 calendar-label envelope from April 11, 2011 through March 20, 2012**.

This is a calendar-label universe, not a claim that every date is played as an independent free-time day on every route. The definition distinguishes the February 15 story transition, the February 16–March 18 fixed time skip (32 dates), March 19 packing/departure story date, and March 20 final playable day. March 21 is retained as a source outlier, not counted as playable.

The data also records four important time-jump transitions: the route-dependent early Magatsu Inaba clear that can fast-forward to December 24; the December 26 to December 31 jump; the January 3 to January 9 jump; and the February 15 to March 19 jump. These must not be flattened into verified no-entry claims.

The existing `app/coverage.js` helper returns 311 dates after excluding February 15–March 19. That is a regular-guidance projection, not the full date universe: it omits the two story-only dates together with the 32-day fixed skip. The 13-category matrix denominator is intentionally **not finalized** until date-level applicability and route-dependent jumps are represented. Existing 192 detailed datebook dates and 2,496 classifications remain untouched.

Platform evidence: the Japanese-guidebook-derived Golden calendar supplies the broad date schedule but warns of possible date discrepancies; SAMURAI GAMERS and English Golden walkthroughs provide supplementary date-specific evidence. RPG Site and SlashGear support broad Switch-port gameplay parity, not direct Switch verification of every date-specific activity. See the new calendar-universe section in `SOURCES.md` for source limitations.

The exhaustive Git tree audit is now complete: 37 original tracked files were verified with an untruncated recursive tree; the new research-only date-universe file brings the branch to 38 files. It is not loaded by the application.


## Date applicability and full-game matrix denominator — 2026-12-02

A second-pass applicability audit corrects the initial date-universe model. The January transition is not one continuous January 4–8 skip: the detailed Golden walkthrough records January 4 and January 6 as reached, story-occupied dates, with January 5 skipped between them and January 7–8 skipped after January 6. January 9 is a reached story/return date; ordinary activities resume January 10. The earlier five-day skip interval is superseded.

### Corrected counts

- Calendar-label envelope: **345** (April 11, 2011–March 20, 2012 inclusive).
- Fixed skipped labels: **39** (December 27–30: 4; January 5: 1; January 7–8: 2; February 16–March 18: 32).
- Route-inclusive date labels reachable on at least one supported route: **306** (345 − 39). This includes story-occupied, restricted and route-conditional dates; it is not 306 ordinary free-time days and not a claim that every route visits all 306.
- Existing date/category matrix: **192 × 13 = 2,496** classifications, preserved unchanged.
- Full route-inclusive cross-product audit grid: **306 × 13 = 3,978 potential date/category cells**. The remaining expansion is **114 dates / 1,482 potential cells**. This is a research grid, not a count of 3,978 activity opportunities.

### Applicability is separate from evidence status

Keep the existing seven evidence classifications intact. Each date/category cell needs a separate applicability assessment: ordinary opportunity, restricted/story-occupied, route-conditional, save-dependent, or not applicable. A category that cannot occur because the date has no corresponding free-time slot must not be called a verified no-entry result. A blank record is still unknown. Do not add rows for fixed skipped dates to the 306-date grid; retain those dates in the 345-label universe and transition ledger.

### December and January findings

- December 3–7 is story-occupied; ordinary activities resume December 8.
- December 9–23 is route-conditional: clearing Magatsu Inaba early skips the remaining dates. Sources disagree on the exact return label (December 23 versus December 24); preserve both candidates. December 22 is a commonly cited conservative cutoff for preserving the Christmas Eve event, distinct from the absolute December 24 dungeon deadline.
- December 25 is a fixed story day. December 26 is restricted after school and advances to December 31. December 27–30 are fixed skipped labels.
- January 1–2 are special restricted New Year dates, not ordinary day/night schedules. January 3–4 are story-occupied; January 5 is skipped; January 6 is story-occupied; January 7–8 are skipped; January 9 is a reached return/story date. Normal activity schedules resume January 10.

### Existing application projection correction

`coverageDates()` currently returns 311 labels because it excludes February 15–March 19. It includes seven fixed skipped labels (December 27–30 and January 5, January 7–8) and omits the two story-only labels February 15 and March 19. The 311 projection is therefore neither the full route-inclusive grid nor the ordinary free-time denominator. Do not reuse it as either.

### Platform and source limits

The GameFAQs RagingTasmanian guide appears under a Switch listing, but its guide body explicitly identifies itself as a Vita walkthrough. TenSquare3 December/January pages are XBSX-labelled. Both are useful Golden chronology cross-checks, not direct North American Switch capture. The Japanese-guidebook-derived calendar explicitly warns that dates and availability can be discrepant. The December early-clear destination conflict remains open pending direct target-build observation.

The applicability rules and transition records live in research-only `data/calendar-date-universe.js`; the file is not loaded by the app. No app, save, localStorage, default, deployment or existing 2,496-row matrix change was made.


## Early calendar research batch — 2026-12-02

The first early-calendar research batch is now recorded in research-only `data/early-calendar-research.js`: April 11–30 (20 dates) and May 1–22 (22 dates). It is not loaded by the application. The existing May 23–31, June and July datebooks were not rewritten. The new file links to canonical quest, answer, book, job and other domain owners instead of duplicating their catalogues. Candidate Social Link names remain source candidates, not guaranteed appearances.

At this intermediate checkpoint, the audit included all 42 early dates and 13 categories per date; the late-game 72-date block had not yet been researched and was represented by 936 not-researched placeholders. That intermediate state is superseded by the completed late-game evidence batch below. The full grid contains **306 route-inclusive dates / 3,978 potential cells**. The early 546-cell batch classifies 462 not researched, 47 indexed/unverified, 25 source-cross-checked, 6 conditional and 6 source-conflict cells; no early empty cell is marked verified no-entry.

Early-calendar research anchors include the April 29 rescue deadline; April 18–28 regular free-time onset; April 23 job-board unlock; April 24 Strength special invitation; April 25 club/quest/cooking events; May 3–8 holiday and Social Link introductions; May 9–12 midterms/results; May 13–17 story-occupied investigation dates; May 18 information/quest activity; May 19 exam rewards and next-dungeon unlock; May 20 bookstore stock; May 21 conditional post-clear evening; and May 22 gardening introduction. Preserve the May 4 Phone2 versus Special Invite distinction, May 8 Chariot phone timing, May 18/20 Quest 16 date discrepancy, and the platform/source limitations.


## Full 306-date denominator and late-game evidence audit — 2026-12-02

The full route-inclusive grid contains **306 date labels × 13 categories = 3,978 potential cells**. The original May 23–November 30 block remains unchanged at 192 dates / 2,496 classifications. April 11–May 22 contributes 42 dates / 546 cells. The late-game batch now covers all 72 reachable labels / 936 cells: December 1–26 and 31; January 1–4, 6 and 9–31; February 1–15; and March 19–20. All 936 late-game cells now have explicit evidence classifications; none remain `not_researched`. This does not mean all opportunities are guaranteed or directly Switch-captured.

Historical pre-reconciliation checkpoint (superseded 2026-12-02): **2,030 not researched; 97 indexed/unverified; 1,285 verified no-entry; 146 conditional; 94 source conflicts; 12 save-dependent; 314 source-cross-checked**. The late-game 936-cell batch contributes 676 verified no-entry, 135 source-cross-checked, 81 conditional, 38 indexed/unverified, 3 source conflicts and 3 save-dependent. The early 546-cell batch remains 462 not researched, 47 indexed/unverified, 25 cross-checked, 6 conditional and 6 conflicts. The preserved May 23–November 30 baseline is now 1,568 not researched, 12 indexed/unverified, 609 verified no-entry, 59 conditional, 85 source conflicts, 9 save-dependent and 154 cross-checked.

### Provenance refinement

Late-game category source arrays now use month-specific walkthrough references instead of attaching December, January, February and March guides indiscriminately to the same date. The December job-shift examples were reconciled to the date-indexed walkthrough: December 3 is story-occupied and has no external shift; December 8 and 21 retain the explicitly shown Tutor and Hospital Janitor examples. Candidate status remains distinct from route/save eligibility.

### What the late-game batch now covers

- **All 72 dates:** date-scoped walkthrough/calendar references, with cross-platform and source-confidence caveats retained.
- **Fusion forecasts:** 26 dated forecast entries and 46 source-scoped no-forecast dates, cross-checked against the Golden Calendar and TenSquare3 forecast index.
- **Classroom and cooking:** 20 dated class/exam/cooking entries and 52 source-scoped dates with no indexed answer/cooking prompt. February 10 is retained as the final exam day, with no selectable answer row.
- **Books:** no new book acquisitions are indexed after the complete book list's final dated acquisition on November 1. This does not prevent reading already-owned books.
- **Social Link candidates:** date-specific day/night Arcana candidates are stored separately from regular rank-up progression. The guidebook-derived availability table identifies night candidates, study markers, rides and Junes events; these remain candidate references, not guaranteed appearances.
- **Evening hangouts and study:** 42 dates have night candidates; 6 dates have explicit Study markers. Other dates are source-scoped no-entry for those specific calendar-table activities.
- **Outings:** dated Ride/Junes candidates and special Christmas, New Year, homework, ski-trip, Valentine's and final-day events are indexed separately.
- **Jobs:** external Day Care Assistant, Tutor and Hospital Janitor candidates are derived from the published weekday schedule, weather and late-calendar slot flags. At-home desk jobs are deliberately not counted as external job shifts.
- **Invitations:** ordinary Day Off Invite and phone-call invitation indexes have no late-game entries; seasonal text/date triggers are kept separately, including the February 13/14 discrepancy.
- **Shop stock:** dated Tanaka offers and scheduled stock-change no-entries are indexed. January 8's resource-table date conflicts with the reachable calendar; the main walkthrough places the accessible broadcast on January 10.
- **Missables:** known deadlines, one-time unlocks and save-dependent reminders are indexed; other dates are source-scoped no-entry, not proof that no save-specific objective exists.

### Applicability and source boundaries

Evidence status remains separate from category applicability. Story-occupied dates, restricted movement, route-dependent December dates, conditional homework, fixed skipped labels and special one-day dungeon access are not treated as ordinary free-time opportunities. December 9–23 remains route-conditional; December 22 is the conservative Christmas-event cutoff and December 24 the absolute dungeon deadline. The December 23/24 Marie deadline disagreement remains unresolved. January 4 and 6 remain reached story dates; January 9 remains the return/story date; ordinary schedules resume January 10. February 16–March 18 remain fixed skipped labels; March 19 is packing/departure and March 20 is the final playable date.

The Megami Tensei Wiki calendar is Japanese guidebook-derived and explicitly marked as needing research; some weekday labels in its Points and Stats table conflict with the dated schedule, so dates and answer text are retained while questionable weekday labels are not used. TenSquare3's GameFAQs guide pages are XBSX-labelled shared Golden references, not direct North American Switch captures. Quest Compendium's Part-Time Jobs reference is not fully checked. Neoseeker content was available only through indexed excerpts. January 8/10 Tanaka timing and February 13/14 Valentine's invitation timing remain source conflicts.

`data/late-calendar-research.js` is research-only and is not loaded by the application. It reuses `data/calendar-date-universe.js`, `data/late-calendar.js`, the existing school-answer, job and social-progression owners, and the source indexes rather than introducing duplicate application catalogues. No application integration, save-state changes, merge or deployment is authorized by this checkpoint.


## Historical late-game provenance and count reconciliation (before August–November category batches) — 2026-12-02

Historical intermediate evaluation before full-application answer-row reconciliation (superseded 2026-12-02): the matrix calculation reported **3,978 cells**: 2,172 not researched; 107 indexed/unverified; 1,208 verified no-entry; 143 conditional; 92 source conflicts; 12 save-dependent; 244 source-cross-checked. The early 546-cell block is 462 / 47 / 0 / 6 / 6 / 0 / 25 in the status order above; the late 936-cell block is 0 / 38 / 676 / 81 / 3 / 3 / 135. The preserved 2,496-cell May 23–November 30 baseline is 1,710 / 22 / 532 / 56 / 83 / 9 / 84.

Reconciled late research source IDs against `SOURCES.md`: replaced stale GameFAQs aliases with the canonical TenSquare3 source IDs, consolidated book and school-answer references under their existing registry entries, registered the supplementary Vita GameFAQs Activities source, removed a duplicate `goldenCalendar` registry row, and added a smoke assertion that all late-game source IDs resolve to unique registry entries. The late batch remains source-scoped cross-platform research, not direct North American Switch capture. At this late-game checkpoint, the 2,172 `not_researched` cells were in the early and original May–November blocks; they were not late-game placeholders.


## August 2011 fusion forecast evidence batch — 2026-12-02

Completed the 31 August date/category cells for `fusionForecast` in the canonical `data/calendar-coverage-audit.js` owner. No duplicate forecast dataset was created. The existing August–September datebook and canonical source registry were reused.

- 31/31 August fusion-forecast cells now have explicit evidence classifications: 16 source-cross-checked, 2 source conflicts, 13 source-scoped no-entry.
- August 2 remains disputed: SAMURAI GAMERS includes a stat increase alongside skill change; the Golden Calendar and TenSquare3 list skill change only.
- August 6 remains disputed: SAMURAI GAMERS says Null Exhaust; the Golden Calendar and TenSquare3 say Null Enervate. The additional Social Link bonus EXP is common to the claims.
- August 29 is listed by SAMURAI GAMERS and the Golden Calendar but omitted by TenSquare3; the omission is not treated as proof of absence.
- The fusion-forecast category's remaining not-researched count decreases from 168 to 137. Full-grid not-researched decreases from 2,172 to 2,141; no other category or date block was changed. Updated full-grid totals: 2,141 not researched, 107 indexed/unverified, 1,221 verified no-entry, 143 conditional, 94 source conflicts, 12 save-dependent and 260 source-cross-checked.

Evidence is guide-based and cross-platform. No direct North American Switch observation is claimed. Source IDs and platform caveats are recorded in `SOURCES.md`. The batch does not establish integration readiness or authorize application changes.


## September 2011 fusion forecast evidence batch — 2026-12-02

Completed the 30 September date/category cells for `fusionForecast` in the canonical `data/calendar-coverage-audit.js` owner. The existing month datebook, Golden Calendar and TenSquare3 forecast index were reused; no duplicate forecast catalogue was created.

- 18 September dates are source-cross-checked; 12 dates are source-scoped no-entry; zero remain not researched and no new conflict was found.
- Both consulted forecast tables agree on all 18 listed dates and effects. September 21's Golden Calendar text truncates “Stats increase”; TenSquare3 supplies the full effect.
- Combined August–September completion: 61/61 cells, 34 source-cross-checked, 2 source conflicts (both August), 25 source-scoped no-entry.
- Fusion forecast remaining unknowns decrease to 107. Full-grid not-researched decreases to 2,111; updated totals: 2,111 not researched, 107 indexed/unverified, 1,233 verified no-entry, 143 conditional, 94 source conflicts, 12 save-dependent and 278 source-cross-checked.

The evidence remains guide-based and cross-platform. No direct North American Switch observation or application integration is claimed.


## September 2011 classroom and cooking evidence batch — 2026-12-02

Completed all 30 September `classroomCooking` date/category cells in the canonical `data/calendar-coverage-audit.js` owner, reusing the existing `data/daily-life.js` school-answer and lunch records. No duplicate answer catalogue was created.

- 7 dates are source-cross-checked (five classroom answers and two lunch events).
- 3 lunch dates are conditional because Vichyssoise (September 21), Marinated Spinach (September 26) and Tonkatsu (September 29) require the Secret Laboratory / Naoto-rescue progression condition.
- 20 dates are source-scoped no-entry for selectable classroom/exam answers and boxed-lunch preparation.
- The ten positive dates reuse canonical answers/cooking records; the audit does not copy them into a new dataset.

The batch upgrades ten existing indexed/unverified cells to cross-checked/conditional and classifies twenty previously unresearched cells as source-scoped no-entry. Classroom/cooking not-researched decreases from 164 to 144. Full-grid totals: 2,091 not researched, 97 indexed/unverified, 1,253 verified no-entry, 146 conditional, 94 source conflicts, 12 save-dependent and 285 source-cross-checked. This is guide-based evidence, not direct Switch capture or app integration.


### Evidence regression coverage — 2026-12-02

Updated `tests/smoke.cjs` to reflect the current audited aggregate totals and added four regression checks for the August fusion forecasts, the two retained August conflicts, September fusion forecasts, and September classroom/cooking applicability. The smoke test now contains 778 `check()` assertions (up from 772). The full smoke suite was not run in this research batch; targeted syntax and audit-record validation were performed instead. The existing GitHub Actions workflow targets `main` and `feat/**`, not this `research/**` branch.


## October–November 2011 fusion forecast evidence batch — 2026-12-02

Completed 61 additional `fusionForecast` cells in the canonical `data/calendar-coverage-audit.js` owner, reusing the existing October–November daybooks and registered Golden Calendar / TenSquare3 references.

- October: 31/31 classified, 14 source-cross-checked and 17 source-scoped no-entry.
- November: 30/30 classified, 15 source-cross-checked and 15 source-scoped no-entry.
- The two sources agree on all 29 positive date/effect entries and omit the same 32 dates. No new source conflict was found.
- Preserve shared weekday-label errors for October 16/23 and November 13/20 (each printed as Monday although each date is Sunday); the date/effect claims match and remain usable with this metadata caveat.
- Combined August–November fusion-forecast completion: 122/122 cells; 63 source-cross-checked, 2 unresolved August source conflicts and 57 source-scoped no-entry. Fusion-forecast not-researched count is now 46.

Full-grid totals: 2,030 not researched, 97 indexed/unverified, 1,285 verified no-entry, 146 conditional, 94 source conflicts, 12 save-dependent and 314 source-cross-checked. This batch changes no other category or datebook and remains guide-based, not direct Switch capture or app integration.


## Current remaining category gaps and next research order — 2026-12-02

The August–November fusion-forecast category and September classroom/cooking date batch have now been explicitly audited. Use these updated remaining `not_researched` counts for the next batch; the other listed category counts are unchanged from the prior coverage audit.

| Priority category | Remaining not researched |
|---|---:|
| Walkthrough references | 192 |
| Study activities | 188 |
| Fusion forecasts | 46 |
| Classroom/cooking | 144 |
| Evening hangouts | 164 |
| Optional outings | 164 |

Continue with coherent month/category batches, focusing on August–November where the largest monthly gaps remain. Do not repeat August–November fusion forecasts or September classroom/cooking. Preserve the two August forecast conflicts, September lunch prerequisites, existing datebooks and source/platform caveats. Full-grid not-researched count is 2,030/3,978.


## August–November walkthrough-reference and study-activity checkpoint — 2026-12-02

The existing August–November month datebooks were audited against date-specific Neoseeker walkthrough sections, TenSquare3's XBSX-labelled monthly chronology, and the guidebook-derived Golden Calendar. All 122 walkthrough-reference cells are now indexed_unverified: the date sections are indexed, but the existing daytime/nighttime candidate lists still need a complete independent date-by-date reconciliation. Do not promote candidate lists to guaranteed appearances or collapse daytime and nighttime.

All 122 study-activity cells are classified: 12 conditional special study/school activities (August 15–19 summer school, conditional on exam results, and August 23–29 homework sequence, conditional on accepting the August 23 invitation), two source-cross-checked Social Link Study dates (October 12–13), and 108 source-scoped no-special-study entries. The latter do not establish that ordinary solo studying is unavailable. The 3,978-cell full-grid totals are now 1,786 not researched; 219 indexed/unverified; 1,393 verified no-entry; 158 conditional; 94 source conflicts; 12 save-dependent; and 316 source-cross-checked.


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

## 2026-12-02 — Reconciled status logic and optional-activity expansion

This is the current research snapshot for this branch. Earlier aggregate snapshots in this document are historical and are superseded by the reconciled figures below.

### Full-grid status (3,978 cells)

| Evidence state | Cells |
|---|---:|
| Not researched | 1,417 |
| Indexed / unverified | 435 |
| Verified no-entry (source-scoped) | 1,504 |
| Conditional entry | 166 |
| Source conflict | 100 |
| Save-dependent | 12 |
| Source-cross-checked | 344 |
| **Total** | **3,978** |

The walkthrough fallback was corrected: a datebook's general `sources` or `verification.sources` list is provenance for the date record, not proof that a date-specific walkthrough section or candidate list has been indexed. Walkthrough coverage now requires an explicit date-specific `availabilitySource` or a dedicated date-level audit. The early 546-cell matrix is now 462 not researched, 8 indexed/unverified, 41 verified no-entry, 6 conditional, 4 conflicts and 25 source-cross-checked. The former 42 generic-source walkthrough entries are no longer counted as indexed walkthrough references.

Classroom/cooking remains a separate evidence category: 95 not researched, 27 indexed/unverified, 119 verified no-entry, 3 conditional and 62 source-cross-checked. The canonical daily-life answer data remains the payload source; no answer records are duplicated.

### Walkthrough candidate reconciliation

The walkthrough category currently contains 51 not-researched, 164 indexed/unverified, 3 source-conflict and 88 source-cross-checked cells. The August–November 122-date reference index remains indexed/unverified except for separately recorded targeted checks. Thirty-four partial date samples now compare Neoseeker daytime and nighttime candidate pools against TenSquare3 selected-route actions. These are partial route comparisons only: they do not certify every candidate on those dates or promote the full date to source-cross-checked. The existing 16 Adachi date/slot checks remain separate and unchanged. The broader 70-date candidate-reconciliation workstream is still open.

### Evening hangouts

The original 21-date TenSquare3 Social Activities Breakdown schedule remains intact as a one-route example. The per-Social-Link Optional Events tables now provide 267 date/character/sequence candidate records across 12 Social Links and club-route variants, covering 75 unique dates. The merged 122-date August–November audit has 76 candidate dates (75 per-link dates plus one schedule-only date) and 46 source-scoped no-entry dates.

Sequence stages, previous-event requirements, rank gates and Music/Drama or Football/Basketball route differences remain separate. These are optional evening events, not guaranteed appearances and not ordinary nighttime Social Link rank-up candidates.

### Optional outings and invitations

- The separate Day Off Invites index remains 7 dates.
- Six incoming phone-invitation trigger dates are indexed; the combined phone-call evidence spans 12 dates, with 9 invitation-trigger dates and 6 accepted-invite follow-up conditions.
- Four movie-invitation trigger dates and 7 route-specific movie outing date candidates are indexed separately. Trigger date, possible outing date and accepted state are not collapsed.
- Neoseeker now contributes 46 daytime party-member scooter ride date/character candidates across August–November. Five match TenSquare3's five-date one-route ride schedule. Candidate availability does not prove the player took the ride.
- Scooter progression retains the June 8/9 license timing discrepancy, three short rides for Okina, Courage rank 3 and three long rides for Shichiri, plus five party-member rides for the skill sequence (Rise receives an All-Out Attack bonus instead of new skills).
- November 22–24 Nanako-visit and follow-up outing choices remain conditional. The Yosuke/Daisuke outing requires accepting the November 22 invitation; Chie/Naoto and Kanji/Rise visit choices remain alternatives, not simultaneous guaranteed events.

### Integration readiness

This is still a research foundation, not a broad application integration. Preserve candidate-only labels and invitation acceptance state. Continue the 70-date walkthrough reconciliation and remaining source audits before building Daily Plans from these records.


## Early-calendar evening hangout candidate extension — 2026-12-02

Added `data/early-calendar-evening-hangouts.js` as a research-only extension for TenSquare3 per-Social-Link optional evening hangout candidates in the early calendar. The new index contains 18 unique dates (April 19–29 and May 1–31) across eight character/route records: Yosuke (Magician), Yukiko (Priestess), Chie (Chariot), Daisuke (Strength/Football), Kou (Strength/Basketball), Ai (Moon), Ayane (Sun/Music) and Yumi (Sun/Drama). Sequence B records retain the previous-event requirement; Kou's rank gate and Yumi's romance/relationship gate remain explicit.

This is a candidate index, not a complete early-calendar availability audit. Dates absent from the extracted positive candidate list are not classified as verified no-entry. Each positive record is `indexed_unverified`, evening-slot constrained, and explicitly non-exhaustive. The data is not loaded by the application and does not alter the 3,978-cell aggregate. Ordinary nighttime Social Link rank-up candidates remain separate. Evidence is TenSquare3's XBSX-labelled shared Golden reference; it is not direct North American Switch capture.


## December–February evening-hangout candidate extraction — 2026-12-02

Added `data/late-calendar-evening-hangouts.js` as a research-only positive-candidate extraction from TenSquare3's per-Social-Link Optional Events index. It covers December 2011, January 2012 and February 2012 candidates across 12 Social Link/route records (Magician, Priestess, Chariot, Emperor, Lovers, Fortune, Strength/Football, Strength/Basketball, Hanged Man, Moon, Sun/Music and Sun/Drama). It retains sequence and previous-event requirements, rank and relationship gates, and the two Strength/Sun route distinctions. Ordinary nighttime rank-up candidates, phone calls, accepted outings and day-off invitations remain separate.

The dataset is deliberately candidate-only: every positive row is `indexed_unverified`, conditional and non-exhaustive. It does not create negative findings for unlisted dates or change the 3,978-cell aggregate. The Strength tables contain a raw `03/01` entry embedded in the February list; the index preserves it as an unresolved source anomaly and does not normalize it to a playable date. TenSquare3 is XBSX-labelled shared Golden evidence, not direct North American Switch capture. Full negative/positive reconciliation and independent candidate comparisons remain outstanding.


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


## Same-guide cross-section audit — 2026-12-03

Added `data/social-activities-breakdown-audit.js` to reconcile the per-link optional-event candidate table with TenSquare3's consolidated Social Activities Breakdown. The latter lists eight early hangout date/character pairs that overlap the per-link index (April 24 Chie; April 25 Daisuke; May 4 Chie; May 23 Daisuke; May 25 Chie; May 27 Ayane; May 29 Yukiko; May 31 Ai). These are cross-section matches within one guide, not independent source confirmation, not a guarantee for every route, and not proof that other characters are unavailable on those dates.

The same consolidated table lists January 14 and 21 Yukiko bike rides, January 30 Naoto movie outing (`Obatar`), and January 31 Rise bike ride. The table gives selected-route event dates but does not independently document invitation trigger/receipt/acceptance. These four records remain candidate-only. The new dataset does not alter the 3,978-cell date/category aggregate because it is a research index rather than a complete date audit.


## Early hangout date comparison and January outing evidence — 2026-12-03

Added research-only `data/early-hangout-and-january-outing-date-audit.js`. It audits all **18 unique April/May dates** in the early per-link evening-hangout candidate extraction, covering **39 character/route/sequence candidate rows**. Each date now records its per-link candidate(s), the separate Golden Calendar evening-availability matrix comparison, the selected monthly walkthrough context, and same-guide consolidated-breakdown matches where present.

The separate Japanese-guidebook-derived Golden Calendar matrix supports the evening time slot on six dates (April 19, April 24, May 3, May 24, May 25 and May 31), marks May 29 as conditional, provides mixed evidence on May 20 and May 27, and conflicts with or omits the candidate character's night availability on nine dates (April 20, April 22, April 25, April 29, May 1, May 2, May 4, May 23 and May 30). These are **time-slot comparisons**, not proof that the exact optional scene, sequence, invitation or acceptance occurred. The Calendar page itself warns that its Japanese guidebook-derived date/availability data may be inaccurate or conditional. A blank matrix cell is retained as a source discrepancy, not treated as universal proof of no availability.

The Neoseeker April/May daily walkthrough excerpts provide a second, more granular daytime/nighttime candidate comparison. Across the 18 dates, the per-link candidate characters appear in the selected walkthrough's evening/night candidate pool on 14 dates. April 22 is daytime-only for Yosuke; May 24's selected route lists only Dojima at night despite the per-link Yosuke/Ai optional-event candidates; April 29 is story-restricted and May 1's selected route enters the TV, consuming the evening. These are selected-route candidate comparisons, not universal availability or proof of invitation acceptance. Keep ordinary Night Meetings separate from the optional Evening Hangout event type.

### January optional outing cross-check

The three TenSquare3 January ride candidates are cross-checked against the GameFAQs RagingTasmanian guide page indexed under Nintendo Switch; however, the guide body identifies itself as a Vita walkthrough. It lists Yukiko on January 14 and 21 and Rise on January 31 as scooter-ride availability candidates. TenSquare3 calls these “Bike Rides”; the GameFAQs guide calls them scooter rides. Treat this as guide date/character evidence, not direct North American Switch capture, a received invitation or a completed outing.

The January 30 Naoto movie outing (Obatar) is explicitly performed in TenSquare3's detailed January daily walkthrough and also appears in its consolidated Social Activities Breakdown; its Movies & Dolls section identifies Obatar as the January film. An independent PS Vita speedrun walkthrough also lists Movie: Naoto on January 30, independently confirming the date/character (but not direct Switch capture or the movie title). The GameFAQs guide page (Switch-indexed, Vita-body) lists other daytime candidates on January 30 and omits the movie, but that omission is not a verified negative. The selected TenSquare3 route establishes that the movie action was performed; the inbound invitation trigger, receipt and acceptance action remain unestablished. The January 31 Rise ride is cross-listed by the Switch walkthrough, offered in the TenSquare3 daily route, and listed as Hot Spring: Rise in the independent PS Vita speedrun guide. The route evidence supports the outing date/character, but not a received invitation or its acceptance mechanics. January 14/21 Yukiko rides remain Switch-labelled availability candidates; actual acceptance/completion is not shown.

The new file is research-only and is not loaded by the application. It does not change the 3,978-cell aggregate.
## February final evening hangouts — 2026-12-03

Added research-only `data/february-final-evening-hangouts-audit.js`. TenSquare3's detailed February walkthrough splits the final evening choices across two dates: February 1 offers Naoto, Yukiko and Ai; February 2 offers Ayane, Rise and Chie. Its consolidated Social Activities Breakdown independently repeats the same two groups within the same guide (groups 44 and 45). This is same-guide daily-route/index corroboration, not independent source confirmation or direct Switch capture.

The walkthrough says the scenes differ according to relationship status and recommends saving/reloading to view alternate scenes. Its statement that responses do not matter is scoped to its maxed-Social-Link route; do not convert that into a universal rank prerequisite. The selected route does not establish which character the player chose, nor a separate invitation trigger/receipt/acceptance chain.

Keep these six final evening choices separate from the per-Social-Link Optional Events table. That table also lists ordinary sequence candidates on February 1/2 for other characters and some overlapping characters; those rows are not automatically the same event. The malformed Strength `03/01` date remains an unresolved source anomaly and has not been normalized. The 41-date late-game per-link audit remains incomplete.


## Follow-up: separate ordinary calendar availability from optional hangout sequences — 2026-12-02

A direct read of TenSquare3's XBSX-labelled per-link Optional Events page confirms Yosuke's April 22/29 entries, the May 20/24/27/31 Yosuke A/B sequence dates, Yukiko's May 20/27 A/B dates, and Ayane/Yumi's May 20/27 Sun-route evening entries. "See Previous Hangout" is applied only to the B sequence rows where the source prints it. Yumi's explicit relationship condition remains separate from a previous-event requirement.

The Golden Calendar's Day/Night columns describe ordinary Social Link schedule availability, not an exhaustive optional-event index. Therefore the Sun Day markers on May 20 and May 27 do not disprove the separate Ayane (Music) / Yumi (Drama) optional evening rows. The selected Neoseeker rosters list the chosen Sun-route character in the evening/night pool on both dates. Keep the route alternatives mutually exclusive and the optional scene distinct from an ordinary nighttime rank-up meeting.

Specific early conflicts remain scoped:
- April 22: per-link Yosuke optional evening candidate versus ordinary Magician Day marker and a selected route that meets Yosuke during the day, then reads at night.
- April 29: per-link Yosuke candidate versus the Yukiko's Castle deadline / Midnight Channel story-occupied evening in the calendar and selected route.
- May 1: Chie per-link candidate versus the selected route's TV exploration, which consumes that route's evening.
- May 24: per-link Yosuke/Ai optional candidates and Magician/Moon Night markers versus a selected route whose nighttime list contains only Dojima. This is not a universal unavailability result.

January outing records now explicitly distinguish the date's activity availability or source-route action from inbound trigger, message receipt, player acceptance and actual source-route performance. January 14/21 Yukiko scooter entries are availability-only. January 30 Naoto/Obatar and January 31 Rise Hot Springs are actions performed by the selected TenSquare3 route, with independent Vita date/character corroboration. None establishes an inbound invitation chain. The research remains guide-based, with no direct North American Switch capture for these selected route actions.

No early candidate rows or 3,978-cell statuses were added, removed or promoted by this clarification. The 18 audited dates and 39 per-link candidate rows remain intact; the separate 41-date late-game audit and February 1/2 final group audit remain separate.


## Walkthrough-reference coverage recalculation — 2026-12-02

Recalculated the dedicated `walkthroughReferences` category against the current 306-date universe: **51 not researched, 164 indexed/unverified, 3 source conflicts, and 88 source-cross-checked** (306 total). There are no verified-no-entry, conditional-entry or save-dependent rows in this category at this checkpoint. This is date-level category coverage only; it does not mean every other category on those dates has been researched or that a selected walkthrough is exhaustive.

Keep the 34 selected-route walkthrough comparisons and 16 targeted Adachi checks in their own partial/targeted evidence sets. They are not substitutes for the 306 date-specific walkthrough-reference cells and must not be added to the 88 cross-checked dates. Neoseeker pages with search-indexed excerpts remain indexed/unverified unless direct date-specific source evidence supports a stronger classification; partial month/page retrieval is not full-date verification.

The 3,978-cell baseline remains 1,417 / 435 / 1,504 / 166 / 100 / 12 / 344. No aggregate statuses were changed by this recalculation.

## January Yukiko outing independent gameplay observation — 2026-12-02

A separate PS4 gameplay recording independently shows the Yukiko Hot Springs outing completed on January 14 (00:37:33) and January 21 (01:53:49). The two records now carry a separate `independentGameplayEvidence` object with platform and timestamp. This does not convert the Switch-indexed/Vita-body walkthrough into Switch verification, and it does not establish an inbound invitation trigger, receipt or acceptance. Existing activity-date and selected-route completion fields remain distinct.


## Early optional evening hangout discrepancy follow-up (December 2, 2026)

The research-only supplement `data/early-hangout-discrepancy-followup.js` adds independent source evidence without replacing the original 18-date / 39-candidate audit.

Current conclusions:
- April 22 Yosuke: optional Sequence A remains a candidate; independent sources support daytime Yosuke availability and a free evening, but not the optional scene itself.
- April 29 Yosuke: unresolved conflict between the per-link candidate and independently documented story-restricted evening routes.
- May 1 Chie: independently shown in two gameplay recordings. TV exploration is a separate daytime choice that consumes the evening on the selected Neoseeker route.
- May 20/27 Sun: Ayane and Yumi evening scenes are independently listed in Japanese-guide-derived character references; Music and Drama remain mutually exclusive. Yumi's rank/romance condition conflicts between the references and remains unresolved.
- May 24 Yosuke/Ai: preserve Yosuke A and B separately; B explicitly requires the previous hangout. Ai A is separate. A selected Dojima/reading route is not an exhaustive roster.

Invitation trigger, message receipt and acceptance remain unestablished for these records. No 3,978-cell aggregate classification was changed. See SOURCES.md for precise provenance and platform/route limitations.


## December 2 follow-up: January outing evidence and early candidate gaps

The new research-only `data/january-outing-evidence-followup.js` supplements, rather than replaces, the January outing stage audit. January 30 Naoto / Obatar is cross-supported by the TenSquare3 daily route, consolidated activity list and independent Vita checklist, but a separate Steam completionist route places a different movie character/date. January 31 Rise / Hot Springs is supported separately by the TenSquare3 list/route option and Vita checklist. These are not direct Switch observations. Trigger, message receipt and acceptance remain unestablished.

April 22 Yosuke's new video evidence shows the daytime Rank 3 event and evening study, not the optional evening scene. April 29's early-dungeon-clear question remains unresolved. May 27 Yumi is a selected-route action rather than direct gameplay footage; the Yumi condition conflict remains. May 24 direct scene footage remains missing. The 3,978-cell date/category denominator and all status totals are unchanged.


## August invitation evidence follow-up (December 2, 2026)

`data/august-invitation-crosscheck.js` records a date-level cross-reference between the August month calendar and TenSquare3's Optional Events index. It distinguishes the August 5 Naoki and August 8 Ai phone invitations; August 10 Kou/Strength and Nanako claims; August 21 romance-dependent phone calls versus the Ai/Sun day-off invite and Divine Way book reward; and the August 23 initial Nanako homework invitation from the August 24–29 homework nights. These source claims do not establish every invitation stage or direct Switch availability. No full-grid status totals changed.

## September–October outing and invitation evidence follow-up (2026-12-02)

Added research-only `data/september-october-evidence-followup.js`. It preserves September 23 Kanji and September 24 Yukiko scooter availability candidates; September 25 Ai's call, Secret Laboratory prerequisite and Yukiko relationship alternative; and the October 1 Chie call → October 2 conditional daytime follow-up. October 2's TenSquare3 phone-call/point-award row is kept distinct from the October 1 call trigger, and the selected-route Kakuni cooking activity remains separate.

Platform metadata was audited rather than copied from GameFAQs URL slugs: the RagingTasmanian page is Switch-listed but its embedded guide says VITA; the Zoel page is PS4-listed but its guide body says VITA and describes PS2-derived content. TenSquare3 remains XBSX-labelled shared Golden evidence. These records do not establish direct North American Switch gameplay, nor do they prove an individual player's receipt, acceptance or completion except where the guide explicitly narrates its own selected route. No aggregate cell status was changed.

A further October conflict is now explicit in the follow-up dataset: Neoseeker says Kanji texts about watching a movie “today” on October 1, whereas TenSquare3's consolidated activity index dates Kanji / Dachiko Story to October 12. The movie catalogue confirms the film/month pairing, not the exact outing date. Keep the two source claims visible and unresolved.


## October 2011 evidence follow-up — December 2, 2026

Two research-only supplements now extend the October work: `data/october-full-calendar-evidence-followup.js` and `data/october-category-crosscheck.js`. They reconcile date-specific invitation stages, study rows, exam-result tiers, festival/holiday restrictions, quest-date conflicts, Tanaka broadcast offers, the October 9 book acquisition, job-shift schedule candidates, scooter candidate dates and existing fusion forecast rows. Hangout research is intentionally restricted to date/candidate/condition metadata; no scene, dialogue or narrative outcome descriptions are included.

October is not complete. Books, job shifts, shop stock, outing coverage and Social Link progression still require date-level closure and appropriate source-scoped no-entry evidence. Preserve the October 1/12 movie-date conflict; quest-date disagreements; October 12/13 study distinction; October 2 Bait/Bread Crumbs label conflict; and October 30 single-source Tanaka entry. These supplements do not change the 3,978-cell denominator or status totals.


## October quest and school evidence follow-up — December 2, 2026

The research-only file `data/october-quest-and-school-evidence-audit.js` adds individual Quest 46–53 date, prerequisite, reward and source comparisons, and cross-checks October classroom answers (October 4–13) and midterm answers (October 14–19). It preserves the Quest 46 September 28 / October 12 repeat mention, Quests 48–50 October 8 / October 12+, Quests 51–52 October 9 / October 13+, Quest 47's date/reward discrepancy, and Quest 52's Quest 28 / Quest 36 prerequisite conflict. Quest 53 remains October 31, with one source adding Quest 43 as a prerequisite. Farewell to Man is listed as a 1,200-yen bookstore acquisition on October 9 by a GameFAQs guide explicitly labelled Vita. This strengthens the evidence base but does not close October or change any full-grid classification. Hangout content is intentionally omitted.


## October Social Link, books and job evidence follow-up (2026-12-02)

The research-only supplement `data/october-social-link-books-jobs-evidence-audit.js` adds date-level evidence for Social Link progression/availability, selected-route book sessions and weekday/weather-derived job candidates. It records Adachi candidate-date agreement (Oct 6, 12, 21, 24, 26), selected/automatic rank markers, the Fortune activation discrepancy (Oct 21 in the Vita guide versus Oct 22 in the Golden calendar), selected-route book sessions, the Oct 9 Farewell to Man acquisition versus an ambiguous Oct 12 walkthrough entry, and conditional job candidate dates. Job candidates are not confirmed shifts: accepted-job state, stat requirements, weather, free-time slot and story restrictions remain necessary. The Vita sources are not direct Switch capture; the calendar warns of guidebook date discrepancies. October remains incomplete, and no 3,978-cell status or aggregate total changes.



## October date-level reconciliation follow-up — December 2, 2026

The research-only supplement `data/october-date-level-reconciliation-followup.js` extends the October audit across the Social Link availability matrix, books, jobs, daily walkthrough references and shop cross-checks. The Golden calendar's raw October availability labels are recorded as conditional metadata; they are not guaranteed interactions, and empty cells do not establish absence. Existing automatic/selected-route rank markers and Adachi date candidates are retained without adding hangout content.

Book research now preserves a three-way Farewell to Man sale-date conflict: October 9 in the explicitly Vita-labelled GameFAQs item list, October 10 in the Golden-specific item page, and October 12 in the XBSX-labelled TenSquare3 Books/October guide. The calendar's October 12 bookstore stock update does not independently establish first availability. Catching Bugs is listed as a three-chapter book, but the retrieved selected-route excerpt only records an October 7 completion marker; the earlier reading session(s) are not accounted for.

Job candidate dates have been filtered against the Golden calendar's weekday, weather and free-action slots, using the published job schedule and stat prerequisites. They remain candidates only because the player's accepted jobs and stat state are unknown. October 1 Quest 46 Part 2/Part 3 wording conflict is retained. Existing Tanaka records and fusion forecasts were not duplicated. October remains incomplete; no 3,978-cell status or aggregate total changed. Hangout research remains metadata-only.


## October daily walkthrough and quest/reward reconciliation (Dec 2)

Added `data/october-walkthrough-date-audit-followup.js`. It records the full-month Zoel PM7 daily chronology, the Hurricanehaon Vita selected-route chronology and its three unsectioned dates (Oct 15, 18, 19), plus the Golden calendar schedule/matrix sections. Omitted route headings are not negative evidence. Zoel's guide is PS4-listed but body-labelled Vita/PS2-derived; Hurricanehaon is explicitly Vita. Neither is direct North American Switch capture.

Quest 46–53 evidence is expanded. Q46 Part 2/Part 3 and date chain remain unresolved. RPG Site dates Q48–50 to Oct 8, while Zoel/Hurricanehaon selected-route entries and the Golden calendar group them on Oct 12. RPG Site dates Q51–52 to Oct 9, while selected-route/calendar evidence groups them on Oct 13. Q53 is dated Oct 31, requires Q52 and rewards 3 Super Sonic. Q47 Power Rocks and Q51 Fine Coal cannot be obtained concurrently from the same Power Castle drop while the competing quest is accepted.

The same follow-up records Fortune's Oct 21 prerequisite/flag versus Oct 22 calendar unlock and selected-route Rank 1; male Gekkou Uniform Oct 20 versus Oct 24; conditional exam-result rewards; Oct 12/30/31 costume records; Fox good-mood dates; and a route-specific Oct 1 Tutor-job acceptance. None of these resolves player-save-dependent states. October remains incomplete and no coverage classification or aggregate changed. Hangout research remains metadata-only.


## October Tanaka, bookstore and optional activity follow-up (Dec 2)

Added `data/october-shop-book-optional-metadata-followup.js`. Item-level Tanaka offers are now recorded for all five October broadcasts. Oct 2 second combo remains a source-label conflict: Bread Crumbs x10 in both TenSquare3 tables versus Bait x10 in the Megami Tensei Wiki table. Oct 30 has two exact combos but is still single-source; the current Golden Tanaka wiki table omits Oct 30. TenSquare3 Books lists Farewell to Man on Oct 12 in both Date Order and Sofa Order tables (2 chapters, ¥1,200), reinforcing but not resolving Oct 9 Vita and Oct 10 Golden item-page claims. Catching Bugs is independently confirmed as a three-chapter, ¥1,800 book available from June 11; the Oct 7 selected-route completion marker still lacks a full chapter/session trail.

Optional activity evidence now includes metadata-only phone-call rows for Oct 2 and Oct 16, sequence-dependent evening candidate dates Oct 2/7/16/21/23, and a study activity conflict: TenSquare3 daily route lists Oct 12 candidates Yukiko/Kanji while optional-events/Neoseeker evidence lists Oct 13 candidates Yosuke/Chie. Do not merge these into a single date or roster. No scene details are stored. Ordinary shop and Shiroku Pub stock remain open; no aggregate coverage classification changed.


## October Social Link availability and ordinary shops (Dec 3)

Added `data/october-social-shop-matrix-followup.js`. It transcribes the Golden calendar's date-specific availability matrix for all 31 October dates, preserving Day, Night, Varies, Ride, Phone1, Phone2, Junes, Study and Special markers. The matrix is guidebook-derived and conditional; empty cells are not proof of universal unavailability. Separate route evidence records Fool Rank 8 on Oct 6 and Star Ranks 6/7/8 on Oct 7/11/30. Fortune remains Oct 21 in the Vita guide versus Oct 22 in the Golden calendar, with Courage Heroic and Knowledge Sage prerequisites. Special Invite point markers are Oct 2 and Oct 16. Phone/ride branches on Oct 2, 16 and 23 remain separate states. Study evidence retains Oct 12 and Oct 13 as distinct date/roster candidates.

Shop crosscheck: the Vita Shiroku Store inventory table lists its latest dated consumable unlock on Aug 13 and no October restock. Rain discounts are 20%. Daidara inventory unlocks when required materials are sold; Pub weapon trades require gems, with some special acquisition routes. Neither source establishes a date-stamped, save-independent October inventory. No direct North American Switch capture or aggregate coverage change.


## October optional-event candidate index follow-up (Dec 2)

`data/october-optional-event-candidate-followup.js` now records positive October optional evening-event candidates from TenSquare3's per-Social-Link tables, with sequence dependencies, route alternatives and rank/relationship conditions. It deliberately excludes scene content and response text. It is not an exhaustive date roster, does not establish accepted or completed invitations, and does not replace the ordinary rank-up schedule audit or the Golden calendar matrix. Source platform remains XBSX-labelled shared Golden reference; no direct North American Switch capture. October's 13-category date reconciliation remains open. Coverage totals are unchanged.


## October Social Link schedule-rule cross-check (Dec 2)

`data/october-rank-up-schedule-rules-followup.js` records TenSquare3's general weekday, rain, investigation and exam-week rules, alongside special handling for links without fixed schedules and rank-dependent Jester timing. These rules are not date-specific confirmations. They must be intersected with October weather, investigations, exams, calendar markers, dungeon progress and save state. The exact Strength/Sun pre-exam boundary remains unspecified. October's date-level audit remains open; aggregate coverage is unchanged.


## October ordinary Social Link date-level overlay (Dec 3)

Added `data/october-ordinary-rankup-date-overlay.js`, covering October 1–31. It intersects TenSquare3's weekly Social Link availability rules with the Golden calendar's weekday/date weather and the existing selected-route daytime/nighttime candidate arrays. It keeps ordinary rank-up candidates separate from evening optional events, invitations, phone states and automatic progression. Rain filtering preserves Fortune's rain availability and Sun's lack of a separate rain restriction. Investigation filtering applies only to the six links explicitly listed by the weekly-rule source. The October 14–20 midterm block suppresses ordinary daytime candidates, while the selected-route Oct 20 daytime list remains as an unresolved conflict. The source does not define the Strength/Sun pre-exam boundary; Oct 7–13 is a provisional working interpretation. This derived layer is not direct Switch evidence and does not change the 3,978-cell status ledger. October remains incomplete; November and December remain queued.


## October exam-date and phone invitation state reconciliation (Dec 3)

The ordinary rank-up date overlay was corrected using Privespa's independent daily chronology: the midterm dates are Oct 14–15 and Oct 17–20, not Oct 14–20 continuously. Oct 16 is a non-exam Sunday with separate phone invitation and special-invite records. Oct 20 retains an after-school free-action slot although its evening is occupied; normal daytime candidate generation is therefore suppressed only on Oct 14, 15 and Oct 17–19. The Oct 20 selected-route candidate list remains separately visible.

Added `data/october-phone-invitation-state-crosscheck.js` for Oct 2, 16, 23 and 31. It records caller/conditional caller, trigger and receipt evidence, acceptance branches, activity availability, costume condition and unresolved phone type without any scene content. The Oct 2 follow-up bonus does not establish the original trigger. Oct 23 preserves the Chie/Rise rank-dependent caller and Ride branch. No coverage-cell classification or aggregate changed; October remains incomplete.


## October Tanaka broadcast-date conflict update (Dec 3)

Added `data/october-tanaka-date-conflict-followup.js`. The item pair is stable across the references: Ryugu Stone + Diet Food x2 (¥14,000), or Bead Melon + Scapegoat Eggplant (¥9,800). The date is not stable: TenSquare3 and other indexed references list Oct 30, while Game8 and AppMedia list Oct 31. Game8's Tanaka mechanics description says the programme is normally Sunday-only, making its Oct 31 compensatory-holiday date especially important to preserve rather than normalize. This supersedes the earlier single-source note for Oct 30. No coverage cell or aggregate changed.


## October 2011 — initial 403-cell review pass (2026-12-03)

Added `data/october-13-category-month-closure-audit.js`. The audit reviews all 31 October dates across all 13 established calendar-coverage categories (403 date/category cells). It records the existing source-supported schedule, candidate dates, prerequisites, invitation-state distinctions, job/weather/time-slot filters, missables, book sessions, shop inventory limits, quest/costume conflicts and the remaining evidence gaps.

**October is closed for the month-level reconciliation pass.** This does not mean all 403 cells are direct Switch observations, every candidate list is exhaustive, or every conditional event can be guaranteed without save state. The central `calendar-coverage-audit.js` classifications and 3,978-cell aggregate remain unchanged.

Important source clarifications: TenSquare3's per-Social-Link Optional Events index has an October 12 Study row, while its separate Social Activities Breakdown / Movies index has a Kanji movie-outing candidate on October 12. Neoseeker's indexed October 1 entry has a Kanji movie-text trigger candidate. Keep the three records source-specific; no complete invitation chain is established. Tanaka's matching October 30/31 bundle pair remains a two-date conflict (TenSquare3/indexed Tanaka tables versus Game8/AppMedia); do not duplicate the pair.

Continue chronologically with November 1–30, reusing existing November datebook and category research. Do not reopen completed June–September work or silently settle October conflicts.


## November 2011 — 13-category month-level reconciliation closed (2026-12-03)

Added `data/november-13-category-month-closure-audit.js`. All 30 November dates were reviewed across all 13 established calendar-coverage categories (390 date/category cells). The audit reuses the existing November datebook, daily-life answer rows, Golden Calendar, optional-event indexes, TenSquare3 route and resource guides, Neoseeker indexed dates and supplementary references.

Key findings retained:
- Adachi Jester Rank 6 checkpoint: Nov1.
- Quest54 first-availability disagreement Nov1/Nov3 (with Nov6? uncertainty); Quest53 Oct31 versus Neoseeker Nov7; Quest55 prerequisite Q42/Q47; Quest56 Q1/Q2; Quest58 Q19/Q33; Quest57 reward Assault Signal/Fire Signal.
- Quests 30,35,36,43,52 conservative safe cutoff Nov16, before the Nov17 boundary; Quest53 inclusion is speculative.
- Nov22 room-entry trigger, separate Yosuke and Strength phone-call branches, and Yosuke Day invite are separate states. Nov23 Chie and Nov24 Rise Day invites are separate. Nanako visit candidates run Nov22–27.
- Per-link evening hangout candidates appear on Nov1,2,3,7,8,9,10,12,13,14,15,16,17,21,22,23,24,25,26,27. Previous-event/rank/relationship conditions are preserved; no hangout content is recorded.
- Bookstore restock Nov1; Croco Fur update Nov7; Tanaka bundles Nov6/13/20 itemized, Nov27 broadcast indexed without item-level offer.
- November fusion forecast: 15 positive rows cross-checked and 15 shared source-scoped no-entry rows.

## December 2011 — 13-category month-level reconciliation closed (2026-12-03)

Added `data/december-13-category-month-closure-audit.js`. All 31 December calendar labels were reviewed across all 13 categories (403 date/category cells). Dec27–30 are fixed skipped labels, not missing or verified-no-entry dates; 27 route-inclusive dates account for 351 applicable review cells.

The calendar distinguishes Dec1–3 exams; Dec3–7 story/investigation restrictions; Dec8 return of ordinary slots and earliest Magatsu Inaba access; Dec9–23 free-time availability conditional on the dungeon remaining uncleared; Dec22 recommended Christmas cutoff; Dec23 optional-route requirement deadline; Dec24 absolute dungeon deadline; Dec25/26 story restrictions; Dec27–30 fixed skip; Dec31 story event. The early-clear destination remains a source conflict (Dec23 versus Dec24).

The per-link optional-event index lists evening-hangout candidates on Dec8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23. These remain metadata-only with sequence/rank/relationship gates. Dec23 seasonal invitation is separate from phone calls and ordinary Day Off Invites. No new December book acquisition or Tanaka offer is listed in the consulted complete indexes. December has 11 shared positive fusion forecast dates.

Neither month closure implies direct North American Switch capture, exhaustive optional-event availability, or save-independent acceptance/completion. No central coverage status or aggregate total changed. Continue only with January research when requested.


## January 2012 month-level reconciliation closed — 2026-12-03

Added `data/january-13-category-month-closure-audit.js`. All 31 January calendar labels were explicitly reviewed across the 13-category scope: **403 date/category cells**. This includes **28 route-inclusive dates / 364 cells** and **3 fixed skipped labels / 39 cells** (January 5, 7 and 8). The skips remain a separate applicability state, not ordinary no-entry evidence and not free-time days. The month audit reuses the existing late-calendar records; it does not alter the central 3,978-cell aggregate or status totals.

The chronology is now explicit: January 1 New Year date/shrine event is relationship-dependent; January 2 is restricted movement during greetings; January 3–4 and January 6 are reached story-occupied dates; January 5 and January 7–8 are fixed skips; January 9 is the reached return/last winter-break day; normal school and free-time schedules resume January 10. The January 10 source records include classroom/costume/quest/stock markers, with quest-specific availability and item collection kept distinct.

The Tanaka resource table dates one bundle pair to January 8, while the accessible-day January walkthrough says the programme resumes January 10. Since January 8 is a fixed skipped label, retain this as one unresolved offer-date conflict, not two broadcasts. January 15, 22 and 29 are separate listed broadcasts. The January 28 Nanako homework entry is the initial optional invitation; January 29 is acceptance-dependent continuation and both dates carry evening restriction markers. February 4 is a later continuation beyond this month. All such content remains metadata-only.

January classroom/cooking answers remain in the canonical `data/daily-life.js`; January forecast dates remain in the existing deduplicated forecast map. Positive per-link evening candidate dates and their rank/relationship/sequence gates remain in `data/late-calendar-evening-hangouts.js`. The January 14/21 Yukiko, January 30 Naoto/Obatar and January 31 Rise outings retain separate evidence for availability, route performance, trigger, message receipt, acceptance and completion. January 30 has a selected-route movie character/date conflict. Job shifts remain conditional on weekday, weather, slot, accepted-job and stat gates. No exhaustive Switch reading-session roster or ordinary shop inventory is claimed.

Unresolved: January 8/10 Tanaka date; January 30 movie route conflict; incomplete outing invitation stages; no direct North American Switch date-by-date capture; no exhaustive January reading-session schedule; incomplete ordinary shop inventory. Selected walkthrough omissions are not proof of absence. Continue next with February 1–15 and March 19–20.

The per-link optional evening-hangout extraction has a January positive-candidate union of **21 dates**: January 10–21 except January 22, and January 23–31. This is a union of source rows, not a nightly group guarantee. Character/route-specific sequences, previous-event requirements, rank gates and relationship variants remain in `data/late-calendar-evening-hangouts.js`; the Golden Calendar's Arcana availability matrix is a separate source and is not a per-link roster.


## 2026-12-03 — February and March month-level reconciliation closure

The research-only `data/february-march-13-category-month-closure-audit.js` records 15 February labels × 13 categories (195 cells) and March 19–20 × 13 categories (26 cells). It reuses `late-calendar-research.js`, the optional-event indexes, date universe, datebook schedule, canonical daily-life answers and embedded book/job references rather than creating duplicate domain payloads.

February 1–5 are individually distinguished as ordinary or conditional free-time dates. February 4 Nanako homework continuation remains acceptance-dependent and its restricted evening is not a normal open slot. February 6–10 are exam-restricted, with February 10 the final exam day. February 11–12 are ski-trip story dates, not ordinary town free time. February 13 is conditional Marie/Hollow Forest access; retain Marie's Aeon Rank 10 and January 2 Margaret search prerequisites using each source's own wording. February 14 carries exam results and the Valentine's event. February 15 is a story transition, followed by the fixed February 16–March 18 skip.

The Valentine's invitation trigger remains unresolved: Neoseeker places the relationship text on February 13, while TenSquare3 and the Vita-authored Zoel guide place invitations on February 14. Trigger, receipt, eligibility, acceptance, event availability and completion are separate states. The February 1–5 per-link evening candidates and the February 1–2 final evening-hangout groups are separate indexes. Study events, homework, ski-trip optional activity, Valentine's invitations and farewell activity remain metadata-only.

March 19 is a packing/departure-preparation story date; March 20 is the final playable day. The final-day farewell index is metadata-only and save-dependent on maxed Social Links. March 21 remains a Japanese-guidebook-derived source outlier, not a playable date. No direct North American Switch date-by-date capture is claimed. No aggregate coverage classifications or totals were changed.


## April 2011 early-calendar 13-category first-pass audit — 2026-12-03

Added research-only `data/april-13-category-research-audit.js`. It reviews April 11–30 across all 13 established categories (20 date labels / 260 review cells) and records date-state applicability, known positive candidates, source limits and the next evidence tasks. This is explicitly a **first-pass review, not an April closure**. It does not alter `data/calendar-coverage-audit.js`, the 3,978-cell denominator or any aggregate status.

The audit reuses the existing early-calendar datebook, canonical classroom/cooking answers, forecast records, and the separate early optional-evening candidate/date-discrepancy indexes. It distinguishes the April 18 first ordinary free-time day, April 19 sports-club unlock, April 23 job-board unlock, April 25 cultural-club unlock, and April 29 rescue deadline. April 24 Strength invitation evidence remains split into trigger/receipt/acceptance/availability states. April 20, 22, 25 and 29 evening candidate discrepancies remain open.

Next: finish the April ordinary Social Link candidate overlay, reconcile April 24 invitation stages, cross-check April fusion forecasts against the deduplicated canonical forecast owner, and resolve April shop/book/job unlock versus completion details. Only then proceed to May 1–22. No hangout or outing content is recorded.


## April 2011 follow-up reconciliation — 2026-12-03

Added research-only `data/april-reconciliation-followup.js` without replacing the first-pass `data/april-13-category-research-audit.js`, the early datebook or the existing canonical forecast owner. It contains a date-level ordinary Social Link candidate overlay for April 18–29, a four-stage April 24 Strength invitation record, a nine-date forecast cross-check, April 18–23 acquisition/job distinctions and the four requested optional-evening discrepancy updates. Optional events remain metadata-only.

- **Ordinary candidates:** date-specific Neoseeker day/night lists are compared with the Golden Calendar's separate time-slot matrix, weekday and weather. Candidate lists remain non-exhaustive and route-dependent. Rain is evaluated by the actual period; April 21 changes from morning rain to cloudy afternoon/evening, and April 26's evening rain does not erase its daytime candidates.
- **April 24 Strength:** the Phone1 marker/call trigger, receipt condition, acceptance and resulting daytime Strength availability are separate fields. Neoseeker identifies Kou as caller and accepts the invitation in its selected route; TenSquare3 records a route/rank condition and a Daisuke phone-call row conditioned on accepting Kou's invite. The source does not justify inventing a second caller or universal sequence.
- **Forecasts:** the existing early-calendar datebook's nine positive April forecast dates agree with Golden Calendar, TenSquare3 and SAMURAI GAMERS. No forecast rows were duplicated. The Vita-labelled Activities guide uses "or" rather than the Golden-specific "and" for April 23 and April 25 ingredients; preserve that platform/source wording conflict.
- **April 20/22/25/29 optional evenings:** April 20 Chie remains a matrix mismatch despite Neoseeker's night candidate; April 22 Yosuke remains an indexed candidate with independent evidence of a free evening; April 25 Strength is corrected to matrix/time-slot support; April 29 Yosuke remains in conflict with the deadline/story-restricted evening. No scene or dialogue content is recorded.
- **Shops/books/jobs:** April 18 Shiroku Store and Pub additions are itemized separately; April 20's three Golden bookstore additions are identified without implying purchase; April 28 Daidara is a weather discount opportunity, not new inventory. April 23 job-board unlock, at-home jobs, Daycare application/acceptance and actual shift completion remain distinct. Temperance requires the second successful daycare shift. The Vita-only April 23 Pub Dishwasher claim remains separate from Golden-specific May 25 job references.

April remains **open**. Special Study is source-scoped no-entry in the reviewed TenSquare3 per-link index; April 17 Jersey, Teddie's three item grants and Yosuke's ¥5,000 cash reward, plus the April 25/29 conditional windows, are itemized; six Pub exchange requirements, eight Shiroku Store stock items/prices and three April 20 bookstore items/prices are documented. Preserve the Daisuke 04/25 weekday conflict and unresolved first jewel-based equipment exchange date (hXcHector's April 19 visit is a bug trade; the Fandom source claims April 20 for jewel exchange). Remaining closure work includes optional-outing scope, April 24 Kou/Daisuke route-specific phone ambiguity, April 29 early-clear effect, ordinary candidate/route reconciliation, classroom/cooking, job shifts and walkthrough-reference scope. Do not proceed to May 1–22 until all 13 categories have defensible source-scoped classifications. No 3,978-cell denominator or aggregate status changes are authorized by this follow-up.


## June 2011 monthly closure — 2026-12-03

June has a dedicated 13-category closure record at `data/june-13-category-month-closure-audit.js`. Scope: June 1–30, all 30 dates route-inclusive, 13 categories per date, 390 reviewed date/category cells, zero applicable `not_researched` cells. Existing candidate-matrix status totals remain unchanged (0 / 29 / 265 / 19 / 35 / 39 / 3 in the standard status order). The audit classifies all 13 categories and records source limitations, conflicts, job conditions, date-specific walkthrough access limits and route alternatives. June is closed with documented evidence limitations; it is not direct Switch verification. July is next; no July research was started.

## August 2011 monthly research closure — 2026-12-03

August 1–31 has passed the 13-category evidence-based research closure: 31 calendar dates × 13 categories = **403 date/category cells**, zero applicable not-researched cells. The research-only audit is data/august-13-category-month-closure-audit.js. The central date-level coverage function now assigns an explicit status and applicability for every August cell; the 3,978-cell full-game denominator is unchanged.

| Canonical category | August status counts |
|---|---|
| Study activities | 19 verified no-entry; 12 conditional |
| Optional evening hangouts | 13 verified no-entry; 18 indexed/unverified |
| Phone invitations | 24 verified no-entry; 7 conditional |
| Special day-off invitations | 26 verified no-entry; 4 indexed/unverified; 1 conditional |
| Invitation triggers | 22 verified no-entry; 1 indexed/unverified; 6 source-cross-checked; 2 conditional |
| Optional outings | 28 verified no-entry; 3 indexed/unverified |
| Missables | 26 verified no-entry; 2 conditional; 2 save-dependent; 1 source conflict |
| Classroom and cooking answers | 28 verified no-entry; 3 source-cross-checked |
| Books | 26 verified no-entry; 2 source-cross-checked; 2 conditional; 1 source conflict |
| Fusion Forecast | 13 verified no-entry; 16 source-cross-checked; 2 source conflicts |
| Walkthrough/source references | 31 indexed/unverified |
| Shop stock and TV Shopping | 16 indexed/unverified; 8 source-cross-checked; 6 conditional; 1 source conflict |
| Part-time job shifts | 31 conditional |

August category status totals: **225 verified no-entry / 73 indexed-unverified / 63 conditional / 35 source-cross-checked / 5 source-conflict / 2 save-dependent / 0 not-researched**. No source-scoped absence is generalized beyond the cited index or schedule.

### Reconciled August evidence

- **Fusion Forecast:** August 2 retains the Samael effect disagreement (SAMURAI adds a stat increase); August 6 retains Null Enervate versus Null Exhaust.
- **Vending machines:** August 1 is cross-checked against the Monday restock rule. August 9 remains a conflict because an XBSX-labelled daily guide lists a refill on Tuesday while the Golden-specific stock table says Mondays.
- **Tanaka:** offers are August 7–9 (Paladin Armor / Kitchen Knife), August 14–16 (Wooden Bat / Segaki Rice), August 22–23 (Genji Beetle / Soul Tomato) and August 28–30 (Thief Dagger / Hell Magatama). One set only per offer. The August 21 Sunday offer is first accessible Monday August 22 because the TV cannot be used Sunday; August 24 is not a continuation day.
- **Shops/books:** Yomenaido adds Changing Careers and Hyperspeed Reading on August 4, Man-God and Food Fight! on August 24; Shiroku Store adds Antibiotic Gel, Macca Leaf and Balm of Life on August 13; Croco Fur adds Festival Set on August 22 and Dangerous Briefs/Sailor Trunks on August 24.
- **Books/missables:** O-Cha Way is a conditional August 10 invitation reward. The Divine Way route remains disputed on August 21. Summer homework completes on August 29 even if left unfinished.
- **Marie:** the poem is triggered on the first Velvet Room entry in August, not on two separate fixed dates; guide examples vary between August 1 and 8. Daytime Marie availability is August 3, 7, 10, 13, 14, 24 and 28. The Velvet Room Speak to dwellers interaction is distinct from outdoor Aeon candidates.
- **Quests:** Quest 40 (August 9) requires Quest 34 and three Fashionable Dishes from Sky Balance in Marukyu Striptease 9F–10F; turn in to the Avid Reader for Picross Rules! and ¥10,000. Quest 36 (August 22) requires Quest 35 and a Leaf Pochette from Blind Cupid in Void Quest; turn in to the Younger Twin for 3 Macca Leaf, before November 17. Its exact floor band differs by source. Quest 39 requires an Eternal Lamp from Amenti Raven in Void Quest 3F–4F; turn in to the Old Man for ¥30,000.
- **Homework:** August 26 answer No, August 28 Male, August 29 It stopped raining by then. The August 26 answer is now in the canonical answer owner.
- **Jobs:** all 31 dates remain conditional on weekday, weather, job acceptance, stat gates and actual time-slot availability. No shift is guaranteed.

### Platform and evidence limits

North American Switch remains the target, but no direct Switch date-by-date capture is claimed. TenSquare3 is XBSX-labelled and selected-route; Neoseeker's 31 August daily references remain indexed/unverified at full candidate-roster level; the Golden Calendar is Japanese-guidebook-derived. Optional hangouts/outings remain metadata-only. QuestCompendium's Quest 40 Secret Laboratory/Elegant Turkey route is excluded because it conflicts with Golden-specific sources.

### Player-facing readiness review

The August review is complete but **PARTIAL / NOT PASSED**. The 13-category research closure is not a walkthrough-ready certification. Remaining blockers: exhaustive August story-choice/Social Link rank-up answer overlay; an evidence-backed Void Quest / Shadow Mitsuo preparation card linking mechanics, Persona/skill options and feasible acquisition/fusion routes; and a complete August-active quest-owner-to-daily-plan check. The published v0.8.25 UI layer was not repeated or changed. No manual visual QA was performed.

**September is not eligible yet.** Continue with an August readiness-only follow-up; do not repeat the 403-cell category audit and do not start September until the readiness gate passes.


## September 2011 research closure — 2026-12-03

September is data-complete: all 30 dates are classified across the 13 monthly categories (390 cells; zero not-researched cells).

| Status | Cells |
|---|---:|
| Verified no entry | 222 |
| Indexed, unverified | 92 |
| Source-cross-checked | 34 |
| Source conflicts | 6 |
| Conditional entries | 36 |

The month includes 22 indexed evening-hangout candidate dates and 19 optional outing candidate dates. These are route/sequence/relationship-dependent candidates, not guaranteed availability; they remain metadata-only. The 10 classroom/cooking prompts are recorded, including three boxed lunches gated on clearing Secret Laboratory. Eighteen Fusion Forecast dates are cross-checked; twelve are source-scoped no-forecast dates.

Quest 41–46 lifecycle records now preserve each prerequisite, giver, acquisition/answer/item step, return/hand-in, reward and deadline/source conflict. Quest 43's conservative November 16 target versus the Golden quest-page November 23 date remains attached to the save-aware quest lifecycle, not exposed as a far-future September missable. Quest 44's Culurium floor-band difference, Quest 45's September 26/27 date, and Quest 46's September 28/29 date remain explicit.

Shop/date coverage includes Tanaka offers on September 4, 11, 18 and 25 (one set per broadcast), Croco Fur's September 12 Cheer Squad Set, and Yomenaido's September 20 Sensei's Friends. Other daily shop inventories remain indexed/unverified rather than assumed unchanged. All 30 job-shift dates remain conditional on job acceptance, stats, weekday, weather and actual free time.

**Current completion state:** October's 403/403 classifications, central coverage reconciliation and player-facing readiness PASS are complete; exact-head smoke #2056 passed 1,039/1,039 on closure commit `9b595fd3fcabf773c104475ceb33e86da94956f3` ([run #2056](https://github.com/smudge3000/p0gger0n1/actions/runs/47205757087)). November is next eligible and has not been started.


## October 2011 formal closure — 2026-12-03

The 31 × 13 October matrix is fully classified and reconciled to the canonical coverage grid. October's status split is 243 indexed/unverified, 79 verified no-entry, 13 source conflicts, 32 source-cross-checked and 36 conditional, with zero not-researched cells. The player-facing readiness review passes with documented limitations. Full-game totals are 702 / 607 / 1,870 / 310 / 87 / 14 / 388 across 3,978 cells. Exact-head smoke #2056 passed 1,039/1,039 on closure commit `9b595fd3fcabf773c104475ceb33e86da94956f3` ([run #2056](https://github.com/smudge3000/p0gger0n1/actions/runs/47205757087)). November is next eligible and has not been started.


## December 2011 Phase 2 — Golden Calendar reconciliation — 2026-12-04

The user authorized direct review of the already-registered [Megami Tensei Wiki Golden Calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden). The user-mentioned wiki URL itself was not visible in the latest message; this registered page was used as the available main calendar reference. If a different page was intended, request its exact URL. The page is Japanese-guidebook-derived, marked as needing research, and warns of date/availability discrepancies; it is supplementary evidence, not direct Switch capture. IGN remains the primary practical reference and tie-breaker whenever accessible.

The December Schedule, Availability, Points and Stats, and Fusion Forecast tables were directly inspected. The formal audit now records 0 not_researched cells across 351 applicable rows: 27 indexed_unverified, 218 verified_no_entry, 58 conditional_entry, 1 source_conflict, 2 save_dependent and 45 source_cross_checked. The central 3,978-cell totals are 471 / 825 / 1,840 / 350 / 89 / 20 / 383. All negative findings are explicitly source-scoped; no universal absence is inferred from a missing entry in an incomplete source. The 11 positive forecasts match the previously indexed TenSquare3 extract, but that page body remains inaccessible; retain the indexed-only caveat.

December remains OPEN because player-facing readiness is NOT PASSED. Full date-specific walkthrough coverage, complete quest/item routes, ordinary shop-stock evidence, manual mobile/tablet/desktop visual checks and keyboard/screen-reader QA remain outstanding. The UI/content improvement phase is still blocked pending readiness PASS and explicit user authorization. PR #87 remains untouched.


## December formal research gate — 2026-12-04

**Formal research gate: PASS. Player-facing readiness: NOT PASSED. December monthly closure remains OPEN.** The 351 applicable December cells now have zero `not_researched` rows. Status totals: 27 indexed_unverified, 218 verified_no_entry, 58 conditional_entry, 1 source_conflict, 2 save_dependent and 45 source_cross_checked; 52 fixed skips remain separately not applicable.

Central coverage totals: 3,978 cells / 306 reachable dates — 471 not_researched, 825 indexed_unverified, 1,840 verified_no_entry, 350 conditional_entry, 89 source_conflict, 20 save_dependent and 383 source_cross_checked. The research gate is not the monthly closure gate: the separate player-facing walkthrough-readiness audit remains NOT PASSED.

The directly inspected registered Golden Calendar page provides December Schedule, Availability, Points and Stats, and Fusion Forecast data, but it is Japanese-guidebook-derived and explicitly marked as needing research. Its December 11 Fusion Forecast weekday label is wrong; the date key is retained. December 23's optional-dungeon unlock prerequisite is recorded without plot details. IGN remains the primary practical reference when accessible.

## Persona Database research expansion — 2026-12-04

Persona research now has a full-form target: **226 individual Persona 4 Golden forms (205 standalone records plus 21 party evolution forms), through base level 100**. The original level-1–40 set remains the existing detailed-profile foundation, not the final stopping point.

The repository currently contains 90 detailed Persona profiles and 115 summary-only entries. The natural-skill catalogue contains 183 definitions and 598 progression rows. The fusion database contains 6,160 normal recipes for 88 in-range results and two fixed special recipes. These remain the current canonical data counts; they have not been expanded by this documentation-only research pass.

The prior text-only batch of 11 profiles at base levels 41–44 is carried forward as complete. The current research log covers five further profiles across base levels 45–46, including stats, affinities, natural progression, inheritance type, acquisition, fusion counts and card-acquisition findings. This pass identified seven additional natural-skill definitions missing from the current catalogue. It also records that the two new profiles have 653 source-reported normal recipe pairs in total, but those full recipe lists have not yet been transcribed or independently enumerated.

See [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md) for detailed findings, source notes, carried-forward coverage, open conflicts and the next batch. Skill-card normalization, complete higher-level recipe matrices, inheritance edge cases, worked inherited-skill chains and the separate remaining-fusion-mechanics workstream are still open. No canonical data, application code, UI, tests or save structures were changed.

## Persona research checkpoint — 2026-12-04 (level 46 complete)

The current research log now covers 106 of 205 profiles when the 11 previously completed text-only profiles are included: 90 existing canonical profiles, 11 carried-forward profiles from levels 41–44, two newly researched profiles at level 45 and three at level 46. The canonical profile module still contains 90 records; no data integration has occurred.

The level-45 and level-46 research adds 35 natural progression rows and identifies seven natural-skill definitions absent from the existing catalogue. The five newly researched profiles have 653 source-reported normal recipe pairs in total. Full pair extraction and formula validation remain open. Skill-card normalization, inheritance edge cases, worked inherited-skill chains and the separate fusion-mechanics workstream remain open.

Historical checkpoint from the earlier level-47 phase; superseded by the current level-100 scope and the next task recorded at the top of this document and in PERSONA_DATABASE_RESEARCH.md section 76.



## Persona database research checkpoint — 2026-12-04

Historical checkpoint: coverage was **110/205 standalone + 3/21 party forms = 113/226 individual forms** (90 canonical detailed standalone profiles + 11 prior text-only standalone profiles + nine new standalone profiles at levels 45–47, plus the three Fortune forms). The current profile-level research now covers all 226 forms; final acceptance gaps remain. The level-47 batch contributes 26 natural progression rows, six additional missing natural-skill definitions, and 699 source-reported normal recipe pairs. Full recipe extraction, inheritance edge cases, skill-card acquisition normalization, and worked inherited-skill chains remain open. The research log now tracks 23 Arcana Rank-10 Social Link reward Personas and seven party-member Persona evolution chains as required subsets of the same 205-Persona target. Next: the three profiles at base level 48. No canonical data or application changes were made.


## Persona database research checkpoint — 2026-12-04 (level 48 complete)

This update concerns the reusable Persona reference track only; it does not change the calendar's 3,978-cell coverage totals or monthly closure classifications.

- Full roster: 205 standalone records indexed plus 21 party forms; historical profile coverage at this checkpoint was 110/205 standalone + 3/21 party =113/226 forms. Current profile-level reconciliation covers all 226 forms; final acceptance gaps remain.
- Coverage consists of 90 existing canonical detailed profiles, 11 previously completed text-only profiles carried forward, and 12 new research-log profiles across base levels 45–48. The canonical Persona index remains at 90 records.
- Level 48 adds 22 natural progression rows, five newly identified missing skill definitions, and 706 source-reported normal fusion pairs. Cumulative unique missing skill definitions: 18. Cumulative source-reported normal recipe pairs for levels 45–48: 2,058.
- The 23 Arcana Rank-10 reward Personas are included in the 205 standalone records; the seven party-member evolution chains add 21 individual forms, tracked separately. Profile-level coverage of their rank/story gates remains incomplete.
- Full recipe-pair extraction/validation, skill-card normalization, inheritance edge cases, worked inherited-skill chains and the separate fusion-mechanics audit remain open. No canonical data, app/UI, tests, save structures, PRs or deployments changed.
- Detailed findings and source/platform caveats: [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md). Next ascending-level batch: base level 49.


## Persona research update — grouped 49–70 source audit (2026-12-04)

The detailed research log now contains an expanded source-audit checkpoint for the active 57-entry batch. Overall coverage remains **historical 113/226 (110/205 standalone + 3/21 party forms)** (113 individual forms remaining at that historical checkpoint); **0/57** profiles in the batch meet the complete standard, with **18 partially reviewed** and **39 requiring full profile audit** under the current handoff classification. The log records source-reported recipe counts for the preliminary 49–55 interval, separates fixed special-fusion results from normal two-Persona counts, and flags a roster/crosswalk denominator reconciliation still required. These source checks do not count as completed profiles. All remaining profile fields, skill-card acquisition, per-skill inheritance, complete recipe extraction, prerequisites and Social Link/evolution gates remain open. No canonical data, application code, UI, tests, save structures, PRs or deployments were changed.


## Persona 49–70 skill-card crosswalk update — 2026-12-04

The detailed Persona research log now includes a direct crosswalk of registered Golden skill-card catalogue entries to Chagall donor Personas within the active 49–70 band, with card price, Shuffle Time rank and the catalogue's donor-level field kept distinct from Persona base level. This is supporting evidence only; natural progression, donor-level semantics, first-acquisition route and all remaining profile fields still require profile-level verification. Batch completion remains 0/57 fully researched, 18 partially reviewed, 39 requiring full profile audit; overall coverage remains historical 113/226 (110/205 standalone + 3/21 party forms). No profile has been promoted based on this catalogue crosswalk.
