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
- Afternoon and Evening time costs are explicit; free errands remain separately grouped as no-slot activities.
- Datebook and deadline information precede generic suggestions. Compact in-page jumps link to Activities, Datebook, Deadlines, Suggestions, Progress and the seven-day outlook.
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
## Quest Journal visible-column implementation — 2026-12-06

- **In progress:** replace expandable, card-heavy quest detail presentation with visible columns on desktop and fully visible stacked rows on mobile.
- Keep the practical information in the row: giver/location, availability and prerequisites, accept-by/deadline status, items and acquisition routes, objective/next action, hand-in, reward and manual progress.
- Added filters for item-needed and upcoming-deadline views, plus deadline/availability/name sorting. Reuse existing quest and item data only.
- Keep all progress manual. Do not infer inventory ownership, acceptance or completion. Preserve source disagreement, platform labels, unknown deadline states, spoiler windows and encounter confirmation.
- **Publication authorization:** user explicitly approved merging/publishing the tested candidate to GitHub Pages on 2026-12-06. Verify exact-head Actions and publish through the repository's actual Pages route. No Netlify. PR #87 stays untouched. Physical iPhone Safari touch/layout remains NOT RUN.

## Permanent dark mode — 2026-12-05

- **Completed:** the v0.8.30 research candidate is dark-only, including first load, legacy saves and imported backups. The Settings page no longer offers a light-mode toggle.
- Legacy `dark: false` values normalize to `true`; all future saves write `dark: true`. Existing progress, storage key and save schema are preserved.
- Browser theme-color and both installed-app manifests remain dark. Root and isolated preview HTML remain identical.
- No visual redesign, gameplay-data changes, or research reopening.
- **Still NOT RUN:** exact-candidate iPhone Safari touch/layout session. Do not publish/deploy v0.8.30 without explicit authorization.

---

## Personal-use iPhone usability follow-up — 2026-12-06

- Product target: a personal, mobile-friendly HTML guide for iPhone Safari, dark mode by default, with the most important plans/deadlines/actions surfaced first and intuitive touch/check-off interactions.
- Broad WCAG-style public-audience testing is not the current acceptance target. The relevant human check is a real iPhone Safari touch/layout session with VoiceOver off, once the exact v0.8.30 candidate can be opened on the phone.
- iPhone touch/layout remains **NOT RUN**. The optional VoiceOver session also remains **NOT RUN**, but is not a required gate. Desktop and Android environments remain **BLOCKED / NOT IN SCOPE**, not blockers. Large-text/zoom and exact 320 CSS px checks are not required for this personal-use target.
- The exact v0.8.30 candidate remains unpublished; v0.8.29 must not be substituted. Do not publish/deploy without explicit authorization.
- Keep this manual record honest, but do not hold up personal-use readiness on unavailable devices or optional assistive-technology sessions. The manual accessibility record remains OPEN as an uncompleted record, not as a release gate.

---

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

- Moved the quest lifecycle panel out of the collapsed secondary datebook disclosure so it is visible in the normal Daily Plan. Dates without a full datebook record still show applicable quest opportunities.
- Added direct filtered journal navigation from upcoming, acceptance-window and manually tracked quest cards.
- Separated guide-reported availability, prerequisites, manual acceptance/tracker status, objective/in-progress work, hand-in, recorded reward, deadline confidence, item acquisition and evidence caveats.
- Regression coverage sweeps all June/July dates (61 dates) and checks each rendered quest card link and its lifecycle fields. Targeted route checks cover Q20, Q25, Q31, Q34 and Q38. Exact-head Actions #2847 passed 1,141/1,141 smoke checks, isolated preview integrity and desktop/mobile browser QA.
- Remaining readiness gaps: complete 69-quest lifecycle/source verification beyond indexed cards; story choices; Social Link answers/Persona requirements; Marie triggers/recoverability; encounter preparation; jobs/invitations/shops/exchanges/TV Shopping; exhaustive permanent rewards and last-safe dates. Manual keyboard-only, actual screen-reader and physical-device/touch QA remain outstanding.
- June 390/390 and July 403/403 remain CLOSED. Overall readiness remains PARTIAL / NOT PASSED.

---

## June/July quest navigation and verification follow-up — 2026-12-05

- Added a per-card link from Daily Plan quest opportunities to the exact existing Quest Journal record. The journal opens filtered to the selected Q number; no duplicate quest data is created.
- Corrected browser regression setup to use a separate clean save context for June/July quest checks, avoiding backwards date selection after the 61-day datebook sweep. The test opens step disclosures when validating hidden practical details and preserves the seven-day spoiler confirmation.
- Targeted quest checks cover Q20 fish acquisition, Q25 date conflict, Q31 separate item/job routes, Q34 quantity conflict and Q38 gardening inputs/outputs. Exact-head Actions verification is still required.
- Remaining readiness gaps are full 69-quest stage navigation/coverage, story choices, Social Link answers/persona requirements, Marie triggers/recoverability, encounter preparation, jobs/invitations/shops/exchanges/TV stock and exhaustive permanent rewards/last-safe dates. Manual keyboard, screen-reader and physical-device QA remain outstanding.
- June 390/390 and July 403/403 remain CLOSED.

---

## June/July quest lifecycle UI — 2026-12-05

- Daily Plan now connects dated request opportunities to the existing Quest Journal and item-acquisition owners within the seven-day window. It shows prerequisites/access context, item routes, practical preparation and caveats while explicitly distinguishing unaccepted opportunities from user-tracked accepted/collected states.
- Added targeted regressions for Q20 fish acquisition, Q25 date conflict, Q31 job gate, Q34 quantity disagreement and Q38 garden input/output stages.
- Remaining: full 69-quest lifecycle completeness and deep links; story choices, Social Link rank answers, Marie trigger/recoverability, encounter preparation, jobs/invitations/shops/exchanges/TV Shopping stock and exhaustive permanent-missable coverage. Manual keyboard, screen-reader and physical-device QA remain outstanding.
- June (390/390) and July (403/403) remain CLOSED; walkthrough readiness remains PARTIAL / NOT PASSED pending validation.

---

## June–July quest lifecycle crosswalk — 2026-12-05

- Reused the existing quest journal, quest audit and item-acquisition audit to map June/July opportunities Q20–Q38 into practical lifecycle sequences. See `JUNE_JULY_QUEST_LIFECYCLE_AUDIT.md`.
- The existing source pool has already been reviewed for this quest pass; no new sources were discovered. Named date, reward, quantity and floor conflicts remain explicit.
- Next implementation need: link datebook quest opportunities to the existing Quest Journal/acquisition details and distinguish available, accepted, in-progress and completed states without inferring save progress or duplicating the item database. This remains a separate implementation step.
- June and July remain CLOSED (390/390; 403/403). Retrospective walkthrough readiness remains PARTIAL / NOT PASSED. Manual keyboard, screen-reader and physical-device QA remain outstanding.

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

## v0.8.30 accessibility + June/July readiness continuation — 2026-12-05

- Starting exact HEAD 8bdd0501440618a3057ef4b4907f429d194a90f4 passed Actions #2781 (run 47574357172).
- Automated mobile-drawer focus/visibility regression is in place. The primary navigation now exposes the active destination with aria-current="page"; regression checks cover Today and Calendar route state.
- Remaining accessibility gate: manual keyboard-only traversal, actual screen-reader sessions and physical-device/touch testing. Automated Playwright/DOM assertions do not count as manual completion.
- June (390/390) and July (403/403) monthly research closures remain CLOSED. Their retrospective player-facing walkthrough readiness is PARTIAL, not passed. Do not reopen their formal monthly matrices or change central aggregates.
- Prioritized June/July work: audit daily priority presentation; fill only evidence-backed gaps in story-choice answers, Social Link rank answers, Marie trigger stages, quest item-to-hand-in paths, encounter preparation, practical logistics and exhaustive missables. Reuse existing owners; do not duplicate catalogues or infer save state.
- See PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md for the full gap inventory and documented month-specific conflicts.
- Production root, PR #87, branch merge and deployment remain protected.

---

## v0.8.30 mobile navigation accessibility — successful code/test QA (2026-12-05)

