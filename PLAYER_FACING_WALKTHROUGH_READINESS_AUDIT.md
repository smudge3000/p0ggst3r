## Exact-head Actions #2857 verification — 2026-12-05

- Verified branch `research/full-game-database-foundation` at exact HEAD `aa2462d85d67e4bfd9764b789da4324d0fb76d27`. Actions #2857 [run 47580844080](https://github.com/smudge3000/p0gger0n1/actions/runs/47580844080) completed successfully on that exact commit.
- Smoke tests passed **1,142/1,142**; isolated v0.8.30 preview integrity passed **24 scripts / 30 offline assets**.
- Desktop browser QA passed for Calendar, Combat, Daily Plan, Quest Journal, Inventory and Rescue Tracker. Mobile browser QA passed for Calendar, Combat dock, weakness filter, quick dungeon selector, Daily Plan, Quest Journal, Inventory and Rescue Tracker.
- Selected date and rescue checklist persistence passed. Offline reload passed with 30 cached assets. **0 browser errors**.
- Six desktop/mobile screenshots are available in [artifact 15958601913](https://github.com/smudge3000/p0gger0n1/actions/runs/47580844080/artifacts/15958601913).
- Automated browser QA does not replace manual keyboard-only traversal, actual screen-reader sessions or physical-device/touch testing. Overall player-facing walkthrough readiness remains **PARTIAL / NOT PASSED**.
- June (390/390) and July (403/403) remain CLOSED. No gameplay data, app code, UI, tests, save structures, PR #87, production root, merge or deployment changed in this verification-only follow-up.

---

## Mobile navigation accessibility acceptance criteria — 2026-12-05

**Purpose:** define the pass/fail standard for the v0.8.30 mobile navigation drawer and the manual accessibility follow-up. These are acceptance criteria, not a claim that the current candidate has passed every item. Use WCAG 2.2 Level AA as the target for the reviewed interaction; this checklist is not a formal conformance certification.

### 1. Closed and open state

- The menu control is a native button with a clear, state-appropriate accessible name (for example, “Open navigation” / “Close navigation”), an accurate `aria-expanded` value and an `aria-controls` reference to the drawer.
- The drawer has a named navigation landmark. The current page is exposed programmatically (for example, `aria-current="page"`) as well as visually.
- When closed, the drawer is not visible, cannot receive pointer or keyboard interaction, contains no sequential-focus stops, and is excluded from the accessibility tree. Off-screen positioning alone is not sufficient; use `hidden`, `inert` plus the appropriate accessibility state, or an equivalent robust mechanism.
- When open, the drawer and its links are exposed to assistive technology and keyboard users. The toggle's expanded state matches the actual state. Desktop navigation remains exposed and usable rather than inheriting the mobile closed state.
- State changes do not create duplicate IDs, duplicate navigation announcements, stale expanded state or hidden-but-focusable descendants.

### 2. Keyboard and focus behavior

- The menu opens with Enter and Space. Every destination is reachable using Tab and Shift+Tab, and activates with Enter.
- Opening moves focus to the first meaningful drawer destination (or another clearly documented, logical entry point). Focus is never lost to the document body.
- As a non-modal navigation disclosure, the drawer does not trap focus: forward and reverse traversal follows a predictable order through the header, open navigation and main content. Background content remains operable while open unless the implementation is deliberately changed to a modal pattern and its full modal requirements are met.
- Escape closes the drawer. The menu toggle, backdrop/outside close and destination selection also close it where supported.
- Closing without navigation returns focus to the menu toggle. After destination navigation, focus must land at a useful, announced destination context; if the current implementation restores the toggle, verify that it does not leave focus behind on an obsolete or hidden view.
- Focus indicators are clearly visible, have sufficient contrast, are not clipped by the drawer and are not hidden behind sticky headers, overlays or other content. No keyboard trap or unexpected focus jump is allowed.

### 3. Screen-reader and semantics

- The menu button announces as a button, its purpose and expanded/collapsed state. The navigation landmark has a meaningful, non-duplicated name.
- Links announce meaningful destination names, not icon-only or ambiguous labels. Current-page state is announced.
- Opening, closing and navigation do not produce confusing duplicate announcements, unexplained focus loss or inaccessible controls.
- Test real assistive technology, not only DOM attributes or automated accessibility snapshots. Record browser, OS, assistive technology and versions, plus any observed announcement differences.

### 4. Touch, layout and visual access

- The toggle, close affordance and every destination are comfortably tappable. Aim for 44 × 44 CSS px minimum touch areas; where a smaller target is used, it must satisfy WCAG 2.2 AA Target Size (Minimum) 24 × 24 CSS px or a documented spacing exception.
- At a 320 CSS px viewport, content reflows without loss of information/functionality or two-dimensional page scrolling except where content inherently requires it (WCAG 2.2 SC 1.4.10). Test 200% text resizing separately (SC 1.4.4); do not treat one as proof of the other. The drawer must not cover the only way to close it.
- Text contrast meets 4.5:1 for normal text and 3:1 for large text. Focus indicators and meaningful control boundaries meet at least 3:1 contrast against adjacent colors.
- The drawer remains usable in portrait and landscape, with browser text enlargement and increased system text size. Motion is non-essential and respects `prefers-reduced-motion`.

### 5. Required manual test pass

Use the execution-ready [ACCESSIBILITY_MANUAL_TEST_RECORD.md](ACCESSIBILITY_MANUAL_TEST_RECORD.md) for session metadata, required environment coverage, individual keyboard/screen-reader/touch checks, defect logging and pass/fail disposition. Each required environment needs its own recorded session. Leave unperformed checks as NOT RUN or BLOCKED, never PASS.

1. **Keyboard-only:** start with the page loaded and no mouse/touch. Traverse the header, open the drawer, visit every destination, move forward into main content and reverse back through the drawer; test Enter, Space, Escape, close toggle, backdrop and destination activation. Repeat with the drawer initially closed and after a page change.
2. **Screen reader:** test at minimum VoiceOver with Safari on iOS and TalkBack with Chrome on Android. Also test one desktop screen-reader/browser combination (NVDA with Firefox or Chrome, or VoiceOver with Safari). Confirm names, roles, expanded state, landmark navigation, current-page state, focus order and destination context.
3. **Physical device/touch:** test at least one real iOS device and one real Android device at narrow and larger phone widths. Verify open/close affordances, scrolling, orientation changes, target spacing, browser zoom/text scaling and that the drawer does not obstruct the page.
4. **Regression:** repeat the automated closed-state exclusion, focus entry/restoration, Escape/toggle/destination close, header-navigation-main order, desktop exposure and browser-console checks. Keep the existing root/preview synchronization check.

### 6. Pass/fail and evidence

- **Pass:** every applicable criterion above succeeds in the manual sessions and automated regressions; no keyboard trap, unreachable control, focus loss, misleading state, screen-reader-inaccessible destination or blocking touch/layout defect remains.
- **Fail / remains open:** any critical interaction is unavailable to keyboard or assistive-technology users, closed content remains focusable/announced, focus is lost or obscured, a close route is unavailable, or a tested viewport/device makes navigation unusable. Record lesser issues with reproduction steps and severity; do not silently waive them.
- Store the tested device/browser/AT matrix, date, pass/fail per criterion, reproducible defects and retest result in the audit. Automated browser success alone is not a manual accessibility pass.

**Current status:** the drawer's automated closed/open state and focus regressions are documented as passing on the earlier implementation checkpoint. Actions #2857/#2858 do not constitute the manual sessions above. Keyboard-only manual traversal, actual screen-reader sessions and physical-device/touch QA remain **OUTSTANDING**. Overall player-facing readiness remains **PARTIAL / NOT PASSED**.

---

## Exact-head Actions #2856 verification — 2026-12-05

- Verified branch `research/full-game-database-foundation` at exact HEAD `8fdaeded640e49e19de96b5d4cf1a9c677c70796`; Actions #2856 [run 47580532862](https://github.com/smudge3000/p0gger0n1/actions/runs/47580532862) completed successfully on that exact commit.
- Smoke job passed **1,142/1,142** checks. Isolated v0.8.30 preview integrity passed **24 scripts / 30 offline assets**.
- Desktop browser QA passed for Calendar, Combat, Daily Plan, Quest Journal, Inventory and Rescue Tracker. Mobile browser QA passed for Calendar, Combat dock, weakness filter, quick dungeon selector, Daily Plan, Quest Journal, Inventory and Rescue Tracker.
- Save persistence passed for the selected date and rescue checklist. Offline reload passed with 30 cached assets. **0 browser errors**.
- Six screenshots (desktop/mobile Calendar, Combat and Daily Plan) are available in [artifact 15958795135](https://github.com/smudge3000/p0gger0n1/actions/runs/47580532862/artifacts/15958795135).
- This verifies the documentation HEAD and isolated v0.8.30 candidate; it does not replace manual keyboard-only, screen-reader or physical-device/touch QA.
- No application code, canonical gameplay data, UI, tests, save schema, PR #87, production root, merge or deployment changed in this verification follow-up.

---

## June/July quest-to-item navigation follow-up — 2026-12-05

- Added direct navigation from both Daily Plan quest item summaries and Quest Journal acquisition details to the existing Inventory page's quest-linked item acquisition table.
- The destination reuses the existing quest-item dependency owner and preserves Q-number, quantity, acquisition location/route, caveat, source and platform labels. No duplicate item database, inventory inference or save-state changes.
- Regression coverage now checks the Daily Plan → Inventory route table and Quest Journal → Inventory route table paths. The Quest Journal destination is opened through its existing disclosure; navigation does not change quest status.
- The first browser attempt exposed a test-only issue: the test tried to click a control inside a collapsed disclosure. The test now opens that disclosure before activating the link. No application defect was identified in that failed assertion.
- Code/test commit `6d18fd47bbe6ccb4678c872beb3aad39cba183dd`; Actions #2855 [run 47580374842](https://github.com/smudge3000/p0gger0n1/actions/runs/47580374842) passed on that exact HEAD: **1,142/1,142 smoke checks**, preview integrity **24 scripts / 30 offline assets**, and desktop/mobile browser QA. Browser coverage included the new two-way navigation paths, 61 June/July dates, Calendar, Combat, Daily Plan, Quest Journal, Inventory, Rescue Tracker, save persistence and offline reload; zero uncaught browser errors. Six screenshots were uploaded to [artifact 15957598407](https://github.com/smudge3000/p0gger0n1/actions/runs/47580374842/artifacts/15957598407).
- Root and isolated v0.8.30 preview HTML are identical. The canonical and preview daily-life data copies remain synchronized. June (390/390) and July (403/403) remain CLOSED; overall player-facing readiness remains PARTIAL / NOT PASSED.
- Accessibility status is unchanged: automated browser/DOM checks pass, but full manual keyboard-only traversal, real screen-reader testing and physical-device/touch testing remain outstanding.
- No new sources, gameplay facts, canonical quest/item data, save schema, production-root change, PR #87 edit, merge or deployment.

---

## June/July quest lifecycle implementation and verification — 2026-12-05

**Quest lifecycle visibility and navigation: implemented and browser-verified. Overall player-facing readiness remains PARTIAL / NOT PASSED.**

Daily Plan now displays dated quest opportunities in the visible Plan area instead of burying them in the collapsed secondary datebook disclosure. This also works on dates with no full datebook record. Upcoming opportunities, disputed acceptance-window checks and manually tracked accepted/collected requests each link directly to the existing Quest Journal record filtered to the matching Q number. Navigation does not accept a quest, update tracker state or infer anything from the game save.

Upcoming cards separately show guide-reported availability, quest prerequisites/access gates, an explicit not-accepted label, objective/in-progress action, hand-in instruction, recorded reward (qualified by source caveats), deadline confidence, registered item acquisition routes and evidence/platform disagreements. Detailed preparation steps remain expandable. The existing **Plan first** hierarchy is retained.

Practical steps cover Q20–Q35 and Q38; Q37 retains its existing route. Conflicts remain visible, including Q21 reward, Q22 feeding counts, Q25 earliest date/seedling yield, Q32 first date/TV offer timing, Q33 floor ranges, Q34 five-versus-ten Thick Hides and Golden/non-Golden distinction, Q35 reward and last-safe-date disagreement, Q31's two separate item paths/job gate, and Q38 seedling/growth estimates. No unresolved claim was silently promoted to verified Switch fact.

Regression coverage now sweeps all 61 June/July dates and checks each rendered card's matching Q-number journal link, accessible name, availability/acceptance distinction, prerequisite and deadline labels, objective, hand-in and reward. Targeted routes cover Q20 fish acquisition, Q25 date disagreement, Q31 equipment/job gates, Q34 quantity/platform disagreement and Q38 garden inputs/outputs. Actions #2847 passed 1,141/1,141 smoke checks, isolated v0.8.30 preview integrity, and desktop/mobile browser QA; browser screenshots were uploaded by the workflow.

June (390/390) and July (403/403) remain CLOSED. Remaining gaps: full lifecycle/source verification for the entire 69-quest journal beyond the date-linked cards; story-choice options/effects; Social Link answer and Persona requirements; Marie triggers/recoverability; encounter preparation; jobs/invitations/shops/exchanges/TV Shopping stock; exhaustive permanent rewards and last-safe dates. Automated browser accessibility checks passed, but manual keyboard-only, actual screen-reader and physical-device/touch testing remain outstanding.

---

## June/July quest navigation follow-up — 2026-12-05

Daily Plan quest opportunity cards now link directly to their corresponding Quest Journal entry. Selecting a card's Q-number action opens the existing journal with that quest pre-filtered, making the handoff from date-specific planning to the full prerequisite, item route, reward and tracker controls more direct. The journal continues to expose the all-quests view and manually selected statuses; no inventory, acceptance or completion is inferred.

Browser regressions cover the Daily Plan → Quest Journal link and targeted Q20/Q25/Q31/Q34/Q38 route/caveat details. The quest checks now run in a separate fresh browser context to respect the app's saved-date behavior; disclosure contents are opened for the assertions. The previous run's smoke and preview-integrity checks passed, while browser QA failed because the test attempted to view earlier June dates after its main sweep had already advanced the saved date. That was a test sequencing defect; a fresh exact-head run is required to establish the corrected result.

June (390/390) and July (403/403) remain CLOSED. Overall player-facing readiness remains PARTIAL / NOT PASSED. Manual keyboard-only, actual screen-reader and physical-device/touch testing remain outstanding.

---

## June/July quest lifecycle player-facing pass — 2026-12-05

**Targeted implementation complete; overall readiness remains PARTIAL / NOT PASSED pending exact-head CI and manual QA.**

Within the Daily Plan's seven-day opportunity window, upcoming quest cards now connect datebook opportunities to the existing quest prerequisite/access summary, item acquisition dependencies, practical steps and source caveats. Cards are labelled **Not accepted · check availability**. They do not imply acceptance, item ownership or completed steps. Accepted/collected sections explain that statuses are user-selected tracker values only.

Practical steps were added for Q20–Q35 and Q38; Q37 retains its existing chest route. Unresolved claims remain visible: Q21 reward; Q22 feeding counts/Guardian use; Q25 earliest date and seedling yield; Q32 start date and Tanaka stock dates; Q33 floor bands; Q34 five-versus-ten Thick Hides; Q35 reward and November timing; Q31's separate Iai Katana/Mop and job/Okina-gated Uniform path; Q38 seedling quantity/growth interval. Existing item-dependency data remains authoritative for item names, quantities, locations, roles and provenance.

Regression coverage was added for upcoming-state labelling, Q20 fish route, Q25 date conflict, Q31 job gate, Q34 quantity conflict and Q38 garden input/output. The June/July **Plan first** panel is retained. June (390/390) and July (403/403) remain CLOSED. No duplicate database, save schema or inferred personal progress was added.

Still partial: complete 69-quest stage coverage and deep links; story-choice options/effects; Social Link rank-answer coverage and Persona requirements; Marie trigger/recoverability; encounter preparation tied to feasible acquisition/fusion; jobs/invitations/shops/exchanges/TV Shopping stock; exhaustive permanent rewards and last-safe dates. Manual keyboard-only, actual screen-reader and physical-device/touch QA remain outstanding.

---

## June–July quest lifecycle follow-up — 2026-12-05

**Disposition: useful lifecycle evidence consolidated; player-facing readiness remains PARTIAL / NOT PASSED.** See `JUNE_JULY_QUEST_LIFECYCLE_AUDIT.md` for the full June/July Q20–Q38 crosswalk.

The existing quest journal and item research already support practical chains for the June and July requests, including the Q31 material → shop unlock → apprentice exchange → separate uniform purchase chain, Q32 → Q38 fishing/gardening dependency, Q34 material-to-equipment unlock, and Q35's continuation from Q30. The crosswalk distinguishes date-listed availability from acceptance and completion, and keeps quantities, hand-ins and rewards separate.

The important unresolved claims remain Q21/Q22 reward and feeding-count semantics, Q25 and Q32 earliest dates, Q33 floor bands, Q34 hide quantity, Q35 reward label and the later conservative cutoff versus listed availability end. The Q31 job/Okina access gate and Q38 garden growth interval remain source-reported conditions, not direct Switch verification. No new source discovery was performed; the approved pool is exhausted for this pass.

This is a documentation/evidence consolidation only. June (390/390) and July (403/403) remain CLOSED; no formal classifications, aggregates, canonical quest data, UI, tests or save state changed. Existing Daily Plan **Plan first** presentation remains in place. A future implementation should link dated opportunities into the existing Quest Journal and acquisition detail rather than create another database. Story choices, Social Link rank answers, Marie triggers, encounter preparation, practical logistics and exhaustive missables remain separate partial areas. Manual keyboard-only, actual screen-reader and physical-device/touch QA remain outstanding.

---

# December 2011 closure — 2026-12-04

**December is CLOSED for current research purposes, with documented evidence limitations.** The formal research gate and player-facing content-readiness gate are **PASS WITH DOCUMENTED LIMITATIONS**. This is not a claim that every game fact is independently verified on North American Nintendo Switch.

- Formal research: **351/351 applicable date/category rows classified; zero `not_researched`**. The 52 fixed calendar skips remain separately not applicable.
- December classifications: 27 `indexed_unverified`, 218 `verified_no_entry`, 58 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent`, 45 `source_cross_checked`.
- Central coverage: **3,978 cells across 306 reachable dates**; current totals are 471 `not_researched`, 825 `indexed_unverified`, 1,840 `verified_no_entry`, 350 `conditional_entry`, 89 `source_conflict`, 20 `save_dependent`, 383 `source_cross_checked`.
- Player-facing readiness is accepted **with limitations** because researched, source-supported facts and deadlines are surfaced with their conditions/confidence, and every material gap, unresolved disagreement and platform/access caveat is explicitly recorded rather than presented as a verified fact. The remaining incomplete areas are exhaustive date-specific NPC/activity rosters; a complete story-choice walkthrough; full quest lifecycles and item acquisition routes; date-specific ordinary shop inventory; and claim-level IGN comparison where IGN pages remain inaccessible.
- The remaining limitations are not negative findings. No omitted or inaccessible guide entry is treated as proof that an activity, item, shop stock or event is absent. No direct North American Switch date-by-date capture has been established.
- **Manual QA remains OUTSTANDING, not passed:** live mobile/tablet/desktop viewport review, touch interaction, full keyboard traversal and screen-reader testing have not been performed. Automated smoke/CSS assertions are not a substitute. Track this as a separate follow-up, not as a claim of completed manual QA.
- Source pool exhausted for this pass: only the already-registered English-language sources were used; no new source discovery or videos. IGN remains the practical tie-breaker when its relevant page is accessible. Preserve the December 22/23/24 timing distinctions and the Pub Dishwasher gate disagreement.
- No application code, canonical gameplay data, formal classifications, central aggregates, UI, save structures or tests were changed in this closeout. No PR #87 changes, merge, deployment or publication.
- Verified branch head before this documentation closeout: `26afc85f035ae529c5a833c33f965000b32cf1cc`. Actions #2318 (run `47411532703`) succeeded on that exact head. Verify the new final head and its matching automatic Actions run after these documentation commits.

This closes December's current research/readiness work with its evidence limitations visible. It does not authorize the separate player-informed UI/content phase; wait for the user's explicit task/authorization before starting that work.

---

# Inaba Log — Player-Facing Walkthrough Readiness Audit

**Audit date:** 2026-12-03  
**Branch:** `research/full-game-database-foundation`  
**Baseline reviewed:** `39a91c3e80ef5d2daf5c213450153d5183245fc5`  
**UI implementation reviewed:** initial daily priority update plus contextual Social Link, preparation, logistics and state-clarity layer in this branch  
**Scope:** Existing June-onward data owners and current player-facing consumers. This is a walkthrough-readiness assessment, not a reopening of monthly research closure audits.

## Executive finding

The repository already contains meaningful walkthrough material, but it is not yet a complete, fully actionable day-by-day walkthrough. The largest issue is a mixture of partial underlying research and information that was technically present but buried in the daily view.

The daily view now prioritizes visible critical reminders, accepted/collected quest deadlines within seven days, and today's exact school/cooking answers. Where the datebook schedule and save-confirmed branch/rank data align, it also offers expandable next-rank Social Link dialogue references for today's listed candidates. Preparation shortcuts connect to existing Persona/fusion, skill, preparation and combat/enemy references without inventing encounter builds. Book opportunities, shop stock, TV Shopping, exchanges, weather-dependent notes and Fusion Forecast are grouped under expandable daily logistics. Candidate, conditional, save-dependent and past-deadline states are labelled more clearly; completed quests are not presented as outstanding.

These changes improve discoverability and state clarity. They do not complete missing research or imply that schedule candidates are guaranteed.

## Readiness classifications

| Information type | Classification | Evidence and remaining work |
|---|---|---|
| Story conversations and exact choices | **Partial** | Date-specific event notes and some explicit choices exist, including the June 17 campout's stat-gated responses. There is no complete canonical catalogue of story prompts, all options, best answers and effects for June onward. |
| Social Link rank-up answers | **Partial** | `data/social-progression.js` contains 23 progression records, including 20 dialogue records, across a subset of characters, Arcana, ranks and club branches. The UI supports next-rank filtering, stat gates, CP values and matching-Arcana multiplier context. This is not full character/rank coverage; unrecorded ranks must not be presented as having no answers. |
| Marie poems, Velvet Room interactions and dated mini-events | **Partial** | June/July datebooks distinguish Marie's outdoor meeting candidates from Aeon progression and note poem/Velvet Room interactions, including a July 3 poem reference. A complete dated event model with exact trigger, first-visit/fixed-date distinction, prerequisites and recoverability is not established. Keep all optional meeting/hangout content metadata-only. |
| Quest lifecycle | **Partial** | The canonical quest owner contains 69 quest records with unlock date, NPC/location, objective, reward, prerequisite quest IDs, access flags and some deadlines. Some individual audit notes document item sources and multi-stage conditions. The core quest record does not consistently provide every acquisition location, intermediate step, branch, hand-in condition and last-safe date. |
| Persona and skill preparation | **Partial** | Persona profiles, skills, fusion recipes, enemy references and generic curated skill/persona guidance exist. Current preparation is not a complete, evidence-backed recommendation set tied to each mandatory encounter, available acquisition route and the player's confirmed roster. Do not infer inventory or roster. |
| Classroom, cooking, study and daily activities | **Partial overall; indexed answers are ready when present** | The canonical answer set contains 118 records: 51 classroom, 42 exam, 23 cooking and 2 homework entries. June has eight dated classroom/cooking records; July has 17 answer records across classroom, cooking and exams. June and July each have a full datebook record for every calendar date, with weather, time restrictions, event notes and candidate activity lists. These records do not mean every day has a positive answer or every activity is fully researched. |
| Jobs, invitations and outings | **Partial** | June/July datebooks contain daytime/nighttime Social Link candidates, phone invitations, day-off invitations, optional outings, study activities and job-shift candidates. Conditions and route alternatives are retained, but candidates are not guarantees; some dates, route gates and source conflicts remain unresolved. |
| Books, shops, prices and TV Shopping | **Partial** | The app has a 32-book catalogue with dates, prices and some quest/event acquisition notes. Datebook interactions contain selected stock and TV Shopping details. Month audits explicitly retain unverified or disputed shop-stock dates and incomplete item-level inventory. |
| Missables, deadlines and preparation reminders | **Partial** | The app has a milestone list, datebook missable arrays, quest deadlines and save-dependent rescue reminders. These cover important known cases but are not a demonstrated exhaustive audit of every permanent reward, last-safe completion date, invitation prerequisite or missable item across the whole game. |
| Fusion Forecast and daily reference | **Partial** | Forecast entries and datebook references exist, but June 27 retains a Jester/Hunger conflict; July 1 remains indexed/unverified and July 18 retains a terminology conflict. Other useful daily logistics are not consistently complete across all months. |

### Canonical ownership and UI consumers

- `data/daily-life.js`: quest records, school/cooking/exam/homework answers and legacy daily summaries.
- `data/june-calendar.js`, `data/july-calendar.js`: date-specific calendar and daily-life records, candidate schedules, invitations, event notes, forecasts and missables.
- `data/august-september-calendar.js`, `data/october-november-calendar.js`, `data/late-calendar.js` and related research files: later datebook data; their presence is not evidence that the August monthly research closure has been completed.
- `data/social-progression.js` with `app/social-progression.js`: rank-answer and progression references.
- `data/persona-index.js`, `data/persona-skills.js`, `data/persona-fusion.js`, `data/bathhouse.js`: Persona, skill, fusion and dungeon reference data.
- `app/strategist.js`, `app/social-plan.js`, `app/coverage.js` and `index.html`: briefing, progression guidance, coverage reporting and daily/calendar/reference UI.

Reuse these owners. Do not create duplicate catalogues to make a UI panel easier to render.

## UI readiness before and after this update

| Priority layer | Before | After this update |
|---|---|---|
| Critical missables and deadlines | Date-specific suggested checks were visible, but missables and deadline details were mostly collapsed or elsewhere in the app. | Datebook missables are visible as critical reminders. Milestones within the next seven in-game days and accepted/collected quest deadlines within that window are surfaced in a “Do not miss” section. |
| Today's exact answers/actions | School/cooking answers were nested inside a collapsed combined reference section, despite existing answer records. | Today's exact school/cooking answer cards are visible in the datebook before expandable reference sections. Existing fixed event notes and one-time action details remain visible. |
| Preparation | Existing Preparation, Persona, Skills and enemy references are separate destinations; daily actionable preparation remains incomplete. | The Daily Plan now links directly to Preparation, Personas/fusion, Skills and Combat/enemy references. No encounter-specific build or acquisition route is inferred from the date alone. |
| Best use of today's time | Afternoon/evening planning panels and candidate lists already existed. | Preserved. Candidate labels now distinguish conditional/source-conflict/save-dependent states where the indexed status supports it; otherwise they remain explicitly unguaranteed schedule candidates. |
| Useful extras | Invitations, study, jobs, books and Fusion Forecast were largely expandable. | Books, shop stock, TV Shopping, exchanges, weather-dependent notes and Fusion Forecast are grouped under expandable daily logistics. Study, jobs, invitations and outings remain separate expandable sections. |
| Expandable reference | Source confidence and coverage details already existed. | Preserved. Full quest, Persona, enemy, inventory and source references remain in their existing pages. |

## Additional daily priority implementation — 2026-12-03

- **Social Link answer references:** the Daily Plan compares today's daytime/evening schedule candidates with the existing `data/social-progression.js` records. It only surfaces dialogue records that match the candidate character, the tracked next-rank window, the selected Basketball/Music branch where applicable, current encounter/identity confirmation and any indexed story-unlock date. The existing answer renderer preserves stat gates, point values, matching-Arcana context, confidence and source links. Every reference is explicitly labelled as a candidate, not a guaranteed appearance or rank-up. Missing character/rank records remain unknown.
- **Preparation navigation:** the datebook now links to Preparation, Personas/fusion, Skills and Combat/enemy references. These are navigation shortcuts, not new encounter-specific recommendations. The player's roster, level, equipment, inventory and encounter completion remain save-dependent.
- **Daily logistics:** book acquisition opportunities, shop/TV Shopping/exchange notes, weather-dependent opportunities and Fusion Forecast are grouped under an expandable logistics section. Books and stock are not treated as purchased, owned or completed.
- **Quest state:** accepted/collected quests due within seven days are shown from the save. A separate past-listed-deadline reminder appears only for an uncompleted quest with a saved Accepted/Collected/Expired state. Completed quests are suppressed. The reminder tells the player to check in-game status rather than asserting recoverability.
- **Candidate/date state:** schedule rows are no longer presented as guaranteed “Guide candidate” actions. The label distinguishes conditional, source-conflict and save-dependent states when the indexed record supports those labels; otherwise it says the appearance is not guaranteed. Browsed dates earlier than the tracked save date are labelled past/reference-only, while dates inside the seven-day future window are labelled upcoming.

## Updated readiness classifications — data versus presentation

| Information type | Underlying data readiness | Player-facing presentation readiness after this update |
|---|---|---|
| Story conversations and exact choices | **Partial** | **Partial** — existing dated notes remain visible, but there is still no complete prompt/options/effects catalogue. |
| Social Link rank-up answers | **Partial** | **Ready for indexed matches** — candidate-linked next-rank dialogue references are surfaced when identity, rank, branch and date gates align; missing ranks remain unknown. |
| Marie poems and dated mini-events | **Partial** | **Partial** — datebook notes remain visible, but the trigger-stage/recoverability model is incomplete. Optional hangout details remain metadata-only. |
| Quest lifecycle | **Partial** | **Partial** — save-dependent upcoming/past-deadline reminders are clearer, but acquisition-to-hand-in steps remain incomplete. |
| Persona/skill preparation | **Partial** | **Partial** — contextual navigation is available, but no unsupported encounter-specific recommendation or acquisition route is supplied. |
| Daily logistics | **Partial** | **Ready for indexed records** — existing book, shop, TV Shopping, exchange, weather and forecast notes are grouped and discoverable; missing stock/details remain research gaps. |
| Jobs, invitations and outings | **Partial** | **Partial** — existing candidate sections remain expandable and explicitly conditional; invitation receipt/acceptance and availability gaps remain. |
| Missables and deadlines | **Partial** | **Partial** — critical reminders and save-dependent quest deadlines are prioritized, but the full-game missable sweep is not proven exhaustive. |

These presentation improvements do not promote any underlying data classification to verified or complete. The full research backlog remains open where listed above.

## Safeguards

- The seven-day future-detail boundary remains based on the tracked save date. Upcoming critical reminders are filtered through the same boundary.
- The daily view does not mark a quest accepted, a book owned/purchased/read, a job accepted, an outing available, or an activity completed. Overdue quest reminders use the tracked save and suppress completed quests.
- Upcoming quest deadline reminders are personalized only to quests marked Accepted or Collected in the user's save. Past-listed-deadline reminders are also save-dependent and exclude completed quests; recoverability is not inferred.
- Optional hangouts and outings remain metadata-only. No dialogue, scene descriptions, character reactions, actions or narrative outcomes are surfaced.
- Character-specific identity and encounter gates continue to use the existing confirmation safeguards.
- The localStorage key and save schema are unchanged.
- April and May are outside this audit and remain untouched.
- June and July closure records and aggregate research classifications remain unchanged. This audit does not reopen either month.
- August research has not been started or closed by this UI task. Existing later-month datebook data is not a substitute for the monthly closure workflow.
- PR #87 remains separate, open as a draft and untouched. The UI-only changes were published through PR #88, merged as `cb882a6d789aaec9bcb0e4b55504f15826ddf06e`; the final Pages deployment #135 [run 47150526210](https://github.com/smudge3000/p0gger0n1/actions/runs/47150526210) deployed main SHA `e884562e3ed4f23d74eaf7c94283e095faf6cafb` successfully. The accumulated research branch was not merged wholesale.

## Remaining research backlog

1. Build a source-backed story-choice catalogue with exact prompts, options, best answers and known effects.
2. Expand Social Link dialogue coverage to every relevant character/rank/branch, recording gaps as unknown rather than silently omitting them.
3. Reconcile Marie poem/Velvet Room dates and trigger stages separately from outdoor Aeon meeting candidates.
4. Expand quest records into complete acquisition-to-hand-in lifecycles where sources support each step.
5. Tie mandatory encounter preparation to explicit encounter confirmation, documented enemy mechanics and feasible Persona/skill acquisition.
6. Reconcile dated book, shop and TV Shopping inventory/prices and preserve unresolved source/platform differences.
7. Complete the missable/reward/deadline sweep and daily logistics review without treating source omissions as verified no-entry.
8. Continue the player-facing readiness gate for each future month only after its research data has been reconciled and closed.

## Verification note

The implementation is accompanied by smoke assertions for June 8 exact answers, the July 15 invitation window, contextual preparation links, July 3 TV Shopping/logistics, June 3 weather-dependent notes, save-dependent overdue/completed quest behavior, and candidate-matched Social Link answer references. Research branch code checkpoint `0498c3b16bd7f3642433598496294ba3d977e0b7` passed smoke #1915 [run 47148509038](https://github.com/smudge3000/p0gger0n1/actions/runs/47148509038), 947/947. The isolated publication PR #88 passed #1918, 780/780; final main SHA `e884562e3ed4f23d74eaf7c94283e095faf6cafb` passed #1921, 780/780, and Pages deployment #135 succeeded. Static responsive/focus assertions passed, but no manual browser/device visual QA was performed.


## August 2011 player-facing readiness review — 2026-12-03

**Review status: PARTIAL — readiness gate not passed.** The August 13-category research closure is complete (31 dates × 13 categories = 403 cells; zero applicable not-researched cells), but that is not equivalent to a walkthrough-ready month. Do not begin September until the August readiness blockers below are resolved. This review does not reopen or change the 13-category closure record.

### Research/data readiness

| Required information | Status | August finding |
|---|---|---|
| Critical deadlines and missables | Partial | Void Quest deadline (Aug 12), conditional O-Cha Way reward (Aug 10), festival/save-dependent choices (Aug 20–21), Divine Way source conflict (Aug 21), and summer-homework deadline (Aug 29) are recorded. The Divine Way route remains disputed. |
| Story prompts and exact answers | Partial | Nanako homework answers are canonical for Aug 26 (No), Aug 28 (Male) and Aug 29 (It stopped raining by then). The post-Void Quest omelette answer is recorded as an event-triggered prompt, not a fixed Aug 2 date. Not every August story prompt/choice and effect has a complete option-level record. |
| Social Link rank-up answers | Partial | Existing answer references and candidate lists are available, but there is no exhaustive August date × character × rank × route answer overlay. Ordinary availability is not a guaranteed rank-up. |
| Marie poems and mini-events | Partial | The poem is a first Velvet Room entry of the month trigger, not a fixed Aug 1 or Aug 8 event. Guides list both dates depending on route/first visit. Marie daytime availability is Aug 3, 7, 10, 13, 14, 24 and 28. The Velvet Room Speak to dwellers interaction is documented separately from outdoor Aeon candidates. |
| Quest lifecycle and walkthrough steps | Partial | Quests 36, 39 and 40 now have giver, prerequisites, requested item, source location, hand-in and reward. Quest 36's floor range remains disputed. A complete audit of every August-active quest against the canonical quest owner and daily UI consumer is still required. |
| Encounter preparation | Missing | An August-specific, evidence-backed Void Quest / Shadow Mitsuo preparation card is not complete. The daily plan does not yet connect enemy mechanics, useful Personas/skills, acquisition/fusion routes and protagonist-level constraints in one actionable preparation record. |
| Daily activities and logistics | Partial | Weather, study, hangout candidates, phone/day-off invitation stages, outings, books, shop additions, Tanaka offers, Fusion Forecast and conditional job shifts are classified. Some stock dates remain indexed/unverified; Aug 9 vending refill is a source conflict. |
| Source confidence and platform limits | Ready | North American Switch remains the target; XBSX/Vita/PC/PS4 and Japanese guidebook/community evidence remain labelled supplementary. Neoseeker's 31 daily references remain indexed/unverified at full candidate-roster level. |
| Spoiler and save-state safeguards | Ready | Seven-day future-detail boundary retained. Optional hangouts/outings remain metadata-only. No player inventory, acceptance, purchase or completion state is inferred. |

### Marie-specific August notes

- **Poem:** trigger on the first Velvet Room entry during August. GameFAQs' XBSX-labelled walkthrough lists Aug 1; Neoseeker lists Aug 8; a separate guide explains the first-entry-of-month trigger. Treat these as route/date examples, not two separate poems.
- **Outdoor availability:** Aug 3, 7, 10, 13, 14, 24 and 28. If Marie is inside the Velvet Room, use Speak to dwellers and talk to her to bring her outside. This does not guarantee a rank-up.
- No poem text, optional hangout scene, dialogue, action, reaction or narrative outcome is recorded.

### Quest lifecycle additions

- **Quest 40 — Acquire Some Fashionable Dishes:** Aug 9; requires Quest 34; accept from the Avid Reader outside Yomenaido; collect three Fashionable Dishes from Sky Balance in Marukyu Striptease 9F–10F; return them to the Avid Reader; reward Picross Rules! and ¥10,000. Do not sell the materials to Daidara. QuestCompendium's alternate Secret Laboratory/Elegant Turkey route is excluded as inconsistent with Golden-specific sources.
- **Quest 36 — Carbon Copy, Part 2:** Aug 22; requires Quest 35; accept from the Younger Twin at Samegawa Riverbank; obtain a Leaf Pochette from Blind Cupid in Void Quest; return it for 3 Macca Leaf. Sources differ between 2F–4F and 3F–4F. Complete before Nov 17.
- **Quest 39 — Acquire an Eternal Lamp:** Aug 22; accept from the Old Man at Samegawa Flood Plain; obtain an Eternal Lamp from Amenti Raven in Void Quest 3F–4F; return it for ¥30,000.

### Player-facing presentation readiness

The Player-Facing Walkthrough Priority Layer remains the already-published **v0.8.25** implementation from UI-only PR #88. This August research task did not repeat or change that UI work. The new datebook notes provide more actionable book, shop, Tanaka, Marie, quest and homework detail to the existing daily-plan consumer, but the Today view does not yet present all August critical preparation and answer information in one consistently prioritized flow.

No manual browser/device visual QA was performed in this research batch. Automated smoke tests are the verification evidence; they do not substitute for manual visual QA.

### Gate and next work

**August research closure:** passed at the evidence-limited standard.

**August player-facing readiness:** not passed. September is blocked.

The next chat must be a narrowly scoped **August readiness-only follow-up**, not another 13-category monthly audit. Resolve, in order:

1. Build and source-check the Void Quest / Shadow Mitsuo preparation record (enemy mechanics, weaknesses/resistances, useful skills, Persona options, fusion/acquisition route and level feasibility).
2. Complete the August story-choice and Social Link rank-up answer overlay: exact prompts/options/best answers/effects, Arcana Persona assumptions, stat gates, club/route variants and rank prerequisites. Keep optional hangouts/outings metadata-only.
3. Reconcile every August-active quest in the canonical quest owner and connect acquisition → item source → hand-in → reward → deadline to the daily plan.
4. Ensure Marie poem/mini-event, bookstore, shop, Tanaka and forecast details are surfaced at the correct priority without duplicating catalogues.
5. Re-run the full smoke suite and the seven-day spoiler/save-state regressions. Do not start September unless the readiness gate passes.

April and May remain strictly skipped; June and July remain closed and unchanged. PR #87 remains separate and untouched. No merge, deployment, save-schema or localStorage changes were made.


## August 2011 readiness-only follow-up — 2026-12-03

**Status: IMPROVED, BUT GATE NOT PASSED.** The 403-cell monthly closure remains untouched. This follow-up resolves the encounter-preparation gap to an actionable, source-labelled level and improves the active-quest and story-choice records. It does not authorize September.

### 1. Void Quest preparation — actionable, evidence-limited

The August 1 datebook now carries a preparation checklist and the August 12 datebook carries the hard rescue deadline. The checklist covers:

- Entry / boss level guidance (38–40 entry; approximately 45 for the boss; an XBSX route recommends 47–50).
- Chapter 7 Killing Hand / summoned Almighty Hand and Ice weakness.
- Shell break, All-Out Attack, Whisper / Chant / Prayer rebuild and interruption window.
- Red / White / Blue / Green Wall elemental telegraphs and guarding party weaknesses.
- Fear threat sequence (Stagnant Air → Evil Touch/Evil Smile → Ghastly Wail), two-actions-per-turn and Megidola; Yukiko's 6-SP Me Patra, additional ailment cures and Bravery Vessel (1F/6F rare chest or 5 Brave Lumber / ¥18,000 Daidara route).
- Optional Black Frost special fusion (Jack Frost, Pyro Jack, King Frost, Pixie, Ghoul), level 38 base, Fire/Ice drain, Dark repel, Bufula/Ice Boost and Mind Charge at 40.
- Alternative source-specific party suggestions: Kanji/Yukiko/Yosuke versus the XBSX route's Teddie/Chie/Yukiko.

The encounter has no documented Fire/Ice/Electric/Wind weakness; Light and Dark are null. Shadow Mitsuo is Lv45 / 4,000 HP; Mitsuo the Hero is Lv45 / 1,400 HP. Physical affinity conflicts between MTWildwood and Megami Tensei Wiki/Fandom; some tables also mark Almighty reduced. Titan's Resist Fear (Lv19) and Yatagarasu's Null Fear (Lv43) are optional Persona-based protection routes. Exact recommended level remains advisory. Black Frost is optional and does not solve Fear. No player roster, inventory, party level or equipment is assumed.

**Classification:** actionable reference is now present in the Daily Plan; target-platform confidence remains supplementary because no direct North American Switch capture was available.

### 2. August story choices and Social Link answers — partial

New datebook answer notes:
- August 20: Nanako's festival response and Rise's festival response, with the answer and point effects listed by the XBSX guide.

Already-canonical and already-consumed homework answers remain August 26 (No), August 28 (Male) and August 29 (It stopped raining by then). They were not duplicated.

**Still blocking:** `data/social-progression.js` remains a selected subset rather than exhaustive August character × rank × club-branch answer coverage. The datebook's rank-up candidates do not guarantee an actual rank-up. Exact prompts/options/effects, matching-Arcana assumptions, stat gates and route variants are still unavailable for multiple August candidates. August 21 festival-date, August 23 beach-date and August 30 phone-invitation dialogue remains metadata-only and is not exposed. The post-Void Quest omelette prompt is trigger-based and is not yet surfaced as a save-aware daily-plan answer. The XBSX guide remains supplementary and cannot establish direct Switch coverage.

### 3. August-active quest lifecycles — improved, not fully closed

The existing `data/daily-life.js` quest owner now has expanded lifecycle details for Q5, Q27, Q29–Q40. Q29 and Q32 are included as carryover requests that may remain open into August; Q32 is also the prerequisite for Q38. Existing Q36/Q39/Q40 records remain. Important disagreements are explicit:

- Q5: July 26 availability versus before-August-31 completion.
- Q30/Q35/Q36: November cutoff dates differ; November 16 remains a conservative target, not a universal confirmed cutoff.
- Q33: Silver Dice floor bands differ.
- Q34: five versus ten Thick Hides.
- Q36: Blind Cupid floor bands differ.
- Q37: rare-chest route is retained; secondary purchase claims are not treated as confirmed.
- Q38: Q32 prerequisite and garden growth sequence are now explicit.

The August datebook directly displays Q36/Q39/Q40 acquisition-to-hand-in steps. Q5, Q27, Q29–Q38 are available through the canonical quest journal with expanded source/condition notes. Their reminders are save-dependent; not every older request has a date-specific Daily Plan reminder on every August date. Q29/Q32 may remain open carryovers and are not assumed complete. The quest owner does not claim a universal last-safe date where sources do not supply one.

### 4. Daily-plan presentation

- August 1: encounter preparation, Marie first-entry poem and Monday vending restock are visible.
- August 12: the Void Quest hard deadline is elevated into critical reminders.
- August 20: source-attributed fixed-story answer notes are visible in the datebook. August 21 festival-date, August 23 beach-date and August 30 phone-invitation opportunities remain metadata-only; no dialogue or outcomes are shown.
- August 26/28/29: existing homework answer cards remain connected to the canonical answer owner.
- August 22: Q36/Q39, Tanaka and Croco Fur details remain surfaced.
- Optional hangouts/outings remain metadata-only.
- The existing datebook consumer continues to enforce the seven-day future-detail boundary. No new save fields or UI redesign were added.

### Gate decision

| Gate | Result |
|---|---|
| Evidence-backed Void Quest preparation | Actionable, source-limited |
| August story-choice coverage | Partial |
| August Social Link rank-up answers | Partial |
| Active quest lifecycle reconciliation | Improved, residual source/date gaps |
| Daily-plan priority and source labels | Improved |
| Seven-day spoiler boundary | Preserved |
| Optional hangout/outing metadata-only rule | Preserved |
| Full smoke suite | Pending exact-head CI |

**August player-facing readiness remains NOT PASSED. September remains blocked.** Do not relabel this as complete until the remaining answer overlay and quest-to-daily-plan integration gaps are resolved. The monthly 403-cell research closure and aggregate classifications are not changed by this follow-up.


## August readiness follow-up — conditional answer and active-quest presentation (2026-12-03)

The post-Void Quest omelette answer is now owned by `socialProgressionTriggeredAnswers` in `data/social-progression.js`. Its trigger is the actual Void Quest clear, not a fixed calendar date. The Daily Plan presents it as a conditional reference during the August 1–12 rescue window and explicitly instructs the player to use it only when the game presents the prompt. The four answer labels and relative outcomes are recorded; the best answer is Asian American, soy flavored (+2 base / +3 with a matching Justice Persona). The other options' exact point values are not inferred. Platform evidence remains supplementary rather than direct North American Switch capture.

The Daily Plan now includes a save-aware accordion for accepted/collected August-active quests Q5, Q27 and Q29–Q40, displaying giver/return location, acquisition/action, prerequisites, reward, deadline and source notes. Q29/Q32 remain carryover requests whose state is read from the player's save; Q32 remains a prerequisite for Q38. This does not assume a request was accepted or completed from its availability date.

**Gate remains NOT PASSED.** The Social Link answer owner is still a selected subset, the fixed August story-answer overlay is not exhaustive, and the remaining active-quest/source reconciliation and full readiness regression still need review. No September work is authorized.


### Exact-head verification status — 2026-12-03

The latest branch head is `61164cfabcb579e3d732f7563eb01941bbf59e00`. New regression assertions were added for the trigger-aware answer, the August window, the seven-day boundary and accepted/collected quest rendering. No exact-head Actions run is currently available. The last confirmed run is #1964 (978/978) on parent `909297771ba261ac33ab8255249fb3df702fe9ab`; it does not verify these latest changes. Full smoke verification remains pending, so the readiness gate cannot pass yet.


## CI failure diagnosis and correction — 2026-12-03

Actions run #1967 on the prior readiness commit failed in the newly added post-Void Quest answer rendering. The Daily Plan referenced `socialProgressionSources`, while the canonical source map is named `socialPlanSources`. This caused a runtime TypeError when the Daily Plan attempted to render the source links. The reference has been corrected to the actual source-map owner. Exact-head smoke verification is required after this correction; August remains NOT PASSED.


## August Social Link answer candidate audit — 2026-12-03

The route-specific XBSX Social Activities Breakdown provides these August rank-up candidates: Temperance 6→7 (Aug 1), Star 3→4 (Aug 2), Magician 4→5 (Aug 4), Lovers 1→2 (Aug 7), Lovers 2→3 (Aug 9), Justice 6→7 (Aug 11), Lovers 3→4 (Aug 13), Death 1→2 (Aug 14), Magician 5→6 (Aug 22), Emperor 3→4 (Aug 24), Lovers 4→5 (Aug 26), and Lovers 5→6 (Aug 28). This is a candidate route schedule, not guaranteed daily availability or Switch capture.

Current answer-owner coverage matches Magician 4→5 and 5→6. The other transitions are not yet represented by corresponding selectable-answer records. Their progression type and prerequisites need individual verification before answers can be added. **Social Link answer coverage remains NOT COMPLETE.**


## August rank-up answer expansion — 2026-12-03

The TenSquare3 XBSX sample-route roster's missing selectable-answer candidates have now been added to the canonical owner: five Rise/Lovers transitions, Kanji/Emperor 3→4, Nanako/Justice 6→7, Hisano/Death 1→2 and Eri/Temperance 6→7. Teddie/Star 3→4 is classified separately as automatic dungeon-clear progression, not an optional hangout or answer-optimization event. Base CP and the 1.51x matching-Arcana multiplier are kept distinct.

The candidate schedule and answer guide are both XBSX sources, not direct North American Switch captures. The source's August 9 Lovers 2→3 date conflicts with its own stated Fri/Sat/Sun Lovers availability and is explicitly marked conditional. The route-specific 12-date roster now has corresponding owner records, but the full datebook candidate roster and alternate club-route reconciliation are still open.


## Current August readiness checkpoint — 2026-12-03

**Readiness gate: NOT PASSED. September remains blocked.**

The current answer-owner expansion is committed at `175d3944faa5e9faf850ec0312c6b7421033ed8d`. Exact-head GitHub Actions run **#1973** passed **986/986** on that commit: https://github.com/smudge3000/p0gger0n1/actions/runs/47177602213.

The XBSX route-schedule sample's 12 August rank-up/story transitions now have matching canonical records: the two existing Magician records plus Rise/Lovers 1→2 through 5→6, Kanji/Emperor 3→4, Nanako/Justice 6→7, Hisano/Death 1→2, Eri/Temperance 6→7, and Teddie/Star 3→4 as automatic dungeon-clear progression. The August 9 Lovers 2→3 schedule/weekly-availability disagreement remains explicitly conditional. This is not proof that every datebook candidate or alternate club route has been reconciled, and the source guide is XBSX rather than direct North American Switch capture.

The trigger-aware post-dungeon omelette card and save-aware accepted/collected quest lifecycle accordion are integrated. The smoke suite verifies the trigger window, seven-day boundary, answer rendering under identity-confirmed test state, and accepted/collected quest rendering. Existing August regression checks also cover the Void Quest deadline/preparation, Marie's first-entry poem, fixed August 20 note, homework answers, quest-owner records, books/shop stock, Fusion Forecast, jobs, weather, optional-outing metadata-only safeguards and the seven-day boundary.

**Remaining blockers:** exhaustive reconciliation of the full August datebook Social Link candidate roster and alternate club/cultural routes; complete evidence/platform cross-check for all newly added rank-up records; final quest-by-quest acquisition/retention/hand-in and journal presentation review across Q5, Q27 and Q29–Q40; and manual visual/accessibility review of the Daily Plan. The quest lifecycle UI currently only expands requests whose save status is Accepted or Collected; it does not infer acceptance from unlock dates.

August's 403-cell research closure remains untouched. April/May remain skipped; June/July remain closed. September has not been started. PR #87 remains open and untouched. No merge, deployment, localStorage key, save-schema or personal-progress-default change was made. The v0.8.25 UI layer was not repeated. No manual visual QA was performed.

This status section is a documentation-only follow-up to the verified code/test commit above. The new documentation commit still requires its own exact-head Actions check before the final report.


## August 2011 player-facing readiness gate — PASS with documented evidence limits (2026-12-03)

**The separate August walkthrough-readiness gate is passed. September is now the next eligible month.** This is a player-facing readiness decision, not a reopening or alteration of August's 403-cell monthly research closure.

### Social Link candidates and answers

- Reconciled the 31-date August Neoseeker Arcana-only candidate index against TenSquare3's XBSX-labelled Social Activities Breakdown route schedule.
- The route schedule lists 12 August progression transitions: 11 selectable rank-up dialogue events and Teddie's Star 3→4 automatic Void Quest-clear progression.
- All 11 selectable transitions have complete answer records in `data/social-progression.js`; the automatic Star transition is classified separately and has no invented dialogue answers.
- `data/august-social-link-readiness-audit.js` records the full 17-Arcana datebook candidate union, the 11 other candidate-only Arcana with no August rank-up in the consulted route, each supported rank-up date/slot, prerequisites/stat gates, matching-Arcana assumption and source/platform caveat.
- Strength remains two distinct routes (Kou/Basketball and Daisuke/Football); Sun remains Ayane/Music versus Yumi/Drama. The XBSX guide says each pair shares availability but has different rank-up answer scripts. Neither branch has a dated August rank-up in the consulted sample route, so no August branch-specific answer set is invented.
- August 9 Rise/Lovers 2→3 remains explicitly conditional because the route breakdown's Tuesday date conflicts with the same guide's Friday/Saturday/Sunday weekly availability.
- The answer owner keeps base CP separate from the guide's 1.51x matching-Arcana multiplier. Rise 5→6's Understanding rank 5 condition remains attached to the relevant answer option.

### Fixed story, quests and Daily Plan

- August 20 festival answer notes remain intact. Nanako homework answers remain August 26 (No), August 28 (Male) and August 29 (It stopped raining by then).
- Nanako's omelette answer remains triggered by clearing Void Quest, not a fabricated fixed date. Its conditional Daily Plan card preserves all four options and only the source-supported best-answer relationship result.
- August 21 festival-date, August 23 beach-date and August 30 phone-invitation content remains metadata-only. No optional scene, dialogue, choice, action, reaction or outcome is exposed.
- Q5, Q27 and Q29–Q40 have lifecycle details in the canonical quest owner. The save-aware Daily Plan accordion displays only Accepted/Collected requests, never infers acceptance from unlock dates, and includes giver/return location, acquisition/action, prerequisite, reward, deadline and source notes.
- Q5's August 31 completion target versus July 26 availability conflict remains explicit. Q30/Q35/Q36 retain November 16 as a conservative target rather than a universal cutoff. Q33 Silver Dice floors, Q34 five-versus-ten Thick Hides, Q36 Blind Cupid floors, Q37 rare-chest/purchase claims and Q38's Q32 prerequisite remain documented. Q29/Q32 remain possible carryovers.
- Q39 and Q40 now explicitly state item retention, return-to-giver and reward steps.
- The Daily Plan surfaces August 12's rescue deadline and preparation, Marie's first Velvet Room entry poem trigger, fixed story/homework answers, accepted quest steps, books/shop stock, Tanaka windows, Fusion Forecast detail/status/source conflicts, conditional job shifts, weather notes, invitations and missables. Fusion Forecast content is read from the date-specific calendar coverage audit rather than being silently absent when the datebook record lacks a direct forecast field.
- August 2's Samael effect disagreement and August 6's Null Enervate/Null Exhaust disagreement remain visible. Thirteen source-scoped no-forecast dates are labelled as such rather than inferred from missing data.

### Presentation/accessibility and evidence limitations

A manual source-level UI/accessibility review confirmed that the additions use native `details/summary` disclosure, visible text labels, existing focus-visible styles for keyboard-operable controls, responsive mobile breakpoints, and the existing compact Daily Plan layout. Regression coverage checks the actual generated Daily Plan markup for the key August reminders and the seven-day spoiler boundary. No separate rendered-device screenshot or live-browser visual QA was captured because the research branch was not deployed; no deployment was authorized.

The research remains evidence-limited: Neoseeker's August page is indexed but direct retrieval is blocked; the Social Activities Breakdown and rank-up answer table are XBSX-labelled shared Golden sources; the Golden Calendar is Japanese guidebook-derived; and no direct North American Switch capture was available. These limitations are explicit and do not get promoted to direct platform verification.

### Verification and protected boundaries

The exact final branch head and its matching GitHub Actions smoke run are recorded in the current chat's final checkpoint and must be kept synchronized here before any later history edit. The August 403-cell closure file is untouched. April/May remain skipped; June/July remain closed. PR #87 remains untouched. No merge/deployment, save-schema/localStorage-key/personal-progress-default change or v0.8.25 UI redesign was made. September research has not been started in this update; it is now eligible as the next chronological month.


## October 2011 player-facing readiness gate — PASS with documented evidence limits (2026-12-03)

**Scope:** October's existing Daily Plan and Guide coverage consumers, datebook data, answer owners, logistics and the 13-category monthly coverage audit. This is a player-facing usability/readiness review, not a claim that every optional activity or route-specific candidate is exhaustively documented.

### Ready for daily use

- All 31 October datebook records are present. The daily view retains the actual free-time slots, weather, fixed schedule restrictions and date-specific candidate lists.
- October's 403 date/category classifications are reconciled to the central coverage grid. Source-scoped no-entry findings are distinguished from indexed/unverified, conditional and conflicting evidence.
- Dated classroom, exam and cooking answer records remain in the canonical answer owner and are surfaced separately from optional activity metadata.
- Date-specific missable reminders, supported quest lifecycle details, books, shop/TV Shopping entries, Fusion Forecast and job candidates are surfaced through existing daily logistics sections with conditional and save-dependent labels.
- Job schedules remain candidates until the player has accepted the job and the actual stat/weather/free-time requirements are met.
- Optional phone, day-off, evening and outing records remain metadata-only. No scenes, dialogue, character actions or narrative outcomes are exposed.
- The actual daytime/evening slot reconciliation is kept separate from weekday/weather rule candidates. Unavailable and home-only slots are not presented as actionable appointments.

### Evidence limits retained in the player-facing view

- Ordinary Social Link candidate rosters are not exhaustive. A missing candidate is not presented as proof of no availability.
- Social Link dialogue/answer coverage remains partial outside the exact records already indexed.
- Some invitation trigger dates, book chronology, missable prerequisites and shop broadcast dates remain source conflicts or conditional entries.
- Daily item-level inventory for some shops is not complete; stock, purchase, delivery and acquisition remain separate states.
- The sources are guidebook-derived, selected-route or indexed walkthrough evidence. No direct North American Nintendo Switch capture is claimed.
- These limitations are visible and are not converted into universal negative claims.

### Gate decision

**PASS for October's player-facing Daily Plan readiness gate, with the evidence limits above retained.** This is not a claim that the project is an exhaustive linear walkthrough. Exact-head smoke #2056 passed **1,039/1,039** on closure commit `9b595fd3fcabf773c104475ceb33e86da94956f3` ([run #2056]). November is now the active research month; its separate player-facing readiness gate has not yet been audited or passed.
## November 2011 preliminary player-facing data-readiness checkpoint — 2026-12-03

**Status: NOT AUDITED / NOT PASSED.** The November date-level source reconciliation is now documented, but no November-specific player-facing readiness review has been performed. The existing data provides a useful starting point, not a complete walkthrough:

- All 30 November datebook records and date-specific Neoseeker day/night candidate lists are indexed, but Neoseeker is PC-labelled/indexed-only and the lists are not exhaustive or direct Switch evidence.
- Classroom/cooking answer records exist for November 1, 4, 7, 11, 17, 22, 24, 25 and 26; final-exam answers exist for November 28–30. The November 1 classroom answer is reconciled to Geometric shapes; the older Zoel entry is retained as a legacy source-quality caveat.
- Quest records 54–59 exist, but the reward/prerequisite conflicts and full item-acquisition/hand-in lifecycle are not all player-facing-ready. In particular, Quest 57's current canonical reward label remains Assault Signal while the stronger English-source reading is Fire Signal; this is a research finding only and must not be edited here during Phase 1.
- Books, Tanaka offers, Fusion Forecast, selected-route job examples and optional-activity metadata exist, but ordinary shop inventory snapshots are incomplete, the November 27 TV offer is not itemized, and selected-route shifts/candidates are not guarantees.
- Phone calls, room-entry triggers, Day invites, optional visits and evening hangouts remain separate conditional/save-dependent metadata. No optional scene content may be shown.
- The current daily weather values are not fully cross-checked by the active English source set; the Japanese-guidebook-derived three-period weather is excluded from this pass.

The readiness audit must still inspect the underlying datebook/quest/answer/logistics consumers, classify information as ready, present-but-buried, partial, missing or source-scoped, and check the seven-day spoiler boundary. Do not claim readiness or change UI/canonical data during Phase 1.



## November 2011 Phase 2 player-facing readiness review — in progress (2026-12-03)

**Status: IN PROGRESS / NOT PASSED.** Phase 2 has added explicit classifications for all 390 November date/category cells and connected them to the central coverage function. The classifications remain conservative: non-exhaustive candidate indexes are not treated as proof of absence, and platform-specific sources are not presented as Switch capture.

- **Answers:** canonical classroom/cooking entries cover Nov1, 4, 7, 11, 17, 22, 24, 25 and 26; exam answers cover Nov28–30. Nov1 classroom answer is Geometric shapes. The older Zoel wording remains a provenance caveat.
- **Quest lifecycle:** Q54's player-facing objective now names the three-Steak-Skewer repeated-feeding sequence. Q55 retains Quest47 only as a provisional tracker value because Quest42 versus Quest47 remains unresolved. Q56 uses Quest2 as the stronger supported prerequisite; Q58 uses Quest33. Q57 retains Assault Signal x3, supported by the latest registered English Steam Community quest table, while contrary Fire Signal wording remains visible. Do not assert item-name equivalence.
- **Deadlines:** keep the conservative Nov16 final-safe date for the time-limited quest group and the Nov20 Heaven rescue deadline prominent. Request appearance, acceptance, progress and completion remain distinct.
- **Books, shopping and jobs:** book acquisition/ownership/reading remain distinct; Tanaka's itemized offers are Nov6/13/20, while Nov27 is programme-viewing only with no item pair. Selected-route job examples now surface in the Daily Plan as conditional candidates: Daycare Assistant (Nov7/25), Hospital Janitor (Nov9/11/18/23), Tutor (Nov12/17/20/24/26), and an unitemized Nov15 route example. The Nov20 Tutor date conflicts with the general weekly schedule; all entries retain job-acceptance, stat, weather, free-slot and story-condition caveats. No accepted job or completed shift is inferred.
- **Optional activities:** phone calls, invitation triggers, Day Invites, Nanako visits, rides and evening hangouts remain metadata-only and save/route dependent. No event content is exposed.
- **Weather and walkthrough rosters:** current three-period weather is not fully corroborated by the active English source set; Neoseeker remains PC-labelled/indexed-only, TenSquare3 XBSX-labelled selected-route, Zoel Vita, and RPG Site/Steam Community platform-unspecified. None is direct Switch capture.

The 390-cell live-grid equality regression now passes. Remaining gate work: complete the final review of Daily Plan and quest consumers for all November-critical data, verify the seven-day reveal boundary and conditional-state labels, confirm aggregate documentation matches the latest job-shift integration, and pass exact-head Actions smoke verification. Do not unblock December before all gates pass.


## November 2011 player-facing readiness gate — PASS with documented evidence limits (2026-12-03)

**Status: PASS.** The separate player-facing review has inspected the November Daily Plan, datebook and relevant canonical data consumers. The 390 explicit date/category classifications reconcile to the live coverage grid; this gate assesses whether the player-facing surfaces communicate the critical available information accurately without overstating source certainty.

- **Daily answers:** November 1 surfaces the classroom answer (Geometric shapes) and boxed-lunch answer (California rolls); the remaining classroom dates and November 28–30 exam answers remain in the canonical answer owner and are reachable through the Answer Finder.
- **Quest lifecycle and deadlines:** Quest 54's access, acceptance and repeated-feeding stages remain distinct. Quest 55's Quest 42/Quest 47 prerequisite conflict remains explicit, with Quest 47 only provisional in the tracker. Quest 56 uses Quest 2 as the stronger supported prerequisite; Quest 58 uses Quest 33. Quest 57 retains Assault Signal x3 and exposes contrary Fire Signal x3 wording without claiming equivalence. The conservative November 16 cutoff for Quests 30, 35, 36, 43 and 52 and the November 20 Heaven rescue deadline are surfaced separately.
- **Books and shopping:** November 1's The Final Lesson and World Class Bugs are presented as acquisition opportunities, not proof of purchase. Croco Fur is distinct from Tanaka stock. The November 6, 13 and 20 Tanaka offer pairs and one-combo limit are surfaced; November 27 programme viewing is separated from the unitemized offer table.
- **Jobs:** selected-route Daycare Assistant, Hospital Janitor and Tutor examples are surfaced as conditional candidates with job acceptance, stat, weather, schedule and free-slot caveats. No job acceptance or completed shift is inferred.
- **Optional activities:** phone calls, invitation triggers, Day Invites, Nanako visits, rides and evening hangouts remain metadata-only. No scenes, dialogue, actions, reactions or outcomes are exposed.
- **Spoilers:** the seven-day future-detail boundary is preserved. The November 1 answer regression now checks visibility at exactly seven days and suppression at eight days.
- **Evidence limits:** no direct North American Switch capture is established. Neoseeker remains PC-labelled/indexed-only, TenSquare3 XBSX-labelled selected-route, Zoel Vita, and RPG Site/SteamSolo platform-unspecified. Weather corroboration, exhaustive ordinary shop inventories, and exhaustive Social Link candidate rosters remain incomplete and are labelled as such.

This PASS is not a claim that November is an exhaustive linear walkthrough or that every source-scoped candidate is guaranteed on every save. The monthly closure gate still requires passing regression tests and a successful Actions result on the exact final branch head.


## December 2011 player-facing walkthrough readiness review — IN PROGRESS (2026-12-04)

**Status: NOT PASSED.** This review is separate from the December 351-row formal classification and central coverage integration. It inventories the existing canonical data and current Daily Plan consumers; it does not infer personal save state or claim direct North American Switch verification.

### Executive finding

The current Daily Plan has no December datebook records. `dailyPlanRecord(date)` returns records only through November. December dates therefore enter the generic partial-daybook branch, which shows broad weather/time availability but returns before rendering the date-specific answer cards, milestones, missables, invitation metadata, job candidates, Fusion Forecast detail, source-confidence rows and 13-category coverage audit. The separate Answers and reference pages remain accessible, but the information is not surfaced in the relevant December day view.

The existing `late-calendar.js` contains December schedule flags and rank-choice references. Those values trace to the Japanese-guidebook-derived Golden Calendar and are not active English-source verification. Do not present those time-slot or weather values as verified Switch facts. The research-only `late-calendar-research.js` is not loaded by the player app and contains mixed-source material, including excluded Japanese-guidebook-derived claims. Use the formal December audit and its explicitly registered English-source limits as the integration boundary.

### Readiness inventory

| Required feature | Finding | Evidence / limitation |
|---|---|---|
| Critical deadlines and missables | **Partial / present but buried** | The global milestone list includes Dec3 and Dec5 save reminders and the Dec24 absolute dungeon deadline. It does not yet surface the Dec22 conservative Christmas-event cutoff or the separate Dec23 route/Marie prerequisite checkpoint. December's formal audit retains the three distinct date meanings and the Dec23/24 destination conflict. The Daily Plan currently skips its date-specific renderer for December. |
| Classroom and exam answers | **Ready in data; present but buried in the Daily Plan** | Canonical answer records exist for Dec1–3, Dec9, Dec10, Dec17 and Dec21. The no-record branch returns before `answerRows(date)` and `answerCards`, so the answers are not surfaced in the date-specific Daily Plan. |
| Story choices and dialogue | **Missing / insufficiently evidenced** | No complete, source-verified December choice-by-choice walkthrough has been integrated. Do not invent prompts, options or effects. Keep consequential decision dates as spoiler-safe save reminders only until the evidence and spoiler policy permit exact content. |
| Quest lifecycle and deadlines | **Partial** | The general quest journal and save-state-aware accepted/collected deadline renderer exist. A December-specific activation-to-item-acquisition-to-turn-in-to-reward walkthrough is not integrated into the Daily Plan. The deadline reminders must remain conditional on the player's saved quest status. |
| Marie / Aeon prerequisite | **Partial / buried** | Existing December sources record general Dec8–23 availability and Rank 10 before dungeon clear. The exact last usable slot is route/clear dependent; Dec22 is a conservative Christmas-event cutoff, not a universal Marie hard deadline. This condition is not currently surfaced in the December Daily Plan. |
| Persona and encounter preparation | **Partial** | Generic Persona, fusion, skill and combat references exist. No complete date-linked December preparation plan is integrated. Do not assume the player's roster, level, inventory or dungeon state. |
| Social Link and ordinary daily candidates | **Partial / source-limited** | The existing sources contain selected-route and per-link candidates, with XBSX/Vita/PC/platform-unspecified labels. There is no direct North American Switch date-by-date capture. Candidate availability must remain conditional, not guaranteed. |
| Optional hangouts, invitations and outings | **Partial; metadata-only** | The existing audit has candidate dates and separate trigger/receipt/acceptance/event/completion states. The current Daily Plan does not surface December metadata. Never add scene, dialogue, action, reaction or narrative-outcome content. |
| Fusion Forecast | **Partial / indexed-unverified** | Eleven positive dates remain prior indexed evidence. The registered TenSquare3 page body was inaccessible in the Phase 1 exit pass; missing rows are not universal no-entry. Do not present exact effects as newly cross-checked. |
| Books and shop stock | **Source-scoped no-entry / partial** | No new December book acquisition or Tanaka offer is indexed in the consulted complete tables. No dated ordinary inventory snapshot exists for Daidara, Shiroku Store or Shiroku Pub. Do not imply shops are closed or standing stock is empty. |
| Job shifts | **Partial / conditional** | Six selected-route examples are indexed. Weekday, weather, stat, accepted-job, time-slot and story-state conditions remain. The examples do not establish availability on unlisted dates or completion. |
| Weather and time slots | **Not verified for active English-source pass** | Existing December schedule/weather values are guidebook-derived and excluded from active English-source verification. Keep them labelled unverified; do not present them as direct Switch facts. |
| Date-specific walkthrough references | **Partial** | Neoseeker is indexed/retrieval-limited; TenSquare3 is XBSX-labelled selected-route/shared Golden; Zoel is Vita-labelled; Quest Compendium is partially checked. No direct North American Switch capture is established. |

### Focused UI work authorized by the readiness findings

1. Add a December datebook fallback that allows the existing Daily Plan renderer to show canonical answer rows, the current formal coverage audit, source confidence and spoiler-safe date metadata rather than falling back to the generic no-entry branch.
2. Surface the Dec22 conservative event-preservation cutoff, Dec23 route/Marie prerequisite checkpoint and Dec24 absolute dungeon deadline as distinct reminders. Do not label Dec23 a universal hard deadline.
3. Show only evidence-backed missable and invitation metadata within the seven-day window. Keep invitation eligibility, trigger, receipt, acceptance, event availability and completion distinct.
4. Display the 11 Fusion Forecast dates only with the prior-indexed/unverified caveat; do not promote the inaccessible forecast body to a verified effect list.
5. Keep job candidates conditional and display their accepted-job/stat/weather/slot/story prerequisites. Do not turn selected-route examples into guaranteed shifts.
6. Do not surface Japanese-guidebook-derived December weather or schedule values as verified English-source findings.
7. Keep the seven-day future-detail boundary and metadata-only optional activity policy intact.

### Remaining readiness gate

The focused fallback/reminder update is now implemented in the Daily Plan. December records are explicitly labelled **Partial datebook**; canonical answer rows are surfaced; Dec22 conservative event cutoff, Dec23 optional-route/Marie prerequisite checkpoint and Dec24 absolute rescue deadline are distinct; job candidates remain conditional; forecast dates remain indexed/unverified; weather and time slots are labelled not independently verified. Fixed skip dates Dec27–30 are rendered as fixed calendar skips, not empty days. The regression suite verifies the seven-day boundary and metadata-only invitation lifecycle. Actions #2198 passed 1,067/1,067 on exact head d26887c87f2780245986543fb1e629406b5b2582. No mobile/accessibility visual QA has been performed. This review remains **NOT PASSED** because the December evidence gaps remain, including 115 not-researched formal cells and the absence of a complete date-by-date story/quest walkthrough. The fallback surfaces what is supported; it does not make December walkthrough-ready.


## December 2011 Phase 2 readiness follow-up — 2026-12-04

**Status: NOT PASSED.** The following findings update the initial pre-fallback baseline above. This is a player-facing audit, not a claim that the 13-category matrix or the full December walkthrough is complete.

### Evidence-backed improvements

- The already-registered Quest Compendium Marie page was directly opened. It reports 38/40 facts supported, lists Marie as generally available during the day on playable dates Dec8–23, gives the location as outside the Velvet Room entrance in the Central Shopping District, and requires Aeon Rank 10 before clearing the December dungeon. This is a secondary, cross-platform compiled guide, not direct North American Switch capture.
- The 13 missables cells for Dec9–21 now classify as **conditional_entry** using that date-window evidence. The Dec23 source conflict and Dec24 absolute rescue deadline remain distinct. The 351-cell matrix now has 102 not_researched and 46 conditional_entry cells; 52 fixed skips remain separate.
- The Daily Plan surfaces Marie's location and Rank 10 prerequisite during the relevant window. The exact Dec23 endpoint is withheld until it enters the seven-day window.
- The registered Quest Compendium December page (23/30 facts checked) contributes guide-labelled preparation notes: restore party HP/SP before the final stretch; level 75 is a recommendation, not a hard gate; and its optional quest checklist names 1 Orichalcum, 3 Golden Chains and 8 Magatsu Xandrites. The app explicitly tells players to verify the related accepted quest and item acquisition route in their own journal because this page does not establish every acquisition route.

### December date-by-date player-facing inventory

| Date(s) | What the Daily Plan can currently surface | Remaining limitation |
|---|---|---|
| Dec1–2 | Fourth-term exam answers; the Dec8 Marie availability start is previewed within the seven-day boundary | No complete story-choice walkthrough or full NPC roster |
| Dec3 | Exam-period/save checkpoint reminder | No separate classroom answer is indexed for the final exam day |
| Dec4–7 | Spoiler-safe save and progression reminders; Dec8 Marie window preview | Consequential story choices are not reproduced; no exhaustive daily schedule |
| Dec8 | Dungeon access reminder, Marie daytime location/prerequisite, selected-route Tutor example, indexed-unverified Fusion Forecast note and preparation shortcuts | Job is conditional; forecast effect and full social roster are not verified |
| Dec9–10 | Classroom answers; Marie prerequisite; selected-route job/hangout metadata where indexed | No complete NPC roster or full quest walkthrough |
| Dec11–16 | Marie prerequisite and date-scoped conditional metadata | No exhaustive daily activity, job, invitation or forecast coverage |
| Dec17 | Classroom answer and Marie prerequisite | No complete daily roster or quest progression |
| Dec18–21 | Marie prerequisite; Dec21 classroom answer and selected-route job example | Remaining daily candidates and ordinary logistics are incomplete |
| Dec22 | Conservative recommended clear cutoff for preserving Christmas Eve plans; Marie prerequisite | Not the absolute dungeon deadline |
| Dec23 | Source-disputed early-clear destination, seasonal invitation candidate and Marie window checkpoint | Trigger, eligibility, receipt, acceptance and completion remain separate; no event content |
| Dec24 | Absolute dungeon rescue deadline; prior invitation/clear-timing caveat | Not interchangeable with the Dec22 recommendation |
| Dec25–26 | Fixed story/event metadata; Vita-labelled costume evidence remains supplementary | No direct Switch costume verification; no ordinary free-time inference |
| Dec27–30 | Fixed calendar skip labels | Not applicable, not verified no-entry days |
| Dec31 | New Year's event metadata and Vita-labelled outfit reminder | Not direct Switch capture; no ordinary free-time inference |

Canonical school/exam answers are currently surfaced for Dec1, Dec2, Dec9, Dec10, Dec17 and Dec21. The date-specific walkthrough still does not provide a complete set of story choices, Social Link rank-up rosters, quest activation-to-reward steps, shop inventory, weather/time-slot facts or date-specific fusion effects.

### Remaining 102 research gaps

| Category | Not researched |
|---|---:|
| Evening hangouts | 11 |
| Invitation triggers | 26 |
| Optional outings | 23 |
| Missables | 5 |
| Fusion Forecast | 16 |
| Job shifts | 21 |
| **Total** | **102** |

The gaps remain for different reasons: the optional-event index is a positive candidate index rather than an exhaustive absence list; the seasonal trigger index does not establish every date; the Fusion Forecast and Social Activities page bodies remain inaccessible; the job evidence contains six selected-route examples rather than a complete date roster; and the remaining missable dates have no adequate claim-level evidence. No omitted row is treated as proof of absence.

### Mobile and accessibility QA

- Increased Daily Plan disclosure summaries from a 32px minimum to 44px and set daybook buttons to a 44px minimum.
- Added visible focus treatment for disclosure summaries and textareas as well as existing buttons, links and inputs.
- Allowed datebook entry rows and status pills to wrap, with min-width: 0 and overflow-wrap: anywhere to reduce horizontal overflow risk.
- Added smoke assertions for these CSS contracts and the existing 760px/500px responsive breakpoints.
- Native details/summary controls remain keyboard-operable; the visible focus ring is now explicit.

**QA limitation:** this environment did not provide a live browser/device viewport or screen-reader session. The CSS and markup were inspected and regression-tested, but actual mobile, tablet and desktop rendering at measured viewport sizes, touch interaction, keyboard traversal and screen-reader announcements have not been manually verified. Do not mark accessibility visual QA complete.

### Current readiness decision

The fallback is more useful and the Marie/dungeon-preparation facts are now visible, but every December daybook is still partial. The guide lacks a full day-by-day NPC/activity roster, complete December story-choice walkthrough, quest lifecycle and item-acquisition routes, verified ordinary shop stock, exact forecast effects and English-source-verified weather/time slots. The 102 research gaps remain. **Player-facing readiness: NOT PASSED. December monthly closure: OPEN.** Keep optional hangouts, invitations and outings metadata-only; preserve platform labels and the seven-day spoiler boundary.



## December 2011 Phase 2 readiness follow-up — 2026-12-04

**Status: NOT PASSED.** The following findings update the initial pre-fallback baseline above. This is a player-facing audit, not a claim that the 13-category matrix or the full December walkthrough is complete.

### Evidence-backed improvements

- The already-registered Quest Compendium Marie page was directly opened. It reports 38/40 facts supported, lists Marie as generally available during the day on playable dates Dec8–23, gives the location as outside the Velvet Room entrance in the Central Shopping District, and requires Aeon Rank 10 before clearing the December dungeon. This is a secondary, cross-platform compiled guide, not direct North American Switch capture.
- The 13 missables cells for Dec9–21 now classify as conditional_entry using that date-window evidence. The Dec23 source conflict and Dec24 absolute rescue deadline remain distinct. The 351-cell matrix now has 102 not_researched and 46 conditional_entry cells; 52 fixed skips remain separate.
- The Daily Plan surfaces Marie's location and Rank 10 prerequisite during the relevant window. The exact Dec23 endpoint is withheld until it enters the seven-day window.
- The registered Quest Compendium December page (23/30 facts checked) contributes guide-labelled preparation notes: restore party HP/SP before the final stretch; level 75 is a recommendation, not a hard gate; and its optional quest checklist names 1 Orichalcum, 3 Golden Chains and 8 Magatsu Xandrites. The app explicitly tells players to verify the related accepted quest and item acquisition route in their own journal because this page does not establish every acquisition route.

### December date-by-date player-facing inventory

| Date(s) | What the Daily Plan can currently surface | Remaining limitation |
|---|---|---|
| Dec1–2 | Fourth-term exam answers; the Dec8 Marie availability start is previewed within the seven-day boundary | No complete story-choice walkthrough or full NPC roster |
| Dec3 | Exam-period/save checkpoint reminder | No separate classroom answer is indexed for the final exam day |
| Dec4–7 | Spoiler-safe save and progression reminders; Dec8 Marie window preview | Consequential story choices are not reproduced; no exhaustive daily schedule |
| Dec8 | Dungeon access reminder, Marie daytime location/prerequisite, selected-route Tutor example, indexed-unverified Fusion Forecast note and preparation shortcuts | Job is conditional; forecast effect and full social roster are not verified |
| Dec9–10 | Classroom answers; Marie prerequisite; selected-route job/hangout metadata where indexed | No complete NPC roster or full quest walkthrough |
| Dec11–16 | Marie prerequisite and date-scoped conditional metadata | No exhaustive daily activity, job, invitation or forecast coverage |
| Dec17 | Classroom answer and Marie prerequisite | No complete daily roster or quest progression |
| Dec18–21 | Marie prerequisite; Dec21 classroom answer and selected-route job example | Remaining daily candidates and ordinary logistics are incomplete |
| Dec22 | Conservative recommended clear cutoff for preserving Christmas Eve plans; Marie prerequisite | Not the absolute dungeon deadline |
| Dec23 | Source-disputed early-clear destination, seasonal invitation candidate and Marie window checkpoint | Trigger, eligibility, receipt, acceptance and completion remain separate; no event content |
| Dec24 | Absolute dungeon rescue deadline; prior invitation/clear-timing caveat | Not interchangeable with the Dec22 recommendation |
| Dec25–26 | Fixed story/event metadata; Vita-labelled costume evidence remains supplementary | No direct Switch costume verification; no ordinary free-time inference |
| Dec27–30 | Fixed calendar skip labels | Not applicable, not verified no-entry days |
| Dec31 | New Year's event metadata and Vita-labelled outfit reminder | Not direct Switch capture; no ordinary free-time inference |

Canonical school/exam answers are currently surfaced for Dec1, Dec2, Dec9, Dec10, Dec17 and Dec21. The date-specific walkthrough still does not provide a complete set of story choices, Social Link rank-up rosters, quest activation-to-reward steps, shop inventory, weather/time-slot facts or date-specific fusion effects.

### Remaining 102 research gaps

| Category | Not researched |
|---|---:|
| Evening hangouts | 11 |
| Invitation triggers | 26 |
| Optional outings | 23 |
| Missables | 5 |
| Fusion Forecast | 16 |
| Job shifts | 21 |
| **Total** | **102** |

The gaps remain for different reasons: the optional-event index is a positive candidate index rather than an exhaustive absence list; the seasonal trigger index does not establish every date; the Fusion Forecast and Social Activities page bodies remain inaccessible; the job evidence contains six selected-route examples rather than a complete date roster; and the remaining missable dates have no adequate claim-level evidence. No omitted row is treated as proof of absence.

### Mobile and accessibility QA

- Increased Daily Plan disclosure summaries from a 32px minimum to 44px and set daybook buttons to a 44px minimum.
- Added visible focus treatment for disclosure summaries and textareas as well as existing buttons, links and inputs.
- Allowed datebook entry rows and status pills to wrap, with min-width: 0 and overflow-wrap: anywhere to reduce horizontal overflow risk.
- Added smoke assertions for these CSS contracts and the existing 760px/500px responsive breakpoints.
- Native details/summary controls remain keyboard-operable; the visible focus ring is now explicit.

**QA limitation:** this environment did not provide a live browser/device viewport or screen-reader session. The CSS and markup were inspected and regression-tested, but actual mobile, tablet and desktop rendering at measured viewport sizes, touch interaction, keyboard traversal and screen-reader announcements have not been manually verified. Do not mark accessibility visual QA complete.

### Current readiness decision

The fallback is more useful and the Marie/dungeon-preparation facts are now visible, but every December daybook is still partial. The guide lacks a full day-by-day NPC/activity roster, complete December story-choice walkthrough, quest lifecycle and item-acquisition routes, verified ordinary shop stock, exact forecast effects and English-source-verified weather/time slots. The 102 research gaps remain. **Player-facing readiness: NOT PASSED. December monthly closure: OPEN.** Keep optional hangouts, invitations and outings metadata-only; preserve platform labels and the seven-day spoiler boundary.



## December 2011 Phase 2 readiness follow-up — existing-source recheck (2026-12-03)

The registered Quest Compendium December page was reopened and now directly exposes its current 23/30 checked counter. The Daily Plan's existing general preparation note is supplemented with the page's final-encounter guidance: keep a Debilitate option available, guard against the charged attack, and prioritize buffs, healing and defense during the attack-obscuring effect. The app labels these as guide recommendations, not hard gates or a required party composition. The preparation remains date-gated by the existing seven-day spoiler rule.

The page's quest-material checklist remains conditional on the player's accepted quest state. It names the required materials but does not provide a complete item-acquisition route for every material. The page's seven unchecked facts remain unchecked; this does not close the broader quest-lifecycle requirement.

The already-registered Marie page remains 38/40 supported and continues to support only the documented Dec8–23 daytime candidate window, location, no-rain condition and Rank 10-before-clear prerequisite. The already-registered Part-Time Jobs page reports 0/9 facts checked, so it cannot support new date-level job classifications. The existing XBSX-labelled GameFAQs December, Fusion Forecast and Social Activities pages remained inaccessible. No new sources were added.

**No formal matrix or central coverage totals changed:** December remains at 102 not-researched cells across eveningHangouts (11), invitationTriggers (26), optionalOutings (23), missables (5), fusionForecast (16) and jobShifts (21). The 52 fixed-skip cells remain separately not applicable. The player-facing review remains **NOT PASSED**: all reachable December daybooks are still partial; complete story-choice coverage, exhaustive daily candidate rosters, full quest acquisition/turn-in steps, verified ordinary shop stock, English-source-verified forecast effects and weather/time slots remain incomplete. Manual mobile/tablet/desktop, keyboard and screen-reader QA is still required and has not been performed here. December remains **OPEN**.


## December 2011 Phase 2 readiness follow-up — recurring job schedule integration (2026-12-03)

The existing registered Quest Compendium Part-Time Jobs page was rechecked and now reports 13/21 facts checked, with eight still being checked. This replaces the older 0/9 snapshot as the current page counter; historical notes remain for provenance. The existing RPG Site Golden-specific job guide independently lists recurring weekday schedules for Day Care Assistant, Hospital Janitor and Tutor, plus Pub Dishwasher any night. Pub Dishwasher's stat gate remains disputed across the registered guide pool.

The Daily Plan and central coverage now have conditional date-matched external-job candidates for Dec8–23, derived from those recurring schedules and the calendar weekdays. The candidate lists are not guaranteed availability: actual free time, job-board application/acceptance, social-stat gates and Day Care weather must still be checked against the player's save. At-home worktable jobs remain outside the external job-shift category. The six original XBSX selected-route examples are preserved as route examples, not universal availability.

The formal December matrix now has 92 not-researched cells; the jobShifts category has 11 remaining gaps. Central coverage is 3,978 cells with 563 not-researched and 348 conditional-entry rows. This is a research improvement, not a readiness pass. Full daily NPC/activity rosters, complete story/quest walkthrough detail, ordinary shop-stock verification, exact English-source Fusion Forecast effects and manual browser/device/keyboard/screen-reader QA remain outstanding. December remains OPEN.


## December 2011 Phase 2 readiness recheck — existing sources only (2026-12-04)

The registered Quest Compendium December, Marie and Part-Time Jobs pages were reopened directly. Their current counters remain 23/30, 38/40 and 13/21 respectively. The December page continues to support guide-labelled preparation and the distinct Dec22 recommended cutoff / Dec24 absolute deadline; its Dec23/24 skip wording does not resolve the existing destination/transition conflict. The Marie page confirms its guide-reported Dec8–23 playable-day window, daytime location, no-rain condition and Rank 10-before-clear prerequisite. The job page supplies recurring schedule/gate guidance but not an exhaustive date-specific December shift roster.

The registered RPG Site job guide, Megami Tensei Wiki job table and ibunroku calendar were also directly accessible. Their recurring schedules and the Pub Dishwasher Understanding-gate disagreement remain as previously recorded. The registered TenSquare3 XBSX December walkthrough, Fusion Forecast and Social Activities Breakdown pages and Neoseeker December page remained inaccessible. No new source was added. No accessible page supplies enough new claim-level evidence to reclassify any of the 92 remaining `not_researched` cells. The formal matrix and central coverage totals are unchanged.

**Readiness decision remains NOT PASSED.** Every reachable December datebook remains labelled partial. The complete date-by-date story/quest walkthrough, exhaustive daily NPC/activity rosters, item-acquisition routes, ordinary shop inventory evidence, date-specific forecast effects and verified English-source weather/time-slot facts remain incomplete. The 44px target/focus/wrapping changes and their smoke assertions remain automated checks only. No live browser/device viewport, touch session, manual keyboard traversal or screen-reader session was performed; do not mark those checks complete. Optional activities remain metadata-only and the seven-day future-detail boundary remains in force.


## December matrix reconciliation correction — 2026-12-04

The current formal matrix supersedes the earlier interim 102-gap snapshot in the Marie-window follow-up above. After the already-documented recurring job-schedule integration, December has **92 not_researched cells**, not 102: 11 evening hangouts, 26 invitation triggers, 23 optional outings, 5 missables, 16 Fusion Forecast dates and 11 job shifts. The corresponding formal matrix has 56 conditional_entry cells (not the interim 46), alongside 38 indexed_unverified, 128 verified_no_entry, 1 source_conflict, 2 save_dependent and 34 source_cross_checked; the 52 fixed skips remain separately not_applicable. The canonical audit and current ROADMAP.md are the current count authorities.

This count correction does **not** pass player-facing readiness. All reachable December datebooks remain partial. The missing full daily NPC/activity rosters, complete date-specific story and quest walkthrough coverage, item-acquisition routes, ordinary shop-stock evidence, exact forecast effects and verified weather/time-slot facts remain limitations. Manual mobile/tablet/desktop viewport testing, touch interaction, keyboard traversal and screen-reader testing remain outstanding. **December player-facing readiness: NOT PASSED. December monthly closure: OPEN.** Optional activities remain metadata-only; retain platform labels, provenance and the seven-day spoiler boundary.

## Neoseeker indexed December roster recovery — 2026-12-04

A search-engine indexed extract of the already-registered Neoseeker December page now exposes daytime and nighttime meeting-candidate lists for Dec8–22, plus broad Dec23–24 seasonal invitation metadata. Direct page opening remains unavailable. The source is the PC walkthrough family, not direct North American Switch evidence. This is positive indexed-only candidate evidence, not a complete page inspection, guaranteed availability, rank-up eligibility or exhaustive roster coverage. Keep ordinary meeting candidates distinct from per-link optional evening-hangout events. No optional scene or narrative content is recorded.

This improves the documented evidence inventory for some reachable dates but does not resolve the full daily NPC/activity roster requirement, the remaining 92 formal research gaps, the inaccessible optional-event and Fusion Forecast source bodies, or the outstanding story/quest, item-route, shop-stock, weather/time-slot and manual accessibility QA requirements. No canonical classifications, aggregates or gameplay data changed. **December monthly closure: OPEN. Player-facing readiness: NOT PASSED.**

## December indexed walkthrough, optional-event and forecast recovery — 2026-12-04

A materially different search-index route exposed parts of the already-registered TenSquare3 / GameFAQs XBSX source family. The indexed December chapter includes date-specific entries across Dec1–26 and Dec31; the per-link Optional Events index exposes positive December evening-hangout candidates across the Dec8–23 window with sequence/rank/relationship gates; and the Daily Fusion Forecast index exposes the 11 existing December forecast effects. Direct page opening remains unavailable. These are XBSX-labelled indexed extracts, not directly inspected full page bodies and not direct North American Switch capture.

This improves the research inventory and provides useful candidate metadata for the player-facing calendar. It does **not** establish exhaustive daily NPC/activity rosters, guarantee save-specific availability, resolve all invitation trigger/receipt/acceptance stages, or verify all quest and item routes. The selected-route daily guide's omissions are not evidence of absence. Optional hangouts/outings remain metadata-only; no scene, dialogue, action or outcome text is included. The seven-day spoiler boundary remains mandatory.

The existing December matrix is intentionally unchanged in this evidence-only follow-up: 92 applicable rows remain `not_researched`, and the 52 fixed-skip rows remain separately not applicable. No canonical data, formal classifications or central aggregates changed. Remaining player-facing limitations include complete daily roster coverage, complete story/quest and item-route evidence, ordinary shop stock, direct body verification of forecast effects, weather/time-slot corroboration, and manual mobile/tablet/desktop, touch, keyboard and screen-reader QA. **December research closure: OPEN. Player-facing readiness: NOT PASSED.**


## IGN primary-reference rule and December evidence adjudication — 2026-12-04

The user has reaffirmed that the already-registered IGN Persona 4 Golden day-by-day guide is the primary practical reference. Consult the relevant IGN day page first when accessible, and use it as the default choice for a directly comparable claim when registered sources disagree. Preserve the competing evidence and platform/version caveats. The user-used reference page is [IGN June 9th](https://www.ign.com/wikis/shin-megami-tensei-persona-4-golden/June_9th). This does not authorize new source discovery.

The relevant registered IGN pages could not be retrieved in this pass, including the June 9 reference and the previously attempted December day pages. Therefore, no claim has been attributed to IGN and no disagreement has been resolved by guessing what IGN says. When IGN is inaccessible or does not directly address a claim, retain the uncertainty.

The December evidence-backed classification review is complete for the newly recovered indexed extracts. **No formal status change was justified:** the 11 indexed Fusion Forecast dates already have `indexed_unverified` status; the optional-event index only adds or affirms positive candidate metadata within the already-classified Dec8–23 window; the daily walkthrough index is not exhaustive enough to prove missing-category absence or fill the remaining date-specific missable, invitation, outing or job rows; and the recurring job evidence already supports the Dec8–23 conditional window. No omission from an incomplete index is treated as verified no-entry.

The formal December matrix therefore remains 351 applicable rows: 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent` and 34 `source_cross_checked`; 52 fixed skips remain separately not applicable. Central coverage remains 3,978 cells across 306 reachable dates: 563 `not_researched`, 836 `indexed_unverified`, 1,750 `verified_no_entry`, 348 `conditional_entry`, 89 `source_conflict`, 20 `save_dependent` and 372 `source_cross_checked`. December remains OPEN; player-facing readiness remains NOT PASSED. No UI, app code, tests, save structures, PRs or deployments were changed.


## December 2011 Phase 2 — registered Golden Calendar reconciliation — 2026-12-04

The user authorized direct review of the main wiki guide. The URL mentioned in the latest message was not visible in the chat, so this pass used the already-registered `goldenCalendar` source: [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden). Its December Schedule, Availability, Points and Stats, and Fusion Forecast sections were directly inspected. If the user intended a different wiki URL, obtain that exact link before treating it as reviewed.

**Source limitation:** the wiki page identifies itself as based on the Japanese Persona 4 Golden complete guidebook, is marked as needing research, and warns that dates and availability can be inaccurate or conditional. It is not direct North American Switch capture. IGN remains the primary practical reference and tie-breaker whenever its relevant day page is accessible; the relevant IGN pages, including the supplied June 9 example, remained inaccessible in this pass, so no claim is attributed to IGN and no IGN conflict is guessed away.

### Evidence used in the December matrix

- The full December Schedule lists all calendar labels, daily movement restrictions, the December 23 Christmas Eve planning prompt, the December 24 deadline, and the December 25/26/31 event restrictions. The 27 reachable dates remain distinct from the 4 fixed skipped dates.
- The Availability table lists daytime and evening Social Link candidates for December 8–23. For the 11 other reachable dates, the table lists no evening Social Link availability candidate; these are recorded as source-scoped no-entry in this table only. This does not claim universal absence of every optional interaction. Existing positive per-link hangout candidates remain conditional and metadata-only.
- The schedule and Availability tables list no Ride/Junes/special outing candidate for December 1–23. December 23's planning prompt is an invitation trigger, not an outing; the separately recorded December 24/25/26/31 event rows remain distinct.
- The December Events schedule lists the December 23 seasonal planning prompt and no other date-specific invitation trigger in this calendar. Phone invitations remain a separate category.
- The Golden Calendar's missable/deadline schedule supports source-scoped no-entry for December 1, 2, 4 and 6; December 26 is retained as a conditional story-transition/time-skip reminder. The December 22 conservative event cutoff, December 23 route conflict, and December 24 absolute deadline remain distinct.
- The 11 positive December Fusion Forecast dates and their conditions/effects match the previously indexed TenSquare3 forecast extract. Those positive rows are now source-cross-checked with an explicit indexed-only TenSquare caveat. The 16 other reachable dates are source-scoped no-entry in the directly inspected Golden Calendar forecast table only; the TenSquare3 page body remains inaccessible, so no second-source absence claim is made.
- Existing English weekly job schedules plus the Golden Calendar's day/night slots and weather resolve the 11 former job gaps: no external shift on December 1–7, 25, 26 or 31; December 24 has a conditional Daycare Assistant afternoon candidate (Saturday, cloudy, daytime slot still dependent on dungeon-clear state). Pub Dishwasher's stat-gate disagreement remains open.

### Updated December and full-grid totals

- December: 351 applicable cells — **0 not_researched, 27 indexed_unverified, 218 verified_no_entry, 58 conditional_entry, 1 source_conflict, 2 save_dependent, 45 source_cross_checked**. The 52 fixed-skip cells remain separately not_applicable.
- Central coverage: 3,978 cells / 306 reachable dates — **471 not_researched, 825 indexed_unverified, 1,840 verified_no_entry, 350 conditional_entry, 89 source_conflict, 20 save_dependent, 383 source_cross_checked**.
- The formal December matrix now has zero `not_researched` rows. December is still **OPEN** because the separate player-facing readiness gate is **NOT PASSED**. Daily Plan completeness, complete quest/item routes, ordinary shop-stock evidence, manual mobile/tablet/desktop QA, and keyboard/screen-reader checks remain outstanding.
- The user has not authorized the UI/content phase yet. Do not begin it until player-facing readiness passes and the user explicitly authorizes the transition. PR #87 remains open/draft and untouched; no merge, deployment or publication.

### Verification state

- Exact-head Actions #2302 (run `47406008526`) failed 2/1,079 documentation assertions: the version-separation wording and the current-month status wording.
- Actions #2303 (run `47407141216`) failed 14/1,079 because existing smoke assertions still expected the former December 92-gap matrix and the previous 3,978-cell totals. The December assertions and full-grid aggregate expectations have been updated in `tests/smoke.cjs`; the next exact-head run must be checked before claiming success.
- No manual smoke test or rerun was performed. Automatic Actions runs are push-triggered. The audit's `regressionTestsPassed` and `exactHeadSmokePassed` remain false until an exact-head run passes.


## Superseding December research-gate and wiki-detail update — 2026-12-04

**Formal research gate: PASS. Player-facing readiness: NOT PASSED. December monthly closure: OPEN.** All 351 applicable December date/category cells now have a formal evidence classification, with zero `not_researched` rows. The remaining 27 `indexed_unverified`, 2 `save_dependent`, and 1 `source_conflict` classifications are intentionally retained; they are not silently promoted to verified facts. The 52 fixed skipped dates remain separately not applicable.

The successful exact data/test checkpoint is `2d023b08c021a9dfdc4eefcd23b164dfa624509a`; automatic GitHub Actions #2307 (run `47407971242`) passed **1,079/1,079**. The current audit/test update is `139ff85ace2b8513e1a143e28938cebcf402fe4d`; its automatic Actions #2308 (run `47408331534`) was still in progress at the time of this note. No manual smoke test or rerun was performed.

The Golden Calendar source detail has also been reconciled: its December 23 schedule marks the last day to fulfil a separate optional-dungeon unlock prerequisite; retain that as a spoiler-safe missable reminder, separate from the Christmas invitation prompt, December 22 recommended clear cutoff and December 24 absolute deadline. Its Fusion Forecast table labels December 11 as Monday even though the date is Sunday; the audit uses the date key and records this weekday error. The Points and Stats table independently lists December 1/2 exam answers and December 9/10/17/21 classroom answers; the Schedule marks December 3 as the final exam day.

The page's explicit caveat remains in force: it is based on the Japanese Persona 4 Golden complete guidebook, is marked as needing research, and warns about date/availability discrepancies. It is supplementary evidence, not direct North American Switch capture. IGN remains the primary practical reference and tie-breaker whenever its relevant day page is accessible; no IGN claim is invented where the page is inaccessible.



### Readiness impact of the Golden Calendar review

The page supplies a complete December date schedule, time-slot restrictions, weather, the December 8–23 Social Link availability table, six classroom/exam answer dates, and eleven Fusion Forecast entries. This improves date/time and deadline provenance but does not complete the player-facing Daily Plan. It does not supply the complete date-specific NPC/activity roster, full quest and item acquisition routes, complete ordinary shop stock, or a full North American Switch walkthrough. Its guidebook-derived status and the December 11 weekday typo must remain visible as caveats.


## December 2011 player-facing readiness follow-up — route detail and roster limits (2026-12-04)

**Decision: NOT PASSED.** The formal research gate remains passed (351/351 applicable cells classified, zero unresearched), but the walkthrough is not yet complete enough to close December.

### Date-specific NPC and activity rosters — partial

- The Golden Calendar's December availability table provides Social Link candidates for Dec8–23, not an exhaustive NPC/activity roster across all time slots.
- The registered Neoseeker December page has indexed-only positive daytime/nighttime meeting candidates for Dec8–22. It is PC-labelled; direct page inspection is unavailable. The snippets do not establish exhaustive daily coverage, rank-up eligibility, or guaranteed availability.
- The registered TenSquare3/GameFAQs December chapter has indexed-only date entries across Dec1–26 and Dec31. It is XBSX-labelled, selected-route evidence; the full page body remains inaccessible. Omitted activities and dates are not negative evidence.
- Ordinary meetings, ordinary Social Link candidates, optional per-link evening hangouts, invitation triggers/receipt/acceptance, and seasonal events remain separate categories. Optional activities stay metadata-only.

### Quest and item routes — partial

The registered Quest Compendium December chapter currently reports 23/30 facts checked. It adds a broad dungeon route outline and a checklist of one Orichalcum, three Golden Chains and eight Magatsu Xandrites to collect before leaving, plus a preparation/level reminder. However, it does not give a complete source-backed enemy/drop/floor acquisition route for every listed material or a complete quest activation → prerequisite → item source → hand-in → reward lifecycle. Keep the checklist as a reminder, not a complete route. Its December 22 recommended event cutoff and December 24 absolute deadline remain distinct; the page's calendar-jump wording conflicts with the separate registered dungeon reference and must remain unresolved. The Marie page reports a Dec8–23 daytime window and Rank 10-before-clear condition, but remains cross-platform, condition-dependent and not direct Switch capture.

### Ordinary shops and scheduled stock — partial

The existing complete Tanaka offer reference and book index do not establish ordinary day-to-day inventory at Daidara Metalworks, Shiroku Store or Shiroku Pub. No dated ordinary-stock snapshots are available for December. A missing scheduled restock or Tanaka offer is not evidence that a shop is closed or has empty standing stock. Do not invent item names, prices, quantities or availability.

### Source, platform and date limitations

IGN remains the primary practical reference and conflict tie-breaker when the relevant page is accessible, but the checked December IGN day pages remain inaccessible. Neoseeker is PC-labelled/indexed-only; TenSquare3 is XBSX-labelled/indexed-only and selected-route; the Golden Calendar is Japanese-guidebook-derived, explicitly cautions about date/availability accuracy, and contains a December 11 weekday-label error; Quest Compendium is an AI-assisted cross-platform compilation with unchecked facts. None establishes direct North American Switch capture. Preserve the December 23/24 transition disagreement and Pub Dishwasher stat-gate disagreement.

### Responsive and accessibility QA

Automated 44px target, focus and wrapping assertions are not manual QA. No live mobile/tablet/desktop browser viewport review, touch interaction session, full keyboard traversal, or screen-reader session has been performed. These checks remain **outstanding** and must not be marked passed.

### Gate summary

- Formal December research gate: **PASS**, 351/351 applicable cells classified.
- Player-facing readiness: **NOT PASSED**.
- Every reachable December datebook: **PARTIAL**.
- Remaining blockers: exhaustive date-specific daily roster coverage; full story/quest walkthrough detail; complete item-acquisition routes; ordinary shop-stock evidence; claim-level accessible IGN comparison; and manual responsive/touch/keyboard/screen-reader QA.
- No UI/content implementation, canonical gameplay-data change, formal reclassification, aggregate change, test edit, save/localStorage change, PR change or deployment is authorized by this follow-up.


## December ordinary shop-stock evidence follow-up — 2026-12-04

The already-registered Megami Tensei Wiki shop references were directly inspected. Shop coverage is now **PARTIAL baseline**, not wholly missing:

- Shiroku Store has a listed Golden standing-stock table with default stock and dated additions through August 13.
- Shiroku Pub has default jewel exchanges and dated additions through October 6.
- Yomenaido's last listed Golden book addition is November 11; Golden books remain available after later additions according to the page.
- Souzai Daigaku has a daily-stock table; the Central Shopping District page also lists Monday vending-machine restocks and Aiya's weekday/rainy-day menu.
- Daidara Metalworks' itemized page remains offline, and its material-dependent equipment inventory cannot be reconstructed from the available page.

These are Japanese-guidebook-derived community reference tables, not direct Switch capture or a December in-game inventory observation. No December-specific ordinary-shop restock snapshot is established. Do not claim that omitted goods are unavailable or that a shop is closed. The complete Tanaka offer table has no December row and next lists January 10; that is separate from ordinary store stock.

**Revised blocker:** baseline recurring shop information can be documented, but date-aware inventory availability and Daidara's current material-unlock stock remain partial. This does not change the readiness decision: **NOT PASSED**.

## June–July retrospective playthrough-readiness audit — 2026-12-05

**Status: PARTIAL; do not describe June or July as fully walkthrough-ready yet.** This is a retrospective player-facing audit only. It does not reopen either monthly research closure, change date/category classifications, or alter central coverage aggregates. April and May remain untouched.

### What is already usable

- June has 30/30 dates and 390/390 date/category classifications; July has 31/31 dates and 403/403 classifications. Both original monthly research closures remain closed with documented evidence limitations.
- Both month datebooks contain date-specific weather, free-time restrictions, event/practical notes, selected missable reminders, and date-specific source/confidence context. The Daily Plan can use the shared schedule index for conditional daytime/evening candidates and save-persistent activity checklists.
- The existing answer catalogue has 118 records overall (51 classroom, 42 exam, 23 cooking, 2 homework); the prior audit identifies eight June and 17 July dated answer records. Existing exact answers are surfaced by the Daily Plan when indexed and date-eligible.
- Existing quest, item and equipment owners are reused. June/July notes already connect selected quest requests to item sources, locations, quantities and deadlines. The June 4 and July 9 rescue deadlines are present.
- Selected book, shop, TV Shopping, seed, fishing and exchange opportunities are recorded with purchase/stock/acquisition states kept separate. July's Poly-land opportunity and exam Knowledge target are identified as important planning reminders.

### Why the player-facing gate is still partial

| Area | Current readiness | Remaining player-facing risk |
|---|---|---|
| Daily dates, weather and time restrictions | Ready for indexed records | Some schedule candidates are guide-listed opportunities, not guaranteed appearances or complete Switch rosters. |
| Classroom, cooking and exam answers | Ready for indexed matches | The answer catalogue is not exhaustive; missing prompts/ranks must remain unknown, not implied absent. |
| Story choices and effects | Partial | No complete June–July prompt, all-options, best-answer and effect catalogue. |
| Social Link rank answers | Partial | social-progression.js has 23 progression records, not complete character/rank/club-route coverage. |
| Marie poems and dated mini-events | Partial | First-visit/trigger stage, prerequisites and recoverability are not comprehensively modelled. Optional hangouts remain metadata-only. |
| Quest lifecycles | Partial | The 69-quest owner and existing acquisition edges are useful, but not every active June/July request has a complete accept → item/source → hand-in → reward → last-safe-date path surfaced in one place. |
| Encounter preparation | Partial | Reference links exist, but there is no complete encounter-by-encounter preparation plan tied to feasible acquisition/fusion routes and the player's confirmed roster. |
| Jobs, invitations and outings | Partial | Some invitation receipt/acceptance/availability stages, job/weather gates and route-specific rank conditions remain disputed or conditional. |
| Books, shops and TV Shopping | Partial | Item-level shop inventory and some stock dates/prices remain incomplete or platform/source-dependent. |
| Missables and deadlines | Partial | Important known dates are surfaced, but an exhaustive permanent-reward, invitation, book and last-safe-completion sweep is not established. |

### Material June/July caveats that must remain visible

- June: Quest 25's June 5/7 availability disagreement; Yukiko invitation trigger June 11/12; Croco Fur item timing and job prerequisites; June 6/10 Shiroku Pub item-level stock; June 26 TV Shopping price/label; and June 27 Jester/Hunger Fusion Forecast disagreement.
- July: July 3 day-off invitation date/weekday discrepancy; July 12 evening-weather disagreement; July 15 invitation's route-specific rank gates; July 18 exam-reward differences and Knowledge target; Quest 38's July 24/25 availability disagreement; July 26 doll-permanence conflict; July 1 forecast's limited corroboration; and July 18 forecast terminology.
- These are documented evidence limitations, not reasons to silently select a universal answer. Preserve source platform labels and the absence of direct date-by-date North American Switch capture.

### Accessibility/usability implementation checkpoint

- The v0.8.30 candidate now exposes aria-current="page" on the active primary-navigation destination, matching the existing quick-navigation semantics. This gives assistive technology a programmatic current-page state when the single-page view changes.
- Regression assertions were added for the initial Today destination and the Calendar destination after navigation. Root index.html and preview/v0.8.30/index.html are kept synchronized.
- Existing automated checks cover skip-link focus, selected activity checkbox focus retention and status messaging, progress semantics, activity checkbox names, and mobile drawer open/closed focus behaviour.
- **Manual QA is still outstanding:** full human keyboard-only traversal, real screen-reader sessions (including VoiceOver on iOS/macOS and at least one desktop screen reader), and physical-device touch testing have not been performed. Do not claim full accessibility or a passed manual audit from Playwright/DOM checks.

### Next readiness work

1. Keep the June/July closure records and aggregates unchanged; work only on the retrospective player-facing gaps.
2. Audit each date's Today/Plan view for the critical action, exact answer where available, time/location/prerequisite, deadline or missable state, and a clear link to the relevant detailed reference.
3. Prioritize incomplete story-choice and Social Link answer coverage, Marie trigger-stage clarity, active quest acquisition-to-hand-in paths, and mandatory encounter preparation. Research only named gaps using existing registered sources; preserve all source/platform disagreements.
4. Review books, shops, Tanaka, exchanges, weather and jobs as practical logistics, without treating a stock date as proof of purchase or an optional candidate as guaranteed.
5. Keep the seven-day detail boundary, optional-event metadata-only policy, and save-state boundaries. Do not infer the user's inventory, roster, quest acceptance or completed activities.
6. Complete the manual keyboard and actual screen-reader/device sessions before calling the accessibility review passed.

No June/July source discovery, formal closure change, aggregate change, canonical gameplay-data change, save-schema change, production-root change, PR #87 modification, merge or deployment is recorded by this audit.


## June–July Daily Plan priority surfacing and datebook sweep — 2026-12-05

**Implementation scope:** Retrospective player-facing usability only. June (390/390) and July (403/403) monthly research closures remain CLOSED; no formal classifications or central coverage aggregates were changed.

### Finding and change

The June/July date records already supplied a date-specific practical summary through `record.priorities` and selected one-time reminders through `record.missables`. However, the Daily Plan placed the former inside a collapsed “Suggested checks” disclosure and the latter inside the expanded “More for this date” reference drawer. This buried exactly the information a player needs to see first.

The v0.8.30 candidate now presents a visible **Plan first** panel between the day-at-a-glance overview and the two free-time planning slots for every June and July date. It surfaces:
- the existing date-specific practical plan;
- separately labelled time-sensitive / potentially missable reminders;
- an explicit note that guide-indexed reminders are not confirmation of the player's save state and that conditions/source notes still matter.

The old duplicate missable display is suppressed for June/July inside the secondary reference drawer. Other months retain their existing “Suggested checks” disclosure and datebook behavior. Root `index.html` and `preview/v0.8.30/index.html` remain synchronized. No canonical gameplay facts, date records, save schema, progress state or source classifications were changed.

### Automated 61-date player-facing sweep

The browser regression suite now visits every date from June 1–30 and July 1–31 through the Daily Plan date control and asserts that each date displays:
- a datebook section;
- the weather and time-slot overview;
- the visible practical-priority panel.

Additional content assertions protect high-impact examples and known evidence caveats on June 4, June 11, June 17, July 3, July 17, July 18, July 24 and July 26. These are automated UI/data-consumer regression checks, not a claim of independent human gameplay verification or complete factual coverage of every activity on all 61 dates.

### Readiness decision

**Player-facing readiness remains PARTIAL / NOT PASSED.** This change fixes a presentation gap, not the underlying content gaps. Story-choice option/effect coverage, comprehensive Social Link rank answers, Marie trigger/recoverability detail, complete quest lifecycle and item routes, encounter-specific preparation, conditional jobs/invitations, item-level shop stock and an exhaustive permanent missable sweep remain incomplete or evidence-limited. Preserve all June/July conflicts already recorded in this audit.

Manual full keyboard traversal, actual screen-reader sessions and physical-device/touch QA remain outstanding. Automated browser tests cannot replace those sessions.

No new sources were discovered. Only the existing registered source pool is retained. No monthly closure reopening, central aggregate change, production-root change, PR #87 modification, merge, deployment or publication was made by this implementation.
