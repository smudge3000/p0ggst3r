# Current project directive — personal-use Inaba Log (2026-12-11)

**This directive supersedes older public-preview, redistribution-clearance and release-readiness instructions elsewhere in this historical working file.**

Inaba Log is the owner's private Persona 4 Golden companion. It is for one person's use. It is not a public product, commercial release, public beta or redistribution project.

- Do not make publisher permissions, third-party redistribution clearance, MIT compatibility, public-payload review or public release readiness prerequisites for completing the private application.
- Do not create a public repo, public PR, public staging URL, merge to production, deploy, publish or change either main branch unless the owner explicitly changes this instruction.
- Continue preserving source citations, provenance, platform labels, source disagreements, factual/expressive distinctions and uncertainty. Personal use does not erase copyright restrictions and is not a claim of legal clearance; do not redistribute the private candidate.
- Retain the P4G calendar envelope in the private application: 2011-04-11 through 2012-03-20 inclusive (345 calendar labels). Preserve the distinction between calendar labels, the 306-date research/coverage universe, route-dependent skips and dates with no ordinary free-time activity. Do not replace it with a generic planner merely because an earlier public-preview review held the date range for redistribution.
- Prioritize working gameplay tools, mobile usability, data integrity, save compatibility and honest QA. Daily Plan remains the primary decision surface; keep the dark-only iPhone Safari design and the seven-day spoiler boundary.
- Save key remains `inaba-log-v01`. Use synthetic saves for QA. The owner has reported no current personal save, so there is no existing-save backup gate at this time. Never request or create a personal save.
- Preserve the original historical test suite and expected values. Report inherited failures honestly; use focused replacement tests to verify current behavior rather than deleting or weakening old assertions.
- Physical iPhone Safari remains a real validation goal. Do not substitute desktop/mobile emulation or a public staging URL. Find a genuinely private device-access route before claiming device QA.
- GitHub Pages is the only previously authorized hosting platform; never use Netlify. No hosting/deployment action is authorized by this directive.

**Current private working location:** `smudge3000/inaba-log-private-review`, branch `work/rc4-approved-targeted-fixes`. Work only on that branch. Keep private `main` and production `smudge3000/p0gger0n1` read-only. PR #87 remains untouched.

Historical rights-clearance reports remain archived as records of a hypothetical public-distribution review. They are not current engineering blockers for this personal project.

---

## v0.9.0-rc4 — Batch 4 private research checkpoint (2026-12-09)

**HOLD — private testing only.** Targeted Golden-specific item and quest research reconciliation; see `BATCH4_GOLDEN_RESEARCH_PRIVATE.md`. 160/160 synthetic-storage Chromium checks; 1064/1189 strict historical assertions remain unchanged. Actual-origin browser, public-source scope and required CI gates remain open. All research archives and frozen previews preserved; no save-key changes.

## v0.9.0-rc4 — Batch 3 private maintenance checkpoint (2026-12-09)

**HOLD; not approved for public merge.** Coverage labels now reflect the recovered data, calendar totals reconcile, and release browser checks use the current cache ID. Fresh local synthetic-storage Chromium: 152/152; static and frozen preview checks pass; legacy smoke 1064/1189 with the same 125 failures. Actual-origin, WebKit, HTTPS offline and source-rights review remain pending. See `RELEASE_QA.md`. No gameplay data, historical previews, or save-key changes.

## v0.9.0-rc4 — private release-check candidate (2026-12-08)

**Not published; not approved for merge.** RC4 retains RC2 research and original save integration, addresses calendar bounds, reached homework, rescue-deadline safeguards and matching rank-gate display. 140 current behavioral checks and nine synthetic integration groups pass; 125 historical smoke assertions still fail. Four synthetic backup edge checks pass. Actual-origin CI and public-source review remain pending. See `RELEASE_QA.md`. This is based on the owner-supplied main ZIP, not a verified remote commit.

## v0.8.36 merged release and verification — 2026-12-06