- **Actions #2778** [run 47574166017](https://github.com/smudge3000/p0gger0n1/actions/runs/47574166017) passed on code/test HEAD `76e04c1eb62dd0e4f66e7cb5a2c9100c58394ccc`: smoke **1,141/1,141**, preview integrity **24 scripts / 30 offline assets**, desktop/mobile browser QA passed and zero uncaught browser errors.
- Regression coverage verifies the drawer cannot receive focus while closed; closed/open AT visibility state; focus entry and return; Escape; route selection; and forward/reverse Tab movement across header, navigation and main.
- Six desktop/mobile screenshots are attached to [artifact 15955029064](https://github.com/smudge3000/p0gger0n1/actions/runs/47574166017/artifacts/15955029064).
- Root and isolated preview HTML are synchronized. No gameplay data, source/research records, save schema, production root, PR #87 or deployment changed.
- **Manual validation remains outstanding:** actual screen-reader use, physical-device/touch interaction and a human keyboard-only review. Do not describe the app as fully keyboard accessible based on automated tests.

### Test-harness corrections

- Actions #2769 and #2771 failed before preview/browser QA because the lightweight smoke DOM lacked `window.matchMedia` and `removeAttribute`; both compatibility assumptions have been removed.
- Actions #2774 reached the full smoke assertions (1,140/1,141) and failed only because the existing navigation-label assertion still expected the previous route-close sequence. The assertion has been updated to cover the new focus-restoring sequence.
- These failures are not treated as passes. Recheck the exact final branch head and require a fresh complete smoke + desktop/mobile browser run before considering the implementation verified.

## v0.8.30 mobile keyboard-navigation follow-up — implementation checkpoint (2026-12-05)

- Closed-drawer state is now synchronized across `inert`, `aria-hidden` and CSS visibility on mobile; desktop removes the mobile-only hidden/inert state and retains the existing primary navigation landmark.
- Opening the mobile drawer moves focus to its first destination. Escape, toggle close, backdrop close and route selection close it and restore focus to the menu toggle.
- The browser regression suite now covers closed drawer exclusion from sequential focus, hidden/exposed assistive-technology state, focus entry/restoration, Escape, destination selection and forward/reverse focus movement across header → navigation → main.
- Root `index.html` and `preview/v0.8.30/index.html` are synchronized. Existing information hierarchy and all gameplay/research/save boundaries are preserved.
- **Do not call keyboard accessibility fully verified:** browser automation checks DOM/focus behaviour only. Actual screen-reader, manual keyboard-only and physical-device/touch testing remain outstanding.
- Final exact-head Actions verification is pending after the documentation commits. No production-root change, PR #87 modification, merge or deployment.

## v0.8.30 player-informed accessibility follow-up — current checkpoint

**Verified branch HEAD:** `d5f7fa1fe857d13eac0ff9fde7d80d5c5f20a3df`  
**Actions #2759:** [run 47573155298](https://github.com/smudge3000/p0gger0n1/actions/runs/47573155298) passed on the exact HEAD: smoke **1,141/1,141**, preview integrity **24 scripts / 30 offline assets**, desktop/mobile browser QA passed.

- Browser QA exercised Calendar, Combat, Today, Daily Plan, Quest Journal, Inventory and Rescue Tracker at desktop and mobile viewports. It verified skip-link focus, checkbox focus retention after updates, polite completion/reopening announcements, accessible progressbar semantics, item-specific checkbox names, 44px activity hit areas, mobile navigation open/close/destination selection, save persistence, 30 cached assets, offline reload and zero uncaught browser errors. Six screenshots were uploaded to the run artifact.
- Focus/accessibility review is partial, not a completed keyboard audit: skip navigation and activity-checkbox focus retention are automated, but full keyboard-only traversal and logical focus order have not been tested.
- **Next material issue to address:** the closed mobile drawer is visually translated off-canvas but its controls do not appear to be removed from sequential keyboard focus. Verify with a keyboard-focused browser regression, then make the closed drawer inert/hidden to assistive technology and restore focus appropriately when opening/closing, without changing desktop navigation semantics.
- The completion status region and progress labels exist in the DOM, but actual screen-reader announcement and interaction remain untested. Physical-device/touch testing remains outstanding. Contrast ratios are calculations, not physical-display measurements.
- Information hierarchy remains practical: Today leads with one save-informed next action, followed by urgent reminders and secondary suggestions; Plan surfaces dated near-term deadlines, current-day activities and per-slot progress. No further aesthetic redesign is indicated.
- Research/source/gameplay data, save schema and storage key are unchanged. Candidate root and isolated preview index remain synchronized.
- Published main preview remains v0.8.30; production root remains v0.8.25. PR #87 remains open/draft/unmerged and untouched. No production-root change, merge or deployment.

### Preserved release and pull-request history

### Preserved release and pull-request history

The earlier June–July readiness records remain historical context: `v0.8.25 live`; `Branch candidate (not deployed):** v0.8.30`; PR #85 is merged; PR #86 and PR #87 remain separately documented. The `research/june-july-playthrough-readiness` branch retains its June candidate state and July closure state. The current exact branch head and latest smoke result are tracked on the pull request. These historical notes do not authorize changes to PR #87 or a merge of the active research branch.


## v0.8.30 Daily Plan and Rescue Tracker polish — historical starting checkpoint

## Visual QA follow-up — 2026-12-05

- Desktop and mobile screenshots were captured and reviewed from the deployed v0.8.29 preview.
- The compact May grid correctly shows May 23–31 only. The page is still tall because the 22-row source-indexed datebook list and full daily timeline remain stacked beneath it. Consider making those secondary sections collapsible or tabbed in a later UI pass; do not remove evidence or date coverage.
- Mobile Combat dock is visible and usable at a 390px viewport; desktop Combat controls remain visible without the dock.
- Browser QA passed save persistence and offline reload; 30 assets cached and zero uncaught browser errors.

## Current site usability checkpoint — 2026-12-05

Branch: `research/full-game-database-foundation`  
Implementation commit: `5cf68373727f03f0540f26ec9d92177495c77012`  
App/cache: **v0.8.29** / `inaba-web-v0829-month-grid-combat-dock-1`  
Verification: GitHub Actions [#2652](https://github.com/smudge3000/p0gger0n1/actions/runs/47557329873) passed **1116/1116** on the implementation commit; documentation checkpoint [#2653](https://github.com/smudge3000/p0gger0n1/actions/runs/47557401002) also passed **1116/1116** on exact docs commit `5d3a64e834a31426c964480710f1a5f116e5a06c`.

- Replaced the long monthly date list with a compact, clickable seven-column grid. May stays partial (May 23–31); date selection, current-date indication and seven-day spoiler gating remain.
- Added a mobile-only, thumb-reachable Combat dock for dungeon and weakness filters. It uses existing filters/data and hides while the navigation drawer is open.
- No save schema, localStorage key, game data, source classifications or player progress changed. The app and offline cache versions are synchronized.
- November and December remain **CLOSED**. This UI pass does not reopen their research or restart quest/item work.
- The production root remains **v0.8.25**. v0.8.29 is available as a side-by-side preview at https://smudge3000.github.io/p0gger0n1/preview/v0.8.29/. Latest published main commit: `d13870332f83ce3dffcf8af1eaaf1507109de1af`; GitHub Pages deployment #146 [run 47562167458](https://github.com/smudge3000/p0gger0n1/actions/runs/47562167458) succeeded. Actions #2677 [run 47562168284](https://github.com/smudge3000/p0gger0n1/actions/runs/47562168284) passed desktop/mobile browser QA against the actual Pages URL, including navigation, Calendar, Combat, Daily Plan, Quest Journal, Inventory, Rescue Tracker, save persistence, 30 cached assets and offline reload; zero uncaught browser errors. [Screenshot artifact](https://github.com/smudge3000/p0gger0n1/actions/runs/47562168284/artifacts/15950950575). The research branch remains separate; PR #87 is untouched.

> The older December Phase 2 status snapshots below are historical. Their earlier OPEN/NOT PASSED labels are superseded by the December closure checkpoint and the current CLOSED status above.

## Rescue Tracker usability pass — 2026-12-05

Implemented on the existing application and save system:

- Added a dedicated Rescue Tracker page and Today/Daily Plan summary.
- Reused the six existing rescue deadline dates from the calendar milestone data; no additional deadlines were invented.
- Kept the December 22 conservative clear recommendation distinct from the December 24 absolute deadline.
- Added save-persistent preparation, dungeon-progress, final-objective and rescue-confirmation checkboxes in an additive `rescueProgress` field.
- Added upcoming/active and completed sections. There is deliberately no missed/failed status because the user expects to complete every rescue.
- Preserved the seven-day future-detail boundary and legacy `state.rescued` compatibility.
- Added smoke coverage for dates, deadline distinction, progress persistence, spoiler boundary and dashboard link.

No new research source, quest/item catalogue or deployment was created.



## Daily Plan and Quest Journal usability pass — 2026-12-05

Completed in the 2026-12-05 UI usability pass:

- The Quest Journal now opens on **All**, making every existing quest discoverable, including future and locked requests. Open/Accepted/Collected/Completed/Locked filters remain available.
- Ordinary character and Persona names remain visible. Only identities explicitly tagged as major plot reveals are eligible for concealment; the seven-day future-detail boundary remains separate.
- Individual activity and Social Link checkboxes save in an additive field without changing existing progress.
- Story-only days and dates with no free-time periods receive explicit explanations. Unindexed dates are not presented as proof that no activity exists.
- Mobile layout now handles Daily Plan checklists, Quest Journal tabs and long inventory acquisition routes.
- The current 69 quest records and 76 item/acquisition edges were reused. No audit restart, duplicate catalogue, source-disagreement change or deployment was performed.

**Verification:** GitHub Actions passed the smoke suite **1099/1099**; no deployment was performed.

## Quest site implementation — completed (2026-12-05)

The user has explicitly authorized the transition from research to implementation. The first integrated slice is committed on `research/full-game-database-foundation`:

- `data/daily-life.js` now attaches structured item/acquisition edges to all 69 existing quest IDs. The current relationship map contains 76 item, equipment, hand-in and exchange edges, plus explicit no-retained-item classifications for interaction/quiz requests. This remains quest-owned relationship data, not a duplicate item catalogue.
- `index.html` extends the existing Quest Journal, Daily Plan and Inventory. It displays earliest listed dates as guide-reported opportunities, separates quest-ID prerequisites from other access gates, keeps deadline unknowns distinct from confirmed/recommended/disputed states, and surfaces item quantities, acquisition routes, hand-in dependencies, sources, platform caveats and uncertainty.
- `tests/smoke.cjs` adds regression checks for quest-linked data ownership, separate material quantities, exchange order, evidence presentation and inventory rendering.
- Preserve the seven-day future-detail boundary and all unresolved source/platform conflicts. Do not imply direct North American Switch verification.
- Follow-up usability pass completed: the Quest Journal now defaults to All, the Daily Plan has save-persistent activity checkboxes and story-only-day messaging, normal character and Persona names remain visible, and mobile wrapping was improved. The final smoke suite passed 1099/1099 on the recorded HEAD. No deployment was performed.

The research audits remain the evidence authority. Reuse completed research and do not restart the 69-quest review or create a second quest/item catalogue. GitHub Pages remains the only hosting target.


## Required quest availability and dependency research — completed (2026-12-05)

**Completion record:** the 69 existing quest records were audited for earliest supported acceptance date, giver/location, quest prerequisites, other access conditions, item/quantity/acquisition requirements, deadline or acceptance window, and source uncertainty. The existing site now exposes the completed research without creating another catalogue.

- Reuse the completed 69-quest source review and existing `data/daily-life.js` records; do not restart the audit or duplicate the item catalogue.
- Current field inventory: 69/69 have a date, giver/location and prerequisite-array slot; 39 have at least one explicit quest-ID prerequisite; only six have structured deadline dates; 43 have supplemental practical guidance. These are field-presence counts, not evidence-completion counts.
- Reconcile first-listed dates against actual earliest-availability claims. Keep later route mentions, stock dates, acceptance cutoffs and completion deadlines separate.
- Audit non-quest gates (story/dungeon/location progression, time, weather, stats/jobs) and explicitly classify unknown or disputed conditions.
- The Quest Journal, Daily Plan and Inventory were subsequently updated to expose the documented relationships, availability and evidence notes.
- The work used only sources already registered in `SOURCES.md`. The research is complete; implementation reuses the existing records and preserves source/platform disagreements and save data.

## User-authorized item and acquisition research — completed (2026-12-05)

**Completed bounded task:** mapped existing quest-required items and equipment-material chains before integrating the relationships into the existing Quest Journal and Inventory. The initial repository audit is [ITEM_ACQUISITION_RESEARCH_AUDIT.md](ITEM_ACQUISITION_RESEARCH_AUDIT.md).

- Reuse the 69 quest core records, 43 supplemental guidance entries, enemy/floor references and existing shop research.
- First crosswalk batch documented: Q23–29, Q31, Q34, Q37–40, Q44, Q46–52, Q54, Q58–64 and Q66–67. See the item audit for per-item roles, quantities, routes, hand-ins, dependencies, source conflicts and repeatability gaps.
- Do not interpret the 26 quests without supplemental objects as empty; many already have route details in their core records.
- Preserve the Q47-before-Q51 acquisition lock, Q34 five-versus-ten Thick Hide conflict, Q15/Q60/Q67 Guardian consumption/reuse, Q60 weather/time conflict, Q38 seedling-count uncertainty, Q66 Jotun of Blood floor conflict, Q64 answer/reward mismatch and Q67 requested-item/reward mismatch.
- The registered Daidara equipment table re-opened on Dec 5 and now supplies quest-linked Golden material thresholds and prices; the Shiroku Pub table lists 34 exchange outputs and inputs. See section 10 of the item audit. Integrate only quest-linked dependencies first; preserve unknown Pub dates and platform caveats.
- The Hard Boots quantity is now five for Golden in the Daidara table (Persona 4 is ten); keep the conflicting hXcHector claim visible rather than erasing its provenance.
- Use only the existing registered source pool for this item/equipment pass; the separate expanded quest-audit source permission is not a general source-policy expansion.
- The acquisition research is complete and has been integrated into the existing screens. Do not create a second item catalogue; retain all quantity uncertainty, source disagreements and platform caveats.

This is a cross-system research task, not a reopening of any formally closed month.

---

## Practical guide research readiness audit — 2026-12-05

See [PRACTICAL_GUIDE_RESEARCH_READINESS.md](PRACTICAL_GUIDE_RESEARCH_READINESS.md) for the consolidated status across December, all 69 quests, the 226-form Persona database and remaining research blockers.

**Current disposition:** December remains closed with documented limitations; the 69-quest roster and practical baseline have been reviewed, but named claim conflicts remain; Persona profile research is 226/226 with 0/226 full acceptance. No other monthly workstream is currently open in the governing records. Continue research-only, reuse completed evidence and do not begin broad UI QA or implementation.

---

## December evidence follow-up — 2026-12-05

The user explicitly requested a narrow continuation of December after its December 4 closure. Reuse of the already-registered Neoseeker FAQ/Walkthrough v1.20 surfaced indexed-only day/night candidate lists for December 8–22 and date mentions for Q56 (Dec8) and Q60–64 (Dec12). The direct page remains inaccessible; the guide's platform/build is unspecified. Candidate-list differences and quest-date conflicts are recorded in SOURCES.md and QUEST_RESEARCH_AUDIT.md.

**Disposition:** this is a targeted evidence supplement, not a retroactive change to December's formal closure. The December research and player-facing content-readiness gates remain **PASS WITH DOCUMENTED LIMITATIONS** under the December 4 closeout. Manual mobile/tablet, keyboard and screen-reader QA remains outstanding. No canonical data, classifications, aggregates, UI, tests or save structures changed. Continue only claim-specific follow-up against existing registered sources; do not start the player-informed UI/content phase without explicit authorization.

---

## Quest audit source expansion — 2026-12-05

**Source-lineage note:** English-language community pages that may derive from Japanese guidebooks are eligible only as labelled derivative evidence. Pages from the same source family are not independent corroboration; raw Japanese-language sources and videos remain excluded.


The user explicitly authorized an expanded English-language written-source pool for the 69-quest audit. Initial targeted evidence from Megami Tensei Wiki quest/enemy pages, two Vita-labelled GameFAQs guides, Gameplay.tips and a Steam Community guide has been added to SOURCES.md and QUEST_RESEARCH_AUDIT.md. Claims newly strengthened or reopened: Q21 reward wording, Q22 feeding-count semantics, Q35 reward/deadline, Q37/Q47 trigger and item route, Q40 reward/item route, Q41 reward/date, Q47/Q51 giver/drop lock, Q52 prerequisite/date/reward, Q54 social-stat/item/multi-day route, Q55 prerequisite, Q57 reward wording, Q60 fishing route and Q61–Q69 January prerequisites/item routes. No canonical quest data, UI, tests or save structures changed. Continue only claim-specific research where new sources add distinct evidence; preserve platform labels and unresolved conflicts. The expansion is quest-only; videos and raw Japanese-language sources remain excluded. English-language guidebook-derived pages are eligible only as labelled derivative evidence, not independent corroboration.

## Persona Database evidence follow-up — 2026-12-04

The registered MTWildwood Tam Lin page now loads and its P4G section lists Enduring Soul at level 59, corroborating the ArcanaFuse profile page for that specific progression entry. See section 80.6 of PERSONA_DATABASE_RESEARCH.md. This does not resolve the remaining shared evidence blockers or change the 0/226 full-acceptance status. No new source discovery or implementation work.

## Current Persona Database research track — 2026-12-04

The authorized target is **226 individual Persona forms**: 205 standalone Golden demon records plus 21 party-member evolution forms. All 205 standalone profiles have structured profile-level reconciliation in sections 57–76; all 21 party forms have source-based profile notes in sections 69 and 78. This is profile-level research, not final full-profile acceptance.

The pinned Golden roster reaches base level 93; no additional standalone records exist at levels 94–100. All party forms are also below level 100. Do not expand the level scope beyond 100.

**Final shared-gap audit: section 79 is complete as a disposition pass.** It confirms that statsm has no decoder in the pinned importer; Kamui Ice remains null-versus-drain; the Golden inheritance matrix has no Ailment row and no P4G per-skill exception list; exact floor evidence remains incomplete for higher-level Shuffle Time pools; White Rider/Belial/Hachiman fallback counts remain disputed; Evade Physical, Evade Fire and Power Charge effects remain disputed; and direct North American Switch verification is unavailable.

Do not restart profile research, repeat the shared audit without new evidence, regenerate the 8,178 completed normal-fusion pairs, or touch canonical data, application/UI, tests, save structures, PRs or deployments. Reopen only a named issue if an already-approved source becomes newly accessible, a concrete contradiction is identified, or direct North American Switch evidence is supplied/authorized.

---

# December 2011 closure — 2026-12-04

## Historical Persona 49–70 evidence checkpoint — 2026-12-04 (superseded 2026-12-05)

## Historical Persona 49–70 structured cross-check — 2026-12-04

The already-registered Megaten Fusion Tool data repository has now been extracted in one pass for all **57 standalone Personas** in this batch. It contains all 145 distinct natural skill names, with 17 Golden override rows applicable to the batch. The registered full Skill Cards catalogue shows 124 card rows and 21 no-row natural skills; the per-Persona no-card list and the 12 index-only skill definitions are recorded in section 52 of PERSONA_DATABASE_RESEARCH.md. The three fixed special recipes match the existing records.

Historical 49–70 checkpoint: this was additional structured evidence, not direct Switch verification. The normalized 124-card price/rank/donor transcription was complete, while exact floors, inheritance exceptions and formula disagreements remained open. The 0 complete / 19 partial / 39 row-audit / 41 form-audit counts and historical 113/226 coverage belong to that earlier checkpoint; use the current 226-form status at the top of this roadmap. Levels 71–93 and all party forms have since received profile-level reconciliation. Continue with the final all-226 gap audit.

---


Historical 49–70 batch denominator: **58 roster rows / 60 individual forms** (57 standalone +3 Fortune party forms). At that checkpoint, 110/205 standalone +3/21 party forms =113/226 had profile research. All 226 forms now have profile-level reconciliation; the remaining task is the final gap audit for `statsm`, Kamui's Ice affinity, individual-skill inheritance, encounter/floor evidence and platform limitations. Reuse existing evidence; do not restart research or change app/UI under this research-only scope.

---

## Research efficiency and evidence reuse

Use [RESEARCH_LEDGER.md](RESEARCH_LEDGER.md) as the starting index before every research task. Reuse completed evidence and source comparisons. Search only for recorded gaps; reopen completed work only for an explicit user request or a concrete, documented reason. Keep detailed evidence in its existing research files and update the ledger when progress materially changes.

## Active Persona Database Research — current state (2026-12-05)

The research target is all **205 standalone Persona 4 Golden records** through base level 100. The pinned Golden dataset reaches base level 93; no additional standalone records exist at levels 94–100 in that snapshot.

**Profile-level structured reconciliation: 205/205.** Sections 57–76 of `PERSONA_DATABASE_RESEARCH.md` contain the reconciled standalone profiles. This is not final full-profile acceptance: individual-skill inheritance exceptions, exact encounter/floor evidence, direct North American Switch verification and source disagreements remain open.

The six remaining party-member evolution chains have now received form-by-form source reconciliation in section 78. The next research task is the final all-226 gap audit: investigate `statsm` through approved evidence, seek corroboration for the Kamui Ice disagreement, and disposition inheritance, encounter/floor and platform gaps.

Reuse the pinned Aqiu384 baseline, existing source crosswalks and completed fusion recipes. Do not restart levels 1–84, regenerate the 8,178 completed normal-fusion pairs, change canonical data or app/UI, or alter tests, save structures, PRs or deployments. Do not exceed level 100.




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


> **Status precedence (2026-12-04):** December 2011 is CLOSED under the closure summary immediately above, with documented evidence limitations. Older December Phase 2 checkpoints retained below are historical snapshots and are superseded by that closure record. Do not treat their stale OPEN / NOT PASSED wording or old gap counts as current. Manual accessibility/browser QA remains a separate outstanding follow-up; it does not reopen December. The active workstream is the all-205 Persona database research described below.

---

# Historical December 2011 status — 2026-12-04

**Formal research gate: PASS. Player-facing walkthrough readiness: NOT PASSED. December remains OPEN.**

The current branch head at the start of this follow-up was `d94990a955d402716b99eeae05dba6833fa2aeed`. Actions #2309 (run `47408608683`) completed successfully on that exact commit. The 351 applicable December cells remain classified with zero `not_researched`; central coverage remains 3,978 cells across 306 reachable dates. The previous 92-gap snapshot is superseded and must not be reused.

The latest readiness follow-up adds detail from the already-registered Quest Compendium December and Marie pages. The December page supplies a broad preparation checklist and material-collection reminder, but not complete item drop/floor acquisition routes or a full quest lifecycle. The date-specific NPC/activity roster remains partial: Golden Calendar availability is not exhaustive, Neoseeker is PC-labelled/indexed-only, and TenSquare3 is XBSX-labelled/indexed-only and selected-route. Ordinary shop coverage is partial: registered tables provide Shiroku Store/Pub standing stock, Yomenaido additions, Souzai Daigaku daily stock, vending restocks and Aiya's schedule. Daidara's itemized page remains offline; no complete December inventory snapshot exists. Missing dated stock entries do not imply empty shops. IGN remains primary when accessible, but relevant December pages remain inaccessible. Preserve the Golden Calendar guidebook caveat, source/platform labels and unresolved December 23/24 transition disagreement.

Manual mobile/tablet/desktop viewport, touch, keyboard traversal and screen-reader QA remain outstanding. Automated layout/focus assertions are not a substitute. Do not begin UI/content implementation until readiness passes and the user explicitly authorizes the transition. No code, canonical gameplay data, classifications, aggregates, tests, save structures, PRs or deployments changed in this follow-up.

**Current December Phase 2 checkpoint — 2026-12-04:** Verified branch head at the start of this evidence-documentation follow-up: `ff715d4520571b0d80d324898a529a57917c9cf9`; subsequent commits in this follow-up are documentation-only and are reflected in the live branch head. Actions #2279 (`47403104926`) completed on its prior exact head `f76bbd87c2b05c14c628054721147f8358878f38` with **1,078/1,079 passed**; the sole failure is a legacy June–July PR #87 candidate/release documentation assertion. Automatic Actions #2282 (`47403603456`) was observed running against earlier documentation head `7d850713ec9efd0e7ea896f2fc634a4995e34d51`; no exact-head run for `ff715d4` was returned at the latest check. No manual tests or reruns. November is **CLOSED**; December remains **OPEN**; player-facing readiness remains **NOT PASSED**. A materially different search-index retrieval of the already-registered Neoseeker December page exposed positive daytime/nighttime meeting-candidate metadata for Dec8–22. The page remains directly inaccessible, and this is a PC walkthrough/indexed-only evidence, not direct Switch capture or an exhaustive roster. The new observation is documented in SOURCES.md and the readiness audit; it does not justify formal reclassification. The formal matrix remains 351 applicable cells: 92 not researched, 38 indexed/unverified, 128 verified no-entry, 56 conditional, 1 source conflict, 2 save-dependent and 34 source-cross-checked; 52 fixed skips remain separate. Central coverage remains 3,978 cells / 306 dates. The existing registered English-language source pool remains at its practical retrieval limit. Phase 2 remains evidence reconciliation and documentation only; no application code, canonical gameplay data, formal classifications, central aggregates, UI, tests or save structures. PR #87 remains untouched; no merge, deployment or publication. The player-informed UI/content phase is not authorized until both December gates pass and the user explicitly authorizes the transition.

## December 2011 Phase 2 — research and evidence reconciliation active

The phrase `December 2011 Phase 2 — implementation and verification active` is retained below only as a legacy smoke-test documentation contract; it is not authorization to implement or run tests during the current research phase.

1. **Evidence reconciliation:** 13 missables cells for Dec9–21 are now conditional based on the registered Quest Compendium Marie page. No other missing cells were inferred from source omissions.
2. **Formal matrix:** all 351 route-inclusive cells remain classified; 52 fixed skips remain separately not applicable. Current totals: 92 not_researched, 38 indexed_unverified, 128 verified_no_entry, 56 conditional_entry, 1 source_conflict, 2 save_dependent and 34 source_cross_checked.
3. **Central coverage:** 3,978 cells across 306 reachable dates: 563 not_researched, 836 indexed_unverified, 1,750 verified_no_entry, 348 conditional_entry, 89 source_conflict, 20 save_dependent and 372 source_cross_checked.
4. **Player-facing readiness:** NOT PASSED. Every reachable December date has a clearly labelled partial fallback, not a full datebook. Exact exam/classroom answers, distinct Dec22/23/24 reminders, source confidence and conditional candidates are surfaced.
5. **Date-specific improvements:** Marie's guide-reported daytime location and Rank 10-before-clear prerequisite are visible in the relevant window. The December dungeon guide's level/HP/SP recommendation and conditional material checklist are surfaced with source caveats. Job examples and Fusion Forecast dates remain conditional/indexed-unverified.
6. **Accessibility implementation:** Daily Plan disclosure summaries and daybook buttons have 44px minimum targets; visible focus includes summaries and textareas; long reminder rows and pills wrap. Responsive CSS contracts are regression-tested at the existing 760px and 500px breakpoints.
7. **QA limitation:** automated smoke assertions cover every reachable December datebook fallback, all six indexed answer dates, the new content and accessibility CSS. Manual browser testing at real mobile/tablet/desktop viewports and screen-reader testing have not been performed; this remains an open readiness item.
8. **Still open:** 92 not-researched cells remain (11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast, 11 jobShifts). Daily NPC rosters, complete story choices, December quest lifecycle, shop stock and several date-specific logistics remain incomplete. Do not close December until both gates genuinely pass.

November remains CLOSED. December remains OPEN. PR #87 remains untouched; no merge or deployment is authorized.

## User-directed sequence after December — queued, not active

After December's formal research gate and separate player-facing readiness gate genuinely pass, the user wants a distinct player-informed UI/content improvement pass based on their current playthrough observations. Keep that work separate from December's research closure and do not begin it early. After that UI/content pass, resume the remaining full-game research at a later time as a separate phase. No merge, deployment, publication or PR #87 change is authorized by this sequence.




## Historical December Phase 1 evidence checkpoint (retained for provenance)

- Quest Compendium December page now reports 23/30 facts checked (7 still being checked), replacing the older 7/17 snapshot. It distinguishes Dec22 recommended Christmas-event cutoff from Dec24 hard dungeon deadline; its page says Dec23/24 clears skip to Dec25. It does not independently establish a separate Dec23 optional-route hard deadline.
- Quest Compendium Marie page reports 38/40 supported; it states Marie availability Dec8–23 and Rank 10 before dungeon clear, while describing Dec22 or Dec23 as a practical deadline range in other guides. Keep this route/clear-dependent, not a universal Dec23 deadline.
- Existing IGN December 8, 22, 23 and 24 pages, TenSquare3 December walkthrough body, and TenSquare3 forecast/social-activities page bodies were inaccessible in this retrieval pass. No claims were inferred from access failures. TenSquare3 headers confirm XBSX guide labelling only.
- The 11 positive December Fusion Forecast dates and seasonal invitation candidates remain previously registered evidence, not newly reverified in this pass. Preserve the Dec23 invitation candidate, Dec24 event, eligibility, trigger, receipt, acceptance and completion as separate metadata states.
- Continue only with already-registered English-language guide websites. No new guide discovery, video evidence or creator playthroughs. Phase 1 remains documentation/research only; no canonical data, classifications, central aggregates, UI, tests or save structures.
## Historical November Phase 1 research direction — superseded by Phase 2

The source-reconciliation notes below are retained as provenance. Their historical statements that the 390-row matrix or central coverage reconciliation were pending are superseded by the active Phase 2 status above. Do not follow old research-only instructions as current work direction.


**TL;DR:** Finish November using only the English-language guide websites already in `SOURCES.md`. Do not expand the bibliography. IGN is accepted as a practical reference. No video/creator-playthrough evidence. November stays OPEN; December stays BLOCKED.

## Active source and scope rules

- No source discovery or bibliography expansion. Reuse the existing English-language website references and completed research in `SOURCES.md`.
- IGN Persona 4 Golden day pages are accepted practical references used by the user. Do not reopen whether IGN belongs in the source pool. Record only what is actually accessible and verified from each relevant page.
- Use existing Switch-specific references where applicable. Keep Switch, Vita, Xbox/XBSX, PC, platform-unspecified and shared Golden evidence separately labelled. Do not promote a guide to direct Switch capture without proof.
- No videos, YouTube guides, creator playthroughs, episode metadata or video-derived claims. Stop JohneAwesome research.
- The former US-only source-origin restriction is withdrawn. Use the existing English-language website pool without continuing that filter. Japanese-language and video sources are not part of the active evidence pass.

## November work state

- Reuse the completed 30-date, 13-category source-scope review and every dated source follow-up. Do not restart settled checks.
- The existing source-scope review is not the formal 390-row date/category classification. Formal date-level classification, central coverage reconciliation and the separate player-facing readiness gate remain incomplete.
- Continue reconciling the existing datebook candidates and activity details across the 30 November dates using the registered websites. Preserve source-specific dates, platform labels, selected-route assumptions, conditions and unresolved conflicts.
- Current notable unresolved comparisons include Quest 53's October 31 versus November 1 earliest-date claim; Quest 54's November 1 first listing versus later selected-route mentions and its Okina access condition; Quest 55's Quest 42 versus Quest 47 prerequisite; Quest 56's Quest 1 versus Quest 2 prerequisite; Quest 57's Fire Signal versus Assault Signal reward label; Quest 58's Quest 33 versus Quest 19 prerequisite; and the November 27 Tanaka programme note, which does not establish an itemized offer. See the latest SOURCES.md follow-up for the direct English-source comparison and platform/access limitations. Do not settle disagreements by source count alone.
- Current English evidence more strongly supports Quest 2 for Quest 56 and Fire Signal for Quest 57, but retain the contrary RPG Site/SteamSolo/Neoseeker claims as appropriate and do not claim item-name equivalence. Quest 55 remains unresolved because the existing English guides split between Quest 42 and Quest 47. Quest 58's English Golden guides support Quest 33 while Vita-labelled guides say Quest 19. Do not use Japanese-language evidence to settle any active English-source conflict. The November 27 XBSX route entry is not an itemized offer and must not be invented.
- The date-specific daily candidate rosters remain indexed/selected-route evidence rather than exhaustive guaranteed availability. Shop inventory snapshots, job acceptance/completion, invitation receipt/acceptance and some optional activity states remain limited or save-dependent.
- Optional hangouts, invitations, outings and similar events remain metadata-only. Preserve the seven-day future spoiler boundary.

## Latest November English-source reconciliation — 2026-12-03

This session re-opened only the already-registered RPG Site quest guide and Steam Community Volmer quest guide. No source was added. RPG Site is Golden-specific but platform-unspecified; the Steam-hosted community guide is also platform-unspecified and must not be called PC capture merely because it is hosted on Steam.

| Quest | RPG Site | Steam Community guide | Current evidence position |
|---|---|---|---|
| 53 | Oct 31; Quest 52 prerequisite | Nov 1; Quests 43 and 52 prerequisites | Oct 31 is strengthened by existing GameRiv; retain Nov 1 as a genuine discrepancy. Nov 7 Neoseeker is a later indexed route mention, not first availability. No confirmed expiry. |
| 54 | Nov 1; Okina request; scooter access | Nov 1; Okina request | Nov 1 is the strongest earliest listed date. Separate eligibility, Okina unlock/access, acceptance and repeated dog-feeding progress. |
| 55 | Quest 47 | Quest 42 | Unresolved; GameRiv supports Quest 47, hXcHector and Vita-labelled references support Quest 42. Do not decide by source count. |
| 56 | Quest 1 | Quest 2 | Quest 2 is substantially better supported by existing GameRiv, hXcHector and Vita-labelled references; retain RPG Site's Quest 1 outlier. |
| 57 | Fire Signal x3 | Assault Signal x3 | Existing GameRiv, hXcHector and XBSX-labelled TenSquare3 support Fire Signal; Neoseeker and SteamSolo use Assault Signal. Keep both labels visible. |
| 58 | Quest 33 | Quest 33 | English Golden guides support Quest 33; Vita-labelled Activities/Zoel sources say Quest 19. Retain the platform/source conflict. |

Additional date-level clarifications:

- Existing English quest references support completing Quests 30, 35, 36, 43 and 52 before November 17. November 16 is the conservative last-safe date. Quest 53 is not established as part of this cutoff.
- Quest 54's Nov 1 availability listing does not mean every save can accept it that day: scooter/Okina access, request appearance, acceptance, successive dog interactions and final return are separate states.
- The Nov 27 TenSquare3 entry is XBSX-labelled and selected-route evidence for viewing Tanaka's programme, but it gives no item pair. The conflicting no-programme note is from the Japanese-guidebook-derived Golden Calendar and is excluded from the active English-language pass. Do not claim an itemized offer or universal purchase availability.
- Neoseeker's November daily roster is PC-labelled and indexed/retrieval-limited; TenSquare3 is XBSX-labelled and selected-route; Zoel is Vita-labelled. The November weather triplets in the datebook derive from the Japanese-guidebook-derived Golden Calendar and are not active English-source verification. None of these references is direct North American Switch capture.

Historical November checkpoint, superseded by the current December Phase 2 status at the top of ROADMAP.md. November is CLOSED; December Phase 2 is active.

## November 30-date reconciliation result — 2026-12-03

The current English-source pass has now reviewed the existing day/night candidate entries and dated activity notes for all 30 November dates. The date-by-date table is in SOURCES.md. It preserves the Neoseeker PC/indexed candidate rosters as candidates, not guarantees; TenSquare3 as XBSX selected-route evidence; Zoel as Vita; and RPG Site/SteamSolo as platform-unspecified. There is no direct North American Switch capture.

Key results: Nov1 classroom answer is Geometric shapes; Nov1 boxed-lunch wording differences describe the same simultaneous method; Q54's earliest listed date is Nov1 subject to Okina access and separate acceptance/progress; Q55 remains Q42 vs Q47; Q56 favours Q2; Q57 favours Fire Signal but retains Assault Signal; Q58 favours Q33; Q30/Q35/Q36/Q43/Q52 have a conservative Nov16 last-safe completion target; Nov27 Tanaka viewing is recorded only as one selected route with no itemized offer. The active English-source pass does not use the Japanese-guidebook-derived weather triplets or the Japanese calendar's Nov27 no-programme claim. See SOURCES.md for the full date table and per-category limitations.

This completes the current source-reconciliation pass over the existing English evidence pool. It does **not** close November: explicit 390-row date/category classifications, central coverage reconciliation and the separate player-facing readiness gate are still pending. No canonical data or formal coverage was changed.

**Latest automation:** Actions [#2118](https://github.com/smudge3000/p0gger0n1/actions/runs/47220051622) on exact head 44af3d89074f026a4d180e8a95ef73613f201702 failed **1,038/1,039**. The only failing assertion still expects README/ROADMAP to say November is unstarted. No test was rerun or repaired during research-only work. Carry the stale assertion into the later explicitly authorized implementation/verification phase.

## Protected phase boundary

Research and documentation only. Do not modify application code, canonical gameplay data, formal coverage classifications, central coverage aggregates, UI, tests or save structures. Do not run smoke tests. Do not merge, deploy or alter unrelated pull requests. Keep November OPEN and December BLOCKED until the existing closure requirements are genuinely satisfied.

---

# Inaba Log — development roadmap

## Current phase and working agreement — 2026-12-03

**Phase 1 is active: November evidence research and documentation only.** Continue from the existing month audit and source notes. Do not repeat completed checks. Reconcile remaining datebook/candidate evidence, source conflicts, platform caveats and gaps; update documentation as evidence changes. Do not edit application code, canonical gameplay data, formal coverage classifications, central coverage aggregates, UI, tests or save structures. Do not run smoke tests.

**Phase 2 is not authorized yet.** Only after the research is reconciled and the user explicitly says to proceed may implementation begin, followed by formal coverage reconciliation, player-facing readiness work, regression-test updates and smoke verification. Keep research/documentation and implementation/test commits separate where practical. Research can span multiple chats; the handoff must preserve the current gap list rather than forcing closure in one session.

November 2011 is CLOSED; December 2011 is the active Phase 2 month and remains OPEN. April/May remain skipped, and June–October remain protected as closed. Optional hangouts/outings remain metadata-only; preserve the seven-day future-detail boundary. PR #87 remains untouched.

**Earlier exact-head automation result (before the current reconciliation commits):** Actions [#2118](https://github.com/smudge3000/p0gger0n1/actions/runs/47220051622) on `44af3d89074f026a4d180e8a95ef73613f201702` failed **1,038/1,039** on the stale assertion `README and ROADMAP identify October as formally closed and November as next eligible but unstarted`. Later documentation-only pushes triggered separate automatic runs; consult the current branch head for their status. Do not rerun or repair it during Phase 1; carry the assertion correction into the later explicitly authorized implementation/verification phase.

## Current user-directed queue and publication boundary — 2026-12-03

- April and May 2011 are strictly skipped unless the user explicitly reauthorizes either month. Do not restart, extend or reopen their research.
- June and July 2011 remain closed. Retrospective walkthrough-readiness work is presentation-only and must not alter their 13-category closure records or aggregate classifications.
- August 1–31 research closure and separate player-facing readiness gate are complete. September 1–30 is closed at 390/390 with player-facing readiness PASS. October 1–31 is formally closed: 403/403 classifications, central coverage reconciliation and player-facing readiness PASS; exact-head smoke #2056 passed 1,039/1,039 on `9b595fd3fcabf773c104475ceb33e86da94956f3`. November 1–30 is the active research month and remains OPEN. The source-scope review and December 3 source follow-ups are useful evidence, but formal 390-row classifications, central coverage reconciliation and player-facing readiness are still pending. December is blocked.
- The daily walkthrough priority layer is published to GitHub Pages through UI-only PR #88 (merge `cb882a6d789aaec9bcb0e4b55504f15826ddf06e`; live main SHA `e884562e3ed4f23d74eaf7c94283e095faf6cafb`; Pages deployment #135 succeeded). The accumulated research branch was not merged wholesale. PR #87 remains separate, open and untouched.


Unofficial, spoiler-conscious Persona 4 Golden companion. One responsive codebase for desktop and mobile. Prioritize usability, accurate game data, and preservation of the user's existing local saves.

## Historical checkpoint - v0.8.25 live; October closed; November research in progress (2026-12-03)

### November research phase update — 2026-12-03

- Research has been expanded with directly opened Golden classroom-answer and quest guides, the XBSX-labelled TenSquare3 November daybook, book list, optional-event index, Fusion Forecast and Tanaka offer pages, plus additional community quest references.
- New source notes are recorded in `SOURCES.md`. Key retained discrepancies include the November 1 classroom-answer chronology, Quest 54 earliest availability versus selected-route acceptance, Quest 56 prerequisite (Quest 2 is better supported but RPG Site says Quest 1), Quest 57 reward wording (Fire Signal versus Assault Signal), Quest 58 prerequisite, and the November 27 TV programme listing.
- This phase is research/documentation only. No application implementation, formal coverage classifications, central coverage changes, smoke tests, UI changes or player-facing readiness decision were made. Keep November OPEN and December BLOCKED until the later technical and closure phase passes.
- December 3 follow-up: Neoseeker's November candidate-roster excerpts now include additional middle-of-month indexed results; its parent guide identifies as a PC walkthrough and direct retrieval remains blocked. TenSquare3's XBSX November daybook and its itemized Tanaka table were both directly opened. The daybook says the programme was watched on November 27, but the same guide's offer table has no November 27 row; the directly opened Japanese-guidebook-derived Golden Calendar also has no programme marker for that date. Preserve this conflict without inventing an offer pair. Full provenance is in SOURCES.md.

## Permanent player-facing walkthrough quality requirement — 2026-12-03

The project now has a second quality gate: **Player-Facing Walkthrough Completeness**. See [PLAYER_FACING_WALKTHROUGH_STANDARD.md](PLAYER_FACING_WALKTHROUGH_STANDARD.md). Research closure asks whether the date/category evidence has been reviewed; walkthrough readiness asks whether the player can actually use the information. These are not interchangeable.

June onward must support exact story responses and best answers where sourced, Social Link rank answers, Marie poem/mini-event triggers, complete quest lifecycles, evidence-backed Persona/skill preparation, daily logistics, and a priority-ordered daily view. The UI should surface critical missables/deadlines first, then exact answers/actions, preparation, best use of time, useful extras and expandable reference detail.

June/July remain closed. Perform a retrospective readiness audit without reopening their research closure or changing their aggregates. Apply the standard fully during October and all future month research. Data readiness comes before UI polish: identify ready, buried, partial and missing information before deciding what is only a UI task.

## New full-game research direction (2026-12-02)

The full-game research scope is established and the 306-date × 13-category denominator remains 3,978 cells. Current status totals are **702 not researched, 607 indexed/unverified, 1,870 verified no-entry, 310 conditional, 87 conflicts, 14 save-dependent and 388 source-cross-checked**. The early 546-cell block remains 462 / 8 / 41 / 6 / 4 / 0 / 25; the preserved May 23–November 30 subset is now **240 / 561 / 1,153 / 223 / 80 / 11 / 228** after July closure row-level changes; all 936 late cells remain classified. The remaining research includes the 70-date walkthrough reconciliation, source conflicts and cross-domain completeness. Thirty-four selected-route comparisons remain explicitly partial, with 16 targeted Adachi checks kept separate. Research comes before broad integration. Keep save state separate, preserve the seven-day spoiler boundary, and do not merge or deploy without explicit authorization. See [FULL_GAME_RESEARCH_DATABASE.md](FULL_GAME_RESEARCH_DATABASE.md) and [REPOSITORY_COVERAGE_AUDIT.md](REPOSITORY_COVERAGE_AUDIT.md) for the current baseline and remaining gaps.


- **Repository:** `smudge3000/p0gger0n1`; default branch `main`; GitHub Pages only. Never use Netlify.
- **Live main:** v0.8.24, cache `inaba-web-v0824-july-phone-invitations-1`, commit `ca64427297587d06be27d28c07a8838448b66063`. PR #85 is merged. Main smoke #1370 passed 771/771; GitHub Pages deployment #132 succeeded. No manual browser visual QA is claimed.
- **PR #86:** open and unmerged; branch `docs/playthrough-first-june-july-readiness`; exact head `7ee6cb207b519d1abdf852dc5a84b792eb1c82e2`; documentation/test-only; smoke #1375 passed. Keep it separate and do not merge without explicit authorization.
- **PR #87:** open draft on `research/june-july-playthrough-readiness`. The current exact branch head and latest smoke result are tracked on the pull request. It is not live and has not triggered a deployment. Its changes are research/data, source-ledger, documentation and regression-test updates.

## April 11–30 category reconciliation — historical checkpoint, deferred by user (2026-12-03)

- The 260-cell first-pass review is preserved; April remains open.
- Special Study: source-scoped no-entry in TenSquare3's per-link optional-event index for April 11–30. Ordinary solo studying is explicitly separate; this is not direct Switch proof.
- Day-off invitations: preserve the TenSquare3 Daisuke 04/25 Sunday row as a date/weekday conflict (April 25, 2011 is Monday). Do not merge it with the April 24 Strength phone trigger or April 25 Strength evening-hangout candidate.
- Optional outings: the reviewed index has no April movie or scooter/bike rows. This is source-scoped only and does not close the broader outing category.
- Missables: identify the April 17 Yasogami High Jersey as a story-event acquisition; retain the source-specific handoff/location wording. Keep April 25 White Miso, Ginger Pork's April 24 rescue condition, and the April 29 rescue deadline distinct.
- Shiroku Pub: all six April 18 exchange items now have item-level jewel requirements. Stock unlock, Pub visits, jewel acquisition, sufficient inventory, exchange action and item acquisition remain separate. The earliest jewel-based equipment exchange date remains unresolved: hXcHector's April 19 Pub visit is a fishing-side-quest bug trade; the Fandom source claims April 20 for the jewel-exchange function.
- April 24 Strength trigger, receipt, acceptance and resulting availability remain separate; Kou/Daisuke route-specific call rows are unresolved.
- **Do not close April yet.** Remaining category closure checks include the full ordinary candidate/route comparison, classroom/cooking provenance, job-shift conditions, walkthrough-reference evidence, and the April 20/22/25/29 optional-evening conflicts. Bookstore stock/prices and Golden Shiroku Store stock/prices are now itemized; the Golden book stock does not expire when new books are added, and purchases/readings remain player actions. No May 1–22 work until each of the 13 categories has a defensible classification.
- No aggregate coverage totals were changed by this follow-up. No application implementation, save-schema change, merge or deployment.

### June candidate state

- 390/390 rows classified: 0 not researched, 29 indexed/unverified, 265 verified no entry, 19 source conflicts, 35 source cross-checked, 39 conditional and 3 save-dependent.
- All 30 walkthrough-reference rows now point to the date-specific Neoseeker June section and expose named candidate lists and locations when independently supported. Twenty-seven remain indexed/unverified due to blocked direct retrieval; June 11/12 phone timing and June 27 fusion condition remain conflicts. The June 27 Jester candidate has two guide references (Golden calendar and Zoel Vita) versus SAMURAI GAMERS' Hunger condition; keep it disputed for Switch.
- All 30 job-shift rows are conditional candidates, not blanket source conflicts. Pub Dishwasher gate/date/pay disagreement remains localized. Keep Daycare, Hospital Janitor, Tutor and at-home jobs distinct.
- First practical Daily Plan review: inspected June 1–30 datebook guidance and time-slot codes against the documented story, weather, quest, preparation and job conditions. June 8 now distinguishes its available afternoon (no named daytime Social Link meetings) from the story-occupied evening. June 25's evening was incorrectly displayed as Available even though clearing Marukyu that day occupies the evening; the slot is now Conditional. A follow-up corrected the job-shift renderer so Conditional is not mislabeled as an automatic block: the Tutor shift is only a candidate if the rescue is deferred, subject to its stat/job gates and rainy-night disagreement. These are targeted corrections, not a claim of manual browser visual QA or completion of every remaining UI check.
- Preserve June 1 costume/Dojima conditions; June 3 Quest 20 book reward; June 4 rescue deadline; June 5 bug-net/TV Shopping preparation and Quest 25 date disagreement; June 8–9 scooter, bug-catching, Hanged Man/Emperor and quest unlocks; June 11/12 phone disagreement and Croco Fur job-gated costume conflict; June 14 Quest 32; June 17–18 campout choices; June 28 books; June 29 lunch answer; June 30 Quest 33. June 6 Shiroku Pub weapon additions are now itemized; June 10's marker remains unresolved. Quest 30's November 17 versus November 23 cutoff conflict and Quest 52's Quest 28 versus Quest 36 prerequisite conflict are documented.

### July closure state — 2026-12-03

- **403/403 date/category cells classified; zero applicable `not_researched` cells.** Status totals: 0 not researched, 35 indexed/unverified, 235 verified no-entry, 18 source conflicts, 69 source-cross-checked, 45 conditional and 1 save-dependent. Canonical closure record: `data/july-13-category-month-closure-audit.js`.
- The 17 previously unresearched cells were the July Fusion Forecast no-entry dates; the complete July forecast tables now provide source-scoped findings. July 1 remains indexed/unverified and July 18 retains the Charge/Power Charge wording conflict.
- All 31 job-shift rows are conditional candidates with weekday, weather, stat, accepted-job and story-slot gates. Pub Dishwasher requirement/pay disagreement is localized inside that job rather than propagated to all dates.
- All 31 date-specific walkthrough references were investigated: July 1–16 cross-checked against LUDO; July 17–31 remain indexed/unverified because Neoseeker direct retrieval is blocked and selected-route sources do not establish exhaustive candidate lists.
- The 19-date optional evening-hangout audit remains complete: 15 cross-checked, five conflicts (July 11, 12, 16, 28, 29), 11 source-scoped no-entry. No hangout scene content is recorded.
- The missable audit preserves the July 9 rescue deadline, July 15 trigger, July 17 conditional Poly-land reward, July 18 save-dependent Knowledge Rank 4 target and July 26 Jack Frost Doll rotation conflict. The doll is not called a confirmed permanent missable.
- Books, shop stock, quest rewards, seed acquisitions, exam rewards, Tanaka offer windows, optional outings, phone/day-off invitations and fusion conditions are reconciled in the closure audit and SOURCES.md. Eighteen shop-stock dates remain indexed/unverified because source lists do not itemize every shop inventory.
- June's 390-cell closure remains complete. April and May remain deferred by the user and are not marked complete by omission. **August is the next eligible month.**
- The July 29–31 dungeon-clear evening audit is complete and must not be restarted. Do not restart completed July categories or start August research in the same chat.

### Combined coverage and active workflow

- May–June candidate matrix: 507 rows; 0 not researched, 31 indexed/unverified, 337 verified no entry, 45 source conflicts, 43 source cross-checked, 43 conditional and 8 save-dependent.
- Wider candidate matrix: 2,496 rows; 240 not researched, 561 indexed/unverified, 1,153 verified no entry, 80 source conflicts, 228 source-cross-checked, 223 conditional and 11 save-dependent.
- Research classifications, source confidence, spoiler safety and personal save completion are independent. Empty arrays are not proof of absence; guide candidates are not guaranteed appearances.
- First-person completionist playthrough guidance is the primary product. June and July monthly research closures are complete; August is next. Practical Daily Plan readiness is a separate product-quality task and must not reopen completed month audits. Research a coherent slice, reconcile evidence, update docs/tests, inspect the user-facing guidance, then run the full smoke suite on the exact research-branch head.
- The user has finished playing April and May; do not research either month unless explicitly asked. The exact current in-game date is not confirmed. Do not assume a historical checkpoint or that the research month equals the save date.
- After preserving and verifying the existing PR #87 candidate work, continue the full-game research sequence in FULL_GAME_RESEARCH_DATABASE.md. June–July is a preserved research subset, not the boundary of the project scope. Cover the complete playable calendar and all reusable reference domains, including Social Links, quests/books, all 226 individual forms, fusion/skills/cards, dungeons/combat, items/equipment, activities, Golden content, endings and NG+.

### Permanent safeguards

- North American/USA Nintendo Switch is the target. Preserve Vita, XBSX, PS4/PC and Japanese-guidebook caveats.
- Maximum seven-day-ahead spoiler boundary. Show useful names and details inside the allowed window; do not unnecessarily hide genuinely missable information.
- Preserve all 13 calendar categories and seven research states. Do not conflate conditional opportunities, source conflicts or personal completion.
- No save/schema migration without asking. Preserve localStorage, JSON backup/restore, personal progress and offline behavior. Never auto-store job acceptance, invitation acceptance or completed shifts.
- Focused branches and PRs. Do not merge PR #86 or PR #87 without explicit authorization. After an authorized merge, verify main smoke and GitHub Pages deployment.
- No manual visual QA claim unless it is actually performed. Every substantial update starts with a plain-English TL;DR and ends with a complete continuation prompt.

## Historical roadmap snapshot — v0.8.15 / main 6ce905a (2026-11-30; superseded by the authoritative checkpoint above)

**Verified published checkpoint:** PR #54 merged at `84af622fafaed91259a95235901122d3eed5f2da`; its exact-head smoke passed [run 46518339431](https://github.com/smudge3000/p0gger0n1/actions/runs/46518339431), post-merge main smoke passed [run 46518547125](https://github.com/smudge3000/p0gger0n1/actions/runs/46518547125), and GitHub Pages deployment succeeded [run 46518544348](https://github.com/smudge3000/p0gger0n1/actions/runs/46518544348). PR #55, #56 and #57 are also merged. Current main is `6ce905ae7302c1351b3318ec3866122ef455eb38`; main smoke [46520733360](https://github.com/smudge3000/p0gger0n1/actions/runs/46520733360) and Pages deployment [46520731771](https://github.com/smudge3000/p0gger0n1/actions/runs/46520731771) both succeeded. GitHub Pages only; never Netlify. Live visual QA is not claimed because the live site could not be loaded in this session.

**Current priority — May 23–31 and all of June completeness audit.** Finish the May 23–31 and June 1–30 review. Audit all 39 dates across all 13 calendar categories. Do not expand the date range.

- PR #54 corrected the May 25 job posting: Pub Dishwasher, Hospital Janitor and Tutor are the new night jobs; Origami Crane Folder is pre-existing at-home work. Preserve the Pub Dishwasher stat-gate and pay conflicts.
- PR #55 replaced generic June Arcana labels with named Neoseeker candidates and location guidance. Kou/Basketball vs Daisuke/Soccer and Ayane/Music vs Yumi/Drama remain mutually exclusive route alternatives; preserve the Sun club Practice Building floor disagreement.
- PR #57 added date-specific potential shifts for May 23–31 and June 1–30. Keep at-home work-table options, weather-dependent Daycare Assistant afternoons, Pub Dishwasher, Hospital Janitor and Tutor shifts distinct. A listed candidate is not proof of application, acceptance, stat eligibility, Dojima permission, completed shift or job-linked Social Link activation.
- The current documentation branch adds Zoel's separate June 1–30 candidate lists. Zoel's guide is explicitly Vita; it is supplementary evidence, not direct North American Switch observation. Keep its daytime/nighttime Social Link lists separate from Neoseeker and keep optional evening hangouts separate from Social Link meetings. Do not merge the two candidate sets into a guaranteed roster.
- May 23–31 Neoseeker and Zoel lists also differ. Verify names, locations, routes, rank/schedule prerequisites and date-specific interactions while preserving each source's claims.
- The June 11/12 Priestess phone-call timing remains a source conflict (Zoel chronology vs Golden calendar matrix). Keep call trigger, acceptance and outing as distinct records.
- Continue checking all 13 categories for each date: study, evening hangouts, phone invitations, special day-off invitations, invitation triggers, optional outings, missables, classroom/cooking, books, fusion forecasts, walkthrough/source references, shop stock/TV Shopping, and job shifts.
- Retain known conflicts: June 11/19 Agent Set, Tsukesage and Cleaning Uniform dates/requirements; June 26 TV Shopping's ¥3,900/¥3,980 price/name conflict (¥3,980 / Purifying Salt is better supported); June 27 Jester vs Hunger fusion condition; June 10 Pub update marker without item-level confirmation. June 6 Pub additions are itemized in the daily plan and coverage audit but remain single-source/indexed-unverified. June 26 is continued Croco Fur availability from the June 19 restock, not a new clothing-stock date. The 27 Neoseeker candidate references remain indexed/unverified; the independent XBSX route is useful for practical cross-checking but is not exhaustive Switch candidate verification. Empty arrays and guide omissions are not verified absences.
- Preserve the existing July research distinctions: July 2 Sun phone trigger / July 3 event; both Strength-club July 3 phone entries; separate Sun-table July 3 call; July 15 Strength invitation / July 17 activity; Football/Basketball rank disagreement; one July 17 group-study appointment.
- Keep the July 3 Sun day-off event conditional on accepting the Sun invite; do not merge its phone trigger with the event date.

**Audit and QA safeguards**

- Target North American/USA Nintendo Switch Persona 4 Golden. Record source platform and access limitations. Neoseeker monthly pages may be indexed excerpts when direct retrieval returns 403; Zoel is Vita; TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived. Never silently equate platforms.
- Maximum seven-day-ahead spoiler boundary. Show names/details for the current in-game day; never ask the user to inspect inaccessible future dates. Own all source, data, prerequisite, rendering and regression QA.
- Distinguish source verification, code/data-path verification, automated tests and visual QA. A passing smoke test or Pages deployment is not visual QA.
- Never fabricate evidence, locations, NPC appearances, absences or guaranteed availability. Preserve source conflicts and distinct interaction types.
- No save/schema migration without asking. Preserve localStorage, JSON backup/restore, personal progress defaults, encounter confirmation and accepted-quest deadline personalization. Job shifts remain reference candidates, not personal save state.
- Use focused GitHub feature branches and PRs. Verify the exact PR head passes before merge; after merge independently verify main smoke and GitHub Pages deployment. GitHub Pages only; never Netlify.

## Historical roadmap snapshot — v0.8.15 next-research note (2026-11-30; superseded by the authoritative checkpoint)

**Verified published checkpoint:** PR #54 merged at `84af622fafaed91259a95235901122d3eed5f2da`; its exact-head smoke passed [run 46518339431](https://github.com/smudge3000/p0gger0n1/actions/runs/46518339431), post-merge main smoke passed [run 46518547125](https://github.com/smudge3000/p0gger0n1/actions/runs/46518547125), and Pages deployment succeeded [run 46518544348](https://github.com/smudge3000/p0gger0n1/actions/runs/46518544348). PR #55, #56, #57 and #61 are also merged. PR #61's exact smoke [46536158174](https://github.com/smudge3000/p0gger0n1/actions/runs/46536158174), post-merge main smoke [46536319226](https://github.com/smudge3000/p0gger0n1/actions/runs/46536319226), and Pages deployment [46536318802](https://github.com/smudge3000/p0gger0n1/actions/runs/46536318802) all succeeded on merge commit `a6dfe322999386276538b2facad06e36d9b58627`. Cache: `inaba-web-v0815-may28-29-invitation-audit-1`. GitHub Pages only; never Netlify. Live visual QA is not claimed because the live site could not be loaded in this session.

**Current priority — May 23–31 and all of June completeness audit.** Finish the May 23–31 and June 1–30 review. Audit all 39 dates across all 13 calendar categories. Do not expand the date range.

- PR #54 corrected the May 25 night-job list: Pub Dishwasher, Hospital Janitor and Tutor are the new night jobs; Origami Crane Folder is pre-existing at-home work. Preserve the Pub Dishwasher stat-gate and pay conflicts.
- PR #55 replaced generic June Arcana labels with named Neoseeker candidates and location guidance. Kou/Basketball vs Daisuke/Soccer and Ayane/Music vs Yumi/Drama remain mutually exclusive route alternatives; preserve the Sun club Practice Building floor disagreement.
- PR #57 added date-specific potential shifts for May 23–31 and June 1–30. Keep at-home work-table options, weather-dependent Daycare Assistant afternoons, Pub Dishwasher, Hospital Janitor and Tutor shifts distinct. A listed candidate is not proof of application, acceptance, stat eligibility, Dojima permission, completed shift or job-linked Social Link activation.
- PR #61 added Zoel's June 1–30 candidate lists to SOURCES.md separately from Neoseeker. Zoel's guide is explicitly Vita; it is supplementary evidence, not direct North American Switch observation. Keep optional night hangouts separate from night Social Link candidates. The June 11/12 Priestess phone-call timing remains a source conflict.
- May 23–31 Neoseeker and Zoel candidate lists differ. Keep both source lists separate; verify names, actual locations, routes, rank/schedule prerequisites and date-specific interactions without unioning them into a guaranteed roster.
- **May 28–29 event split (PR #62):** keep Zoel's May 28 Daisuke call, the Golden Calendar's May 29 Strength Phone1 date marker, and the accepted Witch Detective day-off outing as distinct source records. The sources do not establish whether the two phone dates describe the same trigger or separate route events; treat this as a date/source conflict, not two confirmed calls. Preserve Zoel Vita vs GameFAQs Vita/XBSX route/rank/dungeon differences. hXcHector says Kanji must be rescued for Witch Detective, while GameFAQs Vita/XBSX book guides do not state that as a book gate; the Golden Calendar independently requires Kanji for its Chariot/Strength +10 special invite. Preserve the Kanji-gate conflict and unresolved same-slot overlap.
- Current replacement PR: [#62](https://github.com/smudge3000/p0gger0n1/pull/62), branch `audit/may28-29-invitation-events-current-main-2026-11-30`. Do not merge the stale draft PR #60 branch as-is: it overwrites newer main app code and the service-worker cache. PR #62 ports only the May 28–29 data, coverage, UI and tests onto current main.
- Continue checking all 13 categories for each date: study, evening hangouts, phone invitations, special day-off invitations, invitation triggers, optional outings, missables, classroom/cooking, books, fusion forecasts, walkthrough/source references, shop stock/TV Shopping, and job shifts.
- Retain known June conflicts: June 11/19 Agent Set, Tsukesage and Cleaning Uniform dates/requirements; June 26 TV Shopping price/item name; June 27 Jester vs Hunger fusion condition; June 6/10 Pub stock markers without item-level confirmation. Empty arrays and guide omissions are not verified absences.
- Preserve July research: July 2 Sun phone trigger / July 3 event; both Strength-club July 3 phone entries; separate Sun-table July 3 call; July 15 Strength invitation / July 17 activity; Football/Basketball rank disagreement; one July 17 group-study appointment. The July 3 Sun day-off event remains conditional on accepting the Sun invite; do not merge its phone trigger with the event date.

**Audit and QA safeguards**

- Target North American/USA Nintendo Switch Persona 4 Golden. Record source platform and access limitations. Neoseeker monthly pages may be indexed excerpts when direct retrieval returns 403; Zoel and the RagingTasmanian guide are Vita; TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived. Never silently equate platforms.
- Maximum seven-day-ahead spoiler boundary. Show names/details for the current in-game day; never ask the user to inspect inaccessible future dates. Own all source, data, prerequisite, rendering and regression QA.
- Distinguish source verification, code/data-path verification, automated tests and visual QA. A passing smoke test or Pages deployment is not visual QA.
- Never fabricate evidence, locations, NPC appearances, absences or guaranteed availability. Preserve source conflicts and distinct interaction types.
- No save/schema migration without asking. Preserve localStorage, JSON backup/restore, personal progress defaults, encounter confirmation and accepted-quest deadline personalization. Job shifts and invitation candidates remain reference data, not personal save state.
- Use focused GitHub feature branches and PRs. Verify the exact PR head passes before merge; after merge independently verify main smoke and GitHub Pages deployment. GitHub Pages only; never Netlify.

## Other research backlog

1. **Social Link next-rank answer expansion.** The first-stage finder now has a next-rank state for each of the user's currently tracked links, including dialogue, story, quest-based and story-locked states. Continue verifying every relevant prompt, best answer, base CP, matching-Persona multiplier, stat requirement and viable alternative against P4G-specific sources. Preserve Basketball/Music branch separation; do not fabricate missing records.
2. **Skill-card acquisition research and indexing.** Reconcile the full P4G card catalogue, first-acquisition methods, Shuffle Time rank/dungeon evidence, Chagall Persona/level sources, Marie prices, Tanaka alternatives and source conflicts. AppMedia's per-floor rank tables and Koro's compiled checklist are recorded in SOURCES.md alongside GameFAQs, Steam, Bright Rock and Megami Tensei Wiki claims. The full per-card dataset and UI are not yet indexed. Preserve encounter and seven-day spoiler gates.
3. **Recipe-specific inherited-skill chains.** Add source-backed worked routes with exact intermediate recipes, skill donors, learn levels/card alternatives, receiving-Persona inheritance eligibility and source confidence. Do not represent selected walkthrough routes as a universal planner.
4. **Nine provisional Ailment inheritance profiles.** Resolve or explicitly retain the category evidence for all nine.
5. **Four disputed Support inheritance profiles.** Reconcile category-level disagreements without inferring from type labels alone.
6. **One skill-name terminology disagreement.** Preserve the canonical P4G name and alternate label with provenance.
7. **241-versus-240 recipe-count disagreement.** Recheck the formula and retain both source claims if unresolved.
8. **Triangle Spread research.** Keep deferred until the preceding work is satisfactorily addressed; do not silently add it to the current fusion scope.

Only after these Persona research priorities are satisfactorily addressed may fishing and bug-catching begin. Gardening, shopping/item research, search improvements, remaining Persona levels and optional activities follow. December–January calendar research still requires separate explicit authorization.


### v0.8.10 published — July study opportunities and reference visibility

- July 11–15 study records are source-cross-checked; July 16 remains a source conflict because the Neoseeker candidate list differs from the XBSX and Vita tables; July 17 is a conditional entry with multi-source support because it requires accepting the July 15 invitation. No absence is inferred for the other July dates.
- Published v0.8.10 aggregate for 2,496 date/category rows: 2,003 not researched; 233 indexed/unverified; 79 verified no entry; 32 conditional; 58 source conflicts; 36 save-dependent; 56 cross-checked. These classifications remain distinct.
- Generic Persona combat/fusion reference data and generic enemy combat data are visible without encounter confirmation. Bathhouse enemy names appear only for floors explicitly marked reached. Persona acquisition/story/provenance fields, later-area progression gates and boss/story-specific details remain protected.
- Daily Plan names, interaction candidates, conditions and activity details are visible for the tracked in-game day and the next seven in-game days. Missable details remain protected beyond seven days; only generic future-reminder labels are shown until the date enters the seven-day window.
- Keep spoiler safety, source-verification confidence, personal encounter confirmation, and date-specific availability/prerequisites separate. Safe-to-display information may still be indexed/unverified, conditional, source-conflicted or save-dependent; do not hide it solely because verification is incomplete. A guide candidate is not guaranteed availability or in-game confirmation.
- No save schema, save keys, localStorage, backup/restore or personal defaults changed. Source verification and code/data-path QA for v0.8.10 are complete. PR #44 was merged at `85a8038df10c0ccc4287e3715401a46be18aca82`; GitHub Pages deployment 46483752994 succeeded and post-merge main smoke 46483753262 passed 631/631. v0.8.10 is published. Visual QA has not been performed.
- The v0.8.12 special day-off invitation audit is published. v0.8.13 now publishes the phone invitation audit for July 2 and July 15, with accepted activities on July 3 and July 17. Preserve the Golden calendar's ambiguous July 3 Phone1 marker and the July 15 club/rank conditions.

### v0.8.11 published — July optional evening hangouts

- Eight existing route-example records on July 3, 4, 5, 13, 15, 17, 24 and 25 are source-cross-checked between the TenSquare3 XBSX Social Activities Breakdown and the Golden calendar's date-specific evening-availability matrix. The Steam Community per-Social-Link schedule is an additional, currently removed community-guide cross-check.
- The route list records one selected candidate per date, not every possible person who may be available. The Steam guide contains additional date candidates; do not merge them into an exhaustive schedule without a separate source review.
- The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if the player spent time with that classmate during the day; treat this as supplementary, not Switch-confirmed. Rank, club choice and prior-hangout conditions may apply. The Golden calendar maps evening availability to the Shopping District; exact sub-area is not confirmed in this batch.
- Daisuke/Kou and Ayane/Yumi remain club-dependent alternatives. The app displays both alternatives rather than assuming the user's club choice.
- TenSquare3 identifies its guide as XBSX; the Golden calendar's availability matrix is Japanese guidebook-derived and warns of discrepancies; the Steam schedule is a PC community guide currently marked removed. No direct North American Switch observation is claimed. Switch-port reviews support broad content parity only.
- Eight date/category rows move from conditional to source-cross-checked; the other 23 July dates remain not researched. No absence is inferred. Published aggregate: 2,003 not researched; 233 indexed/unverified; 79 verified no entry; 24 conditional; 58 source conflicts; 36 save-dependent; 64 cross-checked (2,496 total).
- No save keys/schema, localStorage, JSON backup/restore or personal defaults changed. The seven-day future-detail boundary remains in force. Source review and code/data-path review are complete. PR #45 was squash-merged at `728ecd36091e861f1f380ba43a61c126024a9cc5`; GitHub Pages deployment [46496828954](https://github.com/smudge3000/p0gger0n1/actions/runs/46496828954) succeeded and post-merge main smoke [46496830481](https://github.com/smudge3000/p0gger0n1/actions/runs/46496830481) passed 638/638. Published app/cache: v0.8.11 / `inaba-web-v0811-july-evening-hangouts-1`. Visual QA has not been performed. Continue to report source verification, code/data-path verification, automated tests and visual QA separately.
### v0.8.12 published — July special day-off invitations

- Scope is limited to the two existing July special day-off invitation records: July 3 and July 17. No other July date is inferred to have an invitation.
- July 3 remains a source conflict: Neoseeker and the Golden calendar place the Ayane/Yumi and Daisuke event on Sunday, July 3; TenSquare3's XBSX Day Off Invites index labels Ayane and Daisuke as July 2 Sunday, although July 2, 2011 was Saturday. Keep the event on July 3, retain the source discrepancy, and keep the July 2 phone trigger separate.
- July 17 remains conditional on accepting the July 15 invitation. Neoseeker and TenSquare3 list the Kou/Daisuke, Chie and Yukiko group event; the Golden calendar marks Strength, Priestess and Chariot invite bonuses. This is the same event already indexed under study opportunities, not an additional time slot. Club-specific rank conditions remain unresolved; do not add a universal gate.
- Sources are general Golden guides with explicit limits: TenSquare3 identifies itself as XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Neoseeker walkthrough is not a North American Switch observation. No direct North American Switch observation is claimed.
- Published aggregate: 2,003 not researched; 233 indexed/unverified; 79 verified no entry; 24 conditional; 59 source conflicts; 36 save-dependent; 64 source-cross-checked (2,496 total). Only July 3's dayOffInvites row changes status, from indexed/unverified to source conflict; July 17 stays conditional and the other 29 July dates remain not researched. PR #46 was squash-merged to `729011b87399a6b012c9eedf18ea9e2fe0681eb4`; GitHub Pages deployment [46498908282](https://github.com/smudge3000/p0gger0n1/actions/runs/46498908282) succeeded and post-merge main smoke [46498910657](https://github.com/smudge3000/p0gger0n1/actions/runs/46498910657) passed 646/646. Published app/cache: v0.8.12 / `inaba-web-v0812-july-day-off-invites-1`. Visual QA has not been performed.
- No save keys/schema, localStorage, JSON backup/restore or personal defaults change. Preserve the seven-day future-detail boundary and all separate category states. PR-head Actions must pass before merge; visual QA is not claimed.

### v0.8.13 published — July phone invitations

- Scope is limited to the two existing July `phoneInvitations` records (July 2 and July 15) and their matching `invitationTriggers` notes. No phone invitations are added, no accepted activity is moved, and no empty July arrays are classified as absences.
- July 2 remains the Sun-Arcana invitation trigger for the July 3 activity. Zoel's P4G Vita guide describes the July 3 activity as available by a phone call from the previous day; Neoseeker supports the prior-day trigger. The Golden calendar's Japanese guidebook-derived matrix places a Phone1 marker on July 3 under a different Arcana column. TenSquare3's XBSX optional-events table separately lists a July 3 Phone Call under its Sun (Ayane) Social Link table, with +10 Strength CP and no listed condition. The table does not identify this as the prior-day invitation trigger; preserve the relationship between the two call entries as unresolved.
- July 15 remains the Strength-Arcana room-entry/phone trigger for the July 17 event. Zoel, TenSquare3, KADFC and PlayStationTrophies report incompatible rank windows across Football/Soccer and Basketball variants. Keep the event conditional and do not encode a universal Strength-rank threshold.
- The July 17 studyActivities and dayOffInvites records remain one conditional group-study event, not two appointments. The July 3 day-off date/weekday mismatch remains in its separate dayOffInvites audit. The July 1 optional movie message remains a separate trigger/outings item.
- Only two July 2 coverage rows change from indexed/unverified to source conflict: phoneInvitations and invitationTriggers. July 15 remains source-conflicted. Other 29 July phone-invitation dates remain not researched. Published aggregate: 2,003 not researched; 229 indexed/unverified; 79 verified no entry; 24 conditional; 61 source conflicts; 36 save-dependent; 64 source-cross-checked (2,496 total).
- No direct North American/USA Switch observation is claimed. Neoseeker is available only through indexed excerpts for this audit; Zoel and KADFC are Vita guides; TenSquare3 is an XBSX guide; PlayStationTrophies is PS4; the Golden calendar is Japanese guidebook-derived and warns of discrepancies. A GameFAQs guide listed under Switch identifies itself as Vita in its body.
- The published app release is v0.8.13; cache key is `inaba-web-v0813-july-phone-invitations-1`. No save keys/schema, localStorage, JSON backup/restore, personal progress defaults, accepted-job defaults or encounter-confirmation behavior changed. The seven-day future-detail boundary remains unchanged.
- Regression coverage checks the two trigger dates, separate categories, unresolved source conflicts, unchanged July 3/17 activity records, untouched July phone-date gaps, Daily Plan provenance visibility and the seven-day boundary. Source review and code/data-path review are complete. PR #48 passed 655/655 on its exact head; Pages deployment 46505096465 succeeded and post-merge main smoke 46505098116 passed 655/655. Visual QA has not been performed.

### v0.8.14 published — July phone-call source-note correction

- Correct the July 2 phone-invitation audit's description of the TenSquare3 XBSX source. Its July 3 row appears under the Sun (Ayane) Social Link table, lists a Phone Call with +10 Strength CP, and shows no condition. It does not explicitly say whether this is the previous-day invitation call or a separate follow-up.
- Preserve the existing July 2 phone invitation trigger and July 3 accepted activity. Do not move the trigger, create a second appointment, or claim that the TenSquare3 row is conditioned on accepting the Sun invite.
- No coverage classifications change: the published v0.8.13 aggregate remains 2,003 not researched; 229 indexed/unverified; 79 verified no entry; 24 conditional; 61 source conflicts; 36 save-dependent; 64 source-cross-checked (2,496 total).
- Published app label: v0.8.14. Published cache: `inaba-web-v0814-july-phone-source-note-1`. No save keys/schema, localStorage, JSON backup/restore, personal progress defaults, accepted-job defaults, encounter confirmation or seven-day spoiler boundary changes.
- PR #49 passed 655/655 on its exact head; GitHub Pages deployment 46507173421 succeeded and post-merge main smoke 46507176071 passed 655/655. Source review and code/data-path review are complete. No visual QA has been performed.

### v0.8.15 candidate — reconcile July 3 phone-call entries

- The TenSquare3 XBSX optional-events guide contains two separate July 3 Phone Call entries across its Social Link tables. Both Strength club-variant tables list a July 3 call with +10 Sun-Arcana CP, conditioned on accepting the Sun invite. The Sun (Ayane) table separately lists a July 3 call with +10 Strength CP and no listed condition.
- Neither table entry explicitly identifies itself as the original July 2 invitation call or as a follow-up. Keep July 2 as the phone invitation trigger and July 3 as the accepted activity; preserve the unresolved relationship among the phone-call rows and the Golden calendar Phone1 marker.
- No event date, coverage classification or aggregate changes. Published v0.8.14 aggregate remains 2,003 not researched; 229 indexed/unverified; 79 verified no entry; 24 conditional; 61 source conflicts; 36 save-dependent; 64 source-cross-checked (2,496 total).
- Candidate app label: v0.8.15. Candidate cache: `inaba-web-v0815-july3-call-source-reconcile-1`. No save/schema, localStorage, JSON backup/restore, personal defaults, accepted-job defaults, encounter-confirmation or seven-day spoiler-boundary changes.
- Source review complete; exact PR-head Actions must pass before merge. No visual QA has been performed. PR #51 is the current candidate.

### Persona 1–40 acceptance gate

**Published baseline when this Persona acceptance gate was recorded: v0.8.10.** PR #44 merged to `main` at `85a8038df10c0ccc4287e3715401a46be18aca82`. GitHub Pages deployment [46483752994](https://github.com/smudge3000/p0gger0n1/actions/runs/46483752994) succeeded; post-merge main smoke run [46483753262](https://github.com/smudge3000/p0gger0n1/actions/runs/46483753262) passed 631/631. Published app/cache at that checkpoint: `v0.8.10` / `inaba-web-v0810-july-study-spoiler-policy-1`. Real-browser desktop/mobile visual QA remains outstanding.

The published release separates name visibility from encounter confirmation. v0.8.10 further separates generic reference data from story/route details: generic stats, affinities, natural skills, inheritance and fusion ingredients are visible for the 90 full Persona profiles; acquisition routes, story prerequisites and provenance remain encounter-gated. The 115 summary-only Persona records remain summary-only. Daily Plan names, interaction details and conditions are visible for the tracked date and the next seven days. Missable details remain protected beyond seven days; only generic future-reminder labels are shown until the date enters the seven-day window.

The published foundation includes 90 full profiles, 598 natural skill progression rows, 183 natural skill definitions, five stats and seven affinities, inheritance metadata, acquisition methods and field-level provenance. The normal two-Persona matrix contains 6,160 recipes across 88 normal-fusion-eligible results, plus two fixed special recipes and a 205-entry ingredient index. v0.8.10 exposes generic combat/fusion fields for those 90 full profiles without encounter confirmation, while retaining gates on acquisition and story/route details. Triangle Spread remains deferred.

The focused audit distinguishes source-listed candidates from confirmed availability: 75 profiles have at least one source-listed candidate pool; 14 have unresolved route-existence disagreements (13 with no candidate pool assigned and one with two candidate locations opposed by a Fusion-only aggregate); two profiles are not applicable. Two additional source-listed profiles have location-only disagreements. These findings remain explicit rather than being flattened into confirmed routes. No Persona-specific Social Link gate was found in consulted sources for this level band; this is not a universal claim about every acquisition route. Story/route statuses distinguish 75 dungeon-access-dependent profiles, 12 ingredient-access route-dependent profiles, two special-spread unlocks and the starting Persona. All 90 record a minimum protagonist fusion level equal to base level. No individual story prerequisite was identified for normal fusion results. The general advanced-fusion menu is documented as opening July 10; the specific Cross/Star recipes are documented as available July 20. These are separate milestones, not a source disagreement.

Inheritance status: 77 profiles cross-checked, nine provisional Ailment eligible-category sets, and four disputed Support eligible-category sets. A secondary P4G fusion dataset corroborates inheritance-type labels only. One skill-name terminology disagreement and one 241-versus-240 recipe-count disagreement remain explicit.

Skill-card source research has started, but no card dataset/UI is indexed yet. New AppMedia per-floor evidence and Koro's checklist expand the source conflicts: Marukyu and D04 lower-rank pools; D06 rank 10; D07 versus D08; D09 availability; Assault Dive rank 2/3; Trafuri rank 2/3/4; and ¥25,000/¥35,000 party-buff prices. Japanese シシリディ maps to Nervundi, not a separate card. The English Megami Tensei Wiki table has 220 rows by category count, but unique total remains provisional. Ranks 2–7 of the Empress worked routes have been cross-checked against the recipe matrix and inheritance eligibility; ranks 8–10 remain out-of-range and provisional. Do not mark either feature complete until data, provenance, spoiler gates and regression tests are implemented.
Public research documents use neutral D01–D10 labels. Exact unconfirmed story-location names must remain inside spoiler-gated app data and UI; the public documentation leak test must remain strict.

### Current project state

- PR #48 merged v0.8.13 to main at `648bfafd285bb95cc3e4590e8f80cec4ae6d55c9`; GitHub Pages deployment 46505096465 succeeded and post-merge main smoke run 46505098116 passed 655/655. The current published cache is `inaba-web-v0813-july-phone-invitations-1`. PR #49 merged v0.8.14 with cache `inaba-web-v0814-july-phone-source-note-1`. PRs #31 and #32 remain open and untouched. The static spoiler identity catalogue is cached for rendering performance. Visual QA has not been performed.
- PR #28 was squash-merged as c7ecb57c6ae07b2bb795a66068d30d25c6ada0ad. It contains the Daily-life Quick Reference and Persona 1–40 foundation.
- GitHub Pages deployment [46483752994](https://github.com/smudge3000/p0gger0n1/actions/runs/46483752994) succeeded for v0.8.10; post-merge main smoke run [46483753262](https://github.com/smudge3000/p0gger0n1/actions/runs/46483753262) passed 631/631. Previous v0.8.9 deployment 46457926650 also succeeded.
- Published service-worker cache is `inaba-web-v0810-july-study-spoiler-policy-1`; previous v0.8.9 cache was `inaba-web-v089-persona-smart-search-1`. GitHub Pages only; do not use Netlify, previews or Netlify workflows.
- v0.8.6 release app/cache: `v0.8.6` / `inaba-web-v086-june-category-research-1`. PR #37 merged as `bea9491bc75bbc5e17ff4ef98bab47d56883c9a3`; Pages deploy 46427371986 succeeded and main smoke 46427372608 passed 592/592. Real-browser/mobile visual QA is still outstanding.

- The published v0.8.6 retains screen-level filtering so unconfirmed character descriptions, schedules, candidate rows, quest details, search results, combat stats and recommendations are hidden rather than only name-masked. It also makes all 205 Persona names searchable and shows ten player-known Social Link names as name-only directory entries; associated details remain encounter-gated.
- No top-level save schema, save key, stable IDs or JSON backup format changed. Optional generic encounter-confirmation booleans are stored in the existing state.done object only after explicit user action. Reference data remains separate from personal save data.
- The user's latest supplied progress update places the playthrough in July 2011; the exact day, level and club selections were not specified in that update. This is context only, not app seed data. Never infer encounter access, rank-ups or story progress from date or level, and do not recommend unnecessary grinding above the broad Lv 23–28 second-boss range.
- No real-browser visual inspection has been performed by the assistant. The smoke suite is a mocked-DOM automated regression suite. Do not claim independent mobile, desktop or offline visual QA.


## v0.4 — Daily companion (first increment)
- [x] Previous/next in-game day navigation, bounded to supported dates
- [x] Afternoon and evening plans saved per date
- [x] Time slot completion tracker
- [x] Combat search compatibility fix
- [x] Preserve existing local storage key and JSON backup format
- [x] JavaScript syntax and mocked-DOM smoke tests: planner, date isolation, persistence, combat/global search
- [ ] Real desktop browser and iPhone verification (local browser navigation blocked in test environment)
- [ ] Extend daily calendar beyond June with verified weather and availability
- [ ] Classroom/exam and social link dialogue answers, verified for Golden
- [ ] Daily missable reminders and conditional activity recommendations

## v0.4.1 — Readiness and reverse fusion starter
- [x] Bathhouse level readiness with advisory range
- [x] Reverse lookup for six early-game targets (19 normal-fusion recipes)
- [x] Roster ingredient matching, owned-only filter, favorite warnings, player-level gate
- [x] Links to Golden-specific full fusion reference
- [ ] Broader encounter readiness and full recipe data, including special and triangle fusion
- [ ] Classroom, exam and social-link answer finder

## v0.4.2 — Persona progression guide
- [x] Curated role-based recommendations for all ten level brackets (32 picks)
- [x] Default to player level bracket; older brackets accessible; future brackets opt-in
- [x] Ownership, favorite, level and selected fusion-unlock checks
- [x] Connect supported targets to reverse fusion; external recipes for others
- [ ] Verify all links and actual browser rendering on desktop and mobile
- [ ] Complete in-app recipe coverage and skill-level milestones
- [ ] Classroom/exam answer database remains next major data milestone

## v0.4.3 — Skill coach
- [x] Six early-game Persona profiles with natural skill milestones and suggested additions
- [x] Inheritance category checker for 67 skills; explain skill-card alternatives
- [x] Manually record actual skills per roster member and identify potential donors
- [ ] Verify in browser and on phone
- [ ] Complete skill source database, skill-card locations and recipe-specific inheritance chains
- [ ] Classroom, exam and social link answers remain upcoming

## v0.4.4 — Complete quest journal
- [x] All 69 Golden quest IDs, dates, locations, concise objectives and rewards
- [x] Follow-up prerequisites, manually tracked unlock conditions, selected deadlines and status filters
- [x] Daily quest radar and searchable material/enemy names
- [x] Preserve existing quest status IDs and local storage key
- [ ] Verify dates and edge cases in game; browser/device smoke test; update static Lite guide

## v0.5.0–0.5.1 — Comprehensive expansion: daily-life foundation
- [x] Separate daily-life/quest data from app logic, preserve original save schema
- [x] Index 51 classroom questions, 42 exam questions, 23 cooking solutions and 2 optional summer homework questions
- [x] Answers page: date and category filters, topic search, optional reveal, Today integration, exam Knowledge reminders
- [x] Calendar navigation Apr 11 2011–Mar 20 2012; 310 forecast entries through Feb 14, with unknown days explicitly labeled
- [x] Source documentation and reproducible 41-check mocked-DOM regression suite (node tests/smoke.cjs)
- [x] Cache daily-life dataset for offline use
- [ ] Real mobile and desktop browser checks; verify weather and answer discrepancies against game
- [ ] Refactor remaining data and logic; static Lite guide still older

## v0.5.2 — Strategist dashboard (interim UX release)
- [x] Daily briefing derived from existing dates, quest statuses, tracked stats and skills
- [x] Six quick-access modes; date-specific preparation checklist and material radar
- [x] Roster coverage from recorded skills, not assumed builds
- [x] Non-destructive planner suggestions and local journey journal
- [x] Offline module caching and 58 passing simulated-DOM checks
- [ ] Actual desktop/mobile browser testing; deeper content-dependent recommendations

## v0.5.3 — Public GitHub Pages preparation
- [x] Clean independent default playthrough; remove personal static snapshots
- [x] Preserve same-origin browser saves and JSON transfer compatibility
- [x] Explain local-only storage, backup privacy and shared-device limitations
- [x] Static Pages configuration, relative asset paths, scoped service worker cache and ignored local save exports
- [x] 65 simulated-browser checks passed
- [ ] Owner enables Pages in repository settings (main / root), tests actual browser and imports private backup
- [ ] Disconnect the pre-existing Netlify GitHub App from repository settings. Production hosting is GitHub Pages only; do not use Netlify deploys or previews.

## v0.5.4 — Personal access
- [x] No-index directives and private backup transfer instructions

## v0.5.5 — July calendar, social directory and third dungeon
- [x] All July dates with weather, free-time restrictions and key event flags
- [x] 23-link directory, usual weekly availability, prerequisite and Arcana checks, fixed Jester dates
- [x] Calendar and Today integration; respect known restrictions in planner
- [x] Third dungeon: 25 enemy records with floors and selected affinities; spoiler-gated boss advice and search
- [x] Source notes; 80 passing simulated regression checks
- [ ] In-game and real browser verification; complete remaining calendar, dialogue choices, drops and later dungeons

## v0.5.6 — Late calendar and rank-up cards
- [x] 199 playable-date records August–February and March 20; weather and slot restrictions
- [x] Conditional homework, dungeon-clear, December and investigation availability; skip non-regular playable dates on standard route
- [x] 68 target-rank choice sets across eight links, next-rank reveal, friendship/romance branches, stat gates
- [x] 101 simulated regression checks; existing save key and GitHub Pages hosting preserved
- [ ] Verify actual Pages deployment and real devices; continue full dialogue and early-month schedule audit

## v0.5.7 — Calendar usability and date recovery
- [x] Mobile-friendly timeline with weather, events and time-slot summaries
- [x] Nearby dates on Today; safe May landmarks visible without future-dialogue reveal
- [x] Month jumping and separate date preview; explicit confirmation to change tracked date
- [x] Preserve local save format and hide future dialogue unless requested
- [x] 108 simulated regression checks passed
- [ ] Verify on real devices and check remaining early-month and later-event source coverage

## v0.5.8 — Visible release label
- [x] App version visible on mobile and desktop
- [x] 111 simulated regression checks passed

## v0.5.9 — Live content coverage
- [x] Today: coverage summary and current-date content gaps
- [x] Separate tracked player progress from missing reference data
- [x] Coverage page with 17 content areas, computed record counts, remaining work and links
- [x] Preserve existing local save; cache coverage module offline
- [x] 125 simulated regression checks passed
- [ ] Verify on real devices; no new game facts added and earlier dataset accuracy still requires review

## v0.6.0 — Spoiler zones and book collection
- [x] Mask calendar details more than seven in-game days ahead; explicit reveal and reset on month navigation
- [x] Warn before far-ahead tracked-date changes, external guides, boss mechanics and future answer/level browsing
- [x] 32-book catalog, prices, chapters, acquisition conditions, home shopping/reading radar
- [x] 137 simulated regression checks passed; unchanged save key
- [ ] Real-device validation; audit remaining spoiler paths, source disagreements and other content gaps
- [ ] Full Persona compendium, skill cards, equipment and material drops remain pending

## v0.6.1 — Compact mobile dashboard
- [x] Five dashboard sections: Today, Plan, Battle, Collect, Guide; compact date controls and status strip
- [x] Prioritize current-day answers and important alerts; expand long planning details only when needed
- [x] Velvet Room tabs: Roster, Builds, Fusion, Levels; recipe shortcuts open Fusion directly
- [x] Preserve manual tracking, spoiler filters and local save key; 149 simulated regression checks passed
- [ ] Real phone and desktop layout verification; future compact calendar and combat improvements

## Historical next milestone — Complete daily calendar (v0.6.1)
- [ ] Every date: free/restricted time, invitations, activities, availability, weather where known, fridge, shopping, fusion forecast and deadlines
- [ ] Cross-link relevant answers, quest radar, books and special opportunities
- [ ] Distinguish unknown from unavailable and conditional events

## v0.5.3 — Social links
- [ ] All arcs: unlocks, requirements, availability, ranks, dialogue choices, romance/friendship, rank-up rewards
- [ ] Track readiness manually and show matching Arcana Personas
- [ ] Spoiler-gated story decisions and deadline warnings

## v0.5.4 — TV World
- [ ] Full dungeon, floor, Shadow, affinity, drop and boss data; validate against Golden
- [ ] Recommended levels, party, Persona coverage, supplies and combat preparation
- [ ] Farming mode, quest-material cross-links, equipment unlocks

## v0.5.5 — Daily-life reference
- [ ] Books, jobs, activities, shopping, weapons/armor/accessories, consumables and materials
- [ ] Fishing, gardening, bugs, cinema, scooter, achievements and Shuffle Time
- [ ] Do-not-sell warnings and unlock conditions

## v0.6 — Complete Velvet Room
- [ ] Verify upstream dataset licenses and source provenance before importing
- [ ] Full compendium, skill data, natural learners, skill cards and acquisition
- [ ] Forward, reverse, special and triangle fusion, skill-specific chains
- [ ] Eight-slot build planner, roster coverage and skill replacement suggestions
- [ ] Favorite-safe fusion and compendium tracking

## v0.7–0.8 — Personalization and sync
- [ ] Customizable dashboard; smarter daily planner
- [ ] Multiple playthrough profiles and explicit migration/backup
- [ ] Optional authenticated cross-device synchronization with offline conflict handling
- [ ] Progress-aware spoiler filters (no future story reveals by default)

## v0.9–1.0 — Design and quality
- [ ] P4G-inspired original visual identity, elemental icons and accessible colors
- [ ] Mobile-first combat interface, responsive tables and dark mode
- [ ] Keyboard, screen reader, contrast, touch and offline tests
- [ ] Document sources, coverage limits and changelog

## Development workflow
Use feature branches and pull requests. Keep production on main. Use GitHub Pages from main; test on a phone and desktop. Do not initiate Netlify deployments. Preserve local saves and offer export before migrations. Keep repository and visitor access settings private unless the owner requests otherwise. Avoid claiming full game-data coverage until verified.


## v0.6.2 — May 23 focus and Bathhouse floor loot
- [x] Add collapsible floor-by-floor dungeon Shadow, rainy-day spawn, chest and rare-chest index for floors 1–10
- [x] Add floor guide to Combat when that dungeon is selected
- [x] Add the 10-floor dataset to offline service-worker cache
- [x] Surface Bathhouse floor coverage in the live coverage audit
- [x] Refresh visible app version to v0.6.2
- [ ] Verify on a real iPhone and desktop browser; inspect all floor details against in-game chests and spawns
- [ ] Extend exact daily calendar availability for May–June and verify Social Link day/time exceptions
- [ ] Audit all dungeon material drops and connect quest-material needs to enemy floors


## 2026-11-28 — Persona research specification (planning only)
- [x] Confirm product scope: Persona 4 Golden only; all 226 individual forms (205 standalone + 21 party forms) in the long-term catalogue
- [x] Confirm progression context: guide begins May 23; initial Persona recommendation range is base levels 22–30
- [x] Keep personal difficulty, roster and rescue progress in the local save only; do not publish it in the roadmap
- [x] Confirm normal two-Persona and fixed special fusion; Triangle Spread deferred
- [x] Confirm searchable index plus detailed profiles; all valid recipes shown, practical/accessibly obtainable recipes highlighted
- [x] Define Persona, skill, inheritance, fusion, availability, spoiler, recommendation and provenance requirements
- [x] Add PERSONA_RESEARCH_SPEC.md with data model, source standards, phases and acceptance criteria
- [ ] Verify and populate the canonical 205-Persona index
- [ ] Research complete level 22–30 profiles and required lower-level fusion ingredients
- [ ] Cross-check all normal recipes and fixed special fusion recipes
- [ ] Build field-level availability and spoiler metadata
- [ ] Implement the searchable index, profile pages and practical recipe filters after data review
- [ ] Add fusion, spoiler, save-compatibility and regression tests

Planning note: current app data is a small curated starter set (9 Persona index entries and limited recipe/skill coaching), not the complete compendium. No website UI, save schema or game data was changed in this planning update.


## 2026-11-28 — Persona index functionality (first data slice)
- [x] Add a normalized local data file for 20 Persona 4 Golden records with base levels 22–30
- [x] Include Arcana, five base stats, seven affinity categories, known dungeon locations and per-record source IDs
- [x] Add a searchable/filterable Index tab with selectable Persona profiles
- [x] Hide later-dungeon records by default and require explicit future-content reveal
- [x] Add the new data file to offline service-worker cache
- [x] Update live coverage counts and regression smoke-test expectations
- [ ] Add complete lower-level fusion-ingredient records and the canonical 205-Persona index
- [ ] Transcribe/cross-check natural skill progression and inheritance for the level 22–30 slice
- [ ] Add complete normal and fixed-special recipes, fusion validation and detailed availability gates
- [x] Run mocked-browser regression suite (152/152 checks passed)
- [ ] Real desktop/iPhone/offline checks

Implementation note: this is a functioning first searchable slice, not a claim of complete compendium coverage. Unknown skill and recipe fields remain unfilled rather than guessed. The full mocked-browser regression suite now passes 152/152 checks, including the new Persona index count, default spoiler gate, reveal state and profile rendering. The suite also exposed and fixed a future-answer preview leak. Real-device checks have not yet been run.


## 2026-11-28 — May 23–31 day/night calendar (v0.6.5)
- [x] Add a dedicated May 23–31 data index with morning / afternoon / evening weather and free-time status
- [x] Separate daytime and nighttime Social Link / interaction candidates
- [x] Index one-off interactions: Quest 18, job postings, boxed lunches, classroom answer, conditional day-off invitation, Witch Detective book opportunity, TV Shopping and fridge event
- [x] Include relevant fusion forecasts and prerequisites
- [x] Mark conditional events, job gates, rescue prerequisites and schedule uncertainty
- [x] Add selected-date daybook detail and May overview to the Calendar page
- [x] Preserve the seven-day future spoiler gate and local save format
- [x] Add the data file to the offline cache and coverage audit
- [x] Register source caveats and cross-checks in SOURCES.md
- [x] Run the repository smoke-test logic in a mocked browser / file-system harness (164/164 checks passed)
- [ ] Run the Node smoke suite locally and verify on real iPhone / desktop / offline
- [ ] Continue auditing exact day-by-day NPC availability against in-game checks; schedule tables differ and can depend on job / dungeon / rank state

Implementation note: the May 23–31 activity index is now a functioning first detailed calendar slice. Social Link lists are explicitly labelled schedule candidates, not guaranteed spawns. The May 24 and May 31 cooking events and May 29 special invitation remain conditional on the relevant rescue prerequisite. The app does not infer the user's personal progress from the date. No save migration was introduced.


## 2026-11-28 — May calendar verification audit (v0.6.6)
- [x] Add per-date verification metadata for all nine May 23–31 records
- [x] Display weather / fixed-event confidence separately from Social Link candidate confidence
- [x] Explicitly label date-specific Social Link lists as under review, not guaranteed appearances
- [x] Correct the May 24 timeline anchor and distinguish the separate May 29 invitation opportunities
- [x] Refresh offline cache and add regression checks for the audit layer
- [ ] Complete exact Arcana-to-character/day-night matrix reconciliation and in-game spot checks
- [ ] Run the Node smoke suite locally and verify the updated calendar on a real iPhone, desktop and offline

Implementation note: this update improves provenance and makes uncertainty visible. It does not claim that the May date-specific Social Link matrix is fully reconciled. No save migration or story content was added; the existing seven-day spoiler gate remains unchanged.


## 2026-11-29 — May day/night schedule reconciliation (v0.6.7)
- [x] Reconcile May 23–31 candidate lists against the Golden calendar, Zoel walkthrough and TenSquare3 social-activities breakdown
- [x] Separate optional evening hangouts from regular Social Link availability in the daybook UI
- [x] Remove duplicated / weakly supported day-night placements and clarify rank-dependent timing
- [x] Preserve the May 24 Sun-club schedule disagreement as a review candidate
- [x] Keep the May 29 Strength-linked optional event distinct from the separate rescue-gated special invite
- [x] Update provenance, cache version and regression expectations
- [ ] Verify remaining schedule discrepancies in-game, especially conditional / rank-dependent appearances
- [ ] Run the Node smoke suite locally and verify on a real iPhone, desktop and offline

Implementation note: the schedule is now source-supported, not fully cross-checked. Sources disagree on some daily appearances and invitation wording. No save migration or future story content was added; the seven-day spoiler boundary remains unchanged.


## v0.6.8 — June–July day/night daybook (2026-11-28)
- [x] Add June 1–30 daybook records with three-slot weather, day/night restrictions, date notes and verification metadata
- [x] Add July 1–31 daybook records with three-slot weather, exam/fixed-event restrictions and conditional dungeon-clear evenings
- [x] Integrate June and July monthly overviews and selected-date detail into the Calendar UI
- [x] Add daytime and nighttime candidate sections using the existing Social Link directory and date-aware slot checks
- [x] Add 14 June and 14 July fusion forecasts, plus date-specific deadline / missable reminders where identified
- [x] Index 7 June and 8 July optional evening hangout route examples separately from regular Social Link availability
- [x] Index June 12 / July 3 phone invitations, July 3 / July 17 day-off invites, July 15 trigger, July 2 date discrepancy and July 16 optional outing
- [ ] Finish exact date-specific Social Link matrix reconciliation against the guidebook-derived calendar and daily route walkthroughs
- [x] Preserve the seven-day future-detail spoiler boundary and existing May 23–31 daybook
- [x] Update shared June schedule and weather lookup; retain July conditional slot logic
- [x] Add June/July coverage counts, regression assertions, source notes and offline assets
- [x] Update the public README and AI working README; require a fresh continuation prompt after every GitHub update
- [x] Add GitHub Actions Node 22 smoke workflow for pull requests and feature-branch pushes
- [ ] Confirm the native Node smoke workflow passes on the latest PR head
- [ ] Verify the daybook on a real iPhone, desktop browser and offline after the PR is merged
- [x] Resolve the June 25 weather label by aligning detailed three-slot data with the legacy afternoon/evening storm values
- [ ] In-game verify the July 12 evening weather disagreement and conditional invitations / availability

Implementation note: the daybook contains 61 new daily records, 28 fusion forecast entries, and date-specific deadline / missable reminders. Day/night candidates are generated from the existing weekly Social Link directory and date-aware restrictions; they are not a full transcription of every cell in the published date-specific matrix and are not guaranteed NPC appearances. Optional evening hangouts are separately indexed for 7 June and 8 July route dates, but they are not an exhaustive list of every possible invitation. Phone and special day-off invitations are recorded separately. Source confidence remains distinct from in-game verification. No save migration was introduced.


## v0.6.8 follow-up — June–July optional activities and verification (2026-11-28)
- [x] Add seven June and eight July optional evening hangout route records, separate from regular Social Link candidates
- [x] Add date-specific phone invitations, special day-off invitations, the room-entry trigger, and an optional movie outing
- [x] Document the July 2 weekday/date discrepancy without presenting it as a confirmed invite date
- [x] Reconcile June 25 weather: detailed sources agree on morning rain and afternoon/evening storm
- [x] Retain the July 12 evening disagreement between the Golden calendar / two-slot weather table and one monthly walkthrough
- [x] Use Arcana-only labels and generic daily / timeline notes across the June/July Calendar view to avoid exposing unconfirmed identities
- [x] Repair smoke-test harness exports and stale v0.6.7 / coverage-count assertions; add activity and invitation regression checks
- [x] Add a GitHub Actions Node 22 smoke workflow. GitHub Pages remains the only intended production host; a pre-existing external Netlify GitHub App still auto-posts preview checks and must be disconnected by the repository owner to stop them.
- [ ] Complete the full date-specific Social Link availability matrix reconciliation; source tables disagree and are not in-game verified
- [x] Confirm native Node workflow passes on the latest PR head (Node v22.23.5; 204/204 checks)
- [ ] Verify July 12 evening weather and remaining conditional events in-game
- [ ] Perform real iPhone, desktop, offline and GitHub Pages visual checks after merge

Implementation note: this follow-up adds source-route examples, not guaranteed appearances. June 25 is no longer labelled disputed; July 12 retains an explicit evening disagreement. No save key, save schema, JSON backup format, user progress, or seven-day spoiler boundary changed.


## v0.6.9 — Project-wide spoiler protection (historical intermediate; superseded by v0.7.2)

- [x] Central rendered-output guard masks unconfirmed identities across dashboard, Plan, Social Links, Calendar, search, combat, boss, Persona, missables and source views.
- [x] Keep Arcana categories visible while masking individual identities; preserve identities explicitly confirmed by the player.
- [x] Add an encounter-confirmation control using the existing local `reveal` object; no new top-level save field, storage key, or backup format.
- [x] Treat manually tracked Social Link ranks, roster entries and Seen flags as explicit player confirmations.
- [x] Disable external links whose destinations contain an unconfirmed identity.
- [x] Gate boss tactics and later-area access behind explicit reached-area flags; hide enemy details until marked Seen.
- [x] Default Bathhouse floor details to hidden until `done.bathhouseFloorReached` is explicitly set; mask individual enemy names until Seen.
- [x] Keep the seven-day future-detail boundary independent from identity confirmations.
- [x] Finish the expanded project-wide rendered-screen regression suite and confirm native GitHub Actions passes on the merged main branch.
- [x] Audit the primary UI routes, documentation, examples and test fixtures for identity leakage; the raw public repository source remains inspectable and is not encrypted by the UI guard.
- [ ] Perform real iPhone, desktop browser, offline, and live GitHub Pages visual checks.

## Historical next-research snapshot — final June/July QA before August/September

- [x] Re-read all 30 June and 31 July daytime/nighttime candidate arrays against the corresponding Neoseeker daily walkthrough sections; no Arcana-label transcription correction was identified in this pass.
- [x] Cross-check the seven June and eight July optional evening-hangout dates against TenSquare3's published route index.
- [x] Cross-check the June 11 → June 12 phone trigger against Zoel's day-by-day guide; keep July 2 → July 3 and July 15 → July 17 triggers separate from their event dates.
- [x] Document the distinct scope and known alignment caveats of the community-maintained calendar matrix; do not force it into a one-to-one replacement for walkthrough meeting lists.
- [x] Preserve the June 25 weather reconciliation and the unresolved July 12 evening disagreement.
- [x] Complete the available source-level reconciliation of daily candidate lists, fixed slot restrictions, study activities, optional hangouts, invitation triggers, and known prerequisite conflicts; keep unresolved route-specific and weather conflicts explicit.
- [ ] In-game verify the July 12 evening-weather disagreement, July 15 invitation rank behavior, exact date-specific appearances, and remaining save-dependent rank/job/dungeon prerequisites where possible. Source review is not in-game confirmation.
- [ ] Only after June/July are accepted as accurate, begin the next paired batch: August and September.


## v0.7.2 — Project-wide spoiler protection and date-specific daily meetings (2026-11-29)

- [x] Add a central rendered-output identity mask across the primary application routes while keeping Arcana categories visible.
- [x] Add explicit identity confirmation in My Save using the existing optional reveal object; preserve the existing save key, top-level schema, and backup format.
- [x] Gate boss and later-area guidance behind explicit reached flags; hide unseen enemy details and prevent hidden affinities from leaking through filters.
- [x] Add external-guide confirmation to the legacy lite page and keep identity-bearing source destinations disabled until confirmation.
- [x] Remove unconfirmed identities and personal progress from public documentation and named test fixtures; add a documentation spoiler regression assertion.
- [x] Expand rendered-screen regression coverage to all primary application sections and all Persona subviews.
- [x] Populate 30 June and 31 July date-specific daytime/nighttime Arcana candidate lists from the Neoseeker daily walkthroughs.
- [x] Add separate July 12–17 study-activity records.
- [x] Gate Bathhouse floor details with a dedicated optional progress value inside the existing done object, defaulting to not reached on older saves; no new top-level save field, storage key, migration, or backup-format change.
- [x] Keep enemy identities within reached Bathhouse floors masked until their existing Seen confirmation is set.
- [x] Reconcile phone invitation triggers on June 11, July 2, and July 15 with accepted activities on June 12, July 3, and July 17; keep day-off interactions separate.
- [x] Preserve optional outings and room-entry invitation triggers as distinct records.
- [x] Update Plan, Calendar, and Social Links views to distinguish daily walkthrough candidates from weekly schedule estimates.
- [x] Add Neoseeker and GameFAQs daily walkthrough provenance and document the apparent alignment/data anomaly in the community-maintained calendar matrix.
- [x] Update live coverage counts, README, AI working handoff, SOURCES, and offline data references.
- [x] Native GitHub Actions smoke suite on main: 268/268 checks passed in run 46228486602, job 141238756106, Node v22.23.5.
- [x] Merge PR #21 by squash into main: `49c92b13fd80a870c1b799816ec5ad5ff40e943a`.
- [x] GitHub Pages build/deployment run 46228486132 completed successfully (build job 141238757445; deploy job 141238795986). Live visual inspection remains outstanding.
- [ ] Continue date-by-date review of rank, job, weather, invitation, dungeon-clear, and fixed-event prerequisites; source lists remain conditional, not guaranteed.
- [ ] Verify remaining optional hangout and invitation discrepancies in-game where possible.
- [ ] Real iPhone, desktop browser, offline, and live GitHub Pages visual checks remain outstanding.

Implementation note: this update adds date-specific guide-listed candidate arrays, not a guarantee of NPC appearance or rank-up. The daily candidate source is a human-authored walkthrough; the community calendar matrix has at least one apparent alignment/data anomaly and is not treated as definitive where it conflicts. The Social Link directory retains weekly estimates and special-access notes separately. The project remains static/public, so UI masking is not encryption. `done.bathhouseFloorReached` is an optional nested value in the existing `done` object, defaults to 0 (not reached) on older saves, and does not add a top-level save field, storage key, migration, or backup-format change.


## 2026-11-29 — June/July source QA and paired calendar policy (documentation and regression follow-up)

- [x] Re-read the 30 June and 31 July date-specific daytime/nighttime Arcana candidate lists against the Neoseeker monthly daily-walkthrough sections.
- [x] Confirm that the seven June and eight July optional evening-hangout date keys match the TenSquare3 Social Activities Breakdown route index. These remain route examples, not guaranteed appearances.
- [x] Cross-check the June 11 phone trigger for the June 12 activity against Zoel's GameFAQs day-by-day guide.
- [x] Keep the July 2 phone trigger / July 3 activity and July 15 room-entry phone trigger / July 17 group activity as separate records. Preserve the July 2 weekday discrepancy in the TenSquare3 day-off index.
- [x] Clarify that the Golden calendar availability matrix and walkthrough Daytime/Night Meetings lists have different scopes and cannot be treated as identical datasets. The matrix itself warns that it is guidebook-derived and needs research.
- [x] Keep June 25 weather reconciled and July 12 evening weather disputed.
- [x] Add regression checks for all 61 daily candidate arrays: Arcana-only labels, Neoseeker provenance, no duplicate Arcana entries, and exact optional-hangout date sets.
- [x] Native GitHub Actions Node 22 smoke suite on PR #22 head `7ff8c1994e6bdfcd9c86093b4da4f1e6a9c6a72b`: **272/272 passed** (run `46229156330`, job `141240839565`). This Roadmap-only sync advances the PR head; recheck CI on the new head.
- [ ] Finish date-by-date rank/job/weather/fixed-event/dungeon-clear prerequisite review and in-game confirmation where possible.
- [ ] Complete real iPhone, desktop, offline and live visual QA.
- [ ] Do not begin August/September until June/July are source-reviewed, any available in-game checks are completed, and the user confirms the pair is accurate.

### Planned remaining calendar pairs

1. August + September
2. October + November
3. December + January
4. February + March

Each pair must be researched, tested, and accepted before starting the next. This sequence is a planning rule, not permission to bypass the June/July verification gate.


## v0.7.3 — June/July study and invitation source reconciliation (2026-11-29)

- [x] Add the July 11 fixed group-study event while preserving the story-occupied daytime free-time restriction.
- [x] Cross-check July 12–17 study opportunities against the Neoseeker date-by-date walkthrough and supporting GameFAQs references.
- [x] Clarify that the July 17 group-study and day-off invitation records describe the same conditional event, not two separate time slots.
- [x] Add the July 17 missable-book reminder to the date-specific missables.
- [x] Preserve the July 15 phone trigger as conditional; document that published rank thresholds differ by Strength club route and source instead of enforcing one universal threshold.
- [x] Record the July 16 guidebook-matrix Study marker discrepancy without adding an uncorroborated candidate to the walkthrough-supported list.
- [x] Keep the July 12 evening-weather disagreement and July 2 weekday discrepancy visible.
- [x] Bump the app label to v0.7.3 and the service-worker cache key to `inaba-web-v073-july-study-invitation-qa-1` so updated static data is not served from the old cache.
- [x] Add regression assertions for the July 11 fixed study, route-specific July 15 invitation caveat, and the single July 17 group-study/day-off event.
- [x] Native GitHub Actions Node 22.23.5 smoke suite: 276/276 passed on PR #22 head `b32c69e287ecb7c38d4a0f86f48dde3d811e2431` (run `46231138497`, job `141246968283`).
- [x] Squash-merge PR #22 into `main`: `de8f753408c65ac8b6adc24f382502c2e658c5ae`.
- [x] Post-merge main-branch smoke suite: 276/276 passed (run `46231518468`, job `141248159896`).
- [x] GitHub Pages deployment run `46231518478` completed successfully (build job `141248162948`, report-build-status job `141248196673`, deploy job `141248196798`). Live visual inspection remains outstanding.
- [ ] Complete real in-game checks for invitation eligibility, date-specific availability, and disputed weather. Do not claim the June/July calendar is in-game confirmed.
- [ ] Complete real iPhone, desktop browser, offline, and live GitHub Pages visual checks.
- [ ] Wait for the user to accept June/July before starting August + September.

Implementation note: this update corrects and clarifies static July daybook data only. It does not change application logic, local-storage keys, the save schema, JSON backup format, or user progress. GitHub Pages remains the only production host. PR #22 was merged by explicit user request as `de8f753408c65ac8b6adc24f382502c2e658c5ae`; its successful smoke test is not itself proof of deployment or in-game verification.


## 2026-11-29 — PR #22 merged and v0.7.3 published to main

- [x] User explicitly requested the live update; squash-merged PR #22 into `main` as `de8f753408c65ac8b6adc24f382502c2e658c5ae`.
- [x] Confirmed post-merge Node v22.23.5 smoke suite: 276/276 passed (run `46231518468`, job `141248159896`).
- [x] Verify GitHub Pages deployment run `46231518478`: build, status-report, and deploy jobs all completed successfully. Live visual inspection remains outstanding.
- [ ] Real iPhone, desktop browser, offline, and visual checks remain outstanding.
- [ ] June/July in-game verification and user acceptance remain outstanding; August + September must not start before acceptance.


## 2026-11-29 — User playthrough checkpoint and verification workflow

- Latest user-confirmed in-game date: **May 23, 2011**. Do not infer encounters, ranks, unlocks, dungeon progress, or event completion from this date.
- User reports the live site works and has tested it on mobile. Desktop and offline checks have not been reported as completed; they are not blockers for accuracy-focused research.
- Current priority is game accuracy, not asking the user to inspect screenshots, code, or repository details. The user is not expected to run commands or perform technical QA; the assistant handles research, implementation, automated testing, documentation, and PR preparation.
- June/July source QA is complete to the documented scope, but source review is not in-game confirmation. Since the current playthrough checkpoint is May 23, June/July in-game observations are not yet available in this playthrough.
- Continue investigating all facts that can be established from reliable sources and cross-checks. Keep unavailable in-game checks explicitly unresolved rather than guessing or treating them as confirmed.
- June/July still require the user's explicit accuracy acceptance before August + September begins. No calendar expansion is authorized by this checkpoint update.



## 2026-11-29 — PR #23 merged: playthrough checkpoint and workflow

- [x] Merge PR [#23](https://github.com/smudge3000/p0gger0n1/pull/23), **Record May 23 playthrough checkpoint and accuracy-first workflow**, into `main`.
- [x] Confirm squash merge commit: `6b7aa9d69434ca977772c51722186cea9237d71f`.
- [x] Record the latest confirmed in-game date as May 23, 2011, without inferring any additional progress.
- [x] Record that the user reports the live site works and has tested it on mobile; desktop/offline checks are not tasks for the user.
- [x] Record the user's preference for autonomous technical work and game-accuracy-first research.
- [x] Confirm PR-head Node v22.23.5 smoke suite: 276/276 passed (run `46232808507`, job `141252164101`).
- [x] Sync the post-merge state into README.md, AI_WORKING_README.md, and this roadmap.
- [x] Confirm this PR was documentation-only. App version remains v0.7.3; service-worker cache remains `inaba-web-v073-july-study-invitation-qa-1`; no calendar data or application code changed.
- [ ] No new Pages deployment or visual inspection is claimed for this documentation-only change. The user reports that the live app works on mobile.
- [ ] June/July in-game verification and user acceptance remain outstanding. Do not start August + September until the user explicitly accepts June/July accuracy.



## 2026-11-29 — June/July prerequisite and route-condition research follow-up

- [x] Re-check the July 15 phone trigger and July 17 conditional event against the older day-by-day walkthrough, the newer optional-events tables, an independent full walkthrough, and a trophy guide.
- [x] Record that the published rank gates conflict: one older route walkthrough reports a rank 3–4 window; the newer optional-events tables report different conditions for the two club variants; two other references independently report a rank 5–6 exclusion for one variant. Do not encode a universal threshold.
- [x] Clarify that a matching-Arcana Persona increases relationship points; it is not itself proof of schedule availability or a required unlock for an ordinary meeting.
- [x] Re-document the Golden calendar matrix semantics: Varies and Ride depend on current-dungeon completion; Phone 1 refusal can remove that day's link activity; weather, school holidays, jobs, rank, story state, and prior daytime events can change availability.
- [x] Reconfirm the July 12 weather split: the detailed Golden calendar and TenSquare3 forecast support an afternoon storm and cloudy evening, while the SAMURAI GAMERS monthly walkthrough lists evening rain. Keep the current two-source value provisional and retain the disagreement.
- [x] Keep Neoseeker date-specific Daytime/Night Meetings candidates separate from Zoel's general day-by-day availability lists and the guidebook-derived matrix. Their scopes are not interchangeable, and none is a guaranteed roster.
- [ ] Complete the exact date-by-date prerequisite map for all June/July candidates, including job acceptance, rank windows, unlock conditions, story restrictions, and dungeon-clear exceptions where sources can establish them.
- [ ] Resolve July 12 evening weather and July 15 route-specific eligibility in game if/when the playthrough reaches those dates. The current May 23 checkpoint makes those observations unavailable now.
- [ ] Obtain the user's explicit June/July accuracy acceptance before beginning August + September.

Implementation note: source/documentation research only. No application code, calendar data, save schema, local-storage key, JSON backup format, app version, or service-worker cache changed. Do not claim in-game confirmation or visual QA from these source checks.


### Additional unlock and weekly-schedule cross-check (2026-11-29)

- [x] Cross-check June/July unlock gates for Emperor, Hanged Man, Death, Star, Lovers, Moon, and the three job-based links against the GameFAQs Social Links guide and independent walkthroughs.
- [x] Confirm the job-based gates: Temperance requires two daycare shifts; Devil requires two hospital shifts plus Diligence 3; Tower requires a tutor shift plus Understanding 5. Their weekday and rain rules differ.
- [x] Confirm Moon's Strength-rank and Courage requirements, and distinguish automatic Star/Lovers story progression from free-time availability.
- [x] Compare Strength weekly schedules. Sources disagree on holiday-only days, occasional Wednesdays, and route-specific weekday patterns. Keep the directory's Tuesday/Thursday/Saturday estimate conservative and advisory; do not present it as a complete universal schedule.
- [ ] Resolve the exact first-contact date and activation sequence for Hanged Man. Sources place the introduction on different early-June dates; one optimized walkthrough reaches Rank 1 on June 29 after earlier flags.
- [ ] Reconcile Strength weekday and holiday exceptions without assuming the user's selected route.
- [ ] Decide whether optional job-completion / club-route progress tracking is needed. Do not add save fields until the backward-compatible nested-state design and spoiler implications are reviewed.

Implementation note: the current Social Links directory displays static unlock requirements and weekly estimates. The status helper checks some rank/stat gates, dates, weather, and weekday patterns, but does not verify completed job shifts, selected Strength/Sun route, multi-contact introduction flags, or every current-dungeon prerequisite. Keep its output advisory and do not label an estimated candidate as guaranteed available.

## 2026-11-29 — June/July source-reconciliation closure and v0.7.4 availability correction

### Source research completed to the available evidence

- [x] Reconcile the source roles for all 61 June/July date-specific candidate arrays: Neoseeker remains the provenance for the indexed daytime/nighttime lists; Zoel and the guidebook-derived Golden calendar remain separate cross-checks with different scopes. Do not union their entries or call the arrays exhaustive.
- [x] Reconcile fixed story-occupied periods, exams, school camp, the July 11 fixed group-study event, July 12–17 study opportunities, and the trigger-date/event-date distinction for the three indexed invitations.
- [x] Document the early-June multi-contact activation discrepancy: source walkthroughs place the introduction sequence across different early-June dates, while the guidebook-derived matrix labels a later June unlock date. The sequence requires three contacts and Understanding Rank 3; no single universal first-rank date is safe to encode.
- [x] Document the July 26–August 31 school-break restriction for Strength, Moon, and Hanged Man, and July 27–August 31 for Sun. Preserve the July 26 source-listed Sun opportunity. This is a schedule rule only; no August calendar records have been added.
- [x] Correct the Social Links weekly helper to label Strength, Moon, and Hanged Man as blocked from July 26, and Sun from July 27, during school break, include the July 18 public-holiday exception for Death, and label conditional dungeon-clear slots as conditional rather than simply possible.
- [x] Keep the July 15 invitation rank threshold route-specific and unresolved; do not add a universal rank gate.
- [x] Keep July 12 evening weather provisional: the Golden calendar and TenSquare3 support cloudy evening; SAMURAI GAMERS lists rain.
- [x] Add regression tests for the summer-break dates and September 1 boundary, July 26 exception, July 18 holiday exception, and conditional dungeon-clear slot.
- [x] Update app version to v0.7.4 and service-worker cache key to inaba-web-v074-june-july-availability-gates-1.

### Limits that cannot be closed from the current playthrough or public sources

- [ ] July 12 evening weather: no decisive independent evidence resolves the one-source disagreement; in-game check unavailable at the May 23 checkpoint.
- [ ] July 15 invitation eligibility: published thresholds differ by Strength club route and source; route choice is unknown and the exact gate needs in-game observation.
- [ ] Early-June multi-contact activation: source descriptions differ on first-contact / first-rank timing; preserve the sequence and avoid a universal single-date assertion.
- [ ] Exact date-specific rank-up outcomes: depend on the user's current rank, relationship-point total, prior dialogue choices, matching Persona, and route/save history. These cannot be reconstructed from a date alone.
- [ ] Job-based link availability: the save does not track completed shifts or job acceptance. Requirements remain visible as advisory notes, not verified state.
- [ ] Club-route-specific weekly availability: the selected route is not recorded. Keep Strength/Sun weekday estimates conservative and route-neutral.
- [ ] Dungeon-clear and other invitation conditions: the save does not track every relevant prerequisite; retain conditional labels.
- [ ] In-game verification: the user's latest confirmed checkpoint remains May 23, 2011. Do not ask them to verify future June/July dates before reaching them.

June/July are now source-reconciled as far as published evidence permits, not fully in-game confirmed. The next calendar pair remains blocked until the user explicitly accepts this documented accuracy level.

Implementation note: the v0.7.4 change is limited to weekly availability-status logic and tests. No date-specific candidate arrays, local-storage keys, save schema, JSON backup format, personal progress, or August/September calendar records were changed.

## 2026-11-29 — Lightweight May source comparison and guide policy

- [x] Establish Neoseeker as the default route-oriented day-by-day guide and Zoel/GameFAQs as a distinct second opinion.
- [x] Keep guide candidate lists separate; no automatic union and no guaranteed-appearance claims.
- [x] Record May 23–31 source disagreements, conditional job/invitation gates and in-game check notes using generic Arcana labels.
- [x] Surface the two preferred walkthrough options in the Sources screen with spoiler cautions.
- [x] Preserve the Golden calendar as supporting evidence for weather, fixed events and its separate availability matrix; retain SAMURAI GAMERS as a compact supplementary cross-check.
- [x] Add regression coverage for May source labels and Sources-screen links.
- [ ] User acceptance of the source-reviewed June/July pair remains required before August/September work.

Implementation note: May's existing activities and candidate lists are preserved. The new date notes describe evidence status and uncertainty, not confirmed NPC appearances or the user's save state. The May review is source comparison, not in-game verification.


## 2026-11-29 — August/September daybook expansion

- [x] Review Neoseeker August and September day-by-day candidate lists without silently merging Zoel's distinct chronological notes.
- [x] Index 31 August and 30 September dates with three-period weather, daytime/nighttime Arcana candidates, free-time restrictions and date-specific notes.
- [x] Preserve the August 15–19 summer-school/work branch and the August 23–29 homework branch as conditional routes.
- [x] Document the August 21 one-time book route disagreement and August 25 scooter-appearance caveat.
- [x] Preserve September school-trip, investigation, public-holiday, quest, invitation and dungeon-clear restrictions.
- [x] Record August and September weather disagreements between Zoel and the Golden calendar without over-reconciling minor differences.
- [x] Integrate both months into Calendar overview and selected-date detail; preserve the seven-day future-detail boundary and generic Arcana labels.
- [x] Update the service-worker cache, coverage audit and regression tests.
- [ ] Complete the project-wide May–September audit, merge authorization and GitHub Pages deployment verification.
- [ ] User acceptance of August/September remains required before October/November.

Implementation note: August/September are source-reviewed, not in-game-confirmed. The latest confirmed checkpoint remains May 23, 2011. Do not infer any encounter, rank or story progression from the calendar.

## 2026-11-29 — Spoiler-safe cumulative calendar accuracy workflow

- [x] Establish that the user must not be asked to inspect calendar pages, screenshots, or datebook entries for accuracy because doing so may reveal spoilers.
- [x] Assign source research, transcription checks, prerequisite audits, cumulative consistency review, implementation QA, and regression testing to the assistant.
- [x] Require a cumulative audit after every two-month pair, covering every indexed date from May 23, 2011 through the end of the newly completed pair.
- [x] Require review of day/night candidate lists and provenance, weather, fixed events, date alignment, prerequisites, rank/route/job/club conditions, invitations, dungeon-clear gates, quests, deadlines, missables, optional interactions, time-slot restrictions, cross-month transitions, spoiler masking, and the seven-day future-detail boundary.
- [x] Require corrections to be made in the original month when a demonstrable error is found, with regression tests and source/confidence notes.
- [x] Keep source disagreements distinct and proportional: investigate material differences affecting deadlines, missables, unlocks, prerequisites, or major planning decisions; otherwise document the disagreement without forcing false certainty.
- [x] Clarify that source review, in-game confirmation, automated testing, and user-reported site behavior are separate evidence categories.
- [ ] October + November: next pair, pending explicit user authorization.
- [ ] Continue cumulative audit after each later pair: May–January after December/January; May–March after February/March.
- [ ] In-game checks remain optional observations only when the user naturally reaches the relevant date; never ask them to inspect future content.

Current detailed datebook coverage is May 23–September 30, 2011. June/July acceptance was provided. August/September are source-reviewed and indexed, not in-game-confirmed. This is a documentation/workflow update only; app version, calendar data, save schema, and service-worker cache are unchanged.


## October + November expansion and cumulative audit (2026-11-29)

- [x] Add the October day/night datebook (31 dates).
- [x] Add the November day/night datebook (30 dates).
- [x] Preserve Neoseeker candidate lists separately from Zoel chronology and the Golden calendar matrix.
- [x] Add three-period weather, day/night time-slot labels, fixed-event notes, invitations, route requirements, deadlines and missable reminders.
- [x] Audit the full May 23–November 30 datebook for date count, weekday alignment, duplicate candidates, weather shape, source labels and identity-safe candidate rendering.
- [x] Correct Quest 46's duplicated October 12 mention; keep its September 28 availability.
- [x] Correct the tracker dates for Quests 48–50, 51–52 and 53 using quest-specific sources while retaining Golden matrix/Neoseeker differences.
- [x] Correct Quest 54's tracker date to November 1 and preserve the November 3 / tentative November 6? reports.
- [x] Reconcile disputed prerequisites for Quests 55, 56 and 58; use the stronger multi-source cross-check and show the disagreement in the quest details.
- [x] Correct Quest 57's reward to Assault Signal based on the item reference and multiple quest sources; preserve the Fire Signal discrepancy.
- [x] Remove the unsupported extra Quest 43 prerequisite and November 16 expiry from Quest 53; retain Quest 52 as its prerequisite and note the speculative missables-source caveat.
- [x] Add October 31 Justice and November 16 quest-cutoff reminders to the deadline list.
- [x] Keep October/November future details behind the existing seven-day spoiler gate.
- [x] Update offline cache, coverage dashboard, source links, README, AI working instructions, roadmap and regression tests.
- [ ] December + January: next pair, pending explicit user authorization.
- [ ] Continue cumulative audit after each future pair.

The datebook now contains 192 dates from May 23 through November 30. October/November are source-reviewed, not in-game-confirmed. User-facing calendar pages must never be sent to the user for accuracy review. This pair is not merged or published until the user explicitly authorizes that step.


### October/November validation result

- [x] JavaScript syntax and structural validation passed.
- [x] GitHub Actions run 46288477317 passed **350/350 smoke tests** on code/test head 443b2ec393af29fded3845215843018460b51ab3. The later 39aeef3 handoff-note commit changed documentation only.
- [x] PR #26 updated with the full October/November scope and remains open/unmerged pending explicit approval.
- [ ] GitHub Pages deployment verification, only after an authorized merge.


## PR #26 publication record (2026-11-29)

- [x] PR #26 merged into `main` as `8c3b630f7f7178dcace2d175a479175b1dd47f46`.
- [x] Updated branch smoke suite passed 350/350 checks (run 46290883763).
- [x] Post-merge main smoke suite passed (run 46290963470).
- [x] GitHub Pages build and deploy jobs completed successfully (run 46290962813).
- [ ] Independent live-site visual inspection was not available during this session; do not claim a real browser/device check.
- App version remains v0.7.7; service-worker cache remains `inaba-web-v077-october-november-daybooks-1` because this release's Persona-priority work was documentation-only.


## Historical snapshot — Daily-life Quick Reference before PR #28 merge (superseded by published v0.7.9)

- [x] Add a dedicated Quick Reference page under Daily Life navigation and Today shortcuts.
- [x] Consolidate current-date weather, time-slot status, free actions, time-consuming activities, cooking, book radar, shopping links, errands by area, and upcoming reminders.
- [x] Reuse existing weather, slot, answer, book, inventory, location and deadline data rather than creating duplicate datasets.
- [x] Keep no-time-slot actions distinct from activities that spend an afternoon/evening period. Planting/harvesting are distinguished from time-consuming garden maintenance.
- [x] Preserve the seven-day future-detail boundary and the central rendered-output spoiler guard.
- [x] Add Quick Reference regression assertions for navigation, required sections, current weather, date-specific cooking, rainy-day guidance, hidden future details, identity masking, save preservation and version/cache consistency.
- [x] Update the app label to v0.7.8 and service-worker cache to `inaba-web-v078-daily-life-quick-reference-1`.
- [x] Add P4G-specific source provenance for free actions, garden activity, weather guidance and time-consuming activities in SOURCES.md.
- [x] Update README.md and AI_WORKING_README.md in this same PR.
- [x] Feature code/test head `658af112284cde7cb55885cb818e3e5459c4633a` passed **365/365** native Node smoke checks (run `46292262405`). Subsequent commits in this PR are documentation-only; verify the latest PR-head check before merge.
- [ ] Review the final diff for spoiler leakage, accidental save changes and cache/version consistency.
- [ ] Leave PR #28 open until the user explicitly authorizes merging. After an authorized merge, verify the main smoke run and GitHub Pages deployment before calling it live.

Implementation notes and limits:
- The Quick Reference is a navigation/consolidation layer over existing indexed facts, not a complete shopping or item database.
- Full shop stock, TV-shopping offers, vending-machine rotations, all item prices and every gardening item remain outside this scope.
- The feature does not create the fishing/bug-catching tracker or begin Persona research. The next major research milestone remains the complete P4G Persona base-level 1–40 roster/profile/fusion set; fishing/bug-catching remains blocked until that milestone is complete.
- No local-storage key, save schema, stable ID, JSON backup/restore behavior, personal progress, or new top-level save field changes.
- Main remains v0.7.7; v0.7.8 exists only on the open feature branch. No Pages deployment or real-browser visual inspection is claimed.


## 2026-11-29 — Daily Plan redesign (candidate v0.8.1)

The dashboard Plan tab is reorganized into a date-first daily companion using the existing May–November daybook and schedule data. It now presents weekday, weather by indexed time of day, afternoon/evening availability, separate editable plan slots, date-specific events, candidate activities, optional invitations, study opportunities, school/cooking answers, dated books, accepted quest deadlines, missables, fusion forecasts, planning notes and source-confidence details where those records exist.

The redesign distinguishes general guide candidates from the user's personal eligibility and from their own saved task/checklist state. Candidate rows pass through the existing encounter-identity visibility filter; the date itself never confirms an encounter. Character-specific event notes, invitations, locations, quest details and source notes remain filtered. The seven-day future-detail boundary remains unchanged. Missing data is labelled as not indexed rather than interpreted as no activity.

The two existing afternoon/evening plan fields continue to use the same `state.slots[date]` structure. No local-storage key, save schema, stable ID, JSON backup format, roster, inventory or personal progress field is changed. The app label/cache candidate is v0.8.1 / `inaba-web-v081-daily-plan-refresh-1`; main remains v0.7.9 and the candidate is not live. The UI uses existing daybook data; this change does not claim new calendar research or December–January coverage.

- [x] Replace the sparse two-input Plan view with a date-first overview, weather/time-slot summary, separate candidate-aware afternoon/evening editors and grouped daily detail sections.
- [x] Reuse existing May–November daybook, answer, book, quest, milestone and source-confidence records; mark missing data explicitly.
- [x] Preserve encounter confirmation, the seven-day future-detail boundary, existing saved plan fields and save/backup compatibility.
- [x] Add regression coverage for May–November daily-plan rendering, saved-plan/completion preservation, journal writing, missing-information labels, encounter filtering and the seven-day boundary.
- [x] Verify Actions run 46325351644 on application-code checkpoint 0365e563af83cd5a10b2e78eb7100b35c053b14a: 487/487 passed. Latest documentation-synchronized PR #33 checkpoint a5de2092558cdfb05dc0742bdc98b818a370e9e5 also passed 487/487 in run 46326605588.


Daily Plan progress-state details: personal activities are derived from the existing afternoon/evening saved plan slots and their completion checkboxes. Date-stamped notes reuse `state.journal`, with existing deletion controls. Upcoming reminders and quick errands are shown separately from guide candidates. Missing data distinguishes unindexed dates/categories, categories with no entries in the current daybook, and unverified source details. Shop-stock and job-shift coverage is partial. No absence from the index should be read as proof of no opportunity.


## 2026-11-30 — Reconciled checkpoint and next authorized work

- Chat 1 and Chat 2 were reconciled against Git history. The latest pre-refresh development checkpoint was 74d124b03197ec37e3ca6935fc4be876cd7a78e7, a direct child of Chat 1's a5de2092558cdfb05dc0742bdc98b818a370e9e5. The final Chat 2 commit changes only the five synchronized documentation files; the Daily Plan application implementation is retained without duplication.
- GitHub Actions run 46326809312 passed 487/487 on exact pre-refresh HEAD 74d124b03197ec37e3ca6935fc4be876cd7a78e7. This documentation refresh itself requires a new Actions run before it is treated as verified.
- Historical pre-merge checkpoint: PR #33 and PRs #31/#32 were then open. Main was v0.7.9, and the v0.8.1 candidate was not live. PR #33 has since been merged as v0.8.4; see current publication status above.
- Next authorized feature work: polish the Daily Plan for date-first navigation, clear daily priorities, better grouping/collapsible supporting detail and easier mobile scanning; preserve saved afternoon/evening plans, journal, backup compatibility and all spoiler gates; source-audit Social Link answers/availability, highlighting important max-rank priorities and genuine time limits; build clearly labelled recommended protagonist-level pacing and preferred social-stat targets by date/month. Recommendations are not mandatory game mechanics and must state source/confidence.
- The last recorded playthrough checkpoint is May 23, 2011. Ask for the user's current in-game date and protagonist level before personalizing a route or claiming save eligibility. Do not infer encountered characters from date, level or walkthrough expectations.
- Keep the older Persona research sequence intact after this requested progression work: skill-card acquisition, recipe-specific inheritance chains, nine provisional Ailment profiles, four disputed Support profiles, skill-name terminology, 241-versus-240 recipe count, then Triangle Spread. Fishing/bug-catching and December–January calendar research remain unauthorized.


## 2026-11-30 — Daily Plan navigation and scanability polish (candidate v0.8.2)

The Plan view now has its own previous/next date browsing controls and a calendar shortcut. Browsing a date is separate from the tracked save date; it does not advance or overwrite the player's in-game date. A clear return-to-save-date action restores the tracked date. Saved activities and journal notes remain keyed to their original dates. Date previews continue to obey the seven-day future-detail boundary, including weather, time availability, candidate lists, priorities and datebook details.

Activity candidates, study opportunities, invitations and secondary datebook material are grouped into collapsible sections. Date-specific suggested checks are surfaced above the schedule, while source/confidence and missing-information details remain available below. The datebook is reorganized into a selected-date view with events, optional opportunities, answers/books/quests, deadlines, fusion forecast, missables and source/coverage details. Candidate counts are computed only from visible entries so hidden encounter details do not leak through counts.

The candidate app label is v0.8.2 and the service-worker cache key is inaba-web-v082-daily-plan-navigation-1. Existing save compatibility is unchanged: inaba-log-v01, state.slots[date].Afternoon/Evening, state.journal, stable IDs and JSON backup/restore remain intact. No new player-progress fields or migration were introduced. The first post-change run 46329403539 identified two stale test expectations (489 passed, two failed); those assertions were updated without relaxing coverage. GitHub Actions run 46329524703 then passed **491/491** on exact commit f79f67c79f1619c883e305720160fc11922aba4d. The suite is mocked-DOM, not real-device visual QA. This does not add new calendar data or authorize December–January research. No merge or deployment is authorized.


## 2026-11-29 — Social Link and daily progression research

Added `SOCIAL_LINK_PROGRESSION_RESEARCH.md` as the research source for the next implementation session. It covers rank-specific answer cards, Basketball branch/basketball and Music branch/music branches, deadline classes, social-stat milestones and broad boss-level readiness bands. The current save snapshot is contextual only and must not be inserted into default seed data or overwrite local progress.

Next implementation phase: add a normalized source-backed dataset and integrate it into Social Links and Daily Plan. Preserve encounter identity gates, seven-day future-detail boundary, current save schema and all existing date browsing behavior. Add tests for rank answer branch selection, stat requirements, hard vs advisory deadlines, level-range labeling, and hidden future details. No UI or app-code changes are included in this research checkpoint.


## 2026-11-29 — Social Link answer finder stage

- Added a separate source-backed progression reference module; it does not write to `inaba-log-v01` or add save fields.
- Added a Social Link answers page with search across character, Arcana, rank, prompt and answer; the default filter follows each tracked link's next rank.
- Added Basketball and Music branch selection. The alternate sports/cultural branch data is not mixed into the selected branch.
- GameFAQs CP values are displayed as base CP, with the matching Arcana Persona 1.51× multiplier called out separately. Stat-gated top answers remain visible with available alternatives.
- Story progression, quest-based progression, disputed data and unindexed data are labelled instead of fabricated.
- The answer finder does not promise an immediate rank-up and does not expose details beyond the tracked next rank or the independent seven-day future-detail boundary.
- Deadline, stat milestone and protagonist-level reference data are integrated into the collapsible v0.8.4 Daily Plan progression panels.

## Historical pre-merge implementation — Daily Plan progression integration (candidate v0.8.4)

- [x] Audit the staged Social Link deadline, stat milestone and protagonist level reference arrays against the progression research handoff and independent P4G sources.
- [x] Separate four deadline classes: hard continuation cutoff, temporary story lockout with Golden return, conservative completion target and broad final-availability window.
- [x] Remove the unsupported October 31 permanent-missable Justice reminder; the Golden return is represented as a temporary lockout instead.
- [x] Add collapsible Social Link priority/deadline, social-stat milestone and protagonist-level readiness panels beneath the existing daily plan.
- [x] Derive stat progress from the existing saved stat ranks; never estimate daily stat gains or guaranteed rank-up dates.
- [x] Gate identity-specific deadline rewards and later stat gates behind encounter confirmation and the independent seven-day future-detail boundary.
- [x] Gate level bands behind explicit encounter flags and show only the current confirmed band plus the next broad progression window. Never infer encounter access from date, level or area.
- [x] Preserve the existing inaba-log-v01 save key, state.slots[date].Afternoon/Evening, state.journal, stable IDs and JSON backup/restore.
- [x] Keep the player's reported save snapshot out of default state and reference data.
- [x] Verify the final Actions run on the synchronized documentation checkpoint and inspect the complete PR diff.
- [ ] Real-browser/device visual QA remains unclaimed; the automated suite uses a mocked DOM.
- [x] PR #33 merged as `348022c3dc8867b267f5d965140085b74c614b8b`; GitHub Pages deployment run 46341206460 succeeded. Live visual QA remains outstanding.

Implementation files: data/social-progression.js, app/social-plan.js, index.html, sw.js and tests/smoke.cjs. Social Link answer coverage remains a source-backed first stage; unindexed answers are not fabricated. Fishing/bug-catching and December–January calendar expansion remain out of scope.


## 2026-11-29 — Next-rank answer source verification follow-up

A focused source audit against the GameFAQs TenSquare3 “Social Links - Rank Up Events: Base Values and Responses” section identified two omissions in the existing Jester Rank 2→3 answer record: the prompt ending “Isn't that weird?” had been truncated, and the third zero-point alternative “I was a big...kelp?” was absent. Both have been restored from the source. This is a correction to an existing next-rank record, not an expansion into later ranks.

The answer renderer was also corrected so a stat-locked response is called the highest-point option only when its base CP exceeds the best currently selectable response. Equal-point locked choices are labelled as ties; lower or zero-point locked choices remain ordinary locked options. Base CP remains distinct from the 1.51× matching-Arcana Persona multiplier.

The existing story, quest, disputed-gate and story-locked records remain separate from dialogue optimization. Basketball branch and Music branch remain separate club branches. No unsupported answers, new ranks, save fields, migrations, defaults, calendar data or spoiler exceptions were added. Regression tests now cover the complete Jester prompt, all source-listed alternatives and the locked-answer labels.

Primary answer source: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses


## 2026-11-29 — Social Link rank-up dialogue expansion (PR #33)

- [x] Verify the current development branch and open/unmerged PR #33 before editing.
- [x] Expand the source-backed answer dataset by eight subsequent rank-up dialogue records: Magician 4→5, Priestess 4→5, Hierophant 4→5, Justice 3→4, Strength 4→5 (Basketball branch), Temperance 3→4, Sun 4→5 (Music branch), and Jester 3→4.
- [x] Preserve all listed CP-bearing prompts, alternatives, base CP values, and choice-specific stat requirements.
- [x] Record source provenance and explicit single-source confidence; do not imply independent CP verification.
- [x] Keep the 1.51× matching-Arcana Persona modifier separate from base CP.
- [x] Distinguish tied selectable-best answers from a singular best answer and from higher stat-locked answers.
- [x] Keep the Basketball and Music branches isolated.
- [x] Exclude non-point scene choices and defer the relationship-sensitive Chariot 3→4 event for separate classification.
- [x] Run the complete smoke suite: Actions run 46339196533 passed 556/556, zero failures, on exact tested checkpoint `9b7c601da82594c16a9ea8f1a1b3c2d2a58cf453`.
- [x] Historical pre-merge verification: PR #33 was still open at this checkpoint; it was subsequently merged and deployed as v0.8.4.

Next priority: continue filling remaining source-verifiable CP-bearing rank-up dialogue records. Do not expand into romance/friendship outcomes, optional hangouts, day-off invitations, story decisions, automatic progression, quests or non-point choices until those categories have their own schemas and source audits. Do not start December–January calendar, fishing or bug-catching research.

 
## 2026-11-29 — Social Link answer coverage, stage 3

- [x] Add Magician 5→6, Justice 4→5 and Jester 4→5 from the P4G-specific GameFAQs TenSquare3 answer table.
- [x] Preserve all source-listed selectable prompts and alternatives, including zero-point choices.
- [x] Keep Justice's Expression 5 rank gate separate from its Understanding 3 answer-choice requirement.
- [x] Document and exclude the automatic +5 CP Justice scene beat from selectable answers.
- [x] Keep exact CP confidence single-source; do not claim an independent numerical cross-check.
- [x] Keep relationship-sensitive Chariot 3→4 and all romance/optional/non-point categories deferred.
- [x] Run the final native GitHub Actions suite on application/test checkpoint `c1193ce49e7b5e4d9163078b88f4b7b51af46d46`: **565/565 passed**, zero failures, run [46340223785](https://github.com/smudge3000/p0gger0n1/actions/runs/46340223785). Review the complete diff.
- [x] Historical pre-merge status superseded: PR #33 was merged and the GitHub Pages deployment succeeded. See current release status at the top of this roadmap.

The answer finder contains 20 total rank/progression records. The app/cache at that checkpoint was candidate v0.8.4 / `inaba-web-v084-social-answer-expansion-2`; it has since been published, as recorded in the current publication status above.

## Historical publication snapshot — v0.8.6 (2026-11-30; superseded by v0.8.16)

PR #37 is merged to `main` at `bea9491bc75bbc5e17ff4ef98bab47d56883c9a3`, publishing v0.8.6. GitHub Pages deployment `46427371986` succeeded and post-merge main smoke run `46427372608` passed 592/592. The June category batch is live alongside the existing Daily Plan and calendar coverage audit. Real-browser desktop/mobile QA is still outstanding. Older candidate/open/unmerged statements in dated entries are historical snapshots only.


## 2026-11-30 — Calendar completeness audit (v0.8.6 published; July batch next)

The authorized scope is the existing 192-date daybook, 2011-05-23 through 2011-11-30. No dates outside this range are added. The audit tracks 13 categories per date, for 2,496 date/category checks.

### Published first stage — v0.8.5

- Added `data/calendar-coverage-audit.js`, a reference-only per-date audit across 13 requested categories.
- The Daily Plan's former flat missing-information list is replaced by category-level audit states and source notes.
- Empty arrays and absent fields are classified as **Not researched / not indexed**, never as verified absence.
- Status vocabulary: Not researched / not indexed; Indexed but unverified; Verified no entry; Conditional entry; Source conflict / alternate candidate; Save-dependent information; Cross-checked in multiple sources.
- `verified_no_entry` is used only after the relevant source scope is checked and explicitly supports absence. The published first pass covers June special day-off invitations (30 date/category rows); the June 12 regular invitation is separate.
- PR #35 merged to main at `7a9299510224a3a032171a9ff5666937c2a7ce26`. Main smoke run 46344155206 passed 586/586; GitHub Pages deployment 46344155040 succeeded.

### June category batch — published v0.8.6

- PR #37 merged to main at `bea9491bc75bbc5e17ff4ef98bab47d56883c9a3`; Pages deployment 46427371986 succeeded and main smoke 46427372608 passed 592/592.
- Adds source-scoped June study absence and provenance for seven optional evening hangouts; preserves the June 11/12 phone-trigger conflict and conditional June 12 outing.
- Records June 4, 11, 12 and 17 missable reminders; June 8 optional-boss availability is not classified as a deadline.
- Cross-checks June 1/11/28 books. The Golden-specific Forever Macho item page distinguishes original Persona 4 (June 1) from Persona 4 Golden (June 11).
- Maps June job candidates from weekly schedules, weather and stat gates, including daily Shiroku Pub Dishwasher and daily worktable jobs. These are save-/event-dependent candidates, not guaranteed shifts.
- Itemizes June 5 Shiroku Store stock, TV Shopping bundles, bookstore restocks and Croco Fur stock. June 6/10 Pub item-level changes remain unresolved. Croco Fur item dates (Agent Set, Tsukesage and Cleaning Uniform: June 11 vs June 19), June 26 TV Shopping price/name, and June 27 fusion condition remain explicit source conflicts.
- June special day-off invitations remain source-reviewed absent; the Golden calendar's “Special” matrix marker means Jester-only availability: Adachi's day/night slot changes with his Social Link rank, and his hangouts are daytime. This is not a Special Invite/day-off invitation.
- No personal progress, accepted jobs or quest state is added to app defaults. No save/schema/localStorage/JSON backup changes are made.

### Aggregate audit status

Across 192 dates × 13 categories (2,496 rows): 2,022 not researched/not indexed; 263 indexed but unverified; 60 verified no entry; 32 conditional; 56 source conflicts; 36 save-dependent; 27 cross-checked. July 2011 is the next research batch.

### Research scope and safeguards

The audit covers study opportunities, optional evening hangouts, phone invitations, special day-off invitations, invitation conditions, other optional outings, missable reminders, classroom/cooking answers, books, fusion forecasts, date-specific walkthrough/source references, shop stock, and job shifts. Use Neoseeker, SAMURAI GAMERS, Megami Tensei Wiki and GameFAQs/guidebook sources as distinct families; do not merge route candidates into guaranteed availability. Neoseeker's June page still blocks direct retrieval (HTTP 403), so indexed excerpts are supporting evidence only. Preserve accepted-quest deadline personalization, encounter confirmation and the seven-day future-detail boundary. Do not begin December–January or any other calendar expansion without separate authorization.

## Permanent research target and future-date QA (2026-11-30)

All calendar and game-mechanics research must target **Persona 4 Golden, North American/USA Nintendo Switch release**. Prefer Switch-specific sources. North American PS Vita sources may support a claim only after relevant equivalence is established; document platform and unresolved uncertainty rather than silently transferring claims. Do not substitute original Persona 4 or assume Japanese-release information applies.

**Future-date QA belongs to the assistant.** The user cannot independently inspect dates beyond their current in-game progress. Never ask them to confirm inaccessible future dates. For each future-date change, inspect source provenance and date mapping, prerequisites, route/save dependencies, datebook builders, `dailyPlanDatebookContent()`, rendering/data flow, coverage audit, automated tests, spoiler leakage, and missing/duplicate/misdated entries. Report source verification, code/data-path verification, automated tests and visual QA separately. Never claim visual QA unless actually performed in a real browser/device. Keep conditional and save-dependent outcomes classified honestly. Carry this policy into every future handoff prompt and project document.

## 2026-11-30 — July fusion forecast category batch (published v0.8.7)

- Scope: July 2011 fusion forecast category only (14 dated records). No bulk July completion or empty-array absence claims. The previously indexed July day/night candidate arrays remain general-guide evidence, not Switch-specific in-game confirmation; keep them conditional.
- 12 dates are source-cross-checked: July 4, 5, 8, 9, 12, 14, 15, 16, 24, 26, 29 and 30.
- July 1 remains indexed/unverified: SAMURAI GAMERS lists the stats-increase forecast, while the only second listing in this batch is the Japanese guidebook-derived Golden calendar, used as supplementary evidence. No second North American/English P4G source confirms July 1.
- July 18 remains a source conflict: Golden calendar and TenSquare3 say Power Charge; SAMURAI GAMERS says Charge. The app keeps the North American English term while exposing the disagreement.
- July 24's Pyro Jack / Jack-o'-Lantern wording is reconciled as a localized name alias using an English-name reference.
- TenSquare3's P4G guide is listed from the GameFAQs Switch game page, but the guide itself labels its platform XBSX. The source is therefore documented as a shared English P4G reference with a platform caveat. SlashGear's Switch review supports broad Golden content parity and notes the suspend-save feature as the notable port addition; this is not an in-game test of each forecast.
- PR #39 merged to main at 7ca3a098fcac0ed6564a7966c9ea9d2e7d890cff. GitHub Pages deployment 46438539658 succeeded and main smoke 46438541144 passed 596/596. Published app/cache: v0.8.7 / inaba-web-v087-july-fusion-forecast-1. The other 12 July categories remain separate research work.
- No save/schema/localStorage/JSON backup, personal progress, accepted-job defaults, encounter confirmation or seven-day future-detail boundary changes. No visual QA or in-game confirmation is claimed.

Published v0.8.7 audit totals across 2,496 rows: 2,022 not researched; 250 indexed/unverified; 60 verified no entry; 32 conditional; 57 source conflicts; 36 save-dependent; 39 cross-checked. The prior v0.8.6 aggregate remains in its historical release section; these revised totals reflect the published July forecast batch.


## July classroom and cooking answers — published v0.8.8 (2026-11-30)

The existing `schoolAnswers` dataset contains 17 July answer records across 12 dates: six classroom-answer dates, three cooking-preparation dates and four exam dates (two questions each). July 6's cooking answer is expanded to the full successful option wording, “Deep fry them.” Cooking records are attached to the evening preparation date; the meal is for the following day. July 14 has both a classroom and a cooking record.

The category audit source-cross-checks all 12 dates with records and marks the other 19 July dates as source-scoped verified absences. July 23 is the fifth/final exam day but has no selectable test-question record; story/dialogue choices remain separate. The July 13 spelling variation and July 20 top-option/glyph difference are documented without claiming Switch-specific glyph confirmation.

Primary answer references are RPG Site, Push Square, PC Gamer, SAMURAI GAMERS, GameFAQs school/Activities guides and Megami Tensei Wiki's Golden cooking index. Vita and XBSX source labels are not treated as Switch-specific evidence. Switch-port reviews support broad content parity only, not direct per-answer testing. PR #41 is squash-merged to main at `2089e14c1b88161d512f5f5c7bd6a8fd841ec3b6`; v0.8.8 and cache `inaba-web-v088-july-classroom-cooking-answers-1` are on main. PR smoke run 46453334693 passed 617/617. New totals: 2,003 not researched, 238 indexed/unverified, 79 verified no entry, 32 conditional, 57 source conflicts, 36 save-dependent and 51 cross-checked. v0.8.8 is included in the verified v0.8.9 GitHub Pages deployment 46457926650; post-merge main smoke run 46457926681 passed 620/620. Code/data-path verification is complete; visual QA has not been performed. The source audit changes no save state, schema, localStorage key, backup format or spoiler boundary.


## Historical priority snapshot — May–June 2011 source completeness audit (2026-11-30; superseded by PR #75 and the June-then-July sequence)

PR #54 is merged and independently verified on main: smoke 656/656 (https://github.com/smudge3000/p0gger0n1/actions/runs/46518547125); GitHub Pages deployment successful (https://github.com/smudge3000/p0gger0n1/actions/runs/46518544348). The May 25 Pub Dishwasher correction is published, but May 23–31 job shifts and named candidates are not fully audited.

Next: finish all 13 categories across May 23–31, then continue June 1–30. Preserve Neoseeker and Zoel as separate candidate lists; Neoseeker pages currently require indexed excerpts (direct fetch 403), and Zoel is explicitly a Vita guide. PR #55 now indexes named June candidates and location guidance; the remaining 12 June categories still need date-by-date review. Keep source disagreements, conditional/save-dependent availability, phone triggers, invitations, hangouts and outings distinct. Do not mark an empty category as verified absent without source-complete evidence. See SOURCES.md and the current handoff in AI_WORKING_README.md.


## Historical priority snapshot — May–June job shifts and remaining category audit (2026-11-30; superseded by PR #75 and the June-then-July sequence)

PR #57 adds date-specific potential shifts for May 23–31 and June 1–30 and surfaces the Pub Dishwasher gate disagreement. After it is verified and merged, finish May 23–31 across all 13 categories and continue the remaining June categories. June named candidate/location labels were added in PR #55; they are source-listed candidates, not guaranteed appearances or direct Switch observations.


## Historical July NPC daytime/nighttime availability — published v0.8.20

The July 1–31 daily candidate lists now display named people and locations/conditions. Neoseeker supplies the full month; LUDO.guide cross-checks July 1–16. July 17–31 remains Neoseeker-indexed. The lists are conditional candidates, not guarantees or direct Switch observations.

Preserved: club-route alternatives, date-specific source conflicts, shared-evening constraints, job-gated NPC distinctions, and optional evening hangouts versus actual Social Link rank-ups. This historical priority was superseded by the v0.8.21 job-shift publication and the v0.8.22 optional-outings candidate; see the authoritative checkpoint at the top of this roadmap.

### July 17–31 evidence follow-up — 2026-12-02

- Compared the fifteen remaining Neoseeker-indexed dates against SAMURAI GAMERS, TenSquare3's XBSX-labelled GameFAQs July route, a Steam PC community walkthrough and the Japanese guidebook-derived Golden calendar. Fixed-event anchors are better supported on July 17–25 and July 27–29; July 26's Jack Frost doll deadline and July 30–31 route/product details remain source-limited.
- SAMURAI's July 18 weekday label (“Sa”) conflicts with the calendar's Monday/Ocean Day date; preserve the discrepancy rather than copying the label. Keep “Charge” versus “Power Charge” as a terminology/source difference.
- This work does not validate exhaustive daily NPC candidate lists. All fifteen July 17–31 walkthrough-reference rows remain indexed/unverified, LUDO's cross-check boundary remains July 16, and July classifications/counts are unchanged. Full date-by-date findings are in SOURCES.md.


## 2026-12-02 — Playthrough-aware research order and June 26 prerequisite clarification

The user's current in-game date is May 28, 2011. This is planning context only and must not be persisted into app defaults or player-save data. Complete May 28–31 practical guidance before treating the playthrough as June-ready, then finish the remaining June readiness and July 17–31 evidence work. The June 26 Kingpin Duster reminder now states the sequence explicitly: obtain the Kung Fu Costume first, then make three additional good-mood Fox visits. Source disagreements about earliest date and route/timing remain unresolved. Comprehensive smoke testing is intentionally deferred until the remaining information has been saved and synchronized; do not report a test pass before running against the exact final PR head.


## Next full-game research checkpoint — 2026-12-02

- [x] Establish a route-inclusive date-label grid and separate activity applicability from evidence status.
- [x] Correct January 4 and January 6 as story-occupied dates; retain January 5 and January 7–8 as fixed skips.
- [x] Preserve the December early-clear destination disagreement (December 23 vs 24).
- [x] Research April 11–30 and May 1–22 date-specific activity batches without restarting May–July.
- [x] Complete December and January date-specific activity/category evidence using the applicability rules.
- [x] Complete February 1–15 and March 19–20 ending/epilogue references.
- [x] Expand the existing 13-category grid from 2,496 to 3,978 potential cells in coherent batches, preserving unknowns and conflicts.

The 306-date grid is not 306 ordinary free-time days. Do not integrate it into the app until category-specific applicability and source conflicts are resolved.


### Full-game early calendar checkpoint — 2026-12-02

- Added research-only April 11–30 and May 1–22 datebook coverage (42 dates) in `data/early-calendar-research.js`; it is not app-loaded.
- Expanded the research audit to all 306 route-inclusive dates / 3,978 potential cells. The original 192-date / 2,496-cell block remains intact; 42 early dates add 546 cells; 72 late-game dates / 936 cells have now been source-scoped and classified; none remain not researched.
- Early batch classification: 462 not researched, 47 indexed/unverified, 25 cross-checked, 6 conditional, 6 source conflicts, zero verified no-entry. Applicability is separate from evidence status.
- Preserve April 29 deadline; May 4 phone marker versus Special Invite; May 8 Chariot invitation timing; May 18/20 Quest 16 date disagreement; May 19 route-conditional dungeon start; and May 21 post-clear evening condition. Existing May 23 onward work is untouched.
- No app integration, localStorage/save change, merge or deployment. Targeted smoke assertions now cover the early 546-cell batch, all 936 classified late-game cells, the preserved 2,496 baseline, and the full 3,978-cell denominator.


### Late-game calendar evidence audit checkpoint — 2026-12-02

- Added research-only `data/late-calendar-research.js` for all 72 reachable late-game date labels / 936 date-category cells. Every cell now has an explicit evidence status; no late-game cell remains `not_researched`.
- The full 306 × 13 grid remains 3,978 cells. Current totals: 2,030 not researched; 97 indexed/unverified; 1,285 verified no-entry; 146 conditional; 94 source conflicts; 12 save-dependent; 314 source-cross-checked.
- The 936 late cells classify as 676 verified no-entry, 135 source-cross-checked, 81 conditional, 38 indexed/unverified, 3 source conflicts and 3 save-dependent. The original 2,496 baseline and 546-cell early batch retain their previous totals.
- Reused the Golden Calendar availability, fusion forecast, classroom/cooking and schedule tables; TenSquare3's date walkthrough, optional events, social activities, books and Tanaka references; Quest Compendium chapter/job references; and existing late-calendar slot/weather flags.
- Source-scoped no-entry definitions are narrow. They do not claim that reading, ordinary study, normal shop stock, at-home work or ordinary Social Link progression is unavailable. External job shifts exclude at-home desk jobs.
- Provenance follow-up: date-specific late-game sources are now month-scoped. The December job-shift examples were reconciled to the dated walkthrough: the story-occupied December 3 entry was removed, and December 8/21 examples were added without turning route-conditional opportunities into guarantees.
- Keep the four unresolved late conflicts visible: Dec 23/24 early-clear destination wording; Dec 22 Christmas cutoff versus Dec 24 absolute dungeon deadline; Jan 8/10 Tanaka date; Feb 13/14 Valentine's invite trigger. The guidebook-derived calendar's weekday labels and cross-platform guide headings remain caveated.
- No application integration, save-state changes, merge or deployment. Continue with source reconciliation and review of category scope before any application wiring.


### Full-game evidence foundation — 2026-12-02 progress

- Completed the August 2011 fusion-forecast category batch (31/31 cells): 16 source-cross-checked, two unresolved source conflicts and 13 source-scoped no-entry.
- Remaining full-grid unknowns: 2,141/3,978. Fusion forecast unknowns: 137. Preserve the August 2 and August 6 conflicts; do not infer integration readiness from classification completion.
- Next research batches should continue with the largest category/month gaps, prioritizing study activities, classroom/cooking, evening hangouts, optional outings and walkthrough references. Preserve the original 2,496 classifications except for explicitly researched cells.


### Full-game evidence foundation — 2026-12-02 update

- August–September fusion forecast category complete: 61/61 cells, comprising 34 cross-checked, two unresolved August source conflicts and 25 source-scoped no-entry findings.
- Remaining full-grid unknowns: 2,111/3,978. Fusion forecast unknowns: 107.
- Continue bounded research batches across the largest remaining category/month gaps. Do not restart completed datebooks or begin broad app integration before provenance and coverage audits are ready.


### Full-game evidence foundation — September classroom/cooking (2026-12-02)

- Completed all 30 September classroom/cooking cells: 7 cross-checked, 3 conditional dungeon-clear-gated lunches, 20 source-scoped no-entry.
- Reused `data/daily-life.js`; no duplicate answer or cooking dataset.
- Remaining full-grid unknowns: 2,091/3,978. Classroom/cooking unknowns: 144.
- Continue category/month batches and preserve prerequisites, source conflicts and platform caveats before any application integration.


### Full-game evidence foundation — October–November fusion forecasts (2026-12-02)

- Completed October and November fusion forecast cells (61/61): 29 source-cross-checked, 32 source-scoped no-entry.
- August–November fusion forecast coverage: 122/122 classified; 63 cross-checked, two unresolved August conflicts, 57 no-entry. Remaining fusion forecast unknowns: 46.
- Remaining full-grid unknowns: 2,030/3,978. Continue the largest remaining categories/months before broad integration.


### Current category research priorities — 2026-12-02

| Category | Remaining not researched |
|---|---:|
| Walkthrough references | 192 |
| Study activities | 188 |
| Fusion forecasts | 46 |
| Classroom/cooking | 144 |
| Evening hangouts | 164 |
| Optional outings | 164 |

Do not repeat August–November fusion forecasts or September classroom/cooking. Continue the remaining August–November date/category gaps with provenance and applicability kept separate.


### Full-game evidence foundation — August–November walkthrough references and study activities (2026-12-02)

- Indexed all 122 August–November date-specific walkthrough-reference cells. They remain indexed_unverified because the existing daytime/nighttime candidate lists have not yet been exhaustively matched to an independent candidate list. Neoseeker is indexed-only where direct retrieval is blocked; TenSquare3 is XBSX-labelled shared Golden material; Golden Calendar is Japanese guidebook-derived. Preserve candidate-only semantics.
- Classified all 122 August–November study-activity cells: 12 conditional special study/school entries, two cross-checked Social Link Study dates (October 12–13), and 108 source-scoped no-special-study dates. Ordinary solo study is not ruled out on no-entry dates.
- The previously reported 1,786/3,978 unknown total is now provisional pending reconciliation with the runtime audit summary. The 66-cell study gap is closed. The 70 walkthrough figure remains an independent candidate-reconciliation workstream, not a trustworthy runtime not-researched count. The current runtime summary reports 143 evening-hangout and 155 optional-outing not-researched cells after the latest candidate indexing.
- No application integration, PR changes, merge or deployment.


## Historical checkpoint — 2026-12-02 before full-grid reconciliation (superseded below)

- Completed the remaining 66 study-activity cells: 42 early-calendar and 24 July dates. Statuses: 65 source-scoped no-special-study findings and one unresolved May 2 participant/index conflict. Ordinary solo studying remains separate.
- Added 16 targeted Adachi date/slot cross-checks to the August–November walkthrough records. This does not complete the 122-cell walkthrough reconciliation; all 122 remain indexed_unverified.
- Indexed 21 August–November evening-hangout candidates, 9 movie/scooter outing candidates and 7 Day Off Invites index entries. They remain conditional, candidate-only and non-exhaustive. Phone triggers and accepted outings remain separate.
- New source IDs are registered in SOURCES.md: rpgSiteAdachi, megatenAdachi, neoseekerJuly, tenSquareJulyXbsx and tenSquareMoviesAndDollsXbsx. RPG Site and wiki evidence is not direct Switch capture; TenSquare3 is XBSX-labelled shared Golden material.
- Current runtime category gaps after this batch: studyActivities 0; eveningHangouts 143; optionalOutings 155; dayOffInvites 155. The walkthroughReferences status count is not reliable yet: a generic record.sources fallback makes all dates appear indexed/cross-checked, conflicting with the separately tracked 70-cell reconciliation gap.
- Historical pre-reconciliation blocker: the runtime summary and earlier snapshot disagreed. This was resolved by removing the generic datebook-source fallback and validating the full application context; use the reconciled totals in the current checkpoint below.
- Historical test state at this checkpoint: 794 assertions existed and the full suite had not yet been run. The current suite now passes 890/890 (see the checkpoint below).

### Historical next order (superseded by the current priorities below)

1. Reconcile the 70 walkthrough-reference cells and fix the overly broad source-presence fallback without promoting monthly candidate lists to verified.
2. Independently reconcile remaining daytime and nighttime candidate lists, keeping route variants and slot rules separate.
3. Extract the full per-link evening-hangout candidate/prerequisite matrix, including prior-event, rank and romance conditions.
4. Separate invitation trigger dates from accepted day-off/movie/scooter outings and reconcile route/save dependencies.
5. Reconcile runtime status totals with the preserved baseline and smoke assertions; only then consider broader evidence integration.

## 2026-12-02 — Reconciled full-grid checkpoint and next work

Completed in this pass:
- Corrected date-specific walkthrough coverage so general datebook provenance is not counted as a daily walkthrough reference.
- Expanded August–November optional evening hangouts to 267 per-link sequence candidates across 12 Social Links and 75 unique dates, retaining the separate 21-date route example.
- Added incoming phone invitation triggers, accepted-invite follow-ups, Day Off Invite index distinctions, movie invitation/date distinctions, and November 22–24 outing follow-ups.
- Added 46 Neoseeker party-member scooter ride date/character candidates and preserved five matching TenSquare3 route examples.
- Expanded the partial daytime/nighttime walkthrough candidate comparisons to 34 dates; retained the 16 targeted Adachi checks without broadening their meaning.
- Reconciled full-grid totals: **1,417 / 435 / 1,504 / 166 / 100 / 12 / 344** across 3,978 cells. Early 546-cell totals are **462 / 8 / 41 / 6 / 4 / 0 / 25**; the 192-date baseline is **955 / 389 / 787 / 79 / 93 / 9 / 184**; late 936-cell totals remain **0 / 38 / 676 / 81 / 3 / 3 / 135**. The correction reclassified 42 early walkthrough cells (39 previously indexed and 3 conflicts) as not researched because general source presence is not date-specific walkthrough evidence.
- The expanded full smoke suite passed **890/890** on the latest research branch commit `ca9d5bd2508e9b6a0b789a7e6bc56d7527c56124` (Actions run [46991534071](https://github.com/smudge3000/p0gger0n1/actions/runs/46991534071)). No save/localStorage changes, merge, deployment or live-site update occurred.

Current priority order:
1. Continue the remaining 70-date walkthrough candidate reconciliation, keeping daytime/nighttime candidates, route examples, prerequisites, weather, rank, story restrictions and guaranteed appearances separate.
2. Finish source reconciliation for phone invitations, movie outings, scooter follow-ups and Day Off Invite acceptance.
3. Continue classroom/cooking, fusion, missable and shop/job cross-checks; the study category is classified, with the May 2 participant/index conflict retained.
4. Keep the 890/890 smoke suite passing; consider broader Daily Plan integration only after research reconciliation is complete and explicitly authorized.

Do not change localStorage, save schemas/defaults, or the live site. Do not merge or deploy. GitHub Pages only; never Netlify. Do not modify PR #87.


### Full-game research continuation — 2026-12-02

- Added a research-only December–February positive-candidate extraction for per-Social-Link evening hangouts. It preserves 12 link/route records, prior-event sequences, relationship/rank gates and the raw Strength `03/01` anomaly.
- This does not complete the late-calendar hangout audit: negative-date reconciliation and independent source comparison remain open. The 70-date walkthrough candidate reconciliation and full optional-outing trigger/acceptance audit also remain open.
- Continue by auditing each late-calendar candidate date against the Golden Calendar, Neoseeker date pages and other independent Golden sources; retain all platform/access caveats and do not convert missing source rows into universal no-entry.


### Recalculated full-game audit backlog — 2026-12-03

Use the exact 306-date category counts documented in `FULL_GAME_RESEARCH_DATABASE.md` and `REPOSITORY_COVERAGE_AUDIT.md`. The walkthrough category is 51 not researched, 164 indexed/unverified, 3 conflicts and 88 cross-checked; the historical “70-date” shorthand is not the full category denominator. Preserve the 34 partial comparisons and 16 Adachi checks as partial/targeted evidence. Evening hangouts still have 42 not researched and 20 conflicts; optional outings have 111 not researched and 5 conflicts; phone invitations, Day Off Invites and invitation triggers remain heavily incomplete. Continue date-scoped positive/negative reconciliation rather than adding more candidate-only indexes without closing the matrix.

### January outing evidence follow-up

January 14/21 Yukiko Hot Springs completion is now independently observed in timestamped PS4 gameplay, separately from the Switch-indexed/Vita-body availability guide. This strengthens activity-date evidence only; it does not establish invitation trigger, receipt, acceptance or Switch-specific capture. Preserve the four invitation-state dimensions and do not change the 3,978-cell aggregate.


### Early optional evening hangout follow-up — December 2, 2026

- Added independent evidence supplement `data/early-hangout-discrepancy-followup.js` for April 22/29 and May 1/20/24/27.
- May 1 Chie's optional evening scene is independently shown in two gameplay recordings; the TV exploration route is a separate daytime choice that consumes the evening.
- April 29 Yosuke remains unresolved because the per-link optional-event index conflicts with independent story-occupied evening schedules.
- May 20/27 preserve Ayane/Yumi as mutually exclusive Sun routes and retain the Yumi rank-condition disagreement.
- May 24 preserves Yosuke Sequence B's explicit previous-hangout requirement and Ai's separate candidate.
- No full-grid aggregates changed; invitation chains remain unestablished. Continue early discrepancy research, then proceed chronologically through the remaining full-year calendar.


### January outings and early-hangout evidence follow-up — December 2, 2026

- Added `data/january-outing-evidence-followup.js` without replacing the original January outing records or altering the full-grid denominator.
- January 30 Naoto / Obatar is supported by the TenSquare3 daily route, its consolidated activity index and an independent Vita checklist. A separate Steam completionist route places a different movie character/date; preserve that route conflict.
- January 31 Rise / Hot Springs is supported by the TenSquare3 activity list and route option plus a Vita guide checklist. Keep it separate from the Naoto movie date question.
- Activity availability and selected-route action are better supported; invitation trigger, message receipt and acceptance remain unestablished. No direct Switch capture is claimed.
- April 22's new video reference confirms the daytime Yosuke Rank 3 event and evening study, not the optional evening scene. April 29 remains unresolved; early dungeon-clear effect is not established.
- May 27 Yumi remains a selected-route action, not direct gameplay footage. The Yumi rank-condition disagreement and May 24 direct-scene gap remain open.
- Continue the chronological all-category calendar audit. June/July research must be reconciled rather than restarted; do not change the 3,978-cell totals without date-level evidence.


### August invitation cross-reference — December 2, 2026

- Added `data/august-invitation-crosscheck.js` to compare August 5 Naoki, August 8 Ai, August 10 Kou/Strength and Nanako, August 21 romance/day-off invitation claims, and the August 23–29 homework sequence against the month calendar.
- The key sequencing distinction is August 23's initial Nanako homework invitation decision versus the later dated homework nights; preserve the character-specific awards and separate phone/day-off invitation categories.
- No aggregate date/category status changed. Continue September onward in calendar order, using existing forecast/classroom records rather than repeating completed research.

## Full-game research continuation — September into October (2026-12-02)

- September's existing fusion-forecast and classroom/cooking audits remain intact; do not restart them.
- Added `data/september-october-evidence-followup.js` with the September 23 Kanji / September 24 Yukiko scooter candidates, September 25 Ai invitation and route alternative, and October 1 Chie trigger → October 2 accepted-invite follow-up.
- Platform caveats are explicit: GameFAQs pages labelled Switch/PS4 contain guide bodies that identify themselves as Vita (and, for Zoel, PS2-derived). They are not direct platform capture.
- Continue October date/category reconciliation next, then November and December, followed by January–March. Prioritize remaining 13-category date evidence, not implementation. Preserve invitation stages, route conditions and source omissions as separate states.

- October-specific unresolved conflict added: Neoseeker's October 1 Kanji movie text says “today”; TenSquare3's consolidated activity index dates Kanji / Dachiko Story to October 12. Preserve as a trigger/outing-date conflict. The October movie catalogue confirms the film, not the date.


### October full-calendar evidence follow-up — December 2, 2026

- Added `data/october-full-calendar-evidence-followup.js` as a research-only source reconciliation supplement. It extends the existing September–October follow-up without replacing the canonical October/November datebook or coverage audit.
- Cross-checked October special/day-off invitations, phone-trigger/follow-up sequencing, study rows, exam-result tiers, festival/holiday slot restrictions, quest date conflicts and the October 31 quest/progression reminders.
- Reviewed the October per-link optional-event index as metadata only. The supplement retains candidate dates and conditions but intentionally omits all hangout scene/dialogue/outcome content to respect the user's spoiler boundary.
- October remains an in-progress 13-category audit. In particular, books, job shifts, shop stock, complete optional outings/scooter opportunities and complete Social Link progression have not been declared complete. No date/category status totals changed.
- Preserve the October 1/12 movie-date conflict; October 8/12 and October 9/13 quest-date disagreements; and the October 12/13 study-row distinction. Do not treat selected walkthrough actions or source omissions as exhaustive.
- Continue through the remaining October gaps, then November, December, January, February and March chronologically. Keep the 41 December–February hangout candidate dates, February 1/2 final evening groups, Strength `03/01` anomaly, January 30 movie-route conflict and January 31 separate ride record intact. Hangout research in future updates must remain metadata-only and spoiler-safe.


### October category cross-check — December 2, 2026

- Added `data/october-category-crosscheck.js` for Tanaka stock, book acquisition, job-shift candidate dates, scooter candidate dates and fusion forecast source reuse.
- Tanaka offers are cross-listed for October 2/9/16/23; October 30 remains TenSquare-only. Preserve the October 2 Bait versus Bread Crumbs label conflict.
- Farewell to Man is dated October 9 in the item list. Job shift dates are schedule-derived candidates only, filtered by weather, story restrictions, stat gates and job acceptance. Ride dates October 2/3/26 remain indexed candidates, not guaranteed outings.
- Continue the full October 13-category audit; no full-grid totals or statuses changed. Do not expose hangout scene content in future research summaries.


### October quest and school evidence follow-up — December 2, 2026

- Added `data/october-quest-and-school-evidence-audit.js` with date-level Quest 46–53 source comparisons, prerequisites, rewards and conflict notes, plus cross-checked classroom and midterm answers.
- Preserve Quest 46's September 28 availability versus October 12 repeat mention; Quests 48–50 October 8 versus October 12+; Quests 51–52 October 9 versus October 13+; Quest 47's date/reward discrepancy; and Quest 52's Quest 28 versus Quest 36 prerequisite conflict. Quest 53 remains October 31, with a source-specific extra prerequisite.
- Classroom answers October 4–13 and midterm answers October 14–19 are cross-listed by RPG Site and VGKAMI. Farewell to Man is listed for bookstore acquisition October 9 at 1,200 yen in a guide explicitly labelled Vita.
- This was the initial review checkpoint only. Formal October classifications, central-grid reconciliation and player-facing readiness are recorded in the current closure checkpoint below.


## October Social Link, books and job evidence follow-up (2026-12-02)

Added `data/october-social-link-books-jobs-evidence-audit.js` as a research-only supplement. It records cross-source Adachi candidate dates (Oct 6, 12, 21, 24, 26); selected/automatic rank markers; Naoto/Fortune activation evidence (Oct 21 guide first-day versus Oct 22 Golden calendar unlock marker); selected-route reading sessions; the Oct 9 Farewell to Man acquisition and ambiguous Oct 12 walkthrough book entry; and weekday/weather-derived job candidates with explicit prerequisites and story-slot caveats. These are candidate/evidence records, not guaranteed player-save availability. October remains open across the 13-category date-level audit. No aggregate status changed.



## October date-level reconciliation follow-up — 2026-12-02

Added `data/october-date-level-reconciliation-followup.js`. It transcribes the October Golden-calendar availability matrix as raw conditional labels (not guaranteed interactions), cross-checks automatic and selected-route rank markers, and retains the Fortune Oct 21/22 activation conflict. Book evidence now identifies three competing Farewell to Man sale dates (Oct 9 Vita item list; Oct 10 Golden item page; Oct 12 XBSX-labelled guide) and an incomplete Catching Bugs chapter/session trail. Job candidates have been filtered against the calendar's exact weather and free-time slots; no shift is confirmed without accepted-job and stat state. October 1 Quest 46 Part 2/Part 3 wording conflict is preserved. October remains incomplete; no coverage totals changed.


### October walkthrough and quest/reward follow-up (Dec 2)

Added `data/october-walkthrough-date-audit-followup.js`. Zoel's PM7 section supplies daily headings for all 31 October dates; the Hurricanehaon Vita 100% route provides a second selected-route chronology, with no separate route headings for Oct 15, 18 or 19 (midterm details are grouped). This is source-coverage metadata, not proof of no activity on omitted dates. Added quest 46–53 date/reward reconciliation, Oct 12 and Oct 30–31 costume evidence, conditional Oct 24 exam rewards, Fox good-mood dates, and one route-specific Oct 1 Tutor-job acceptance. Preserve unresolved dates: Q48–50 Oct 8 vs Oct 12; Q51–52 Oct 9 vs Oct 13; Fortune Oct 21 flag vs Oct 22 unlock/rank; male Gekkou Uniform Oct 20 vs Oct 24. Quest 47/51 item drops are mutually exclusive while the conflicting quest is accepted. October remains open; no status totals changed.


### October Tanaka, books and optional-activity metadata (Dec 2)

Added `data/october-shop-book-optional-metadata-followup.js`. Tanaka's five October broadcasts now have item-level bundles and prices. Oct 2 second-bundle item remains Bread Crumbs (both TenSquare3 tables) versus Bait (Megami Tensei Wiki table); Oct 30 offers (Ryugu Stone/Diet Food and Bead Melon/Scapegoat Eggplant) remain TenSquare3-only because the current Golden Tanaka wiki table stops at Oct 23. The TenSquare3 Books Date Order and Sofa Order tables both list Farewell to Man on Oct 12, but Oct 9 Vita and Oct 10 Golden item-page claims remain open. Catching Bugs has three chapters; selected-route completion marker does not expose the full session trail. Added metadata-only phone-call and sequence candidate rows plus Oct 12 versus Oct 13 study date/roster conflict. Ordinary shop and Shiroku Pub stock still lack a dated inventory. No 3,978-cell statuses changed.


### October Social Link matrix and ordinary shops (Dec 3)

Added `data/october-social-shop-matrix-followup.js`. The complete Golden calendar availability matrix is transcribed for Oct 1–31 with source markers retained verbatim and no empty-cell inference. The file distinguishes automatic Fool/Star rank-up route evidence from general availability, special invite points, phone states, ride markers, study markers and Junes markers. Fortune activation remains Oct 21 Vita first-day vs Oct 22 Golden-calendar unlock, with Courage Heroic and Knowledge Sage gates. The Oct 12/13 study date/roster conflict is preserved. Shop findings: Shiroku Store's listed consumable unlocks end Aug 13; no October unlock is listed. Daidara unlocks depend on selling required materials; Pub weapons depend on gems and the dishwasher job depends on evening availability. No date-stamped Daidara/Pub inventory snapshot found. No aggregate coverage change.


## October follow-up — optional-event candidate index (Dec 2)

- [x] Add a positive-only, metadata-only October evening optional-event candidate index from TenSquare3's per-Social-Link tables.
- [x] Preserve sequence dependencies, relationship/rank conditions, mutually exclusive Strength and Sun routes, and invitation-state separation.
- [ ] Complete the independent ordinary Social Link rank-up candidate audit for all October dates.
- [ ] Cross-check every October candidate against the calendar's exact day/night slots and source-specific story/dungeon restrictions.
- [ ] Finish all 13 October categories date by date before beginning November.
- [ ] Keep November and December queued chronologically; do not mark them complete based on shared guide availability alone.

No coverage classifications changed in this batch.


## October Social Link schedule-rule follow-up (Dec 2)

- [x] Transcribe the TenSquare3 weekly availability, weather, investigation and exam-week rules into a research-only dataset.
- [x] Keep Jester's rank-dependent time slot, no-fixed-schedule night links, and automatic progression distinct.
- [ ] Intersect rules with each October date's weather, investigation, exam and calendar matrix without treating omissions as proof of absence.
- [ ] Reconcile ordinary rank-up candidates against daily walkthroughs and selected-route limits.
- [ ] Close all 13 October categories before advancing to November.

The pre-exam restriction's exact boundary is not defined in the source table and must not be guessed. No coverage classifications changed.


### October ordinary rank-up date overlay (Dec 3)

Added `data/october-ordinary-rankup-date-overlay.js` with all 31 October dates. Each row records weekday, daytime weather, weekday-rule candidates, weather-filtered candidates, investigation/pre-exam/exam flags, rule-filtered candidates and separate Neoseeker day/night candidate arrays. Rain filtering retains Fortune and Sun as exceptions per the source table. Investigation filtering is limited to Magician, Priestess, Emperor, Lovers, Chariot and Fortune, the links explicitly restricted by the schedule source. October 14–20 is treated as the midterm exam block for ordinary daytime appointments. The source does not define the exact Strength/Sun pre-exam boundary; Oct 7–13 remains provisional. Oct 20's selected-route daytime candidate list conflicts with the exam restriction and is preserved. This is a derived candidate overlay, not a guaranteed availability roster or Switch capture. October remains open; no coverage classifications changed.


### October exam-date correction and phone invitation state chains (Dec 3)

The date overlay's exam flags were corrected using Privespa's independent Japanese chronology: exam dates are Oct 14, 15 and Oct 17–20; Oct 16 is not an exam day. Oct 20 retains an after-school free-action slot even though the evening is occupied, so only Oct 14, 15 and Oct 17–19 suppress ordinary daytime candidate generation. Added `data/october-phone-invitation-state-crosscheck.js` for Oct 2 conditional phone bonus, Oct 16 Yosuke invitation, Oct 23 Chie/Rise caller and Ride branches, and Oct 31 Yosuke costume invitation. These remain metadata-only and do not prove completion or direct Switch capture. Preserve Oct 20's selected-route candidate list and the unresolved Strength/Sun pre-exam boundary. October remains incomplete; no coverage totals changed.


### October Tanaka date conflict update (Dec 3)

Added `data/october-tanaka-date-conflict-followup.js`. The same two bundles are listed for Oct 30 by TenSquare3 and other indexed references, while Game8 and AppMedia place them on Oct 31. Game8's item-list page describes Tanaka as normally Sunday-only, but its item table starts these bundles Oct 31, a compensatory holiday Monday. Preserve both dates as a source conflict; do not create duplicate broadcasts or silently normalize the date. The former Oct 30 single-source classification is superseded. No coverage classifications changed.


### October movie invitation and book-session follow-up (Dec 3)

Added `data/october-movie-book-session-followup.js`. Neoseeker's indexed October 1 entry supports a Kanji movie-text trigger candidate; TenSquare3 Movies & Dolls confirms the October movie and favourite but gives no invitation date. The inspected October 12 optional-activity index entry is Study, not a movie activity, so the apparent date discrepancy is not resolved by treating it as a second movie date. Preserve trigger/receipt/acceptance/availability/completion as separate states. Farewell to Man remains Oct 9/10/12; Catching Bugs has three chapters and an incomplete session trail despite an Oct 7 selected-route completion marker. No aggregate classification changed. October remains open and November/December stay queued.


### October 2011 — initial 403-cell review pass (Dec 3)

Added `data/october-13-category-month-closure-audit.js`. All 31 October dates have now been reviewed across all 13 established categories (403 date/category cells). The month-level review pass is closed, while residual source disagreements, candidate-only optional events, invitation-state gaps, incomplete Catching Bugs session evidence, inventory limitations and save-dependent job states remain explicit. No central coverage classification or aggregate total changed.

Keep the separate TenSquare3 Oct 12 Study and Oct 12 Kanji movie-outing index records distinct from Neoseeker's Oct 1 Kanji movie-text trigger candidate. Preserve Tanaka Oct 30/31 as a conflict over one matching bundle pair. Proceed chronologically to November 1–30, reusing existing November research.


### November 2011 — source-scope review only; formal closure OPEN (Dec 3)

Added `data/november-13-category-month-closure-audit.js`. All 30 dates reviewed across 13 categories (390 date/category cells). Key unresolved quest-date/prerequisite/reward conflicts, Nov16/17 cutoff wording, Nov22–24 invitation-state distinctions, Nanako visit dates through Nov27, source-scoped Tanaka and shop stock, selected-route jobs and metadata-only evening hangouts are preserved. No coverage ledger classifications or aggregate totals changed.

### December 2011 — 13-category month-level review closed (Dec 3)

Added `data/december-13-category-month-closure-audit.js`. All 31 calendar labels reviewed across 13 categories (403 cells). Dec27–30 are fixed skipped labels (52 not-applicable cells); the route-inclusive subset is 27 dates / 351 cells. December explicitly separates ordinary free-time availability from exam restrictions, story-occupied dates, conditional Magatsu-clear-dependent dates, the Dec22 recommended Christmas cutoff, Dec23 optional-route deadline, Dec24 absolute dungeon deadline and Dec27–30 time skip. The Dec23/24 early-clear destination conflict remains open. No coverage classifications or aggregates changed.


### Optional-event index reconciliation addendum — 2026-12-03

A second pass through the full TenSquare3 per-link Optional Events index expanded the candidate union. November optional evening-hangout candidates are now recorded on Nov1,2,3,7,8,9,10,12,13,14,15,16,17,21,22,23,24,25,26,27. December per-link candidates are recorded on Dec8–23. These are date unions across different Social Link sections, not a claim that every link has an event on every date. Prior-event, rank and romance conditions remain attached in the source index; no hangout content is copied.

November 22 phone-call evidence includes separate Yosuke and Strength invite branches. The Yosuke call requires room entry to receive it and acceptance of the Yosuke invite; the Strength row has its own acceptance condition. Keep both separate from the Golden Calendar's room-entry special-invite marker and the Nov22/23/24 daytime Yosuke/Chie/Rise invite entries.

The November and December closure datasets were corrected to retain these expanded per-link date unions. No central coverage classifications or aggregate totals changed.


## January 2012 month-level closure — 2026-12-03

- [x] Review all January 1–31 calendar labels across the 13-category scope (403 date/category cells).
- [x] Preserve January 5, 7 and 8 as fixed skipped labels (39 fixed-skip cells); 28 dates remain route-inclusive (364 cells).
- [x] Reconcile New Year restrictions, January 3–6 story dates, January 9 return transition and January 10 ordinary schedule resumption.
- [x] Retain the January 8/10 Tanaka conflict for one bundle pair; do not duplicate the offer.
- [x] Audit per-link evening candidates, New Year invitation, January outings, homework invitation states, classroom/cooking, books, fusion forecasts, dated stock and conditional job candidates.
- [ ] Continue with February 1–15 and March 19–20 only after this January closure; preserve the February Valentine's trigger conflict, exam restrictions, Marie/Hollow Forest route, February 15 transition and March 19/20 distinction.

The audit is research-only. Its 403 review cells do not alter the 3,978-cell central coverage classifications or aggregate status totals. January 30 movie-route disagreement, outing invitation-stage gaps, January 8/10 Tanaka date conflict, ordinary shop inventory gaps and direct Switch capture limitations remain explicit.

January per-link evening-hangout candidate union: 21 dates (Jan 10–21 except Jan 22, plus Jan 23–31). Keep this separate from the Golden Calendar's Arcana availability matrix and preserve each source row's sequence/rank/relationship conditions.


### February 1–15 and March 19–20 closure (2026-12-03)

- [x] Review February 1–15 across all 13 categories (195 date/category cells).
- [x] Review March 19–20 across all 13 categories (26 date/category cells).
- [x] Preserve February 1–5 conditional free-time, February 4 homework continuation, February 6–10 exam restrictions, February 11–12 ski-trip story dates, February 13 conditional Marie/Hollow Forest access, February 14 exam results/Valentine's event and February 15 story transition.
- [x] Preserve February 13 versus February 14 Valentine's invitation trigger conflict; invitation trigger, receipt, eligibility, acceptance, event availability and completion remain separate.
- [x] Keep March 19 packing/departure story date distinct from March 20 final playable day. Farewell activity remains metadata-only.
- [ ] Direct North American Switch capture, exhaustive daily shop inventory and exhaustive February job-shift availability remain open research gaps.

The dedicated audit is `data/february-march-13-category-month-closure-audit.js`. This closes the late-calendar month-level reconciliation. No aggregate coverage classifications or totals were changed; the 221 review cells are a month-level evidence reconciliation, not a new addition to the 3,978-cell denominator.


## 2026-12-03 — Full-game research continuation after late-calendar closure

The branch has moved beyond the verified late-calendar closure checkpoint. November, December, January, February 1–15 and March 19–20 remain closed; do not reopen them absent material new evidence.

The next chronological unfinished block is **April 11–30**, followed by May 1–22. Added `data/april-13-category-research-audit.js`, a first-pass review of all 13 categories across 20 April dates (260 review cells). It is not a month-closure claim and does not change the central 3,978-cell evidence ledger or aggregate totals.

April's next specific work: ordinary Social Link candidate overlay; April 24 invitation-stage reconciliation; April fusion forecast cross-check against the deduplicated forecast owner; dated shop/book/job unlock versus completion checks. Preserve April 20/22/25/29 optional evening candidate discrepancies and the April 29 deadline/story restriction. Once April is fully reconciled, continue into May 1–22. Retain source/platform caveats and the metadata-only spoiler boundary.


## April 2011 research follow-up — 2026-12-03

The April 18–29 ordinary candidate overlay, April 24 Strength invitation-stage reconciliation, nine positive fusion forecast cross-checks and April 18–23 shop/book/job review are recorded in `data/april-reconciliation-followup.js`. The earlier first-pass 260-cell review remains open, not closed.

A correction to the April 25 optional-evening date audit now recognizes that the Golden Calendar matrix marks Strength at Night and Neoseeker lists Kou/Daisuke among night candidates. This supports the time slot only; the optional-event sequence remains metadata-only. April 20, April 22 and April 29 retain their distinct conflicts/uncertainties.

**Next priority:** finish April category closure without repeating completed sub-audits. Special Study is source-scoped no-entry in TenSquare3's per-link index; April 17 Jersey / Teddie item grants / Yosuke ¥5,000 cash reward, conditional missables, six Pub exchange requirements, eight Shiroku Store stock prices and three bookstore items/prices are documented. Preserve the Daisuke 04/25 weekday conflict and the unresolved earliest jewel-based equipment exchange date (hXcHector's April 19 Pub visit is a bug trade; the Fandom source claims April 20 for jewel exchange). Resolve or explicitly classify the remaining optional-outing scope, April 24 route-specific phone rows, April 29 early-clear question, ordinary candidate/route coverage, classroom/cooking, job shifts and walkthrough references. Only after all 13 categories have defensible source-scoped classifications should work proceed to May 1–22. Do not reopen November–March or change aggregate coverage totals without date-level justification.


## June 2011 monthly closure — 2026-12-03

June 1–30 has passed the monthly closure gate at the evidence-limited standard defined in `MONTHLY_RESEARCH_WORKFLOW.md`. The new `data/june-13-category-month-closure-audit.js` records 30 dates × 13 categories = 390 reviewed cells, zero applicable `not_researched` cells, all 13 category classifications and the remaining platform/source limitations. Existing aggregate totals were not changed. The 27 indexed/unverified Neoseeker candidate dates and all source conflicts remain visible; closure is not a claim of direct Switch verification.

April and May remain strictly deferred. No July research was performed. **Next eligible month: July 2011.**

## 2026-12-03 — August 2011 research closure; player-facing gate remains open

Completed August 1–31 across all 13 canonical categories: 31 dates × 13 categories = 403 cells, zero applicable not-researched cells. The research-only closure record is data/august-13-category-month-closure-audit.js. August status totals: 225 verified no-entry (source-scoped), 73 indexed/unverified, 63 conditional, 35 source-cross-checked, 5 source-conflict and 2 save-dependent.

Completed in this batch:
- [x] Re-established the research branch at its actual head before editing; preserved the existing June/July closure records.
- [x] Classified all 403 August date/category cells and updated the central coverage calculation.
- [x] Reconciled the August 2/6 Fusion Forecast conflicts, August 9 vending-machine refill conflict and August 21 Divine Way route conflict.
- [x] Added itemized Yomenaido, Shiroku Store, Croco Fur and Tanaka stock details, with offer windows and one-set-only rules.
- [x] Added the August 26 Nanako homework answer to the canonical answer owner.
- [x] Added Marie poem/availability trigger notes and full August Quest 36, 39 and 40 lifecycle steps.
- [x] Added closure, source-ledger, coverage and player-facing readiness documentation and regression assertions.
- [x] Preserved the published v0.8.25 UI layer; no duplicate UI work.

**Player-facing readiness: PARTIAL / NOT PASSED.** The review identifies remaining August work: a complete story-choice/Social Link rank-up answer overlay; an evidence-backed Void Quest / Shadow Mitsuo preparation card; and a full August-active quest-owner-to-daily-plan lifecycle check. The date-specific walkthrough roster, optional candidates, some shop stock and route-specific sources remain explicitly qualified.

**Do not start September.** The next task is an August readiness-only follow-up, not another 13-category audit. Resolve the readiness blockers and pass the readiness gate before September becomes eligible. April and May remain skipped; June and July remain closed. PR #87 remains untouched. No research merge or deployment is authorized.


## August readiness-only integration update — 2026-12-03

The post-Void Quest omelette answer now has a trigger-aware data owner and Daily Plan consumer. Its trigger is clearing Void Quest, not a fixed date; it is shown as a conditional reference within the August 1–12 rescue window. The best answer is sourced as +2 base / +3 with a matching Justice Persona; other choices retain source-relative effects only. The Daily Plan also exposes accepted/collected August quest lifecycles Q5, Q27 and Q29–Q40 from the canonical quest owner, including source notes and prerequisites, without inferring acceptance.

This is a narrow readiness integration, not a repeat of v0.8.25 UI work. The gate remains open because August Social Link answer coverage and fixed-story answer reconciliation are still partial. September remains blocked. No research merge or deployment is authorized.


### Exact-head test status — 2026-12-03

Current readiness branch head: `61164cfabcb579e3d732f7563eb01941bbf59e00`. The new smoke assertions are committed but have not yet been executed on this head. Actions #1964 (978/978) belongs to the parent commit `909297771ba261ac33ab8255249fb3df702fe9ab`; do not carry that result forward as verification of the new changes. Readiness remains blocked pending exact-head smoke and the outstanding answer-coverage work.


### CI failure correction — 2026-12-03

Actions #1967 failed in the new triggered-answer Daily Plan consumer because the source-map variable was referenced under the wrong name. The consumer now references `socialPlanSources`. Re-run exact-head smoke; readiness remains blocked.


### August answer-coverage candidate roster — 2026-12-03

A route-specific XBSX walkthrough lists 12 August Social Link rank-up transitions. Current answer-owner matches: Magician 4→5 and 5→6. Remaining candidates without answer records: Temperance 6→7, Star 3→4, Lovers 1→2, Lovers 2→3, Justice 6→7, Lovers 3→4, Death 1→2, Emperor 3→4, Lovers 4→5 and Lovers 5→6. This is a candidate schedule, not Switch-verified guaranteed availability. Research each progression type and prerequisites before adding answer records. August remains open; September blocked.


### August rank-up answer owner expansion — 2026-12-03

Added the missing route-schedule answer records for Lovers ranks 1→2 through 5→6, Emperor 3→4, Justice 6→7, Death 1→2 and Temperance 6→7. Star 3→4 is recorded as automatic dungeon-clear story progression. The sample-route roster's 12 August transitions now map to answer/story records, with matching-Arcana multiplier stored separately from base CP. The XBSX guide's August 9 Lovers date conflicts with its weekly availability table and remains conditional. Full datebook candidate and alternate club-route reconciliation is still required.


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


**Next eligible research month: September 2011.** Start a new September-only monthly research closure chat. Preserve April/May skip, June/July closure, August closure/readiness pass, and the one-month-per-chat rule.


## Current eligibility checkpoint — September 2011 (2026-12-03)

- September research data: **390/390 cells classified across all 13 categories**, zero not-researched cells.
- Player-facing Daily Plan integration: reviewed and PASS; existing renderer reused, no UI redesign.
- Quest 41–46 lifecycle details and the September 11 Pyro Jack Doll deadline are integrated.
- Source conflicts, platform limits, conditional invitations, weather, shop stock, TV Shopping, Fusion Forecast and job shifts remain explicit.
- Optional hangouts/outings remain metadata-only; seven-day future-detail boundary preserved.
- August 403/403 closure and separate readiness PASS untouched. April/May skipped; June/July/August remain closed.
- **October 2011 has 403/403 classifications and player-facing readiness PASS; exact-head smoke #2056 passed 1,039/1,039. November 2011 is active and OPEN.**
- PR #87 untouched. No merge or deployment.


## October 2011 formal closure — 2026-12-03

October's 403 date/category cells are explicitly classified and reconciled to the central coverage grid. The separate player-facing readiness review is PASS with documented evidence limits. The full-grid status totals are now 702 / 607 / 1,870 / 310 / 87 / 14 / 388 across 3,978 cells. Exact-head smoke #2056 passed **1,039/1,039** on closure commit `9b595fd3fcabf773c104475ceb33e86da94956f3` ([run #2056](https://github.com/smudge3000/p0gger0n1/actions/runs/47205757087)). November is active; the prior source-scope review is not the formal 390-row closure.


Final gate: all October closure checks passed, including the exact-head 1,039/1,039 smoke run. November research is active. The earlier category-level source review is being reconciled to explicit date-level classifications, the central coverage tracker and the separate player-facing readiness gate.


## November research follow-up — Japanese Golden quest comparison (2026-12-03)

**New source directly reviewed:** [Privespa — Persona4 the Golden: Quests](https://privespa.org/p4g/quest.html), Japanese-language, Golden-specific, platform not specified. Relevant quest entries were inspected directly. This is supplementary evidence, not North American Switch capture. Full provenance and source-by-source details are recorded in the latest November supplement in SOURCES.md.

New reconciliation:
- Quest 52: Privespa independently supports Quest 36 as the prerequisite, strengthening the Vita Activities claim over RPG Site's Quest 28. Privespa gives November 23 as the linked quest-line deadline, conflicting with RPG Site's November 17 cutoff. Its Japanese reward label also needs reconciliation against the English Chain Bead label.
- Quest 55: Privespa lists Quest 42 as prerequisite, while RPG Site and SteamSolo list Quest 47. Still unresolved.
- Quest 56: Privespa and SteamSolo support Quest 2; RPG Site lists Quest 1. Quest 2 is currently better supported, but preserve the conflict.
- Quest 53: Privespa lists November 1 onward; RPG Site lists October 31. Preserve the one-day availability conflict and the shared November 23 deadline claim.
- Quest 51: Privespa adds an October 13-or-later date with Quest 24 prerequisite, differing from RPG Site's October 9. Keep the date conflict.

**Next research:** translate/verify the Japanese Quest 52 reward identity and Quest 57 naming against the English quest numbering; seek an independent Golden reference for Quest 55's prerequisite; continue date-level November candidate-roster reconciliation and unresolved shop/TV evidence. Do not promote any of these findings into formal coverage statuses or canonical data during Phase 1.

November remains OPEN. December remains BLOCKED. No implementation, tests, coverage ledger changes, UI changes or save changes were made.

## November research checkpoint — 2026-12-03 follow-up

- Continued evidence-only research; no code, canonical data, formal coverage classifications, central aggregates, UI, tests or save structures changed.
- New direct hXcHector Golden-guide inspection strengthens Quest 55's Quest 42 prerequisite (now favoured over Quest 47, while preserving RPG Site/SteamSolo disagreement), Quest 56's Quest 2 prerequisite (RPG Site's Quest 1 remains a conflict), and Quest 57's Fire Signal reward label (Assault Signal wording remains in other references).
- Full source provenance, access methods and platform labels are recorded in the newest dated SOURCES.md supplement.
- November remains OPEN. Formal 390-row date/category classifications, central coverage reconciliation and player-facing readiness remain pending. December remains BLOCKED.

## November evidence checkpoint — 2026-12-03 quest follow-up

- Directly inspected GameRiv's Golden quest guide and ArcanaFuse's missables reference. The November 17 cutoff for Quests 30/35/36/43/52 is now supported by several English Golden/community references; Privespa's November 23 deadline remains a conflicting Japanese Golden claim. Quest 53's October 31 first-availability date has stronger support than November 1; a November 7 walkthrough mention is not first-availability proof.
- Quest 55's Quest 42/Quest 47 prerequisite remains unresolved. Quest 56 now strongly favours Quest 2; Quest 57 strongly favours Fire Signal over the alternate Assault Signal label.
- Detailed provenance, source access and platform limits are in the newest dated SOURCES.md follow-up. No canonical data, formal classifications, coverage aggregates, UI, tests or save structures changed.
- November remains OPEN; December remains BLOCKED.


## November research follow-up — Tanaka late-November source comparison (2026-12-03)

- Directly inspected the Megami Tensei Wiki Tanaka mechanics and Golden offer table. The itemized Golden table lists November 6, 13 and 20, then resumes January; it has no November 27 offer pair.
- The shared Persona 4 / Persona 4 Golden mechanics summary says purchase availability changes during the November fog period, distinguishing programme viewing from the ability to place an order. This is a plausible explanation for the existing selected-route/calendar disagreement, not proof of the November 27 broadcast state.
- Preserve November 27 as a source conflict. Do not infer an item pair or treat the missing table row as proof that the programme could not be viewed.
- Full provenance, platform caveat and access details are recorded in SOURCES.md. No code, canonical data, formal classifications, coverage aggregates, UI, tests or save structures changed.
- November remains OPEN; December remains BLOCKED.


## November research follow-up — school-answer, Quest 54 and November 27 programme evidence (2026-12-03)

- **November 1 school answer:** four directly inspected Golden/Vita answer references agree. The conflicting line in Zoel's walkthrough is likely legacy PS2-derived carryover; its own introduction says most of the guide is based on PS2 material and that copied errors remain. Keep the source-quality caveat, but do not treat that line as equal-weight Golden evidence.
- **Quest 54:** RPG Site and the Vita Uruhara quest catalogue explicitly list November 1; Zoel's chronological guide also lists it. RagingTasmanian and Neoseeker record a November 3 route/daybook availability mention, while the Vita Activities index says November 6? and requires Okina City to be unlocked. November 1 is the best-supported earliest listed date, but actual access/acceptance remains conditional on Okina availability. Keep eligibility, access, acceptance and progress separate.
- **November 27 programme:** a directly opened Vita walkthrough now also records the programme as viewable but says there is nothing useful for sale. This corroborates the XBSX selected-route viewing entry, but the Japanese-guidebook-derived calendar still omits the marker and the itemized Golden offer table has no November 27 pair. Do not invent an offer or claim the disagreement is fully resolved.
- Full URLs, source dates, platform labels, access methods and exact source sections are recorded in the newest SOURCES.md supplement.
- Research/documentation only. No code, canonical gameplay data, formal coverage classifications, central aggregates, UI, tests or save structures changed. November remains OPEN; December remains BLOCKED.


## November research follow-up — supplementary quest comparison (2026-12-03)

- Directly opened Sharbit Guide's Golden-specific Quest 51–59 table (platform unspecified). It adds a November 1 Quest 54 date claim, supports Quest 42 as Quest 55's prerequisite against competing Quest 47 claims, and uses Assault Signal x3 where other English guides use Fire Signal x3.
- Sharbit agrees with Quest 36 as the prerequisite and Bead Chain as the English reward identity for the preceding linked request. The Japanese Privespa reward string was cross-checked against an indexed bilingual item reference; that item page itself was not directly accessible.
- Sharbit's October 12 date for Quest 51 adds a further October 9/13 conflict. Preserve it as a cross-month source claim only; October remains closed and is not reopened.
- No formal November classifications, canonical data, central aggregates, UI, tests or save structures changed. November remains OPEN; December remains BLOCKED.


## November research follow-up — Quest 57 item identity and Quest 55 prerequisite (2026-12-03)

- Directly inspected the Japanese Golden item register: the item 強襲の狼煙 is listed as a Quest 57 reward. Privespa independently lists the same Japanese item for Quest 57, and the Steam Community quest guide labels its Quest 57 reward **Assault Signal x3**. The bilingual item crosswalk also maps 強襲の狼煙 to Assault Signal, but that crosswalk was search-indexed only. Assault Signal is now the best-supported English item identity; retain Fire Signal source wording as a documented discrepancy rather than treating both labels as equally supported.
- The directly opened Steam Community guide also lists Quest 42 as Quest 55's prerequisite, adding support to Privespa, Sharbit and hXcHector. RPG Site, GameRiv and SteamSolo continue to list Quest 47. Keep the prerequisite conflict open because guide independence/source ancestry is not fully established.
- Full provenance, page sections, access methods and platform limits are recorded in the newest SOURCES.md supplement. No code, canonical data, formal classifications, central aggregates, UI, tests or save structures changed.
- November remains OPEN; December remains BLOCKED.


## Current November research note — 2026-12-03

**Source filter:** continue November using only English-language US sources or sources demonstrably covering the North American English release. Exclude Japanese-language/Japanese-guidebook sources and non-US publishers from new adjudication. Do not assume an author is American because a guide is in English or hosted on a US site. See the dated US-only evidence note in SOURCES.md.

**Progress:** the US-authored PC Gamer classroom-answer reference was directly checked and corroborates the existing November answer dates. A US creator's full English Vita playthrough is identified, but its November episode/date mapping is not yet directly verified. No direct North American Switch recording has been established. This is not enough to close the November date-level evidence review. Keep November OPEN and December BLOCKED.


## User-used reference added — IGN Persona 4 Golden day page (2026-12-03)

- The user personally uses the [IGN June 9th day page](https://www.ign.com/wikis/shin-megami-tensei-persona-4-golden/June_9th). Track it as a practical, user-used reference in SOURCES.md, not as automatically verified evidence.
- Direct retrieval was blocked during this check. Page contents, individual contributor attribution and platform/build remain unverified.
- Keep the current November US-origin source restriction intact. Do not infer that the page qualifies for US-only adjudication from the IGN name, user familiarity or URL alone. If the page becomes relevant to an active research date, inspect accessible claims and establish provenance before assigning evidentiary weight.
- No month status, formal classification, canonical data, coverage aggregate, UI or test changed.


## November US-creator source-access follow-up — 2026-12-03

- Rechecked the US creator lead and indexed metadata for five consecutive JohneAwesome episodes. Let's Play Index identifies the creator as American; the episode descriptions identify an English-commentated Vita series.
- The inspected metadata does not show a verified November in-game date. The videos were not played or frame-reviewed, so episode order is not used to infer date coverage.
- IGN's user-used June 9th page remains inaccessible; contributor and platform/build remain unverified. It is retained as a user-used reference, not accepted as US-origin evidence.
- No new date-level November claim or formal classification was established. Continue seeking directly inspectable US-origin English evidence and keep the date audit open.
- Research/documentation only. No application code, canonical data, classifications, aggregates, UI, tests or save structures changed. November remains OPEN; December remains BLOCKED.


## December 2011 Phase 1 exit checkpoint — 2026-12-04

**December Phase 1 research/documentation pass: READY FOR HANDOFF. December monthly closure: OPEN, not claimed.** The existing registered English-language sources have been rechecked as far as current retrieval allows. Remaining conflicts and inaccessible references are explicitly recorded in the latest December section of SOURCES.md. No new sources were discovered.

- Reconciled the distinct Dec22 recommended Christmas-event cutoff, Dec23/24 calendar-skip claim and Dec24 absolute dungeon deadline. The Dec23-versus-Dec24 transition disagreement remains unresolved; the accessible Quest Compendium page does not establish the competing context.
- Marie Rank 10 before dungeon clear is retained as the prerequisite. The page's Dec8–23 general availability and reported Dec22/23 practical deadline range are not a guaranteed Dec23 slot or universal hard deadline.
- Seasonal invitation trigger, eligibility, receipt, acceptance, event availability and completion remain separate metadata-only states. The XBSX index body is inaccessible; no scene content is recorded.
- The 11 previously indexed positive December Fusion Forecast dates are not newly body-verified. The XBSX page header does not prove its table contents.
- IGN Dec8/22/23/24 pages and TenSquare3 forecast/social index bodies remain inaccessible on the latest direct retrieval attempt. Do not infer source silence or negative evidence from access failures.
- Existing selected-route jobs remain conditional. No December book/Tanaka row omissions establish that shops are closed or empty. Costume claims remain Vita supplementary evidence. No direct North American Switch capture is established.

Historical Phase 1 scope statement: the 403-row review was then only a source-scope baseline. Phase 2 has since added the 351-row formal matrix and central coverage integration; see the current checkpoint at the top of this roadmap.

**Actions:** exact-head run [#2168](https://github.com/smudge3000/p0gger0n1/actions/runs/47256226134) ran on `322c72a2295f7e93d79bcdc003aef8737300ac24` and failed **1,054/1,055**. The sole failure is the stale assertion that README/ROADMAP still identify November as active Phase 2 and December as blocked. November remains CLOSED; this stale expectation does not reopen it. Do not repair or rerun during Phase 1.

**Next gate:** December's formal date/category classification, central coverage reconciliation and separate player-facing readiness review remain outstanding. Phase 1 is ready for handoff; Phase 2 has not been started or authorized by this checkpoint. PR #87 remains untouched; no merge or deployment. Keep optional activities metadata-only and preserve the seven-day spoiler boundary.


## Current December Phase 2 evidence checkpoint — 2026-12-04

The user authorized December Phase 2 for evidence reconciliation and documentation. **The user authorized Phase 2.** The current scope remains evidence-only; it does not authorize UI, implementation or testing work.

- Starting branch head for this follow-up: `475b5508b5ad3b08c74d3aba5f26df6fb3382a0d`.
- Exact-head automatic Actions #2290 (run `47403868920`) completed with **1,077/1,079 passed**. The two failures are documentation assertions: an old PR #87 candidate-version assertion expects an unsupported v0.8.28 label, and a current-month wording assertion. Do not falsify the candidate version. The accurate current-month wording is now explicit in this checkpoint. No manual tests or reruns were performed.
- A materially different search-index retrieval exposed additional extracts from the already-registered TenSquare3 / GameFAQs XBSX source family: date-specific December walkthrough entries, positive per-link evening-hangout candidate dates and the 11 existing December Fusion Forecast effects. Direct page opening remains unavailable. These are indexed-only XBSX evidence, not directly inspected full page bodies or North American Switch capture. See the newest dated supplement in `SOURCES.md` and the readiness audit.
- This improves evidence inventory but does not establish exhaustive rosters, universal availability, every invitation stage, complete quest/item routes or direct Switch behavior. Optional activities remain metadata-only. The seven-day spoiler boundary remains mandatory.
- Formal December status is unchanged: 351 applicable cells; 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent`, 34 `source_cross_checked`; 52 fixed skips separately not applicable. The 92 gaps remain 11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast and 11 jobShifts. Central coverage remains 3,978 cells / 306 reachable dates.
- **December monthly closure: OPEN. Player-facing readiness: NOT PASSED.** No canonical gameplay data, formal classifications, central aggregates, application code, UI, tests or save structures changed.
- PR #87 remains untouched. No merge, deployment or publication. Do not begin UI/content work until both closure gates pass and the user explicitly authorizes the transition.

Legacy documentation-contract note: the older phrase `December 2011 Phase 2 — implementation and verification active` is retained only as a historical smoke-assertion label. It does not describe the current authorization or permit implementation; the current scope is evidence reconciliation and documentation only.


## IGN primary-reference rule and December evidence adjudication — 2026-12-04

The user has reaffirmed that the already-registered IGN Persona 4 Golden day-by-day guide is the primary practical reference. Consult the relevant IGN day page first when accessible, and use it as the default choice for a directly comparable claim when registered sources disagree. Preserve the competing evidence and platform/version caveats. The user-used reference page is [IGN June 9th](https://www.ign.com/wikis/shin-megami-tensei-persona-4-golden/June_9th). This does not authorize new source discovery.

The relevant registered IGN pages could not be retrieved in this pass, including the June 9 reference and the previously attempted December day pages. Therefore, no claim has been attributed to IGN and no disagreement has been resolved by guessing what IGN says. When IGN is inaccessible or does not directly address a claim, retain the uncertainty.

The December evidence-backed classification review is complete for the newly recovered indexed extracts. **No formal status change was justified:** the 11 indexed Fusion Forecast dates already have `indexed_unverified` status; the optional-event index only adds or affirms positive candidate metadata within the already-classified Dec8–23 window; the daily walkthrough index is not exhaustive enough to prove missing-category absence or fill the remaining date-specific missable, invitation, outing or job rows; and the recurring job evidence already supports the Dec8–23 conditional window. No omission from an incomplete index is treated as verified no-entry.

The formal December matrix therefore remains 351 applicable rows: 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent` and 34 `source_cross_checked`; 52 fixed skips remain separately not applicable. Central coverage remains 3,978 cells across 306 reachable dates: 563 `not_researched`, 836 `indexed_unverified`, 1,750 `verified_no_entry`, 348 `conditional_entry`, 89 `source_conflict`, 20 `save_dependent` and 372 `source_cross_checked`. December remains OPEN; player-facing readiness remains NOT PASSED. No UI, app code, tests, save structures, PRs or deployments were changed.


## Current December Phase 2 checkpoint — 2026-12-04

November 2011 is **CLOSED**. December monthly closure remains **OPEN**. The user authorized Phase 2. The historical smoke-assertion label `December 2011 Phase 2 — implementation and verification active` is retained as a literal compatibility marker only; the actual current scope is research/evidence reconciliation and player-facing readiness, not application implementation.

Published GitHub Pages version: **v0.8.25 live**. Research branch **Branch candidate (not deployed):** v0.8.29. PR #87 is a separate June–July candidate on `research/june-july-playthrough-readiness`; its `index.html` identifies v0.8.24. PR #87 remains open, draft and unmerged. PR #85 is merged; PR #86 remains open; PR #88 is merged. The current exact branch head and latest smoke result are tracked on the pull request. June candidate state and July closure state remain documented there; do not alter PR #87 during December research.

December's 351 applicable cells now have zero `not_researched` rows: 27 indexed_unverified, 218 verified_no_entry, 58 conditional_entry, 1 source_conflict, 2 save_dependent and 45 source_cross_checked. The 52 fixed skips remain separately not applicable. Central coverage: 3,978 cells / 306 dates — 471 / 825 / 1,840 / 350 / 89 / 20 / 383 in the standard status order. Player-facing readiness remains NOT PASSED; December remains OPEN until both gates pass. No merge, deployment or publication.



## December research-gate status — 2026-12-04

**Formal research gate: PASS. Player-facing readiness: NOT PASSED. December monthly closure remains OPEN.** The formal matrix contains 351 applicable cells and zero `not_researched` rows: 27 indexed_unverified, 218 verified_no_entry, 58 conditional_entry, 1 source_conflict, 2 save_dependent and 45 source_cross_checked. The 52 fixed skipped dates remain separately not applicable.

Central coverage is 3,978 cells / 306 reachable dates: 471 / 825 / 1,840 / 350 / 89 / 20 / 383 in standard status order. Published GitHub Pages remains v0.8.25 live; the research branch candidate is v0.8.28 and is not deployed. PR #87 remains a separate open/draft/unmerged June–July candidate (v0.8.24 on its own branch) and is untouched. No UI/content work, merge, deployment or publication is authorized yet.

## Persona research checkpoint — 2026-12-04 (level 46 complete)

The current research log now covers 106 of 205 profiles when the 11 previously completed text-only profiles are included: 90 existing canonical profiles, 11 carried-forward profiles from levels 41–44, two newly researched profiles at level 45 and three at level 46. The canonical profile module still contains 90 records; no data integration has occurred.

The level-45 and level-46 research adds 35 natural progression rows and identifies seven natural-skill definitions absent from the existing catalogue. The five newly researched profiles have 653 source-reported normal recipe pairs in total. Full pair extraction and formula validation remain open. Skill-card normalization, inheritance edge cases, worked inherited-skill chains and the separate fusion-mechanics workstream remain open.

The next research batch is the four unresearched profiles at base level 47. See PERSONA_DATABASE_RESEARCH.md for the detailed notes and source caveats. Do not repeat the completed level-41–46 profiles.



## Persona database research — next checkpoint (2026-12-04)

- All-205 profile research: **110/205 covered; 95 remaining**. Next ascending-level batch: three profiles at base level 48.
- The level-47 batch adds 26 natural skill progression rows, six missing natural-skill definitions, and 699 source-reported normal recipes. Recipe extraction/validation remains incomplete; the complete eight-pair set is transcribed for one result only.
- Explicitly include the 23 Arcana Rank-10 Social Link reward Personas and seven party-member Persona evolution chains in the same profile/acquisition/skill/card/fusion audit. Record max-rank and story prerequisites; do not treat them as an optional side catalogue.
- Remaining work includes full normal/special recipe coverage, all card acquisition routes, inheritance edge cases, source-backed inherited-skill chains, and the separate fusion-mechanics audit. Documentation-only remains the authorized scope.


## Persona research checkpoint — 2026-12-04 (level 48 complete)

- Full Persona profile research: **historical 113/226 (110/205 standalone + 3/21 party forms) covered; 113 individual forms remaining at that historical checkpoint**. Levels 41–48 are complete for the current pass; next ascending-level batch is base level 49.
- The level-48 batch adds 22 natural progression rows, five newly identified missing natural-skill definitions, and 706 source-reported normal recipes. Cumulative unique missing-skill backlog: 18. Cumulative source-reported normal recipes across levels 45–48: 2,058.
- The 90 canonical profile records remain unchanged. The 11 prior text-only profiles remain carried forward; 12 new profiles are documented in the research log.
- Social Link scope remains explicit: 23 Arcana Rank-10 reward Personas and seven party-member Persona evolution chains are subsets of the same 205 target.
- Remaining work: full recipe extraction/validation, complete card acquisition normalization, missing skill definitions, inheritance edge cases, source-backed inherited-skill chains and the separate fusion-mechanics audit. Research remains documentation-only; no canonical data, app/UI, tests, save structures, PRs or deployments changed.


## Persona research update — grouped 49–70 source audit (2026-12-04)

The detailed research log now contains an expanded source-audit checkpoint for the active 57-entry batch. Overall coverage remains **historical 113/226 (110/205 standalone + 3/21 party forms)** (113 individual forms remaining at that historical checkpoint); **0/57** profiles in the batch meet the complete standard, with **18 partially reviewed** and **39 requiring full profile audit** under the current handoff classification. The log records source-reported recipe counts for the preliminary 49–55 interval, separates fixed special-fusion results from normal two-Persona counts, and flags a roster/crosswalk denominator reconciliation still required. These source checks do not count as completed profiles. All remaining profile fields, skill-card acquisition, per-skill inheritance, complete recipe extraction, prerequisites and Social Link/evolution gates remain open. No canonical data, application code, UI, tests, save structures, PRs or deployments were changed.


## Persona 49–70 skill-card crosswalk update — 2026-12-04

The detailed Persona research log now includes a direct crosswalk of registered Golden skill-card catalogue entries to Chagall donor Personas within the active 49–70 band, with card price, Shuffle Time rank and the catalogue's donor-level field kept distinct from Persona base level. This is supporting evidence only; natural progression, donor-level semantics, first-acquisition route and all remaining profile fields still require profile-level verification. Batch completion remains 0/57 fully researched, 18 partially reviewed, 39 requiring full profile audit; overall coverage remains historical 113/226 (110/205 standalone + 3/21 party forms). No profile has been promoted based on this catalogue crosswalk.


## Persona research checkpoint — 2026-12-04

The grouped base-level 49–70 research batch remains OPEN. The former 57-entry denominator counts roster rows; the level-55 Fortune row groups three distinct party-Persona forms, so the batch represents 59 individual Persona forms. Current row-level status remains 18 partially reviewed rows and 39 requiring full audits; after expanding the grouped evolution row, 41 individual-form audits remain. No profile in this batch is yet promoted to complete under the full checklist. Overall Persona coverage remains historical 113/226 (110/205 standalone + 3/21 party forms). Detailed reconciliation and source-reported profile-page findings are in PERSONA_DATABASE_RESEARCH.md section 19. Research is documentation-only; no canonical data, app/UI, tests, save structures, PRs or deployments changed. No tests were run.


## Persona 49–53 combat-profile extraction — 2026-12-04

The research log now contains a source-transcribed combat-profile layer for nine existing partially reviewed profiles in the 49–53 base-level interval: five base stats, seven affinities, innate/natural skills with exact levels, skill costs/effects/targets, inheritance labels, source-reported recipe counts and visible recipe coverage. This is not full profile completion: seven profiles expose only the easiest 25 of larger recipe sets, and independent corroboration, individual skill inheritance restrictions, full acquisition conditions, complete skill-card routes and Social Link/evolution prerequisites remain open. Batch status remains 0 fully researched, 18 partially reviewed roster rows, 39 roster rows requiring full audits (41 individual-form audits after expanding the grouped evolution row); overall coverage remains historical 113/226 (110/205 standalone + 3/21 party forms). No canonical data, app/UI, tests, save structures, PRs or deployments changed; no tests were run.


## Superseding current status — December closed; Persona 49–70 research active (2026-12-04)

December 2011 is **CLOSED** and must not be reopened or repeated. The formal 351-cell matrix and the separate player-facing readiness gate are both recorded PASS with documented limitations; 52 fixed skips remain separately not applicable. The matrix totals are 0 not_researched, 27 indexed_unverified, 218 verified_no_entry, 58 conditional_entry, 1 source_conflict, 2 save_dependent and 45 source_cross_checked. The central 3,978-cell / 306-date totals remain 471 / 825 / 1,840 / 350 / 89 / 20 / 383 in the standard status order. Manual device, keyboard and screen-reader QA is a documented follow-up, not a reason to reopen the month.

**Active phase:** documentation-only research for the grouped Persona 49–70 batch. Use only already-registered English-language sources. No new source discovery, videos or creator playthroughs. Keep all profile fields partial until every required checklist field has evidence. Preserve the current denominator (57 roster rows / 59 individual forms; 18 partially reviewed rows; 39 row-level audits and 41 individual-form audits remaining; 0 complete profiles). The latest direct source pass opened 38 distinct standalone 56–70 profile pages, but the roster's expected 39-row remainder still has one unresolved row-count discrepancy. Do not change the denominator until reconciled.

Do not touch canonical Persona data, application code, UI, tests, save structures, PRs or deployments; do not run tests. After the full 49–70 batch is genuinely complete, proceed to the next band, 71–100, without repeating level 70 (already included in the current batch).


## Persona 49–70 evidence follow-up — 2026-12-04

The registered VelvetCalc special-fusion guide confirms ingredient sets for Yatsufusa, Tam Lin and Trumpeter. Six explicit MTWildwood P4G profile sections (Shiki-Ouji, Taowu, Jinn, Surt, Hariti, Tzitzimitl) align with VelvetCalc on the inspected fields. Use only explicit P4G sections when a MTWildwood page contains multiple game versions; its P4G dataset is Steam-based, not direct North American Switch evidence. These checks deepen partial evidence but do not complete a profile. Preserve the existing 57-row / 59-form denominator and the unresolved 38-visible-identities versus 39-remaining-row discrepancy.


## Persona 49–70 source validation update — 2026-12-04

MTWildwood explicit P4G sections independently corroborate base level, Arcana, five stats and seven affinities for 37/38 standalone level-56–70 profiles; Lakshmi's page was inaccessible. This source is Steam-based, not direct NA Switch evidence. Static source retrieval also cannot expose the complete high-count fusion pair lists: VelvetCalc and MTWildwood route full results through JavaScript calculators. Preserve this as a documented limitation, and do not treat sample recipes or counts as full recipe audits. Profile completion counts remain unchanged.


## Roster-count correction — Thor identified (2026-12-04)

The registered P4G roster explicitly lists Thor (Chariot, level 65), resolving the earlier 38-versus-39 discrepancy. The 56–70 band contains 39 standalone identities. MTWildwood independently corroborates 38/39 profile summaries; Lakshmi is the one inaccessible page. No profile is marked complete; research and checklist counts remain unchanged.


## Level-55 Persona extraction update — 2026-12-04

Abaddon, Niddhoggr and Kumbhanda now have direct stat, affinity and natural-skill extraction and independent MTWildwood P4G comparison. Sixteen of 17 standalone 49–55 profiles have these combat fields transcribed; Tam Lin's individual page remains inaccessible, though its special-fusion ingredients are confirmed. Keep the three level-55 Fortune evolution forms as separate audits. No profile promotion or count change.


## Grouped Fortune evolution profiles — 2026-12-04

Separate P4G profile extractions now exist for all three level-55 Fortune party-evolution forms, including distinct affinities, initial/natural skills, Social Link rewards, Bike skills and progression labels. Independent MTWildwood pages were inaccessible. Keep all three partial pending remaining checklist evidence and audit-count reconciliation; do not merge the forms or expose progression details before the encounter boundary.


## Level-56–70 natural-skill progression — 2026-12-04

All 39 VelvetCalc P4G profile pages in this interval now have innate skill lists and natural learned-skill names/levels transcribed in section 28 of PERSONA_DATABASE_RESEARCH.md. This is a single-source progression index only. Cross-reference every skill against the skill-definition catalogue and finish the separate inheritance, card, acquisition and recipe checklists before marking any profile complete. No count change.


## High-level skill-definition gap — 2026-12-04

The level-56–70 natural-skill index contains 121 unique names; 58 match the existing catalogue and 63 are missing from `data/persona-skills.js`. See section 29 for the exact list. Research these definitions from already-registered sources before profile completion. The canonical file remains untouched; this is a documentation-only audit.


## High-level skill-definition research — first batch (2026-12-04)

18/63 missing skill names now have dedicated registered-source definition pages transcribed; 45 remain. Preserve the Evade Physical ×3 (MTWildwood) versus ×1.4 (VelvetCalc) conflict; IGN was inaccessible. Do not modify the canonical skill catalogue under the current authorization. No profile completion count changes.


## High-level skill source-index coverage — 2026-12-04

All 63 names absent from `data/persona-skills.js` have baseline category/effect/cost entries in the registered MTWildwood P4G Skills index. Dedicated skill pages: 18/63 complete at the current detail level; 45 need deeper numeric/card-route review. Evade Physical remains unresolved: MTWildwood ×3 vs VelvetCalc ×1.4; IGN blocked. Do not modify canonical data under the current authorization.


## Skill-page availability refinement — 2026-12-04

For the 63 missing catalogue skills: 63/63 have index entries; 51/63 have dedicated individual pages (18 transcribed in detail, 33 opened but pending); 12/63 are index-only. See section 32. No canonical edits.


## High-level skill detail update — 2026-12-04

Eight more skill pages are transcribed. Current state for 63 missing catalogue names: 25 detailed (plus Null Ice already catalogued), 26 dedicated pages opened but pending transcription, 12 index-only. Skill Card presence is confirmed for the second-batch eight, but acquisition routes/timing remain open. No canonical changes.


## High-level skill detail update — 2026-12-04

Skill detail coverage is now 41/63 missing names (plus Null Ice already catalogued), 10 dedicated pages opened but pending transcription, and 12 index-only. All 63 have baseline P4G skill-index definitions. Preserve the Evade Physical conflict and leave canonical data unchanged.


## High-level skill definition status — 2026-12-04

Skill definition source coverage: 63/63 baseline index entries; 51/63 dedicated pages transcribed; 12/63 index-only. Preserve P4G versus original-P4 skill differences and the unresolved Evade Physical multiplier conflict. Skill Card presence is not first-acquisition route. No canonical data changes.


## High-level Skill Card crosswalk — 2026-12-04

All 63 missing skill names have a source-level Skill Card determination: 55 listed cards with price/rank/Chagall source, eight no-card skills. First-acquisition exceptions are recorded (Shuffle-Time-only, Chagall-only, Tanaka additional purchase). See section 37. Direct NA Switch verification and skill inheritance remain open.


## Inheritance category crosswalk — 2026-12-04

Category-level inheritance eligibility is mapped for 37/39 profiles from the registered English P4G matrix. The two Ailment-type profiles remain unresolved because the English chart has no Ailment inheritance row; do not use Japanese sources under the current source rule. Per-skill exceptions remain open. See section 38.


## Persona acquisition-route update — 2026-12-04

Source-level availability is mapped for all 39 profiles: 27 dungeon-available, 12 Fusion-listed. The registered GameFAQs Vita dungeon guide corroborates 23 of the 27 dungeon-location profiles, lists Seth as a conflicting Shuffle Time candidate, and omits four roster-listed profiles; see section 45 of PERSONA_DATABASE_RESEARCH.md. Recipe counts/easiest pairs and the fixed Trumpeter special fusion remain in section 22. No floor-level encounter data is supplied by the roster source. Full recipe-pair and direct Switch validation remain open.


## Level-56–70 fusion recipe research — 2026-12-04

Full derived recipe pairs are documented for all 38 normal-fusion targets (5,847 pairs); Trumpeter's fixed special fusion is recorded separately. Counts match VelvetCalc for all38. ArcanaFuse no-fallback alternative counts remain documented for White Rider, Belial and Hachiman. Direct Switch verification and the formula conflict remain open.


## Persona availability crosswalk — 49–70 (2026-12-04)

Source-level availability/progression is mapped for all 56 standalone profiles plus the three Fortune forms. Dungeon floors/encounter conditions are not provided by the roster source and are not inferred. Special-fusion classifications remain explicit.


## Fusion recipe research — 49–70 (2026-12-04)

Full derived recipe pairs are now documented for 15 normal-fusion profiles at levels 49–55 (2,331 pairs) and 38 profiles at levels 56–70 (5,847 pairs). Fixed special fusions for Yatsufusa, Tam Lin and Trumpeter are documented separately; the three Fortune forms are non-normal-fusion progression forms. Formula conflict for White Rider, Belial and Hachiman remains documented in the 56–70 file. Direct Switch verification remains open.


## ArcanaFuse cross-check — full 49–70 band (2026-12-04)

The 39 level-56–70 ArcanaFuse profile pages were checked against VelvetCalc with no observed base-stat, listed-affinity or visible natural-skill progression discrepancies. All 38 normal targets' first-listed ArcanaFuse recipe pairs appear in the derived lists. Across levels 49–70, 55/56 standalone profiles have two-source base-stat, affinity and visible natural-skill data; Tam Lin remains single-source. The separate MTWildwood comparison covers stats/affinities for 38/39 and natural-skill tables for a subset. Direct Switch validation and the three recipe-formula conflicts remain open.


## Persona 49–70 dungeon-pool cross-check — 2026-12-04

The registered GameFAQs Vita dungeon guide corroborates all ten dungeon-location profiles in the 49–55 band and 23 of 27 dungeon-location profiles in the 56–70 band. It lists Seth as a Shuffle Time candidate although the Golden roster says Fusion, and omits Byakko, Chernobog, Yurlungur and Tzitzimitl. These omissions are not negative evidence; the guide is Vita-labelled and does not provide Persona-specific encounter floors. Corrected roster counts: 27 dungeon-location / 12 Fusion-listed for levels 56–70; 37 / 19 across the full 49–70 standalone band. The 0 complete / 18 partial / 39 row audits / 41 individual-form audits / 113-of-205 counts are unchanged. See section 45 of PERSONA_DATABASE_RESEARCH.md. No canonical data or app code changed.


## GameRiv Persona cross-check — 2026-12-04

The registered GameRiv all-Personas article adds partial aggregate evidence for the three Fortune forms, but its Sukuna-Hikona base stats conflict with the Megami Tensei Wiki P4G profile. It also conflicts on Yatsufusa's base level and on several acquisition routes: Hariti, Mother Harlot, Tzitzimitl and Alilat. Preserve all disagreements and platform limits; no direct Switch validation is established. The article's 226-form count does not change the 205 roster denominator. No profile is promoted to complete and batch counts remain 0 / 18 / 39 / 41 / 113 of 205. See sections 27.5 and 46 of PERSONA_DATABASE_RESEARCH.md.


## Profile cross-check source distinction — 2026-12-04

The 55/56 ArcanaFuse-versus-VelvetCalc comparison covers base stats, listed affinities and visible natural-skill progression across the 56 standalone profiles in levels 49–70. The narrower 38/39 MTWildwood-versus-VelvetCalc comparison covers base stats/affinities, with natural-skill tables compared only for a subset. These are separate source checks; neither completes the full profile checklist. See section 47 of PERSONA_DATABASE_RESEARCH.md.


## Persona research checkpoint — 2026-12-05

A registered English P4G inheritance reference was rechecked and the Golden inherited-skill selection limits were recorded in section 48 of PERSONA_DATABASE_RESEARCH.md: 1/2/3/4/5 selectable skills for 0–5/6–8/9–11/12–23/24+ distinct ingredient skills. This clarifies the mechanics needed for worked fusion audits but does not resolve per-skill exceptions or the missing English Ailment inheritance row. No Persona profile is promoted. Historical instruction superseded by the current handoff at the top of this roadmap: levels 71–93 and all 21 party forms have since received profile-level reconciliation. Continue with the final all-226 gap audit.


## Persona research update — 2026-12-05 (profile-level card crosswalk)

The 49–70 evidence log now joins all 383 natural-skill occurrences across the 57 standalone profiles to the completed normalized 145-skill Skill Card catalogue: 354 card-listed occurrences, 29 no-card occurrences and zero unmapped skill names. This closes the per-profile card-presence mapping only. The batch remains 0 complete / 19 partially reviewed rows / 39 full row audits outstanding / 41 individual-form audits outstanding / 113 of 205 overall. Continue the same 49–70 checklist; do not repeat the card crosswalk or recipe derivation, and do not begin levels 71–100 or UI work.


## Persona research update — 2026-12-05 (inheritance-category screen)

The existing English P4G inheritance matrix has now been applied to all 383 natural-skill occurrences across the 57 standalone profiles. It maps 54 profiles, with 345 category-compatible and 18 category-incompatible occurrences. The 20 occurrences on the three Ailment-inheritance profiles remain unresolved because the English matrix has no Ailment row. Individual-skill exceptions remain unsupported by the registered source pool. See section 54 of PERSONA_DATABASE_RESEARCH.md. The batch remains 0 complete / 19 partial rows / 39 row audits / 41 individual-form audits outstanding.


## Persona research update — 2026-12-05 (60-form coverage map)

Section 55 of PERSONA_DATABASE_RESEARCH.md now provides a row for every one of the 60 forms in the 49–70 batch, joining existing profile, progression, card, inheritance, acquisition and recipe evidence to the named remaining blockers. This is an evidence-gap map, not a completion claim. The batch remains 0 complete / 19 partial roster rows / 39 full row audits outstanding / 41 individual-form audits outstanding.


## Persona database — final individual acceptance review (2026-12-05)

- **Profile records:** 226/226 individual forms have research records (205 standalone +21 party evolution forms).
- **Acceptance:** 0/226 fully accepted under the current all-226 completion standard. The remaining named profile exceptions and shared blockers are recorded in PERSONA_DATABASE_RESEARCH.md section 80.
- **Do not repeat:** profile extraction, recipe generation, skill/card crosswalks or section 79 shared-gap audit.
- **Open evidence:** individual-skill inheritance exceptions; exact floor/encounter/acquisition evidence for dungeon-listed profiles; profile-specific affinity, skill-effect, acquisition and fusion disagreements; party statsm; and direct North American Switch verification.
- **Next action:** continue only when material evidence is available from an already-approved source or direct Switch evidence is supplied. No new source discovery.
- **Boundary:** documentation/research only. No canonical data, application/UI, tests, save structures, PRs, merges or deployments.


## Quest research — full 69-quest review (2026-12-05)

The existing 69 Golden quest records have been reviewed against the already-approved English-language source pool. See [QUEST_RESEARCH_AUDIT.md](QUEST_RESEARCH_AUDIT.md) for the complete review, reusable practical findings and remaining claim-level gaps.

**Status:** existing-source review complete for this pass; full evidence acceptance remains OPEN.

- Reuse `data/daily-life.js`; all 69 IDs already exist.
- Preserve the Q47-before-Q51 Power Castle drop restriction as a high-priority practical warning.
- The Q7–15 Fox chain needed fuller lifecycle documentation; source-reported steps are now recorded in the audit.
- Retain unresolved reward/prerequisite/date/floor disagreements rather than choosing an unsupported answer.
- No new sources added; no direct North American Switch capture.
- **Next action:** wait for direct Switch evidence or explicit source-policy change before reopening unresolved claims. Do not restart the same source comparisons.
- No canonical data, app/UI, tests, save structures, PRs, merges or deployments changed.


## Quest research handoff — 2026-12-05

The expanded English-written-source pass has completed its fourth targeted comparison. All 69 quest IDs have been reviewed, and the priority unresolved claims plus Q61–Q69 routes/dates/prerequisites now have a second full-list comparison. The result is **evidence-reconciled, not fully verified**: no direct North American Switch capture exists, and the named date/prerequisite/reward/floor/weather conflicts remain documented. Do not begin canonical data or UI implementation under this research-only authorization. The next project phase remains governed by the separate December closure and player-facing readiness gates; after those pass, the queued player-informed UI/content pass is next, followed later by remaining full-game research. No PR, merge or deployment is authorized.


## December evidence follow-up — quest-date claims (2026-12-05)

The Neoseeker FAQ's indexed December 8 Q56 and December 12 Q60–64 “available today” mentions were compared with existing directly inspected guides. RPG Site and Final Weapon both list Q56 on November 22 and Q60–64 on January 10; the Vita-labelled GameFAQs walkthrough also lists Q56 on November 22. Preserve Neoseeker's date mentions as conflicting source-specific claims, not first-availability dates. December 4 closure remains unchanged. No canonical data, classifications, UI, tests, PRs or deployment changed.


## Quest availability and item dependency progress — 2026-12-05

The targeted Q1–15 follow-up is documented in QUEST_RESEARCH_AUDIT.md and ITEM_ACQUISITION_RESEARCH_AUDIT.md. The two already-registered full quest guides were reused; no new source discovery occurred.

- Q1–6: dates and givers are cross-checked; Q2's rainy-day absence is recorded; Q3's TV-world table pickup and Q4–6 enemy-drop routes are linked. Q4–6 floor bands remain source-specific and unresolved.
- Q7–15: the Fox chain is explicitly sequential after the preceding request. The May 6 marker is the chain start, not a proven same-day availability date for every later request.
- Item routes now have a first-pass dependency crosswalk for Q1–15, including stickers, fish, bait, fishing rod exchange and location pickups.
- Remaining: continue the existing crosswalk through the other item-bearing quest records, reconcile non-quest access gates and exact first-availability claims, and classify deadline status without interpreting blanks as “no deadline.”
- No canonical data, app/UI, tests, save structures, PRs, merge or deployment changed.


### Q16–22 quest and item follow-up — 2026-12-05

- Added availability and access notes for Q16–22. Q20–22 form a sequential chain even though the listed date is shared; Q19 separately requires Okina scooter access.
- Added item routes for Fitting Board, Suspicious Pole, Peach Seed, tissues and fish-feeding inputs.
- Remaining conflicts: Q16–17 floor bands, Q21 reward label, Q21–22 fish counts, and whether Guardian catches are consumed/reusable across different quest actions.
- Continue the existing item crosswalk from its remaining named gaps. Preserve source/platform uncertainty; do not change canonical records or UI.


**Final verification:** GitHub Actions #2641 passed **1110/1110** on the exact final branch HEAD `b9e9f10ee4c0de8094ba44073fd8d91a620f1a39`. The implementation commit also passed as Actions #2640. No deployment was performed.


## v0.8.30 candidate UI and browser QA — 2026-12-05

**Completed on the research branch; not published.**

- Calendar: primary May 23–31 grid; earlier-May date-index presentation removed from the visible Calendar.
- Rescue Tracker: compact top-of-page rescue total synchronized with the six indexed rescues, without missed/failed states.
- Quest Journal: item and acquisition descriptions render as safe formatted text.
- Daily Plan: date-specific activities are surfaced; placeholder no-entry rows are filtered; optional suggested checks, candidate lists, schedule provenance and secondary reference/progress sections are collapsed by default.
- Version labels and the v0.8.30 service-worker cache are synchronized.

**Automated verification:** Actions #2710 [run 47565401565](https://github.com/smudge3000/p0gger0n1/actions/runs/47565401565) passed 1126/1126 smoke checks, preview integrity (24 scripts / 30 offline assets), and desktop/mobile browser QA including navigation, Calendar, Combat, Daily Plan, Quest Journal, Inventory, Rescue Tracker, save persistence and offline reload.

**Remaining before any release decision:** manual physical-device/touch review, full keyboard traversal and screen-reader review. The candidate `preview/v0.8.30/` exists only on this research branch. The published preview is still v0.8.29 and production root is v0.8.25. Do not merge the research branch wholesale or deploy without separate user authorization. PR #87 remains untouched.


**Final documentation-head verification:** Actions #2711 [run 47565617655](https://github.com/smudge3000/p0gger0n1/actions/runs/47565617655) also passed on the exact documentation HEAD `9b67d83e78b3189e4f0ad99b01e634ef147c6d19`: smoke **1126/1126**, preview integrity **24 scripts / 30 offline assets**, and desktop/mobile browser QA both succeeded. No application code changed in that documentation-only commit.


**Latest exact-head verification:** GitHub Actions #2712 [run 47565749224](https://github.com/smudge3000/p0gger0n1/actions/runs/47565749224) passed on candidate/docs HEAD `96b34cf7fad5dba425a0ae9379743e3637c0c1a9`: smoke **1126/1126**, preview integrity **24 scripts / 30 offline assets**, and desktop/mobile browser QA succeeded. The run includes the final mobile activity and collapsed-candidate checks.


## v0.8.30 preview published — 2026-12-05

- Side-by-side preview is live: https://smudge3000.github.io/p0gger0n1/preview/v0.8.30/
- Main commit: `235d8b80cdb2b483f3f631b8f3b9240b2a4ab697`; Pages deployment #147 / run `47566848977` succeeded.
- This was a targeted addition of `preview/v0.8.30/` only. Production root remains v0.8.25; no research-branch merge or PR #87 change.
- Candidate source verification: Actions #2713 / run `47565923065`, exact candidate/docs HEAD `239c8f31682db028e2385549331c058718058890`, 1126/1126 smoke checks, 24 scripts / 30 offline assets, desktop/mobile browser QA passed.
- Main push smoke run #2714 / `47566850425` is separate from the candidate verification; record its final result only after it completes.

### Next UI work: hierarchy and interaction, not a redesign

1. **Today / next action:** make the single best next action and its reason obvious, with the next deadline and time remaining nearby.
2. **Plan the day:** show Afternoon and Evening as distinct decision slots, with recommended candidates, prerequisite warnings and clear check-off controls.
3. **Plan ahead:** present upcoming deadlines and recommended target dates in a compact timeline or calendar sheet; never conflate recommendations with hard deadlines.
4. **Track progress:** use small, actionable progress summaries for quests, rescue preparation and other checklists, linking each metric to the underlying rows.
5. **Keep detail available:** source/provenance, conditional cases and uncertainty remain accessible but secondary; no false certainty from empty indexes or candidate lists.

Accessibility QA is still outstanding for physical touch, keyboard-only use, screen readers, focus order/visibility, target sizes, contrast and reduced motion. Do not treat screenshot review or automated browser checks as a pass for those items.

 
## v0.8.30 player-informed usability review — active

First focused hierarchy pass implemented on the research branch:

1. Put one save-informed next action, its reason and destination first on Today; keep additional urgent reminders visible and secondary suggestions behind disclosure.
2. Add a labelled rescue completion meter beside the next indexed deadline.
3. Expand Afternoon/Evening activity checklists by default and show per-slot completion progress with accessible progressbar semantics.
4. Open current-date suggested checks by default while leaving source/provenance notes available as disclosures.
5. Add a direct mobile Plan destination, expose selected navigation state to assistive technology, and respect reduced-motion preferences.

No new research, source discovery, canonical gameplay data, localStorage key or save-schema changes. Exact-head Actions #2734 [run 47567656089](https://github.com/smudge3000/p0gger0n1/actions/runs/47567656089) passed 1,135/1,135 smoke checks, preview asset parity, and desktop/mobile browser QA (zero browser errors; offline reload passed). The current code/test candidate is `0737fbc072be06fbb3b61766cfd50792a331cfb5`. Manual keyboard-only, touch-device and screen-reader QA remain open. Next: inspect the resulting desktop/mobile browser QA, then continue with deadline/action ordering and manual keyboard/touch/screen-reader checks. Do not publish or change the production root.

 
The second pass adds a next-seven-in-game-days deadline/reminder sheet to Today and Plan, preserving the seven-day spoiler boundary, and item/date/slot-specific accessible names for Daily Plan activity checkboxes. No canonical gameplay data or save structure changed. Published main preview and production root were not changed. Next: manual keyboard/focus-order, screen-reader announcement, touch-target and contrast checks; then use player feedback to prioritize the next hierarchy adjustment. Do not merge or deploy.


## Next gameplay usability pass — 2026-12-06

**Authorized implementation:** turn the Plan tab into the first decision point and make Social Links substantially more interactive without redesigning the site.

- Daily Plan: promote the save-informed next-action briefing above the detailed datebook; add conditional Social Link answer and active quest-item recommendations when data exists.
- Social Links: separate character/Arcana, manual rank progress, schedule/requirements and next-rank answers into distinct columns; add search; show answers in expandable controls; adapt to labelled stacked sections on phones.
- Quest and dungeon prep: reuse existing quest-linked item dependencies and route notes for accepted/collected requests in the preparation view.
- Errands: group same-location datebook shop/stock/exchange opportunities to reduce unnecessary backtracking.
- Persona workflow: retain and link the existing roster, Skill Coach and fusion tools rather than creating another data owner.

Acceptance: preserve dark-only mode, save compatibility, encounter confirmation, source provenance and the seven-day spoiler boundary. No deployment, production-root change or PR #87 modification. Exact-head Actions and browser QA are required; physical iPhone Safari remains a separate manual check.


## 2026-12-06 — gameplay usability pass verified

- Latest candidate commit before this documentation checkpoint: `ec9c5dc9647ba061935dc070cf00e4e6009cb43f`.
- GitHub Actions **#2889** passed on that exact code commit: **1,145/1,145 smoke assertions**, candidate-preview asset integrity, and automated desktop/mobile browser QA.
- Browser QA now checks the four-column Social Link directory, character search, and the mobile stacked-column layout, in addition to the existing daily planning and gameplay flows.
- Root and `preview/v0.8.30` app assets are synchronized. The service-worker cache was advanced for this candidate.
- Social Links retains the daily availability panel and existing rank-choice details alongside the new rank/answer columns.
- The research candidate remains unpublished. No production deployment, PR #87 change, or save-schema change. Physical iPhone Safari testing remains NOT RUN.


## Current agreed roadmap — 2026-12-06

This is the active priority order. It supersedes older handoffs that would continue broad UI/accessibility redesign, repeat completed item research, or add features without gameplay evidence.

### 1. Focused Item and Equipment usability audit

Inspect the existing Item, Equipment, Inventory, Quest Journal, Daily Plan and acquisition-reference experience as one connected workflow. Reuse the existing item/quest records and acquisition chains. Check whether a player can quickly understand:
- what an item/material is needed for and in what quantity;
- where and how it is obtained, including dungeon/floor/enemy, shop, exchange and intermediate-item steps;
- which requirements are quest-related versus equipment materials;
- Daidara unlock conditions and relevant equipment routes;
- important deadlines and recommended acquisition timing;
- how to move directly between related records and the next useful action.

First map what is already present. Separate missing evidence from information that exists but is hard to find or poorly presented. Make only improvements that solve a demonstrated usability problem. Do not rebuild the item database, duplicate quest/item records, infer inventory ownership or quest completion, or add maintenance-heavy tracking. Preserve save compatibility and existing manual progress.

### 2. Complete Persona Database research

Continue the existing research toward full acceptance of all 226 applicable individual forms, within the already approved scope. Read the research ledger and relevant evidence first. Reuse completed research, investigate only concrete remaining gaps, and preserve source provenance, platform limitations, uncertainty and disagreements. Do not expand the target or silently infer missing field meanings.

### 3. Gameplay-led refinement

After Persona research is complete, return to the user's actual playthrough. The user's reports of missing, confusing, hard-to-find or poorly prioritized information should drive the next changes. Do not invent a new feature roadmap or turn the guide into a spreadsheet-maintenance obligation.

### Product principles

- Inaba Log is a decision-support guide, not a second job.
- Make today's priorities, useful recommendations, deadlines, acquisition routes and next actions easy to see.
- Favor visible, concise information and direct navigation over extra taps and hidden detail sheets.
- Use checklists and manual tracking only when they reduce cognitive load.
- Do not infer inventory ownership, quest acceptance or completion.
- Preserve the dark-only direction, mobile usability, spoiler boundaries, source provenance, platform labels and save compatibility.
- GitHub Pages only. Never Netlify. PR #87 remains untouched. Do not merge the research branch wholesale.
- Physical iPhone Safari testing remains NOT RUN until actually performed.

### Publication note

The v0.8.30 candidate was merged via PR #100 at `fc82396122d4e572ec0dad9f5cc6a7237de3be28`. Main Actions #2914 and GitHub Pages deployment #155 both passed on main HEAD `6b096020a9e9b938bddd4325848cf890c3960251`. However, the user reports still seeing v0.8.29. Repository source and successful deployment are not sufficient to declare the user's live view updated; investigate the actual deployed response/cache before claiming resolution.


## 2026-12-06 research checkpoint — permanent-opportunity reconciliation

The latest `main` documentation checkpoint is `396141554a0e5d1e4e235310afcb9a0ce61d0753`, with Actions #3336 (run `47696980272`) passed. The explicit monthly datebook opportunity rows have been reconciled to their existing owners; detailed outcomes are in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 21.

This does not establish exhaustive missable coverage or direct North American Switch verification. Remaining registered-source gaps are Sayoko cross-check/activation, job/weather/access lifecycle, ordinary-shop stock, Shiroku Pub exchange repeatability, Tanaka first-acquisition routes and Q60/Q67 Guardian reuse. Research-only scope remains in force; no gameplay data, classifications, aggregates, UI, tests, save changes, merge or deployment. GitHub Pages only; never Netlify. PR #87 untouched; PR #107 remains draft.


## 2026-12-06 research follow-up checkpoint

A targeted, registered-source-only evidence pass has supplemented the existing item-acquisition and practical-readiness audits. The monthly datebook owner reconciliation and 32-book crosswalk are complete and must not be repeated. Remaining unknowns are explicitly retained: job/link activation and weather distinctions, complete ordinary-shop access/stock history, per-exchange Shiroku Pub repeatability, item-by-item Tanaka first-acquisition alternatives, and Guardian fish consumption/reuse across Q60/Q67. No gameplay data, classifications, aggregates, UI, tests or save changes were made. No source discovery, merge or deployment.


## 2026-12-06 — Persona gameplay recommendations raised to high priority

User feedback flags **Persona Tier Lists** and **Best Personas for Your Level** as important gameplay guidance that currently feels empty or incomplete. Treat this as a high-priority follow-up for the next separately authorized gameplay/UI pass, not as permission to alter the current research-only scope.

Repository inspection found:
- Tier Lists currently has only four Persona examples (Sarasvati, Rakshasa, Jack Frost and Izanagi). The page labels these provisional and subjective; it is not a full-game ranking.
- Best Personas for Your Level has 31 curated picks across base levels 1–93, but role/build/fusion rationale is hidden until the Persona is encounter-confirmed or owned. This can make the guide feel empty even though a shortlist exists.
- Existing registered sources support selected profile facts and contextual role recommendations, but not a complete objective tier ranking or direct North American Switch verification.

**Priority outcome:** turn both into useful, spoiler-safe decision tools. Explain why a Persona is worth considering at the player's current level, distinguish usable-now options from near-term targets, connect supported recommendations to skills/profile/fusion details, and avoid treating raw level as a strength score. Keep acquisition, story/route and provenance protections intact. Do not fabricate tiers or expand to a full 226-form ranking without evidence and explicit scope approval.

This item does not authorize UI, gameplay-data, classification, aggregate, test, save, merge or deployment changes in the current research-only pass.

## 2026-12-06 — v0.8.37 Persona recommendation usability

The user explicitly authorized implementation of the high-priority Persona guide improvements. The existing 31 curated picks now drive both sections:

- **Best Personas for Your Level:** shows current-level options and targets within the next 10 levels, with a nearest-pick fallback instead of an empty bracket. The full shortlist can be expanded.
- Role, editorial rationale and existing build notes are visible before encounter confirmation. Encounter-specific fusion recipes, external recipe links and acquisition/unlock details remain gated.
- **Tier Lists:** now groups the shortlist by Physical, Elemental/Magic, Healing/SP, Support/Defense/Utility, and Flexible/General-purpose roles. Candidate cards are stacked for mobile reading. It avoids unsupported S/A/B power rankings and sorts candidates by base level.
- Persona Index navigation is available from recommendation cards. No roster or encounter-confirmation state is changed by navigation.

This reuses existing records and registered sources; no new source discovery, canonical Persona records, fusion/acquisition data, classifications or aggregates were added. Level is not treated as power or availability. No direct North American Switch verification is claimed. App label and service-worker cache key advanced to v0.8.37. Next gameplay-led review should use the user's actual play session feedback to refine role groupings and shortlist usefulness; do not expand into a full 226-form ranking without new evidence and explicit scope.
