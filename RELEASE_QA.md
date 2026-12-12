# Current working checkpoint — 2026-12-12

The owner authorized a public repository and GitHub Pages for personal use on December 11. The live site is https://smudge3000.github.io/p0ggst3r/. The neutral default-branch README remains unchanged. This authorization supersedes historical instructions forbidding public hosting, but does not establish third-party rights clearance. Preserve existing research and provenance, and do not distribute personal saves.

- Live branch: `work/rc4-approved-targeted-fixes` at `60dd369d376c65c6205650a4d996dbbc0ad783b2`.
- RC5 candidate branch: `work/polish-01`; cumulative application checkpoint `75e2948cd8e71a799b278938742db2ef39927005`.
- Combined mobile, daily plan, Social Link, Persona and combat tests passed in Actions run [48936879441](https://github.com/smudge3000/p0ggst3r/actions/runs/48936879441).
- Save/offline status candidate: Actions [48937119421](https://github.com/smudge3000/p0ggst3r/actions/runs/48937119421) pending complete browser verification at this checkpoint. No candidate deployment yet.
- Owner requests private cross-device companion-save sync. See `review/RC5_SYNC_DESIGN.md`. This is an additional feature, not yet enabled; do not place account identifiers, credentials, or saved data in GitHub.
- Preserve the local storage key, unknown fields, seven-day spoiler boundary, dark-only design and optional-hangout metadata restrictions. Test with synthetic saves only. Do not change main or deploy from the candidate until exact QA passes and the owner-authorized deployment path is used. No Netlify.
- Physical iPhone acceptance remains outstanding.

The material below is retained as historical evidence. It is not a new instruction to revert the public-hosting decision or rerun broad research.

---

## Current personal-use acceptance status — 2026-12-11

**Purpose:** finish the owner's private, single-user Persona 4 Golden companion. No public beta, public release, commercial distribution or redistribution is planned. Public rights-clearance and MIT-license review are therefore not project acceptance gates. Preserve source provenance and do not redistribute the private candidate; this is not a legal determination that personal use removes copyright restrictions.

**Current branch:** `work/rc4-approved-targeted-fixes`  
**Checkpoint before this documentation/test update:** `11c47beb40725a07877d709e36956c80bdfc9128`  
**Latest app + calendar regression QA checkpoint:** `c0be656002184ee37fb087cf46b499b6e06111c8`  
**Exact Actions run:** [#87 — 48832871276](https://github.com/smudge3000/inaba-log-private-review/actions/runs/48832871276), success on this exact commit. The app itself remains the application checkpoint first verified at `c5da30e9858a21c9dabf78c8e82e9c176a3b3796`; this run adds and verifies the explicit 345-date calendar regression.

### Verified private application behavior

- Focused regression job passed, including static checks, the diagnostic probes and frozen-preview integrity.
- Chromium and WebKit actual-origin browser checks passed on isolated HTTPS with synthetic data.
- Each engine passed: 90/90 release contracts, 15/15 reconciliation, 35/35 exact reconciliation, 29/29 research-integrity checks (including the new 345-date envelope assertion), and Batch 6–12 suites (17/17, 17/17, 29/29, 40/40, 30/30, 28/28, 13/13).
- Browser checks covered 25 pages, five Persona tabs, 390px responsive layout, synthetic save upgrade/reload/rollback, import/export, malformed-save protection and spoiler safeguards. Chromium also passed HTTPS service-worker install/control and offline reload.
- The service-worker TLS diagnosis is closed: corrected diagnostic run [#10 — 48418505834](https://github.com/smudge3000/inaba-log-private-review/actions/runs/48418505834) passed all seven worker-transition checks, including exact 30/30 cache hashes, natural activation, offline behavior, synthetic-save preservation and rollback.

### Calendar and save expectations

- Retain the existing P4G calendar labels from **2011-04-11 through 2012-03-20 inclusive: 345 dates**.
- The 345 labels are not 345 ordinary playable days. Preserve the five date segments (310 + 1 + 32 + 1 + 1), the 306-date research/coverage universe, and route-dependent or fixed time jumps.
- Save key `inaba-log-v01` and its schema remain unchanged. Synthetic browser tests preserve unknown future fields and validate reload, rollback, import/export and invalid-save handling.
- The owner has reported no current personal save. Existing-save backup is not currently applicable; do not invent a save or ask for one.

### Genuine remaining work

1. **DONE:** direct regression for the 345-date calendar envelope and all five date segments passed in both Chromium and WebKit on exact HEAD `c0be656002184ee37fb087cf46b499b6e06111c8` (Actions #87).
2. Complete a physical iPhone Safari session once a private, authenticated route to the exact candidate is available. Current desktop/WebKit/390px checks do not count as physical iPhone testing. Do not create a public staging URL or use Netlify.
3. Keep the historical smoke result visible: the differential run compared 1,028/1,189 baseline with 1,039/1,199 candidate; 160 historical assertions remain red. Four approved historical failures were fixed, ten focused assertions were added and passed, and no unexpected new historical failures appeared. The old suite remains intentionally unchanged; it is not green.
4. Continue only with actionable gameplay/usability defects and specific unverified current behavior. Do not restart public-rights investigations or broad closed-month research.

No production merge, public PR, deployment or publication is part of completion. Private app completion and private-device usability are the acceptance goals.

---

## RC4 Batch 5 — private QA staging checkpoint

**HOLD — private testing candidate only.** Shared Social Link rank-gate review and partial-source corrections, generic unconfirmed milestone labels, exact next-rank planner references, and browser-runner research count fixed. Cache `inaba-web-v090-rc4-release-6`; storage key unchanged. Current synthetic Chromium checks: 168/168, static and frozen preview PASS. Strict historical suite: 1064/1189, identical 125 failures; do not bypass. Actual-origin navigation blocked in this environment; WebKit and HTTPS offline not run. No rights clearance or remote HEAD verification. Full research memo and source-review evidence are kept in the private handoff, not a public upload.

---

## RC4 Batch 4 — private research checkpoint

**HOLD.** Golden-specific healing values and quest-source consistency reconciled; 160/160 synthetic Chromium behavioral and research checks, static/preview PASS, 1064/1189 strict historical assertions (same 125 failures). Browser-origin, HTTPS offline, WebKit and public source-rights gates remain pending. See `BATCH4_GOLDEN_RESEARCH_PRIVATE.md`. Cache release-5; storage key unchanged.

---

# RC4 Batch 3 — private release / research audit (2026-12-09)

**HOLD — not approved for a public merge.** Based on the supplied original main ZIP and Batch 2; no GitHub remote or live deployment verified, no personal save used. All source research and prior previews preserved. This is a targeted maintenance and integrity pass, not a complete gameplay or copyright audit.

## Changes
- Coverage display now uses the same 306 research-universe dates as the 13-category grid (old denominator: 311). Displays actual integrated profile, rank, enemy, encounter, item and natural skill counts with explicit gaps. Existing 68 legacy target-rank sets are labelled separately from the recovered 225 slots. All 69 quests have lifecycle records, but evidence remains partial.
- Fusion labels distinguish recovered higher-level profiles from ingredient-only entries and explain that the high-level recipe archives are not integrated. The 90 original structured profiles and 115 recovered profiles are not treated as equally verified. Normalize the abbreviated Hanged Arcana in the recovered profile display; underlying research records remain unchanged.
- Correct the browser QA cache expectation by deriving the expected name from the candidate worker, rather than hard-coding release-2. Block service workers in the storage migration test to avoid a cached baseline masquerading as an upgraded app. Keep offline HTTPS testing in a separate context with service workers allowed. Bump runtime cache to `inaba-web-v090-rc4-release-4`. Historical smoke assertions are unchanged apart from the expected new cache identifier.
- Add 12 required research integrity/coverage regression assertions to both browser engines. No test bypass, weakened assertion, or historical failure waiver.

## Fresh local evidence
- Chromium DOM with synthetic storage: **152/152** (90 original + 15 supplement + 35 reconciliation + 12 research checks), consecutively, zero page errors. This does not establish actual-origin persistence, actual browser downloads, or WebKit behavior.
- Static release and frozen v0.8.36 preview checks: PASS.
- Historical smoke: **1064/1189**, 125 failures. The exact failed assertion list matches Batch 2; none were suppressed or newly failed. The required CI remains red.
- Attempted real loopback Chromium navigation returned ERR_BLOCKED_BY_ADMINISTRATOR. Actual-origin/HTTPS offline/WebKit CI still needs execution. Active old service worker to new worker lifecycle and physical Safari are also unverified.

## Research evidence (non-spoiler)
- 306 dates x 13 categories = 3978 cells: 1840 verified no entry, 383 source cross-checked, 350 conditional, 20 save-dependent, 825 indexed unverified, 89 source conflict, 471 not researched. Classified != verified. There is no new North American Switch gameplay verification.
- 205 individual standalone profiles resolve with the corresponding base level and Arcana (one spelling alias normalized in five entries); 90 structured originals + 115 recovered, 21 separate party forms. 1398 natural learnset rows; 183 structured skill definitions do not cover all later skill metadata. 225 rank slots and 51 recovered wording records; slots are not all verified dialogue. 69 quest lifecycle records; 237 enemy rows, 39 encounter records, 519 gear, 220 material, 89 consumable rows. Counts do not establish complete or correct gameplay data.
- Integrated normal fusion: 6160 distinct ingredient pairs, 88 targets, 2 fixed specials, 205 indexed identities. Archive-only research: 2331 + 5847 = 8178 pairs in the 49–55 and 56–70 documents, with unresolved formula differences. Neither archive imported. There are gaps between and beyond the researched bands. Do not add these counts to the live matrix.
- Rechecked registered external references 2026-12-09: ArcanaFuse lists 205 Personas and treats a fusion with no in-range result as invalid (https://arcanafuse.com/p4-golden/personas/ and https://arcanafuse.com/p4-golden/fusion-calculator/). VelvetCalc lists 205 and describes using the strongest available result when a cross-Arcana target exceeds the range (https://velvetcalc.com/p4g/ and https://velvetcalc.com/p4g/guides/how-fusion-works/). Conflict remains; this is a source comparison, not an in-game test. No gameplay claims or classification changed.
- Prioritize checking the 89 source conflicts and 825 indexed-unverified cells before claiming full accuracy; 471 missing cells remain. Focus on reached-day availability, item acquisition and quest constraints, exact rank gates/points and normal fusion edge cases. Integrate the documented higher-level recipes only after formula review and separately scoped approval.

## Public release / source rights
- Rechecked https://megatenwiki.com/wiki/Megami_Tensei_Wiki:Copyrights : wiki contributions generally CC BY-NC-SA 4.0 with attribution, noncommercial and share-alike conditions; official ATLUS assets separately protected. Public https://github.com/aqiu384/megaten-fusion-tool does not establish a usable license from the reviewed page. The previous rights review still applies. Do not assume attribution alone clears exact dialogue, guide expression, source compilations, or game assets. No new permission obtained. This is not legal advice.
- Preserve all private data. A factual-summary public version or removal of specific protected content requires explicit scope approval; this batch did not silently remove research. No exact release payload is publicly cleared.
- The release must be tested on the exact rights-reviewed head; don't publish the HOLD archives or use a public PR to test uncleared material. Retain the original backup and do not share your save.

---

# RC4 release check report — 2026-12-08 (reconciliation patch)

**Status: second reconciliation batch completed locally; not public merge-approved.** No remote repository, live site or personal save accessed. Based on the owner-supplied main ZIP, not a verified live head. No new research or broad feature expansion; RC2 populated research retained.

## Fixes
- Bound week/date selection to the playable calendar, including first and last partial weeks. Preserve saved date when browsing.
- Restore reached optional homework answer disclosure in Today. Unreached dates stay weather-only.
- Correct saved floor-confirmation wording and keep explicit floor and boss confirmations independent.
- Show absolute rescue deadlines once the corresponding objective is reached; do not reveal unreached objectives or identities. Keep the December recommended clear date separate and within its seven-day boundary.
- Display supported current-rank stat gates and per-choice requirements only when the relevant numeric/wording records match. Preserve provisional confidence, branch and date safeguards. Keep base CP distinct from matching-Arcana multipliers.
- Protect against malformed nested save imports without discarding compatible old or unknown fields. Preserve the original storage key and backup format.
- Update the release identifier and complete-release cache. Historical preview files are untouched.
- Add the new release-contract suite to Chromium and WebKit CI. Do not bypass the old required smoke job.

## Reconciliation patch
- Detailed planner previews now use the same reached-date safeguards as Today. Its seven-day outlook is weather-only; the calendar shortcut retains the preview date without persisting it.
- Optional missable reminders use generic descriptions within seven days; exact future content stays hidden. Reached objective deadlines retain their separate policy.
- Early ordinary enemy references and global search no longer reveal unreached early areas. Reached floor and boss checks remain independent.
- Nested save validation rejects malformed date-keyed preparation and time-slot records. Import file-read failure is caught. Source-specific Social Link labels distinguish branch, gate, and conflicting rank records without silently combining point vectors.
- Complete-release cache identifier now ends in `release-2`. Existing previews, storage key and populated data unchanged relative to RC4.
- Browser CI now includes 15 additional regression contracts and actual-origin download/canceled-import/confirmed-import checks. No legacy check disabled.

## Second reconciliation batch
- Exact Arcana/rank/branch matching rejects incorrect archived ID mappings. Date gates apply to exact indexed rank records even when the working table has no linked ID. Source-specific wording/points remain separate when vectors disagree. Conditional and relationship-sensitive prompts remain hidden. Locked, available and tied choices distinguish source-specific scoring from verified availability; no rank-up is guaranteed. Club changes require a fresh disclosure.
- Reached Calendar details expose date-specific candidate arrays with safe labels and source comparison tags; no future details. Quick Reference restores the reached cooking heading; Inventory distinguishes blank/unknown from zero. Build coach exposes selected-skill source terminology only after target confirmation.
- No changes to the populated source objects, data files, original save key/schema or historical previews in this batch. Cache identifier ends in `release-3`.
- Add 35 targeted regression contracts to required Chromium/WebKit browser CI, including exact current-rank choices, date gates, branch switches and reached daybooks. All original smoke assertions retained.

## Local results
- 90/90 original RC4 behavioral assertions plus 15/15 first-batch and 35/35 second-batch reconciliation assertions (140/140 total, also verified consecutively on one page) in real Chromium DOM, with inline fixture and synthetic storage; zero page errors. This is not actual-origin storage testing.
- Four backup edge checks pass (JSON blob payload and filename, canceled import, malformed nested import, confirmed import). Download intercepted; actual file write not tested.
- All nine synthetic integration groups pass (save upgrade/rollback/import, 25 pages, five Persona tabs, populated 205 standalone and 21 party-form records, 225 rank slots, 69 quests, manual progress, date controls, corrupt-save guard and mobile width).
- Static release suite passes: all 24 loaded modules, offline asset existence, version, initial save, worker cache simulation and scope isolation.
- Frozen v0.8.36 preview integrity passes (24 scripts, 27 offline assets).
- Targeted spoiler checks pass (future dates, stats/deadlines, club branches and unreached party forms). Not a comprehensive spoiler certification.
- Legacy suite: **1064/1189 passed; 125 failed**. Previous 1062/1189 result improved by two original assertions; no new failure. Original RC4 1063/1189 and all previous evidence preserved. No historical check waived; strict smoke CI remains red.
- Actual browser navigation blocked by administrator policy on both localhost and 127.0.0.1; no actual-origin persistence, WebKit or HTTPS offline result. CI is configured and syntax-checked, but has not run. Actual browser download and offline persistence remain pending. Physical Safari remains untested.

## Release gates
Keep the main site unchanged. Do not upload full candidate or private source evidence to public branches until public redistribution obligations are reviewed. Factual game mechanics and independently written factual descriptions differ from protected source prose, compilations, exact dialogue and official assets. Source rights are not cleared by this audit. Keep all private research intact; a reduced-content public build would need explicit owner approval and a separate review. No new permissions obtained.

Before merge: reconcile the remaining raw legacy assertions against exact new behavior (do not simply ignore); run the configured actual-origin browser tests on the exact approved head; confirm source rights/attribution, full spoiler audit, physical device and existing-save backup. This package is a private checkpoint, not an upload authorization.