- **Merged:** PR [#106](https://github.com/smudge3000/p0gger0n1/pull/106) was squash-merged into `main`. Merge commit / release head: `0b96f9add09c26522031cdc40edccaa58116c359`. The branch candidate was `f091b43550154b87a09a315609ef45fb580afed0`.
- **Exact-candidate full QA PASS:** Actions [#3314](https://github.com/smudge3000/p0gger0n1/actions/runs/47691603909) passed on the exact candidate SHA: smoke **1,189/1,189**, preview integrity **24 scripts / 27 offline assets**, desktop and mobile Playwright QA, date/rescue checklist persistence, offline reload, and **0 browser errors**. Screenshot artifact: [16005146945](https://github.com/smudge3000/p0gger0n1/actions/runs/47691603909/artifacts/16005146945).
- **PR and post-merge checks PASS:** Actions [#3315](https://github.com/smudge3000/p0gger0n1/actions/runs/47692249003) passed the PR smoke check on the candidate SHA. Actions [#3316](https://github.com/smudge3000/p0gger0n1/actions/runs/47692312703) passed post-merge smoke on the exact merge SHA. Browser QA was skipped in these two follow-up runs; the full desktop/mobile browser QA is the exact-candidate #3314 result above.
- **GitHub Pages deployment CONFIRMED:** Pages deployment run [#168](https://github.com/smudge3000/p0gger0n1/actions/runs/47692311690) completed successfully for exact merge commit `0b96f9add09c26522031cdc40edccaa58116c359`. Live site: https://smudge3000.github.io/p0gger0n1/. GitHub Pages only; never Netlify.
- **Screenshot caveat:** the mobile Social Links screenshot in artifact 16005146945 captured the navigation drawer open, obscuring part of the page. Mobile browser assertions passed; treat this as a screenshot-capture-state issue, not a failed layout test. Correct the capture harness if screenshots are regenerated.
- **Manual-device limitation:** physical iPhone Safari testing remains **NOT RUN**. Automated mobile browser QA is not a substitute.
- **Scope preserved:** no save-key/schema change, canonical gameplay-data or source-pool change, automatic progress inference, inventory/quest ownership inference, or optional-hangout content expansion. Manual rank/attendance/quest/inventory tracking, encounter-confirmation safeguards, seven-day spoiler boundary and source/platform distinctions remain. PR #87 remains untouched.
- **Current working direction:** continue gameplay-informed usability improvements without redoing v0.8.36. Keep Daily Plan the primary decision surface; focus next on clarity/actionability of Social Link rank requirements and answer references, owned-Persona/fusion/S-Link connections, and Persona detail/acquisition/fusion navigation. Capture actual in-game friction before expanding scope.

---


---

## v0.8.36 Social Link and Persona functionality pass — 2026-12-06

- **Status:** unmerged candidate on `gameplay-feedback/v0.8.36-plan-first-flow`. Do not merge or publish without explicit authorization. `main` and PR #87 were not modified by this pass.
- **Social Links:** added All / Tracked / Available-or-check-today / Upcoming-not-yet-unlocked / Conditional-or-restricted filters. Next-rank answer rows surface indexed base-point targets where available. Eligible, date-visible next-rank candidates can be explicitly added to the matching Daily Plan date and Afternoon/Evening slot; this appends a planning note only and does not confirm attendance, availability or rank-up. Matching Arcana now links directly to the Persona Index with that Arcana filter selected.
- **Persona Index:** added sorting by level, name or Arcana; full-profile / summary-only coverage filters; and temporary side-by-side comparison for up to two full profiles, covering base stats, affinities and natural skills. Summary-only records cannot be added to comparisons. Selected detail panel and search/filter context remain separate.
- No canonical gameplay data, source research, save keys, save schema, inventory, quest state or automatic completion inference changed. Optional hangouts remain metadata-only; spoiler and encounter-confirmation gates remain in force.
- **Verification history:** Actions #3269–#3288 covered earlier fixes. Actions #3297 (run `47690396616`) passed smoke, isolated preview integrity and desktop/mobile Playwright QA on exact head `62f3b283555dcb76a556dd2e07484a543e848920`; browser screenshots are in artifact `16004847441`. The later plan-first usability follow-up commits are newer than that verified checkpoint and require their own exact-head run before being called tested.
- Physical iPhone Safari remains **NOT RUN**. GitHub Pages only. Never Netlify.

## v0.8.36 plan-first functionality candidate — 2026-12-06

- **Status:** implementation candidate on `gameplay-feedback/v0.8.36-plan-first-flow`, based on `main` HEAD `377450b2ef56c8c3dd6c4b194de74479b5f50702`. Not merged or published. Do not deploy or merge without explicit authorization in the current conversation.
- **Daily Plan:** selected date first, then the activity checklist. Beneath it, a two-column support grid orders Datebook, deadline reminders, next-step recommendations and rescue progress. Progress / Social Link planning and the seven-day outlook remain collapsible reference cards. Date-specific activities, quest opportunities and one consolidated Today’s answers panel remain visible in the Datebook.
- **Persona Index:** adds an accessible pressed state to the selected row; existing selection, search and filter behaviour is preserved. No automatic selection changes.
- **Social Links:** no code changes in this pass. Next functionality stream should make availability, next-rank requirements and answer references easier to act on, while preserving manual rank tracking and encounter-confirmation safeguards.
- No canonical gameplay data, source research, save keys, save schema, quest state, inventory state or automatic completion inference changed. Spoiler and optional-hangout boundaries are unchanged.
- **Verification checkpoint:** Actions #3261 passed 1,178/1,178 smoke tests and preview integrity (24 scripts / 27 offline assets) on the preceding code checkpoint. Its browser QA reached the mobile date-preview test but failed because the test attempted to click a date inside the collapsed seven-day drawer without opening it first. The browser test was corrected to open and assert the drawer, and the responsive two-column/one-column layout is now explicitly checked; follow-up Actions #3266 is pending. Treat the current branch as not yet fully browser-verified until that exact-head run completes. Physical iPhone Safari remains **NOT RUN**.
- v0.8.35 Pages deployment #164 for merge commit `9a6bb72fd20fba7720e28ac22c2726b4e2c3ca97` has not been independently confirmed in this session; do not claim a live deployment from the Actions smoke result alone.
- GitHub Pages only. Never Netlify. PR #87 remains untouched.

## v0.8.35 practical Daily Plan actions — 2026-12-06

- **Merged:** PR [#105](https://github.com/smudge3000/p0gger0n1/pull/105) was squash-merged into `main` at `9a6bb72fd20fba7720e28ac22c2726b4e2c3ca97`. Post-merge Actions [#3197](https://github.com/smudge3000/p0gger0n1/actions/runs/47670265685) passed the smoke suite and isolated v0.8.35 preview integrity check. Physical iPhone Safari remains **NOT RUN**. GitHub Pages is the only deployment target; do not claim live deployment until separately confirmed.

- Individual Add to plan actions append a chosen Afternoon/Evening candidate to the matching date and slot without overwriting existing notes or marking completion. The generic bulk-fill action is removed.
- Afternoon and Evening time costs are explicit; free errands remain separate no-slot activities.
- Datebook and deadline information now precede generic suggestions. Compact in-page jumps link to Activities, Datebook, Deadlines, Suggestions, Progress and the seven-day outlook.
- Hide completed activities is reversible and filters checked rows without changing saved completion state.
- No gameplay data or source research changes. Quest acceptance, inventory ownership and activity completion remain manual. Existing save structure, spoiler limits, optional-hangout metadata-only handling and GitHub Pages-only deployment are preserved.
- **Exact-head verification PASS:** Actions [#3186](https://github.com/smudge3000/p0gger0n1/actions/runs/47667972306) completed successfully on `dd5932a2b655e7ad59bb99a7a761d15b02a9a00f`. Smoke suite: 1,177/1,177; isolated preview integrity: 24 scripts / 30 offline assets. Desktop and mobile Playwright QA both passed, including Daily Plan rendering, saved date/rescue checklist persistence after reload, offline reload with 30 cached assets, and zero browser errors. Eight screenshots were uploaded in [artifact 15995885150](https://github.com/smudge3000/p0gger0n1/actions/runs/47667972306/artifacts/15995885150). Latest documentation-updated candidate HEAD `9b95d4ab385eae74c5727ca543df4fdd73b048ae` also passed Actions [#3191](https://github.com/smudge3000/p0gger0n1/actions/runs/47668238198): smoke 1,177/1,177, preview integrity 24 scripts / 30 offline assets, and desktop/mobile Playwright browser QA. The latest-head run confirmed Daily Plan and other tested sections rendered on desktop and mobile, saved date and rescue checklist survived reload, offline reload passed with 30 cached assets, and browser errors were zero. Eight screenshots: [artifact 15995233245](https://github.com/smudge3000/p0gger0n1/actions/runs/47668238198/artifacts/15995233245). Physical iPhone Safari remains NOT RUN.

## v0.8.34 Plan-first usability refinement — 2026-12-06

- **Navigation:** Daily Plan is now the default home and the former Overview tab is retired. It repeated recommendations, rescue progress and deadline reminders already shown in the Plan. Level and rescue progress remain visible in the compact status strip; the Plan keeps the actionable recommendations, rescue card and deadline radar.
- **Date preview:** tapping a date in the Plan's seven-day outlook previews that date in the Plan itself. The preview remains separate from the saved in-game date and tracked progress. The full Calendar remains available through the Plan's calendar action. Returning to Today always opens Plan and resets the preview to the saved game date.
- **Plan content:** date-specific classroom, cooking and homework answers remain available in the selected date's Plan; fixed late-game skip dates are explicitly labelled as having no regular playable day. Time-sensitive recommendations, deadlines and rescue reminders appear before answer/reference cards.
- **Scope:** no save-schema/storage-key changes, gameplay-data edits, research changes, or automatic progress inference. GitHub Pages only. Candidate remains unpublished pending explicit authorization.

## v0.8.34 gameplay feedback candidate — 2026-12-06

- **Status:** verified focused Plan usability candidate on `gameplay-feedback/v0.8.34`, in draft PR [#104](https://github.com/smudge3000/p0gger0n1/pull/104). Not merged or published. GitHub Pages remains the only deployment target.
- **Plan:** combined the selected date and priorities in one card; shortened “What should I do next?” to two visible actions with expandable reasons and a collapsed remainder; shortened quest/preparation guidance; changed the outlook to seven compact, always-visible dates.
- **Exact-head verification:** Actions #3064 (run [47616040471](https://github.com/smudge3000/p0gger0n1/actions/runs/47616040471)) passed **1,170/1,170 smoke checks**, preview integrity (**24 scripts / 30 offline assets**), desktop/mobile browser QA, date/rescue-checklist persistence, offline reload and **0 browser errors**. [QA screenshots](https://github.com/smudge3000/p0gger0n1/actions/runs/47616040471/artifacts/15973700841).
- Existing save schema, manual progress, quest acceptance/completion safeguards, source/platform caveats, dark-only presentation and seven-day spoiler boundary are unchanged. No gameplay data or source research changed. Physical iPhone Safari remains **NOT RUN**.

## v0.8.33 published release — 2026-12-06

- **Published:** PR #103 was squash-merged into `main` at `f7b9592631d35a6b8fb3c34fba99dab8f7c6bc15`. GitHub Pages deployment #162 succeeded for that exact commit.
- **Post-merge:** Actions #3054 passed post-merge smoke and preview-integrity checks. Exact-candidate desktop/mobile browser QA passed on PR #103; physical iPhone Safari remains **NOT RUN**.
- PR #87 remains open, draft and untouched. GitHub Pages only; never Netlify.

## v0.8.33 published release — 2026-12-06

- **Published:** PR #103 was squash-merged into `main` at `f7b9592631d35a6b8fb3c34fba99dab8f7c6bc15`. GitHub Pages deployment #162 succeeded for that exact commit.
- **Post-merge:** Actions #3054 passed post-merge smoke and preview-integrity checks. Exact-candidate desktop/mobile browser QA passed on PR #103; physical iPhone Safari remains **NOT RUN**.
- PR #87 remains open, draft and untouched. GitHub Pages only; never Netlify.

## v0.8.32 published release — 2026-12-06

- **Published:** PR #102 was squash-merged into `main` at `f9a43fde56d81292110027e9627d3b5253646590`. GitHub Pages deployment #161 (run `47610859975`) completed successfully for that exact merge commit.
- **Post-merge verification:** Actions #3039 (run `47610860855`) passed smoke and isolated-preview integrity. Browser QA was skipped on the main push; exact-PR-head Actions #3034 passed desktop/mobile browser QA, offline reload, saved-date/rescue-checklist persistence and zero browser errors. [Actions #3039](https://github.com/smudge3000/p0gger0n1/actions/runs/47610860855) · [exact-head browser QA #3034](https://github.com/smudge3000/p0gger0n1/actions/runs/47610490576).
- PR #102 is merged. PR #87 remains open, draft and untouched. The research branch was not merged wholesale.
- Physical iPhone Safari testing remains **NOT RUN**. GitHub Pages only; never Netlify.

## v0.8.31 published release — 2026-12-06

- **Published:** focused PR #101 was squash-merged into `main` at `17083482af39e130f2cd48fef970aa3ce7d5e18e`. GitHub Pages deployment #156 (run `47606640680`) completed successfully for that merge commit. Live site: https://smudge3000.github.io/p0gger0n1/.
- **Post-merge verification:** main Actions #2969 (run `47606641294`) passed 1,154/1,154 smoke checks and v0.8.31 preview integrity (24 scripts / 30 offline assets). Browser QA was skipped on the main push; the same application candidate passed desktop/mobile browser QA on research Actions #2967, including date/rescue-checklist persistence, offline reload and zero browser errors.
- **Release correction:** the header's accessible app-version label now matches visible v0.8.31. Root `index.html` and `preview/v0.8.31/index.html` are byte-identical. Existing save key/schema and manual progress are unchanged.
- **Bounded Item/Equipment review:** Inventory has a collapsed eight-row Daidara material-sale unlock crosswalk with direct Quest Journal links. The quest-linked Shiroku exchange route is already rendered through the existing Q67 acquisition route; do not create a second 34-row catalogue. Preserve sale-versus-hand-in quantities, stock, consumption, repeatability, floor and source caveats.
- **Persona evidence review:** 226/226 individual forms have profile-level records; 0/226 meet full acceptance. Existing blockers remain: no supported P4G individual-skill inheritance-exception list, incomplete exact-floor/encounter and first-acquisition evidence, no direct North American Switch capture, and named source/platform disagreements. The approved source pool does not resolve these safely; do not repeat extraction or promote unsupported claims.
- PR #101 is merged. PR #87 remains open, draft and untouched. The research branch was not merged wholesale.
- Physical iPhone Safari testing remains **NOT RUN**. GitHub Pages only; never Netlify.

---
## Quest Journal visible-column update — 2026-12-06

- Replaced the text-heavy quest cards and expandable practical-detail sheets with a visible-column Quest Journal. Desktop uses a compact multi-column sheet; mobile presents the same fields as stacked rows. The user explicitly prefers seeing useful information immediately without opening each quest.
- Visible fields reuse the existing 69 quest records and acquisition/practical-guidance data: quest, giver/location, availability and prerequisites, acceptance/deadline evidence, required items and routes, objective/next action, hand-in, reward and manually selected progress.
- Added Items needed and Upcoming deadlines filters plus sorting by deadline, availability or name. Existing status values and unlock flags remain manual; no inventory, acceptance or completion is inferred.
- Preserved the seven-day reveal boundary, encounter-confirmation rules, source/platform caveats and deadline uncertainty. Root and preview/v0.8.30/index.html are synchronized.
- Browser QA and smoke checks must verify the visible desktop/mobile rows and filter controls. Exact candidate checks must pass before merging to main.
- The user explicitly authorized merging/publishing the tested candidate to GitHub Pages on 2026-12-06. Never use Netlify. PR #87 remains untouched. Physical iPhone Safari testing is still NOT RUN until performed.

## Permanent dark mode — 2026-12-05

- The research-branch v0.8.30 candidate is dark-only: new saves, existing saves, imported backups and future saves all render dark.
- Legacy `dark: false` values normalize on load; every save writes `dark: true`. The `inaba-log-v01` storage key and save schema remain unchanged, and gameplay progress is preserved.
- The Settings page explains that dark mode is always on; the light-mode toggle is removed. Browser theme-color and installed-app manifest colors remain dark.
- Root `index.html` and `preview/v0.8.30/index.html` remain byte-identical, as do their manifests.
- The exact-candidate iPhone Safari touch/layout session remains **NOT RUN**. v0.8.30 remains unpublished; no deployment, PR #87 change, or production-root change was made.

---

## Current personal-use and iPhone usability checkpoint — 2026-12-06

Inaba Log is a personal guide for one user. The practical product priorities are a mobile-friendly HTML site, dark mode by default, strong visual hierarchy for the most important plans/deadlines/actions, and intuitive iPhone touch interaction. Broad public-audience accessibility conformance is not the current acceptance target.

The tester has an iPhone only. Keep the iPhone touch/layout session **NOT RUN** until it is actually performed on the exact v0.8.30 candidate. The optional VoiceOver session is also **NOT RUN**, but VoiceOver is not a required gate. Desktop and Android checks remain **BLOCKED / NOT IN SCOPE** for this single-user workflow, not release blockers. Large-text/zoom and exact 320 CSS px checks are not required acceptance items.

The exact v0.8.30 candidate remains unpublished and is not currently accessible from the phone. Published v0.8.29 is not acceptance evidence for v0.8.30. Do not publish/deploy without explicit authorization.

Latest verified branch HEAD: `be8484fdb0d8bd5c74030b0b01f9c6037a33b573`. Actions #2868 ([run 47595314595](https://github.com/smudge3000/p0gger0n1/actions/runs/47595314595)) completed successfully on that exact HEAD. The prior v0.8.30 automated evidence remains 1,142/1,142 smoke checks, preview integrity 24 scripts / 30 offline assets, automated desktop/mobile browser QA, offline reload and zero browser errors. This does not count as an iPhone manual session.

See `ACCESSIBILITY_MANUAL_TEST_RECORD.md` for the reduced, honest manual record.

---

## Manual iPhone usability check

Use `ACCESSIBILITY_MANUAL_TEST_RECORD.md` for the one relevant hands-on check: operate the exact candidate in iPhone Safari with VoiceOver off, checking navigation, tap targets, scrolling, orientation, dark-mode readability and the ability to use the guide comfortably. The optional VoiceOver checklist is retained for reference only. The manual accessibility record remains open as a record of unperformed checks, but it is not a blocker to the personal-use product direction.

---

## Accessibility acceptance standard — 2026-12-05

The v0.8.30 mobile navigation drawer's detailed pass/fail criteria and manual test protocol are recorded in `PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md`. Automated checks cover drawer state and focus behavior, but manual keyboard-only, real screen-reader and physical-device/touch sessions remain outstanding. Overall player-facing readiness remains **PARTIAL / NOT PASSED** until those sessions are documented.

---

## Exact-head Actions #2857 verification — 2026-12-05

- Verified branch `research/full-game-database-foundation` at exact HEAD `aa2462d85d67e4bfd9764b789da4324d0fb76d27`. Actions #2857 [run 47580844080](https://github.com/smudge3000/p0gger0n1/actions/runs/47580844080) completed successfully on that exact commit.
- Smoke tests passed **1,142/1,142**; isolated v0.8.30 preview integrity passed **24 scripts / 30 offline assets**.
- Desktop browser QA passed for Calendar, Combat, Daily Plan, Quest Journal, Inventory and Rescue Tracker. Mobile browser QA passed for Calendar, Combat dock, weakness filter, quick dungeon selector, Daily Plan, Quest Journal, Inventory and Rescue Tracker.
- Selected date and rescue checklist persistence passed. Offline reload passed with 30 cached assets. **0 browser errors**.
- Six desktop/mobile screenshots are available in [artifact 15958601913](https://github.com/smudge3000/p0gger0n1/actions/runs/47580844080/artifacts/15958601913).
- Automated browser QA does not replace manual keyboard-only traversal, actual screen-reader sessions or physical-device/touch testing. Overall player-facing walkthrough readiness remains **PARTIAL / NOT PASSED**.
- June (390/390) and July (403/403) remain CLOSED. No gameplay data, app code, UI, tests, save structures, PR #87, production root, merge or deployment changed in this verification-only follow-up.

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

## June/July quest lifecycle visibility and navigation — 2026-12-05

- Daily Plan quest opportunities now render in the visible Plan area, outside the collapsed secondary datebook/reference disclosure. This also works on dates without a full datebook record.
- Every quest card type links to its existing Quest Journal record: upcoming opportunities, disputed acceptance-window checks and manually tracked requests. The journal opens filtered to the matching Q number. Link labels/descriptions clarify that navigation does not accept a quest or change save/tracker state.
- Cards distinguish guide-reported availability, prerequisites/access gates, unaccepted status, objective/in-progress action, hand-in, recorded reward, deadline confidence, item routes and evidence caveats. Recorded rewards are explicitly qualified by the source caveats below them.
- Added practical routes for Q20–Q35 and Q38; Q37 retains its existing route. No duplicate quest/item database or inferred inventory, acceptance or completion was introduced.
- Browser regression now sweeps all 61 June/July dates and validates each rendered quest card's journal link and lifecycle fields, alongside targeted Q20/Q25/Q31/Q34/Q38 route checks. Actions #2847 passed smoke, preview integrity and desktop/mobile browser QA.
- Root and v0.8.30 preview HTML and daily-life data are synchronized. June (390/390) and July (403/403) remain CLOSED. Overall walkthrough readiness remains PARTIAL / NOT PASSED.

---

## June/July quest navigation and browser-test correction — 2026-12-05

- Each upcoming Daily Plan quest card now has a direct **Open Qxx in Quest Journal** link. It opens the existing journal filtered to that exact quest record, rather than a generic unfiltered journal view.
- Browser QA now exercises this navigation and the Q20 fish route, Q25 date conflict, Q31 separate material/job path, Q34 quantity disagreement and Q38 garden input/output route. Quest-specific assertions run in an isolated fresh browser save so the test does not try to move the tracked game date backwards after the 61-date sweep. Route disclosures are opened explicitly for assertions; the seven-day spoiler confirmation remains enabled.
- Actions #2804 confirmed smoke 1,141/1,141 and preview integrity, but its browser test failed because the quest assertions ran after the test had advanced the saved date beyond the dates under test. The corrected assertions are in the current candidate; verify the exact final HEAD's Actions run before claiming browser QA passes.
- Root and v0.8.30 preview HTML are synchronized. Root and preview daily-life data are synchronized. June (390/390) and July (403/403) remain CLOSED.

---

## Preview data synchronization — 2026-12-05

- Synchronized `preview/v0.8.30/data/daily-life.js` with the canonical `data/daily-life.js` after adding the June/July quest guidance. The preview integrity check caught the missing data copy; both copies now have the same blob SHA.
- The prior smoke suite passed 1,141/1,141, but the preview-integrity step correctly failed on the stale data copy and skipped browser QA. A fresh exact-head run is required after this synchronization.

---

## June/July quest lifecycle UI — 2026-12-05

- Within the seven-day opportunity window, Daily Plan quest cards now expose registered prerequisites/access gates, existing quest-linked item routes, practical steps and evidence caveats. Cards are labelled **Not accepted · check availability**; no save state is inferred.
- Quest Journal status controls and accepted/collected Daily Plan entries clarify that statuses are manually selected only after confirming in-game.
- Added practical steps for Q20–Q35 and Q38 using existing quest guidance and item-dependency owners. Q37 retains its existing chest route. Disputed dates, rewards, quantities, floors, job gates and gardening timing remain visible.
- June/July **Plan first** remains. June 390/390 and July 403/403 remain CLOSED. No duplicate database or save schema was introduced.

---

## June–July quest lifecycle crosswalk — 2026-12-05

- Added `JUNE_JULY_QUEST_LIFECYCLE_AUDIT.md`, a practical crosswalk for June/July quest opportunities Q20–Q38. It reuses the existing 69-quest journal and item-acquisition research; it is not a duplicate database.
- The crosswalk separates working availability dates, giver/location, prerequisite, required item/action, acquisition route, quantity, hand-in, reward and uncertainty. It preserves Q21/Q22, Q25, Q32, Q33, Q34 and Q35 disagreements, plus the Q31 job/Okina gates and Q32→Q38 garden chain.
- June (390/390) and July (403/403) remain CLOSED. Player-facing walkthrough readiness remains PARTIAL / NOT PASSED. No canonical data, UI, tests, save schema or monthly classifications changed.

---

## June/July Daily Plan priority surfacing — 2026-12-05

- The June/July date-specific practical plan and selected missable reminders are now visible in a **Plan first** panel above the two free-time planning slots instead of being buried in collapsed reference disclosures.
- The panel distinguishes ordinary daily guidance from time-sensitive / potentially missable reminders and explicitly warns that guide notes do not confirm the user's save state.
- The change is limited to June and July; other months retain the existing Suggested checks disclosure. Root and v0.8.30 preview HTML are synchronized.
- Browser smoke now sweeps all 61 June/July dates for a rendered datebook, weather/time overview and visible priority panel, plus key content regressions on eight dates.
- This is a presentation improvement only. June (390/390) and July (403/403) remain CLOSED; retrospective player-facing readiness remains PARTIAL / NOT PASSED. Story choices, Social Link answer coverage, Marie triggers, full quest/item paths, encounter preparation and exhaustive missables remain gaps. Manual keyboard, screen-reader and physical-device QA remain outstanding.
- No new sources, canonical gameplay-data changes, save-schema changes, aggregate changes, production-root changes, PR #87 edits, merge or deployment.
- Verify the exact final branch HEAD against its automatic GitHub Actions run before claiming the new tests pass.

---

## Current continuation checkpoint — v0.8.30 accessibility + June/July readiness (2026-12-05)

- Branch: research/full-game-database-foundation; starting HEAD 8bdd0501440618a3057ef4b4907f429d194a90f4; exact-head Actions #2781 passed.
- The mobile drawer automated regression now covers closed-state keyboard/AT exclusion, focus entry, Escape, close restoration and forward/reverse focus order. Manual keyboard-only, actual screen-reader and physical-device/touch QA remain outstanding.
- This continuation adds a programmatic current-page state to the primary navigation and regression assertions; root and v0.8.30 preview HTML stay synchronized.
- June and July remain formally CLOSED (June 390/390; July 403/403) but the retrospective player-facing readiness gate is PARTIAL, not a full-playthrough pass. Existing datebooks, answers, deadlines and selected acquisition notes are useful; story choices, Social Link answer coverage, Marie triggers, full quest lifecycles, encounter preparation, logistics and exhaustive missables remain incomplete or evidence-limited.
- See PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md for the detailed June/July findings and next steps. No monthly closure or aggregate was reopened or changed.

---

## v0.8.30 mobile navigation accessibility — verification checkpoint (2026-12-05)

**Verified code/test commit:** `da383824845ebed23b0640507486ec0f8bc1dfea`  
**Actions #2778:** [run 47574166017](https://github.com/smudge3000/p0gger0n1/actions/runs/47574166017) passed on code/test commit `76e04c1eb62dd0e4f66e7cb5a2c9100c58394ccc`: smoke **1,141/1,141**, preview integrity **24 scripts / 30 offline assets**, desktop/mobile Playwright browser QA passed, zero uncaught browser errors. Six screenshots uploaded: [browser QA artifact](https://github.com/smudge3000/p0gger0n1/actions/runs/47574166017/artifacts/15955029064).

- Browser checks cover closed-drawer inert/hidden state, keyboard traversal exclusion, focus entry, Escape/toggle/destination restoration, and forward/reverse focus order between header, navigation and main.
- Root `index.html` and `preview/v0.8.30/index.html` are synchronized on the research branch.
- This is automated browser evidence, not proof of full keyboard accessibility. Manual keyboard-only traversal, real screen-reader testing and physical-device/touch testing remain outstanding.
- Production root, published preview, PR #87 and deployment state were not changed.

## v0.8.30 navigation regression-test harness compatibility — 2026-12-05

The first automated attempts exposed test-harness compatibility issues, not browser interaction failures: the lightweight smoke DOM does not implement `window.matchMedia` or `Element.removeAttribute`, and one existing assertion expected the old route-close implementation. The app now has a safe non-browser-test fallback for `matchMedia`, writes the explicit desktop `aria-hidden="false"` state through the harness-supported API, and the smoke assertion matches the new focus-restoration sequence. The failed runs are retained as failed checkpoints; only a later exact-head successful run can verify the final candidate.

## v0.8.30 mobile keyboard-navigation follow-up — 2026-12-05

**TL;DR:** The mobile navigation drawer now has an explicit closed/open accessibility state. When closed it is visually hidden, inert to keyboard focus and hidden from assistive technology. Opening moves focus to the first destination; Escape, the toggle, backdrop and destination selection close it and restore focus to the menu toggle. Desktop navigation remains a normal, exposed navigation landmark.

- Applied the same candidate markup and behaviour to root `index.html` and `preview/v0.8.30/index.html`; the two files are synchronized.
- Extended Playwright coverage for closed-drawer keyboard exclusion, assistive-technology visibility state, focus entry, Escape and toggle restoration, destination-close restoration, and forward/reverse focus order between header, navigation and main content.
- No game data, research/source records, spoiler/platform rules, save schema, localStorage key or player progress changed.
- **Verification pending:** check the exact final branch HEAD and matching Actions run before reporting test success. Automated browser tests do not establish complete keyboard accessibility or real assistive-technology compatibility.
- **Still outstanding:** manual keyboard-only review on real devices, actual screen-reader testing and physical-device/touch testing. No such manual session is claimed.
- No production-root change, merge, PR #87 modification or deployment.

## Current UI follow-up — 2026-12-05 (v0.8.30 candidate)

**TL;DR:** The published v0.8.29 preview has passed its browser QA. A focused v0.8.30 usability update is now being prepared on the research branch; it is not deployed or promoted.

- Branch: `research/full-game-database-foundation`.
- **Branch candidate (not deployed):** v0.8.30.
- The small dashboard rescue indicator now counts confirmed rescues across the same six records used by the full Rescue Tracker. The dashboard summary also reports total completion and the next dated deadline.
- Quest item/acquisition descriptions no longer escape already-safe formatted text a second time.
- Daily Plan date-specific events and one-time activities are surfaced in a short **Activities today** section. Secondary reminders, quest references, source confidence, coverage and longer-term progress are tucked into expandable sections.
- Afternoon and Evening schedule provenance is available through a collapsed **Schedule source** disclosure.
- Existing six rescue dates, recommended-date/deadline distinction, seven-day spoiler boundary, source/platform uncertainty and player save data are preserved. No new game claims, research records, save fields, localStorage keys or player-progress migrations were introduced.
- The published preview remains v0.8.29 at https://smudge3000.github.io/p0gger0n1/preview/v0.8.29/. Production root remains v0.8.25. v0.8.30 has not been published; do not promote it until exact-head smoke/browser QA and visual review pass. PR #87 remains untouched.
- v0.8.29 browser QA: Actions #2677 passed desktop/mobile navigation, requested pages, save persistence, 30 cached assets and offline reload. Earlier #2673 was superseded by that successful run.
- v0.8.30 verification is pending the final exact branch head and matching Actions result.

## Current site usability checkpoint — 2026-12-05

**TL;DR:** v0.8.29 is available as a side-by-side GitHub Pages preview and has passed desktop/mobile browser QA, save-persistence checks and an offline reload. The production root remains v0.8.25.

- App version: **v0.8.29**; service-worker cache: `inaba-web-v0829-month-grid-combat-dock-1`.
- Calendar months use a seven-column date grid with weekday labels, current/selected states and spoiler-safe date summaries. May remains a partial May 23–31 calendar; no earlier dates are invented.
- Combat adds a mobile-only bottom control dock for dungeon selection and weakness filters. It reuses the existing filters and enemy data; the regular search and desktop controls remain.
- No game data, research classifications, save schema, localStorage keys or existing player progress were changed. The service-worker cache was bumped with the app version.
- GitHub Actions **#2652** passed **1116/1116** on the implementation commit `5cf68373727f03f0540f26ec9d92177495c77012`; the follow-up documentation checkpoint was also verified by **#2653**, passing **1116/1116** on exact docs commit `5d3a64e834a31426c964480710f1a5f116e5a06c`: https://github.com/smudge3000/p0gger0n1/actions/runs/47557401002.
- November and December research are **CLOSED**. This pass does not reopen either month, restart the 69-quest audit or create another item catalogue.
- Published production root remains **v0.8.25**. v0.8.29 is available as a side-by-side preview at https://smudge3000.github.io/p0gger0n1/preview/v0.8.29/. Preview PR #89 introduced the isolated preview; latest published main commit is `d13870332f83ce3dffcf8af1eaaf1507109de1af`, deployed successfully by Pages run #146 [47562167458](https://github.com/smudge3000/p0gger0n1/actions/runs/47562167458). Actions #2677 [run 47562168284](https://github.com/smudge3000/p0gger0n1/actions/runs/47562168284) passed the main smoke suite and browser QA against the actual Pages URL. Desktop/mobile navigation, all requested pages, save persistence, isolated service-worker scope, 30 cached assets and offline reload passed; zero uncaught browser errors. Screenshot artifact: [v0.8.29 browser QA](https://github.com/smudge3000/p0gger0n1/actions/runs/47562168284/artifacts/15950950575). The research branch remains separate; PR #87 is untouched.

# Rescue Tracker usability pass — 2026-12-05

**TL;DR:** The guide now has a dedicated Rescue Tracker with date-based progress checklists, upcoming deadlines, a completed-rescue history and a small Today dashboard summary. The tracker has no missed/failed state. It keeps the seven-day future-detail boundary, reuses the existing deadline records, and preserves the legacy Kanji rescue flag and all existing save data.

- Six already-indexed rescue deadlines are surfaced: June 4, July 9, August 12, October 5, November 20 and December 24.
- December 22 is shown separately as the conservative recommended clear date for the December 24 absolute deadline. No unsupported earlier recommended dates are invented for other rescues.
- Preparation, dungeon exploration, final-objective and rescue-confirmation checkboxes save in additive `rescueProgress` data.
- Future dungeon/objective detail stays hidden until the date is within seven in-game days; deadline dates remain visible for planning.
- The existing `state.rescued` flag remains compatible with the first indexed rescue. Existing quest/item records and other saved progress are unchanged.
- No quest/item research was restarted and no deployment was performed.

# Daily Plan and Quest Journal usability pass — 2026-12-05

**TL;DR:** The Quest Journal now opens on an all-quests view instead of hiding unaccepted requests, and the Daily Plan now provides individual activity and Social Link checkboxes that save with existing progress. Normal character and Persona names remain visible; only identities explicitly tagged as major plot reveals are eligible for concealment. The seven-day future-detail boundary and existing save format remain intact.

**Verification:** GitHub Actions passed the smoke suite **1099/1099** during the completed UI pass. The latest continuation checkpoint records the exact branch head and matching run. No deployment was performed.

This pass builds on the existing 69 quest records and 76 quest-linked acquisition relationships. It does not restart the quest audit or create a second item catalogue.

# Quest implementation checkpoint — 2026-12-05

**TL;DR:** The first site implementation now connects all 69 existing quest records to structured item/acquisition relationships and surfaces the information in the existing Quest Journal, Daily Plan and Inventory. This extends the existing records; it does not create a second quest or item catalogue.

- `data/daily-life.js`: all 69 quest IDs now have an explicit item-dependency classification. The current map contains 76 quest-linked item/acquisition edges, including separate hand-in, material-unlock, equipment-purchase and exchange steps. Quiz/dialogue/task-only cases are explicitly marked as no retained item.
- `index.html`: Quest Journal now separates quest prerequisites from access gates, distinguishes documented deadline states from unknown deadline evidence, and exposes item quantities, acquisition routes, locations, sources, platform caveats and uncertainty. Daily Plan adds item routes to accepted/collected requests. Inventory adds a quest-linked acquisition route view.
- `tests/smoke.cjs`: regression coverage checks quest dependency ownership, separate quantities, exchange ordering, deadline/access presentation and inventory rendering.
- The seven-day future-detail boundary remains in place. Source conflicts and unknown quantities remain visible; no direct North American Switch verification is implied.
- The previous documentation-only Actions failure was caused by spoiler-name leakage in the public README. The overview wording has been generalized; the next matching Actions run will confirm whether the guard now passes.

The existing research audits remain the evidence authority. Reuse them; do not restart the 69-quest review or duplicate the catalogue.


---

## Required quest availability and site visibility audit — 2026-12-05

Quest research is not complete until all 69 quests have been checked for earliest supported acceptance date, giver/location, quest prerequisites and non-quest access conditions, completion requirements, deadline/acceptance window, and source uncertainty. The same information must ultimately be visible in the existing site. See [QUEST_RESEARCH_AUDIT.md](QUEST_RESEARCH_AUDIT.md) and [ITEM_ACQUISITION_RESEARCH_AUDIT.md](ITEM_ACQUISITION_RESEARCH_AUDIT.md) for the coverage inventory and remaining gaps.

The current data already has dated entries, giver/location fields and quest-prerequisite arrays for all 69 IDs, but those fields are not equivalent to fully verified availability: dates are first-listed working dates, empty prerequisite arrays do not prove no gate, only six records have structured deadline guidance, and 43 have supplemental practical steps. The Quest Journal displays some of this information, but structured conditions, explicit unknown/no-deadline states and complete practical guidance are not yet reconciled across all quests. Research/documentation only; no canonical data or UI changes are authorized in this pass.

## Item and acquisition audit — 2026-12-05

The user has authorized a research-only practical audit. See [ITEM_ACQUISITION_RESEARCH_AUDIT.md](ITEM_ACQUISITION_RESEARCH_AUDIT.md). The first evidence crosswalk now maps quest items and intermediate dependencies across Q23–29, Q31, Q34, Q37–40, Q44, Q46–52, Q54, Q58–64 and Q66–67. It separates requested items, sale-to-unlock materials, purchased equipment, trades, hand-ins and final rewards. The Q47/Q51 drop lock is retained; Q34's Golden quantity is now supported at five by the registered equipment table (the ten-count is the original Persona 4 threshold); Q60 weather/consumption and Q15/Q60/Q67 Guardian reuse remain unresolved; Q38 seedling yield and Q66 late-dungeon floor discrepancy remains open. Q67's Guardian-to-Mondo-Stone trade is at the Lady in White near the Shrine at night, followed by the night Pub exchange. Daidara's equipment/material/price table and Shiroku's 34 exchange outputs are now accessible from registered sources, with integration and platform verification still outstanding. The 69-quest review is not being repeated, and the 26 baseline-only records are not treated as empty. This remains research/documentation only: no canonical data, application/UI, tests, save structures, PRs, merges or deployment changed. Next: complete the remaining item-bearing quest crosswalk and reconcile the registered shop evidence.

---

## Practical guide research readiness — 2026-12-05

The consolidated research audit is in [PRACTICAL_GUIDE_RESEARCH_READINESS.md](PRACTICAL_GUIDE_RESEARCH_READINESS.md). December remains formally closed with documented limitations; all 69 quests have core records and have been reviewed, while unresolved quest evidence claims remain visible; the Persona database has 226 profile-level records but 0 fully accepted forms. This is a research-status summary, not authorization for UI work or a change to formal closure records.

---

## Quest audit source expansion — 2026-12-05

**Source-lineage note:** English-language community pages that may derive from Japanese guidebooks are eligible only as labelled derivative evidence. Pages from the same source family are not independent corroboration; raw Japanese-language sources and videos remain excluded.


The user authorized new English-language written sources for the 69-quest audit. Three targeted passes add claim-level evidence for Q21, Q22, Q35, Q37/Q47, Q40, Q41, Q47/Q51, Q52, Q54, Q55, Q57 and Q60, plus AstraVoy's January Q61–Q69 routes and prerequisites. It strengthens the Q47-before-Q51 warning and adds practical item/giver/acquisition details, but leaves reward, prerequisite, date and floor conflicts visible. No quest data or UI was changed. See [QUEST_RESEARCH_AUDIT.md](QUEST_RESEARCH_AUDIT.md) and [SOURCES.md](SOURCES.md). This source-policy expansion applies to quest research only; videos and raw Japanese-language sources remain excluded. English-language guidebook-derived pages are eligible only as labelled derivative evidence, not independent corroboration.

## Persona Database evidence update — 2026-12-04

The already-approved MTWildwood Tam Lin page is now accessible and its explicit P4G section independently lists the level-59 Enduring Soul progression entry. Section 80.6 records this narrow evidence improvement. Tam Lin's level-59 entry is no longer single-profile-source, but this is Steam-based reference data, not Switch capture. The remaining shared evidence gaps and the overall **0/226 fully accepted** status are unchanged.

## Persona Database research — current checkpoint (2026-12-04)

**TL;DR:** All 226 individual Persona forms now have profile-level research records. We have also audited the shared evidence gaps. Some facts still cannot be confirmed from the approved sources, so the database is **not complete yet**.

- Standalone structured profiles: **205/205** (research sections 57–76).
- Party forms: **21/21** across seven three-form chains (Fortune in section 69; the other six chains in section 78).
- Full individual-form scope: **226/226 profile-level reconciliations**. This is not a full acceptance/completion claim.
- The pinned Golden dataset's highest standalone base level is 93; all party forms are also below level 100. No records need to be invented for levels 94–100, and no scope beyond level 100 is authorized.
- Aqiu384 Golden data is pinned at commit 0b207612f6cdcff092e62af16f5c355271a1d892; file and importer SHAs are in section 56 and section 77.
- Section 79 records the final shared-gap audit. Remaining unresolved matters include statsm, Kamui Ice, individual inheritance exceptions, incomplete floor-level acquisition evidence, three fusion fallback counts, skill-effect disagreements and direct North American Switch verification.
- Do not regenerate the 8,178 completed normal-fusion pairs. Do not change canonical data, app/UI, tests, save structures, PRs or deployments.

See [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md) sections 56–79 and [RESEARCH_LEDGER.md](RESEARCH_LEDGER.md) for provenance and the next exact task.

---

## December evidence follow-up — 2026-12-05

At the user's request, a narrow post-closure follow-up reused the already-registered Neoseeker FAQ/Walkthrough v1.20 for December 8–22 day/night candidate metadata and two quest-date mentions (Q56 on Dec8; Q60–64 on Dec12). The direct page remains inaccessible, the claims are indexed-only, and platform/build is unspecified. The candidate lists differ materially from existing December lists and are not exhaustive. The quest-date mentions do not establish first availability and remain unresolved against other source dates.

This follow-up does **not** change December's December 4 formal closure result, date/category classifications, central coverage totals or the separate player-facing readiness disposition. Manual mobile, keyboard and screen-reader QA remains outstanding. No canonical data, UI, tests, save structures, PRs, merge or deployment changed. See [SOURCES.md](SOURCES.md), [QUEST_RESEARCH_AUDIT.md](QUEST_RESEARCH_AUDIT.md) and [RESEARCH_LEDGER.md](RESEARCH_LEDGER.md).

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

> **Status precedence (2026-12-04):** December 2011 is CLOSED under the closure summary above, with documented evidence limitations. Older December Phase 2 checkpoints retained below are historical snapshots and are superseded by that closure record. Do not treat their stale OPEN / NOT PASSED wording or old gap counts as current. Manual accessibility/browser QA remains a separate outstanding follow-up; it does not reopen December. The active workstream is the all-226 Persona database research described below.

---


**Current December Phase 2 checkpoint — 2026-12-04:** Verified branch head at the start of this evidence-documentation follow-up: `ff715d4520571b0d80d324898a529a57917c9cf9`; subsequent commits in this follow-up are documentation-only and are reflected in the live branch head. Actions #2279 (`47403104926`) completed against its exact prior head `f76bbd87c2b05c14c628054721147f8358878f38`: **1,078/1,079 passed**, with one legacy documentation-contract assertion requiring historical June–July PR #87 candidate/release reconciliation phrases. Automatic Actions #2282 (`47403603456`) was observed running against earlier documentation head `7d850713ec9efd0e7ea896f2fc634a4995e34d51`; no exact-head run for `ff715d4` was returned at the latest check. No tests were manually run or rerun. November is **CLOSED**; December monthly closure is **OPEN**; player-facing readiness is **NOT PASSED**. The existing source pool produced one new indexed-only Neoseeker December roster extract for Dec8–22 through a materially different search-index route; the page remains inaccessible directly and is a PC walkthrough. It supports positive candidate metadata only, not guaranteed availability, exhaustive rosters or Switch capture. No formal classification changed. December remains 351 applicable cells: 92 not researched, 38 indexed/unverified, 128 verified no-entry, 56 conditional, 1 source conflict, 2 save-dependent and 34 source-cross-checked; 52 fixed skips remain separately not applicable. Central coverage remains 3,978 cells across 306 dates. Phase 2 remains evidence reconciliation/documentation only. No code, gameplay data, classifications, aggregates, UI, tests or save structures changed. PR #87 remains untouched; no merge, deployment or publication. UI/content work remains blocked until both December gates pass and the user explicitly authorizes the transition.

# Inaba Log

## Persona 49–70 evidence reconciliation — 2026-12-04

The historical 49–70 batch contains **58 roster rows / 60 individual forms**: 57 standalone forms plus the three Fortune party forms. Loki is one of the 205 standalone records; the Fortune forms are 3 of the 21 party forms. The full individual-form target is 226. At that historical checkpoint, coverage was 110/205 standalone + 3/21 party forms =113/226. Current profile-level reconciliation covers all 226 individual forms; final acceptance gaps remain.

Existing profile extraction, recipe derivation (2,331 + 5,847 pairs), skill progression and card crosswalks are reused. The targeted inheritance review confirms that the registered English P4G matrix is category-level only and does not establish individual-skill transfer exceptions. Abaddon, Nebiros and Yurlungur also lack an Ailment inheritance row. Other outstanding gaps and evidence limits are in sections 50–51 of [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md). No profile is marked complete.

---


## Persona 49–70 structured bulk cross-check — 2026-12-04

A one-pass extraction from the already-registered Megaten Fusion Tool repository found all **57 standalone Personas** in the corrected 49–70 batch. The extraction contains all 145 distinct natural skill names; the registered full Skill Cards catalogue has 124 matching card rows and 21 natural skills with no row. The three existing fixed special-fusion ingredient sets also match the structured recipe file. The source-dependency caveat, 12 index-only skill details and per-Persona no-card list are documented in section 52 of PERSONA_DATABASE_RESEARCH.md.

**Historical checkpoint:** the 49–70 batch had 0 complete profiles, 19 partially reviewed rows, 39 full checklist audits outstanding and 41 individual-form audits outstanding. Current profile-level reconciliation covers all 226 individual forms; final acceptance gaps remain. The normalized 124-card price/rank/donor crosswalk is now complete. Remaining work includes acquisition floors, individual inheritance exceptions, unresolved formula/source conflicts and the Fortune-form evidence limits. Loki's triple-fusion candidates are now documented from the registered P4G calculator implementation, with no direct Switch validation. No canonical data, application/UI code, tests, save structures, PRs or deployments were changed.

---

## Research reuse and current-state index

[RESEARCH_LEDGER.md](RESEARCH_LEDGER.md) is the authoritative navigation index for research status, completed work, unresolved gaps and reuse rules. Consult it before starting searches. Existing detailed research files remain the evidence authority; completed work must be reused rather than repeated unless a documented reason or explicit user request requires a targeted recheck.

## Active Persona Database Research — current state (2026-12-05)

The research target is **226 individual forms**: 205 standalone Golden records plus 21 party evolution forms, through base level 100. The pinned standalone dataset reaches level 93; no records need to be invented for levels 94–100.

**Profile-level research records: 226/226.** Sections 57–76 cover the 205 standalone records; sections 69 and 78 cover all 21 party forms. Sections 77–79 document importer limits and the final shared-gap audit. This is not final full-profile acceptance. See section 79 for unresolved evidence and the rule against repeating the completed audit.

No further Persona range extraction is pending. Reopen a named issue only if an already-approved source becomes newly accessible, a concrete contradiction is found, or direct North American Switch evidence is supplied/authorized. Keep the research-only restrictions in force.

Reuse the pinned Aqiu384 data revision and all existing profile, skill-card and fusion research. Do not regenerate the 8,178 completed normal-fusion pairs. No canonical data, application/UI, tests, save structures, PRs or deployments are authorized.



# Historical November research-only direction — superseded by Phase 2

**TL;DR:** We are finishing November with the English-language guide websites already listed in `SOURCES.md`. No new sources, videos or creator playthroughs. IGN is an accepted practical reference. Keep each guide's real platform label. At the time of this historical checkpoint, November was open and December was blocked. November is now CLOSED; December Phase 2 is active and remains OPEN.

- Stop source discovery. Reuse the existing source register and completed checks; do not search for additional websites, creators, guides or references.
- Use existing English-language guide websites. IGN day pages are accepted practical references because the user personally uses them; do not reopen whether IGN belongs in the source pool. Claim-level access and platform limits still need to be recorded honestly.
- Use existing Switch-specific references where applicable. Keep Vita, Xbox/XBSX, PC, platform-unspecified/shared Golden and Switch evidence distinct. Never describe a source as Switch capture unless established.
- No video guides, YouTube walkthroughs, creator playthroughs or video-derived evidence. Stop JohneAwesome research. Historical source notes remain historical only.
- The prior US-only publisher/creator-origin filter is withdrawn. Do not continue applying it.
- Continue the existing November date-level evidence reconciliation only. Reuse settled findings; preserve unresolved disagreements and route/availability conditions.
- Keep optional hangouts, invitations, outings and similar events metadata-only. Preserve the seven-day future spoiler boundary.
- Phase 2 is now explicitly authorized. Reuse the completed research and existing English-language website sources; do not discover new guides or use videos. Implement only evidence-supported changes, preserve source conflicts/platform limits, keep optional events metadata-only, and retain the seven-day spoiler boundary.
- Keep English-source disagreements unresolved when the current English references do not settle them. In particular, do not use Japanese-language evidence to settle the Quest 57 English reward-label disagreement.
- November is now CLOSED. This older checkpoint is retained for provenance and is superseded by the current Phase 2 checkpoint at the top of this file.

---


An unofficial, spoiler-conscious Persona 4 Golden companion and personal playthrough journal.

**Live guide:** https://smudge3000.github.io/p0gger0n1/

Inaba Log combines a date-based daybook, daily planning, quests, classroom and exam answers, Social Link references, combat preparation, Persona research, fusion tools, and a local journey journal. It is designed to help players make informed choices without turning the experience into a plot-revealing linear walkthrough.

## Historical November Phase 2 implementation checkpoint — 2026-12-03 (closed; retained for provenance)

The user has explicitly authorized Phase 2 to finish November, followed by December Phase 1. The 390-row (30 dates × 13 categories) November classification matrix is present, contains zero `not_researched` cells, and is reconciled against the live central coverage grid by regression test. The repository-wide 3,978-cell runtime totals are **471 not researched, 799 indexed/unverified, 1,888 verified no-entry, 324 conditional, 89 source conflicts, 19 save-dependent and 388 source-cross-checked**.

The Daily Plan now surfaces November's critical answer, deadline, book, Tanaka, job-shift and quest information with the documented source and save-state caveats. Quest 55's Quest 42/Quest 47 prerequisite remains unresolved; Quest 57 retains the Assault Signal/Fire Signal wording disagreement. These are not to be silently normalized. Optional hangouts, invitations and outings remain metadata-only.

Historical November checkpoint: the player-facing readiness gate passed with documented evidence limits, then the remaining regression and exact-head verification gates passed. November is now CLOSED. The old #2154 failure and its correction are retained for provenance only. December Phase 2 is the active month; see the current checkpoint at the top of this README.

## Latest November evidence reconciliation — 2026-12-03

The existing English quest websites were rechecked without expanding the source pool. RPG Site's Golden-specific, platform-unspecified quest guide and the platform-unspecified Steam Community quest guide agree on Quest 54's November 1 date and Quest 58's Quest 33 prerequisite, but disagree on Quest 53's October 31 versus November 1 date, Quest 55's Quest 47 versus Quest 42 prerequisite, Quest 56's Quest 1 versus Quest 2 prerequisite, and Quest 57's Fire Signal versus Assault Signal reward label. Existing GameRiv and hXcHector checks add further English-language comparisons: they strengthen October 31 for Quest 53, Quest 2 for Quest 56, and Fire Signal for Quest 57, while Quest 55 remains conflicted. Quest 54's November 1 first-availability claim is stronger than later November 3/6? walkthrough mentions; keep Okina access, request acceptance and daily progress separate.

The English-source evidence supports the conservative November 16 last-safe completion target for the five time-limited quest chains explicitly listed before the November 17 cutoff. Quest 53 is not established as time-limited. The November 27 XBSX-labelled selected-route Tanaka entry records a programme visit but supplies no item pair; do not invent an offer. The older Japanese-guidebook-derived calendar's contrary programme note is historical provenance only and is excluded from the active English-language pass. November's Neoseeker datebook is PC-labelled/indexed, TenSquare3 is XBSX-labelled/selected-route, Zoel is Vita-labelled, and RPG Site/SteamSolo do not state a console build. None is direct North American Switch capture.

The 390-row November classification and central coverage reconciliation are complete, the separate player-facing readiness gate passed, and November is CLOSED. The current work is December Phase 2; see the current checkpoint at the top of this README.

## November date-level reconciliation checkpoint — 2026-12-03

The existing English-source datebook has now been reconciled across all 30 November headings. The PC-labelled Neoseeker candidate lists are indexed-only and route-specific; TenSquare3 is an XBSX-labelled selected route; Zoel is Vita; no direct North American Switch capture exists. The full date-by-date candidate/event table and category findings are in the latest November section of SOURCES.md. Key reconciliations: Nov1 classroom answer is Geometric shapes (the conflicting Zoel line is a legacy PS2-derived entry); Nov1 lunch wording differences describe the same simultaneous method; Q54's strongest earliest listing is Nov1 but Okina access/acceptance/progress are separate; Q55 remains Q42 vs Q47; Q56 favours Q2; Q57 favours Fire Signal but preserves Assault Signal; Q58 favours Q33; the five documented time-limited quests should be completed by Nov16; and Nov27 Tanaka viewing is a selected-route note without an itemized bundle. Japanese-guidebook-derived weather and Tanaka claims are excluded from the active English-only pass. This completes the Phase 1 source-reconciliation foundation. Phase 2 has since added all 390 date/category classifications and reconciled them to the central coverage grid; the separate player-facing readiness gate and exact-head smoke verification remain pending. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.

## Player-facing walkthrough standard (adopted 2026-12-03)

June 2011 onward must meet the permanent [Player-Facing Walkthrough Completeness Standard](PLAYER_FACING_WALKTHROUGH_STANDARD.md). Inaba Log should tell the player what is happening today, what to do or choose, where to go, what to bring, what can be missed and how to prepare. This is separate from the 13-category research-coverage audit: first verify the underlying data, then prioritize and surface the important information in the UI.

April and May remain strictly skipped unless the user explicitly reauthorizes them. June and July remain closed for their existing research gates; their retrospective walkthrough-readiness audit is presentation-only and does not reopen either month. August 2011's 13-category closure and separate player-facing readiness gate are complete; September 2011 is closed at 390/390 with player-facing readiness PASS. October 2011 has all 403 date/category cells classified and reconciled to the central coverage grid, and its separate player-facing readiness gate is PASS with documented evidence limits. Exact-head smoke #2056 passed **1,039/1,039** on closure commit `9b595fd3fcabf773c104475ceb33e86da94956f3` ([run #2056](https://github.com/smudge3000/p0gger0n1/actions/runs/47205757087)). At the time of this historical note, November was the active research month; this is superseded by the current December Phase 2 checkpoint. Historical note: a Japanese-language Golden quest reference (Privespa) was inspected in an earlier pass, but Japanese-language material is excluded from the active English-source pass and must not settle current claims. See the newest dated supplement in SOURCES.md. This remains research-only and does not change formal classifications or canonical data. The November research follow-up now also directly checks Golden school answers, boxed lunch, book stock, quest prerequisites/rewards, selected-route job examples, Fusion Forecast and Tanaka offer listings. It reconciles the November 1 classroom-answer chronology, treating Zoel's conflicting line as a legacy PS2-derived source-quality caveat, and records stronger support for Quest 56's Quest 2 prerequisite, Quest 57's Fire Signal/Assault Signal reward-label conflict, Quest 54 availability-versus-acceptance timing, and the November 27 TV programme conflict. A December 3 source-access follow-up also directly opened TenSquare3's XBSX November daybook and itemized Tanaka page, confirming the unresolved November 27 TV-shopping discrepancy, and clarified Neoseeker's indexed November datebook as a PC walkthrough. Full provenance and access limits are in the latest November follow-up in SOURCES.md. The existing 30-date source-scope review has been extended with direct RPG Site and SteamSolo source checks for several unresolved conflicts. The formal 390-row date/category classification and central coverage reconciliation are complete; the separate player-facing readiness review remains in progress, so November remains OPEN. See the November follow-up in SOURCES.md and data/november-13-category-month-closure-audit.js. Every future month must meet both gates. Do not assume all details already exist or that UI work alone is sufficient. The initial readiness findings and remaining research backlog are recorded in [PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md](PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md). The Daily Plan surfaces critical reminders, accepted/collected quest deadlines within seven days, today's exact school/cooking answers, matching next-rank Social Link answer references when the candidate and save gates align, and expandable preparation/logistics shortcuts. These UI changes do not fill research gaps or assume player inventory/completion.

## Current user-directed research queue and publication boundary — 2026-12-03

The active queue is April and May **strictly skipped**, June and July **closed**, August 2011's 13-category research closure and separate readiness gate **complete**, September 2011 **closed at 390/390 with player-facing readiness PASS**, October 2011 **closed at 403/403 with readiness PASS**, and November 2011 **CLOSED**. December 2011 Phase 2 remains the only active month and is still **OPEN**. Its formal 351-cell matrix has 92 `not_researched` rows (11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast and 11 jobShifts). Do not restart completed December work, discover new sources, use videos/creator playthroughs, or infer absence from incomplete indexes/inaccessible pages. Both formal research closure and player-facing readiness must pass before December closes. The current branch head and latest exact-head Actions result are recorded below and in ROADMAP.md. Do not follow older historical handoff text below that names earlier months as active. April/May remain deferred. UI-only v0.8.25 remains published and must not be repeated.

## Full-game research scope (2026-12-03)

The research scope now covers the entire playable Persona 4 Golden calendar and reusable game reference systems, including dates before May 23 and relevant later/epilogue content. This supersedes older restrictions that limited retrospective calendar research to May 23 onward or separately gated December–January research. The published May 23–November 30 daybook remains a useful existing slice, not full-game calendar coverage. Existing research is being audited and consolidated before broad application integration. See [FULL_GAME_RESEARCH_DATABASE.md](FULL_GAME_RESEARCH_DATABASE.md) for the scope and research sequence, and [REPOSITORY_COVERAGE_AUDIT.md](REPOSITORY_COVERAGE_AUDIT.md) for the measured repository inventory, canonical ownership map, existing gaps and verification checkpoint. The full-game date-label envelope is April 11, 2011–March 20, 2012 (345 labels); after 39 fixed skips, 306 route-inclusive labels produce a 3,978-cell, 13-category evidence grid. The 72 late-game dates / 936 cells remain classified. The current full-grid runtime status totals after December Phase 2 integration are **563 not researched, 836 indexed/unverified, 1,750 verified no-entry, 348 conditional, 89 source conflicts, 20 save-dependent and 372 source-cross-checked** across 3,978 cells. December's 92 not-researched rows remain explicit evidence gaps. July’s month closure reclassified 17 forecast cells from not researched to source-scoped no-forecast and localized the Pub Dishwasher conflict to the job detail. The 3,978-cell date/category grid and separate applicability dimension remain unchanged. Date applicability is separate from evidence status in [data/calendar-date-universe.js](data/calendar-date-universe.js) and [data/calendar-coverage-audit.js](data/calendar-coverage-audit.js). The player's personal save remains separate, and the seven-day spoiler boundary remains in force.

## April 11–30 historical research checkpoint — deferred by user (2026-12-03)

The details below are preserved for provenance only. April is out of the active research queue, alongside May, until the user explicitly reauthorizes either month.

April's 260-cell first-pass review remains open. The latest category follow-up source-scopes the April special Study index as having no April Study rows (ordinary solo studying remains separate), records the TenSquare3 day-off index row dated 4/25 (labelled Sunday despite being Monday) as a conflict, and itemizes the April 17 Yasogami High Jersey, 3 Revival Beads, 5 Peach Seeds, 5 Soul Drops and ¥5,000 cash reward as story/event acquisitions. It also itemizes six April 18 Shiroku Pub exchanges with jewel requirements, April 18 Shiroku Store prices and the three April 20 bookstore items/prices. Golden books remain on sale after later stock is added. The earliest jewel-based equipment exchange date remains unresolved: hXcHector's April 19 Pub visit is a bug-for-fishing-items trade, while the Fandom source claims April 20 for jewel exchange. The April 24 Strength phone/invitation stages remain separate; the April 29 indexed optional-evening candidate remains unresolved. April is not closed and May 1–22 must not begin until all 13 categories have defensible source-scoped classifications. See `data/april-13-category-research-audit.js`, `data/april-reconciliation-followup.js` and the April section in [SOURCES.md](SOURCES.md). No full-grid aggregate is changed by this category follow-up.

## Current release and next update

- **Last confirmed live version:** v0.8.25 / `inaba-web-v0825-daily-walkthrough-priority-1`. UI-only PR #88 merged as `cb882a6d789aaec9bcb0e4b55504f15826ddf06e`; exact-candidate smoke #1918 [run 47149852989](https://github.com/smudge3000/p0gger0n1/actions/runs/47149852989) passed 780/780, post-merge smoke #1919 [run 47150170808](https://github.com/smudge3000/p0gger0n1/actions/runs/47150170808) passed 780/780, final main smoke #1921 [run 47150528470](https://github.com/smudge3000/p0gger0n1/actions/runs/47150528470) passed **780/780**, and GitHub Pages deployment #135 [run 47150526210](https://github.com/smudge3000/p0gger0n1/actions/runs/47150526210) deployed exact main commit `e884562e3ed4f23d74eaf7c94283e095faf6cafb` successfully. No manual browser visual QA is claimed.
- **Branch candidate (not deployed):** v0.8.29 / inaba-web-v0829-month-grid-combat-dock-1. This branch-only Daily Plan/accessibility update is not live and has not been deployed.
- **PR #86:** open and unmerged, branch `docs/playthrough-first-june-july-readiness`, exact head `7ee6cb207b519d1abdf852dc5a84b792eb1c82e2`. Documentation and test assertions only; smoke #1375 passed. Do not treat it as merged or live.
- **Previous release:** v0.8.25 / `inaba-web-v0825-daily-walkthrough-priority-1`; the current research-branch cache is `inaba-web-v0825-october-coverage-1` and is not deployed. PR #85 remains historical.
- **PR #87:** remains an open draft on `research/june-july-playthrough-readiness`. The current exact branch head and latest smoke result are tracked on the pull request. It updates June/July data, the source ledger, documentation and regression tests. It has not been merged or deployed; it remains separate from UI-only PR #88.
- **June candidate audit:** all 390 rows remain classified. Candidate counts are 0 not researched, 29 indexed/unverified, 265 verified no entry, 19 source conflicts, 35 source cross-checked, 39 conditional and 3 save-dependent. The 30 walkthrough-reference rows now identify date-specific Neoseeker June sections, candidate lists and empty-slot caveats. Twenty-seven remain indexed/unverified because direct retrieval is blocked; June 11, June 12 and June 27 remain source conflicts. June 27 now has a two-to-one Jester/Hunger guide split (Golden calendar + Zoel Vita guide versus SAMURAI GAMERS), not direct Switch confirmation. The first practical Daily Plan review checked all 30 June datebook notes and slot codes. It clarified June 8's available afternoon versus story-occupied evening, and corrected June 25 evening from Available to Conditional because clearing Marukyu that day occupies the evening. The June monthly closure gate is complete with documented evidence limitations; do not reopen June unless the user explicitly asks or new material evidence reveals a concrete defect.
- **June job shifts:** all 30 date rows are now conditional candidates rather than blanket source conflicts. The Pub Dishwasher gate/date/pay disagreement remains localized within that job's details. Daycare, Hospital Janitor and Tutor weekday schedules remain distinct, with weather, story-slot, stat and job-acceptance conditions. A follow-up display correction now treats a Conditional time slot as conditional rather than automatically blocked: June 25 Tutor remains a candidate only if the Marukyu rescue is deferred; clearing the dungeon occupies the evening.
- **May–June candidate matrix:** 507 rows: 0 not researched, 31 indexed/unverified, 337 verified no entry, 45 source conflicts, 43 source cross-checked, 43 conditional and 8 save-dependent.
- **July monthly closure:** all 403 date/category cells across 31 dates and 13 categories are classified: **0 not researched, 35 indexed/unverified, 235 verified no entry, 18 source conflicts, 69 source-cross-checked, 45 conditional and 1 save-dependent**. The closure record is `data/july-13-category-month-closure-audit.js`. The 17 previously unresearched cells were all Fusion Forecast dates and now have source-scoped no-forecast findings. The Pub Dishwasher requirement/pay disagreement is localized; all 31 job-shift rows are conditional candidates. The July 26 Jack Frost Doll rotation remains a source conflict, not a confirmed permanent missable. The 19-date optional evening-hangout audit and all 31 date-specific walkthrough-reference rows are fully classified with evidence limitations retained.
- **Wider candidate matrix:** 192 dates × 13 categories = 2,496 rows: 9 not researched, 753 indexed/unverified, 1,171 verified no entry, 82 source conflicts, 228 source cross-checked, 237 conditional and 16 save-dependent. These are research classifications, not gameplay completion.
- **Preserve unresolved findings:** June 11/12 phone timing, June 27 fusion forecast, June 26 TV Shopping's ¥3,900/¥3,980 price and Purifying/Purified Salt label conflict (¥3,980 / Purifying Salt is better supported), June 11/19 Croco Fur dates and job prerequisites (detailed Vita entries vs XBSX table), June 10 Shiroku Pub item-level stock, Pub Dishwasher requirements/pay, Quest 30 chain cutoffs and prerequisites, July 2/3 phone-marker alignment, July 15 Strength rank conditions, July transportation-route/date disagreements, July 24/25 Quest 38 availability date and July 26 Jack Frost Doll rotation/permanent-missable semantics. June 6 Pub weapon additions are itemized but remain single-source/indexed-unverified; June 26 is not a new Croco Fur stock date. The 27 Neoseeker daily candidate references remain indexed/unverified despite independent route cross-checks.
- **Hosting:** GitHub Pages only. Never use Netlify.

## Using the guide

- Open the [GitHub Pages site](https://smudge3000.github.io/p0gger0n1/).
- Set your current in-game date to match your save.
- Browse the Calendar without changing your saved date; use the explicit date action when you want to update it.
- General future daily details more than seven in-game days ahead are hidden by default. In v0.8.10, the Daily Plan shows names and interaction details for the tracked in-game day and the next seven in-game days without requiring encounter confirmation. Missable details are also protected beyond seven days; only generic future-reminder labels are shown until the date enters the seven-day window. The Calendar's separate preview safeguards remain in place.
- Treat Social Link schedules as candidates, not guarantees. Rank, weather, jobs, invitations, story progression, and dungeon completion can change availability.
- The detailed daybook covers May 23–November 30, 2011 (192 dates). Date-specific daytime/nighttime candidates, hangouts, study activities and invitation triggers are source-supported route candidates, not guaranteed appearances. In v0.8.10, names and details of interactions on the tracked day and within the seven-day future window are visible in the Daily Plan, including missable reminders. All 205 Persona names remain searchable; the 90 full profiles expose generic stats, affinities, natural skills, inheritance and fusion ingredients, while acquisition routes, story prerequisites and provenance remain encounter-gated. The other 115 Persona records remain summary-only. Source conflicts and platform limitations are documented in SOURCES.md.
- Your journal, plans, roster, and progress are stored locally in your browser. Export a JSON backup before changing devices or clearing browser data.

## Current playthrough and verification status

The user has finished playing April and May; both months are strictly excluded from current research. June and July closure gates are complete. The exact current in-game date has not been reconfirmed; do not infer it from the research month or historical checkpoints. Use the date from the user's save and preserve the seven-day-ahead spoiler boundary.

- June 4 remains the Kanji rescue deadline if the rescue is not already complete. Surface it prominently when it enters the allowed window; do not repeat it as an active deadline after the save confirms the rescue.
- June 3 Quest 20, Please Feed the Cat, can award The Punk's Way after Quest 18. It can be completed after the unlock date; June 11 is not its only completion opportunity. Preserve the source-specific rain caveat and avoid spending an Inaba Trout needed for Quest 32.
- June 5 Quest 25 has a date disagreement: most reviewed guides list June 5, while RPG Site lists June 7; the tracker preserves the June 5 candidate and the alternative. June 9 Quest 30 starts the branching twin quest chain. November 16 is the conservative completion target, not a settled expiry. Complete both branches and preserve the November 17 versus November 23 source disagreement.
- When the tracked save reaches the relevant dates, surface the July 9 rescue deadline, July 15 Strength invitation trigger, July 17 conditional event/Poly-land reward, July 18 Knowledge Rank 4 exam-preparation target and July 25 exam results. Do not infer that any deadline or reward remains active or was completed without the player’s save state.

## Closed June–July research and next month

June and July research must be made useful as a daily player guide, not merely a classified matrix. The planner should distinguish actionable today, conditional/save-dependent, preparation, missable reminders/rewards, optional activities and the user's own completed progress.

- **June:** date-specific walkthrough references now show Neoseeker's daily section, named daytime/nighttime candidates, locations where independently supported, and explicit empty-slot caveats. Keep the Basketball versus Soccer Strength route and Music versus Drama Sun route as separate alternatives. A candidate is not a guaranteed appearance or rank-up.
- **June job shifts:** Daycare Assistant candidates are Monday/Friday/Saturday afternoons in good weather; Hospital Janitor candidates are Wednesday/Thursday/Friday nights; Tutor candidates are Tuesday/Thursday/Saturday nights. Pub Dishwasher is a separate any-night Golden candidate from May 25 with disputed gate/pay claims. Applying, accepting, meeting a stat gate, receiving permission to leave home, completing a shift and activating a Social Link are separate states.
- **Quest 30:** the supported graph is Quest 30 → Quest 35 → 36 → 52 → 53, plus Quest 30 → Quest 43. Quest 52's own prerequisite conflicts: RPG Site says Quest 28; Neoseeker, hXcHector, Zoel and GameFAQs say Quest 36. The tracker retains Quest 36 as the stronger cross-source candidate and preserves the alternative. Quest 30's own cutoff conflicts: RPG Site says before November 17, while the Golden quest page lists availability through November 23. RPG Site also lists before-November-17 cutoffs for Quests 35, 36, 43 and 52; November 16 is the conservative target for all five. Quest 53 has no separately established cutoff.
- **July:** keep the July 12 optional boss encounter and Quest 27 reward separate from one-day missables. Preserve the July 15 invitation trigger / July 17 outing split, the July 18 exam preparation target, July 25 exam rewards, and July 29–31 conditional evenings.
- **Closure result:** June and July monthly research gates have passed with documented evidence limitations. Do not restart their completed category audits. The July 29–31 dungeon-clear evening audit is complete; those slots are blocked only on the actual clear date, not across all three dates. The July 17–31 walkthrough-reference rows remain indexed/unverified by design because the source evidence is not exhaustive; this is a closed limitation, not an open research task.
- **Source limits:** North American Nintendo Switch is the target, but Neoseeker indexed excerpts, Vita GameFAQs, XBSX TenSquare3, PS4 guides and the Japanese-guidebook-derived Golden calendar are supplementary references, not direct Switch observation. Preserve platform and confidence caveats.
- **Next monthly research batch:** August 2011. Start August only in a new one-month-per-chat research session; do not start it as a continuation of July’s closure work. Continue the broader full-game roadmap separately across Social Links, quests, books, all 226 individual forms (205 standalone + 21 party forms), fusion/skills, dungeons/combat, collectibles, activities, Golden content, endings and NG+.

## Data and spoiler policy

Inaba Log distinguishes generic gameplay reference information from story and route revelations.

- **Personas:** the 90 full profiles show generic stats, affinities, natural skills, inheritance rules and normal/special fusion ingredients without encounter confirmation. The 115 summary-only ingredient records remain name/level/Arcana entries; missing profile fields are not invented.
- **Enemies:** generic enemy names, levels, HP and weaknesses are visible in currently available indexed dungeons without marking an encounter Seen. Bathhouse floor lists show enemy names only for floors marked reached. Seen remains a personal progress tracker. Later-area data and boss/story-specific details retain their existing progression safeguards.
- **Daily Plan:** people, interaction candidates, activity details and conditions are visible for the tracked in-game day and up to seven days ahead, without identity confirmation. Missable details remain protected beyond seven days; only generic future-reminder labels are shown until the date enters the seven-day window.
- **Story-specific information:** acquisition routes, Persona story prerequisites, provenance and major unencountered story revelations remain protected. Public source files and client-side data are not encrypted.

Keep four questions separate: spoiler safety, source-verification confidence, personal encounter confirmation, and date-specific availability/prerequisites. Safe-to-display information may still be indexed/unverified, conditional, source-conflicted or save-dependent; do not hide it solely because verification is incomplete. A guide candidate is not a guarantee or in-game confirmation. These display rules do not change source confidence, turn guide candidates into guaranteed availability, or convert research into in-game confirmation. They do not change save keys/schema, localStorage compatibility, JSON backup/restore, personal progress defaults or accepted-job defaults.

## Persona research progress (2026-11-29)

The v0.7.9 release introduced the core base-level 1–40 Persona foundation: **90 full Persona profiles**, **598 natural skill progression rows**, **183 natural skill definitions**, **6,160 normal two-Persona recipes**, **two fixed special recipes**, and a **205-entry ingredient index**. The all-205 full compendium is still a later milestone. Triangle Spread is not included.

The focused acquisition/prerequisite audit, screen-level spoiler safeguards, Daily Plan redesign, Social Link answer finder and three progression panels are published in v0.8.4. PR #33 merged to `main` at `348022c3dc8867b267f5d965140085b74c614b8b`. GitHub Pages deployment run [46341206460](https://github.com/smudge3000/p0gger0n1/actions/runs/46341206460) completed successfully, and post-merge main smoke run [46341207225](https://github.com/smudge3000/p0gger0n1/actions/runs/46341207225) completed successfully. The final PR-head mocked-DOM suite [46340453991](https://github.com/smudge3000/p0gger0n1/actions/runs/46340453991) passed **565/565** on exact tested branch checkpoint `9509cf4e7827d365c64745a188b393cabcc62725`. Real-browser/mobile visual QA remains outstanding because the live URL could not be retrieved during the verification session.

The audit distinguishes source-listed candidates from confirmed availability: 75 profiles have at least one source-listed candidate pool; 14 have unresolved route-existence disagreements (13 with no candidate pool assigned and one with two candidate locations opposed by a Fusion-only aggregate); two profiles are not applicable. Two additional source-listed profiles have location-only disagreements. These findings remain explicit rather than being flattened into confirmed routes. No Persona-specific Social Link gate was found in consulted sources for this level band; this is not a universal claim about every acquisition route. Story/route statuses distinguish 75 dungeon-access-dependent profiles, 12 ingredient-access route-dependent profiles, two special-spread unlocks and the starting Persona. All 90 record a minimum protagonist fusion level equal to base level. No individual story prerequisite was identified for normal fusion results. The two special recipes require their respective Cross/Star Spread options. The general advanced-fusion menu is listed as opening July 10; the specific Cross/Star recipes are listed as available July 20. These are separate milestones, not contradictory dates.

A source audit is underway for skill-card acquisition and worked inheritance chains. The natural-skill catalogue still contains no card-location records, and the fusion matrix still contains no recipe-specific transfer chains. AppMedia's Japanese per-floor rank tables and Koro The Silver Wolf's compiled checklist/Google Sheet add further source-specific location and rank claims. The English Megami Tensei Wiki table has 220 rows by category count, but unique card count remains provisional. Japanese シシリディ is an alias for Nervundi, not an additional card. Current rank, price and dungeon-pool conflicts are preserved in SOURCES.md. Ranks 2–7 of the Empress worked routes have been checked against the existing recipe matrix and inheritance eligibility, but no chain data or card catalogue is indexed or implemented.
Public research documentation uses neutral D01–D10 references because the automated spoiler audit also protects unconfirmed story locations. Exact location names belong only in the app's gated data and UI.

Inheritance status remains explicit: 77 profiles cross-checked, nine provisional Ailment eligible-category sets, and four disputed Support eligible-category sets. A secondary P4G fusion dataset corroborates inheritance-type labels only, not the eligible-category matrix. One skill-name terminology disagreement and one 241-versus-240 recipe-count disagreement remain documented.

Skill-card locations and recipe-specific inherited-skill chains are **not indexed**. The 183 skill definitions are natural-skill data only; the fusion matrix stores ingredient pairs and result eligibility, not guaranteed inherited-skill paths. These are deferred enhancements, not silently marked complete.

Published v0.8.6 retains the date-based Social Link visibility safeguards and filters associated character details across the Social Links, Plan, Calendar, Persona, Search, Quest, Combat, Tier List and strategist surfaces. Existing saved plans, journal, roster and stats remain intact; optional generic encounter-confirmation booleans are written only after explicit user action inside the existing state.done object. No top-level save migration or default personal progress is added.

## Development

- Production hosting: GitHub Pages from main. GitHub Actions runs regression tests. No Netlify workflow, preview or deployment is part of this project.
- App code and UI: index.html.
- Data: data/; offline cache: sw.js.
- Development status: ROADMAP.md.
- Source provenance: SOURCES.md.
- AI coding and handoff protocol: AI_WORKING_README.md.
- Regression suite: run node tests/smoke.cjs from the repository root. GitHub Actions also runs it on pull requests and feature-branch pushes.

Changes should be made on feature branches and submitted as pull requests targeting main. Preserve the existing local save key and JSON backup format. After every GitHub update, the assistant must provide a fresh, copy-ready continuation prompt for the next chat; this requirement is recorded in AI_WORKING_README.md.


## Latest repository update (2026-11-29)

PR [#28](https://github.com/smudge3000/p0gger0n1/pull/28) merged into `main` as `c7ecb57c6ae07b2bb795a66068d30d25c6ada0ad`, publishing the Daily-life Quick Reference and the core Persona base-level 1–40 data foundation. The app is v0.7.9 with service-worker cache `inaba-web-v079-persona-1-40-complete-1`. Main-branch GitHub Actions smoke tests passed **386/386** (run 46297433734), and the GitHub Pages build/deployment succeeded (run 46297433487). No real-browser visual inspection is claimed.

## Historical source research note — June/July (2026-11-29)

The June/July accuracy review has been extended to distinguish actual schedule gates from point bonuses and route-dependent invitations. New source checks confirm that the July 15 Strength-Arcana phone trigger has conflicting published rank conditions across club variants and walkthrough routes; no universal rank threshold is safe to encode. Matching-Arcana Personas improve relationship points but are not themselves an availability gate. The July 12 evening-weather disagreement remains unresolved. Calendar-matrix markers, daily walkthrough candidates, and weekly schedule estimates remain separate evidence types. No app code, calendar data, save format, version, or service-worker cache changed in this research-only follow-up. See SOURCES.md and AI_WORKING_README.md for the source-by-source findings and remaining checks.


The v0.7.9 Social Links directory had a date-based visibility limitation. Published v0.8.4 removes date-based reveal and shows directory entries only after an explicit encounter confirmation or recorded rank. Once visible, weekly schedules and unlock/job requirements remain advisory: job-shift completion, route choice, multi-contact unlock flags and current-dungeon state are not all represented in the personal save.

## Historical release note — v0.7.4 June/July availability-gate correction (2026-11-29)

The June/July source reconciliation now also corrects the Social Links directory's weekly status helper:

- School break is shown for Strength, Moon, and Hanged Man from July 26 through August 31, and for Sun from July 27 through August 31. This preserves the July 26 date-specific Sun opportunity before the break takes effect for that route.
- The July 18 public holiday is treated as a valid holiday exception for the Sunday/holiday-only Death link.
- Calendar slots marked conditional on dungeon-clear state are no longer labelled as simply possible today.
- The underlying datebook candidates remain source-attributed and conditional; these changes do not claim exact NPC appearances or rank-up guarantees.

App version: v0.7.4. Service-worker cache: inaba-web-v074-june-july-availability-gates-1. The local-storage key and save format are unchanged. June/July source research is complete to the extent possible from published references; the July 12 weather conflict, July 15 route-specific invitation threshold, early-June multi-contact activation timing, and save-dependent conditions remain explicitly provisional or unverified. The user must accept June/July before calendar expansion.

## Calendar source comparison policy (2026-11-29)

Neoseeker is the default route-oriented day-by-day walkthrough; Zoel's GameFAQs guide is a second opinion for chronological details and alternate availability. Keep their candidate lists distinct. Neither guide is universally authoritative, and a guide-listed candidate is not a guaranteed appearance. The Golden calendar remains supporting evidence for weather, fixed events and its separate guidebook-derived availability matrix; SAMURAI GAMERS is a compact supplementary cross-check. Investigate disagreements further only when they affect a deadline, missable, unlock, prerequisite or major planning decision. Otherwise document the difference and check in-game. In-game observation takes precedence. See SOURCES.md for the May review and source roles.


## Historical calendar expansion note — August/September (2026-11-29)

The August and September 2011 daybooks now cover all 61 dates with three-period weather, day/night candidate lists, free-time restrictions, fixed events, route/quest conditions and per-date source notes. Neoseeker supplies the default route-oriented candidate lists; Zoel is a distinct chronological second opinion; the Golden calendar supports weather, fixed events and its separate availability matrix. Candidate lists are not guaranteed appearances. The August homework branch, summer schedule branch, festival book route, September dungeon-clear conditions, invitation differences and weather discrepancies remain explicitly conditional or disputed. Source review is not in-game confirmation. At the time this pair's source review was completed, the latest confirmed playthrough checkpoint was May 23, 2011; that is a historical note, not the current progress state.

Detailed datebook coverage later expanded through November 30, 2011; this section is a historical checkpoint. Its statement that December–January required separate authorization was superseded by the full-game research scope approved on 2026-12-02.

## Calendar accuracy workflow (2026-11-29)

The user must not be asked to inspect the datebook for accuracy because calendar details may spoil their playthrough. The assistant owns the accuracy process: research, source comparison, transcription checks, prerequisite/condition audits, implementation review, spoiler-surface testing, and regression tests.

For each remaining research batch, audit the relevant dates and categories against the canonical 306-date universe. Recheck date alignment, day/night candidates and source attribution, weather, fixed events, unlocks and prerequisites, invitations, jobs/routes, dungeon-clear conditions, quests, deadlines, books/rewards, missables, optional interactions, time-slot restrictions, cross-month transitions and spoiler/future-detail gates. Correct demonstrable errors and add targeted regression tests. Keep source disagreements visible; investigate further when deadlines, missables, unlocks, prerequisites or major planning decisions are affected. Never combine distinct source lists into a fabricated exhaustive schedule.

The user is not required to personally verify or approve factual calendar entries. Ask only for genuinely necessary in-game observations once the user naturally reaches the relevant point, and never reveal the identity or nature of an unconfirmed encounter in the question. The full-game retrospective calendar research scope has already been authorized; no additional per-month authorization is required. Preserve the seven-day future-detail boundary and do not surface future story specifics in chat.

The application-integrated daybook remains May 23–November 30, 2011 (192 dates). Separate research-only datebooks now cover April 11–May 22 and December–March. All 72 late-game dates / 936 cells are classified; 2,030 not-researched cells remain in the early and original May–November blocks. See AI_WORKING_README.md for the current repository handoff.


## Historical release note — October + November (2026-11-29)

- Detailed daybook coverage now runs from **May 23 through November 30, 2011**, with 192 date records.
- Added 31 October dates and 30 November dates, including daytime/nighttime Arcana candidates, weather, fixed-event restrictions, invitations, quest checkpoints and missable reminders.
- Rechecked earlier months as part of the cumulative May–November audit.
- Corrected several quest records where the existing tracker had incorrect or overconfident dates, prerequisites or rewards. Source disagreements remain visible.
- The user does not inspect calendar pages for accuracy because they may contain spoilers. The assistant is responsible for research and accuracy checks.
- Historical process note: each two-month pair previously triggered a cumulative May–November audit. The current full-game audit instead uses all 306 route-inclusive dates and 13 categories.
- The user also wants every repository update explained in plain language: what changed, why it matters, what they will notice, and what remains uncertain.
- Historical scope note: December–January authorization was superseded by the full-game research scope approved on 2026-12-02; the late-game research-only datebook is now classified through March 20.
- Historical pre-merge snapshot: PR #26 had been merged and PR #28 was then proposing the Daily-life Quick Reference as v0.7.8. PR #28's later status is recorded in the historical release notes below.


## Historical repository update — PR #26 (2026-11-29)

PR [#26](https://github.com/smudge3000/p0gger0n1/pull/26) was merged into `main` as `8c3b630f7f7178dcace2d175a479175b1dd47f46`. It publishes the October/November daybook and cumulative May–November audit, and resets the next Persona research milestone to every Persona with base level 1–40 inclusive, ahead of fishing/bug-catching. The research specification, roadmap and AI handoff define the required profile, source, spoiler and fusion coverage. **The 1–40 data itself is not yet complete and is not claimed to be present.** GitHub Pages deployment run [46290962813](https://github.com/smudge3000/p0gger0n1/actions/runs/46290962813) completed successfully; the live page was not independently visually inspected in this session.


## Historical pre-merge snapshot — Daily-life Quick Reference (superseded by published v0.7.9)

Historical snapshot before PR #28 was merged: PR [#28](https://github.com/smudge3000/p0gger0n1/pull/28) was then open on `feat/daily-life-quick-reference`. It proposes a new Daily Life Quick Reference screen that consolidates the current date's weather and time-slot status, verified no-slot checks, time-consuming activity reminders, cooking opportunities, the existing book radar, shopping links, errands by area, and upcoming deadline reminders. It reuses existing app data and preserves the seven-day future-detail boundary and rendered-output identity guard.

The branch app label is v0.7.8 with service-worker cache `inaba-web-v078-daily-life-quick-reference-1`. The production `main` branch remains v0.7.7 until PR #28 is explicitly authorized and merged. No save key, save schema, JSON backup format, stable ID, or personal progress data is changed. Full shop stock, TV-shopping offers, vending-machine rotations and all item prices remain incomplete. Persona base-level 1–40 research is next after this Quick Reference; fishing/bug-catching tracker work remains blocked until that Persona milestone is complete. The feature code/test head `658af112284cde7cb55885cb818e3e5459c4633a` passed **365/365** native Node smoke checks (GitHub Actions run [46292262405](https://github.com/smudge3000/p0gger0n1/actions/runs/46292262405)). Later handoff-only documentation syncs do not change application code; check the latest PR status before merge. No live deployment or real-browser visual inspection is claimed for this open PR.


## 2026-11-29 — Daily Plan redesign (candidate v0.8.3)

The dashboard Plan tab is reorganized into a date-first daily companion using the existing May–November daybook and schedule data. It now presents weekday, weather by indexed time of day, afternoon/evening availability, separate editable plan slots, date-specific events, candidate activities, optional invitations, study opportunities, school/cooking answers, dated books, accepted quest deadlines, missables, fusion forecasts, planning notes and source-confidence details where those records exist.

The redesign distinguishes general guide candidates from the user's personal eligibility and from their own saved task/checklist state. Candidate rows pass through the existing encounter-identity visibility filter; the date itself never confirms an encounter. Character-specific event notes, invitations, locations, quest details and source notes remain filtered. The seven-day future-detail boundary remains unchanged. Missing data is labelled as not indexed rather than interpreted as no activity.

Historical pre-merge implementation snapshot: the two existing afternoon/evening plan fields continued to use the same `state.slots[date]` structure. No local-storage key, save schema, stable ID, JSON backup format, roster, inventory or personal progress field was changed. The app label/cache at that earlier checkpoint was v0.8.3 / `inaba-web-v081-daily-plan-refresh-1`; main was then v0.7.9. The UI uses existing daybook data; this change does not claim new calendar research or December–January coverage.


Daily Plan implementation detail: the personal progress area reuses the existing saved afternoon/evening plan records and date-stamped `state.journal` entries, including completion status and journal deletion. It also shows upcoming reminders and quick errands. Missing-data messaging distinguishes information not indexed for a date/category, no entries listed in the current daybook, and unverified information; shopping stock and job shifts remain incomplete. Missing data is not proof that nothing is available. No save migration or new progress field was introduced.


## Current development checkpoint — 2026-11-30

Historical pre-merge checkpoint: the development branch was `audit/persona-acquisition-spoiler-guard-2026-11-29`, and the then-current tested checkpoint passed 487/487. PR #33 was subsequently merged as v0.8.4. This paragraph records the earlier state only.

The next authorized work is to improve the date-first Daily Plan's navigation, scanability, activity grouping and progression context while preserving existing saved plan fields and spoiler rules. The user has also requested a source-backed Social Link priority/time-limit guide, recommended protagonist-level pacing, and preferred social-stat targets by date/month. These recommendations must distinguish hard deadlines from editorial priorities and must not assume the player's current save. The latest progress update places the playthrough in July 2011, but no exact day or current level was supplied. Ask for exact progress only if a personalized recommendation genuinely requires it.


## 2026-11-30 — Daily Plan navigation and scanability polish (candidate v0.8.2)

The Plan view now has its own previous/next date browsing controls and a calendar shortcut. Browsing a date is separate from the tracked save date; it does not advance or overwrite the player's in-game date. A clear return-to-save-date action restores the tracked date. Saved activities and journal notes remain keyed to their original dates. Date previews continue to obey the seven-day future-detail boundary, including weather, time availability, candidate lists, priorities and datebook details.

Activity candidates, study opportunities, invitations and secondary datebook material are grouped into collapsible sections. Date-specific suggested checks are surfaced above the schedule, while source/confidence and missing-information details remain available below. The datebook is reorganized into a selected-date view with events, optional opportunities, answers/books/quests, deadlines, fusion forecast, missables and source/coverage details. Candidate counts are computed only from visible entries so hidden encounter details do not leak through counts.

Historical candidate app label at that checkpoint was v0.8.2 and the service-worker cache key is inaba-web-v082-daily-plan-navigation-1. Existing save compatibility is unchanged: inaba-log-v01, state.slots[date].Afternoon/Evening, state.journal, stable IDs and JSON backup/restore remain intact. No new player-progress fields or migration were introduced. The first post-change run 46329403539 identified two stale test expectations (489 passed, two failed); those assertions were updated without relaxing coverage. GitHub Actions run 46329524703 then passed **491/491** on exact commit f79f67c79f1619c883e305720160fc11922aba4d. The suite is mocked-DOM, not real-device visual QA. This does not add new calendar data or authorize December–January research. Historical pre-merge note: no merge or deployment had yet been authorized at that checkpoint.


## Social Link and progression research (candidate handoff)

The research handoff [SOCIAL_LINK_PROGRESSION_RESEARCH.md](SOCIAL_LINK_PROGRESSION_RESEARCH.md) now documents the source-backed deadline, stat and level references implemented in the v0.8.4 Daily Plan panels, alongside next-rank answer provenance and source disagreements. Historical pre-merge note: this research was then under review in PR #33; it is now included in the published release.

## v0.8.4 candidate — Daily Plan progression references

The open development candidate adds three collapsed references beneath the existing date-first Daily Plan: Social Link priorities/deadlines, social-stat milestones, and protagonist level readiness. The references derive from the player's saved ranks, stats, level and explicit encounter confirmations; they do not seed or overwrite personal progress. Deadline classifications distinguish hard continuation cutoffs, temporary story lockouts with Golden returns, conservative targets and broad final-availability windows. Date-specific future details remain behind the independent seven-day boundary. Level guidance shows only the current explicitly confirmed encounter band and the next broad range, without inferring encounters from date or level.

The existing Social Link answer finder remains the foundation. Basketball and Music route-specific answer data stays isolated, and the existing save format (inaba-log-v01), afternoon/evening plan slots, journal and JSON backup/restore are preserved. Historical pre-merge note: candidate v0.8.4 had not yet been merged or published at the time of that entry. GitHub Pages remains the only hosting target.


## 2026-11-29 — Next-rank answer source verification follow-up

A focused source audit against the GameFAQs TenSquare3 “Social Links - Rank Up Events: Base Values and Responses” section identified two omissions in the existing Jester Rank 2→3 answer record: the prompt ending “Isn't that weird?” had been truncated, and the third zero-point alternative “I was a big...kelp?” was absent. Both have been restored from the source. This is a correction to an existing next-rank record, not an expansion into later ranks.

The answer renderer was also corrected so a stat-locked response is called the highest-point option only when its base CP exceeds the best currently selectable response. Equal-point locked choices are labelled as ties; lower or zero-point locked choices remain ordinary locked options. Base CP remains distinct from the 1.51× matching-Arcana Persona multiplier.

The existing story, quest, disputed-gate and story-locked records remain separate from dialogue optimization. Basketball branch and Music branch remain separate club branches. No unsupported answers, new ranks, save fields, migrations, defaults, calendar data or spoiler exceptions were added. Regression tests now cover the complete Jester prompt, all source-listed alternatives and the locked-answer labels.

Primary answer source: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses


## Social Link answer coverage update (2026-11-29)

The v0.8.4 candidate's source-backed answer finder now includes eight additional subsequent rank-up dialogue records beyond the initial tracked next-rank set. These are source-attributed as single-source GameFAQs CP records; base CP remains separate from the 1.51× matching-Arcana Persona multiplier. Basketball and Music branches remain isolated. Later-rank records appear only when they become the next eligible rank under the player's saved progress and existing spoiler gates. Romance outcomes, optional hangouts, story decisions, quests and non-point choices remain outside this answer dataset. See `SOCIAL_LINK_PROGRESSION_RESEARCH.md` and `SOURCES.md` for the audit and confidence limits.


The Social Link answer finder now indexes 20 source-backed progression records, including later-rank dialogue for Magician, Justice and Jester. Exact CP values from the latest additions remain single-source; stat gates and automatic scene points are kept distinct from selectable answers. See `SOCIAL_LINK_PROGRESSION_RESEARCH.md` for the scope and caveats.

## v0.8.4 publication verification (2026-11-29)

The v0.8.4 release is merged and deployed through GitHub Pages. Merge commit: `348022c3dc8867b267f5d965140085b74c614b8b`. Pages workflow `46341206460` succeeded, including build and deploy jobs. Post-merge main smoke run `46341207225` succeeded. The actual live URL could not be retrieved during this verification session, so this README does not claim real-browser visual QA. Historical pre-merge notes below remain historical snapshots.


## Calendar coverage audit (v0.8.8 published; included in verified v0.8.9 Pages deployment)

The Daily Plan includes a per-date **Calendar coverage audit** for the existing May 23–November 30, 2011 daybook. It tracks 13 information categories across 192 dates (2,496 date/category checks) and distinguishes information that has not been researched from entries that are indexed but still need verification, conditional opportunities, source disagreements, save-dependent conditions, entries cross-checked across multiple guides, and source-reviewed absences where the consulted schedule explicitly lists no entry.

An empty or missing field does not mean nothing happens that day. In particular, a guide's silence is not proof of no availability. Accepted quest deadlines remain personalized to the player's saved quest statuses. This is a research and reference-data improvement; it does not change the player's save format or add personal progress to defaults.

PR #37 merged the June category batch to `main` at `bea9491bc75bbc5e17ff4ef98bab47d56883c9a3`, publishing v0.8.6 with cache `inaba-web-v086-june-category-research-1`. GitHub Pages deployment [46427371986](https://github.com/smudge3000/p0gger0n1/actions/runs/46427371986) succeeded, and post-merge main smoke run [46427372608](https://github.com/smudge3000/p0gger0n1/actions/runs/46427372608) passed 592/592. Real-browser visual QA remains outstanding. GitHub Pages is the only host.

### June category batch — published

June's first research batch covers study opportunities, optional evening hangouts, phone/day-off invitations, invitation conditions, other optional outings, missables, classroom/cooking answers, books, fusion forecasts, date-specific source references, shop stock and job shifts. It preserves source conflicts (June 11/12 phone timing, June 26 TV Shopping price/name, June 27 fusion condition, and June 11/19 Croco Fur dates for Agent Set, Tsukesage and Cleaning Uniform) rather than inventing guaranteed answers. June 1/11 Forever Macho is resolved by distinguishing original Persona 4 from Persona 4 Golden. June job schedules remain save-/event-dependent candidates.

Current audit totals across 2,496 date/category rows: 2,022 not researched, 263 indexed/unverified, 60 verified no entry, 32 conditional, 56 source conflicts, 36 save-dependent and 27 cross-checked. These are research classifications, not a claim that the whole date range is complete.

No personal progress, accepted jobs or quest state is added to app defaults. The seven-day future-detail boundary, encounter confirmation, save key, JSON backup/restore and localStorage compatibility remain unchanged.

## Research target and future-date verification (2026-11-30)

Inaba Log's research target is **Persona 4 Golden, North American/USA release, Nintendo Switch**. North American PS Vita guides are supplementary only when the relevant information is established to match the Switch version. Platform differences and unresolved equivalence must be documented. Do not substitute original Persona 4 or assume Japanese-release information applies to the North American Switch release.

The user cannot inspect future dates on the live site until their own playthrough reaches them. The assistant is responsible for checking inaccessible future dates and must not ask the user to visually confirm them. Future-date QA includes source provenance, correct date mapping, prerequisites and route/save conditions, the data-to-rendering path, coverage classifications, automated tests, and spoiler/duplicate/missing-date checks. Source verification, code verification, automated tests and visual QA are reported separately. Visual QA is never claimed unless a real browser/device inspection was performed. The user may verify dates already reached in-game; future-date checks remain the assistant's responsibility.

## July 2011 fusion forecast research — published v0.8.7

The first July audit batch cross-checks the 14 indexed fusion forecast dates. Twelve are supported by multiple consulted English P4G sources; July 1 remains indexed/unverified because its second listing is Japanese guidebook-derived supplementary evidence and no second North American/English source confirms it. July 18 retains a terminology conflict (Power Charge vs Charge). July 24's Pyro Jack / Jack-o'-Lantern difference is reconciled as an English/localized name alias. The TenSquare3 GameFAQs guide is linked from the Switch game page but its own heading says XBSX, so its platform metadata caveat remains visible. Previously indexed July daytime/nighttime candidate lists remain general-guide evidence rather than Switch-specific in-game confirmation; they are still conditional. The July classroom/cooking batch is merged to main: 17 answer records across 12 dates, with the remaining 19 dates source-reviewed as no classroom/cooking answer entry. The other 11 July categories remain separate research tasks.

PR #39 was squash-merged to main at 7ca3a098fcac0ed6564a7966c9ea9d2e7d890cff. GitHub Pages deployment [46438539658](https://github.com/smudge3000/p0gger0n1/actions/runs/46438539658) succeeded and main smoke run [46438541144](https://github.com/smudge3000/p0gger0n1/actions/runs/46438541144) passed 596/596. Published app/cache: v0.8.7 / inaba-web-v087-july-fusion-forecast-1. Real-browser visual QA has not been performed.


## July classroom and cooking answer research — published v0.8.8 (2026-11-30)

The July answer audit found 17 existing school-answer records across 12 dates: six classroom dates (July 4, 7, 13–16), three boxed-lunch preparation dates (July 6, 12, 14), and eight final-exam records (July 19–22). The answer data remains Golden-specific; July 6's successful choice is now written in full as “Deep fry them.” Cooking dates refer to the evening preparation, for lunch the following day. July 14 correctly contains both a classroom and a cooking record.

The coverage audit now source-cross-checks those 12 dates and records source-scoped verified absences on the other 19 July dates. July 23 is the fifth/final exam day but has no selectable test-question record; post-exam dialogue options are intentionally not mixed into the classroom/cooking category. July 13's “Sphenopalatine ganglion neuralgia” variant is documented while retaining the more consistently sourced “Sphenopalatine ganglioneuralgia.” July 20 remains “First option (top)”: SAMURAI GAMERS prints 応, while RPG Site and GameFAQs identify the answer by position. The app retains the positional wording pending North American Switch confirmation.

Platform limits remain explicit: several answer sources are general P4G or Vita guides, and TenSquare3's lunch guide says XBSX. Switch-port reviews support broad content parity only, not direct testing of each answer on the North American Switch release. PR #41 was squash-merged to `main` at `2089e14c1b88161d512f5f5c7bd6a8fd841ec3b6`. The main application files now identify v0.8.8 and service-worker cache `inaba-web-v088-july-classroom-cooking-answers-1`. The PR smoke run 46453334693 passed 617/617. The new 2,496-row audit totals are 2,003 not researched, 238 indexed/unverified, 79 verified no entry, 32 conditional, 57 source conflicts, 36 save-dependent and 51 cross-checked. v0.8.8 is included in the verified v0.8.9 GitHub Pages deployment 46457926650; post-merge main smoke run 46457926681 passed 620/620. Code/data-path verification is complete; visual QA has not been performed.


## Latest calendar research checkpoint — 2026-11-30

PR #54 is merged to main as 84af622fafaed91259a95235901122d3eed5f2da. The post-merge smoke suite passed 656/656 (https://github.com/smudge3000/p0gger0n1/actions/runs/46518547125); GitHub Pages build/deployment succeeded (https://github.com/smudge3000/p0gger0n1/actions/runs/46518544348). The final PR-head wording correction is included in the merge; the earlier-head run #1103 failed 655/656 and remains recorded as a failed earlier checkpoint. The live URL could not be fetched during verification, so no live visual QA is claimed.

The May 25 entry now includes Pub Dishwasher and distinguishes it from the pre-existing Origami Crane Folder job. The Pub Dishwasher Understanding gate remains disputed across sources. May 23–31 daily candidate lists also disagree between Neoseeker indexed excerpts and Zoel's Vita guide. PR #55 now replaces June's generic Arcana candidate labels with named people and location guidance, while preserving club-route and source caveats. See SOURCES.md for the source-by-source checkpoint. The May–June 39-date / 13-category completeness audit remains in progress; this is not a claim of completeness.


## Latest job-shift audit checkpoint — 2026-11-30

PR #57 adds date-specific potential job-shift candidates for May 23–31 and June 1–30. The Pub Dishwasher Understanding gate remains a source conflict (Rank 2 vs Reliable / Rank 3 vs no gate stated), and pay also differs by source. Work-table jobs, Daycare Assistant shifts and the May 25 night jobs are kept separate. Potential shifts are not saved player job state. See SOURCES.md.


## July 2011 NPC daytime/nighttime candidate audit — v0.8.20

The July 1–31 daily planner now displays named NPC candidates, locations and relevant conditions instead of generic Arcana labels. Neoseeker provides the full-month daily candidate lists; LUDO.guide independently cross-checks July 1–16. Later July dates remain Neoseeker-indexed. These are guide-listed candidates, not guaranteed appearances or rank-ups, and they are not direct North American Switch observations.

Club-route alternatives, date-specific availability disagreements, shared home-evening constraints, job-gated NPCs, and optional evening hangouts remain explicitly qualified. See SOURCES.md for provenance and caveats. Published app/cache: v0.8.20 / inaba-web-v0820-july-npc-names-1.

## July 2011 part-time job shifts — published v0.8.21 (PR #82)

The job-shift category now has potential candidates across all 31 July dates. It distinguishes daily at-home work, weather-dependent Daycare Assistant afternoons, Pub Dishwasher nights, Hospital Janitor nights and Tutor nights. Weekday schedules, story-blocked time slots, weather and stat prerequisites are documented in SOURCES.md.

All 31 job-shift rows remain classified as source conflicts because the Pub Dishwasher requirement/pay claims are unresolved across Golden sources. That conflict does not mean every other job schedule is disputed. Applying, accepting, meeting a stat gate, having permission to leave home, completing a shift and activating a Social Link are separate states. No job acceptance or completed shift is stored in personal progress.

Historical July status on live main after PR #82 (before PR #83): 403 rows across 13 categories — 202 not researched, 56 indexed/unverified, 47 verified no entry, 38 source conflicts, 44 source cross-checked, 15 conditional and 1 save-dependent. PR #83 candidate adds the 31-date optional-outings audit and July 1 Yosuke invitation trigger; candidate counts are 172 not researched, 56 indexed/unverified, 72 verified no entry, 42 source conflicts, 45 source cross-checked, 15 conditional and 1 save-dependent.
- **July 17–31 evidence follow-up (Dec 2):** independently checked dated event anchors against SAMURAI GAMERS, the XBSX-labelled TenSquare3/GameFAQs July route, a Steam PC community walkthrough and the Japanese guidebook-derived Golden calendar. This confirms several fixed events (July 17 Poly-land invitation, July 19–23 exams, July 23 Lovers unlock, July 24 Quest 38/TV Shopping, July 25 results and July 27–29 investigation milestones) and identifies SAMURAI's July 18 weekday label as inconsistent with the calendar. It does **not** independently verify the complete Neoseeker NPC candidate lists; all fifteen July 17–31 walkthrough-reference rows remain indexed/unverified and July counts are unchanged. See SOURCES.md for date-by-date scope and caveats.


## Immediate research order — 2026-12-02

The current playthrough is at May 28, 2011 (planning context only; not stored in app data). Finish May 28–31, then complete June practical Daily Plan readiness and remaining July 17–31 evidence research. The June 26 Kingpin Duster note now makes the prerequisite order explicit: obtain the Kung Fu Costume first, then make three additional good-mood visits to the shrine helper. Comprehensive smoke testing is deferred until the information work is saved and synchronized; no test pass is claimed for the current PR head.


## Full-game calendar applicability checkpoint — 2026-12-02

The research branch now distinguishes the 345 calendar-label envelope from the **306 route-inclusive date labels** reachable on at least one supported route after 39 fixed skipped dates. The full 13-category audit grid is 3,978 potential date/category cells; the existing 2,496 May 23–November 30 classifications remain unchanged. This is not a count of ordinary free-time days. See `FULL_GAME_RESEARCH_DATABASE.md`, `REPOSITORY_COVERAGE_AUDIT.md` and `data/calendar-date-universe.js` for the corrected January 4/6 story dates, fixed skips, conditional December jump and category-applicability policy.


## Full-game calendar research update (December 2, 2026)

The research branch now includes a research-only early datebook for April 11–30 and May 1–22. The 13-category audit has expanded to 306 dates / 3,978 cells, preserving the existing 192-date / 2,496-cell May 23–November 30 matrix. The 72 late-game dates / 936 cells now have explicit source-scoped evidence classifications, with zero late-game cells left not researched. Applicability and evidence status remain separate; source-scoped no-entry classifications do not imply the activity itself is impossible. The research-only late-calendar file is not loaded by the app. See [FULL_GAME_RESEARCH_DATABASE.md](FULL_GAME_RESEARCH_DATABASE.md) and [REPOSITORY_COVERAGE_AUDIT.md](REPOSITORY_COVERAGE_AUDIT.md).


## Late-game calendar evidence audit (December 2, 2026)

The research-only late-game index now classifies all 936 December–March date/category cells in the 3,978-cell full-game grid. Current full-grid status totals: 2,030 not researched; 97 indexed/unverified; 1,285 verified no-entry; 146 conditional; 94 source conflicts; 12 save-dependent; 314 source-cross-checked. The 936 late-game cells contain 676 verified no-entry, 135 source-cross-checked, 81 conditional, 38 indexed/unverified, 3 source conflicts and 3 save-dependent. The original May 23–November 30 2,496-cell baseline and the April 11–May 22 546-cell batch remain preserved. See `data/late-calendar-research.js`, `FULL_GAME_RESEARCH_DATABASE.md` and `REPOSITORY_COVERAGE_AUDIT.md` for scope, evidence limits and source conflicts.


### Full-game research update — August fusion forecasts (2026-12-02)

The full-game research branch now has all 31 August fusion-forecast cells classified: 16 cross-checked, two source conflicts and 13 source-scoped no-entry. August 2 and August 6 disagreements remain visible. The full calendar grid now has 2,141 not-researched cells; fusion forecasts have 137 remaining. This is guide-based evidence, not direct Switch capture or an application integration. See `FULL_GAME_RESEARCH_DATABASE.md` and `SOURCES.md` for details.


### Full-game research update — August–September fusion forecasts (2026-12-02)

All 61 August–September fusion-forecast cells are now classified: 34 source-cross-checked, two unresolved August conflicts and 25 source-scoped no-entry. Fusion forecast has 107 not-researched cells remaining; the full 3,978-cell grid has 2,111. Guide/platform caveats and the two conflicts remain documented in `SOURCES.md` and `FULL_GAME_RESEARCH_DATABASE.md`.


### Full-game research update — September classroom and cooking (2026-12-02)

September's 30 classroom/cooking cells are now classified: seven cross-checked, three conditional lunch events and 20 source-scoped no-entry. The existing canonical school-answer and cooking records were reused. Classroom/cooking has 144 not-researched cells remaining; the full calendar grid has 2,091. The three story-gated lunch opportunities remain conditional.


The research smoke file now contains 778 checks, including regression coverage for the August–September evidence batches. The full suite has not been run on this research branch; targeted audit validation was used for this batch.


### Full-game research update — October–November fusion forecasts (2026-12-02)

October and November fusion-forecast cells are now complete (61/61): 29 cross-checked and 32 source-scoped no-entry. Across August–November, 122/122 forecast cells are classified, with two unresolved August conflicts and 46 forecast cells still not researched elsewhere in the calendar. The full 3,978-cell grid has 2,030 not-researched cells. Shared weekday-label errors are documented in `SOURCES.md`.


### Full-game research update — August–November walkthrough references and study activities (2026-12-02)

The research-only calendar audit now indexes all 122 August–November date-specific walkthrough references (still unverified at the candidate-list level) and classifies all 122 study-activity cells: 12 conditional special study/school entries, two cross-checked Social Link Study dates, and 108 source-scoped no-special-study dates. Ordinary solo studying is not ruled out on no-entry dates. Remaining full-grid unknowns: 1,786/3,978. Remaining category gaps: 70 walkthrough references, 66 study activities, 164 evening hangouts and 164 optional outings. No application integration or publication change was made.


### Full-game research update — December–February evening hangout candidates (2026-12-02)

Added a research-only candidate index for TenSquare3's December 2011–February 2012 optional evening hangouts across 12 Social Link/route records. Sequence, previous-event, rank, romance and club-route conditions are preserved. The index is not a completed availability audit: unlisted dates remain unknown, and the Strength table's raw 03/01 date remains an unresolved source anomaly. No application integration, merge or deployment occurred.


### Full-game research update — late hangout candidates and recalculated gaps (2026-12-03)

The research branch now has a separate December 2011–February 2012 optional evening-hangout candidate index: 41 unique dates across 12 link/route records. The raw Strength 03/01 source entry remains an unresolved anomaly. The full 306-date / 3,978-cell status totals remain 1,417 / 435 / 1,504 / 166 / 100 / 12 / 344. The walkthrough category has 51 not researched, 164 indexed/unverified, three conflicts and 88 source-cross-checked rows; this replaces the obsolete shorthand 70-date backlog as the full-category measure. Full category breakdowns and the separate 34 partial comparisons / 16 Adachi checks are documented in FULL_GAME_RESEARCH_DATABASE.md and REPOSITORY_COVERAGE_AUDIT.md. No app integration, merge or deployment occurred.


## Full-game research checkpoint — 2026-12-03

The research branch gained a research-only cross-check index for TenSquare3's consolidated Social Activities Breakdown. It records eight early hangout date/character matches against the per-link optional-event table and four January selected-route outing dates (three rides and one movie). These are same-guide, selected-route candidates; they do not establish independent source confirmation, invitation acceptance or exhaustive availability. The 3,978-cell status matrix remains unchanged.


### Early hangout and January outing research — 2026-12-03

Three January ride dates are cross-listed by a Nintendo Switch-labelled walkthrough. An independent PS Vita walkthrough also lists the January movie outing and the January 31 hot-spring outing; the exact invitation mechanics remain unresolved. The full 3,978-cell aggregate has not been changed.
The late-game research also records the two-night final evening-hangout split in early February: three choices on each of two dates, corroborated across the detailed daily route and consolidated index within the same guide. Relationship variants are noted, but the exact selected choice and independent confirmation remain unresolved. This does not complete the broader December–February hangout audit.

### January outing evidence follow-up — 2026-12-02

A timestamped PS4 gameplay recording independently shows Yukiko's Hot Springs outing completed on January 14 and January 21. The research records this separately from the Switch-indexed/Vita-body availability guide. Invitation trigger, receipt and acceptance remain unestablished; no full-grid classification changed.

- **Early hangout evidence follow-up (Dec 2):** six April/May discrepancy records now have a separate research-only evidence supplement. May 1 Chie's evening scene is independently shown in gameplay; April 29 Yosuke remains disputed; Sun route and Yosuke sequence conditions are preserved. January Yukiko gameplay timestamps are mapped separately to Jan 14 (00:37:33) and Jan 21 (01:53:49). See SOURCES.md and FULL_GAME_RESEARCH_DATABASE.md.

- **October Social Link / books / jobs evidence follow-up (Dec 2):** added a research-only audit for the October 21/22 Fortune activation discrepancy, October Adachi candidate dates, automatic/selected-route rank markers, selected-route book reading sessions and schedule-derived job candidates. Job candidates are not confirmed shifts; the October 9/12 Farewell to Man state ambiguity is preserved. October remains incomplete and aggregate coverage is unchanged. See `data/october-social-link-books-jobs-evidence-audit.js` and SOURCES.md.



- **October date-level reconciliation follow-up (Dec 2):** added `data/october-date-level-reconciliation-followup.js`. This transcribes the Golden calendar's October Social Link availability labels as conditional candidates, reconciles the Fortune activation and Farewell to Man date conflicts, flags the incomplete Catching Bugs reading trail, and filters job weekdays against October weather/free-time slots. Corrected job dates remain candidates only, not confirmed shifts. The October 1 Quest 46 Part 2/Part 3 label conflict is retained. No full-grid classifications changed; October remains open.


- **October daily walkthrough and quest/reward audit (Dec 2):** added `data/october-walkthrough-date-audit-followup.js`. It documents full-month source coverage from Zoel (PM7) and the Vita-labelled Hurricanehaon 100% route, with their platform/access limitations, and adds October quest 46–53, costumes, conditional exam rewards, shrine Social Link mood dates and a route-specific Tutor-job acceptance. New conflicts remain open: Quests 48–50 (Oct 8 vs Oct 12), Quests 51–52 (Oct 9 vs Oct 13), Fortune (Oct 21 flag vs Oct 22 calendar unlock/route rank), and male Gekkou Uniform (Oct 20 vs Oct 24). Quest 47/51 share a mutually exclusive Power Castle drop constraint. October remains incomplete; no coverage totals changed.


- **October Tanaka, bookstore and optional-activity metadata follow-up (Dec 2):** added `data/october-shop-book-optional-metadata-followup.js`. It expands all five October Tanaka broadcasts with exact bundle contents/prices, preserves the Oct 2 Bait vs Bread Crumbs label conflict, and confirms Oct 30 remains single-source because the current Golden Tanaka wiki table omits it. It records the TenSquare3 Books table's repeated Oct 12 Farewell to Man date without resolving Oct 9/10/12; Catching Bugs remains a three-chapter book with incomplete October session evidence. Added metadata-only optional activity rows for Oct 2/16 phone calls, sequence-dependent evening candidate dates, and the Oct 12 vs Oct 13 study date/roster discrepancy. Ordinary shop stock remains open; no coverage totals changed.


- **October Social Link matrix and ordinary-shop follow-up (Dec 3):** added `data/october-social-shop-matrix-followup.js`. It transcribes all 31 October rows from the Golden calendar's date-specific availability matrix, retaining literal Day/Night/Varies/Ride/Phone1/Phone2/Junes/Study/Special markers and their conditional footnotes. It separately records automatic rank-up evidence, Fortune's Oct 21 Vita first-day vs Oct 22 calendar unlock, Oct 2/16 special invite markers, Oct 23 phone/ride branches and Oct 12/13 study date/roster differences. Shiroku Store's last listed stock unlock is Aug 13, with no October unlock in the Vita inventory table; Daidara stock is material-sale-dependent and Pub trades are gem-dependent, so neither has a fixed October inventory calendar. October remains incomplete and no coverage totals changed.


## October optional-event candidate research (Dec 2)

A new research-only index, `data/october-optional-event-candidate-followup.js`, transcribes positive October evening-event candidates from TenSquare3's XBSX-labelled shared Golden reference. It preserves per-link sequence requirements, Strength/Sun route alternatives, and rank/relationship conditions. It does not contain hangout narrative or dialogue. This is not an exhaustive roster or direct Switch observation; ordinary rank-up schedules, calendar availability, invitation stages and save-state conditions remain separate. October is still incomplete, and the coverage ledger is unchanged.


## October Social Link schedule-rule cross-check (Dec 2)

The research branch now includes `data/october-rank-up-schedule-rules-followup.js`, a source-scoped transcription of general weekday, weather, investigation and exam-week restrictions for daytime Social Links, plus special schedule handling for night links and Jester. These are filters for candidate research, not guaranteed daily appearances. Story/year exceptions and the Golden calendar's date discrepancies remain in force. The October audit remains incomplete; the coverage ledger is unchanged.


## October ordinary Social Link date overlay (Dec 3)

Added `data/october-ordinary-rankup-date-overlay.js`, a 31-date intersection of TenSquare3's general weekday/weather/investigation/exam rules with the October calendar's daytime weather and the existing selected-route day/night arrays. It keeps ordinary daytime rank-up candidates separate from optional evening events, special invites, phone states and automatic progression. Rain handling preserves Fortune's rain availability and Sun's lack of a separate rain restriction in the source table. October 6–12 investigation restrictions are applied only to the six links explicitly named by the schedule source. October 14–20 suppresses ordinary daytime candidates for the exam block. The Strength/Sun pre-exam boundary is still source-undefined; Oct 7–13 is labelled a provisional working interpretation. The Oct 20 selected-route daytime list conflicts with the exam-block restriction and remains visible as a source conflict. October remains open; no coverage totals changed.


## October ordinary rank-up and phone-state reconciliation correction (Dec 3)

The October date overlay was corrected after an independent Japanese daily chronology check. Midterms are dated Oct 14, Oct 15 and Oct 17–20; Oct 16 is not an exam day and retains its separate phone invitation / Special Invite records. Oct 20 is the final exam date but has an after-school free-action slot, while the evening is occupied, so ordinary daytime candidates are not suppressed solely because it is the final exam day. The overlay now suppresses normal daytime candidates only on Oct 14, 15 and Oct 17–19. Added `data/october-phone-invitation-state-crosscheck.js` for metadata-only Oct 2/16/23/31 phone records, including the Oct 23 Chie/alternate caller and Ride conditions. Invitation trigger, receipt, acceptance, availability and completion remain distinct. October remains open; no coverage totals changed.


## October Tanaka broadcast-date conflict update (Dec 3)

Added `data/october-tanaka-date-conflict-followup.js`. The October 30 bundle pair (Ryugu Stone + Diet Food x2 for ¥14,000; Bead Melon + Scapegoat Eggplant for ¥9,800) is now corroborated by multiple indexed references, but a new independent Japanese Game8 inventory/schedule reference and AppMedia's indexed schedule place the same pair on October 31. Game8's Tanaka page also says the programme is normally Sunday-only, making its October 31 compensatory-holiday listing notable. Preserve October 30 and October 31 as competing offer-date claims; do not duplicate the bundles as two broadcasts or choose one for Switch. This supersedes the earlier "Oct 30 single-source" note. No coverage totals changed.


- **October movie and book follow-up (Dec 3):** added `data/october-movie-book-session-followup.js`. The October 1 Kanji movie-text trigger remains a Neoseeker indexed candidate; TenSquare3's movie catalogue confirms only monthly October availability. The October 12 optional-activity index row is Study, not a movie outing, so do not merge those dates. Farewell to Man remains disputed Oct 9/10/12, and Catching Bugs' three-chapter reading-session chronology remains incomplete. No coverage totals changed; October remains open.


- **October 13-category review closed (Dec 3):** added `data/october-13-category-month-closure-audit.js`. All 31 October dates were reviewed across all 13 categories (403 date/category cells). October is closed for this reconciliation pass, with source conflicts and save-dependent states preserved. The 3,978-cell coverage ledger and aggregate totals are unchanged. Continue to November without treating unresolved October claims as settled. Note: the Oct 12 Study marker and separate Oct 12 Kanji movie-outing candidate come from different TenSquare3 indexes; Oct 1 remains a separate Kanji movie-text trigger candidate. Tanaka Oct 30/31 remains one bundle pair with competing dates, not two broadcasts.


### November 2011 source-scope review — formal closure still open (2026-12-03)

Added `data/november-13-category-month-closure-audit.js`. All 30 dates were reviewed across all 13 categories (390 date/category cells). The audit reconciles Adachi's Nov1 checkpoint, quest-date/prerequisite/reward conflicts, Nov16/17 cutoff, Nanako visit candidates Nov22–27, invitation-state distinctions, optional hangout metadata, books, fusion forecasts, Tanaka offers, costumes and job examples. Conflicts and save-dependent states remain explicit; no coverage-ledger totals changed.

### December 2011 month-level review closed — 2026-12-03

Added `data/december-13-category-month-closure-audit.js`. All 31 calendar labels were reviewed across all 13 categories (403 cells). Dec27–30 are fixed skipped labels (52 cells not applicable), leaving 27 route-inclusive dates / 351 applicable cells. The audit separates Dec1–7 story/exam restrictions, Dec8 access, Dec9–23 Magatsu-clear-dependent free time, Dec22/23/24 distinct deadlines, Dec25/26 story restrictions and Dec31 event. The early-clear destination conflict Dec23/24 remains open. No coverage-ledger classifications or aggregate totals changed.


### Optional-event index reconciliation addendum — 2026-12-03

A second pass through the full TenSquare3 per-link Optional Events index expanded the candidate union. November optional evening-hangout candidates are now recorded on Nov1,2,3,7,8,9,10,12,13,14,15,16,17,21,22,23,24,25,26,27. December per-link candidates are recorded on Dec8–23. These are date unions across different Social Link sections, not a claim that every link has an event on every date. Prior-event, rank and romance conditions remain attached in the source index; no hangout content is copied.

November 22 phone-call evidence includes separate Yosuke and Strength invite branches. The Yosuke call requires room entry to receive it and acceptance of the Yosuke invite; the Strength row has its own acceptance condition. Keep both separate from the Golden Calendar's room-entry special-invite marker and the Nov22/23/24 daytime invite entries.

The November and December closure datasets were corrected to retain these expanded per-link date unions. No central coverage classifications or aggregate totals changed.


## January 2012 research closure — 2026-12-03

January 1–31 is now closed for its month-level 13-category reconciliation. The dedicated research-only audit reviews all 31 calendar labels (403 date/category cells): 28 route-inclusive dates and 3 fixed skipped labels (January 5, 7 and 8; 39 fixed-skip cells). The fixed skips are not ordinary no-entry days or free-time opportunities. January 1–2 New Year restrictions, January 3–6 story transitions, January 9 return date and January 10 ordinary-schedule resumption are kept distinct. Preserve the January 8/10 Tanaka offer-date conflict for one bundle pair; do not duplicate it. January 28–29 Nanako homework is metadata-only and acceptance-dependent. January outing invitation stages remain partly unestablished, and no direct North American Switch date-by-date capture is claimed. See `data/january-13-category-month-closure-audit.js` and the updated full-game research/source documents. No 3,978-cell aggregate status was changed.


January's separate per-link Optional Events index has positive evening-hangout candidates on 21 dates: January 10–21 except January 22, and January 23–31. This is a union of source rows, not a guaranteed nightly group; individual character/route sequences and rank/relationship gates remain in `data/late-calendar-evening-hangouts.js`.


## Late-calendar month-level closure — February and March (2026-12-03)

February 1–15 and March 19–20 have now been reviewed across all 13 research categories in `data/february-march-13-category-month-closure-audit.js`: 17 date labels and 221 date/category review cells. February's 15 dates account for 195 cells; March 19–20 account for 26. February 16–March 18 remain a fixed 32-day story skip, not additional free-time dates. February 15 is a story transition, March 19 is packing/departure preparation, and March 20 is the final playable day. The February 13/14 Valentine's invitation trigger conflict remains unresolved. Marie/Aeon and January 2 Margaret prerequisites retain source-specific wording. Optional hangouts, homework, ski-trip activity, Valentine's invitations and farewell activity remain metadata-only. This closes the late-calendar month-level reconciliation; it does not change the 3,978-cell aggregate or claim direct Switch capture.


## Full-game research continuation — 2026-12-03

The late-calendar month-level reconciliation is complete through February 1–15 and March 19–20. The next chronological research block is April 11–30, then May 1–22. The new `data/april-13-category-research-audit.js` is a first-pass 260-cell review only; it does not change the 3,978-cell central evidence ledger or claim April closure. See `FULL_GAME_RESEARCH_DATABASE.md` and `AI_WORKING_README.md` for the current handoff and remaining April tasks.


## Latest full-game research checkpoint — April follow-up (2026-12-03)

April's first-pass 260-cell review remains open. A research-only follow-up now reconciles April 18–29 ordinary candidate lists, the April 24 Strength invitation stages, all nine existing April fusion forecasts, April 18–23 shop/book/job milestones and the April 25 Strength evening-slot correction. See `data/april-reconciliation-followup.js`, `FULL_GAME_RESEARCH_DATABASE.md` and `ROADMAP.md`. April must be closed before the research proceeds to May 1–22; no aggregate coverage totals changed.


## June 2011 month closure — 2026-12-03

**June is closed for current research purposes.** The month-level audit reviews all 30 dates across all 13 categories (390 date/category cells) with zero applicable `not_researched` cells. The existing June matrix totals are preserved: 0 not researched, 29 indexed/unverified, 265 verified no-entry, 19 source conflicts, 35 source-cross-checked, 39 conditional and 3 save-dependent. Closure does not convert evidence-limited candidates into verified Switch facts. See `data/june-13-category-month-closure-audit.js` and the June section in `SOURCES.md`.

Preserved limitations include the June 11/12 phone-trigger disagreement, June 27 Jester/Hunger forecast conflict, June 11/19 Croco Fur timing and prerequisite conflicts, June 26 TV Shopping price/label conflict, and June 6/10 Shiroku Pub item-level uncertainty. The 27 Neoseeker date-specific candidate rosters remain indexed/unverified because direct page retrieval is blocked. All hangout research remains metadata-only. April and May remain strictly deferred and unchanged.

**Next eligible month: July 2011.** July research was not started in the June closure session.

## Latest full-game research checkpoint — August 2011 closure and readiness gate (2026-12-03)

August 1–31 has completed the evidence-based 13-category monthly research closure: **31 dates × 13 categories = 403 cells**, with zero applicable not-researched cells. The dedicated record is data/august-13-category-month-closure-audit.js. Status totals for August are 225 source-scoped no-entry, 73 indexed/unverified, 63 conditional, 35 source-cross-checked, 5 source-conflict and 2 save-dependent.

The research closure is complete with documented evidence limitations. The separate player-facing readiness review is complete but **PARTIAL / NOT PASSED**. Do not start September. The remaining blockers are the complete August story/Social Link answer overlay, an evidence-backed upcoming dungeon boss preparation card, and a full canonical quest-owner-to-daily-plan lifecycle check.

Key August reconciliations include the first-Velvet-Room-entry monthly poem trigger (not two fixed dates), date-indexed daytime Social Link availability, Quest 36/39/40 acquisition-to-hand-in steps, TV Shopping offer windows on August 7–9, 14–16, 22–23 and 28–30, the August 9 vending refill date conflict, the August 21 Divine Way route conflict, and the August 2/6 Fusion Forecast conflicts. Optional hangouts and outings remain metadata-only.

The published Player-Facing Walkthrough Priority Layer v0.8.25 from UI-only PR #88 was not repeated or changed. No manual visual QA was performed. April and May remain skipped; June and July remain closed and unchanged; PR #87 remains separate and untouched. No research merge, deployment, save-schema or localStorage change was made.

**Next chat:** August readiness-only follow-up. Do not repeat the 403-cell category audit and do not begin September until the readiness gate passes. See PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md and AI_WORKING_README.md.


## August readiness follow-up — 2026-12-03

The August 403-cell research closure remains complete. A trigger-based post-dungeon omelette answer is now surfaced in the Daily Plan without assigning it a fixed date, and accepted/collected August-active quest lifecycle details are now surfaced from the canonical quest owner. The separate player-facing readiness gate remains open: Social Link answer coverage and fixed-story answer reconciliation are still incomplete. September remains blocked.


**Verification note:** the latest readiness integration is committed on `research/full-game-database-foundation`; its new smoke assertions are pending an exact-head run. The previous successful Actions #1964 belongs to the parent commit, not the current head.


**Latest CI note:** Actions #1967 failed because the triggered-answer card referenced the wrong source-map variable. The reference has been corrected; exact-head verification is pending. August readiness remains open.


**CI rerun trigger:** The August triggered-answer source lookup now uses the canonical `socialPlanSources` map. Verify the Actions run on the exact current branch head before considering readiness.


## Current August readiness checkpoint — 2026-12-03

**Readiness gate: NOT PASSED. September remains blocked.**

The current answer-owner expansion is committed at `175d3944faa5e9faf850ec0312c6b7421033ed8d`. Exact-head GitHub Actions run **#1973** passed **986/986** on that commit: https://github.com/smudge3000/p0gger0n1/actions/runs/47177602213.

The XBSX route-schedule sample's 12 August rank-up/story transitions now have matching canonical records: the two existing Magician records plus Lovers 1→2 through 5→6, Emperor 3→4, Justice 6→7, Death 1→2, Temperance 6→7, and Star 3→4 as automatic dungeon-clear progression. The August 9 Lovers 2→3 schedule/weekly-availability disagreement remains explicitly conditional. This is not proof that every datebook candidate or alternate club route has been reconciled, and the source guide is XBSX rather than direct North American Switch capture.

The trigger-aware post-dungeon omelette card and save-aware accepted/collected quest lifecycle accordion are integrated. The smoke suite verifies the trigger window, seven-day boundary, answer rendering under identity-confirmed test state, and accepted/collected quest rendering. Existing August regression checks also cover the main dungeon deadline/preparation, Marie's first-entry poem, fixed August 20 note, homework answers, quest-owner records, books/shop stock, Fusion Forecast, jobs, weather, optional-outing metadata-only safeguards and the seven-day boundary.

**Remaining blockers:** exhaustive reconciliation of the full August datebook Social Link candidate roster and alternate club/cultural routes; complete evidence/platform cross-check for all newly added rank-up records; final quest-by-quest acquisition/retention/hand-in and journal presentation review across Q5, Q27 and Q29–Q40; and manual visual/accessibility review of the Daily Plan. The quest lifecycle UI currently only expands requests whose save status is Accepted or Collected; it does not infer acceptance from unlock dates.

August's 403-cell research closure remains untouched. April/May remain skipped; June/July remain closed. September has not been started. PR #87 remains open and untouched. No merge, deployment, localStorage key, save-schema or personal-progress-default change was made. The v0.8.25 UI layer was not repeated. No manual visual QA was performed.

This status section is a documentation-only follow-up to the verified code/test commit above. The new documentation commit still requires its own exact-head Actions check before the final report.


## August 2011 player-facing readiness gate — PASS with documented evidence limits (2026-12-03)

**The separate August walkthrough-readiness gate is passed. September is now the next eligible month.** This is a player-facing readiness decision, not a reopening or alteration of August's 403-cell monthly research closure.

### Social Link candidates and answers

- Reconciled the 31-date August Arcana-only candidate index against the XBSX-labelled route schedule.
- The route schedule lists 12 August progression transitions: 11 selectable rank-up dialogue events and one automatic Star 3→4 story progression on clearing the current dungeon.
- All 11 selectable transitions have complete answer records in `data/social-progression.js`; the automatic Star transition is classified separately and has no invented dialogue answers.
- `data/august-social-link-readiness-audit.js` records the 17-Arcana datebook candidate union, the other candidate-only Arcana with no August rank-up in the consulted route, each supported rank-up date/slot, prerequisites/stat gates, matching-Arcana assumption and source/platform caveat.
- Strength remains two distinct routes (Basketball and Football); Sun remains Music and Drama. The XBSX guide says each pair shares availability but has different rank-up answer scripts. Neither branch has a dated August rank-up in the consulted sample route, so no August branch-specific answer set is invented.
- The August 9 Lovers 2→3 date remains conditional because the route breakdown's Tuesday date conflicts with the same guide's Friday/Saturday/Sunday weekly availability.
- The answer owner keeps base CP separate from the guide's 1.51x matching-Arcana multiplier. Lovers 5→6's Understanding rank 5 condition remains attached to the relevant answer option.

### Fixed story, quests and Daily Plan

- August 20 festival answer notes remain intact. Nanako homework answers remain August 26 (No), August 28 (Male) and August 29 (It stopped raining by then).
- The omelette answer remains triggered by clearing the current dungeon, not a fabricated fixed date. Its conditional Daily Plan card preserves all four options and only the source-supported best-answer relationship result.
- August 21 festival-date, August 23 beach-date and August 30 phone-invitation content remains metadata-only. No optional scene, dialogue, choice, action, reaction or outcome is exposed.
- Q5, Q27 and Q29–Q40 have lifecycle details in the canonical quest owner. The save-aware Daily Plan accordion displays only Accepted/Collected requests, never infers acceptance from unlock dates, and includes giver/return location, acquisition/action, prerequisite, reward, deadline and source notes.
- Q5's August 31 completion target versus July 26 availability conflict remains explicit. Q30/Q35/Q36 retain November 16 as a conservative target rather than a universal cutoff. Q33 enemy-floor ranges, Q34 five-versus-ten Thick Hides, Q36 Blind Cupid floors, Q37 rare-chest/purchase claims and Q38's Q32 prerequisite remain documented. Q29/Q32 remain possible carryovers.
- Q39 and Q40 now explicitly state item retention, return-to-giver and reward steps.
- The Daily Plan surfaces August 12's rescue deadline and preparation, the first monthly Velvet Room poem trigger, fixed story/homework answers, accepted quest steps, books/shop stock, Tanaka windows, Fusion Forecast detail/status/source conflicts, conditional job shifts, weather notes, invitations and missables. Fusion Forecast content is read from the date-specific calendar coverage audit rather than being silently absent when the datebook record lacks a direct forecast field.
- August 2's Samael effect disagreement and August 6's Null Enervate/Null Exhaust disagreement remain visible. Thirteen source-scoped no-forecast dates are labelled as such rather than inferred from missing data.

### Presentation/accessibility and evidence limitations

A manual source-level UI/accessibility review confirmed that the additions use native `details/summary` disclosure, visible text labels, existing focus-visible styles for keyboard-operable controls, responsive mobile breakpoints, and the existing compact Daily Plan layout. Regression coverage checks the actual generated Daily Plan markup for key August reminders and the seven-day spoiler boundary. No separate rendered-device screenshot or live-browser visual QA was captured because the research branch was not deployed; no deployment was authorized.

The research remains evidence-limited: Neoseeker's August page is indexed but direct retrieval is blocked; the Social Activities Breakdown and rank-up answer table are XBSX-labelled shared Golden sources; the Golden Calendar is Japanese guidebook-derived; and no direct North American Switch capture was available. These limitations are explicit and do not get promoted to direct platform verification.

The August 403-cell closure file is untouched. April/May remain skipped; June/July remain closed. PR #87 remains untouched. No merge/deployment, save-schema/localStorage-key/personal-progress-default change or v0.8.25 UI redesign was made. September research has not been started in this update; it is now eligible as the next chronological month.


## Current research checkpoint — September 2011 (2026-12-03)

September's research data is complete across the existing 13-category workflow: **30 dates × 13 categories = 390 classified cells**, with zero not-researched cells.

| September category status | Cells |
|---|---:|
| Verified no entry | 222 |
| Indexed, unverified | 92 |
| Source-cross-checked | 34 |
| Source conflicts | 6 |
| Conditional entries | 36 |
| **Total** | **390** |

The datebook and canonical data owners now include:
- September 11: final day for the non-repeatable Pyro Jack Doll; Neko Shogun replaces it September 12.
- September 12: Croco Fur Cheer Squad Set (¥59,800).
- September 20: Quest 44 lifecycle and Yomenaido's Sensei's Friends (¥1,500).
- September 25: conditional special Social Link invitation and Tanaka TV Shopping.
- September 26/27: Quest 45 date discrepancy; Who Am I? remains a conditional quest reward, not bookstore stock.
- September 28/29: Quest 46 date discrepancy and Proof of Passion retention/hand-in.
- Quest 41–46 now have prerequisites, givers, actions, item/answer details, hand-ins, rewards and applicable deadline/source notes.

The existing Daily Plan renderer is reused. The central coverage grid, datebook research data and regression suite were extended; no v0.8.25 UI redesign, save-schema change, localStorage-key change or personal-progress-default change was made. Twenty-two date-indexed optional evening hangout candidates and nineteen outing candidates remain metadata-only.

**Protected boundaries:** August's 403/403 monthly closure and separate PASS readiness audit remain untouched; April/May remain skipped; June/July remain closed; October has not been started; PR #87 is untouched; no merge or deployment was performed.

**Current gate:** October 2011 is formally closed at 403/403 classifications; central coverage and player-facing readiness PASS. Exact-head smoke #2056 passed **1,039/1,039** ([run #2056](https://github.com/smudge3000/p0gger0n1/actions/runs/47205757087)). November is now active. Its earlier month-level source review did not update the central coverage ledger or complete the separate player-facing readiness gate; November remains OPEN.


The final exact-head verification is bound to the current branch head; fetch the latest successful Actions run before continuing work.

## October 2011 formal closure — 2026-12-03

- All 31 October dates have explicit classifications across all 13 categories: **403/403 cells**, zero October `not_researched` cells.
- The central coverage grid consumes the October monthly classifications. Existing source-scoped no-entry, cross-checked, conditional, conflict and save-dependent states outside October remain intact.
- October status split: **243 indexed/unverified, 79 verified no-entry, 13 source conflicts, 32 source-cross-checked and 36 conditional**.
- Full 306-date / 3,978-cell totals: **702 / 607 / 1,870 / 310 / 87 / 14 / 388** (not researched / indexed-unverified / verified no-entry / conditional / source conflict / save-dependent / source-cross-checked).
- The separate October player-facing readiness review is **PASS with documented evidence limits**. Ordinary Social Link candidate rosters, some invitation and book chronology, and item-level shop inventory remain non-exhaustive; those limits are labelled rather than treated as absences.
- Actual October daytime/evening free-time slots are reconciled separately from weekday/weather rule candidates. Optional activities remain metadata-only.
- Exact-head smoke #2056 passed **1,039/1,039** on closure commit `9b595fd3fcabf773c104475ceb33e86da94956f3` ([run #2056](https://github.com/smudge3000/p0gger0n1/actions/runs/47205757087)). November is now active; the existing source-scope review is being reconciled into explicit date-level classifications and the separate readiness gate. November remains OPEN. No PR #87 changes, merge or deployment were made.

### November research update — 2026-12-03

A targeted independent quest-source follow-up now favours Quest 42 as the prerequisite for Quest 55, Quest 2 for Quest 56, and Fire Signal as the Quest 57 reward label. Competing source claims remain documented rather than erased. See the newest dated entry in SOURCES.md. This is research evidence only: November's formal date/category classifications, central coverage reconciliation and player-facing readiness review are still pending. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.

### November research update — quest dates and cutoff

A further direct source comparison strengthens the November 17 cutoff for the established expiring quest group and October 31 as the best-supported first-availability date for the final October quest in that chain. A Japanese Golden source still gives a later November 23 cutoff, and other date/prerequisite conflicts remain documented. See the newest dated SOURCES.md entry. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


### November research update — late-November TV-shopping evidence (2026-12-03)

A directly reviewed Tanaka mechanics and offer reference adds a distinction between watching the programme and being able to order from it during the November fog period. Its Golden item table lists November 6, 13 and 20 offers, then resumes in January; it does not itemize November 27. This may explain why a selected-route walkthrough records watching the programme while the Japanese-guidebook-derived calendar has no shopping marker, but the source is a shared P4/P4G mechanics summary and does not prove the November 27 broadcast state. Keep the date unresolved and do not invent an offer. Full source limits are in SOURCES.md. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


### November research update — school-answer, Quest 54 and late-November programme follow-up (2026-12-03)

A new source comparison strongly reconciles the November 1 school-answer discrepancy: four directly inspected Golden/Vita answer references agree, while the conflicting line in Zoel's walkthrough appears to be legacy PS2-derived carryover acknowledged by that guide's own introduction. Quest 54's earliest listed availability now favours November 1, subject to Okina access; November 3 is a later route/daybook mention and the Vita Activities table's November 6? remains uncertain. A further Vita walkthrough also records the November 27 shopping programme as viewable but says it has nothing useful for sale. This supports programme-viewing evidence without identifying an offer or resolving the Japanese-calendar omission. Full source provenance and limitations are in SOURCES.md. No formal classifications, canonical data, coverage totals, UI, tests or save state changed. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


## November research checkpoint — supplementary quest-table comparison (2026-12-03)

A directly opened, Golden-specific but platform-unspecified Sharbit quest guide adds an independent comparison for the November quest chain. It supports November 1 as a listed earliest date for one request, gives Quest 42 as the prerequisite for Quest 55 (while RPG Site, GameRiv and SteamSolo list Quest 47), and labels a later reward Assault Signal x3 (while several other English guides say Fire Signal x3). It also agrees with Quest 36 for the preceding prerequisite chain and Bead Chain as the translated reward name. Sharbit additionally lists Quest 51 on October 12, which conflicts with the October 9/13 claims; this is recorded as a source discrepancy only and does not reopen October. Full provenance and access limitations are in the newest SOURCES.md section. No formal classifications, canonical data, central aggregates, UI, tests or save structures changed. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


### November research update — Japanese item and quest cross-check (2026-12-03)

A directly inspected Japanese Golden item register links the Japanese item name for Quest 57 to that quest's reward, while a directly inspected Steam Community quest guide gives the English name **Assault Signal x3**. This makes Assault Signal the best-supported English identity; Fire Signal remains recorded as contrary wording in several other guides. The Steam Community guide also supports Quest 42 as the prerequisite for Quest 55, while RPG Site, GameRiv and SteamSolo continue to list Quest 47. The prerequisite conflict remains open because source independence is not fully established. See the newest SOURCES.md supplement for access and platform limits. No formal classifications, canonical data, central aggregates, UI, tests or save structures changed. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


## November research scope update — 2026-12-03

The active November evidence pass is now restricted to English-language US sources / the North American English release. Do not use Japanese guidebook-derived calendars, Japanese-language playthroughs, or non-US publishers to settle November claims. Verify creator country rather than inferring it from language or hosting. The US-authored PC Gamer classroom-answer reference was directly checked; a US creator's English Vita playthrough is a candidate for further date-level checking, but its November episode mapping is not yet verified. This source restriction was part of the historical November evidence pass; November is now CLOSED.


### User-used reference note — IGN Persona 4 Golden day pages (2026-12-03)

The user personally uses the [IGN Persona 4 Golden June 9th page](https://www.ign.com/wikis/shin-megami-tensei-persona-4-golden/June_9th) as a reference. It is now recorded in SOURCES.md as a **user-used reference**, separate from sources independently verified for a particular claim. The page could not be directly retrieved in this check because access was blocked; its contents, contributor attribution and platform/build were not independently verified. Do not treat IGN's publication identity or the user's use of the page as proof that this individual wiki page meets the active US-origin evidence filter. Check relevant claims and provenance before relying on it. This note does not change November's research status or evidence classifications.


### November US-creator source follow-up — 2026-12-03

A further source-access check confirms JohneAwesome's US creator origin through Let's Play Index and checks indexed metadata for five consecutive Vita playthrough episodes. The descriptions confirm English commentary and the Vita platform, but the inspected metadata does not establish a November in-game date; the videos were not played or frame-reviewed. Do not infer date coverage from episode order. IGN's user-used day page remains inaccessible here, with its contributor and platform unverified. No November date-level finding or formal classification changed. See the latest SOURCES.md entry. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


## December 2011 Phase 1 — active

Reuse the existing English-language guide websites already registered in `SOURCES.md`; do not discover additional guides or use videos, creator playthroughs or video-derived evidence. The pre-existing December 403-cell month-level review (351 route-inclusive cells plus 52 fixed-skip cells) is a source-scope baseline only. It did not alter the central coverage ledger and is not a formal monthly closure. Keep platform labels, source disagreements, conditional/save-dependent states and metadata-only optional activities explicit. Preserve the seven-day spoiler boundary. At the Phase 1 handoff, no December canonical data, formal classifications, central aggregates, UI or tests had changed. This is superseded by the current Phase 2 checkpoint above.


## December Phase 1 evidence refresh

The existing Quest Compendium December page now reports 23/30 facts checked (7 remaining), replacing the earlier 7/17 snapshot. It separates the December 22 recommended Christmas-event cutoff from the December 24 hard dungeon deadline, and says clears on December 23 or 24 skip to December 25. The existing Marie page reports 38/40 supported, says Rank 10 is required before the dungeon clear, and describes December 22 or 23 as a practical deadline range. This does not establish a universal December 23 hard deadline. Exact IGN December day pages and the TenSquare3 walkthrough body were inaccessible in the latest retrieval pass; no claims were inferred from those failures. See SOURCES.md and ROADMAP.md for provenance and unresolved questions.


## Current checkpoint — December Phase 1 research handoff (2026-12-04)

**November 2011 is CLOSED. December 2011 Phase 1 research is READY FOR HANDOFF; December itself remains OPEN.** The existing registered English-language source pool has been rechecked as far as current retrieval permits. Remaining conflicts and access limitations are documented in SOURCES.md. No new guide or website was added.

The current evidence keeps the Dec22 recommended Christmas-event cutoff, the Dec23/24 calendar-skip statement and the Dec24 absolute dungeon deadline distinct. The Dec23-versus-Dec24 transition conflict remains unresolved. Marie Rank 10 must be reached before dungeon clear; the source's Dec8–23 availability statement and Dec22/23 practical deadline range are not a guaranteed Dec23 opportunity. The seasonal invitation and Fusion Forecast claims remain indexed XBSX evidence where their page bodies could not be retrieved. No direct North American Switch capture is established.

The pre-existing December 403-row review remains a source-scope baseline only, not formal monthly classification or central coverage closure. No December canonical data, formal classifications, central aggregates, application/UI code, tests or save structures changed. No smoke tests were rerun.

Latest exact-head Actions [#2168](https://github.com/smudge3000/p0gger0n1/actions/runs/47256226134) ran against `322c72a2295f7e93d79bcdc003aef8737300ac24` and failed **1,054/1,055** on one stale README/ROADMAP expectation that November is active Phase 2 and December blocked. November remains closed. Do not repair or rerun during Phase 1; carry the assertion update to a separately authorized verification phase.

**Next:** formal December date/category classification, central coverage reconciliation and the separate player-facing readiness gate remain future work. Phase 2 has not been started. PR #87 remains untouched; no merge or deployment.


## Current December 2011 Phase 2 checkpoint — 2026-12-04 (supersedes the Phase 1 handoff below)

**TL;DR:** December Phase 2 is active, but December is not closed. The formal research matrix and central coverage are reconciled; 92 applicable date/category rows still lack sufficient evidence, and the separate player-facing readiness gate remains NOT PASSED.

- Branch: `research/full-game-database-foundation`; current documentation checkpoint before this note: `c3911246fbb381762e594d63d709fc2906680907`.
- Documentation-only Actions **#2266** passed on that exact head. The preceding code/data checkpoint `bd12ce170c26d917550369e6bf24d3cf70c1287e` passed Actions **#2265**, 1,079/1,079.
- December formal matrix: 351 applicable cells; 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent`, 34 `source_cross_checked`. The 52 fixed-skip cells remain separately `not_applicable`.
- Remaining research gaps: 11 evening hangouts, 26 invitation triggers, 23 optional outings, 5 missables, 16 Fusion Forecast dates and 11 job shifts. No omitted row is treated as proof of absence.
- Central coverage: 3,978 cells across 306 reachable dates; 563 `not_researched`, 836 `indexed_unverified`, 1,750 `verified_no_entry`, 348 `conditional_entry`, 89 `source_conflict`, 20 `save_dependent`, 372 `source_cross_checked`.
- A December 4 recheck reopened only already-registered English-language pages. It confirmed the existing Quest Compendium December (23/30 checked), Marie (38/40 supported) and Part-Time Jobs (13/21 checked) page snapshots; RPG Site, Megami Tensei Wiki and ibunroku were accessible; the registered XBSX GameFAQs December, Fusion Forecast and Social Activities pages and Neoseeker December remained inaccessible. No new source was added and no remaining cell gained evidence sufficient for reclassification.
- The Dec22 recommended Christmas-event cutoff, unresolved Dec23/24 transition wording and Dec24 absolute dungeon deadline remain distinct. Marie's Dec8–23 daytime availability is a guide-reported conditional window, not guaranteed free time or direct Switch capture. Pub Dishwasher's stat gate remains disputed.
- Daily Plan remains a partial December datebook. Complete daily candidate rosters, story/quest walkthrough coverage, item-acquisition routes, ordinary shop-stock snapshots, exact forecast effects and English-source-verified weather/time slots remain incomplete. Manual browser/device/touch/keyboard/screen-reader QA has not been performed.
- PR #87 remains open and untouched. No merge, deployment, publication or UI-improvement phase is authorized until both December closure gates pass.

See `ROADMAP.md`, `SOURCES.md`, `MONTHLY_RESEARCH_WORKFLOW.md` and `PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md` for the detailed evidence and blockers.


## Current December Phase 2 evidence checkpoint — 2026-12-04

The user authorized December Phase 2 for evidence reconciliation and documentation. **The user authorized Phase 2.** The current scope remains evidence-only; it does not authorize UI, implementation or testing work.

- Starting branch head for this follow-up: `475b5508b5ad3b08c74d3aba5f26df6fb3382a0d`.
- Exact-head automatic Actions #2290 (run `47403868920`) completed with **1,077/1,079 passed**. The two failures are documentation assertions: an old PR #87 candidate-version assertion expects an unsupported v0.8.28 label, and a current-month wording assertion. Do not falsify the candidate version. The accurate current-month wording is now explicit in this checkpoint. No manual tests or reruns were performed.
- A materially different search-index retrieval exposed additional extracts from the already-registered TenSquare3 / GameFAQs XBSX source family: date-specific December walkthrough entries, positive per-link evening-hangout candidate dates and the 11 existing December Fusion Forecast effects. Direct page opening remains unavailable. These are indexed-only XBSX evidence, not directly inspected full page bodies or North American Switch capture. See the newest dated supplement in `SOURCES.md` and the readiness audit.
- This improves evidence inventory but does not establish exhaustive rosters, universal availability, every invitation stage, complete quest/item routes or direct Switch behavior. Optional activities remain metadata-only. The seven-day spoiler boundary remains mandatory.
- Formal December status is unchanged: 351 applicable cells; 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent`, 34 `source_cross_checked`; 52 fixed skips separately not applicable. The 92 gaps remain 11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast and 11 jobShifts. Central coverage remains 3,978 cells / 306 reachable dates.
- **December monthly closure: OPEN. Player-facing readiness: NOT PASSED.** No canonical gameplay data, formal classifications, central aggregates, application code, UI, tests or save structures changed.
- PR #87 remains untouched. No merge, deployment or publication. Do not begin UI/content work until both closure gates pass and the user explicitly authorizes the transition.


## IGN primary-reference rule and December evidence adjudication — 2026-12-04

The user has reaffirmed that the already-registered IGN Persona 4 Golden day-by-day guide is the primary practical reference. Consult the relevant IGN day page first when accessible, and use it as the default choice for a directly comparable claim when registered sources disagree. Preserve the competing evidence and platform/version caveats. The user-used reference page is [IGN June 9th](https://www.ign.com/wikis/shin-megami-tensei-persona-4-golden/June_9th). This does not authorize new source discovery.

The relevant registered IGN pages could not be retrieved in this pass, including the June 9 reference and the previously attempted December day pages. Therefore, no claim has been attributed to IGN and no disagreement has been resolved by guessing what IGN says. When IGN is inaccessible or does not directly address a claim, retain the uncertainty.

The December evidence-backed classification review is complete for the newly recovered indexed extracts. **No formal status change was justified:** the 11 indexed Fusion Forecast dates already have `indexed_unverified` status; the optional-event index only adds or affirms positive candidate metadata within the already-classified Dec8–23 window; the daily walkthrough index is not exhaustive enough to prove missing-category absence or fill the remaining date-specific missable, invitation, outing or job rows; and the recurring job evidence already supports the Dec8–23 conditional window. No omission from an incomplete index is treated as verified no-entry.

The formal December matrix therefore remains 351 applicable rows: 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent` and 34 `source_cross_checked`; 52 fixed skips remain separately not applicable. Central coverage remains 3,978 cells across 306 reachable dates: 563 `not_researched`, 836 `indexed_unverified`, 1,750 `verified_no_entry`, 348 `conditional_entry`, 89 `source_conflict`, 20 `save_dependent` and 372 `source_cross_checked`. December remains OPEN; player-facing readiness remains NOT PASSED. No UI, app code, tests, save structures, PRs or deployments were changed.


## Current December Phase 2 checkpoint — 2026-12-04

November 2011 is **CLOSED**. December monthly closure remains **OPEN**. The user authorized Phase 2. The Golden Calendar reconciliation has brought the formal December 351-cell matrix to zero `not_researched` rows: 27 indexed_unverified, 218 verified_no_entry, 58 conditional_entry, 1 source_conflict, 2 save_dependent and 45 source_cross_checked. The 52 fixed skips remain separately not applicable.

Central coverage is now 3,978 cells / 306 reachable dates: 471 not_researched, 825 indexed_unverified, 1,840 verified_no_entry, 350 conditional_entry, 89 source_conflict, 20 save_dependent and 383 source_cross_checked. This is not a full monthly closure: player-facing readiness remains NOT PASSED. Continue only the readiness blockers; do not begin the UI/content phase until the gate passes and the user explicitly authorizes it. IGN remains the primary practical reference whenever accessible. The registered Golden Calendar page was directly inspected with its Japanese-guidebook and availability caveats preserved.


## December research-gate status — 2026-12-04

**Formal research gate: PASS. Player-facing readiness: NOT PASSED. December monthly closure remains OPEN.** All 351 applicable December cells have formal classifications and zero `not_researched` rows: 27 indexed_unverified, 218 verified_no_entry, 58 conditional_entry, 1 source_conflict, 2 save_dependent and 45 source_cross_checked. The 52 fixed skipped dates remain separately not applicable.

Central coverage is 3,978 cells across 306 reachable dates: 471 not_researched, 825 indexed_unverified, 1,840 verified_no_entry, 350 conditional_entry, 89 source_conflict, 20 save_dependent and 383 source_cross_checked. Player-facing readiness remains NOT PASSED; complete date-specific walkthrough coverage, item acquisition routes, ordinary shop-stock evidence, and manual mobile/tablet/desktop plus keyboard/screen-reader QA remain open. Do not begin the UI/content phase until readiness passes and the user explicitly authorizes it.

## Persona research checkpoint — 2026-12-04 (level 46 complete)

The current research log now covers 106 of 205 profiles when the 11 previously completed text-only profiles are included: 90 existing canonical profiles, 11 carried-forward profiles from levels 41–44, two newly researched profiles at level 45 and three at level 46. The canonical profile module still contains 90 records; no data integration has occurred.

The level-45 and level-46 research adds 35 natural progression rows and identifies seven natural-skill definitions absent from the existing catalogue. The five newly researched profiles have 653 source-reported normal recipe pairs in total. Full pair extraction and formula validation remain open. Skill-card normalization, inheritance edge cases, worked inherited-skill chains and the separate fusion-mechanics workstream remain open.

Historical checkpoint from the earlier level-47 phase; superseded by the current level-100 scope and the next task recorded at the top of this document and in PERSONA_DATABASE_RESEARCH.md section 76.



## Persona database research status — 2026-12-04

The full Persona research target is all **205** Golden compendium Personas. Current research coverage is **110/205** (90 existing canonical profiles, 11 prior text-only profiles carried forward, and nine additional profiles researched at levels 45–47); **95 remain**. The research-only detail is maintained in [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md). It also tracks 23 Social Link Rank-10 Arcana reward Personas and seven party-member Persona evolution chains as required subsets of the same target. Canonical profile/skill/fusion data and the website have not been updated by this research batch.


## Persona database research checkpoint — 2026-12-04 (level 48 complete)

The all-205 Persona research log now covers **historical 113/226 (110/205 standalone + 3/21 party forms) profiles**, with **113 individual forms remaining at that historical checkpoint**. This includes the 90 existing canonical detailed profiles, 11 previously completed text-only profiles carried forward, and 12 new profiles researched in the level-45–48 batches. The canonical profile module remains at 90 records; no application data integration has occurred.

The level-48 batch adds 22 natural-skill progression rows, five newly identified missing natural-skill definitions, and 706 source-reported normal fusion pairs. The cumulative unique missing-definition backlog is 18; cumulative source-reported normal recipe pairs across levels 45–48 is 2,058. Full recipe-pair extraction, complete skill-card normalization, inheritance edge cases, worked inherited-skill chains and the separate fusion-mechanics audit remain open.

The research log retains the 23 Arcana Rank-10 Social Link reward Personas and seven party-member evolution chains as required subsets of the same 205-profile target. The next profile batch is the remaining base-level 49 entries. Detailed findings and source limitations are in [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md).


## Persona research update — grouped 49–70 source audit (2026-12-04)

The detailed research log now contains an expanded source-audit checkpoint for the active 57-entry batch. Overall coverage remains **historical 113/226 (110/205 standalone + 3/21 party forms)** (113 individual forms remaining at that historical checkpoint); **0/57** profiles in the batch meet the complete standard, with **18 partially reviewed** and **39 requiring full profile audit** under the current handoff classification. The log records source-reported recipe counts for the preliminary 49–55 interval, separates fixed special-fusion results from normal two-Persona counts, and flags a roster/crosswalk denominator reconciliation still required. These source checks do not count as completed profiles. All remaining profile fields, skill-card acquisition, per-skill inheritance, complete recipe extraction, prerequisites and Social Link/evolution gates remain open. No canonical data, application code, UI, tests, save structures, PRs or deployments were changed.


## Persona 49–70 skill-card crosswalk update — 2026-12-04

The detailed Persona research log now includes a direct crosswalk of registered Golden skill-card catalogue entries to Chagall donor Personas within the active 49–70 band, with card price, Shuffle Time rank and the catalogue's donor-level field kept distinct from Persona base level. This is supporting evidence only; natural progression, donor-level semantics, first-acquisition route and all remaining profile fields still require profile-level verification. Batch completion remains 0/57 fully researched, 18 partially reviewed, 39 requiring full profile audit; overall coverage remains historical 113/226 (110/205 standalone + 3/21 party forms). No profile has been promoted based on this catalogue crosswalk.


## Current Persona research status — 2026-12-04

The active Persona research batch is the grouped base-level 49–70 roster. Its denominator is 57 roster rows / 59 distinct Persona forms because one level-55 party evolution row groups three forms. Current status: 18 partially reviewed rows, 39 row-level full audits remaining (41 individual-form audits after expanding that grouped row), and 0 fully researched profiles in this batch. Overall coverage remains historical 113/226 (110/205 standalone + 3/21 party forms). See PERSONA_DATABASE_RESEARCH.md section 19 for the reconciliation and source limitations. Do not begin implementation or UI changes as part of this research task.


## Persona 49–53 combat-profile extraction — 2026-12-04

The research log now contains a source-transcribed combat-profile layer for nine existing partially reviewed profiles in the 49–53 base-level interval: five base stats, seven affinities, innate/natural skills with exact levels, skill costs/effects/targets, inheritance labels, source-reported recipe counts and visible recipe coverage. This is not full profile completion: seven profiles expose only the easiest 25 of larger recipe sets, and independent corroboration, individual skill inheritance restrictions, full acquisition conditions, complete skill-card routes and Social Link/evolution prerequisites remain open. Batch status remains 0 fully researched, 18 partially reviewed roster rows, 39 roster rows requiring full audits (41 individual-form audits after expanding the grouped evolution row); overall coverage remains historical 113/226 (110/205 standalone + 3/21 party forms). No canonical data, app/UI, tests, save structures, PRs or deployments changed; no tests were run.


## Current project status — December closure and Persona 49–70 research (2026-12-04)

**December 2011 is CLOSED. Do not reopen or repeat it.** The formal research gate and the separate player-facing readiness gate are recorded as PASS with documented limitations. The formal matrix contains 351 applicable classified cells; 52 fixed-skip cells remain separately not applicable. The classification totals are 0 not_researched, 27 indexed_unverified, 218 verified_no_entry, 58 conditional_entry, 1 source_conflict, 2 save_dependent and 45 source_cross_checked. Central coverage remains 3,978 cells across 306 reachable dates: 471 not_researched, 825 indexed_unverified, 1,840 verified_no_entry, 350 conditional_entry, 89 source_conflict, 20 save_dependent and 383 source_cross_checked. Manual device/keyboard/screen-reader review remains a documented follow-up quality improvement; it does not reopen December or reverse the recorded closure.

The active work is documentation-only Persona research for the grouped base-level 49–70 batch. Overall Persona coverage remains **historical 113/226 (110/205 standalone + 3/21 party forms)**. The handoff denominator remains 57 roster rows / 59 individual forms: 18 partially reviewed rows, 39 row-level full audits outstanding, 41 individual-form audits outstanding after expanding the grouped Fortune evolution row, and 0 fully researched profiles in this batch.

The latest continuation directly opened 38 standalone profile pages at levels 56–70 and recorded source-reported inheritance, fusion method/count and easiest displayed pair. This is partial evidence only. A discrepancy remains between the 38 distinct standalone roster identities visible at levels 56–70 and the established 39-row remaining-audit count; preserve the 57/59 denominator until that extra row is reconciled. Do not promote any profile based on calculator summaries or recipe counts alone. See sections 20–22 of `PERSONA_DATABASE_RESEARCH.md`.

No canonical data, application code, UI, tests, save structures, PRs or deployments were changed. No tests were run. After 49–70 genuinely passes every profile checklist, the next new level band is 71–100; level 70 is already included in this batch and must not be duplicated.


## Persona 49–70 evidence follow-up — special fusion and cross-check (2026-12-04)

The registered VelvetCalc special-fusion guide confirms the fixed ingredient sets for Yatsufusa, Tam Lin and Trumpeter. Tam Lin's VelvetCalc page remains inaccessible; its ArcanaFuse page now supplies stats, affinities and natural skills, but these fields remain single-source. Six explicit MTWildwood P4G profile sections (Shiki-Ouji, Taowu, Jinn, Surt, Hariti and Tzitzimitl) independently align with VelvetCalc for the inspected profile fields. MTWildwood's P4G dataset is Steam-based and is not direct Switch capture. These checks do not complete any Persona profile. Counts remain 0 complete / 18 partial / 39 roster-row audits remaining / 41 individual-form audits remaining; overall coverage remains historical 113/226 (110/205 standalone + 3/21 party forms).


## Persona 49–70 cross-check coverage — 2026-12-04

The MTWildwood Persona Wiki has an explicit P4G section for **37/38** distinct standalone profiles in the 56–70 range. Base level, Arcana, five stats and seven affinities align with the corresponding VelvetCalc pages for all 37; Lakshmi's MTWildwood page was inaccessible and remains un-cross-checked. This is not Switch capture (MTWildwood's P4G dataset is Steam-based) and does not complete profile checklists.

High-count recipe lists remain a retrieval limitation: static VelvetCalc pages show only the easiest 25, while the complete list requires JavaScript; MTWildwood pair links likewise open a JavaScript calculator that does not expose rendered pairs in text retrieval. Do not claim complete recipe audits from sample pairs or counts. See section 24 of PERSONA_DATABASE_RESEARCH.md. Counts remain unchanged: 0 complete, 18 partial roster rows, 39 row audits and 41 individual-form audits remaining; historical 113/226 (110/205 standalone + 3/21 party forms) overall.


## Roster-count correction — Thor identified (2026-12-04)

The earlier 38-profile pass missed **Thor (Chariot, level 65)**. The registered P4G roster explicitly lists him, resolving the 38-versus-39 discrepancy. The 56–70 interval contains 39 standalone identities; 38/39 have accessible independent MTWildwood P4G profile sections with matching level, Arcana, base stats and affinities. Lakshmi is the only inaccessible MTWildwood page. Batch completion counts remain 0 complete, 18 partial rows, 39 row-level audits and 41 individual-form audits remaining; overall coverage historical 113/226 (110/205 standalone + 3/21 party forms).


## Level-55 Persona extraction update — 2026-12-04

Abaddon, Niddhoggr and Kumbhanda now have direct stat, affinity and natural-skill extraction plus MTWildwood P4G cross-checks. All 17 standalone 49–55 profiles now have source-level combat fields; 16 cross-check between VelvetCalc and ArcanaFuse, while Tam Lin is ArcanaFuse-only. The three level-55 Fortune party-evolution forms remain separate profile audits. No profile is complete; batch counts remain 0 complete / 18 partial roster rows / 39 row audits / 41 individual-form audits remaining, with overall coverage historical 113/226 (110/205 standalone + 3/21 party forms).


## Grouped Fortune evolution profiles — 2026-12-04

The three level-55 Fortune forms in the grouped roster row now have separate P4G profile extractions: stats, individual affinities, initial/natural skills, Social Link reward skills, Bike skills and progression labels. Their MTWildwood pages were inaccessible, so this remains single-source evidence; their skill-card fields and independent verification remain open. None is promoted to complete. Counts remain 0 complete / 18 partial rows / 39 full-audit rows / 41 individual-form audits / 113 of 205 overall.


## Level-56–70 natural-skill index — 2026-12-04

Innate skills and natural learn levels have now been transcribed from the VelvetCalc P4G pages for all 39 standalone level-56–70 profiles. The new index is in section 28 of PERSONA_DATABASE_RESEARCH.md. Skill effect/cost definitions, inheritance restrictions, card/acquisition routes and full high-count recipe lists remain separate open checklist items; this extraction does not complete any profile. Batch counts remain unchanged.


## High-level skill catalogue gap — 2026-12-04

The 39 profile progression tables contain 121 unique skill names; only 58 are present in the existing 183-entry `data/persona-skills.js` catalogue, while 63 definitions are missing. The exact missing list is in section 29 of PERSONA_DATABASE_RESEARCH.md. The catalogue was inspected read-only and not modified. All 39 profiles remain partial until those skill definitions and the other checklist requirements are researched.


## High-level skill-definition research — first batch (2026-12-04)

Dedicated MTWildwood P4G skill pages have now been transcribed for 18 of the 63 skill names missing from the existing catalogue. Forty-five missing skills still need this level of definition research. One conflict is recorded: Evade Physical is ×3 in MTWildwood versus ×1.4 in VelvetCalc; IGN access was blocked, so it remains unresolved. No canonical data was changed. See section 30 of PERSONA_DATABASE_RESEARCH.md.


## High-level skill source-index coverage — 2026-12-04

All 63 skill names missing from the existing canonical catalogue now have a baseline definition entry in the registered MTWildwood P4G Skills index (category/effect and cost where applicable). Eighteen also have dedicated skill-page detail extraction; 45 still need deeper numeric/card-route review. The canonical file remains untouched. Evade Physical remains disputed (MTWildwood ×3 vs VelvetCalc ×1.4; IGN blocked). See section 31.


## Skill-page availability refinement — 2026-12-04

Of the 63 skill names missing from the canonical catalogue, all 63 have baseline entries in the registered MTWildwood P4G Skills index. Fifty-one have dedicated individual pages: 18 fully transcribed, 33 opened but awaiting detailed transcription. Twelve are index-only. The exact index-only list and status are in section 32. The canonical catalogue remains untouched.


## High-level skill detail update — 2026-12-04

Eight additional missing skill definitions have detailed MTWildwood P4G page extraction. Across the 63 skills missing from the canonical catalogue, 33 now have detailed page transcription (plus Null Ice, already catalogued), 18 dedicated pages are opened but pending transcription, and 12 are index-only. The second batch also records skill-card presence for the eight skills. No canonical data changed; see section 33.


## High-level skill detail update — 2026-12-04

Detailed MTWildwood P4G skill-page transcription now covers 41/63 missing catalogue names (plus Null Ice, already catalogued). Ten more dedicated pages are opened but pending transcription; 12 names are index-only. All 63 have baseline skill-index entries. The Evade Physical multiplier conflict remains open. No canonical skill data changed; see section 34.


## High-level skill definition status — 2026-12-04

All 63 names absent from the canonical catalogue now have baseline MTWildwood P4G index definitions. Dedicated detail pages are transcribed for all 51 names with dedicated pages; the remaining 12 are index-only, with baseline effects recorded. One conflict remains: Evade Physical ×3 (MTWildwood) versus ×1.4 (VelvetCalc); IGN was blocked. Skill Card presence is known for the 51 dedicated pages but first-acquisition routes remain open; the 12 index-only card fields are unknown. No canonical data changed.


## High-level Skill Card research — 2026-12-04

The registered P4G Skill Cards list now provides a source-level card crosswalk for all 63 skills missing from the canonical catalogue: 55 have cards with price/rank/Chagall source; eight have no card listed. Special first acquisition: Absorb Physical and Rebellion are Shuffle-Time-only; Debilitate and Heat Riser are Chagall-only; Auto-Mataru also appears in Tanaka Sunday TV shopping. This is P4G-wide wiki data, not direct Switch validation. See section 37.


## Inheritance category crosswalk — 2026-12-04

The English P4G inheritance matrix now maps category eligibility for 37/39 profiles in the 56–70 band. Almighty and Support Persona inheritance types share one P4G row. Nebiros and Yurlungur are Ailment type, for which the English chart has no inheritance row; the Japanese chart was not used under the English-only source rule. Per-skill exceptions and direct Switch validation remain open. See section 38.


## Persona acquisition-route update — 2026-12-04

Roster-level availability is now recorded for all 39 level-56–70 profiles: 26 have dungeon locations, 13 are listed as Fusion. The existing research table records normal recipe counts/easiest pairs and Trumpeter's fixed special fusion; Cybele has no roster-listed Lovers Rank 10 gate; that note belongs to Ishtar (level 71), outside this batch. The roster source has no floor-level encounter details, so none are inferred. See section 39.


## Level-56–70 fusion recipe research — 2026-12-04

The full 5,847 derived normal-fusion pairs for all 38 normal-fusion targets are recorded in `PERSONA_FUSION_RECIPE_RESEARCH_56_70.md`; Trumpeter's fixed six-Persona special recipe is included. All 38 counts match VelvetCalc. Preserve the ArcanaFuse no-fallback alternate counts for White Rider, Belial and Hachiman; IGN was blocked. No canonical fusion data changed.


## Persona availability crosswalk — full 49–70 band (2026-12-04)

Roster-level availability is now recorded for all 56 standalone profiles across levels 49–70, plus the three individual Fortune forms in the grouped row. The roster supplies dungeon names or Fusion/initial-progression classification, not exact floors. Yatsufusa and Tam Lin are fixed special fusions; Trumpeter is a fixed special fusion. See sections 39 and 41.


## Fusion recipe research — full 49–70 band (2026-12-04)

The 49–55 file records all 2,331 normal-fusion pairs for 15 profiles plus Yatsufusa and Tam Lin's fixed special recipes and the three Fortune forms' non-normal-fusion status. The 56–70 file records all 5,847 normal-fusion pairs for 38 profiles plus Trumpeter's fixed special fusion. All source-reported counts match the derived lists; preserve the three ArcanaFuse/VelvetCalc formula-edge alternative counts in the 56–70 file. No canonical fusion data changed.


## ArcanaFuse cross-check — full 49–70 band (2026-12-04)

All 39 level-56–70 individual ArcanaFuse profile pages were checked against VelvetCalc; no discrepancy was observed in base stats, listed affinities or visible natural-skill progression. The 38 normal targets' first-listed ArcanaFuse recipe pairs are present in their full derived lists. Across the 49–70 band, 55/56 standalone profiles have two-source base-stat, affinity and visible natural-skill data; Tam Lin is ArcanaFuse-only. The separate MTWildwood cross-check covers stats/affinities for 38/39 and natural skills for a subset. No profile is marked complete.


## Persona 49–70 dungeon-pool cross-check and count correction — 2026-12-04

The already-registered GameFAQs Vita dungeon guide independently lists all ten roster-listed dungeon profiles in the 49–55 band. For levels 56–70, it corroborates 23 roster-listed dungeon profiles, lists Seth as a Shuffle Time candidate despite the Golden roster's Fusion-only classification, and omits four roster-listed dungeon profiles. The guide is Vita-labelled and does not provide individual Persona encounter floors; omissions are not treated as negative evidence. The 56–70 availability count is corrected to 27 dungeon-location / 12 Fusion-listed profiles. Across all 56 standalone profiles at levels 49–70, the current roster crosswalk is 37 dungeon-location / 19 Fusion-listed. Seth remains a source conflict; Byakko, Chernobog, Yurlungur and Tzitzimitl remain uncorroborated by this dungeon list. No profile is complete; all existing research counts remain unchanged. See section 45 of PERSONA_DATABASE_RESEARCH.md.


## GameRiv Persona cross-check — 2026-12-04

The already-registered GameRiv all-Personas article adds partial aggregate evidence for the three Fortune evolution forms, but its Sukuna-Hikona base stats conflict with the Megami Tensei Wiki values. It also disagrees with other registered sources on Yatsufusa's level and several dungeon routes (Hariti, Mother Harlot, Tzitzimitl and Alilat). These conflicts are recorded rather than silently resolved. GameRiv is not platform-labelled or direct Switch capture; its article-wide 226-form count does not change the 205 Persona roster denominator. The Fortune forms and all other profiles remain partial. See sections 27.5 and 46 of PERSONA_DATABASE_RESEARCH.md.


## Profile cross-check source distinction — 2026-12-04

The 55/56 ArcanaFuse-versus-VelvetCalc comparison covers base stats, listed affinities and visible natural-skill progression across the 56 standalone profiles in levels 49–70. The narrower 38/39 MTWildwood-versus-VelvetCalc comparison covers base stats/affinities, with natural-skill tables compared only for a subset. These are separate source checks. Neither completes the full profile checklist; see section 47 of PERSONA_DATABASE_RESEARCH.md.


## Persona research update — 2026-12-05

The registered English P4G inheritance reference confirms Golden's selectable-skill limits by distinct ingredient-skill count: 0–5 → 1; 6–8 → 2; 9–11 → 3; 12–23 → 4; 24+ → 5. This is a fusion-route rule, not a per-skill eligibility list. The English matrix still omits an Ailment Persona-inheritance row, and no profile completion count changes. The active 49–70 batch remains 0 complete, with 41 individual-form audits outstanding. See section 48 of PERSONA_DATABASE_RESEARCH.md.


## Persona 49–70 profile-level card mapping — 2026-12-05

The 124-entry Skill Card price/rank/donor crosswalk is complete, and all 383 natural-skill occurrences across the 57 standalone profiles are now mapped to it: 354 card-listed occurrences and 29 no-card occurrences, with zero unmapped skill names. The three Fortune evolution forms remain separately represented; their blank/— card fields are not treated as proof that no route exists. This closes one profile-checklist field, not the full Persona batch. Historical checkpoint status was 0 complete, 19 partially reviewed rows, 39 row audits outstanding and 41 individual-form audits outstanding; current profile-level reconciliation covers all 226 individual forms. See section 53 of PERSONA_DATABASE_RESEARCH.md.


## Persona 49–70 inheritance-category screening — 2026-12-05

The existing English P4G inheritance matrix has been applied to every natural-skill occurrence in the 57 standalone profiles: 345 of 363 occurrences across the 54 profiles with a matrix row pass category screening; 18 are category-incompatible. The remaining 20 occurrences across Abaddon, Nebiros and Yurlungur are unresolved because the English matrix has no Ailment row. This is not a per-skill exception list or proof of transfer. No profile completion count changes. See section 54 of PERSONA_DATABASE_RESEARCH.md.


## Persona 49–70 full form coverage map — 2026-12-05

The research log now contains a row for all 60 individual forms, including the 57 standalone Personas and three separate Fortune evolution forms. Each row maps existing profile/progression evidence, Skill Card coverage, inheritance-category screening, acquisition classification and named conflicts. This makes the remaining gaps explicit without falsely marking profiles complete. The batch remains 0 fully researched, with 19 partially reviewed roster rows, 39 full row audits and 41 individual-form audits outstanding. See section 55 of PERSONA_DATABASE_RESEARCH.md.


## Persona database final individual acceptance — 2026-12-05

The 226 individual forms now all have profile-level research records: 205 standalone records and 21 party evolution forms. The final review is documented in section 80 of PERSONA_DATABASE_RESEARCH.md. **No profile is yet fully accepted** because named source disagreements and shared evidence gaps remain. These include individual-skill inheritance exceptions, incomplete exact dungeon/floor acquisition evidence, skill-effect and affinity disagreements, party statsm semantics, and the lack of direct North American Switch capture. Do not restart completed profile extraction, recipe generation, card/skill crosswalks or section 79. Continue only when new material evidence is available from an already-approved source or the user supplies direct Switch evidence. Research/documentation only; implementation and tests remain unauthorized.


## Persona 4 Golden quest research checkpoint — 2026-12-05

**TL;DR:** All 69 Golden quest IDs are already indexed. The approved English-source review has now been completed for this pass, and the remaining disagreements/gaps are documented. The quest reference is **not fully evidence-accepted** yet.

- Full audit: [QUEST_RESEARCH_AUDIT.md](QUEST_RESEARCH_AUDIT.md).
- Reuse the existing 69 quest records in `data/daily-life.js`; do not rebuild the roster.
- High-priority practical warning: finish and hand in Q47 before accepting Q51 because the shared Power Castle drop restriction can block the Q47 material.
- The Q7–15 multi-stage shrine-request steps were under-documented and are now recorded as source-reported routes in the audit.
- Remaining conflicts include reward labels, prerequisites, earliest dates, enemy floors/drop details and late-quest item/reward semantics.
- Existing English sources only; no new source discovery. No direct North American Switch capture.
- Research/documentation only. No canonical data, application/UI, tests, save structures, PRs, merges or deployments changed.


## Quest research checkpoint — 2026-12-05

The 69-quest research audit has completed its fourth targeted written-source comparison. Final Weapon's 2023 English guide adds claim-level evidence for the priority conflicts and a second full-list comparison for Q61–Q69. The evidence is now reconciled as far as the eligible written sources allow, but it is not direct North American Switch verification. Q41, Q47/Q51, Q52, Q55, Q57 and Q60 retain source-specific disagreements. See [QUEST_RESEARCH_AUDIT.md](QUEST_RESEARCH_AUDIT.md) and [SOURCES.md](SOURCES.md). No canonical quest data or application files were changed.


## December evidence follow-up — quest-date claims (2026-12-05)

A narrow comparison of already-registered sources found that the Neoseeker FAQ's indexed December 8 Q56 and December 12 Q60–64 “available today” mentions conflict with directly inspected guides. RPG Site and Final Weapon both place Q56 on November 22 and Q60–64 on January 10; a Vita-labelled GameFAQs walkthrough also places Q56 on November 22. Keep Neoseeker's statements as source-specific outliers, not first-availability dates. No canonical quest data or formal December status changed. December 4 closure remains in force, with the documented limitations and separate manual device/accessibility QA follow-up.


### Quest and item research follow-up

The current research-only quest follow-up reuses the existing 69-quest review and registered sources. Q1–15 now have a targeted availability and item-dependency supplement in the quest and item audit files. This is not a complete quest lifecycle or item catalogue, and no canonical data or site UI has been changed.


A second targeted batch adds Q16–22 availability and item-dependency notes. The cat-feeding counts and one reward label remain source-conflicted, and fish/Guardian reuse is not assumed. See the quest and item audit files for the evidence and limitations.


**Final verification:** GitHub Actions #2641 passed **1110/1110** on the exact final branch HEAD `b9e9f10ee4c0de8094ba44073fd8d91a620f1a39`. The implementation commit also passed as Actions #2640. No deployment was performed.


## v0.8.30 candidate UI QA — 2026-12-05

The user-authorized presentation pass is complete on `research/full-game-database-foundation`. The candidate bundle is in `preview/v0.8.30/` on this branch only; it has **not** been published to GitHub Pages.

- The compact Calendar grid is now the primary May view and exposes only the supported May 23–31 range. The earlier-May date-index presentation is not surfaced.
- The mini rescue summary uses the same six-rescue total as the full Rescue Tracker. No missed/failed rescue state was added.
- Quest Journal item/acquisition descriptions render as formatted text rather than literal HTML.
- Daily Plan highlights actual indexed date-specific activities. Placeholder “no activity indexed” rows are not presented as real activities.
- Daily Plan clutter is reduced: Suggested checks, optional candidate lists, schedule-source notes, datebook references, progress and longer-range panels start collapsed. The schedule-source disclosures remain interactive.
- All visible app version labels are synchronized to v0.8.30. The candidate service-worker cache is versioned separately.

**Verification:** GitHub Actions #2710 [run 47565401565](https://github.com/smudge3000/p0gger0n1/actions/runs/47565401565) passed on candidate code HEAD `15ddaae6d815f32af9052f79ea28c6ab1c25b1cd`. Node smoke tests passed **1126/1126**; preview integrity passed for **24 scripts and 30 offline assets**; desktop/mobile browser QA passed Calendar, Combat, Daily Plan (including a date-specific activity on mobile), Quest Journal, Inventory, Rescue Tracker, real navigation clicks, save persistence, service-worker cache and offline reload. Screenshot artifact: [v0.8.30 browser QA](https://github.com/smudge3000/p0gger0n1/actions/runs/47565401565/artifacts/15951936914).

**Still outstanding:** physical-device/touch review, keyboard-only traversal and screen-reader QA. These are not represented as completed by the automated browser checks.

The published side-by-side preview remains v0.8.29; production root remains v0.8.25. No deployment, merge or promotion was performed. PR #87 remains untouched. No source discovery, canonical game-data changes or save-schema changes were made in this presentation pass.


**Final documentation-head verification:** Actions #2711 [run 47565617655](https://github.com/smudge3000/p0gger0n1/actions/runs/47565617655) also passed on the exact documentation HEAD `9b67d83e78b3189e4f0ad99b01e634ef147c6d19`: smoke **1126/1126**, preview integrity **24 scripts / 30 offline assets**, and desktop/mobile browser QA both succeeded. No application code changed in that documentation-only commit.


**Latest exact-head verification:** GitHub Actions #2712 [run 47565749224](https://github.com/smudge3000/p0gger0n1/actions/runs/47565749224) passed on candidate/docs HEAD `96b34cf7fad5dba425a0ae9379743e3637c0c1a9`: smoke **1126/1126**, preview integrity **24 scripts / 30 offline assets**, and desktop/mobile browser QA succeeded. The run includes the final mobile activity and collapsed-candidate checks.


## v0.8.30 published preview and next usability direction — 2026-12-05

**TL;DR:** v0.8.30 is now published as a separate GitHub Pages preview for hands-on review. The production root remains v0.8.25.

- Preview: https://smudge3000.github.io/p0gger0n1/preview/v0.8.30/
- Main publication commit: `235d8b80cdb2b483f3f631b8f3b9240b2a4ab697`; Pages deployment #147 (run `47566848977`) succeeded.
- Only `preview/v0.8.30/` was added to main. The root `index.html` remains v0.8.25 and the root service-worker cache remains `inaba-web-v0825-daily-walkthrough-priority-1`.
- Candidate verification remains Actions #2713 (run `47565923065`) on research HEAD `239c8f31682db028e2385549331c058718058890`: 1126/1126 smoke checks, preview integrity 24 scripts / 30 offline assets, desktop and mobile browser QA passed.
- PR #87 remains open, draft and untouched. The research branch was not merged.

**Next usability direction:** prioritize information hierarchy and decision support over visual redesign. Put the next recommended action, time-sensitive deadlines, prerequisites/blockers and current progress first. Let players check off and rearrange/plan activities intuitively, while preserving source notes and optional detail behind progressive disclosure. Use compact tables, timelines, calendar sheets and small charts only where they clarify priorities, dependencies or progress. Do not add decorative dashboards that duplicate the same information.

**Accessibility follow-up remains open:** physical-device/touch testing, keyboard-only traversal, visible focus and sticky-navigation behaviour, screen-reader labels/landmarks/status announcements, touch-target sizing, muted-text contrast and reduced-motion behaviour. Automated browser QA does not close these checks.

 
## v0.8.30 player-informed usability review — first implementation pass

This pass improves the path from “what matters now?” to “what can I do next?” without a wholesale redesign.

- Today now leads with one save-informed next action, its reason and a direct destination. Additional urgent reminders remain visible; secondary recommendations are progressively disclosed.
- The rescue summary includes an accessible completion meter beside the next indexed deadline. No missed/failed state or invented target date is added.
- Afternoon and Evening activity checklists are expanded by default in the Daily Plan. Each available candidate has a visible completion control and a labelled progress meter. Current-date suggested checks are expanded; source/provenance notes remain available through disclosures.
- Mobile quick navigation now includes a direct Plan destination. The selected Plan tab is exposed with pressed state, and page destinations expose current-page state.
- Reduced-motion preferences are respected. Existing date-keyed activity and rescue progress, the localStorage key, save structure, canonical gameplay data and research/source records are unchanged.

Verification: research candidate HEAD `0737fbc072be06fbb3b61766cfd50792a331cfb5`; Actions #2734 [run 47567656089](https://github.com/smudge3000/p0gger0n1/actions/runs/47567656089) passed **1,135/1,135** smoke checks, preview asset parity and desktop/mobile browser QA. Browser QA reports zero browser errors, 30 cached assets and a successful offline reload. Screenshots were captured for desktop/mobile Calendar, Combat and Daily Plan. Automated checks do not replace manual keyboard-only, touch-device or screen-reader testing. The baseline candidate passed Actions #2713 on research HEAD `239c8f31682db028e2385549331c058718058890` (1,126/1,126 plus desktop/mobile browser QA); publication push Actions #2714 also passed. The published preview remains v0.8.30 and production root remains v0.8.25. Physical touch, keyboard-only and screen-reader QA remain separate open checks.

 
Additional deadline and accessibility pass (same candidate): the Today and Plan views now show a compact next-seven-in-game-days reminder sheet from the existing deadline index. It respects the existing seven-day future-detail boundary and links to the full Missables list. Daily Plan activity checkboxes now announce the specific activity, date and time slot to assistive technology. No source research, canonical game data, localStorage key or save schema changed.

The research branch's `preview/v0.8.30/index.html` is synchronized with the candidate root for isolated QA. The **published main-branch preview remains unchanged** at v0.8.30; main production root remains v0.8.25. PR #87 remains open/draft/unmerged and untouched. No merge or deployment occurred.


## v0.8.30 player-informed accessibility follow-up — 2026-12-05

- Code/test candidate: `9569772f6e6f1c6e82c006cdb488215fc2b3741d`; Actions #2755 [run 47573018587](https://github.com/smudge3000/p0gger0n1/actions/runs/47573018587) passed **1,141/1,141** smoke checks and 24-script / 30-asset preview integrity. Desktop/mobile browser QA was still running at this checkpoint; do not claim it passed.
- Fixed a real Daily Plan keyboard issue: checkbox updates rerendered the page and discarded focus. The updated handler restores focus to the same date/slot/activity checkbox and announces completion or reopening in a persistent polite status region.
- Increased Daily Plan activity checkbox targets to at least 44px high with 24px controls.
- Added a skip-to-main-content link, explicit primary navigation landmark, main landmark focus target and accurate mobile menu open/close labels.
- Browser QA exposed a mobile drawer issue: the backdrop intercepted the close button. The open-state header now layers above the backdrop and drawer so the labelled close control remains operable. Browser regression coverage checks opening, closing and destination selection.
- Contrast calculations for existing muted text meet WCAG AA for normal text: 4.93:1 in light mode and 7.31:1 in dark mode. Existing focus-ring contrast is 3.83:1 against the light paper and 3.85:1 against the dark card.
- No canonical game data, research classifications, sources, localStorage key or save schema changed. The candidate root and isolated `preview/v0.8.30/index.html` are synchronized.
- Physical-device testing and actual screen-reader testing remain outstanding. Automated browser/DOM checks do not establish real assistive-technology compatibility.
- Published main preview remains unchanged; production root remains v0.8.25. PR #87 remains open/draft/unmerged and untouched. No merge or deployment.


## v0.8.30 usability QA checkpoint — 2026-12-05

- Exact research branch HEAD: `d5f7fa1fe857d13eac0ff9fde7d80d5c5f20a3df`. Actions #2759 [run 47573155298](https://github.com/smudge3000/p0gger0n1/actions/runs/47573155298) passed on that exact SHA: smoke **1,141/1,141**, preview integrity **24 scripts / 30 offline assets**, and desktop/mobile Playwright browser QA.
- Browser coverage exercised Calendar, Combat, Today, Daily Plan, Quest Journal, Inventory and Rescue Tracker; skip-link focus, activity-checkbox focus retention, polite completion/reopening status, progressbar semantics, item-specific checkbox names, 44px activity hit areas, mobile drawer operation, save persistence, offline reload and zero uncaught browser errors. Six desktop/mobile screenshots are attached to the Actions run artifact.
- Keyboard review is **partial**: skip navigation and focus retention were automated, but complete keyboard-only traversal and focus order were not. Code inspection identifies a likely mobile issue to verify/fix next: the off-canvas navigation is translated out of view when closed, but its controls are not visibly removed from keyboard navigation (no inert/hidden state is applied).
- Completion announcements and progress labels are present in the DOM; actual screen-reader output/interaction has not been tested. Physical-device/touch testing also remains outstanding. CSS contrast ratios are calculated, not measured on physical displays.
- Visual hierarchy review: Today presents one save-informed next action before secondary urgent reminders and optional suggestions; Plan surfaces near-term dated deadlines, current-day activities and per-slot progress. No further decorative redesign is warranted from this pass.
- No gameplay data, source records, research classifications, save schema or storage key changed. Research branch only; production root remains v0.8.25, published preview remains v0.8.30, PR #87 remains open/draft/untouched. No merge or deployment.


## 2026-12-06 — gameplay-first planning and Social Link dashboard

- The Plan tab now opens with the save-informed **What should I do next?** briefing instead of hiding it below the daily planner. It surfaces urgent reminders, useful next actions, conditional Social Link answer opportunities and active quest-item preparation when existing save/reference data supports them.
- The Social Links page is reorganized into four information columns: **Social Link**, **Your rank**, **Schedule & requirements**, and **Next-rank answers**. Search filters by name or Arcana. Rank progress remains manually controlled, and dialogue answers are expandable in their own column.
- On narrow screens, the Social Link columns become clearly labelled stacked sections rather than forcing a tiny four-column table onto a phone.
- Club-specific Strength and Sun dialogue answers are filtered by the selected sports/cultural club. If the branch is unknown, the page asks the player to set it rather than showing the wrong answers.
- Existing encounter confirmation, seven-day future-detail hiding, source notes, stat gates and uncertainty labels remain in force. No rank-up is inferred from dialogue answers.
- Dungeon preparation now includes accepted/collected quest material requests and their existing item quantities/acquisition routes. No duplicate item catalogue was created.
- Daily Plan logistics group same-location shop, stock, TV Shopping and exchange reminders when the datebook supplies matching locations. These remain recommendations, not confirmations of purchase or completion.
- Existing Persona roster, Skill Coach, fusion and inventory tools remain the source of truth; no duplicate Persona builder was introduced.
- Save key/schema, personal progress defaults, canonical gameplay data, source records and research classifications are unchanged. Root and preview HTML remain synchronized.
- Candidate remains unpublished. No production deployment or PR #87 change. Exact-head automated smoke and desktop/mobile browser QA are required before this candidate is considered verified. Physical iPhone Safari testing remains NOT RUN.


## 2026-12-06 — gameplay usability pass verified

- Latest candidate commit before this documentation checkpoint: `ec9c5dc9647ba061935dc070cf00e4e6009cb43f`.
- GitHub Actions **#2889** passed on that exact code commit: **1,145/1,145 smoke assertions**, candidate-preview asset integrity, and automated desktop/mobile browser QA.
- Browser QA now checks the four-column Social Link directory, character search, and the mobile stacked-column layout, in addition to the existing daily planning and gameplay flows.
- Root and `preview/v0.8.30` app assets are synchronized. The service-worker cache was advanced for this candidate.
- Social Links retains the daily availability panel and existing rank-choice details alongside the new rank/answer columns.
- The research candidate remains unpublished. No production deployment, PR #87 change, or save-schema change. Physical iPhone Safari testing remains NOT RUN.


## Current direction — 2026-12-06 (supersedes older handoffs)

Inaba Log should feel like a guide that helps the player make decisions, not a second job maintaining a spreadsheet.

**Agreed sequence**
1. Complete one focused Item and Equipment usability audit across the existing Item, Equipment, Inventory, Quest Journal, Daily Plan and acquisition references. Reuse existing data and research. Make only genuinely necessary usability/navigation improvements. Do not create duplicate databases or restart completed acquisition research.
2. Finish the already-scoped Persona Database research for all 226 applicable individual forms, reusing completed evidence and investigating only genuine remaining gaps.
3. Shift product discovery back to the user's actual playthrough. The user will report what is missing or awkward; prioritize those concrete needs over speculative feature expansion.

Prioritize immediately useful recommendations, deadlines, acquisition routes and next actions. Keep information visible and easy to scan. Checklists and manual tracking should reduce effort, not create more administration. Never infer inventory ownership, quest acceptance or completion. Preserve existing saves and save compatibility.

### Current repository and publication checkpoint

- Research branch: `research/full-game-database-foundation`
- Research branch HEAD at this checkpoint: `be41cf0e6337ed0cb2ad4eb022264e9346e49ab8`
- Main HEAD: `6b096020a9e9b938bddd4325848cf890c3960251`
- v0.8.30 publication PR #100 merged at `fc82396122d4e572ec0dad9f5cc6a7237de3be28`.
- Main Actions #2914 passed on `6b096020a9e9b938bddd4325848cf890c3960251`.
- GitHub Pages deployment #155 passed on that same main HEAD.
- The main-branch root `index.html` and `preview/v0.8.30/index.html` both contain v0.8.30 source at this checkpoint. The live site may still display v0.8.29 to the user; a successful Pages workflow and repository source do not prove what their browser currently renders. Treat live visibility as **user-reported v0.8.29 / not yet resolved** until the deployed response and browser cache are checked. Do not claim the user's device has v0.8.30.
- PR #87 remains open, draft and untouched. Never alter it.


Older entries below that describe v0.8.30 as unpublished, prohibit publication despite later authorization, or name older branch heads are historical checkpoints only. Use the exact current refs above and reverify before any subsequent change.


## 2026-12-06 research checkpoint — permanent-opportunity owner reconciliation

The current `main` research/documentation checkpoint is `396141554a0e5d1e4e235310afcb9a0ce61d0753`; Actions #3336 (run `47696980272`) passed on that exact commit. The existing monthly datebook opportunity reminders have been reconciled against their existing quest, Social Link, book, item, rescue and event owners. See ITEM_ACQUISITION_RESEARCH_AUDIT.md section 21, PRACTICAL_GUIDE_RESEARCH_READINESS.md and RESEARCH_LEDGER.md.

This is a bounded owner reconciliation, not an exhaustive permanent-opportunity catalogue. No new sources, gameplay data, classifications, aggregates, UI, tests or save changes were made. The remaining source-limited gaps (Devil Social Link cross-check/activation, job access/weather, ordinary-shop stock, Shiroku exchange repeatability, Tanaka first acquisition and Q60/Q67 Guardian reuse) remain open. Closed months remain closed. No merge or deployment was authorized.


## Research documentation checkpoint — 2026-12-06

- Completed a bounded reinspection of already-registered evidence for job lifecycle, shop access/stock, exchange repeatability, TV Shopping acquisition alternatives and multi-quest fish reuse. The detailed source findings and unresolved limits remain in the existing research audit/readiness/ledger documents.
- This was documentation-only: no gameplay data, classifications, aggregates, application/UI, tests or save structures changed. No source discovery, merge or deployment. PR #87 remains untouched; PR #107 remains draft.


## v0.8.37 Persona guide usability update — 2026-12-06

The Persona Tier Lists and Best Personas for Your Level sections were refreshed using the existing 31 curated recommendations. The level guide now shows current-level options and near-term targets, with role/rationale/build guidance visible before encounter confirmation; fusion and acquisition details remain protected. The Tier Lists page groups recommendations by practical role instead of using unsupported universal S/A/B ratings. Persona Index navigation is available from each recommendation. No canonical Persona records, fusion data, save schema or source pool changed. See section 84 of `PERSONA_DATABASE_RESEARCH.md` for scope and evidence limits.


### RC4 reconciliation batch 2
140/140 current behavioral checks and 9/9 synthetic integration groups passed locally; 1064/1189 historical checks passed. Public redistribution clearance and actual-origin browser QA remain pending. See RELEASE_QA.md. Do not publish the private checkpoint or QA evidence.
