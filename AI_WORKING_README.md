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
# PERMANENT AI WORKING INSTRUCTIONS — READ THIS FIRST

## Permanent dark-mode rule — 2026-12-05

- The Inaba Log interface is dark-only: new saves, existing saves, imported backups and future saves must all render dark.
- On load, legacy `dark: false` values are normalized in memory; every save writes `dark: true`. Imported progress is preserved while its theme flag is normalized. The `inaba-log-v01` storage key and save schema remain unchanged.
- The Settings page describes dark mode as always on; there is no light-mode toggle. Browser theme-color stays aligned with the dark interface.
- Keep root `index.html` and `preview/v0.8.30/index.html` identical, and keep both manifests synchronized.
- Do not publish/deploy v0.8.30 without explicit authorization. The exact-candidate iPhone Safari touch/layout session remains NOT RUN.

---

## Current Persona Database Research Directive — 2026-12-05

The active Persona Database target is every applicable individual form through base level 100, including 205 standalone Golden records and 21 party-member evolution forms (226 individual forms total). The highest standalone base level is 93; all party forms are also below level 100. Do not expand beyond level 100 without explicit user approval.

- Preserve all completed research for levels 1–84. The profile-level structured reconciliation covers **205/205 standalone records** in sections 57–76 and **21/21 party forms** in sections 69 and 78.
- The Aqiu384 Golden data baseline is pinned at commit `0b207612f6cdcff092e62af16f5c355271a1d892`. File and importer/model SHAs, merge semantics and compact-array decoding rules are in section 56. Do not silently follow upstream `master`.
- All seven party-member evolution chains (21 individual forms) now have source-based form reconciliation. The remaining party-specific gaps are uninterpreted `statsm` and the Kamui Ice affinity conflict. Do not infer field meanings or resolve source disagreements silently.
- Do not claim the Persona Database is complete until every applicable standalone and party form has been audited against the research requirements. Preserve individual-skill inheritance uncertainty, exact encounter/floor gaps, platform caveats and all source disagreements.
- Use only English-language sources already registered in `SOURCES.md`, plus the pinned Aqiu384 structured extraction aid. No videos or creator playthroughs. Do not claim direct North American Switch verification without evidence.
- Keep detailed Persona names, stats, abilities and acquisition spoilers out of ordinary chat progress updates. Give the user simple progress, gaps and the next task.
- Documentation/research updates only. Do not change canonical data, application/UI code, tests, save structures, PRs or deployments unless separately authorized.

These are the standing instructions for all future Inaba Log work. This section takes priority over older historical handoffs elsewhere in this file. Update this file only when the user changes a permanent preference or working rule; do not rewrite it for ordinary progress updates.

## Superseding quest-research source policy — 2026-12-05

The user has explicitly authorized a source-policy expansion for the **69-quest research audit only**. This overrides the earlier quest-audit instruction to use only sources already registered in SOURCES.md. It does not change the separate Persona database source restrictions.

- New English-language written sources may be discovered and added when they provide claim-level P4G quest evidence. Eligible classes include independent walkthroughs, community-maintained game wikis/reference databases, user-contributed guides and platform-specific written guides.
- No video, video description, creator playthrough, stream, or video-derived claim is eligible. Raw Japanese-language sources are excluded. English-language secondary pages that translate, summarize or derive from Japanese guidebooks are eligible only as clearly labelled derivative claims: record the stated lineage, do not count pages in the same source family as independent corroboration, and do not treat them as direct Switch evidence.
- Preserve the actual game/version/platform label stated by each source. A GameFAQs game-page label does not override the guide body's own platform label. Steam hosting does not prove PC capture; platform-unspecified remains platform-unspecified.
- Treat wiki pages and community guides as secondary claims, not direct observation. Track page-level provenance, last-edited/retrieval dates when visible, and whether multiple pages belong to one source family. Repeated copies or shared text are not independent corroboration.
- Use new evidence to reopen only the named quest claims it directly addresses. Do not repeat completed comparisons outside those affected claims.
- Keep the existing IGN practical-reference/tie-breaker rule where its relevant page directly addresses the same claim and is accessible. If IGN is silent, inaccessible or not comparable, preserve the conflict.
- No direct North American Switch verification may be claimed without reproducible Switch evidence. Preserve disagreements, uncertainty and the distinction between availability, prerequisite, acceptance, item acquisition, hand-in and reward.
- This is still research/documentation only. It does not authorize canonical quest-data, UI, test, save-structure, PR, merge or deployment changes.

## Explicit publication authorization — 2026-12-06

The user explicitly authorized merging and publishing the tested Inaba Log candidate to the live GitHub Pages site. The previous v0.8.30 no-publish hold is superseded for this approved candidate. Verify the exact branch head and all required checks before merge/deployment. Never use Netlify. Preserve PR #87. Physical iPhone Safari touch/layout remains NOT RUN until actually performed.

## 1. Required startup reading

At the start of every new Inaba Log chat, read the latest versions from the active Git branch, in this order:

1. `AI_WORKING_README.md` — permanent instructions and workflow.
2. `README.md` — project purpose, current scope and protected boundaries.
3. `ROADMAP.md` — current priorities, progress and blockers.
4. `SOURCES.md` — provenance, evidence standards and platform limitations.

Do not rely on old chat summaries, remembered commit hashes or copied handoffs when the repository can be checked. Fetch the actual current branch head and the relevant latest Actions result before making or reporting repository changes. Read any additional governing document named by these files when it applies to the task.

If repository documents disagree, identify the conflict and use the newest explicit user direction. Do not silently choose a stale historical note. The user's current instruction takes precedence over repository documentation.

## 2. Communication preferences

- Start substantial project updates with a short, plain-English **TL;DR**. Explain the result in everyday language before technical details.
- Keep the TL;DR simple. Do not expect the user to understand internal terms such as cells, matrices, canonical owners or classifications without a brief explanation.
- Be friendly, casual-professional, direct and reassuring without unnecessary status narration.
- Avoid em dashes and wording that sounds needlessly formal or automated.
- Do not address the user by name unless explicitly asked.
- Be clear about what was actually checked, changed, committed or tested. Never imply work is complete when it is not.

## Personal-use product and usability priority — 2026-12-06

Inaba Log is primarily a private, single-user companion for the user's own Persona 4 Golden playthrough, not a public accessibility-conformance project. Prioritize the actual use case:

- Deliver the guide as a straightforward, mobile-friendly HTML site that works well in iPhone Safari.
- Keep the visual theme dark by default; protect comfortable dark-mode reading as a core product requirement.
- Put the most important daily plans, deadlines, actions and practical guidance first. Make them easy to scan, tap, interact with and check off.
- Favor useful hierarchy, compact reference tables/sheets, charts where they clarify information, and intuitive touch controls over decorative redesign.
- Manual iPhone touch/layout usability is the relevant human check. VoiceOver, large-text/zoom, desktop and Android checks may remain documented as optional or unavailable; they are not release/readiness blockers unless the user explicitly asks to broaden the accessibility target.
- Keep honest test statuses. Do not mark an unperformed session as passed, but do not let unavailable public-audience test environments hold up the user's personal-use goals.

This product-priority note supersedes the earlier assumption that broad multi-platform accessibility conformance is a required manual acceptance gate for the user's personal guide. It does not authorize publishing or deploying an unpublished candidate.

## 3. Spoiler and privacy boundaries

- Preserve the seven-day future-detail spoiler boundary in player-facing guidance.
- Optional Social Link hangouts, phone invitations, day-off invitations and outings are metadata-only unless the user explicitly authorizes otherwise. Track evidence, dates, triggers, prerequisites, route conditions and availability stages without describing scenes, dialogue, choices, actions, reactions or narrative outcomes.
- Continuation prompts must contain no game/plot details, character names, quest specifics or gameplay spoilers. Keep them focused on repository instructions, current work scope and workflow.
- Do not infer the user's save state, inventory, route, relationships, accepted quests or completed activities. Keep personal progress separate from general game facts.
- Do not put private or sensitive user information into repository files, commits, public issues or prompts.

### Player-facing name visibility and Daily Plan interaction — 2026-12-05

- Show ordinary character names and Persona names throughout the site. Do not require encounter confirmation for normal Social Link identities or Persona names.
- Keep name concealment only for identities explicitly tagged as major plot reveals (type: major_reveal). This is separate from the seven-day boundary for future date-specific activity details.
- The Daily Plan should present individual, save-persistent checkboxes for available Social Link and activity candidates in each usable free-time period. Users should not need to type the activity name to track completion.
- Explicitly label fixed story skips and dates where both free-time periods are unavailable. Do not imply that no activity exists when the date or schedule is merely unindexed.
- The Quest Journal must provide an all-quests view, including locked and future requests with their names visible unless the name itself is a major reveal. Keep access gates, deadlines, evidence and uncertainty separate.

## 4. Research and evidence standards

- Treat North American Nintendo Switch as the target platform. Label every source's actual platform, version, date and retrieval limits accurately. Supplementary Vita, PS4, XBSX, PC, Japanese-guidebook-derived and community sources are not direct Switch capture.
- Prefer independent corroboration. Preserve source-specific wording, dates, prerequisites, route assumptions and disagreements rather than smoothing them into a false consensus.
- **IGN primary practical reference and conflict tie-breaker:** For date-specific walkthrough guidance and practical day-by-day decisions, consult the relevant already-registered IGN Persona 4 Golden day page first whenever it is accessible; treat it as the primary practical reference. When another eligible source conflicts on the same exact claim, use IGN as the default working choice if the page directly addresses that claim and is comparable for game/version/context. Record the competing claims, IGN citation, exact scope and platform/version limitations; do not erase the disagreement or claim North American Switch verification unless IGN establishes it. If the relevant IGN page is inaccessible, silent, ambiguous or not comparable, do not invent its answer; leave the conflict unresolved or retain other evidence with its limitations. This rule applies within the existing registered source pool and is not permission to discover new sources.
- Distinguish a candidate or guide-route example from guaranteed availability.
- Distinguish availability, trigger, notification/receipt, acceptance, next-stage availability, completion, purchase, acquisition, hand-in and reward as separate states where relevant.
- Never infer absence from an empty field, missing row, omitted walkthrough entry, incomplete index, blocked page or unexhausted source. Use a verified no-entry status only when the consulted source and its scope genuinely support that conclusion.
- Keep source conflicts, indexed/unverified evidence, conditional cases, save-dependent cases and source-cross-checked findings distinct. State what each classification actually means.
- Cite sources and preserve provenance in the repository's established format. Do not invent citations, direct observations, source coverage or verification.
- Research closure and player-facing walkthrough readiness are separate gates. A month is not complete until both required gates pass under the current project standard.

## 4A. Permanent research reuse and no-redundant-search rule

- Research each fact, profile, recipe, skill crosswalk and source comparison once; preserve its evidence and reuse it. Do not repeat work just because a new chat starts or a checkpoint is old.
- Before any research search, consult [RESEARCH_LEDGER.md](RESEARCH_LEDGER.md), then inspect the relevant detailed evidence and its cited sources. Classify each requested item as already documented, partial, unresolved or genuinely unresearched before searching.
- Search only for specific gaps. Do not repeat completed profile extraction, recipe derivation, skill crosswalks, source comparisons or completed audits.
- Reopen completed work only when the user explicitly requests it, a concrete discrepancy/omission/provenance defect is identified, a material source change could affect the result, or scope/platform/evidence requirements change. Record the exact reason and investigate only the affected claim or dependency.
- Do not treat an old verification date alone as a reason to repeat research. Freshness review is separate from research completion.
- Keep detailed cited findings in their existing research files. The ledger is an index and workflow control, not a substitute for evidence. Update it when status, counts, dependencies or next actions materially change.
- For large research logs, retrieve the relevant headings/sections rather than rereading or reproducing the entire file. Reuse exact existing citations and provenance; never promote search snippets or inaccessible pages into direct verification.
- A new chat should read the four core governing files plus the ledger, then only the task-relevant specification and evidence sections. Do not require the user to restate documented context.

## Mandatory quest availability, prerequisites and site visibility standard — 2026-12-05

Quest availability and prerequisite research is a required part of the research foundation for all 69 Golden quest records. This requirement covers both the evidence and the eventual player-facing site outcome.

For every quest, reuse existing research and establish where evidence supports it:
- earliest supported acceptance/availability date, distinguished from later walkthrough mentions and from item/shop stock dates;
- quest giver and exact location;
- explicit quest-to-quest prerequisites and separate story, dungeon, location, job/stat, weather, time-of-day or other access conditions;
- completion steps, required items and quantities, acquisition routes, hand-in and reward;
- last date to accept versus last date to complete, with hard deadline, conservative target, disputed window, no deadline found in consulted sources, or not yet established kept as separate states;
- source, platform/version label, claim scope, disagreement and uncertainty.

An empty field, a missing guide entry or a source's silence is not proof that no condition or deadline exists. A first-listed date is not automatically a verified earliest acceptance date. Keep quest prerequisites distinct from item-acquisition prerequisites and keep acceptance, availability, completion, hand-in and reward as separate lifecycle stages.

**Site requirement:** the existing site must ultimately let a player see each quest's availability date and conditions, giver/location, prerequisites, item/quantity requirements, acquisition locations, deadline/acceptance window, and evidence or uncertainty notes. Assess existing data and presentation first; document missing structured relationships and UI coverage. Do not create a duplicate catalogue. During the research phase, document and reconcile only; do not implement canonical data, app/UI, tests or save changes without explicit authorization.

For the current user-directed pass, use only sources already registered in `SOURCES.md`; do not discover or add sources. Preserve historical source-policy notes, but follow the latest task-specific restriction.

## 5. GitHub workflow and change boundaries

- Work in the user-specified repository and branch. Verify the current branch state before writing; never assume an old SHA is still current.
- Respect the requested task type and the user's phased workflow. During the research phase, do evidence gathering, source reconciliation and documentation only. Do not edit application code, canonical datebook/gameplay data, formal coverage classifications, UI, tests or save/localStorage structures, and do not run smoke tests. Documentation edits and documentation-only commits/pushes are allowed when the user asks to update the repository or has authorized those updates. A push may automatically trigger GitHub Actions; report that result accurately, but do not rerun or repair tests during the research phase. Keep research and implementation changes in separate commits where practical. Do not begin implementation or smoke testing until the research phase is complete enough to hand off and the user explicitly authorizes the transition.
- Change only files necessary for the explicitly requested task. Do not restart completed work or overwrite evidence without checking its provenance.
- Never merge, close, retarget or otherwise alter a pull request, publish a release, deploy, or change the live site without explicit user authorization.
- Do not change save/localStorage schemas, personal progress defaults or stored user data without explicit authorization.
- Do not claim tests, CI, visual QA or deployment succeeded unless the relevant check was actually run and verified against the exact commit being reported.
- GitHub Pages is the hosting target. Never use Netlify.
- When the user asks for a repository change and authorizes a commit, make the change directly in GitHub and report the exact file, branch and resulting commit. Do not make the user download files to apply routine repository updates.

## 6. Research-first phased workflow

- **Phase 1: research and evidence reconciliation.** Work from existing research; identify the remaining evidence gaps; inspect and compare relevant sources; preserve platform, date, route, access and confidence limitations; and update `SOURCES.md`, `README.md`, `ROADMAP.md` and relevant research notes so the repository remembers what was learned. Do not repeat completed checks without new material evidence.
- During Phase 1, do not edit application code, canonical datebook/gameplay records, formal date/category coverage classifications, central coverage aggregates, UI, tests, save/localStorage schemas or personal progress. Do not run smoke tests. Research may span more than one chat; continue the same month from the latest evidence rather than forcing premature closure in one session.
- Documentation-only commits and pushes are permitted when the user asks for repository updates or has authorized them. Keep them clearly labelled as documentation/research commits. GitHub Actions may run automatically after a push; record its exact result and failure reason, but do not rerun tests or make test/code fixes during Phase 1.
- **Phase 2: implementation and verification.** Only after the research work has been reconciled and the user explicitly authorizes the transition may implementation begin. At that point, update the canonical data/coverage owners and player-facing UI as appropriate, update regression tests, run the required smoke checks, and verify the exact final branch head and matching Actions result. Do not assume authorization to implement merely because research looks complete.
- Keep November OPEN and December BLOCKED until both formal monthly research closure and the separate player-facing walkthrough-readiness gate genuinely pass. A research summary or documentation update alone cannot close the month.

## 7. Unfinished work, conflicts and handoffs

- Keep unfinished work explicitly open or blocked. Do not mark a month, category, evidence item or readiness gate complete merely because time has passed or a field is empty.
- Preserve unresolved source conflicts and explain what evidence would resolve them. Do not silently promote uncertain findings.
- Continue from the latest repository state and existing research. Do not restart a completed audit unless the user asks or new material evidence demonstrates a concrete defect.
- Follow the current one-month-at-a-time scope and never advance to a blocked month.
- After every substantial Inaba Log update, provide a fresh, concise, copy-ready continuation prompt.
- Continuation prompts should normally contain only the repository URL, branch, instruction to read the four governing files, current high-level task, and essential change restrictions. Do not repeat permanent rules already stored here. Never include game/plot details or gameplay spoilers in the prompt.
- Do not update this instruction file for ordinary research progress. Change it only when a permanent instruction or user preference changes.

## 8. Minimal continuation prompt

Use this pattern when the user wants to continue work in a new chat:

```text
Continue Inaba Log.

Repository: https://github.com/smudge3000/p0gger0n1
Branch: research/full-game-database-foundation

Read AI_WORKING_README.md, README.md, ROADMAP.md and SOURCES.md from the current branch before starting. Follow the latest instructions and project state.

Continue the current priority without restarting completed work. Give me a simple TL;DR first and a fresh continuation prompt at the end.

Current task: [state the current task and scope].

[Add only the essential task-specific restrictions.]
```

---



## Superseding user direction — November source policy and research scope (2026-12-03)

This instruction supersedes the older November US-origin-only source filter and any earlier proposal to use creator playthroughs to fill evidence gaps.

- **Do not discover or add sources.** The existing English-language guide websites and references already recorded in `SOURCES.md` are sufficient for this pass. Reuse them and stop searching for additional websites, creators, guides or references.
- **IGN is accepted as a practical reference.** The user personally uses IGN's Persona 4 Golden day pages, including the June 9 page. Do not reopen whether IGN belongs in the source pool. Inspect the relevant existing page when accessible and record actual claim-level evidence and limitations; do not assume every IGN page proves Switch capture.
- Use existing Switch-specific references where applicable. Preserve each source's actual platform/build label and limitations. Keep Vita, Xbox/XBSX, PC, platform-unspecified, shared Golden and Switch evidence distinguishable. Never label a source as Switch capture unless that is established by the source itself.
- **No video evidence:** do not use YouTube/video guides, creator playthroughs, episode metadata, video descriptions, or video-derived claims. Do not continue JohneAwesome research. Historical notes about the abandoned video lead may remain for provenance, but it is excluded from the active source pool and must not be investigated further.
- Use existing English-language websites as the research evidence pool. The prior US-only publisher/creator-origin restriction is withdrawn; do not continue applying it. This does not make Japanese-language or video sources eligible, and it does not erase their historical provenance notes.
- Preserve source disagreements and distinguish guide-route examples from guaranteed availability. Do not claim direct North American Switch verification where none exists.
- Continue November only. Keep November OPEN and December BLOCKED until its existing formal date-level classification, central coverage reconciliation and separate player-facing readiness requirements are genuinely met.

# CURRENT CONTINUATION CHECKPOINT — 2026-12-03

## Active November research checkpoint — 2026-12-03 (supersedes older month-queue notes below)

- October 2011 is formally closed: 403/403 date/category classifications, central coverage reconciliation and player-facing readiness PASS. Exact closure smoke #2056 passed 1,039/1,039 on `9b595fd3fcabf773c104475ceb33e86da94956f3`.
- November 2011 is the active month. Do not reopen April–October or begin December.
- The existing `data/november-13-category-month-closure-audit.js` is a useful 30-date, 13-category source-scope review, but it explicitly leaves `coverageLedgerChanged:false` and `aggregateCoverage` unchanged. Its “closed” wording describes that limited review only. It is **not** proof that all 390 date/category rows have explicit classifications, that the central tracker is reconciled, or that the separate player-facing readiness gate has passed.
- Keep November OPEN until date-level classifications, central coverage reconciliation, source/provenance review, and player-facing readiness all pass under `MONTHLY_RESEARCH_WORKFLOW.md` and `PLAYER_FACING_WALKTHROUGH_STANDARD.md`.
- Reuse the existing November datebook, category review, source comparisons and canonical data. Do not restart completed source checks. The existing English-language website references and source comparisons in SOURCES.md are the evidence pool. Do not discover new sources or use video-derived evidence. IGN is an accepted practical reference; preserve platform labels and source disagreements. Distinguish datebook candidates from guaranteed availability.
- The existing November review already identifies important evidence limitations: indexed-only daily candidate rosters, selected-route examples, no direct North American Switch capture, incomplete item-level shop snapshots, save-dependent invitation/job states, and a non-itemized final TV offer. Keep those limits explicit.
- The 30-date month has 390 potential category rows. Applicability remains separate from evidence status. Do not manufacture negative coverage from missing rows or empty arrays.
- Research-first boundary reaffirmed: continue evidence collection and documentation only. Do not edit code, canonical data, formal classifications, UI or tests; do not run smoke tests until the user explicitly authorizes the implementation phase.
- The push-triggered Actions run #2067 on `d2a57e7adf1c36a370f2d1543eca443b0a6b2aa1` failed 1,038/1,039. The sole failure is a stale smoke assertion expecting November research to be unstarted; November is now active. This is recorded for the later implementation/verification phase. Do not rerun or change tests during research-only work.
- The player-facing readiness review is a separate gate. Audit the existing renderer and data consumers; do not redesign the UI or change save/localStorage behavior as a substitute for missing research.
- PR #87 remains open, draft and untouched. No merge or deployment. Preserve the seven-day spoiler boundary and metadata-only optional activities.

## Superseding user direction — research queue and UI publication — 2026-12-03

- April and May 2011 are strictly skipped. Do not restart, extend, audit, reconcile or alter their research unless the user explicitly reauthorizes it.
- June and July 2011 are closed. Retrospective walkthrough-readiness work is presentation-only; do not reopen their 13-category audits or change closure records/aggregates.
- August 2011 is the next eligible monthly research batch. Do not begin August during a UI-focused task. Existing August reference/forecast material does not mean the full month batch is underway or closed.
- The user explicitly authorized publishing the daily UI work to GitHub Pages. UI-only PR #88 has been merged to `main` as `cb882a6d789aaec9bcb0e4b55504f15826ddf06e`; the final live main commit is `e884562e3ed4f23d74eaf7c94283e095faf6cafb`, verified by smoke #1921 and Pages deployment #135. The accumulated `research/full-game-database-foundation` branch was not merged wholesale. PR #87 remains separate, open and untouched. GitHub Pages only; never Netlify.
- This current direction supersedes older chronological handoff notes later in this file that mention April, May or July as the next research batch, and older “do not merge/deploy” notes for this specific UI-only publication task.

## Permanent walkthrough usefulness requirement — 2026-12-03

- Read and follow [PLAYER_FACING_WALKTHROUGH_STANDARD.md](PLAYER_FACING_WALKTHROUGH_STANDARD.md) for all work affecting June 2011 onward.
- Do not treat a populated calendar or a passed 13-category month audit as proof that the player-facing walkthrough is complete.
- Audit the underlying records before assuming the next task is UI-only. Distinguish **ready**, **present but buried**, **partial**, **missing**, and evidence-backed **not applicable/source-scoped no-entry**.
- Required useful detail includes story dialogue choices/best answers, Social Link rank answers, Marie poem and mini-event triggers, quest activation-to-reward lifecycle and item acquisition steps, evidence-backed Persona/skill preparation, and actionable daily activities/logistics.
- UI priority: critical missables/deadlines → exact answers and actions → preparation → best use of today's time → useful extras → expandable reference.
- June and July are closed for research. Their retrospective walkthrough-readiness audit is read-only; do not reopen their monthly category audits or change closure records/aggregates just to improve presentation. Record any concrete factual defect separately and seek a targeted, evidence-backed follow-up.
- August is the next eligible monthly research batch, and it plus every later month must satisfy both monthly research closure and player-facing walkthrough readiness. Do not start August during a UI-only task. Preserve the seven-day spoiler boundary and metadata-only optional hangouts.
- Keep research and UI implementation separate in commits/notes where practical. Do not assume player inventory, roster, route or completion state.

- **Latest walkthrough UI priority implementation:** `index.html` now surfaces date-specific critical reminders, milestones and accepted/collected quest deadlines within seven days, followed by exact school/cooking answers and gated next-rank Social Link answer references for today's listed candidates. It adds contextual preparation shortcuts, daily logistics grouping for books/shop/TV/weather/Fusion Forecast, clearer candidate labels and save-dependent overdue-quest reminders. `PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md` records remaining data gaps. Smoke coverage now includes these behaviors. No localStorage key or save schema change.
- **Verification discipline:** fetch the live branch head and its matching Actions run before continuing. Do not use a historical checkpoint as the current SHA. No August monthly research closure was started by this UI task.
- Active research branch: `research/full-game-database-foundation`. Fetch the actual latest branch head and latest GitHub Actions run before writing; the pre-closure parent checkpoint was `c5ae79a44dc0c463f794ea2f6b3c3494fa675ff1`.
- July 2011 monthly closure is complete: 31 dates × 13 categories = 403 cells; zero applicable `not_researched` cells. Canonical record: `data/july-13-category-month-closure-audit.js`.
- July status totals: 0 not researched, 35 indexed/unverified, 235 verified no-entry, 18 source conflicts, 69 source-cross-checked, 45 conditional and 1 save-dependent.
- The 17 former unresearched cells were Fusion Forecast dates and now have source-scoped no-forecast findings. The Pub Dishwasher gate/pay disagreement is localized; all 31 July job-shift rows are conditional candidates. July 26 Jack Frost Doll rotation/permanent-missable semantics remain a source conflict.
- All 31 July date-specific walkthrough references were investigated. July 1–16 are cross-checked against LUDO; July 17–31 remain indexed/unverified because Neoseeker direct retrieval is blocked and selected-route sources are not exhaustive. Eighteen shop-stock dates remain indexed/unverified for the same inventory-completeness limitation.
- June 2011 is closed at 390/390; do not reopen. April and May are strictly skipped and must not be researched or marked complete by omission. August 2011 is next; do not begin it until a new one-month-per-chat session.
- Optional hangout research remains metadata-only. Preserve the seven-day future spoiler boundary, invitation stage separation, and route-specific alternatives.
- PR #87 remains separate, open and unmodified. UI-only PR #88 is merged and deployed; the research branch itself was not merged wholesale. No player save or save-schema changes; no Netlify.

## Historical continuation checkpoint — 2026-12-02

- Active research branch: `research/full-game-database-foundation`.
- Re-fetch the current branch head and the latest push-triggered smoke run before continuing; do not rely on a handoff SHA.
- The prior supplied checkpoint `bf0cd7b0e4a3ce1cdc21e1757aa2a68b2e2f8c57` was still current when this continuation began. The latest verified smoke at that time was #1589, 919/919.
- New early-hangout clarifications preserve 18 dates and 39 candidate rows while explicitly distinguishing ordinary Social Link calendar availability from per-link optional evening sequences. The Sun Day markers on May 20/27 do not negate Ayane/Yumi optional evening rows. April 22, April 29, May 1 and May 24 remain route/source conflicts, not universal no-entry findings.
- January outing records now separate activity availability / selected-route action, inbound trigger, invitation receipt, player acceptance and source-route performance. Jan 14/21 Yukiko are availability-only in a GameFAQs page indexed under Switch whose guide body identifies itself as Vita; Jan 30 Naoto/Obatar and Jan 31 Rise Hot Springs are selected-route actions. No invitation chain or phone/text trigger is established.
- The 41-date December–February per-link audit and separate February 1/2 final evening-hangout audit remain distinct. Strength `03/01` remains an unresolved raw-date anomaly. Early per-link candidate rows do not establish invitation trigger, receipt or player acceptance.
- Full-game grid at this historical checkpoint: 306 dates × 13 categories = 3,978; totals were 1,417 / 435 / 1,504 / 166 / 100 / 12 / 344 before the July closure row-level changes. Dedicated 306-date walkthrough-reference coverage recalculates to 51 not researched, 164 indexed/unverified, 3 source conflicts and 88 source-cross-checked. Keep the 34 selected-route comparisons and 16 targeted Adachi checks separate from full-date verification. No date-category statuses were promoted by this recalculation.
- Actions runs #1590 onward were triggered by successive research commits; re-fetch Actions and verify the run on the final exact head before reporting test status. No merge, deployment or live-site changes.
- PR #87 remains separate, open and unmerged. Never modify it.

## April 11–30 latest research update — 2026-12-02

- Branch checkpoint supplied for this session: `2c1d8f9f9f58294aaa07bd440ecd4d601f64bf8c`. Re-fetch the branch head before the next write; do not rely on this handoff SHA.
- April remains OPEN. The 260-cell first-pass review is preserved; no May 1–22 work and no aggregate status changes.
- New follow-up records: source-scoped April special Study no-entry in TenSquare3's per-link index (ordinary solo study separate); Daisuke day-off index 04/25 Sunday versus actual Monday conflict; April 17 Yasogami High Jersey, Teddie's 3 Revival Beads / 5 Peach Seeds / 5 Soul Drops and Yosuke's ¥5,000 cash reward with source provenance preserved; April 25 White Miso / Ginger Pork conditions and April 29 rescue deadline; six April 18 Shiroku Pub exchanges with jewel requirements; eight April 18 Golden Shiroku Store stock items/prices; three April 20 bookstore items/prices with the Golden non-expiring-stock rule; April 19 hXcHector Pub bug-trade visit versus the Fandom April 20 first jewel-exchange claim; the first jewel-based equipment exchange date remains unresolved.
- Preserve April 24 Strength trigger / receipt / acceptance / availability stages and the Kou/Daisuke route-specific call ambiguity. Do not invent a second caller or invitation.
- April 20 Chie, April 22 Yosuke, April 25 Strength and April 29 Yosuke optional evening candidate findings remain as documented; April 29 early-dungeon-clear effect remains unresolved.
- Remaining April closure work: full optional-outing reconciliation; any stronger evidence for the Daisuke 04/25 index anomaly; verify ordinary Social Link candidate scope, classroom/cooking, bookstore item acquisition, Shiroku Store stock, job-shift conditions and date-specific walkthrough references. Close only if all 13 categories have defensible source-scoped statuses.
- No app code, localStorage/save schema, PR #87, merge or deployment changes. No aggregate totals changed. Smoke suite deferred until a coherent checkpoint; verify exact-head Actions before claiming a pass.

## Historical handoff - v0.8.24 live; PR #87 June–July readiness candidate open (2026-12-02)

## Repository and publication

- Repository: https://github.com/smudge3000/p0gger0n1
- Default branch: `main`; GitHub Pages ONLY. Never use Netlify.
- Live site: https://smudge3000.github.io/p0gger0n1/
- Live main commit: `e884562e3ed4f23d74eaf7c94283e095faf6cafb` (UI-only PR #88 merged as `cb882a6d789aaec9bcb0e4b55504f15826ddf06e`).
- Live app: v0.8.25; service-worker cache: `inaba-web-v0825-daily-walkthrough-priority-1`.
- Exact-candidate smoke #1918 and post-merge smoke #1919 passed 780/780; final main smoke #1921 [run 47150528470](https://github.com/smudge3000/p0gger0n1/actions/runs/47150528470) passed 780/780. GitHub Pages deployment #135 [run 47150526210](https://github.com/smudge3000/p0gger0n1/actions/runs/47150526210) deployed that exact main SHA successfully. No manual browser visual QA is claimed.

## Open pull requests

- **PR #86** is open and unmerged. Branch `docs/playthrough-first-june-july-readiness`; exact head `7ee6cb207b519d1abdf852dc5a84b792eb1c82e2`; documentation/test-only; smoke #1375 passed. Do not merge without explicit authorization.
- **PR #87** is open as a draft on `research/june-july-playthrough-readiness`. Its exact head remains `2ae3d8c364da6d37dbdf3c5443de6166e58dfb9b`; it was not changed by UI-only PR #88. Recheck its head and latest workflow before making further changes.
- PR #87 remains separate from PR #86 and PR #88. Do not infer that either documentation PR has merged.

## Historical research branch checkpoint (2026-12-02)

- Active research branch: `research/full-game-database-foundation`; latest verified branch commit `ca9d5bd2508e9b6a0b789a7e6bc56d7527c56124`. Latest full smoke run [46991534071](https://github.com/smudge3000/p0gger0n1/actions/runs/46991534071) passed 890/890 on this exact commit.
- PR #87 remains separate on `research/june-july-playthrough-readiness`, actual head `2ae3d8c364da6d37dbdf3c5443de6166e58dfb9`, based on main `ca64427297587d06be27d28c07a8838448b66063`; open, draft and unmerged. Do not merge or deploy.
- Full route-inclusive grid: **306 dates × 13 categories = 3,978 potential cells**. The preserved May 23–November 30 baseline is 192 dates / 2,496 cells; April 11–May 22 is 42 dates / 546 cells; December–March is 72 dates / 936 cells, all 936 late cells explicitly classified.
- **Reconciled full-grid status totals** (not researched / indexed-unverified / verified no-entry / conditional / source conflict / save-dependent / source-cross-checked): **1,417 / 435 / 1,504 / 166 / 100 / 12 / 344** across 3,978 cells (306 dates × 13 categories). The preserved May 23–November 30 subset is 192 dates / 2,496 cells: **955 / 389 / 787 / 79 / 93 / 9 / 184**. Early 546-cell block: **462 / 8 / 41 / 6 / 4 / 0 / 25**; late 936-cell block: **0 / 38 / 676 / 81 / 3 / 3 / 135**. Historical snapshots **1,786 / 219 / 1,393 / 158 / 94 / 12 / 316**, **1,528 / 359 / 1,458 / 168 / 107 / 14 / 344**, and the older 192-date / 2,496-cell snapshot are superseded. The generic source-presence fallback had incorrectly classified 42 early walkthrough cells (39 indexed and 3 conflicts) as researched.
- Research-only owners: `data/calendar-date-universe.js`, `data/early-calendar-research.js`, and `data/late-calendar-research.js`; none is app-loaded. The full 3,978-cell audit is a potential-cell denominator, not a count of ordinary free-time opportunities.
- Late-game provenance now uses month-scoped sources. December 3 is correctly story-occupied with no external job shift; December 8 Tutor and December 21 Hospital Janitor are source-listed examples. Job candidates remain subject to weekday, weather, free-slot, application, stat and route conditions.
- Preserve late conflicts: Dec 23/24 prerequisite wording; Dec 22 conservative event cutoff vs Dec 24 absolute deadline; Jan 8/10 Tanaka offer date; Feb 13/14 Valentine's trigger. No direct North American Switch date-by-date capture exists. TenSquare3 is XBSX-labelled shared Golden material, the Golden Calendar is Japanese guidebook-derived and warns of discrepancies, Neoseeker is indexed-only, and Quest Compendium job facts are unchecked.
- Latest validated research: 306 unique dates / 3,978 cells; 42 early dates / 546 cells; 72 late dates / 936 cells; all 66 remaining study cells classified; 16 targeted Adachi checks; 34 partial walkthrough comparisons; 267 per-link hangout candidates across 12 Social Links and 75 dates; 46 scooter candidates; four movie invitation triggers; seven movie outing route dates; six incoming phone-invitation dates; six accepted-invite follow-ups; and seven Day Off Invite index dates. The full smoke suite passed **890/890** on the latest research branch commit `ca9d5bd2508e9b6a0b789a7e6bc56d7527c56124` (Actions run [46991534071](https://github.com/smudge3000/p0gger0n1/actions/runs/46991534071)). This is mocked-DOM verification, not real-device visual QA.
- No application integration, save/localStorage changes, merge or deployment. Review remaining unknowns in the early and original May–November blocks and source conflicts before deciding on deliberate app integration.


## Full-game research scope override (2026-12-02)

The user now wants reliable research for the entire playable Persona 4 Golden calendar and reference systems, including early dates before May 23 and relevant later/epilogue dates. This explicitly supersedes older scope restrictions in this handoff, README, roadmap and Persona research specification that excluded May 1–22 or required separate authorization for December–January. Preserve the existing PR #87 work and all prior research. Do not assume the existing 192-date May 23–November 30 daybook or the 2,496-row matrix represents the full game. The repository inventory, date universe, early datebook, late datebook and full 3,978-cell denominator are established. The reconciled 1,417 not-researched cells comprise 462 early-calendar cells and 955 cells in the preserved May 23–November 30 subset; all 936 late cells have explicit classifications. Do not treat not-researched cells as absences. Continue source reconciliation and category/domain research before broad application integration. Full plan: [FULL_GAME_RESEARCH_DATABASE.md](FULL_GAME_RESEARCH_DATABASE.md). The measured repository inventory, canonical ownership map, duplicate risks, coverage counts, date-universe findings and CI blockers are recorded in [REPOSITORY_COVERAGE_AUDIT.md](REPOSITORY_COVERAGE_AUDIT.md).



## Repository coverage audit checkpoint (2026-12-02)

- The recursive Git tree is verified and untruncated: 37 original tracked files; the new research-only `data/calendar-date-universe.js` brings the current branch to 38. It confirms 15 data files (14 loaded by the main page and one research-only), all four app modules, root files, tests and workflow. No other `data/` or `app/` files were omitted.
- Existing datebook coverage is 192 dates / 2,496 category rows (May 23–November 30, 2011). The recorded classifications are 1,433 not researched, 211 indexed/unverified, 532 verified no entry, 131 conflicts, 112 cross-checked, 66 conditional and 11 save-dependent.
- The calendar-label envelope is now source-supported as April 11, 2011–March 20, 2012 (345 labels). `data/calendar-date-universe.js` distinguishes February 15 and March 19 story-only dates, the 32-day February 16–March 18 skip, March 20 final day, March 21 source outlier and internal December/January route-dependent or fixed jumps. The 13-category matrix denominator remains open pending date applicability modeling.
- The current structural inventory includes 69 quests, 118 school-answer rows, 5 exam records, 310 weather records, 90 full Persona profiles, 205 ingredient entries, 183 skills and 23 Social Link directory rows. Books/jobs/items are still partly embedded in index.html.
- See [REPOSITORY_COVERAGE_AUDIT.md](REPOSITORY_COVERAGE_AUDIT.md) for the complete inventory, canonical ownership map, duplication risks and domain gap list.
- Smoke #1479 is run `46924425422` on tested commit `be18e8cee92250e65c5e64445b22b5a1707749ce`: 809/811 passed; June 25 Tutor wording and July story-blocked external shifts failed. Smoke #1480 is `46925253108`: 809/812 passed; those two plus the July 17–31 evidence assertion failed. #1478 was 808/809 on an older commit. These are historical runs, not exact-head passes. The recursive tree audit is complete; the new research-only date-universe file is not loaded by the app.
- Static triage of #1479/#1480 found June 25 wording and July shift-status semantics mismatches; #1480 additionally has a source-evidence assertion wording mismatch. Preserve Conditional versus Unavailable/Home-only and the fifteen indexed/unverified July 17–31 classifications. Do not change source classifications or claim tests pass without an exact-head rerun.
- No application rewrite, data migration, save change, merge or deployment was made during the audit.

## Product purpose and user progress

The user's first Persona 4 Golden playthrough is the primary purpose. The user is a completionist and wants practical daily guidance that prevents missed events, rewards, deadlines, Social Link opportunities, quests, books and activities. The exact in-game date and progress are not reconfirmed. Do not assume the older May 28 checkpoint or infer a current playthrough date.

Daily guidance must distinguish actionable today, conditional/save-dependent, preparation, missable reminders/rewards, optional activities and personally completed progress. Source confidence, spoiler safety and save completion are separate.

## June candidate reconciliation

- All 390 June date/category rows are classified: 0 not researched, 29 indexed/unverified, 265 verified no entry, 19 source conflicts, 35 source cross-checked, 39 conditional and 3 save-dependent.
- The 30 walkthrough-reference rows now identify date-specific Neoseeker June daily sections, named daytime/nighttime candidates and locations where independently supported, plus explicit empty-slot caveats. Twenty-seven remain indexed/unverified because direct Neoseeker retrieval returned 403. Current search-index excerpts expose extensive June day-by-day text, and the independently accessible GameFAQs TenSquare3 XBSX June guide provides a full route for practical action/location cross-checking; neither source is direct North American Switch verification or an exhaustive candidate roster. Do not promote all 27 references solely on that basis. June 11/12 phone timing and June 27 fusion forecast remain source conflicts. The June 27 Jester candidate is supported by both the Golden calendar and Zoel's supplementary Vita guide, against SAMURAI GAMERS' Hunger claim; retain the conflict.
- June 6 Shiroku Pub's five new weapon exchanges are itemized in the daily note and coverage audit, but remain indexed/unverified because the dated itemization is single-source. June 10's restock date is cross-checked by GameWith and Game8, but its item-level inventory remains unresolved. Pub Dishwasher gate/pay disagreement remains separate.
- New June 11/19 Croco Fur comparison: the detailed Vita GameFAQs costume guide says Tsukesage is available when Okina unlocks, but Cleaning Uniform stock begins June 19 only after starting the Hospital Janitor job and visiting the hospital once; the XBSX TenSquare3 table instead lists Cleaning Uniform June 11 after accepting the job and places Agent Set/Tsukesage on June 19. The Vita checklist lists Agent Suit/Tsukesage June 11 and Cleaning Uniform June 19. Keep these three item/date claims disputed and advise checking stock on June 11 and again June 19; Quest 31 dialogue mentioning the uniform before June 19 is not proof it is purchasable.
- June 26 TV Shopping now records the better-supported ¥3,980 / Purifying Salt + Segaki Rice listing (GameFAQs XBSX, GameFAQs Vita Activities and Megami Tensei Wiki), while preserving SAMURAI GAMERS' ¥3,900 outlier and the “Purified Salt” spelling variant. June 26 is not a new Croco Fur stock date: the swimsuit items began June 19; Kingpin Duster is a separate Fox reward requiring the Kung Fu Costume and three good-mood Fox visits, with earliest timing disputed (June 17 in Megami Tensei Wiki, June 21 in the Vita checklist, and multiple Fox visit dates in the XBSX guide).
- Keep named route alternatives separate: Kou/Basketball vs Daisuke/Soccer; Ayane/Music vs Yumi/Drama. A candidate is not a guaranteed appearance or rank-up.
- All 30 June job-shift rows are conditional candidates. Pub Dishwasher's gate/date/pay disagreement is localized to that job; do not let it mark Daycare, Hospital Janitor, Tutor and at-home jobs as disputed.
- First practical Daily Plan pass reviewed June 1–30 datebook notes and slot codes against story restrictions, weather, quests, books, preparation and job conditions. It clarified June 8's available afternoon versus story-occupied evening and found one availability mismatch: June 25 evening was labelled Available even though clearing Marukyu that day occupies the evening. The slot is now Conditional; the existing Tutor-shift note remains conditional on deferring the rescue. This is not manual browser visual QA and does not close the full June readiness review.
- Daycare: Monday/Friday/Saturday afternoons in good weather. Hospital Janitor: Wednesday/Thursday/Friday nights, Diligence Rank 3 / Strong. Tutor: Tuesday/Thursday/Saturday nights, Understanding Rank 5 / Saintly, with rainy-night disagreement. June 25 Tutor is only a candidate if the Marukyu rescue is deferred; the Daily Plan renderer now preserves that Conditional status instead of calling the shift automatically unworkable.
- Quest 30 opens June 9 and starts a branching graph: Quest 30 → Quest 35 → Quest 36 → Quest 52 → Quest 53, plus Quest 30 → Quest 43. Quest 52's prerequisite conflicts: RPG Site says Quest 28; Neoseeker, hXcHector, Zoel and GameFAQs say Quest 36. Keep Quest 36 as the stronger cross-source candidate and preserve the alternative. Quest 30's own cutoff conflicts: RPG Site says before November 17, while the Golden quest page lists availability through November 23. RPG Site also lists before-November-17 cutoffs for Quests 35, 36, 43 and 52; November 16 is the conservative target for all five. Quest 53 has no separately established expiry.
- The June 9 datebook note now says November 16, not November 17, is the conservative target; a regression assertion covers it. Preserve the June 5 versus June 7 Quest 25 unlock-date disagreement.

## July candidate reconciliation

- July 403-row matrix after the full-grid reconciliation: 17 not researched, 35 indexed/unverified, 219 verified no entry, 48 source conflicts, 69 source-cross-checked, 14 conditional and 1 save-dependent.
- Missables/preparation: July 9 rescue deadline; July 15 room-entry trigger; July 17 conditional Poly-land reward; July 18 Knowledge Rank 4 preparation target; July 25 exam rewards and Top 10 reward disagreement. July 12 optional boss and Quest 27 are optional encounter/quest content, not one-day missables.
- Preserve July 2 Sun trigger / July 3 activity; July 3 Jester Phone1 marker and three separate TenSquare3 call rows; July 15 trigger / July 17 outing; no universal Strength-rank gate; July 26–28 scooter-route disagreements.
- July 29–31 evening slots remain conditional on the actual Void Quest clear date, not universally blocked: the Golden calendar marks only the clear day unavailable; Neoseeker's route clears on July 29 and records the team story evening, while TenSquare3's XBSX route records a Nanako evening on July 29. Preserve the route-dependent distinction.
- Separate July optional evening-hangout category: all 31 dates are now classified (15 source-cross-checked, 5 source conflicts on July 11/12/16/28/29, 11 source-scoped no-entry, zero not researched). Nineteen dates have named candidates, including 11 new date groups from TenSquare3's per-link Optional Events table. This is distinct from optional outings and from the July 29–31 dungeon-clear evening-slot audit. Do not restart either completed audit.
- Next, finish the practical June Daily Plan readiness review, then continue only the remaining July date-specific walkthrough-reference rows. Do not restart completed books, shop stock, named NPC candidates, job shifts, optional outings, day-off invitations, phone invitations or invitation-trigger research.

## Mandatory repository inspection and workflow

Before project changes, inspect the current relevant branch and read in full: README.md, ROADMAP.md, SOURCES.md, AI_WORKING_README.md and tests/smoke.cjs. Inspect the current tree, app modules, calendar data, coverage classifications, source registry, open PRs and latest checks. Use actual current repository state, not historical snapshots.

Research a complete date/category slice before implementation. Reconcile evidence, provenance, confidence, platform, prerequisites and conditions. Preserve source disagreements. Implement in coherent batches, update the source ledger and relevant docs/tests in the same PR, run the complete smoke suite on the exact PR head, and inspect the user-facing Daily Plan/datebook output.

## Permanent safeguards

- North American/USA Nintendo Switch target. Preserve Vita, XBSX, PS4/PC and Japanese-guidebook caveats; do not claim direct Switch observation without it.
- Maximum seven-day-ahead spoiler boundary. Show useful names/details inside the window and do not unnecessarily hide missable information.
- Preserve all 13 calendar categories and seven classification states. Empty arrays and guide omissions are not proof of absence.
- No save/schema migration without asking. Preserve localStorage, JSON backup/restore, personal progress, encounter confirmation and offline behavior.
- Never automatically store job acceptance, invitation acceptance or completed shifts.
- GitHub Pages only. Never use Netlify. Do not merge PR #86 or PR #87 without explicit authorization.
- Start substantial updates with a plain-English TL;DR. End every substantial Inaba Log update with a fresh, complete, copy-ready continuation prompt.

## Merged and candidate work

### PR #75 and #76

- PR #73 (Expand May daily calendar completeness audit beyond books) is merged at `f80ecfbee70674617721ac11240d64713b6cdcd5`. Its exact tested head was `b2a6ce45cbc42cb38a40204c506378c0b99c57c5`; PR-head smoke [#1245](https://github.com/smudge3000/p0gger0n1/actions/runs/46557286792) passed 710/710. Post-merge main smoke [#1247](https://github.com/smudge3000/p0gger0n1/actions/runs/46557515678) passed 710/710; Pages deployment #120 [run 46557513724](https://github.com/smudge3000/p0gger0n1/actions/runs/46557513724) succeeded.
- PR #74's documentation publication checkpoint is merged at `40dd05a0fb8f8f98f03cb7a954ee124b8a27e9c3`.
- PR #75 added the May per-link optional evening-hangout candidates and completed May dated shop-stock classifications.
- PR #76 updated README.md, ROADMAP.md and this handoff to distinguish main from last-confirmed-live state.
- Both are merged. Post-merge main smoke #1280 passed 715/715 and Pages deployment #123 succeeded for commit 378c4ea5; v0.8.17 was live before the later v0.8.18 release.

### PR #78 — v0.8.18 documentation checkpoint

PR #78 is merged as `6090931af73ff00160d238bddaa912c2e8e99173`. Post-merge main smoke #1309 passed 736/736 and GitHub Pages deployment #125 succeeded. The four documentation files now agree that May and June classifications are complete and July is the remaining calendar priority.

### PR #79 — July books and shop stock published (v0.8.19)

Merged source branch: `audit/july-books-shopstock-2026-12-01`.

- Published app: v0.8.19; live cache `inaba-web-v0819-july-books-shopstock-1`.
- Books: all 31 July dates classified — 28 verified no new dated book event, July 3 Guide to Pests conditional on Quest 34 / Quest 20, July 15 Man of History and Home Gardening stock cross-checked, July 17 Poly-land conditional and missable.
- Shop stock / TV Shopping: all 31 July dates classified — 18 indexed/unverified, six source-cross-checked dates, seven conditional Tanaka continuation dates. Five Tanaka offer starts and one-set-only purchase windows are recorded; July 11's Sunday TV restriction, July 18 continuation, July 19/26 story restrictions, vending-machine refills and July 24 Eggplant Seedling stock are retained.
- Updated daily event notes, Poly-land's source-conflicted route-gate wording, source registry and regression tests.
- PR #79 is merged and published; main is v0.8.19.

### PR #77 — v0.8.18 June audit published

PR #77 is merged into main; the June audit is live in v0.8.18. Do not restart June.

Published work:
- Expanded June optional evening hangouts to **29 per-link candidate records across 16 dates**. Seven dates overlap the Social Activities Breakdown, nine per-link-only dates remain source conflicts, and 14 dates are source-scoped no-entry. Preserve route alternatives, rank gates, follow-up requirements, both distinct June 29 Chie entries and no-invented-locations.
- Completed June book-date audit: 26 no-entry dates, June 1/11/28 stock cross-checked, June 3 Quest 20 / *The Punk's Way* conditional reward.
- Completed June fusion forecast classification: 16 no-entry dates, 13 cross-checked forecasts, and June 27 Jester-versus-Hunger conflict retained.
- Completed June classroom/cooking classification: 22 no-entry dates and eight cross-checked dates.
- Completed June shop-stock classification: 16 no-entry dates, six conditional Tanaka Monday/Tuesday continuation dates, two indexed Shiroku Pub markers, three clothing-stock conflicts and three cross-checked dates. Tanaka Sunday–Tuesday offers remain one-set-only continuation windows; June 14/21 story-restricted evenings are not guaranteed TV access.
- Completed June phone invitation, trigger, outing and missable classifications. Preserve June 11/12 phone-call timing conflict; June 12 Yukiko outing remains save-dependent on receiving and accepting the call. June 4 Kanji deadline remains distinct. June 17 campout choices: “Eat it” requires Courage Rank 4 / Daring; “Don't do this” requires Expression Rank 3 / Persuasive. Zoel's PS4-listed/Vita-body guide uses “Let's eat” as alternate wording.
- Corrected Pub Dishwasher source attribution: Golden-specific sources place it from May 25; Megami Tensei Wiki lists Understanding Rank 2, Neoseeker says Reliable / Rank 3, RPG Site does not specify a gate, the Vita GameFAQs Activities guide lists April 23 / every day / no stat requirement, and Quest Compendium's incomplete page does not list Pub Dishwasher. All 30 June job-shift rows remain source conflicts.
- Updated all four documentation files and regression tests; no save/schema migration. Main app/cache is v0.8.18.

## Audit status

All counts below are research classifications, not gameplay completion.

- **June 1–30 PR #87 candidate:** 390/390 rows classified; **0 not researched**, **29 indexed/unverified**, **265 verified no entry**, **19 source conflicts**, **35 source cross-checked**, **39 conditional**, **3 save-dependent**. The 30 walkthrough-reference rows comprise 27 indexed/unverified and three source-conflict dates.
- **May 23–31 + June 1–30 PR #87 candidate:** 507/507 rows classified; **0 not researched**, **31 indexed/unverified**, **337 verified no entry**, **45 source conflicts**, **43 source cross-checked**, **43 conditional**, **8 save-dependent**.
- **Wider 192-date / 2,496-row PR #87 candidate matrix:** **1,433 not researched**, **211 indexed/unverified**, **532 verified no entry**, **131 source conflicts**, **112 source cross-checked**, **66 conditional**, **11 save-dependent**.
- June job shifts: all **30 date rows are conditional candidates**; the Pub Dishwasher date/gate/pay disagreement is localized to that job and does not make the other job schedules disputed. The 30 walkthrough-reference rows remain **27 indexed/unverified and three source conflicts**. The Vita GameFAQs Activities guide lists Dishwashing from April 23 with no stat requirement, while Golden-specific sources place Pub Dishwasher from May 25 and disagree on the gate. Keep these claims separate.
- **July 1–31 PR #87 candidate:** 403 rows: **41 not researched**, **35 indexed/unverified**, **195 verified no entry**, **48 source conflicts**, **69 source cross-checked**, **14 conditional** and **1 save-dependent**. The optional evening-hangout category is complete across all 31 dates; books and shop-stock audits remain complete; do not restart them.

## Immediate next priorities

1. Continue the practical June 1–30 Daily Plan readiness review date by date. The first pass checked all 30 datebook notes and slot codes, clarified June 8's available afternoon versus story-occupied evening, and corrected June 25 evening to Conditional; inspect remaining user-facing output and reconcile actionable sequencing, prerequisites, deadlines, rewards and weather/story-slot issues.
2. After June readiness, complete the remaining July date-specific walkthrough-reference rows. The July optional evening-hangout audit is now complete across 31 dates and must not be repeated; the separate July 29–31 Void Quest clear-day conditional-evening audit is also complete.
3. Reuse existing July books, shop stock, named daytime/nighttime NPC candidates, job shifts, optional outings, special day-off invitations, phone invitations, invitation triggers, study opportunities, classroom/cooking and fusion research. Do not restart these completed batches.
4. Preserve existing July conflicts: July 2–3 Sun invitation trigger versus Golden-calendar Phone1 alignment; July 3 day-off invitation date/weekday discrepancy; July 15 club-dependent Strength rank requirements; July 16 study candidate-list disagreement; conditional July 17 group study and invitation. Keep Switch/Vita/XBSX/PC/PS4 source limitations visible.
5. Show source-supported names and actionable details for the tracked current day and within the seven-day window; do not expose future identities beyond that boundary. Preserve both club-route alternatives unless the player's choice is known. Do not hide genuinely missable information.
6. Do not turn empty arrays into verified absences. Keep conditional opportunities separate from guaranteed events and retain all unresolved source conflicts.
7. Update the source registry, tests and all relevant documentation; review the complete PR diff; run the full smoke suite on the exact latest PR head; merge only after it passes; verify post-merge main smoke and GitHub Pages deployment. No unrelated app features until July is complete.
8. End every substantial update with a fresh, complete, copy-ready continuation prompt for the next chat.

## Permanent safeguards

- Target Persona 4 Golden, North American/USA Nintendo Switch.
- Preserve Vita, XBSX, Japanese-guidebook and other platform/source caveats.
- Never fabricate NPC availability, locations, prerequisites or absences. Empty arrays are not evidence of absence.
- Preserve source conflicts; keep optional evening hangouts separate from ordinary daytime/nighttime Social Link candidates.
- Keep the seven-day-ahead spoiler boundary and do not unnecessarily hide missable information.
- No save/schema migration without asking. Preserve localStorage, JSON backup/restore, personal progress defaults and encounter confirmation.
- Never automatically store job acceptance, invitation acceptance or completed shifts in personal progress.
- GitHub Pages only. Never use Netlify.

## Historical handoff snapshots

The dated handoffs and implementation notes below are retained as project history. They are not current instructions where their PR status, main SHA, next task or publication checkpoint conflicts with the authoritative section above. In particular, PR #54–57 and #61–62 are merged; PR #60 is closed as superseded.

# CURRENT HANDOFF — PR #55/#56 merged; PR #57 job-shift audit in progress (2026-11-30)

## Verified publication checkpoint

- PR #54 merged at 84af622fafaed91259a95235901122d3eed5f2da. Post-merge main smoke 656/656: https://github.com/smudge3000/p0gger0n1/actions/runs/46518547125. GitHub Pages deployment: https://github.com/smudge3000/p0gger0n1/actions/runs/46518544348.
- PR #56 documentation checkpoint merged at cd55d8c2e81f35eccc60d18a03025d668ce8779f. Exact PR smoke 656/656: https://github.com/smudge3000/p0gger0n1/actions/runs/46519271867. Post-merge main smoke 656/656: https://github.com/smudge3000/p0gger0n1/actions/runs/46519488370. GitHub Pages deployment succeeded: https://github.com/smudge3000/p0gger0n1/actions/runs/46519486306.
- PR #55 June named-candidate improvement merged at c763fa322454e395ba49f832caa5c61e26ace2a4. Exact PR-head smoke 657/657: https://github.com/smudge3000/p0gger0n1/actions/runs/46519664402. Post-merge main smoke 657/657: https://github.com/smudge3000/p0gger0n1/actions/runs/46519895574. GitHub Pages deployment succeeded: https://github.com/smudge3000/p0gger0n1/actions/runs/46519893985.
- Current main: c763fa322454e395ba49f832caa5c61e26ace2a4. GitHub Pages only; never use Netlify. Live browser fetch is unavailable, so no live visual QA is claimed.

## June named candidates — completed improvement, not full audit

- PR #55 replaced the June 1–30 generic Arcana candidate labels with named candidates and location guidance. It keeps Kou (Basketball) vs Daisuke (Soccer) and Ayane (Music) vs Yumi (Drama) as route alternatives; only the joined route applies. It separates optional evening hangouts from rank-up meetings where appropriate and preserves the Sun club 1F/2F location disagreement.
- Sources: Neoseeker June daily meeting lists (indexed excerpts only; direct page returns 403), hXcHector Social Link location guide, Steam Community schedule, and the Japanese guidebook-derived Golden calendar. These are not direct North American Switch observations. Candidate lists remain conditional, not guaranteed.
- PR #55 only improves candidate labels and locations. It does not complete the other 12 categories for June or the 13-category May 23–31 audit.

## PR #57 — potential job-shift audit

- PR: https://github.com/smudge3000/p0gger0n1/pull/57. Branch: feat/may-june-job-shift-audit-2026-11-30.
- Latest code head before this documentation sync: 81239043eba26b2b27734131084ab040151c3dbd. Exact PR synthetic-merge smoke run https://github.com/smudge3000/p0gger0n1/actions/runs/46520243213 passed 664/664; branch push smoke https://github.com/smudge3000/p0gger0n1/actions/runs/46520232517 passed 663/663. This documentation sync advances the head, so rerun and verify the new exact head before merge.
- Adds date-specific potential shifts for May 23–31 and June 1–30, including daily work-table options, weather-dependent Daycare Assistant afternoons and the Pub Dishwasher / Hospital Janitor / Tutor night schedules. Daily Plan now displays potential shifts with location, prerequisites and date-slot restrictions.
- Corrects the prior June job-shift audit that treated Pub Dishwasher Understanding Rank 2 as settled and misattributed it to GameFAQs Activities. Megami Tensei Wiki lists Rank 2; Neoseeker's indexed excerpt says Reliable / Rank 3; RPG Site does not specify a gate. The Vita GameFAQs Activities table explicitly lists no stat requirement but gives an April 23 start, unlike Golden-specific May 25 sources. Quest Compendium's current part-time-jobs page is incomplete and does not list Pub Dishwasher. Keep the date/gate claims separate.
- Job posting, application, acceptance, stat gate, Dojima permission to leave home at night, completed work shift and job-linked Social Link activation are distinct. Candidate shifts are reference data only, not personal save state. Origami Crane Folder is a daily at-home work-table activity, not a new May 25 night job.
- The first PR #57 test run failed two assertions (May 23 weather expectation and an over-specific Pub Dishwasher display string); both assertions were corrected. Do not report the earlier 660/662 run as a pass. Latest exact PR-head run is 664/664 as above.

## Immediate next tasks

1. Complete PR #57 final documentation sync, rerun exact-head smoke, review the full diff and confirm the head SHA has not moved. Merge only after a successful exact-head run.
2. After merge, independently verify main smoke and GitHub Pages deployment. Do not claim live visual QA unless the live site can actually be loaded.
3. Finish May 23–31 across all 13 categories: named day/night candidates and locations, source-specific alternate lists, job shifts, job applications/acceptance, Dojima night permission, Devil second-shift activation, phone triggers, invitations, books, classroom, shopping, fusion and one-time events.
4. Continue June 1–30 across all 13 categories. Named candidates/locations are now indexed; audit the remaining categories date-by-date. Preserve June 11/12 Priestess phone timing; June 11/19 Agent Set, Tsukesage and Cleaning Uniform dates/requirements; June 26 TV Shopping price/name; June 27 Jester/Hunger fusion condition; June 6/10 Pub stock markers without item-level confirmation.
5. Preserve July work: July 2 Sun trigger / July 3 activity; both Strength-club July 3 phone entries; separate Sun-table July 3 call; July 15 Strength invitation / July 17 event; Football/Basketball rank disagreement; one July 17 group-study appointment.

## Permanent safeguards

- Target North American/USA Nintendo Switch Persona 4 Golden. Neoseeker May/June pages use indexed excerpts because direct fetch returns 403; Zoel is Vita; TenSquare3 is XBSX; Golden calendar is Japanese guidebook-derived; hXcHector/Steam/Siliconera are general English P4G location references. Preserve platform/source limits.
- Seven-day maximum future spoiler boundary. Never ask the user to inspect inaccessible future dates. Preserve localStorage, JSON backup/restore, personal progress defaults, encounter confirmation and accepted-quest deadline personalization. No save/schema migration without asking.
- Never fabricate evidence, locations, NPC appearances, absences or guaranteed availability. Preserve source conflicts and distinct event types. Job schedules are candidates, not personal job state.
- GitHub feature branches and focused PRs; exact tested-head verification; independent post-merge main smoke and GitHub Pages deployment. GitHub Pages only; never Netlify.
- Start substantial updates with a plain-English TL;DR and finish with a fresh complete copy-ready continuation prompt.

---
# CURRENT HANDOFF — PR #54 merged; May–June source audit in progress (2026-11-30)

This section supersedes the older current handoff below. Historical checkpoints are retained for provenance only; never follow obsolete branch, version, merge or next-task instructions.

## Verified repository / publication checkpoint

- Repository: https://github.com/smudge3000/p0gger0n1; default branch main; GitHub Pages ONLY. Never use Netlify.
- PR #54: https://github.com/smudge3000/p0gger0n1/pull/54 — merged.
- Final PR head: ae4a1aa corrected in final commit b164a658c5417d2b4659f88b00f29deabe6d3037; merge commit and current main: 84af622fafaed91259a95235901122d3eed5f2da.
- Earlier PR smoke run #1103 on head ae4a1aa2927700b199b697b92d291744770ea9ee failed 655/656 because its Pub Dishwasher assertion expected different wording from the entry. The final PR added commit b164a658 to correct the assertion wording; do not describe run #1103 as passing.
- Post-merge main smoke run https://github.com/smudge3000/p0gger0n1/actions/runs/46518547125 passed 656/656 on merge commit 84af622fafaed91259a95235901122d3eed5f2da.
- GitHub Pages build/deploy run https://github.com/smudge3000/p0gger0n1/actions/runs/46518544348 succeeded for that same merge commit. Live URL browser fetch was unavailable; deployment is verified, but live visual inspection and runtime service-worker verification are not claimed.
- PR #54 changed data/may-calendar.js, tests/smoke.cjs, SOURCES.md, and AI_WORKING_README.md. It adds Pub Dishwasher, distinguishes the three new night jobs from pre-existing Origami Crane Folder, and preserves the Understanding requirement disagreement. It does not finish the May 23–31 job-shift audit or the 39-date/13-category audit.
- Current calendar audit aggregate remains 2,496 rows: 2,003 not researched; 228 indexed/unverified; 79 verified no entry; 24 conditional; 62 source conflicts; 36 save-dependent; 64 source-cross-checked.

## Current research progress — first source comparison checkpoint

- May 23–31 candidate lists have now been compared between Neoseeker indexed excerpts and Zoel's explicitly Vita guide. They disagree on several dates; source-specific lists must remain distinct. Direct Neoseeker May and June pages return 403, so their content is based on indexed excerpts, not direct page inspection.
- May 25 three new night jobs: Pub Dishwasher, Hospital Janitor, Tutor. Origami Crane Folder is pre-existing work-table work. Pub Dishwasher stat gate remains disputed (Megami Tensei Wiki Understanding Rank 2; Neoseeker Reliable/Rank 3; RPG Site no gate stated). Do not publish one definitive salary yet.
- Hospital Janitor schedule: Wed/Thu/Fri nights, Diligence 3 / Strong, Courage, Sayoko Devil link; P4G Golden calendar footnote says Devil link begins on the second hospital shift. Tutor: Tue/Thu/Sat nights, Understanding 5 / Saintly, Shu Tower link. Pub Dishwasher: daily / any night per job sources. Shift schedule, application/acceptance, permission to leave home, completed shift and link activation remain separate states.
- Neoseeker says a player with a night-only job should speak to Dojima on May 26 to gain permission to leave at night while he is home.
- June 1 comparison: Neoseeker lists daytime Yukiko, Ai, Kou/Daisuke and Marie; night Sayoko and Chie. Zoel lists daytime Yukiko, Strength club, Eri, Margaret and Fox; night Sayoko, with Chie separately as a Shopping District hangout. Current June data is generic Neoseeker Arcana pools, not named characters/locations. Keep the source lists independent.
- Detailed source-by-source findings and URLs are recorded in the new May 23–31 / June 1 section of SOURCES.md. This is a research checkpoint only, not a completeness claim.

## Immediate next tasks

1. Finish May 23–31 audit across all 13 categories, with priority on missing/alternate day and night candidates, exact locations, job shift availability vs application/acceptance, Dojima permission, Devil second-shift activation, phone triggers and missable Witch Detective book. Do not manufacture an exhaustive merged candidate list.
2. Continue June 1–30 named-person/location reconstruction and all 13 categories. Preserve the June 11/12 Priestess phone-trigger disagreement; June 11/19 Agent Set, Tsukesage and Cleaning Uniform date/prerequisite disagreements; June 26 TV Shopping price/name conflict; June 27 Jester/Hunger fusion disagreement; June 6/10 Pub stock markers without item-level confirmation.
3. Update source provenance and coverage classifications only where evidence supports it. Do not mark empty arrays as verified absence without a source-complete review.
4. Preserve July work: July 2 Sun invitation trigger / July 3 activity; both Strength-club July 3 phone entries; separate Sun-table July 3 call; July 15 Strength invitation / July 17 event; club-branch rank disagreements; one July 17 group-study appointment.
5. When research is ready for a data change, use a focused feature branch/PR, update README.md, ROADMAP.md, SOURCES.md and this handoff, inspect all relevant data/rendering/audit paths, and add regression tests. Exact PR-head smoke must pass before merge. After merge verify main smoke and GitHub Pages deployment independently.

## Permanent safeguards

- Target North American/USA Nintendo Switch Persona 4 Golden. Zoel is Vita, Neoseeker monthly pages are currently available through indexed excerpts only, TenSquare3 is XBSX, and the Golden calendar is Japanese guidebook-derived; preserve those limitations. Do not silently equate platforms.
- Spoiler-free planning with maximum seven-day-ahead detail. Never ask the user to inspect inaccessible future dates; own all future-date source, data, prerequisite, rendering and regression QA.
- No save/schema migration without asking. Preserve localStorage, JSON backup/restore, personal progress defaults, encounter confirmation and accepted-quest deadline personalization. Do not add personal job acceptance/progress to defaults.
- Never fabricate evidence, locations, NPC appearances, absences or guaranteed availability. Preserve source conflicts and distinct event types.
- GitHub Pages only; never Netlify. Verify exact tested PR head before merge and independently verify post-merge main smoke and Pages deployment.
- Start every substantial update with a plain-English TL;DR and finish with a fresh complete copy-ready continuation prompt.

---
# CURRENT HANDOFF — v0.8.15 published; May–June completeness audit next (2026-11-30)

This handoff supersedes older current snapshots below. Historical notes remain for provenance; never follow their obsolete branch, version, merge or next-task instructions.

## Current repository and publication checkpoint

- Repository: smudge3000/p0gger0n1; default branch `main`; GitHub Pages only. Never use Netlify.
- Published application release: v0.8.15.
- PR [#51](https://github.com/smudge3000/p0gger0n1/pull/51) squash-merged to `main` at `a555412b83dccbc2e148836eca7bff0b6afcc30b`.
- Exact PR-head Actions run [46512693596](https://github.com/smudge3000/p0gger0n1/actions/runs/46512693596) passed 655/655.
- Post-merge `main` smoke run [46513013690](https://github.com/smudge3000/p0gger0n1/actions/runs/46513013690) succeeded. GitHub Pages deployment [46513008566](https://github.com/smudge3000/p0gger0n1/actions/runs/46513008566) succeeded for the same merge commit.
- Merged `index.html` identifies v0.8.15; merged `sw.js` contains `inaba-web-v0815-july3-call-source-reconcile-1`. The live URL and runtime service-worker cache could not be independently fetched in this session. Do not claim live runtime inspection or visual QA.
- PR #51 records both distinct July 3 TenSquare3 XBSX Phone Call entries: the Strength club tables list +10 Sun-Arcana CP conditioned on accepting the Sun invite; the Sun (Ayane) table separately lists +10 Strength CP with no listed condition. Neither row is explicitly identified as the original July 2 invitation call. Keep the relationship unresolved.
- Published 2,496-row calendar aggregate remains: 2,003 not researched; 229 indexed/unverified; 79 verified no entry; 24 conditional; 61 source conflicts; 36 save-dependent; 64 source-cross-checked. PR #51 changes no coverage classification or aggregate.
- Latest user progress context places the playthrough in July 2011, exact in-game day unspecified. Do not infer which July dates have been reached or ask the user to inspect inaccessible future dates.
- No direct North American/USA Nintendo Switch observation is claimed. Neoseeker is supported by indexed excerpts where direct retrieval is blocked; Zoel is a Vita guide; TenSquare3 is explicitly XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies.
- No save/schema/localStorage/JSON backup changes, no personal progress or accepted-job defaults. Preserve encounter confirmation, accepted-quest deadline personalization and the independent seven-day future-detail boundary. No visual QA has been performed.

## Next research task — May 23–31 and all of June

Audit all 39 dates from 2011-05-23 through 2011-06-30 across all 13 calendar categories before returning to the remaining July research. Do not expand the calendar date range.

- **First May finding:** the May 25 job note omitted Pub Dishwasher and incorrectly grouped Origami Crane Folder with the newly posted night jobs. The correction is in the current May 25 job-audit branch. Neoseeker lists Pub Dishwasher, Hospital Janitor and Tutor; Zoel's Vita guide lists only Hospital Janitor and Tutor. Pub Dishwasher's Understanding requirement conflicts (Rank 2 in Megami Tensei Wiki; Reliable/Rank 3 in Neoseeker; no gate stated by RPG Site). See the new May 25 source register in SOURCES.md. This does not complete the May job-shift audit.

- May has nine existing date records with named daytime/nighttime candidates and locations. Verify the candidates and locations individually, including rank/schedule prerequisites, route alternatives, job-linked links, and one-time events. Do not assume the current lists are exhaustive or guaranteed.
- June has 30 indexed date records. The current audit branch now translates Neoseeker's daily Arcana candidate lists into named people and location guidance, cross-referenced against hXcHector and a Steam schedule; club-route alternatives and the Sun club floor disagreement remain explicit. These remain conditional source-listed candidates, not guarantees or direct Switch observations. The remaining 12 calendar categories still require date-by-date review.
- June v0.8.6 is a published first category batch, not proof that all June categories or named NPC/location schedules are complete. Audit all 13 categories for every date: study, evening hangouts, phone invitations, day-off invitations, invitation triggers, optional outings, missables, classroom/cooking, books, fusion forecasts, source references, shop stock/TV Shopping, and job shifts.
- Check Basketball/Football and Music/Drama variants; rank requirements and schedules; job applications, shifts and job-linked links; classroom questions, exams, homework, cooking and studying; dungeon deadlines, rescue/clear-dependent activities; quests and one-time interactions; books, shops and restocks; invitations, hangouts and outings; weather and fixed schedule restrictions.
- Preserve known June conflicts: June 11/12 Priestess phone trigger; June 11/19 Agent Set, Tsukesage and Cleaning Uniform dates/prerequisites; June 26 TV Shopping name/price; June 27 Jester-versus-Hunger fusion condition; June 6/10 Pub restock markers without item-level detail.
- Do not fill empty arrays to make dates appear complete. Do not invent NPC appearances, locations, absences or guaranteed availability. Keep source-reviewed guide evidence separate from direct North American/USA Switch observation. Record each source independently and preserve disagreements.
- June source limitations and detailed checklist are recorded in SOURCES.md. May 23–31 source roles and date-specific notes are in SOURCES.md and `data/may-calendar.js`; June data is in `data/june-calendar.js`.

## Preserve outstanding July work

- July 2 Sun phone invitation trigger and July 3 accepted activity.
- Both distinct July 3 Strength-club phone-call entries and the separate Sun-table July 3 call.
- July 15 Strength invitation trigger and July 17 activity.
- Football/Basketball rank disagreements.
- Single July 17 group-study appointment; do not create a second appointment from duplicate category indexing.
- Keep phone invitations, invitation triggers, day-off invitations, hangouts and outings separate.

## Permanent project safeguards

- Target North American/USA Nintendo Switch Persona 4 Golden. Never ask the user to inspect inaccessible future dates.
- Spoiler-free daily planning; maximum seven-day-ahead detail boundary.
- No save/schema migration without asking first. Preserve `inaba-log-v01`, localStorage, JSON backup/restore and personal progress defaults.
- Preserve encounter confirmation and accepted-quest deadline personalization. Do not add accepted-job or other personal progress defaults.
- Use GitHub feature branches and focused PRs. Verify the exact tested PR head before merging; after merge independently verify main smoke and Pages deployment.
- GitHub Pages only. Never Netlify.
- Never fabricate source evidence, NPC appearances, absences or guaranteed availability; never silently resolve source disagreements.
- Own future-date QA: source provenance, exact date mapping, prerequisites, route conditions, data builders, Daily Plan rendering, audit classifications and automated regression coverage.
- Start every update with a plain-English TL;DR. Explain technical terms. Report completed work, uncertainty, test results, deployment and live-site checks separately.
- MANDATORY: after every substantial GitHub update, provide a fresh, complete, copy-ready continuation prompt for the next chat.

## Current user-facing communication requirements

- Start every update with a plain-English TL;DR.
- Explain what changed, why, source support, remaining uncertainty, what the user should check on the live site, and whether it is published.
- Do not ask the user to inspect inaccessible future dates. The assistant owns future-date source, data-path and automated QA.
- End every GitHub update chat with a fresh copy-ready continuation prompt.

## Current spoiler display policy (supersedes older broad encounter-gating instructions below)

- Persona Index: names remain searchable across all 205 standalone records; the 21 party evolution forms are tracked separately. For the 90 full profiles, show generic base stats, affinities, natural skills, inheritance information and fusion ingredients without encounter confirmation. Keep the 115 summary-only records summary-only. Acquisition methods, story/route prerequisites, Shuffle Time locations, source disagreements and field-level provenance remain encounter-gated.
- Fusion finder: show generic ingredient names, levels and Arcana without encounter confirmation. Owned/favorite status remains based only on the user's local roster.
- Enemy reference: show generic enemy names, levels, HP and weaknesses in currently available indexed dungeons without a Seen flag. Seen is a personal progress tracker. Later-area progression gates and boss/story-specific information remain protected.
- Daily Plan: show names and details of people/things the player can interact with on the tracked in-game day and within the next seven in-game days. No encounter confirmation is required for this datebook information. All future daily details, including missable specifics, remain protected beyond seven days; only generic future-reminder labels may appear.
- Keep spoiler safety, source-verification confidence, personal encounter confirmation, and date-specific availability/prerequisites as four independent dimensions. Safe-to-display information may still be indexed/unverified, conditional, source-conflicted or save-dependent; do not hide it solely because verification is incomplete.
- Do not confuse generic gameplay information with major story revelations. Keep story/route details protected. This policy changes display behavior only; it does not change research confidence or confirm that a conditional activity will occur.

## Completed task — Persona Index autocomplete and fuzzy search (v0.8.9 published)

- PR #42: https://github.com/smudge3000/p0gger0n1/pull/42 (squash-merged to main at `7d83724d13adaf3fdec00e5a7587f46d7995eb21`).
- Proposed app version: v0.8.9; service-worker cache: `inaba-web-v089-persona-smart-search-1`.
- The Persona Index search now provides a native datalist of the 205 canonical names, relevance-ranked exact/prefix/word-prefix/substring/subsequence matching and conservative edit-distance tolerance for small typos. Example: `iz` and `izanagii` should find Izanagi.
- In published v0.8.10, generic Persona stats, affinities, natural skills, inheritance and fusion ingredients are visible for all 90 full profiles without encounter confirmation. Acquisition routes, story prerequisites, Shuffle Time locations, source conflicts and provenance remain encounter-gated. The other 115 ingredient records remain summary-only. Name suggestions do not confirm encounters.
- Tests added for the 205-name suggestion list, the `iz` prefix and typo-tolerant Izanagi match. PR smoke passed 620/620 and post-merge main smoke run 46457248895 passed 620/620. GitHub Pages deployment 46457247234 succeeded.
- No Persona data records, save keys/schema, localStorage, JSON backup/restore or player defaults are changed by the v0.8.9 search release. The v0.8.10 release intentionally adjusts generic-reference display gates while retaining story/route safeguards and the seven-day future-detail boundary.
- The user's requested future generalization is a reusable search pattern for other app indexes. This release intentionally covers only the Persona Index; broader rollout remains a future task.

## July classroom and cooking answer batch — merged to main

- Existing `schoolAnswers` data contains 17 July records across 12 dates: six classroom dates, three cooking-preparation dates and eight exam questions across July 19–22.
- July 6's cooking answer is normalized to the full successful choice “Deep fry them.” Cooking dates are preparation evenings for lunch the next day; July 14 has both a classroom and cooking entry.
- The coverage audit cross-checks the 12 dates with records and source-reviews 19 dates as no classroom/exam/cooking-answer entry. July 23 is the fifth/final exam day but has no selectable test question; post-exam dialogue options remain outside this answer category.
- July 13's “Sphenopalatine ganglion neuralgia” variant is documented; keep “Sphenopalatine ganglioneuralgia” as the canonical wording. July 20 remains “First option (top)”: SAMURAI GAMERS prints 応, while RPG Site and GameFAQs identify the answer by position; the glyph is not Switch-confirmed.
- Platform caveat: GameFAQs school and Activities guides identify themselves as Vita; TenSquare3's boxed-lunch guide says XBSX. Other English Golden answer guides are not Switch-only. RPG Site and SlashGear Switch reviews support broad parity only, not direct testing of each answer on Switch. Never label this batch Switch-observed.
- Source verification and code/data-path verification are complete: inspected `schoolAnswers`, `answerRows()`, the datebook builders including `dailyPlanDatebookContent()`, coverage audit logic, `sw.js` and the smoke tests. The 12 answer dates and 19 source-scoped no-entry dates are independently mapped; the seven-day future-detail boundary and explicit future-answer toggle are tested. PR #41 smoke run 46453334693 passed 617/617. v0.8.8 is included in the verified v0.8.9 GitHub Pages deployment 46457926650; post-merge main smoke run 46457926681 passed 620/620. Visual QA has not been performed. Do not ask the user to inspect future dates.


## Mandatory research target and future-date QA requirements (2026-11-30)

**Game/version target:** Research Persona 4 Golden, North American/USA release, Nintendo Switch, as the user's playing version. Prefer evidence specific to that release. North American PS Vita material is supplementary only after relevant equivalence with Switch is established. Do not silently treat Vita and Switch as interchangeable. Check possible differences in calendar/event timing, Social Link availability and invitations, answers, shop stock/prices, fusion forecasts, outings and mechanics. If equivalence cannot be established, label the evidence and uncertainty. Do not substitute original Persona 4 or assume Japanese-release details apply to the North American Switch release.

**Future-date QA ownership:** The user cannot inspect future dates on the live site until their in-game progress reaches them. The assistant owns verification of inaccessible future dates and must never ask the user to visually confirm dates they cannot access. For every future-date change, inspect the source records, exact date association, prerequisites, route/save dependencies, datebook builders, `dailyPlanDatebookContent()`, relevant rendering/data paths, coverage audit and automated tests. Check for omissions, duplicates, date shifts, premature display and spoiler leakage. Report source verification, code/data-path verification, automated tests and visual QA as separate evidence types. Never claim visual QA unless a real browser/device inspection was actually performed. If a route or save-dependent outcome cannot be independently reproduced, preserve its conditional/save-dependent classification rather than claiming certainty.

Carry these rules into all future handoff prompts and the four project documents. Keep the user's own in-game checks limited to dates already reached; do not delegate future-date QA to them.


- **Published app:** v0.8.6. PR #37 squash-merged to `main` at `bea9491bc75bbc5e17ff4ef98bab47d56883c9a3`.
- **GitHub Pages:** deployment [46427371986](https://github.com/smudge3000/p0gger0n1/actions/runs/46427371986) succeeded. Post-merge main smoke [46427372608](https://github.com/smudge3000/p0gger0n1/actions/runs/46427372608) passed 592/592.
- **Published app/cache:** v0.8.6 / `inaba-web-v086-june-category-research-1`. Hosting remains GitHub Pages only. Never use Netlify.
- **Calendar scope:** all existing daybook dates, 2011-05-23 through 2011-11-30 (192 dates), 13 categories per date (2,496 rows). Do not expand outside this range without separate authorization.
- **Aggregate audit:** 2,022 not researched/not indexed; 263 indexed but unverified; 60 verified no entry; 32 conditional; 56 source conflicts; 36 save-dependent; 27 cross-checked. These are coverage classifications, not a claim that all game data is complete.
- **June batch:** published. Includes source-scoped June study/day-off absences; seven optional evening hangouts; June 11/12 phone timing conflict and conditional June 12 outing; missables June 4/11/12/17; June 1/11/28 books; 13 of 14 fusion forecasts cross-checked with June 27 conflict; eight classroom/cooking dates cross-checked; shop stock and job-shift candidates with explicit conflicts and prerequisites.
- **Important June conflicts:** June 11/12 phone timing; June 11/19 Croco Fur dates for Agent Set, Tsukesage and Cleaning Uniform; Cleaning Uniform job gate (separate GameFAQs Item List says work as Janitor once); June 26 TV Shopping price/name (¥3,980 vs ¥3,900; Purified/Purifying Salt); June 27 Jester vs Hunger Arcana. June 6/10 Pub restock dates are indexed but item-level changes remain unresolved.
- **Sources:** Neoseeker, SAMURAI GAMERS, Megami Tensei Wiki, GameFAQs and TenSquare3 remain separate evidence families. Neoseeker June direct retrieval returned HTTP 403; indexed excerpts only. Guide availability is not guaranteed.
- **Next research batch:** July 2011. Continue in small source-verifiable category/month batches across the existing date range; do not jump to December–January, fishing or bug-catching without separate authorization.
- **Save/spoiler safeguards:** accepted quest deadlines remain personalized to saved Accepted/Collected quest states. Do not add personal progress or accepted jobs to app defaults. Preserve `inaba-log-v01`, `state.slots[date].Afternoon/Evening`, `state.journal`, stable IDs, JSON backup/restore, encounter confirmation, the independent seven-day future-detail boundary and reference-data/save separation. No save schema changes or migrations without asking.
- **Visual QA:** the Pages deployment and automated smoke suite passed, but real-browser desktop/mobile visual QA has not been performed. Do not claim otherwise.
- **Workflow:** inspect current main/branch/PR/Actions before each continuation; read this file, ROADMAP.md and SOURCES.md in full; inspect relevant calendar modules, datebook builders, audit, service worker and tests; work in small source-verifiable batches; update docs; review full diffs; routine technical merge/publication after review and passing checks is authorized.
- **User communication:** concise plain-language updates explaining what changed, why, what to check on the site and whether it is live. End each session with a fresh copy-ready continuation prompt.

## Mandatory session-start protocol

Read this file in full, then read ROADMAP.md and SOURCES.md in full. Inspect the live GitHub state (main SHA, branches, PRs, Actions and Pages deployment) before editing. Inspect relevant data modules, app code, service worker and tests. Treat older handoff prompts below as historical unless they match this current section.

---

# AI Working README

## 1. Project identity and source of truth

- Project: **Inaba Log**, an unofficial, spoiler-conscious Persona 4 Golden companion.
- Repository: https://github.com/smudge3000/p0gger0n1
- Live site: https://smudge3000.github.io/p0gger0n1/
- Default branch: `main`.
- Hosting: **GitHub Pages only**.
- Do not use Netlify, Netlify previews, or introduce a separate preview-hosting service.
- The current repository contents, Git history, tests, and documented source files are authoritative. Conversation summaries and old handoff prompts are context only and may be stale.
- `README.md` is the user-facing project overview. This file is the assistant's working protocol; it does not replace `ROADMAP.md`, `SOURCES.md`, or subject-specific specifications.

## 2. Mandatory workflow before every edit

1. Read this entire `AI_WORKING_README.md`.
2. Inspect the latest `main` branch and relevant repository tree/files. Confirm the current branch head and recent commits where possible.
3. Read relevant documentation before editing:
   - `ROADMAP.md` for project status and priorities.
   - `SOURCES.md` for provenance, uncertainty, and source caveats.
   - `PERSONA_RESEARCH_SPEC.md` before Persona, skill, fusion, or Persona progression work.
   - Relevant data modules, app code, service worker, and tests.
4. Inspect the existing implementation and save/data structures. Do not assume prior descriptions fully describe current code.
5. State the proposed scope and files to change before substantial edits. Do not silently expand scope.
6. Continue on the existing feature branch unless there is a compelling, documented reason to create another branch. Keep changes focused and reviewable.
7. Run appropriate tests and syntax checks. Inspect the full diff for regressions, accidental data changes, spoiler leakage, and unrelated formatting churn.
8. Open or update a pull request targeting `main`, with a useful summary and test results.
9. The user has authorized the assistant to handle routine technical merging and GitHub Pages publication after focused changes are reviewed and required checks pass; do not ask the user to operate GitHub's merge controls. This is not blanket permission to change product scope, alter save data/schema, perform migrations/resets, or bypass spoiler/source safeguards. Ask before those decisions, and respect any explicit request to hold a release.
10. After an authorized merge, verify the merge commit and GitHub Pages workflow/deployment status. Only claim the live site was visually inspected if it was actually opened and checked in a real browser/device.
11. MANDATORY: after every GitHub update, provide a fresh, copy-ready continuation prompt for the next chat. This applies after every branch/PR update and every completed or merged update. Never wait for the user to ask. Include branch, PR, commit/merge state, version/cache changes, changed files, tests, deployment state, limitations, and next steps.

### Streaming-safe execution protocol

- Work in small, independently verifiable stages. Avoid enormous tool outputs and unrelated multi-task operations.
- Send concise user-visible checkpoints between major stages, stating only confirmed progress.
- After interruption or a failed tool call, inspect the latest branch, commit, files and Actions state before resuming. Never repeat work without checking.
- Record meaningful decisions and completed work in the relevant README/spec/source documents before closing a stage.
- Commit completed stages to the existing feature branch. Verify the exact commit and its GitHub Actions result before proceeding.
- Do not sacrifice source quality, provenance or spoiler safeguards for speed. Do not claim a tool call succeeded until its result is verified.

Never claim a test, browser check, deployment, or merge succeeded unless the relevant result was actually observed. Clearly distinguish automated/mock tests from real browser/device verification.

## 3. Absolute spoiler protection

**The user does not want story spoilers in chat or in the product. Protect the user's playthrough knowledge, not merely the biggest plot twists.**

### Character and encounter protection (strict default)

- Do not openly describe, identify, or discuss an unconfirmed character, person, group, or story-related entity. Names may be displayed only after explicit encounter confirmation or under the separate name-only exceptions below; name visibility never confirms an encounter or unlocks associated details.
- Treat every unconfirmed character as a spoiler by default, even if a public guide lists them, they appear in a calendar, their appearance seems minor, or the information is commonly known.
- Never assume the user has met someone based on the in-game date, level, dungeon progress, a guide's recommended route, or expected game progression.
- If an entry includes an unconfirmed character or story-related detail, do not display it. Omit it or keep it behind a genuinely safe, explicit gate.
- Do not reveal a character's name in a spoiler warning, tooltip, notification, search result, autocomplete suggestion, calendar preview, recommendation, citation summary, or example. Use neutral wording such as **"Hidden content"** or **"Unconfirmed encounter."**
- Do not ask whether the user has met someone by naming them. Ask only when the confirmation is necessary for a feature the user requested, and phrase the question without exposing the identity.
- The user should never have to read detailed research notes or skip a message to avoid discovering whether it contains spoilers.

### Explicit name-only exceptions (user-confirmed knowledge, 2026-11-29)

The user explicitly recognizes these ten Social Link character names: **Yosuke, Chie, Yukiko, Nanako, Dojima, Marie, Adachi, Margaret, Kanji and Eri**.

- These names may appear in the Social Links directory as name-only navigation entries. Until the user separately confirms meeting a character, do not show that person's schedule, availability dates, location, rank choices, invitation, prerequisites, quest details, story notes or other associated information.
- All 205 Persona names in the existing fusion ingredient index may appear in the Persona Index and be searchable. Show only name, base level and Arcana for lookup. The 90 full base-level 1–40 profiles still require encounter confirmation or roster presence before showing stats, skills, affinities, acquisition details, recommendations or provenance. The other 115 remain explicitly labelled summary-only; do not imply they have full profiles.
- Keep name visibility separate from `identityIsConfirmed()`, Social Link rank state, roster state and Seen flags. Never write these name-only exceptions into `state.reveal.confirmedIdentities`.
- Do not use the name-only exceptions to reveal datebook candidates, future activities, source IDs, link destinations or descriptive text. The seven-day future-detail boundary and every encounter/content gate remain unchanged.

### Story and progression protection

- Never reveal future story developments, character revelations, plot twists, future dungeons/bosses/events, endings, outcomes, or story associations.
- This applies to code comments that are surfaced in explanations, source notes, documentation, examples, UI text, previews, and user-facing research summaries.
- The detailed daybook now covers **May 23–November 30, 2011 (192 dates)**. June/July were accepted with documented source limitations; August/September and October/November have been source-reviewed. The next pair is December + January, subject to the user's explicit authorization. Each pair must include a cumulative accuracy audit of every earlier indexed month.
- Do not casually mention future dates or content in user-facing explanations.
- Public reference datasets may contain information that is not safe to display. Separate internal reference data from safe-to-show content.
- Spoiler gates must be conservative and applied to every surface, including default search, filters, autocomplete, cards, tooltips, notifications, and previews. Hiding a section alone is not sufficient if its contents leak elsewhere.
- If safe eligibility cannot be established, omit the entry instead of guessing.
- Do not weaken spoiler controls to improve database completeness or convenience.
- When in doubt, leave it out. The user's confirmed playthrough knowledge is the authority.

### Historical baseline: name masking (v0.7.2, still in published v0.7.9)

- `spoilerIdentityCatalog()` gathers identities from the Social Link directory, daybook activity records, Persona datasets, fusion references, enemy datasets, and named encounter/location records.
- `identityIsConfirmed()` permits an identity only when it is manually listed in `state.reveal.confirmedIdentities`, the user has recorded a Social Link rank above zero for its Arcana, the Persona is present in the user's roster, or the matching encounter is marked Seen. These are explicit player-entered records; never infer them from the calendar date or player level.
- `spoilerSafeHtml()` is the final rendered-output guard. It masks unconfirmed names in visible text and accessible labels, and disables external links whose destinations identify an unconfirmed entry. It deliberately leaves Arcana categories visible. It preserves user-authored textarea content and does not rewrite internal game data or save keys.
- My save includes an exact-name confirmation control backed by the existing optional `state.reveal.confirmedIdentities` property. Only add an identity the player has personally encountered.
- Boss tactics use explicit reached-encounter flags in the existing `state.done` object. Later-area data requires `state.done.spoilerThirdDungeonReached` and the earliest date gate; individual later encounter tactics have a separate reached flag.
- Combat hides enemy names, weaknesses, and notes until the corresponding existing `state.seen` entry is checked. The Bathhouse floor reference uses the dedicated optional `state.done.bathhouseFloorReached` progress value. Older saves default to 0 (not reached), so no floor details appear until the user explicitly sets a reached floor. Do not use the general `state.floor` tracker to reveal Bathhouse floors; it applies across dungeons and could leak later floors. Within reached floors, encounter names remain hidden until the matching `state.seen['Bathhouse '+name]` flag is explicitly set.
- The seven-day future-detail boundary remains independent. Confirming an identity does not bypass it.
- This is a normal-use UI safeguard, not encryption. The project is static and public; the raw repository files and client-side data can still be inspected deliberately. Do not claim otherwise.
- Regression tests cover all primary application sections, including dashboard/Plan, Social Links, Calendar (including explicit future reveal), global search, Answers, Attributes, Quests, Books & jobs, Locations, Skills, Inventory, Tier lists, Coverage, My journey, every Persona subview, Combat, Bosses, Sources, Missables, My Save, the legacy lite page, and public documentation/test fixtures. Test visible text, accessible labels, and active link destinations; internal `data-*` attributes may retain stable lookup keys for backward-compatible state handling.

### v0.8.0 candidate extension: screen-level encounter confirmation (not live yet)

The current feature branch extends the older name-only guard. A global text mask is not enough when the surrounding description, schedule, location, recommendation or metadata still exposes the same unconfirmed identity.

The candidate filters associated character-specific content before rendering:
- The ten user-known Social Link names appear as name-only directory rows; other unconfirmed entries stay hidden. Schedules, rank choices, locations and associated details still require encounter confirmation; the calendar date never reveals a directory row.
- Plan and selected-date daybook candidates, interactions, Arcana labels and associated notes are filtered.
- Timeline notes, deadline reminders, strategist briefings and quest recommendations omit unconfirmed identity references.
- Unaccepted quest details are hidden; accepted details that still reference an unconfirmed encounter remain hidden.
- All 205 Persona names are searchable in the Persona Index; 90 full profiles unlock detailed fields only after explicit Persona confirmation/roster presence, while 115 remain summary-only. Level recommendations, Skill Coach and Persona tier lists still require confirmation.
- Global search excludes unconfirmed Persona, encounter, quest and answer details.
- Combat hides level, HP, weakness and tactical notes until the encounter is explicitly marked Seen; encounter-specific readiness requires an explicit reached-encounter flag.
- Today statistics and rescue/boss-specific reminders do not infer story progress from date or level.
- Location and quick-reference surfaces avoid unconfirmed character references.
- The seven-day future-detail boundary remains independent; an explicit future reveal does not bypass identity confirmation.
- Persona provenance source IDs and inheritance research notes must pass through identity masking too; a confirmed Persona profile can still reference a different unconfirmed character or story entity.
- No new save key, top-level save field, migration or personal-progress mutation is introduced. Public source files remain inspectable and are not encrypted.

The published v0.7.9 site still has the older identity-name guard until this candidate is explicitly authorized, merged and deployment-verified. Do not describe the stronger screen-level protection as live before then.


## 4. Current authorized work and playthrough context

### User's latest confirmed playthrough checkpoint and working preferences (2026-11-30)

- **Latest progress update: July 2011; exact in-game day not specified.** Treat this as a month-level checkpoint only, not proof that any particular July date, character, event, dungeon, rank, or prerequisite has been reached or completed.
- Do not infer progress beyond what the user explicitly confirms. The calendar date alone never confirms an identity or story event.
- The user has personally confirmed that the live site works and that their testing so far has been on mobile. Do not keep asking them to prove that the site works or request screenshots as a prerequisite to continuing research.
- Desktop-browser and offline checks have not been reported as completed. These are useful technical QA items, but they are not blockers for source research or game-accuracy work and must not be presented as tasks the user needs to perform.
- The user's priority is **game accuracy**, especially accurate date-specific availability, prerequisites, invitations, weather, and conditional activities. Visual polish and asking the user to inspect implementation details are secondary.
- The user is not a programmer and does not want to be asked to run commands, inspect code, edit files, understand Git, or perform routine technical QA. The assistant should handle repository inspection, research, implementation, automated testing, documentation, branch/PR preparation, and deployment-status checks autonomously.
- Ask the user only for information that genuinely requires their playthrough observation or a decision that belongs to them. Keep questions brief, spoiler-safe, and nontechnical. The latest progress update places them in July 2011 but gives no exact day; do not ask them to verify dates they have not reached. The assistant owns QA for inaccessible future dates.
- Continue to distinguish source-supported findings, automated test coverage, user-reported site behavior, and actual in-game observations. Never relabel one as another.
- June/July acceptance was granted on 2026-11-29 with documented source limitations. Do not ask the user to inspect calendars or verify future dates when doing so could spoil their playthrough. In-game observations may be incorporated only when the user naturally reaches the relevant date and can report them without being exposed to future details.

- The detailed day/night daybook covers May 23–November 30, 2011: 192 records. October/November are source-reviewed, not in-game-confirmed. December + January is a future calendar pair requiring separate explicit authorization; it is not the next project task.

- The user has authorized planning and indexing both daytime and nighttime activities, important interactions, and relevant conditions for this range.
- Keep the distinction between general game availability and eligibility in the user's personal save.
- Do not assume the user's exact inventory, roster, jobs, Social Link ranks, attributes, dungeon conditions, or optional event history.
- Personal progress is not public default data.
- Use the user's current playthrough information only when it is relevant and safe. Never expose unconfirmed characters in the process.

## 5. Existing repository architecture

Inspect the current tree before relying on this list. Known important files include:

- `index.html`: primary app and UI.
- `lite.html`: lightweight/static guide.
- `manifest.webmanifest`: install metadata.
- `sw.js`: offline/service-worker cache.
- `ROADMAP.md`: release history and planned work.
- `SOURCES.md`: source provenance and caveats.
- `PERSONA_RESEARCH_SPEC.md`: approved Persona database scope.
- `app/coverage.js`: indexed-content coverage.
- `app/strategist.js`: briefing, planner, and preparation logic.
- `data/daily-life.js`: daily-life reference data.
- `data/bathhouse.js`: dungeon reference data.
- `data/expansion.js`: expanded reference datasets.
- `data/late-calendar.js`: later calendar records.
- `data/may-calendar.js`: May calendar records.
- `data/june-calendar.js`: June 2011 day/night daybook and date-specific notes.
- `data/july-calendar.js`: July 2011 day/night daybook and date-specific notes.
- `data/persona-index.js`: Persona reference data.
- `tests/smoke.cjs`: mocked-DOM regression tests.

Do not assume this list is exhaustive or that paths and responsibilities have not changed. Inspect the actual current tree.

## 6. Existing functionality and compatibility requirements

Preserve existing behavior unless the user explicitly authorizes a change.

Known functionality includes:
- Calendar navigation, afternoon/evening plans, date-specific task completion, daily briefing, preparation checklist, planner suggestions, activity radar, weather, timeline, nearby-date previews, month navigation, date preview/confirmation, and conditional/missable reminders.
- Calendar availability states such as `available`, `conditional`, `unavailable`, and `unverified`. Missing data does not prove an activity is unavailable.
- Classroom, exam, cooking, weather, books, quests, Social Link directory, rank-choice cards, dungeon/combat reference, Persona roster/build/fusion/level tools, strategist, and coverage dashboard.
- Local journey journal and date-specific plans.
- Offline support through `sw.js`.

Data quality principles:
- Distinguish unknown, unverified, conditional, and unavailable.
- Weekly availability estimates are not exact daily NPC schedules.
- Do not overload a calendar slot with too many activities.
- Do not infer neutral affinities from blank values.
- Do not infer unrecorded skills, inventory, or save progress.
- Coverage counts measure indexed records, not factual accuracy.
- Recommendations are advisory unless supported as guaranteed game behavior.

## 7. Persona research requirements

Before any Persona, fusion, skill, or progression-guide work, read `PERSONA_RESEARCH_SPEC.md` in full.

That specification governs:
- Persona 4 Golden only, with a long-term target of 226 individual forms (205 standalone +21 party forms).
- Normal two-Persona fusion and fixed special fusion in the initial scope; Triangle Spread is deferred.
- Searchable profiles, stats, affinities, skills, inheritance, availability, source provenance, and verification.
- First complete Persona indexing milestone: every Persona with P4G base level 1–40 inclusive, with full profiles and normal/special fusion coverage for in-range results. The older 22–30 slice is superseded.
- Balanced recommendations, with practical availability separated from catalogue completeness.
- No claims that the full database exists until it has actually been collected and verified.
- Unknown values remain unknown; never invent affinity, skill, recipe, or inheritance data.
- Check licensing and do not copy guide prose or artwork.

## 8. Research and source standards

- Prefer Persona 4 Golden-specific sources and independently cross-check important facts.
- Use real human-authored sources where appropriate. Record the exact source, relevant section, access/check date, verification status, and disagreements in `SOURCES.md`.
- Do not treat a single guide as definitive when it states caveats or conflicts with another source.
- Separate source-supported candidates from in-game-confirmed events.
- Summarize facts in original concise wording. Do not copy guide prose or artwork.
- Check reuse/licensing terms before importing third-party datasets.
- Source research itself can contain spoilers. Do not expose unsafe source details to the user, even when documenting provenance. Keep public source notes factual and non-revealing wherever possible.

## 9. Save data, offline behavior, and privacy

- Preserve the existing local-storage key, top-level save structure, stable IDs, and JSON backup/restore compatibility.
- The spoiler confirmation list is an optional nested property under the already-existing `reveal` object; reached-area gates use the already-existing `done` object. No new top-level save field, storage key, or migration is permitted. Older saves without these optional nested properties must continue to load unchanged.
- Do not overwrite, reset, or silently transform visitor progress.
- Import currently replaces rather than merges; preserve this behavior and its clear user warning unless explicitly changed.
- There is no cloud or cross-device save sync. Do not imply otherwise.
- Do not put the user's private save, personal roster, or progress into public defaults, fixtures, or committed data.
- Update the service-worker cache deliberately when changing cached assets/data. Test offline behavior and cache invalidation where possible.
- Keep user backup files private and out of Git.

## 10. Testing and quality control

Choose checks appropriate to the change, and report exactly what was run.

At minimum, consider:
- JavaScript syntax checks for changed modules and inline scripts.
- `node tests/smoke.cjs` when available and applicable.
- Targeted assertions for new data, date boundaries, conditions, and spoiler gates.
- Regression checks for navigation, rendering, persistence, import/export, and offline caching when relevant.
- Full diff review and accidental-spoiler scan.
- GitHub Actions / Pages deployment status after merge.
- Real desktop and mobile browser checks when available.

A mocked-DOM or simulated test is not a real browser/device test. A successful Pages workflow is not proof that the rendered site was visually inspected.

## 11. GitHub workflow and release discipline

- Use GitHub branches and pull requests targeting `main`.
- Branch from the latest `main`, not a stale local snapshot or an old PR branch.
- Keep PRs focused and document changed files, behavior, tests, limitations, and any data/source caveats.
- The user prefers to review changes by browsing the site and giving practical feedback, not by operating GitHub controls. Handle routine technical merge and GitHub Pages publication after checks pass; ask before product-scope changes or save-data/schema operations.
- PR #21 was merged by the repository owner on 2026-11-29 as `49c92b13fd80a870c1b799816ec5ad5ff40e943a`. That sentence records the earlier state; the current merge/publication workflow is defined in the handoff above.
- Do not deploy through Netlify or create Netlify artifacts.
- Update `ROADMAP.md`, `SOURCES.md`, and the service-worker cache version when the change requires it.
- Keep version labels and cache keys consistent.
- Do not rewrite history or force-push shared branches without explicit authorization.

## 12. Communication and handoff expectations

- The user is not expected to know coding, Git, repository structure, or test tooling. Handle technical work autonomously and explain outcomes in plain language; do not delegate routine code/repository checks to the user.
- The user's priority is game accuracy. Do not make visual QA, desktop testing, or offline testing a prerequisite for continuing source research unless the specific task actually depends on it.
- The user reports that the live site works and has personally tested it on mobile. Do not ask for screenshots or repeat requests for the user to confirm basic site functionality. Desktop and offline testing remain unreported, not user-assigned tasks.
- The latest progress update places the playthrough in July 2011, but the exact day is unspecified. Ask for gameplay observations only when the user has reached a relevant date or event and an in-game check is genuinely necessary.

- Be friendly, direct, and manageable in scope.
- Do not address the user by name.
- Avoid em dashes.
- Do not overwhelm the user with detailed research that could contain spoilers.
- Explain uncertainty and limitations honestly.
- Before substantial work, outline the intended scope and wait if approval is needed.
- MANDATORY: after every GitHub update, create a fresh, copy-ready continuation prompt for the next chat. Include the latest branch, PR, commit/merge state, files, app/cache version, tests, deployment status, known limitations, and next steps. This is required even if the user does not ask.
- If the user asks for a prompt, make it self-contained and repository-aware. Remind the next assistant to read this file before edits.

## 13. First action in every new editing session

Before changing anything, confirm:
- [ ] This file has been read in full.
- [ ] The latest `main` branch and relevant files have been inspected.
- [ ] The task is within the user's authorized scope.
- [ ] No unconfirmed character/story information will be exposed.
- [ ] Existing save compatibility and offline behavior are understood.
- [ ] The planned branch, files, and tests are clear.

**If any of these checks cannot be completed, say so before proceeding.**


---

# Living project handoff: verified repository state

> This section is maintained alongside the working rules above. It is a compact operational guide to the current product, data coverage, limitations, and next work. The current code and the subject-specific specifications remain authoritative when implementation changes.

## 14. Product purpose and guide experience

Inaba Log is a personal, spoiler-conscious Persona 4 Golden companion. It combines:
- A day-by-day life/calendar guide with weather, time availability, conditional opportunities, priorities, and cross-links to related reference material.
- A practical planning dashboard that helps the player decide how to use limited in-game time without pretending uncertain schedules are guaranteed.
- Reference tools for answers, quests, books, Social Links, dungeon/combat preparation, Persona profiles, skills, and fusion.
- A manually maintained playthrough journal and local save/backup system.
- Offline access through a service worker.

The guide is not intended to be a conventional linear walkthrough that reveals the whole plot. It should help the player make informed choices while preserving discovery. The user prefers a compact research-database / field-notes approach over a graphic-design-heavy interface. The visual direction discussed includes restrained typography and simple, compact layouts. Do not redesign the visual identity without asking.

## 15. Current application map

The primary application is the single-page `index.html`. It loads these local modules in this order:
1. `data/daily-life.js`
2. `data/late-calendar.js`
3. `data/expansion.js`
4. `data/bathhouse.js`
5. `data/persona-index.js`
6. `data/may-calendar.js`
7. `data/june-calendar.js`
8. `data/july-calendar.js`
9. `app/strategist.js`
10. `app/coverage.js`

The main interface is organized around five compact dashboard areas: **Today, Plan, Battle, Collect, Guide**. The app also contains dedicated views and subviews for calendar/daybook, answers, quests, Social Links, books, combat/dungeon references, Persona roster/build/fusion/levels/index, coverage, and the journey journal. Inspect current navigation and rendering code before relying on this summary; UI labels and implementation may evolve.

Other entry points:
- `lite.html` is a legacy lightweight/static guide. It is not feature-equivalent to the primary application and should not be treated as the source of truth for current features.
- `manifest.webmanifest` supplies install metadata.
- `sw.js` defines the offline asset allowlist and cache lifecycle.

## 16. Current data map and coverage

The following describes known indexed coverage, not a claim that every record has been independently verified. Recount from source files/tests before changing data or publishing new coverage claims.

### Daily-life and calendar data

- Calendar navigation supports the regular route from **April 11, 2011 through March 20, 2012**, with non-regular playable-date gaps and restrictions handled separately.
- The detailed day/night daybook spans **May 23–November 30, 2011 (192 indexed dates)**. October/November are source-reviewed, not in-game-confirmed. December–January is a future pair requiring separate authorization and is not the next project task.
- The general calendar is assembled from legacy daily-life data, July-specific data and Social Link/dungeon expansions, and later-month schedule/weather data. The May daybook remains a separate dataset.
- The May daybook covers May 23–31 (nine dates); June has 30 records; July has 31; August has 31; September has 30; October has 31; November has 30.
- Date-specific daytime/nighttime candidates, optional hangouts, study activities and invitation triggers are source-supported route candidates, not guaranteed appearances. The source lists remain distinct and conditional.
- All 205 Persona names are searchable in the v0.8.0 Persona Index; 90 have full profiles and 115 remain summary-only. The ten user-known Social Link names may appear as name-only directory entries. Associated schedule candidates, Arcana-linked activity notes, character descriptions and all other unconfirmed identities remain behind explicit encounter/content gates. The seven-day future-detail boundary is separate.
- Weather granularity differs by dataset and may distinguish morning, afternoon, and evening. Unknown weather must remain explicitly unknown.
- The May datebook source review is complete to its documented scope, not in-game confirmation. June/July were accepted with source limitations; August/September and October/November were source-reviewed, not in-game-confirmed.

### Other daily-life reference data
Known counts from the roadmap and existing data work:
- 51 classroom question records.
- 42 exam question records.
- 23 cooking solutions.
- 2 optional summer homework questions.
- 310 weather entries through February 14, with later/unknown days explicitly represented.
- 69 Persona 4 Golden quest IDs, including locations, objectives, rewards, follow-up prerequisites, selected deadlines, status tracking, search, and a daily quest radar.
- 32 book titles with chapter counts, prices, effects, acquisition notes, reading progress, and radar.
- 23 Social Link Arcana directory entries with usual weekly availability estimates, prerequisites, fixed-date notes, and calendar integration.
- 68 target-rank choice sets across eight links, with next-rank choice reveal, friendship/romance branches, and stat gates. This is not a complete dialogue transcript.
- Selected missable milestones, invitations, jobs, shopping/fridge/cooking opportunities, and conditional events are indexed in calendar/reference data.

Counts are inventory indicators only. They do not establish correctness, completeness, or personal-save eligibility. Recompute them from the code before changing coverage copy.

### Dungeon and combat reference
- `data/bathhouse.js` contains a ten-floor dungeon index with normal/rainy spawn notes, chest and rare-chest contents.
- `data/expansion.js` includes a 25-record third-dungeon enemy dataset and related combat reference.
- Selected boss guidance is spoiler-gated.
- Blank affinity fields mean unknown/unrecorded, not neutral.
- Do not add later dungeon or story details to user-facing explanations unless explicitly authorized and safe under the character rule.

### Persona / Velvet Room

- data/persona-index.js contains 90 full Persona 4 Golden profiles with base levels 1–40 inclusive. Each profile includes canonical identity, Arcana, base level, five stats, seven affinities, natural skill progression, inheritance metadata, acquisition methods, protagonist fusion-level gate, explicit Shuffle Time status, Social Link requirement status, story-prerequisite status, unlock-condition status, spoiler metadata, editorial guidance and field-level provenance.
- data/persona-skills.js contains 183 natural skill definitions and 598 natural progression entries. It does not contain a skill-card catalogue or per-card acquisition locations.
- data/persona-fusion.js contains 6,160 normal two-Persona recipes across 88 normal-fusion-eligible results, two fixed special recipes, and a 205-entry ingredient index. Out-of-range ingredient records remain summary-only. Triangle Spread is deferred.
- Acquisition audit in the v0.8.0 candidate: 75 profiles have at least one source-listed Shuffle Time candidate pool; 14 have unresolved route-existence disagreements (13 without a candidate pool assigned and one with candidate locations opposed by a Fusion-only aggregate); two profiles are not applicable. Two additional source-listed profiles have location-only disagreements. Preserve all source conflicts; do not invent missing locations.
### Reconciliation of open acquisition research PRs #31 and #32

The current v0.8.0 candidate is the conservative reconciliation; do not copy either research PR's classifications wholesale.

- The 90-profile fusion matrix is consistent across PRs #31, #32 and #33: `normalFusionMode` and `acquisitionMethods` do not differ. The debate is about Shuffle Time route evidence, not whether a Persona can be normally fused.
- PR #31 labels 75 profiles as listed in GameFAQs dungeon pools and treats the 14 no-pool records as fusion-only, plus the starting Persona. PR #32 changes the 75 into 74 cross-checked plus one disputed pool and classifies the 15 no-pool records as 12 normal-fusion-only, two fixed-special-fusion-only and one starting Persona.
- PR #33 keeps 74 candidate pools as source-listed in GameFAQs and one as disputed (Phoenix), yielding 75 profiles with at least one source-listed candidate pool. It does not convert the 13 remaining no-pool profiles into confirmed fusion-only routes because the Megami Tensei Wiki P4G aggregate/profile references say fusion-only or no Shuffle Time pool, while hXcHector's aggregate table says Shuffle or Shuffle/Fuse; GameFAQs does not identify an exact dungeon for those records. The 13 are Black Frost, Queen Mab, Undine, Fortuna, Taotie, Ame-no-Uzume, Narcissus, Sati, Raja Naga, Gurr, Take-Minakata, Pale Rider and Loa. Phoenix is the fourteenth route-existence disagreement: GameFAQs lists two candidate dungeon pools, while the Megami Tensei Wiki aggregate says Fusion-only. Keep both claims visible in the research record without surfacing the dungeon names in spoiler-sensitive public documentation.
- The two not-applicable records are Izanagi (starting Persona) and Neko Shogun (fixed special fusion). Do not confuse Shuffle Time availability with normal-fusion eligibility.
- Two additional location-only disagreements remain for Legion and Shiisaa: one source adds an earlier-dungeon candidate to the later-dungeon location listed by two other sources. These are not additional route-existence disagreements; exact dungeon names remain out of this spoiler-sensitive summary.
- PR #31 marked nine Ailment inheritance records as unresolved and treated four Support records as reconciled using Privespa/atwiki. PR #32 and #33 instead retain nine Ailment category sets as provisional from the dedicated ibunroku chart and four Support category sets as disputed. Keep the v0.8.0 treatment: the independent P4G Fusion Simulator corroborates inheritance-type labels but does not publish the eligible-category matrix, so it cannot resolve the remaining matrix disagreements. The nine provisional Ailment profiles are Yomotsu-Shikome, Legion, Lamia, Yomotsu-Ikusa, Ghoul, Vetala, Incubus, Nozuchi and Narcissus. The four disputed Support profiles are Mokoi, Kaiwan, Neko Shogun and Yatagarasu.
- PR #33 adds scoped prerequisite status fields for all 90 profiles. "No Persona-specific Social Link gate found" means none was identified in the consulted sources for this indexed level band; it is not a universal claim about every route. Story/route access, fusion-menu access and specific special-recipe availability remain separate milestones.
- Keep the July 10 general advanced-fusion menu milestone separate from July 20 Cross/Star recipe availability. Do not collapse them into one disputed date.

- Prerequisites: all 90 have no Persona-specific Social Link gate identified in consulted sources for this level band; story/route statuses distinguish 75 dungeon-access-dependent, 12 ingredient-access route-dependent, two special-spread unlocks and one starting Persona. All 90 record a minimum protagonist fusion level equal to base level; 88 have no additional Persona-specific unlock identified, while two special-fusion results record separate spread-menu and recipe-availability milestones.
- No max-Social-Link-only result occurs in the base-level 1–40 set. socialLinkRequirementStatus is no_persona_specific_social_link_gate_found_in_consulted_sources for all 90; this is scoped to the consulted sources and level band, not a universal claim. No individual story prerequisite was identified for normal fusion results. The two fixed special recipes require their Cross/Star Spread options; the general advanced-fusion menu is listed for July 10 and the specific recipes for July 20. These are separate milestones, not contradictory dates.
- Inheritance status: 77 profiles cross-checked, nine provisional Ailment eligible-category sets, and four disputed Support eligible-category sets. The secondary P4G fusion dataset corroborates type labels only, not eligible-category matrices.
- One skill-name terminology disagreement (Panic Boost / Confuse Boost) and one normal-fusion recipe-count disagreement (241 versus 240) remain explicit. The formula-derived 241 matrix is retained with the disagreement visible.
- Skill-card locations and recipe-specific inherited-skill chains remain unindexed. The current natural skill data and ingredient-pair matrix do not represent those features as complete.
- Read PERSONA_RESEARCH_SPEC.md before all Persona/fusion work. Do not assume the user's complete inventory or compendium. Keep general reference data separate from the user's personal roster and save.

## 17. Existing planner, save, and privacy behavior

- The strategist derives daily briefings and suggestions from the selected date, quest statuses, tracked stats, recorded roster skills, known milestones, and available reference data.
- Planner suggestions are non-destructive. They must not overwrite the user's completed tasks or imply that a suggested action was actually completed.
- Roster skill coverage must use only manually recorded skills. Never infer unrecorded Persona or party skills.
- The local journey journal and date-specific plan storage are part of the user's personal save.
- The existing local-storage key is `inaba-log-v01`. Preserve it unless an explicitly approved and tested migration is necessary.
- JSON backup/restore compatibility must remain intact. Import currently replaces local progress rather than merging; retain clear warnings.
- Saves are local to the browser/device. There is no cloud sync or automatic cross-device synchronization.
- Public repository defaults and test fixtures must not contain the user's private save or personal progress.
- Do not expose local backup contents or ask the user to commit their private save.

## 18. Current release baseline and last completed work

Verified published baseline on 2026-11-29:
- Default and production branch: main.
- Published app version: v0.7.9.
- Main commit: 3739880e9645c2cbcaec81e757d013f4bbcf3143.
- PR #28, Daily-life Quick Reference plus Persona 1–40 foundation, was squash-merged as c7ecb57c6ae07b2bb795a66068d30d25c6ada0ad.
- Published service-worker cache key: inaba-web-v079-persona-1-40-complete-1.
- Main smoke run 46297433734 passed 386/386. GitHub Pages deployment run 46297433487 completed successfully.
- GitHub Pages is the only production host. Do not use Netlify or Netlify previews.
- The live v0.7.9 has the older identity-name guard. The stricter screen-level spoiler filtering described above is part of the v0.8.0 candidate, not the live site.
- The user's latest explicitly confirmed in-game checkpoint is May 28, 2011.
- No real-browser visual inspection, independent desktop QA or offline visual QA is claimed. The smoke suite uses a mocked DOM.
- No save key, schema, stable ID, JSON backup format, personal roster, inventory or calendar progress was changed by PR #28.

## 19. Current research sources and source-document rules

- `SOURCES.md` is the authoritative source ledger. Read the relevant sections before changing factual data.
- The May calendar audit uses the P4G Golden calendar matrix, Zoel's GameFAQs Golden walkthrough, TenSquare3's Social Activities Breakdown, Samurai Gamers' May walkthrough, and PlayStationTrophies key-date list. Their caveats and disagreements are recorded in `SOURCES.md`.
- The Golden calendar matrix is guidebook-derived and explicitly warns of possible discrepancies. Job acceptance, rank, and dungeon completion can affect schedules.
- The Neoseeker day-by-day walkthrough supplies the June/July daytime and nighttime meeting candidate lists; treat these as route-based candidates, not guarantees.
- The GameFAQs daily guide is a secondary date-by-date cross-check. The community calendar matrix has an unresolved row/column alignment anomaly; see the v0.7.2 section in SOURCES.md.
- The Social Activities Breakdown reflects one guide author's possible route, not a universal guarantee.
- Keep source-supported, cross-checked, and in-game-checked statuses distinct.
- Never copy guide prose or artwork. Summarize facts independently and check licensing before importing third-party data.
- External sources may contain major spoilers or unconfirmed characters. Research privately and only surface safe, verified information.

## 20. Current priorities and known unfinished work (2026-11-29)

The authoritative next sequence is also recorded at the top of ROADMAP.md.

1. Finish the focused Persona acquisition/prerequisite audit and project-wide screen-level spoiler gates on the v0.8.0 candidate branch. Do not call it accepted or live until CI passes, the user authorizes the merge, and GitHub Pages deployment is verified.
2. After that work is accepted and merged, begin the fishing and bug-catching tracker.
3. Gardening and harvest planner.
4. Shopping and item guide.
5. Search improvements and connected trackers.
6. Remaining Persona levels toward the all-205 compendium.
7. Optional activities and collections.
8. December–January calendar expansion remains a separate authorization gate and is not the next project task.

Unfinished Persona work:
- 14 route-existence disagreements remain unresolved: 13 profiles have no candidate pool assigned and Phoenix has disputed candidate pools. Two additional location-only disagreements affect Legion and Shiisaa. Do not invent dungeon pools or flatten source claims.
- Nine Ailment eligible-category sets remain provisional; four Support category sets remain disputed.
- One skill-name terminology disagreement and one 241-versus-240 recipe-count disagreement remain documented.
- Skill-card locations and recipe-specific inherited-skill chains are not integrated.
- Triangle Spread and the remaining 115 full Persona profiles remain deferred.

Do not silently reorder this queue or use the live v0.7.9 site as evidence that the v0.8.0 screen-level spoiler fix is already deployed.

## 21. Documentation is part of every site update

This is mandatory, not optional.

For **every site update**, in the same feature branch and pull request:
1. Update this `AI_WORKING_README.md` so it accurately reflects the new repository state.
2. Update `ROADMAP.md` with the release/update entry, completed items, remaining work, test evidence, and limitations.
3. Update `SOURCES.md` whenever factual game data, research, source provenance, verification status, or source caveats change.
4. Update `PERSONA_RESEARCH_SPEC.md` whenever Persona research scope, schema, baseline, phases, or acceptance criteria change.
5. Update the service-worker cache key and asset list when app assets/data change and offline behavior requires it.
6. Keep release labels, cache keys, coverage counters, tests, and documentation consistent.

The AI working README must be updated **in the same PR as the feature**, not deferred to a later cleanup. It should record:
- Current app version and cache key.
- Latest merged PR and commit.
- Changed files and user-visible behavior.
- New or revised data coverage, including counts only when verified.
- Sources used and confidence/disagreement notes, without revealing unsafe story content.
- Exact tests run and results, distinguishing mocked tests from native/browser/device tests.
- Deployment workflow status and whether the live page was visually inspected.
- Remaining tasks, known limitations, and the next approved scope.

For a documentation-only update, update this README and describe why no app/version/cache changes were needed. Never rewrite the historical status of an earlier release; append a new dated entry or update the current snapshot while preserving history.

## 22. First response and session-start checklist

At the start of a new Inaba Log editing chat:
- Read this entire file first.
- Inspect the current `main` branch, recent commits, repository tree, and the files relevant to the task.
- Check whether this living snapshot is still current. If it is stale, reconcile it against code and project docs before editing.
- Read `ROADMAP.md`, `SOURCES.md`, and any relevant subject-specific specification.
- State the current verified status and the proposed scope in concise, spoiler-safe language.
- Do not dump detailed research or source notes that might reveal unconfirmed characters.
- Wait for approval when the requested work requires scope decisions or the user has asked to plan before editing.

Final pre-edit checklist:
- [ ] Working README read in full.
- [ ] Current branch/head and recent history checked.
- [ ] Relevant code, data, tests, and docs inspected.
- [ ] User's authorized date/content scope confirmed.
- [ ] Unconfirmed character/story information protected everywhere.
- [ ] Existing save key/schema, local data, and offline behavior understood.
- [ ] Planned files, tests, and documentation updates identified.
- [ ] README, roadmap, and source ledger updates included in the same PR where applicable.

## 23. Working README update history

- **2026-11-29:** Initial `AI_WORKING_README.md` created and merged in PR #19. Established mandatory reading, repository workflow, spoiler protections, save/offline compatibility, testing, and continuation handoffs.
- **2026-11-29:** Expanded the document into a living project handoff after auditing the current `main` branch, roadmap, source ledger, Persona research specification, app entry point, data modules, strategist, coverage audit, tests, and service worker. Added current architecture, data coverage, release baseline, source caveats, known documentation discrepancy, next priorities, and mandatory same-PR documentation updates.
- **2026-11-28:** User explicitly authorized the detailed day/night calendar expansion through July 31, 2011. Made the fresh continuation prompt mandatory after every GitHub update and clarified that the user merges PRs unless they explicitly ask otherwise.


- **2026-11-29:** Updated the July 11–17 study/invitation research, documented route-specific rank-condition disagreement and the July 16 matrix discrepancy, added the July 17 missable-book reminder, bumped app label/cache to v0.7.3, and added regression assertions.

## 24. Historical June–July daybook implementation snapshot (v0.6.8; superseded by v0.7.2)

- Authorized scope: June 1–30 and July 1–31, 2011, in addition to the existing May 23–31 slice.
- New data modules: data/june-calendar.js (30 records) and data/july-calendar.js (31 records).
- Calendar UI: monthly overviews and selected-date daybook cards, with daytime/nighttime candidate sections and the existing seven-day future-detail gate.
- Historical v0.6.8 candidate lists were dynamically derived from the existing Social Link directory and current date/slot conditions. This was superseded in v0.7.2 by separate date-specific daytime/nighttime Arcana lists from the Neoseeker daily walkthrough. The daily lists are route candidates, not guaranteed appearances; the weekly directory remains a separate estimate.
- June and July day/night slot restrictions are included in the shared scheduleDay / slotStatus path. July 29–31 evening restrictions remain conditional on the dungeon-clear date.
- Weather is stored at morning/afternoon/evening granularity. June 25 is reconciled: the detailed sources agree, and the legacy two-slot storm labels represent the afternoon/evening storm. July 12 retains one evening disagreement: the Golden calendar and TenSquare3's two-slot forecast support cloudy evening, while the July walkthrough lists rain.
- Fourteen fusion forecast entries are indexed for each month, with source-derived effects and generalized material requirements. Date-specific missable/deadline reminders are included where identified.
- Historical v0.6.8 invitation placement was superseded by v0.7.2: phone triggers are stored on June 11, July 2, and July 15, with the resulting activities on June 12, July 3, and July 17. The July 3 day-off event remains separate. The July 15 room-entry trigger, July 2 weekday/date discrepancy, and July 16 optional movie outing remain separately indexed.
- No save key, save schema, JSON backup format, or personal progress data changed.
- Historical state at the time of the original June/July handoff: PR #21 was then open on `feat/june-july-daybook`. It was subsequently squash-merged by the repository owner on 2026-11-29 as `49c92b13fd80a870c1b799816ec5ad5ff40e943a`. This historical snapshot is superseded by section 27 below. Always read the live branch and PR state before further edits.
- Test status: latest GitHub Actions workflow run 46223340030 completed successfully on PR head `327043bf9179f9694490c78b70078d0eca4896c7`. Job `141222741235` used Node v22.23.5 and ran `node tests/smoke.cjs`; 202/202 checks passed. This working-README-only refresh is after that code-equivalent test run. A separate mocked V8 harness also passed 202/202. The workflow includes a harmless deprecation warning from actions/checkout@v4 and actions/setup-node@v4; the smoke step itself passed.
- Real desktop, iPhone, offline, and visual Pages checks remain outstanding. The exact daily availability matrix is still only partially reconciled: Golden-calendar matrix entries, Zoel's day-by-day route and TenSquare3's optimized activity route do not always align. Keep candidate labels generic and do not claim a complete exact matrix.
- Hosting note: GitHub Pages is the only project hosting target. A pre-existing Netlify GitHub App is still installed on the repository and automatically posts preview/check statuses on pushes and PR updates. No Netlify preview was opened or used in this work. The repository owner must disconnect the Netlify GitHub App in GitHub settings to stop those automatic checks; do not configure or use Netlify.


## 25. Historical June–July optional activity and weather follow-up (v0.6.8; invitation dates reconciled in v0.7.2)

- Added 7 June and 8 July date-specific optional evening hangout entries from TenSquare3's Social Activities Breakdown. These are route examples, not guaranteed invitations or appearances.
- Original v0.6.8 data placed phone invitation markers on June 12 and July 3. v0.7.2 reconciles the trigger dates: June 11 → June 12 (Priestess Arcana), July 2 → July 3 (Sun Arcana), and July 15 → July 17 (Strength Arcana). Day-off interactions remain on their event dates. Display labels use Arcana categories only.
- June 25 weather was reconciled: Golden calendar and June walkthrough agree on morning rain and afternoon/evening rain-thunder; TenSquare3's two-slot storm forecast and the legacy two-slot Thunder/Thunder values correspond to the latter two periods. Remove the former unresolved discrepancy label.
- July 12 weather remains partially disputed: Golden calendar plus TenSquare3 support morning rain, afternoon storm and evening cloud; the July walkthrough gives evening rain. Keep the two-source match and mark evening for in-game verification.
- The full date-specific Social Link matrix is not yet complete. The Golden calendar says its matrix is guidebook-derived and may contain errors; Zoel's day-by-day availability and TenSquare3's route-specific activity dates do not always align. Do not flatten disagreements into a single guaranteed list.
- Daybook candidate labels, June/July daily summaries, and selected-date timeline previews use generic Arcana / event-category wording rather than legacy named-entity note strings. This protects the user's explicit no-unconfirmed-identities rule across the June/July Calendar view.
- Added a GitHub Actions Node 22 smoke workflow for PRs and feature-branch pushes. The latest native Node 22 app/test-code run 46223585785 passed 204/204 on PR head `7272639196df302b1efa92bc78228dde9527c8b5`, including full Calendar-screen identity regression assertions.


## 26. Native CI result and external hosting integration

- Native Node test: GitHub Actions run 46223585785, job 141223518534, tested PR head `7272639196df302b1efa92bc78228dde9527c8b5` with Node v22.23.5. The command `node tests/smoke.cjs` completed successfully with 204/204 checks passed, including full Calendar-screen identity checks.
- The run also emitted a deprecation warning because actions/checkout@v4 and actions/setup-node@v4 currently target the Node 20 action runtime; this did not affect the Node 22 test step.
- A pre-existing Netlify GitHub App integration is attached to the repository and auto-posts deploy-preview status checks. Do not open the preview or treat it as the app host. The only intended production host remains GitHub Pages. The repository owner needs to disconnect the external Netlify GitHub App if all automatic Netlify preview activity must stop; repository file changes cannot uninstall that GitHub App.

- Full-screen spoiler audit follow-up: the selected-date preview previously reused legacy June/July daily note strings from the general calendar. The Calendar timeline now uses the generic datebook event notes for June and July, and the smoke suite checks the entire rendered Calendar screen for directory identity leakage.


## 27. Current project-wide spoiler protection and date-specific availability state (v0.7.2)

### Completed sequence and merge policy

The user requested this work order on 2026-11-29:
1. Complete project-wide spoiler protection first, including Plan and Social Links.
2. Continue date-specific June/July availability research after the spoiler work is secure.
3. Complete documentation and automated verification.
4. PR #21 was merged by the repository owner on 2026-11-29.
5. Verify the GitHub Pages build/deployment workflow and prepare the next continuation prompt.

The merge was performed by the repository owner. It is not evidence of standing permission for the assistant to merge future PRs. Leave every future PR open unless the user explicitly asks the assistant to merge it.

### Implemented in PR #21

- Added a central identity catalogue and rendered-output mask in `index.html`.
- Unconfirmed identities are masked across rendered page text and accessible labels; identity-bearing external links are disabled until confirmation.
- Arcana categories remain visible. Social Link names are permitted when the player has recorded a rank above zero; Persona names are permitted when present in the local roster; encounter names are permitted when marked Seen; exact-name confirmations are stored in the existing `reveal` object.
- Added the My save confirmation UI. The new optional `reveal.confirmedIdentities` property is nested under the pre-existing `reveal` object. No new top-level save field, local-storage key, or backup format was introduced.
- Added explicit reached-area gates for later-area data and reached-encounter gates for boss tactics using the existing `done` object.
- Combat hides enemy names, weakness and notes until the corresponding encounter is marked Seen. Later-area access requires both the earliest date gate and a manually checked reached-area flag.
- The Bathhouse floor reference uses the dedicated optional `state.done.bathhouseFloorReached` progress value. Older saves default to 0 (not reached), so no floor details appear until the user explicitly sets a reached floor. The general `state.floor` tracker is not used. Within reached floors, enemy names remain hidden until the matching existing `state.seen['Bathhouse '+name]` flag is set.
- The seven-day future-detail boundary remains separate from all identity confirmations.
- Updated service-worker cache key to `inaba-web-v072-bathhouse-encounter-mask-1`; app release label is v0.7.2.
- Added date-specific daytime and nighttime Arcana candidate arrays for all 30 June and 31 July dates from the Neoseeker daily walkthrough. The Plan, Calendar, and Social Links views distinguish these from weekly schedule estimates.
- Added separate July 12–17 study opportunities. Reconciled phone invitation triggers to June 11, July 2, and July 15, with accepted activities on June 12, July 3, and July 17.
- Updated `SOURCES.md` with Neoseeker and GameFAQs provenance and documented the unresolved daily-matrix alignment anomaly. July 12 evening weather disagreement remains documented.
- Updated coverage counters, README, ROADMAP, AI working handoff, tests, and offline cache.

### Important technical limitation

This project is a public static GitHub Pages site. The guard protects normal rendered UI paths; it does not encrypt or remove raw reference data from public JavaScript modules or the public Git repository. Do not describe it as source-level secrecy. A visitor deliberately inspecting repository/client files can still find source data. The tests target visible text, accessibility labels, and active links, not internal lookup attributes required to preserve existing Seen state.

### Merge and verification state

- PR #21: https://github.com/smudge3000/p0gger0n1/pull/21; **merged and closed** by squash on 2026-11-29.
- PR base SHA: `7bec8880fca70a447195f2aa2768f580b4f25c13`; PR head before merge: `d80a7e92c4b85f289e2bee25bf17f1fba3b6fdd6`.
- Merge commit on `main`: `49c92b13fd80a870c1b799816ec5ad5ff40e943a`.
- Latest native main-branch smoke run: **46228486602**, job **141238756106**, Node **v22.23.5**, `node tests/smoke.cjs` **268/268 passed**.
- GitHub Pages build/deployment run: **46228486132**; build job **141238757445** and deploy job **141238795986** succeeded. Production URL: https://smudge3000.github.io/p0gger0n1/. The deployment workflow was verified, but the live site was not visually inspected in a browser/device during this session.
- No Netlify preview was opened or used. Ignore automated Netlify statuses; GitHub Pages is the only production host.

### Remaining work after merge

- Finish the June/July date-by-date rank, matching-Persona, job, weather, fixed-event, invitation, unlock, and dungeon-clear prerequisite review. Daily lists remain conditional walkthrough candidates, not guaranteed appearances.
- The community calendar matrix's July 3 Phone1 alignment anomaly remains documented and unresolved; preserve the Sun-Arcana phone trigger on July 2 and event on July 3 unless stronger evidence changes it.
- The seven June and eight July optional evening-hangout route examples match TenSquare3's dated list but remain non-exhaustive. July 12 evening weather disagreement remains unresolved.
- Source review is not in-game confirmation. Do not label June/July fully confirmed until remaining checks are completed where possible and the user accepts the pair.
- Real iPhone, desktop browser, offline, and live visual checks remain outstanding until actually performed.
- The next calendar pair is August + September, blocked until June/July are accepted as accurate. Later pairs are October + November, December + January, and February + March; each pair must be verified before moving to the next.
- Continue the Persona research plan in PERSONA_RESEARCH_SPEC.md; do not begin Triangle Spread without explicit approval.
- For future work, start from the latest main on a focused feature branch. The user does not need to approve routine technical merge/deployment steps; merge after review and passing checks, then verify the Pages workflow. Ask before scope changes or save-data/schema operations.

## 28. June/July QA follow-up and paired calendar expansion gate (2026-11-29)

### PR #22 merged state

- PR #22: https://github.com/smudge3000/p0gger0n1/pull/22
- Title: Complete June/July source QA and activity reconciliation.
- Branch: `docs/june-july-qa-paired-calendar-plan`, now merged.
- Base SHA: `132ec4f7e1938ace0262219608d62efc87a31850`.
- PR head SHA: `b32c69e287ecb7c38d4a0f86f48dde3d811e2431`.
- Squash merge commit on main: `de8f753408c65ac8b6adc24f382502c2e658c5ae`.
- 24 commits, 8 changed files, +229 / -54.
- Changed files: README.md, AI_WORKING_README.md, ROADMAP.md, SOURCES.md, tests/smoke.cjs, data/july-calendar.js, index.html, and sw.js.
- Four original QA assertions cover all 61 daily candidate arrays, Arcana-only labels, Neoseeker provenance, duplicate candidates, and the seven June / eight July optional evening-hangout date sets. Four July-specific assertions cover the July 11 fixed group study, July 15 route-specific rank uncertainty, July 17 event identity/book reminder, and rendered July 11 study section.
- App version remains v0.7.3; cache key is `inaba-web-v073-july-study-invitation-qa-1`. No app logic, local-storage key, save schema, JSON backup format, or user progress changed.
- PR #22 native smoke: run 46231138497, job 141246968283, Node v22.23.5, 276/276 passed.
- Post-merge main smoke: run 46231518468, job 141248159896, Node v22.23.5, 276/276 passed.
- GitHub Pages deployment run 46231518478 for merge commit `de8f753408c65ac8b6adc24f382502c2e658c5ae` completed successfully: build job 141248162948, report-build-status job 141248196673, and deploy job 141248196798 all succeeded.
- No real-browser visual inspection has been performed. Real iPhone, desktop browser, and offline checks remain outstanding.

### Research review status

- Re-read all 30 June and 31 July daytime/nighttime candidate arrays against the corresponding Neoseeker daily walkthrough lists. No Arcana-label transcription correction was identified.
- The seven June and eight July optional evening-hangout dates match TenSquare3's dated route index. They remain route examples, not a complete or guaranteed list.
- The June 11 → June 12, July 2 → July 3, and July 15 → July 17 invitation sequences were cross-checked against Zoel's day-by-day guide. Trigger dates and event dates remain separate records.
- The Golden calendar availability matrix has a different scope from the Neoseeker Daytime/Night Meetings lists. Its Day, Night, Varies, Study, Phone1/Phone2, Junes and Ride entries are not a one-to-one candidate roster. The matrix is guidebook-derived, explicitly marked as needing research, and has apparent early-July alignment issues. Keep those discrepancies visible.
- June 25 weather remains reconciled. July 12 evening weather remains disputed between the Golden calendar / TenSquare3 and the July monthly walkthrough.
- July 11's fixed group study and July 12–17 study events were checked against the Neoseeker daily guide. The July 17 study and day-off invitation are the same conditional event, with a missable book opportunity. The July 15 phone trigger has route-specific rank conditions that conflict across guides; no universal threshold is coded. The July 16 matrix-only Study marker is not added to the four walkthrough-supported candidates.
- Source review is not in-game confirmation. July 12 evening weather, July 15 invitation eligibility, remaining save-dependent rank/job/weather/dungeon conditions, and real-device checks remain outstanding.

### Next calendar expansion sequence

- Next pair: August + September. The user accepted June/July on 2026-11-29 and explicitly authorized August/September research.
- Later pairs: October + November, December + January, then February + March.
- Research, implement, test, and accept each pair before beginning the next. Do not start August/September early, and do not infer authorization to expand from this plan alone.



## 29. July study and invitation source reconciliation (2026-11-29)

### Changes in PR #22

- Added a July 11 fixed group-study event while keeping the daytime free-time slot story-occupied.
- Rechecked the July 12–17 study opportunities against the Neoseeker day-by-day guide and supporting GameFAQs sources.
- Clarified that the July 17 group-study and day-off invitation records describe one conditional event, not two separate time slots. The event carries a missable book opportunity.
- Kept the July 15 room-entry phone trigger conditional. The rank threshold differs across guides and Strength club routes, so do not encode a single universal threshold.
- Documented the extra July 16 Study marker in the guidebook-derived matrix that is not corroborated by the date-specific walkthrough's four-option study list. Do not add it as a guaranteed candidate.
- Preserved the July 12 evening-weather conflict and the July 2 weekday discrepancy.
- Updated `index.html` to v0.7.3 and `sw.js` to cache key `inaba-web-v073-july-study-invitation-qa-1`.
- Added four July-specific smoke assertions. PR #22 head passed **276/276** in run `46231138497`; the merged main commit independently passed **276/276** in run `46231518468`.

### Verification and remaining limits

- PR #22 was squash-merged into main as `de8f753408c65ac8b6adc24f382502c2e658c5ae`. GitHub Pages deployment run `46231518478` was still running at the time of this documentation sync; verify its final result.
- No application logic, local-storage key, save schema, JSON backup format, or user progress changed.
- GitHub Pages remains the only production host. Ignore automated Netlify statuses and do not open Netlify previews.
- Source review is substantially reconciled for the June/July candidate lists, optional hangouts, key invitations, fixed study events, and known source conflicts. It is not in-game confirmation.
- July 12 evening weather and July 15 invitation rank eligibility remain unresolved; exact date-specific appearances and save-dependent prerequisites still need in-game checking where possible.
- Real iPhone, desktop browser, offline, and live visual checks remain outstanding.
- Do not begin August + September until the user reviews and accepts June/July as accurate.


## 30. PR #22 publication and post-merge handoff (2026-11-29)

- The user explicitly asked to update the live site. PR #22 was therefore squash-merged into `main` as `de8f753408c65ac8b6adc24f382502c2e658c5ae`. This is permission for this specific PR only, not standing permission to merge future PRs.
- The merged app is v0.7.3 with service-worker cache key `inaba-web-v073-july-study-invitation-qa-1`.
- Native main-branch Node v22.23.5 smoke run `46231518468`, job `141248159896`: **276/276 passed**.
- GitHub Pages run `46231518478` completed successfully: build job `141248162948`, report-build-status job `141248196673`, and deploy job `141248196798` all succeeded.
- No real browser/device visual inspection or offline test has been performed. Do not claim that the page was visually inspected.
- June/July source reconciliation is complete to the documented source-review level, but in-game verification is still outstanding. Keep July 12 weather and July 15 invitation eligibility unresolved.
- The next pair is August + September, blocked until the user accepts June/July as accurate.



## 31. Historical PR #23 merge snapshot (2026-11-29; superseded by section 34)

- PR #23, **Record May 23 playthrough checkpoint and accuracy-first workflow**, was explicitly authorized by the user and squash-merged into `main`.
- PR: https://github.com/smudge3000/p0gger0n1/pull/23
- Branch: `docs/playthrough-context-may-23`.
- PR head: `30cebecff8417d540a3e9d0323f35a3592e69582`.
- Merge commit on `main`: `6b7aa9d69434ca977772c51722186cea9237d71f`.
- Changed files: `AI_WORKING_README.md`, `README.md`, and `ROADMAP.md` (+32 / -0 across the PR).
- PR-head native GitHub Actions smoke suite: Node v22.23.5, run `46232808507`, job `141252164101`, **276/276 passed**.
- This was documentation-only. No application code, calendar data, save schema, local-storage key, app version, or service-worker cache changed. The app remains v0.7.3 with cache key `inaba-web-v073-july-study-invitation-qa-1` from the earlier June/July release.
- No new Pages deployment or real-browser visual inspection is claimed for this documentation-only merge. The user reports the live site works and has tested it on mobile; desktop and offline checks remain unreported and are not user-assigned blockers.
- Latest confirmed in-game checkpoint remains **May 23, 2011**. Do not infer any encounter, rank, unlock, dungeon progress, or event completion from the date.
- June/July source review remains complete to the documented scope but is not in-game confirmation. The July 12 evening-weather disagreement, July 15 route-specific invitation eligibility, and other save-dependent prerequisites remain unresolved where documented. Do not begin August/September until the user explicitly accepts June/July accuracy.
- This merge authorizes PR #23 only. Continue to leave future PRs unmerged unless the user explicitly authorizes the specific merge.



## 32. Historical June/July prerequisite and route-condition research follow-up (2026-11-29)

### New source findings

- July 15 trigger: entering the bedroom on July 15 can produce the phone invitation for the conditional July 17 event. The accepted July 17 activity and its study/day-off records are one event, not two separate slots; the book opportunity remains attached.
- July 15 eligibility is still disputed. Zoel's older route walkthrough reports a narrow rank 3–4 condition. TenSquare3's newer optional-events tables give two different conditions for the two Strength club variants (one below rank 10; the other below rank 4 or above rank 7). KADFC and PlayStationTrophies independently report a rank 5–6 exclusion for one variant. These sources do not support one universal threshold. Do not add a hard rank gate or expose character identities.
- Matching-Arcana Personas increase relationship points; they do not by themselves unlock an appearance or guarantee a rank-up. KADFC says the Persona needs to be in inventory, not equipped, for its expected bonus. Treat matching Persona as a point modifier, separate from date/slot eligibility.
- The Golden calendar legend defines Varies as dependent on clearing the current dungeon, Ride as a dungeon-clear-dependent scooter activity rather than a normal Social Link meeting, and Phone 1 as a call whose refusal blocks that day's link activity. It also warns that jobs and dungeon-clear state alter availability. Rain restricts most outdoor links, with Hermit and Sun listed as exceptions.
- Neoseeker's daily Daytime Meetings / Night Meetings arrays, Zoel's general day-by-day available-link lists, and the Golden calendar matrix have different scopes. Keep them separate. The matrix's Day/Night/Varies/Study/Phone1/Phone2/Junes/Ride/Special markers are not a direct exhaustive roster; do not force ambiguous cells into the walkthrough arrays.
- July 12 weather remains two-source cloudy evening versus one-source rain evening. Current data follows the two-source match provisionally; in-game verification remains outstanding.
- June 25 weather remains reconciled. The July 2 weekday discrepancy and July 16 matrix-only Study marker remain documented.

### Remaining work and limits

- Continue the date-by-date prerequisite audit for all 61 June/July records: exact rank windows, unlock prerequisites, accepted jobs, weather/location restrictions, prior relationship points, matching-Persona point bonus, phone/invitation state, fixed story events, and current-dungeon completion. Only encode a condition when the source establishes it for that date and route.
- Keep daily candidate lists labelled as source-supported opportunities, not guaranteed appearances or rank-ups. Do not automatically union Neoseeker, Zoel, and matrix entries.
- July 12 evening weather and July 15 route-specific eligibility still require in-game confirmation if/when the playthrough reaches those dates. Current confirmed checkpoint is May 23, 2011; do not ask the user to verify future dates now.
- June/July user acceptance is still required before August + September. No calendar expansion is authorized yet.
- This follow-up is source/documentation research only. No app code, calendar data, save schema, local-storage key, JSON backup format, app version, or service-worker cache changed. Keep v0.7.3 and inaba-web-v073-july-study-invitation-qa-1 unchanged.

### Source references added

- Zoel — [Persona 4 Golden Guide and Walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387)
- TenSquare3 — [Social Links: Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses)
- KADFC — [Persona 4 Golden Walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65282)
- [PlayStationTrophies — Persona 4 Golden Trophy Guide](https://www.playstationtrophies.org/game/persona-4-golden-v0/guide/)
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden)
- [GameFAQs — Social Links guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links)
- TenSquare3 — [Daily Weather Forecast](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-weather-forecast)
- SAMURAI GAMERS — [July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/)


### Additional unlock and implementation findings (2026-11-29)

- Emperor's activation begins June 9 and requires a two-step school interaction. Zoel lists it on June 9; Neoseeker's June 9 daily candidate array omits it. This confirms that the Neoseeker daybook is a source-specific candidate set, not a complete availability roster.
- Hanged Man is a multi-contact introduction. Sources differ on the first contact date (early June 7/8/9/10 references); one route walkthrough reaches Rank 1 on June 29 after earlier flags. Do not treat the linkDirectory June 10 start as the first encounter or flatten all flag dates into one date.
- Death requires Devil Rank 4 and is normally available Sundays/holidays except rain. Its June 5 candidate is save-dependent.
- Job-based links have distinct prerequisites: Temperance requires two daycare shifts; Devil requires two hospital shifts and Diligence 3; Tower requires the tutor job and Understanding 5. Their weekdays and rain rules differ. A job day is not automatically a free Social Link meeting if the job has not been accepted/completed.
- Moon requires Strength Rank 4, Courage 3, and accepting the invitation. Star begins automatically on June 24; Lovers begins automatically on July 23. These automatic story links are not ordinary free-time candidates.
- Strength weekly schedule sources conflict: some give Tuesday/Thursday/Saturday, some add holiday Monday/Sunday and occasional Wednesday, and some publish broader or route-specific patterns. The current directory estimate is conservative and not a complete universal schedule. The user's selected route remains unknown.
- The current Social Links directory stores static unlock requirements and weekly estimates. Its status helper checks some rank/stat gates, weekday patterns, rain, and fixed dates, but does not track completed job shifts, selected club route, multi-contact unlock flags, or all dungeon-clear prerequisites. The current save has no structured job/club progress fields. Do not label a weekly estimate as guaranteed availability.
- Do not add job/route state or new save fields as part of this source-only follow-up. If later approved, use optional nested progress and preserve legacy saves, JSON backup/restore, offline behavior, and project-wide spoiler gating.

## 33. Historical June/July source-reconciliation closure and v0.7.4 availability correction (2026-11-29)

### Source review completed to the limits of available evidence

- Reconfirmed the 61 June/July daytime/nighttime candidate arrays against their Neoseeker source sections. These arrays remain source-specific walkthrough candidates, not exhaustive or guaranteed NPC schedules. Zoel's day-by-day route lists, TenSquare3's optimized social-activity dates, and the Golden calendar matrix have different scopes and must remain separate.
- The guidebook-derived matrix itself warns that its dates may contain errors and that availability depends on jobs and current-dungeon state. It contains a June 20 Hanged Man unlock marker and an earlier June 1 marker that conflict with the walkthrough descriptions. The walkthroughs describe a multi-contact introduction beginning in early June, requiring three contacts and Understanding Rank 3; a route-specific first-rank event occurs later. Keep first introduction, later contacts, activation, and first rank-up distinct. Do not encode one universal activation date.
- The July 26 school-break note suspends Strength, Sun, Moon, and Hanged Man progression until school reopens. Because the July 26 daily route list still includes a Sun daytime opportunity, the weekly helper applies the school-break status from July 26 through August 31 for Strength, Moon, and Hanged Man, and from July 27 through August 31 for Sun; the July 26 Sun opportunity remains separately available.
- July 18 is Ocean Day. The source walkthrough lists a Death-Arcana daytime opportunity that day, so the Sunday/holiday-only schedule must include the public-holiday exception.
- July 12 evening weather remains two-source cloudy versus one-source rain. Keep the current two-source value provisional.
- July 15 invitation rank thresholds remain route-specific and contradictory. Do not add a universal rank gate.
- Job/shift requirements, club route, current dungeon, prior relationship points, and some invitation flags are not tracked in the user's save. The directory cannot guarantee exact appearances or rank-ups. Matching Persona is a point bonus, not an appearance unlock.
- The user's latest confirmed date remains May 23. No future in-game checks can be claimed.

### v0.7.4 implementation

- Updated linkStatus() in data/expansion.js:
  - School-break restriction for Strength, Moon, and Hanged Man from July 26 through August 31, and Sun from July 27 through August 31.
  - July 18 public-holiday exception for Death.
  - Conditional dungeon-clear slots display Conditional: dungeon-clear state instead of a plain possible-today status. The Jester fixed-date path uses the same conditional label.
- Added regression tests for all four school-break links, August 31 / September 1 boundary, July 26 exception, July 18 holiday availability, and a conditional July slot.
- Updated index.html app label to v0.7.4.
- Updated service-worker cache key to inaba-web-v074-june-july-availability-gates-1.
- No date-specific June/July candidate arrays were changed. No August/September datebook records were added.
- No save schema, local-storage key, JSON backup/restore, or personal progress changed.

### Acceptance gate

June/July source reconciliation is complete to the extent possible from public sources. It is not in-game confirmed. Outstanding and intentionally retained:
1. July 12 evening-weather disagreement.
2. July 15 route-specific invitation rank threshold.
3. Early-June multi-contact activation timing conflict.
4. Save-dependent date-specific rank/job/route/dungeon prerequisites.
5. In-game confirmation, unavailable until the user reaches those dates.

The user accepted June/July with these documented limitations on 2026-11-29 and authorized August/September.

### Current PR state

- PR #25 remains open: https://github.com/smudge3000/p0gger0n1/pull/25
- Branch: research/june-july-prerequisite-audit
- Base remains main at 53a1a9ff499107d4a8f2fcb2c6b453632756689b.
- New v0.7.4 code, tests, and documentation changes are being added to this PR; check the live head SHA and CI before reporting final status.
- No merge or GitHub Pages deployment is authorized or claimed.

## 2026-11-29 — Lightweight two-guide calendar research policy

For date-specific day/night availability, use two primary walkthrough references and keep their evidence distinct:

1. Neoseeker Persona 4 Golden day-by-day walkthrough: default route-oriented guide.
2. Zoel / GameFAQs Persona 4 Golden walkthrough: second opinion for chronological details and alternate availability.

Neither is universally authoritative. Never silently union their candidate lists or describe a source-listed NPC as guaranteed to appear. Use neutral status labels where supported: Both guides list it; Neoseeker only; Zoel only; Conditional; Guide disagreement; Check in-game. Keep all user-facing research in generic Arcana labels and neutral descriptions unless the user has explicitly confirmed the identity. Preserve the seven-day future-detail boundary independently of identity confirmation.

The Megami Tensei Wiki Golden calendar is supporting evidence for weather, fixed events and its separate availability matrix. It is guidebook-derived and explicitly warns that dates and availability may be discrepant. SAMURAI GAMERS is a compact supplementary cross-check, not another mandatory reconciliation project. Investigate a discrepancy further only if it affects a deadline, missable, unlock, prerequisite or major planning decision. Otherwise document the difference and let the user decide/check in-game. In-game observation takes precedence over guide predictions.

### May 23–31 source-review status

- The May datebook's existing activity records and candidate lists are preserved.
- Date-specific comparison notes are stored in mayCalendarVerification.dateNotes and rendered in the selected-date card.
- May 24 retains the Golden-calendar-only nighttime Sun-Arcana candidate as an alternate-source possibility.
- May 25–26 distinguish job posting/application from accepted jobs, completed shifts and evening access.
- May 27–31 retain source differences and rank/route conditions without creating an exhaustive schedule.
- May 29's invitation remains conditional on the prior call and route/rank state; follow the in-game dialogue prompt where guides differ.
- May 30's Jester-Arcana timing remains rank-dependent.
- No May schedule item is in-game-confirmed by this review.

The Sources screen links directly to the two preferred walkthroughs. App version is v0.7.5 and the service-worker cache is inaba-web-v075-may-guide-source-labels-1. The current feature branch remains research/june-july-prerequisite-audit; PR #25 must remain open. Do not merge or deploy without explicit user authorization. June/July acceptance was provided on 2026-11-29. August/September work was authorized; see the latest handoff section for its completion and remaining acceptance gate.


## 2026-11-29 — August/September research, implementation and publication authorization

The user explicitly accepted June/July with their documented source-review limitations and authorized the August/September pair. Both months have now been source-reviewed and added to the datebook.

### August/September data and UI

- New file: `data/august-september-calendar.js`.
- August: 31 date records. September: 30 date records.
- Each record includes three-period weather, day/night Neoseeker candidate lists using generic Arcana labels, free-time slot status from the existing calendar matrix, fixed-event summaries, conditional notes, source labels and verification notes.
- Neoseeker is the default route-oriented candidate source. Zoel is a separate chronological second opinion, not a parallel exhaustive roster. The Golden calendar is supporting evidence for weather, fixed events and its distinct guidebook-derived availability matrix.
- Preserve the August 15–19 summer-school/work branch; August 23–29 homework branch and conflicting evening availability; August 21 festival-book route disagreement; August 25 scooter appearance caveat; September 8–10 school trip; September 14–15 investigation restrictions; September 17+ conditional dungeon-clear slots; September 25 route-dependent invitation; September 26 before/after-clear fridge/cooking conditions; and September weather differences.
- No candidate is guaranteed to appear or rank up. In-game observation takes precedence. No future encounter or identity is presumed.
- Calendar overview, selected-date daybook, source links, coverage audit and service-worker cache now include August/September.
- App version is v0.7.6; service-worker cache is `inaba-web-v076-august-september-daybooks-1`.
- The new records use generic Arcana labels and neutral descriptions. Preserve the seven-day future-detail boundary independently of identity confirmation.

### User's current authorization

The user has now requested a full double-check of May–September and a live-site update so they can inspect it. This is explicit authorization to finish the project-wide audit, merge the current calendar PR, and verify the GitHub Pages deployment once the full test suite and spoiler review pass. It is not standing authorization for future PRs or future calendar pairs.

### Remaining requirements

1. Run the complete smoke suite and inspect failures; do not claim success until CI passes on the final PR head.
2. Audit all May–September date records, source labels, fixed events, candidate duplication, weather, homework/job/dungeon conditions, identity masking and seven-day future gating.
3. Check that the May–September datebook UI does not leak identities or future details in overview, selected-date, Plan, search, or tooltips.
4. Update README.md, ROADMAP.md, SOURCES.md and this file with final validation and publication state.
5. Update PR #25's title and description for the expanded scope. Do not create a new deployment preview.
6. After the user-authorized merge, verify the main merge commit, main-branch smoke suite, and successful GitHub Pages deploy workflow before claiming the live site is updated.
7. Do not claim real-device visual inspection unless it is actually performed.
8. After every GitHub update, provide a fresh complete continuation prompt automatically.
9. Next pair is October + November, but only after the user accepts August/September and explicitly authorizes moving on.

Latest confirmed in-game date remains May 23, 2011. Source review of later months does not confirm any future in-game encounter, rank, event or story progress.

## 2026-11-29 — Current handoff: spoiler-safe cumulative calendar accuracy audits

This section supersedes older calendar-expansion gates and handoff statements above wherever they conflict. Historical entries remain as a record of what was true at the time.

### User review and spoiler boundary

- The user has explicitly said they **cannot inspect the datebooks/calendars to check accuracy**, because reading them may expose story or character spoilers. Never ask the user to review, browse, screenshot, compare, or approve calendar details as a condition of accuracy work.
- The assistant is responsible for research, source comparison, internal consistency checks, data audits, implementation QA, and regression testing. The user should not be made responsible for catching transcription errors or checking calendar completeness.
- Ask the user only for genuine playthrough observations or choices that cannot be established from safe external evidence. Only ask when the user has naturally reached the relevant point, and phrase the question without naming or hinting at unconfirmed people, events, or outcomes.
- A source-review status is not the same as in-game confirmation. Do not pretend that an unobserved in-game condition has been verified. Preserve a clearly labelled unresolved check when necessary; it must not become a user-facing spoiler or a blocker that forces the user to inspect future content.

### Mandatory cumulative audit after every two-month pair

Whenever a new pair of calendar months is researched and implemented, audit **the entire indexed datebook from May 23, 2011 through the end of the newly completed pair**, not only the two new months. For example, after October + November, recheck May through November; after December + January, recheck May through January.

The cumulative audit must check, where applicable:
1. Every date exists exactly once and month boundaries, weekday/date alignment, and playable-day restrictions are correct.
2. Daytime and nighttime candidate lists, source attribution, Arcana-only labels, duplicate/missing/transcribed candidates, and the distinction between source-specific candidate sets.
3. Weather at the stored time granularity, fixed events, school/exam/holiday restrictions, and conflicting forecasts.
4. Unlocks, prerequisites, rank/route/job/club conditions, prior calls and invitations, dungeon-clear gates, and before/after-clear branches.
5. Quests, deadlines, one-time books/rewards, missables, optional interactions, and trigger-date versus event-date placement.
6. Conditional time-slot occupation, story-fixed blocks, homework/work/summer branches, and any effect on normal day/night availability.
7. Identity masking, neutral wording, seven-day future-detail gating, search/filter/preview/accessibility/link surfaces, and accidental spoilers.
8. Cross-month rules and transitions, including schedule exceptions that begin or end at month boundaries.
9. Existing implementation and documentation consistency, including the general calendar, Social Links status helper, coverage counts, app version/cache if code/data changes, and offline asset list where applicable.

When a real error is established, correct the original month rather than merely adding a note to the newest pair. Add or update regression tests so the correction cannot silently regress. Record the source and confidence. If guides disagree and the difference is not material to a deadline, missable, unlock, prerequisite, or major planning decision, document the disagreement without spending disproportionate time trying to force certainty. Never union distinct source lists into an invented exhaustive schedule.

### Evidence and acceptance

- Use the established two-guide policy: Neoseeker as the default route-oriented daily candidate source; Zoel as a separate chronological second opinion. Keep the Golden calendar matrix and other supplementary sources distinct by scope.
- Distinguish source-listed candidates, independently cross-checked facts, in-game-confirmed observations, and unresolved/conditional information.
- The user is not required to inspect or accept calendar pages visually. The user's approval is needed for moving to the next pair, not for personally validating every factual entry.
- Current coverage is May 23–September 30, 2011. June/July acceptance was provided. August/September source review and implementation are complete. The next pair is October + November, but it must not begin until the user explicitly authorizes it.
- The latest confirmed playthrough checkpoint remains May 23, 2011 unless the user explicitly updates it. Never infer later progress.

### Current repository baseline at this handoff

- Main merge commit: cfd4d727c781178560709153829c95b07f282eac.
- PR #25, “Complete May–September calendar research and availability reconciliation,” is merged.
- App version: v0.7.6.
- Service-worker cache: inaba-web-v076-august-september-daybooks-1.
- Latest recorded PR-head native smoke suite: 321/321 passed, run 46285616951, job 141417447868.
- Main contains the May–September daybooks and documentation. GitHub Pages deployment success and live visual inspection were not independently verified in the preceding session; do not claim publication until verified.
- GitHub Pages is the only intended production host. Do not invoke, open, configure, or rely on Netlify. The pre-existing Netlify GitHub App may post automated PR notifications; that is not use of Netlify by the assistant.
- This documentation-only workflow update does not change application code, data, save schema, app version, or service-worker cache.


## 2026-11-29 — Current handoff: October/November and cumulative May–November audit

This section supersedes earlier handoff statements and pair gates wherever they conflict.

### User instructions that apply to all future updates

- The user explicitly authorized October + November on 2026-11-29.
- The user cannot inspect calendar pages for accuracy because doing so may expose spoilers. **Never ask the user to review, browse, screenshot, compare or approve calendar details.** The assistant owns source research, cumulative accuracy audits, implementation QA and regression testing.
- After every two-month pair, audit the complete indexed datebook from May 23 through the end of the new pair. Correct demonstrable errors in the original month, add regression tests, and update source documentation.
- Keep Neoseeker, Zoel, Golden calendar and quest-specific evidence distinct. Never merge source-specific candidate lists into a fictional exhaustive schedule.
- Preserve the seven-day future-detail gate and identity masking across every UI surface. The new October/November daybook candidate labels are Arcana-only and conditional; no unconfirmed identities or plot outcomes are included.
- The latest explicitly confirmed playthrough checkpoint remains May 23, 2011. Do not infer later playthrough progress.
- For every repository update, give the user a **plain-language changelog**. Explain (1) what changed, (2) why it matters, (3) what they will notice in the site, (4) what remains uncertain, and (5) whether the update is merged/live. Avoid unexplained technical jargon. Include a fresh continuation prompt after every GitHub update.

### Current coverage and research status

- Detailed datebook: May 23–November 30, 2011, **192 date records**.
- May–September: prior source review and implementation retained; the current cumulative audit rechecked structural date/weekday alignment, candidate duplication, weather shape, source labels and spoiler-safe rendering.
- October: 31 records.
- November: 30 records.
- October/November are source-reviewed, not in-game-confirmed. Do not claim otherwise.
- Next pair: December + January, pending explicit user authorization.

### October/November data and important corrections

New file: `data/october-november-calendar.js`.

The new month records include three-period Golden calendar weather, separate Neoseeker daytime/nighttime Arcana candidate lists, existing late-calendar time-slot status, fixed event summaries, conditional invitations, prerequisites, deadlines, quest notes and per-date source comparisons.

The cumulative audit corrected these quest records in `data/daily-life.js`:
- Quest 46 remains September 28; do not duplicate it on October 12.
- Quests 48–50 are dated October 8 by RPG Site and GameFAQs Activities; the Golden matrix groups them with October 12.
- Quests 51–52 are dated October 9 by RPG Site and GameFAQs Activities; Neoseeker/Golden calendar list related updates October 13.
- Quest 53 is dated October 31 by RPG Site, GameFAQs Activities and the Golden calendar; Neoseeker lists November 7. Quest 52 is its prerequisite. Removed an unsupported extra Quest 43 gate and an unsupported hard November 16 expiry. Note that one missables guide speculates it may be affected; complete Quest 52 by November 16.
- Quest 54 tracker date corrected from November 7 to November 1. Neoseeker lists November 3 and GameFAQs Activities has an uncertain November 6? entry.
- Quest 55 uses Quest 47 as the stronger prerequisite cross-check (RPG Site, GameFAQs Activities and GameRiv); Zoel and an older quest guide list Quest 42.
- Quest 56 uses Quest 2 (Zoel, GameFAQs Activities, GameRiv and Golden quest reference); RPG Site lists Quest 1.
- Quest 57 reward is Assault Signal x3 based on item reference, GameFAQs Activities and multiple quest references; RPG Site/GameRiv list Fire Signal.
- Quest 58 uses Quest 33 (RPG Site, GameFAQs Activities, GameRiv and Golden quest reference); Zoel lists Quest 19.
- Quest details now display the source note where a disputed prerequisite or reward exists. Do not hide these differences.

### App and repository status

- App version: v0.7.7.
- Service-worker cache: `inaba-web-v077-october-november-daybooks-1`.
- The October/November module is loaded in the Calendar and included in the identity-masking catalog and offline asset list.
- Coverage dashboard now includes October and November.
- Deadline reminders include the October 31 Justice checkpoint and November 16 cutoff for Quests 30, 35, 36, 43 and 52.
- October/November classroom and exam answer records were already present; do not duplicate them.
- Documentation updated: README, SOURCES, ROADMAP and this AI working README.
- PR #26 is the active branch/PR for the documentation workflow and October/November work. Branch: `docs/cumulative-calendar-audit-workflow`. It must remain unmerged unless the user explicitly authorizes merging.
- Main baseline before this PR: `cfd4d727c781178560709153829c95b07f282eac`.
- A release is considered deployed only after its PR merge and successful GitHub Pages deployment are verified. Do not claim a live update without evidence. Real-browser visual QA is a separate check.
- GitHub Pages only. Never invoke, open, configure or rely on Netlify. On PR #26 the repository's pre-existing Netlify GitHub App automatically posted a Deploy Preview notification. The assistant did not open, use or rely on that preview; treat it as an automatic repository integration, not the production site.

### Completed handoff actions

1. New module and edited JavaScript syntax checks passed.
2. Cumulative structural checks passed for 192 unique dates and all new month records.
3. Full PR diff was reviewed; it contains the 10 intended files.
4. PR #26 title/body describe October/November and the cumulative audit.
5. Final smoke run 46288477317 passed 350/350. PR remains open and unmerged.
6. User-facing result must be in plain language and include a fresh continuation prompt.
7. Do not start December + January until the user explicitly authorizes that pair.


### Final validation and exact handoff (2026-11-29)

- Latest full code/test head: `443b2ec393af29fded3845215843018460b51ab3`. Subsequent commits on the PR branch only updated the AI handoff, roadmap and automatic-preview integration notice; no application code, calendar data or smoke tests changed. Check PR #26 for the exact current branch head before continuing.
- GitHub Actions run: `46288477317` — **success, 350/350 smoke tests passed** on code/test head `443b2ec393af29fded3845215843018460b51ab3`, job `141426424948`. All commits after code/test head `443b2ec` were documentation-only; no app code or tests changed.
- Earlier failing runs were superseded by this final passing run. Do not report those earlier failures as current.
- PR #26 is open, targets `main`, and remains unmerged. Main remains at `cfd4d727c781178560709153829c95b07f282eac`.
- App version is v0.7.7; cache key is `inaba-web-v077-october-november-daybooks-1`.
- This update has not been published to GitHub Pages. Deployment must be verified after a user-authorized merge.
- Plain-language changelog is now a permanent user preference for every future repository update.


### Existing repository integration notice

PR #26 received an automatic “Deploy Preview ready” comment from the repository's pre-existing `netlify[bot]` GitHub App. This was triggered by the existing repository integration. The assistant did not open the Netlify link, use the preview, or configure Netlify. GitHub Pages remains the only intended production host. If the user wants the automatic preview notification prevented on future PRs, ask before changing repository integrations or GitHub App settings.


## 2026-11-29 — Authoritative Persona 1–40 priority and current handoff

This addendum supersedes older forward-looking Persona ranges, research priorities and any stale next-pair statements elsewhere in this historical handoff. Preserve older entries as history; use this section and the current `PERSONA_RESEARCH_SPEC.md` / `ROADMAP.md` for next actions.

### Current priority order

1. Daily-life Quick Reference.
2. **Complete Persona indexing for every P4G Persona with base level 1–40 inclusive.** This comes before fishing/bug-catching.
3. Fishing and bug-catching tracker, only after Persona 1–40 is fully researched, validated and integrated.
4. Gardening and harvest planner.
5. Shopping and item guide.
6. Search improvements and connected trackers.
7. Remaining Persona levels toward the long-term all-205 compendium.
8. Optional activities and collections.

### Persona 1–40 scope and completion gate

- Base level means the canonical compendium/fusion base level, not the trained level of a Persona in the player's roster.
- Establish the exact in-range Persona roster and expected count from independent Persona 4 Golden sources before filling profiles.
- Every in-range Persona needs canonical identity, Arcana, base level, all five stats, all seven affinities, initial skills, every natural level-up skill with exact learn level, skill mechanics where verifiable, inheritance type/categories/restrictions, acquisition and availability gates, normal/special fusion eligibility, spoiler tier, editorial practical role, field-level sources and confidence.
- Complete every valid normal two-Persona recipe and fixed special recipe that produces an in-range result. Include out-of-range ingredient records where needed, but do not imply they have complete profiles unless they fall within levels 1–40. Triangle Spread remains deferred.
- Keep general reference data separate from the user's personal roster, inventory, level, Social Link ranks and progress. Never infer current eligibility from the May 23 checkpoint or expected route.
- Do not guess missing values. Preserve source disagreements and mark unknown/unverified fields explicitly. Use P4G-specific sources and independent cross-checks; record source roles and access dates in `SOURCES.md`. Do not copy guide prose or artwork.
- Maintain strict spoiler protection across search, autocomplete, visible text, accessible labels, tooltips, previews, links and recommendations. Do not expose unconfirmed identities or story associations. The seven-day calendar boundary remains independent.
- The current `data/persona-index.js` contains 90 base-level 1–40 records. This is a structured first pass only. Do not describe the 1–40 milestone, the 205 standalone records alone, or all 226 individual forms as fully complete until the full checklist passes.
- Work in subphases: canonical roster/count; complete profiles and skills/affinities/inheritance; acquisition/spoiler metadata; full in-range-result fusion matrix; UI integration and regression tests. The overall 1–40 milestone is not complete until all are done.

### Current repository and release state

- Repository: https://github.com/smudge3000/p0gger0n1
- Live site: https://smudge3000.github.io/p0gger0n1/
- Hosting: GitHub Pages only. Do not use Netlify or Netlify previews.
- PR #26, branch `docs/cumulative-calendar-audit-workflow`, was merged into `main` as `8c3b630f7f7178dcace2d175a479175b1dd47f46`. Its October/November datebook, cumulative May–November audit and Persona 1–40 priority documentation are now on main.
- Main app baseline after PR #26: v0.7.7; service-worker cache `inaba-web-v077-october-november-daybooks-1`. The Persona-priority documentation update did not require a new app version or cache change.
- Main baseline before PR #26: `cfd4d727c781178560709153829c95b07f282eac`. Current main after PR #26: `8c3b630f7f7178dcace2d175a479175b1dd47f46`.
- Detailed datebook: May 23–November 30, 2011, 192 dates. October/November are source-reviewed, not in-game-confirmed. The latest explicitly confirmed playthrough date remains May 23, 2011.
- Post-merge smoke suite passed on main: run 46290963470. GitHub Pages build and deploy jobs succeeded: run 46290962813. Independent live-site visual inspection was not performed in this session.
- Do not ask the user to inspect future calendar pages or perform technical QA. They are not a programmer; the assistant handles research, repository work, tests and deployment checks.

### Historical next-chat task (superseded)

This earlier handoff predates PR #28 and is retained as history. For the current next-chat task, follow the latest **2026-11-29 — Daily-life Quick Reference feature PR #28** section at the end of this file.


## 2026-11-29 — Daily-life Quick Reference feature PR #28

### Branch and publication state

- Repository: `smudge3000/p0gger0n1`; production branch: `main`; hosting: GitHub Pages only.
- Main base for this feature: `32b55dc1671c068a02f8ea96010836a76d54f4ac` (PR #27 documentation publication commit).
- Feature branch: `feat/daily-life-quick-reference`.
- Pull request: [#28 — Add Daily-life Quick Reference](https://github.com/smudge3000/p0gger0n1/pull/28), targets `main`, open and unmerged. Never merge without the user's explicit authorization.
- Feature code/test commit: `658af112284cde7cb55885cb818e3e5459c4633a`. Subsequent commits update README, ROADMAP and this handoff only. Consult the live PR #28 for the exact current branch head after any further documentation update.
- Main/live baseline remains **v0.7.7**, cache `inaba-web-v077-october-november-daybooks-1`. The feature branch proposes **v0.7.8**, cache `inaba-web-v078-daily-life-quick-reference-1`.
- PR #26 and PR #27 are both merged. PR #26 merge commit: `8c3b630f7f7178dcace2d175a479175b1dd47f46`. PR #27 merge commit: `32b55dc1671c068a02f8ea96010836a76d54f4ac`. Latest main smoke run 46291073149 passed; GitHub Pages run 46291072777 completed successfully. No independent live visual inspection was performed.

### Quick Reference behavior

- Added a dedicated **Quick Reference** screen to the Daily Life navigation and Today shortcuts.
- It consolidates the current date's weather and time-slot status, no-slot checks, activities that consume a free-time period, weather advice, date-specific cooking answers, the existing book radar, shopping links, errands by area and upcoming deadline reminders.
- It reuses existing app records and helper functions; no second copy of weather, answer, book or deadline data is introduced.
- Free actions are kept separate from time-consuming activities. Planting/harvesting are not conflated with garden maintenance. Bug activity is described as conditional on access/weather and is not expanded into a tracker.
- Rain guidance is advisory, not a blanket outdoor-activity restriction. The page directs the user to the date-specific Calendar and existing trackers for conditions.
- Shopping limitations are explicit: complete store stock, TV-shopping offers, vending-machine rotations, every item price and all gardening stock are not yet indexed.
- The screen adds no unconfirmed character identities or story outcomes. It is rendered through the existing `spoilerSafeHtml()` guard. Reminders reuse `deadlineRows()`, preserving the seven-day future-detail boundary.

### Sources and confidence

- ArcanaFuse's P4G Beginner's Guide (updated 2026-08-09; accessed 2026-11-29) supports the two free-time-period model, examples of no-slot bug catching and planting/harvesting, and the home TV weather forecast.
- GameFAQs P4G Activities guide by Hurricanehaon (version 1.00, updated 2024-09-02; accessed 2026-11-29) supports bug catching, gardening, cooking, TV shopping, vending/capsule machines, fishing and optional-activity conditions. It distinguishes garden maintenance, which consumes time.
- KADFC's Neoseeker walkthrough (accessed 2026-11-29) cross-checks common daily routines and no-slot errands.
- Zoel/GameFAQs date-by-day walkthrough (accessed 2026-11-29) cross-checks TV shopping and date-specific activity notes. Public guides contain spoilers; only neutral activity categories are summarized in the app.
- The sources do not provide a complete date-aware store inventory or deterministic availability for every save. Unknown stock and unlock conditions remain conditional.

### Changed files

- `index.html`: Quick Reference page, navigation and Today shortcut; app label v0.7.8.
- `sw.js`: cache key updated to `inaba-web-v078-daily-life-quick-reference-1`; asset allowlist otherwise unchanged.
- `tests/smoke.cjs`: new assertions for navigation, page sections, weather, cooking, rain advice, future reminder masking, identity masking, save preservation and version/cache consistency.
- `README.md`, `ROADMAP.md`, `SOURCES.md`, `AI_WORKING_README.md`: same-PR user documentation, roadmap status, source provenance and handoff.

### Save, spoiler and QA status

- No local-storage key, top-level save field, save schema, stable ID, JSON backup/restore behavior or personal progress data changed.
- No new user progress is added to public defaults or fixtures.
- The targeted smoke assertions are added. Feature code/test head `658af112284cde7cb55885cb818e3e5459c4633a` passed **365/365** native Node smoke checks in push run `46292262405` and PR run `46292268136` (Node v22.23.5). The documentation-synced PR head `f6b811e7168cef6293aa53e9f59929349096ea1c` also passed **365/365** in PR run `46292341664` and push run `46292336922`. This next handoff update is documentation-only; verify the newest PR-head check before merge.
- No GitHub Pages deployment is claimed for PR #28. It is not merged. No real-browser, desktop, mobile, or offline visual inspection was performed in this session.

### Next authorized work

1. Check the live PR #28 head and its native Node smoke workflow. Review the full diff for syntax, spoiler leakage, save compatibility, source wording and cache/version consistency. Fix failures and recheck the final PR head.
2. Keep PR #28 open until the user explicitly authorizes a merge. After an authorized merge, verify the main-branch smoke suite and GitHub Pages build/deployment before saying v0.7.8 is live.
3. Once the Quick Reference update is complete, begin the canonical Persona 4 Golden base-level **1–40 inclusive** research milestone. Read `PERSONA_RESEARCH_SPEC.md` in full again before Persona work. Start by auditing the 90-record first pass and its field provenance; do not assume the remaining profile, availability, inheritance or fusion requirements are complete.
4. Do not begin fishing/bug-catching tracker work until Persona 1–40 is fully researched, validated, integrated and documented. Do not begin December + January calendar research without explicit authorization.
5. Latest confirmed in-game checkpoint remains **May 23, 2011**. Never infer later progress or expose unconfirmed identities.

## 34. Authoritative current repository and Persona handoff (2026-11-29)

This section supersedes older release, priority, Persona-coverage and next-task statements in earlier sections. Historical entries remain for audit history; always inspect the live main branch before editing.

### Published baseline

- Repository: https://github.com/smudge3000/p0gger0n1
- Live site: https://smudge3000.github.io/p0gger0n1/
- Main commit: 3739880e9645c2cbcaec81e757d013f4bbcf3143.
- PR #28 is merged as c7ecb57c6ae07b2bb795a66068d30d25c6ada0ad.
- Published app version: v0.7.9.
- Published service-worker cache: inaba-web-v079-persona-1-40-complete-1.
- Main smoke run 46297433734 passed 386/386. GitHub Pages deployment run 46297433487 completed successfully.
- GitHub Pages only. Do not use Netlify, Netlify previews or Netlify workflows.

### Current candidate branch

- Branch: `audit/persona-acquisition-spoiler-guard-2026-11-29`, targeting `main`.
- Latest verified candidate checkpoint: `9dfe5985b1e9b1ed4974e0f848638b83278df4f6`.
- Latest successful GitHub Actions run: [46324645565](https://github.com/smudge3000/p0gger0n1/actions/runs/46324645565), **476/476** with zero failures on candidate checkpoint `9dfe5985b1e9b1ed4974e0f848638b83278df4f6`.
- Candidate app/cache version: v0.8.1 / `inaba-web-v081-daily-plan-refresh-1`.
- Historical pre-merge snapshot: PR #33 was then open and unmerged, and v0.8.4 was not live. PR #33 has since been merged and deployed; see the current handoff at the top of this file. PRs #31 and #32 remain separate research proposals.
- The smoke suite uses a mocked DOM. Candidate mobile/browser visual QA remains outstanding.
- Existing save fields and compatibility are unchanged. GitHub Pages only.

### Persona data status

- 90 full profiles, base levels 1–40 inclusive.
- 598 natural skill progression rows; 183 natural skill definitions.
- 6,160 normal two-Persona recipes across 88 normal-fusion-eligible results; two fixed special recipes; 205-entry ingredient index. Triangle Spread is not included.
- Acquisition: 75 profiles have source-listed Shuffle Time candidate pools; 14 route-existence disagreements remain (13 without a candidate pool assigned, one with disputed candidate pools); two profiles are not applicable. Two additional source-listed profiles have location-only disagreements. Do not invent locations or flatten alternate claims. Social Link review found no Persona-specific gate in consulted sources for this band; story/route status is 75 dungeon access, 12 ingredient-route access, two special-spread unlocks and one starting Persona. All 90 record a minimum protagonist fusion level equal to base level.
- socialLinkRequirementStatus is no_persona_specific_social_link_gate_found_in_consulted_sources for all 90. This is scoped to the consulted sources and level band, not a universal claim. storyPrerequisitesStatus distinguishes starting-Persona, dungeon/ingredient route access and special-spread unlocks; no individual story prerequisite was identified for normal-fusion results. The two fixed special recipes require Cross/Star Spread. The general advanced-fusion menu is listed as opening July 10; the specific recipes are listed as available July 20. These are separate milestones, not contradictory dates.
- Inheritance: 77 cross-checked; nine provisional Ailment category sets; four disputed Support category sets. The secondary P4G fusion dataset corroborates inheritance-type labels only, not category matrices.
- One skill-name terminology disagreement (Panic Boost / Confuse Boost) and one normal-fusion recipe-count disagreement (241 vs 240) remain explicit.
- Skill-card locations and recipe-specific inherited-skill chains are not indexed. The 183 skills are natural-skill data only; the pair matrix is not a skill-transfer chain planner.
- The all-205 full compendium is not complete.

### Save, spoiler and QA rules

- Latest explicitly confirmed in-game date: May 23, 2011. Never infer later progress or that any person has been met from date, level, route or guide.
- Never reveal, name or describe an unconfirmed person/character. Hide associated schedule, location, quest, story, skill/build, combat and recommendation details, not just the name.
- Explicit future reveal never bypasses encounter confirmation. Preserve the seven-day future-detail boundary separately.
- No changes to local-storage key inaba-log-v01, top-level save schema, stable IDs, JSON backup/restore compatibility or personal progress.
- Public source files are not encrypted.
- Automated smoke tests use a mocked DOM. Do not claim real desktop/mobile/offline visual QA unless performed.

### Current next sequence (supersedes the older Persona-first queue)

1. Finish review and automated QA for open PR #44, the v0.8.10 candidate. Run 46478911604 stopped on a duplicate test variable before executing; it was renamed. Run 46479188279 failed three assertions about far-future card visibility and the combat Seen check; those assertions were corrected. Retrieve the current PR head and require a fresh successful smoke run before any merge.
2. Keep v0.8.9 as the published release until PR #44 is fully verified. Do not merge or publish while checks are failing, queued or missing.
3. After the study batch is validated, the next July calendar category is **optional evening hangouts**, in small date-scoped, source-verifiable batches. Do not conflate them with regular Social Link availability, phone invitations, day-off invitations or other optional outings.
4. Continue remaining July categories according to ROADMAP.md and SOURCES.md. Preserve all separate coverage states and source disagreements; do not fill missing arrays merely to remove warnings.
5. Resume the Persona research backlog only after the current July calendar work is appropriately checkpointed.

The July study batch covers July 11–17: July 11–15 are source-cross-checked; July 16 remains a source conflict with platform-limited candidate-list differences; July 17 is conditional on accepting the July 15 invitation, although the event/reward has multi-source support. July 12 TenSquare3 cross-checks all three after-school candidates. No source in this batch is a direct North American Nintendo Switch observation. The other 24 July dates remain not researched for study opportunities.

### Required next-chat continuation prompt

Continue Inaba Log from the live GitHub repository.

Repository: https://github.com/smudge3000/p0gger0n1
Live site: https://smudge3000.github.io/p0gger0n1/
Default branch: main
Hosting: GitHub Pages ONLY. Never use Netlify.

Published release: v0.8.9.
Last verified main commit: 1e72f65207e8ae3fce383ae4192aad4ef1d2bc18.
Published application release commit: 7d83724d13adaf3fdec00e5a7587f46d7995eb21.
Latest verified Pages deployment: 46457926650 (successful).
Latest verified main smoke: 46457926681 (620/620 passed).
Published cache: inaba-web-v089-persona-smart-search-1.

PR #44 is open on branch research/july-study-visibility-2026-11-30. Re-fetch its current head, changed files, open PR list, branch list and Actions before editing. PRs #31 and #32 are unrelated and must remain untouched.

Latest smoke run 46478911604 stopped before executing because tests/smoke.cjs redeclared firstBathhouseEnemy. The new assertion now uses combatBathhouseEnemy. Earlier runs also exposed stale assertions for the Daily Plan, timeline toggle helpers, current-date candidate records, Persona notice wording and displayed source labels; those have been corrected. A fresh PR-triggered run is required on the latest head. Do not assume any earlier smoke result validates the current head. Visual QA has not been performed.

The current PR #44 candidate:
- Adds July 11–17 study candidate data and source audit.
- Refines generic Persona/enemy reference visibility and current/near-future Daily Plan information.
- Keeps 90 full Persona profiles and 115 summary-only records.
- Keeps acquisition/story/provenance details encounter-gated.
- Keeps the seven-in-game-day future-detail boundary and all save-data safeguards.
- Does not expand intelligent search beyond the Persona Index.
- Keeps July 17 conditional on accepting the July 15 phone invitation.
- Keeps July 16 as a source conflict, not a confirmed candidate list.
- Is not merged or published.

Source/platform policy: research exclusively for Persona 4 Golden, North American/USA Nintendo Switch. Prioritize Switch-specific evidence. North American PS Vita references may supplement only when equivalence is established. XBSX, Vita, PC/Steam and general Golden guides must retain explicit platform caveats. No source in the July study batch directly observes the North American Switch version.

Next action: inspect the latest PR #44 Actions run and fix only verified failures. Do not merge or publish until the current head passes the required smoke suite and the resulting GitHub Pages deployment is independently verified. Once the study batch is accepted, use ROADMAP.md and SOURCES.md to start optional evening hangout research in small batches.

Preserve the refined spoiler policy, source provenance, all coverage classifications, accepted-quest deadline personalization, no personal save progress or accepted jobs in defaults, existing save keys/schema, localStorage compatibility, JSON backup/restore and encounter confirmation. Ask before migrations, save/schema changes or material product-scope decisions.

Every update starts with a plain-English TL;DR. Explain what changed, why, sources, uncertainty, what should be checked on the live site and publication status. Never claim visual QA unless performed. End every GitHub update chat with a fresh copy-ready continuation prompt.
### Required next-chat continuation prompt

Continue Inaba Log from the live GitHub repository. Last verified PR #33 HEAD was `a5de2092558cdfb05dc0742bdc98b818a370e9e5`; Actions run 46326605588 passed 487/487 on that exact documentation-synchronized checkpoint. The latest application-code checkpoint remains 0365e563af83cd5a10b2e78eb7100b35c053b14a and passed 487/487 in run 46325351644. Recheck the actual current branch head and latest Actions run before editing.

The Daily Plan redesign is committed. It reuses existing May–November daybook data and preserves saved afternoon/evening fields. Do not treat this UI consolidation as new calendar research or as proof that missing dates/categories have been indexed. Missing information must remain labelled as unindexed. Preserve encounter confirmation and the seven-day future-detail boundary.



Continue the Persona research in this order: skill-card locations; recipe-specific inherited-skill chains; nine provisional Ailment inheritance profiles; four disputed Support profiles; one skill-name terminology disagreement; 241-versus-240 recipe-count disagreement; then Triangle Spread. Do not begin fishing or bug-catching until all these earlier priorities are satisfactorily addressed. Do not begin December–January calendar research without separate authorization.

Skill-card source audit: the Megami Tensei Wiki catalogue, GameFAQs TenSquare3 and Raidramon0 guides, HayateButler's Steam guide, Bright Rock Media, Kamigame's Japanese P4G catalogue, AppMedia's per-floor tables, Koro's checklist and individual MTWildwood item pages provide useful but conflicting records. D09 is listed as ranks 4–10 by TenSquare3/Bright Rock but as having no Shuffle Time cards by Raidramon0/Steam/Koro; AppMedia has no D09 rank table. Assault Dive is rank 3 in most sources but TenSquare3 also lists rank 2; Trafuri is rank 4 in most sources, rank 3 in Steam and rank 2 in Koro. Matarukaja/Marakukaja/Masukukaja are ¥35,000 in TenSquare3, Kamigame and individual item pages, while the Megami Tensei Wiki aggregate table says ¥25,000. Japanese シシリディ is the English Nervundi alias, not a separate card. The Steam guide is flagged as removed, so retain it as archived secondary evidence. The natural-skill dataset has 183 definitions and no card locations. The English Megami Tensei Wiki table has 220 rows by category count, but unique card count and row-by-row reconciliation remain outstanding; do not claim the catalogue is indexed or complete.

Worked inheritance research: RPG Site's P4G Empress guide supplies worked routes for ranks 2–10. Ranks 2–7 have been cross-checked against the current 6,160 normal two-Persona matrix, the two fixed special recipes and target inheritance categories. Verified in-range examples include Ippon-Datara/Sukukaja, Matador/Mahama, Gdon/Rampage, Neko Shogun/Bufula, Black Frost/Auto-Sukukaja and Yatagarasu/Megido. Ranks 8–10 target out-of-range summary-only Personas and remain provisional. Triangle Spread alternatives are excluded. Store source-backed worked routes, not universal guarantees.

Public documentation must use neutral D01–D10 references for unconfirmed story locations. Exact names belong only in app data and must be shown through existing confirmation safeguards. The public-documentation leak test is intentional; do not weaken it or add unconfirmed locations to a public allowlist.
Preserve all existing spoiler rules: all 205 standalone Persona names searchable; 21 party forms separately tracked; 90 standalone full profiles and 115 standalone summary-only; ten user-known Social Link names are name-only entries; detailed information remains behind explicit encounter confirmation; name visibility never confirms an encounter; the seven-day future-detail boundary remains separate. The latest confirmed in-game date is May 23, 2011. Preserve `inaba-log-v01`, save schema, stable IDs and JSON backup compatibility. Do not merge or deploy without explicit user authorization. GitHub Pages only; never use Netlify. Work on the existing feature branch, use GitHub Actions, review complete diffs, and follow the streaming-safe stage/checkpoint protocol.


## 2026-11-29 — Daily Plan redesign (candidate v0.8.1)

The dashboard Plan tab is reorganized into a date-first daily companion using the existing May–November daybook and schedule data. It now presents weekday, weather by indexed time of day, afternoon/evening availability, separate editable plan slots, date-specific events, candidate activities, optional invitations, study opportunities, school/cooking answers, dated books, accepted quest deadlines, missables, fusion forecasts, planning notes and source-confidence details where those records exist.

The redesign distinguishes general guide candidates from the user's personal eligibility and from their own saved task/checklist state. Candidate rows pass through the existing encounter-identity visibility filter; the date itself never confirms an encounter. Character-specific event notes, invitations, locations, quest details and source notes remain filtered. The seven-day future-detail boundary remains unchanged. Missing data is labelled as not indexed rather than interpreted as no activity.

The two existing afternoon/evening plan fields continue to use the same `state.slots[date]` structure. No local-storage key, save schema, stable ID, JSON backup format, roster, inventory or personal progress field is changed. The app label/cache candidate is v0.8.1 / `inaba-web-v081-daily-plan-refresh-1`; main was then v0.7.9 and the candidate was not yet live; this is a historical pre-merge snapshot. The UI uses existing daybook data; this change does not claim new calendar research or December–January coverage.

### Current candidate checkpoint after Daily Plan redesign

- App candidate label/cache: v0.8.1 / `inaba-web-v081-daily-plan-refresh-1`; published main was then v0.7.9; this is a historical pre-v0.8.4 snapshot.
- Last verified PR #33 HEAD: `a5de2092558cdfb05dc0742bdc98b818a370e9e5`; Actions run 46326605588 passed **487/487** on that exact documentation-synchronized checkpoint. Latest application-code checkpoint 0365e563 passed 487/487 in run 46325351644; no app code has changed since.
- The Plan combines daily overview, weather and time availability, candidate-aware afternoon/evening editors, a datebook, personal progress and journal, reminders and quick errands. Existing saved activity fields and completion checkboxes are retained.
- Journal notes are date-stamped in the existing `state.journal` array and can be removed with the existing delete control. Do not add a new journal or plan save field.
- Missing-data messages distinguish unindexed dates/categories, categories with no entries in the current daybook, and unverified information. Shop stock and job shifts remain incomplete; missing records never imply no activity.
- Candidate rows and associated notes remain encounter-filtered. The seven-day future-detail boundary remains independent and unchanged.
- Existing `state.slots[date].Afternoon/Evening`, `state.journal`, local-storage key `inaba-log-v01`, save schema, stable IDs and JSON backup compatibility remain unchanged. No save migration or new personal-progress field.
- This is UI consolidation over existing May–November data, not a new calendar-research milestone. December–January remains unauthorized. Historical pre-merge snapshot: candidate had not yet been merged or deployed.


## 35. Skill-card acquisition location research checkpoint (2026-11-29)

The first authorized Persona research priority has started: **skill-card acquisition locations**. This is a source-audit stage only. No skill-card dataset, search UI or new script has been added yet. Keep the card index separate from the 183 natural-skill definitions; missing natural-skill data is not proof that a card does not exist.

### Sources added or cross-checked

- Megami Tensei Wiki P4G skill-card table: candidate card names, Shuffle Time ranks, Marie repeat-purchase prices, Chagall donor Persona/learn level and first-acquisition footnotes; it cites the 2012 Japanese Complete Guide, pp. 376–403.
- GameFAQs TenSquare3 and Raidramon0: English card catalogues, rank/dungeon summaries and donor learn levels. Their dungeon-range claims differ on D09.
- HayateButler Steam guide: rank pools, explicit low-rank-drop caveat, Chagall list and Marie re-purchase behavior. The page is currently flagged as removed; treat as archived secondary evidence.
- Bright Rock Media and Kamigame: additional rank, donor and price cross-checks; Kamigame is Japanese.
- AppMedia Japanese P4G dungeon pages: independent floor-specific Shuffle Time rank tables for D01, D02, D03, D04, D05, D06, D07/Mandala, D09 and D10.
- Koro The Silver Wolf's Steam 100% Skill Cards Checklist and linked Google Sheet: compiled card list, Chagall donors/learn levels and per-card rank claims. The author says it compiles several guides and credits Jakkufurosuto for location information; do not treat it as an independent primary source.

### Dungeon rank claims to preserve

- AppMedia: Yukiko Castle floors 1–3 rank 1, floors 4–7 ranks 1–2; Bathhouse all floors 1–3; Marukyu floors 1–2 ranks 1–3 and floors 3–10 ranks 1–4; D04 ranks 2–6; D05 B1–B2 ranks 3–6 and B3–B8 ranks 3–7; D06 1st/2nd D06 ranks 4–7 and 4th–9th D06 ranks 4–10 (3rd D06 is omitted, do not infer); D07 ranks 5–10 and D08 ranks 4–10; Yomotsu floors 1–6/8 ranks 5–10 and floor 7 ranks 7–10. AppMedia does not show a skill-card rank table for D09.
- GameFAQs TenSquare3 and the HayateButler Steam guide summarize Marukyu as 2–4 and D04 as 3–6; AppMedia includes rank 1 in early Marukyu floors and rank 2 in D04. Preserve both.
- English guides often group D07 and Mandala as one 4–10 location; AppMedia separates them, with rank 4 only in Mandala and rank 5–10 in D07.
- D06: AppMedia includes rank 10 on later floors; English guides list 4–9. D09: TenSquare3/Bright Rock list 4–10; Raidramon0, Steam, Koro and AppMedia's missing table support no card availability. Do not mark this resolved.
- Steam says lower-rank cards can still drop in later dungeons at low probability even when omitted from its displayed rank bands. Keep this note separate from the standard rank table.

### Per-card conflicts and acquisition mechanics

- Assault Dive: rank 3 is supported by most sources, but TenSquare3 also lists rank 2.
- Trafuri: rank 4 in Megami Tensei Wiki, TenSquare3, Kamigame and AppMedia; rank 3 in the HayateButler Steam guide; rank 2 in Koro's checklist. Keep all claims.
- Three party-wide buff card prices have a ¥35,000 versus ¥25,000 disagreement. Do not silently replace the aggregate table's ¥25,000 values.
- Megami Tensei Wiki footnotes classify 15 cards as Shuffle-Time-only, five as Chagall-only and two additional Tanaka offers (Growth 2 and Auto-Mataru). Treat as candidate classifications pending row-by-row reconciliation.
- Steam says Chagall Cafe in Okina City unlocks after three scooter outings, is visited during the day for ¥5,000 and allows one eligible Persona card extraction per visit; first visit yields Dia. It says extracted card icons disappear, but a re-summoned Persona can be used again. Marie registration/re-purchase is a repeat route, not first acquisition. Keep these as source claims until in-game verification.
- Tanaka Sunday TV shopping offers are additional first-acquisition routes, not Marie prices. Do not expand into December–January calendar research; the January timing claim remains unverified in this stage.

### Next step

Build a row-by-row card catalogue with stable card IDs, canonical P4G skill names, source-specific Shuffle Time rank claims, source-specific dungeon pools, Chagall donor and exact learn level, first-acquisition exclusivity, Marie repeat-purchase price, Tanaka alternatives, confidence and unresolved disagreements. Do not merge the sources into a single “correct” rank where they disagree. After card rows are reconciled, add the data module and tests. Then proceed to recipe-specific inherited-skill chains. Do not start fishing or bug-catching, and do not begin December–January calendar research without authorization.


### Public-documentation spoiler QA recovery checkpoint

- The first source-note validation run, 46326240893, passed 486/487; the only failure was the existing public-documentation identity guard. The new source notes had exposed unconfirmed dungeon/location labels in SOURCES.md and README.md.
- Fixed the leak by using neutral source identifiers D01–D10 across all five documentation files. Source links and rank claims remain intact. The public-name assertion was not weakened or deleted.
- Final source-audit documentation checkpoint before the latest alias/count and recovery-note updates: branch commit d22ad6da2b2b37a1625a7924ce79cbe8be60cfdb; Actions run 46326448423 passed 487/487. Latest docs checkpoint a5de2092558cdfb05dc0742bdc98b818a370e9e5 also passed 487/487 in run 46326605588. All changes since application-code checkpoint 0365e563 are documentation-only.
- Historical pre-merge checkpoint: PR #33 was open at that time. It has since been merged and v0.8.4 deployed; check the current main head before further edits.


## 2026-11-29 — Social Link progression research checkpoint

- Added `SOCIAL_LINK_PROGRESSION_RESEARCH.md` as a source-backed research handoff for the next Daily Plan integration session.
- Historical save snapshot supplied in chat (May 28, 2011; superseded by the later July 2011 progress update): protagonist Lv 30; Basketball and Music club branches; then-reported Social Link ranks and attributes. This is not current progress or app seed data and must not be silently written into a user's local save.
- Research includes next-rank answer choices for the current links, hard vs conservative deadlines, Nanako/Dojima temporary story lockout and Golden January return, stat gate ladder, and approximate boss-level bands.
- Important immediate targets from the supplied save: Expression 3 (Dojima progression), Knowledge 3 (Margaret unlock if encountered), Diligence 3 (hospital job), Courage 3 (best Chariot and Music-branch answer options, plus later Moon access). Hanged Man Understanding 3 is disputed across sources.
- At Lv 30, the user is above the common Lv 23–28 recommendation for the current second-dungeon boss. Do not recommend unnecessary grinding. The next broad boss band is approximately Lv 35–40, subject to encounter and spoiler gates.
- Deadline interpretation: Adachi rank 6 by Nov 1 is a hard continuation cutoff; Marie Dec 22 is a conservative target; Nanako and Dojima are temporarily story-locked in November and return Jan 23/24 in Golden, so Oct 31 is not a permanent missable cutoff.
- Historical research-only checkpoint: no app UI or save schema changed at that point. Superseded by the v0.8.4 Daily Plan progression implementation documented above. Preserve localStorage/save compatibility and the encounter/seven-day spoiler boundaries.
- Source disagreement and confidence notes are in the research file. Do not expand December–January calendar data, start fishing/bug-catching research, merge PR #33, or deploy without separate authorization.


## 2026-11-29 — Social Link answer finder implementation

- Added a source-backed next-rank answer finder to the existing Social Links workflow. Search covers character, Arcana, rank, prompt and answer; the default view is each tracked link's next rank.
- Added verified current-rank records for the supported links, including the Magician rank 3→4 answers and Justice rank 2→3 answers with the Expression gate explicitly marked disputed. Story/quest/unindexed states remain distinct where dialogue answers are not appropriate or not yet reconciled.
- Basketball and Music answer records are selected through existing `state.club` and `state.culture` fields. Their character names remain hidden unless the matching branch and a positive Strength/Sun rank are both explicitly tracked. Do not mix the alternate club branches.
- GameFAQs CP values are base values; show the 1.51× matching Arcana Persona bonus separately. The answer UI shows stat-gated best choices alongside viable alternatives and never guarantees an immediate rank-up.
- New reference data lives in `data/social-progression.js`; UI logic lives in `app/social-progression.js`. `inaba-log-v01`, `state.slots`, `state.journal`, stable IDs and JSON backup/restore remain unchanged.
- Historical next-step note, superseded by v0.8.4: the deadline/stat/level panels are implemented and covered by regression tests. Continue source-verified next-rank answer expansion, update PR #33 with the final Actions result, and keep December–January calendar expansion, fishing/bug-catching research, merge and deployment out of scope.


## 2026-11-29 — Social Link answer expansion, stage 2

- Historical pre-merge verification snapshot. PR #33 was subsequently merged and v0.8.4 was deployed through GitHub Pages; see the current verified handoff at the top of this file.
- Added eight subsequent CP-bearing rank-up dialogue records in `data/social-progression.js`: Magician 4→5, Priestess 4→5, Hierophant 4→5, Justice 3→4, Strength 4→5 (Basketball branch), Temperance 3→4, Sun 4→5 (Music branch), and Jester 3→4.
- The new records preserve the source-listed prompt wording, answer alternatives, base CP values, rank mappings and applicable stat requirements. Each is explicitly marked `single_source` because exact CP values are taken from GameFAQs TenSquare3 and have not been independently cross-checked answer-by-answer.
- Updated `app/social-progression.js` to distinguish tied selectable-best answers and display explicit CP confidence. The 1.51× matching-Arcana Persona multiplier remains separate from base CP.
- The Music rank 4→5 record omits the scene-level Talk/Leave branch because it is non-point progression; its subsequent CP-bearing dialogue is indexed. Chariot 3→4 is deferred because its source section contains a relationship-sensitive scene choice needing separate classification.
- Updated regression tests for the eight exact rank mappings, branch isolation, source confidence, gate/choice requirements, excluded categories, separate multiplier, tied-best labels and rendered Hierophant rank 4→5 output.
- Updated `SOCIAL_LINK_PROGRESSION_RESEARCH.md`, `SOURCES.md`, `ROADMAP.md`, `PERSONA_RESEARCH_SPEC.md`, and `README.md` in the same branch.
- Candidate app/cache remain v0.8.4 / `inaba-web-v084-social-answer-expansion-1`; no save key/schema, personal progress, plan slots, journal, backup/restore, stable IDs, encounter confirmation or seven-day boundary were changed.
- The full smoke suite passed 556/556 with zero failures in Actions run 46339196533 on exact tested checkpoint `9b7c601da82594c16a9ea8f1a1b3c2d2a58cf453`. The new data/app/test diff from the prior `f9a24...` checkpoint was reviewed. The suite uses a mocked DOM; no real browser/device visual QA is claimed.
- Next priority: continue source-verifiable CP-bearing rank-up dialogue coverage. Keep romance/friendship outcomes, optional hangouts, day-off invitations, story decisions, automatic progression, quests and non-point choices in separate classifications. Do not start December–January calendar, fishing or bug-catching work. Historical pre-merge checkpoint: PR #33 was not yet merged or deployed.


## 2026-11-29 — Social Link rank-up dialogue expansion, stage 3

- Added three source-backed CP-bearing records in `data/social-progression.js`: Magician 5→6, Justice 4→5 and Jester 4→5.
- GameFAQs TenSquare3 is the primary source for exact prompt wording, selectable alternatives and base CP. All three remain explicitly single-source for exact CP.
- Justice 4→5 includes five selectable prompts and fourteen answer choices. Its Expression 5 rank gate is stored separately from the Understanding 3 requirement on one 15 CP answer. The source's automatic +5 CP scene beat is documented but not misrepresented as a selectable answer.
- Jester 4→5 includes all three source-listed prompts and all seven answer alternatives, including zero-point options.
- Chariot 3→4 remains deferred for relationship-sensitive classification. No romance/friendship routes, optional hangouts, day-off invitations, story decisions, quests or non-point interactions were added.
- Total answer/progression records: 20 (nine initial records, eight stage-2 additions, three stage-3 additions). Matching-Arcana 1.51× remains separate from base CP.
- Candidate app version remains v0.8.4. Service-worker cache is now `inaba-web-v084-social-answer-expansion-2`. No save key/schema, saved progress, plan slots, journal, backup/restore or stable IDs changed.
- Stage-3 regression assertions passed as part of the full **565/565** native Node smoke suite in Actions run [46340223785](https://github.com/smudge3000/p0gger0n1/actions/runs/46340223785) on exact branch head `c1193ce49e7b5e4d9163078b88f4b7b51af46d46`. The suite uses a mocked DOM, not real-browser visual QA.
- Historical pre-merge snapshot only: this entry predates the v0.8.4 merge and Pages deployment. See the current verified handoff at the top of this file.

## Publication reconciliation — 2026-11-29

PR #33 was merged to main as `348022c3dc8867b267f5d965140085b74c614b8b`. The GitHub Pages workflow `46341206460` completed with successful build, report and deploy jobs. The post-merge main smoke workflow `46341207225` also completed successfully. The final PR-head suite passed 565/565 on `9509cf4e7827d365c64745a188b393cabcc62725`; this is a mocked-DOM suite. The live URL could not be loaded in the verification session, so desktop/mobile visual QA remains unperformed. This note supersedes all pre-merge publication statements above or below; older entries are retained as historical records.


## Required next-chat continuation prompt — June calendar category batch

Continue Inaba Log calendar completeness research. The June 2011 batch is published in v0.8.6; the next research batch is July 2011.

Repository: https://github.com/smudge3000/p0gger0n1
Live site: https://smudge3000.github.io/p0gger0n1/
Default branch: main
Hosting: GitHub Pages ONLY. Never use Netlify.
Current release: v0.8.6
Release merge commit: bea9491bc75bbc5e17ff4ef98bab47d56883c9a3
Pages deployment: https://github.com/smudge3000/p0gger0n1/actions/runs/46427371986 (success)
Post-merge main smoke: https://github.com/smudge3000/p0gger0n1/actions/runs/46427372608 (592/592 passed)
Published service-worker cache: inaba-web-v086-june-category-research-1

Scope: all existing indexed calendar dates, May 23–November 30, 2011 (192 dates), with 13 audit categories per date (2,496 rows). Do not expand the date range without separate authorization.

Current aggregate coverage:
- Not researched / not indexed: 2,022
- Indexed but unverified: 263
- Verified no entry: 60
- Conditional entry: 32
- Source conflict: 56
- Save-dependent: 36
- Cross-checked: 27

June 2011 is complete and published. Its evidence and limitations are documented in SOURCES.md. Preserve these known conflicts:
- Phone trigger June 11 vs Golden calendar Phone 1 marker June 12.
- Croco Fur Agent Set, Tsukesage and Cleaning Uniform dates differ between June 11 and June 19 sources. Cleaning Uniform is job-gated; one item list specifies working as Janitor once.
- June 26 TV Shopping bundle price/name: ¥3,980 vs ¥3,900; Purified vs Purifying Salt.
- June 27 fusion forecast: Jester vs Hunger Arcana.
- June 6/10 Shiroku Pub restock dates are indexed, but item-level changes remain unresolved.

Next task: propose and begin the July 2011 research batch. First inspect latest main, branch, PR and Actions state. Read AI_WORKING_README.md, ROADMAP.md and SOURCES.md in full, then inspect all relevant calendar data modules, dailyPlanDatebookContent(), datebook builders, audit, service worker and tests. Do not assume any old branch or PR is still active.

Research all requested categories in source-verifiable monthly/category batches. Distinguish Not researched, Verified no entry, Conditional entry, Source conflict/alternate candidate and Save-dependent information. Use P4G-specific sources including Neoseeker monthly walkthroughs, SAMURAI GAMERS monthly walkthroughs, Megami Tensei Wiki Golden calendar and relevant GameFAQs/TenSquare3 sources. Keep guide-route distinctions and source provenance. Do not fabricate availability or treat walkthrough choices as guaranteed.

Preserve all spoiler safeguards, the seven-day future-detail boundary, encounter confirmation, existing save keys/schema, localStorage compatibility, JSON backup/restore, and reference-data separation from personal progress. Accepted quest deadlines must remain personalized to saved quest state. Do not add the user's personal save progress or accepted jobs to app defaults. Ask before save/schema changes or material product-scope decisions. Do not reveal future story content in chat or UI.

Work in small batches. Update README.md, ROADMAP.md, SOURCES.md and this handoff. Review full diffs and run checks. Routine technical merges and GitHub Pages publication after review and passing checks are authorized. Never claim visual QA unless actually performed.

Give concise plain-language updates explaining what changed, why, what to check on the site and whether it is live.

## Permanent research and future-date QA policy (2026-11-30)

The authoritative target is **Persona 4 Golden, North American/USA Nintendo Switch release**. Prefer Switch-specific evidence. Use North American PS Vita sources only when the relevant game data is established to be equivalent; otherwise record the platform and uncertainty. Do not silently substitute original Persona 4, Japanese-release information, or Vita-only claims.

The user cannot independently inspect future dates on the live site until their own playthrough reaches them. **The assistant is responsible for future-date QA.** Never ask the user to inspect inaccessible future dates. For each future-date change, verify source provenance, exact date mapping, prerequisites, route/save conditions, datebook builders, `dailyPlanDatebookContent()`, rendering/data flow, coverage classifications, automated tests, spoiler safety, and duplicate/missing/misdated entries. Keep source verification, code-level verification, automated test results and visual QA distinct. Do not claim visual QA without an actual browser/device inspection. When an outcome cannot be reproduced across routes or saves, retain conditional/save-dependent status. Include these rules in README.md, ROADMAP.md, SOURCES.md and every continuation prompt.


## Latest July 17–31 evidence follow-up — 2026-12-02

- Fifteen remaining Neoseeker daily-reference rows were compared with SAMURAI GAMERS, the XBSX-labelled TenSquare3/GameFAQs July route, a Steam PC community walkthrough and the Japanese guidebook-derived Golden calendar.
- Several fixed event anchors now have independent corroboration, including July 17 Poly-land, July 19–23 exams and July 23 Lovers unlock, July 24 Quest 38/TV Shopping, July 25 exam results, and July 27–29 investigation milestones. July 26 Jack Frost doll deadline and July 30–31 route/product details remain source-limited.
- SAMURAI's July 18 weekday label conflicts with the calendar (Monday/Ocean Day); retain the discrepancy. Preserve “Charge” versus “Power Charge”.
- Do not promote any of the fifteen July 17–31 walkthrough-reference rows: independent event anchors do not prove the complete Neoseeker daytime/nighttime NPC candidate lists. LUDO coverage still ends July 16. The July 403-row classification counts are unchanged. See SOURCES.md for the date-by-date audit.
- Next: return to the unfinished practical June Daily Plan readiness review, then continue July only where independent evidence improves the candidate-list confidence. Do not restart completed July categories or the evening-hangout audit.


## Playthrough position and next research sequence — 2026-12-02

The user's current in-game date is **May 28, 2011**. Treat this as conversational planning context, not saved game data: do not write it into app defaults, localStorage, sample saves or repository progress fields. The user is close to June and wants the research/data saved before the comprehensive smoke-testing pass.

Next work order:
1. Finish the May 28–31 practical Daily Plan check first, including the May 28 invitation trigger versus May 29 accepted outing, the conditional Strength-club outing/book reward, and the May 30–31 candidate/availability disagreements. Keep phone triggers separate from accepted activities.
2. Continue the practical June Daily Plan readiness review and source reconciliation across all 30 dates. Preserve the June 8 afternoon/evening split and June 25 conditional rescue/job-shift logic.
3. Clarify June 26 Kingpin Duster in the explicit order: obtain the Kung Fu Costume first, then make three additional good-mood Fox visits. Keep earliest-date and route disagreements visible.
4. Finish the remaining July 17–31 source research without promoting indexed Neoseeker candidate lists to cross-checked status unless independent date-specific evidence actually supports the complete candidate lists.
5. Save and synchronize all completed research/data and update README.md, ROADMAP.md, SOURCES.md and this handoff. Only after the information work is saved should the comprehensive smoke pass be run on the exact final PR head. Report actual run results separately from research completion; do not claim checks passed without a run on that exact SHA.

Do not merge PR #87 or deploy. Do not restart completed July categories. GitHub Pages remains the only hosting target.


## Historical full-game date applicability checkpoint (before August–November category batches) — 2026-12-02

The latest research branch contains a corrected route-inclusive date model. Re-fetch the live branch ref before continuing. The calendar-label envelope is 345; fixed skipped labels total 39 (December 27–30, January 5, January 7–8, and February 16–March 18); 306 date labels are reachable on at least one supported route. This is not an ordinary free-time day count. The 13-category cross-product target is 3,978 potential date/category cells; the existing 2,496 classifications remain untouched.

Important correction: January 4 and January 6 are reached story-occupied dates. January 5 and January 7–8 are skipped. January 9 is a reached return/story date; ordinary schedules resume January 10. Do not restore the old Jan 4–8 five-day skip. December 9–23 is route-conditional and the early-clear destination remains disputed (Dec 23 vs Dec 24). The current app `coverageDates()` 311 projection is not a valid full-game denominator.

Next: review the remaining 2,172 not-researched early and May–November cells, reconcile source conflicts, and assess category scope before any application integration. Do not restart completed early or late datebooks. Keep applicability distinct from the seven evidence statuses. No app integration, save/localStorage changes, merge or deployment was made in this checkpoint. Targeted regression assertions were added; the full smoke suite was not run on this research branch.


## Latest early-calendar research checkpoint — 2026-12-02

- Active branch: `research/full-game-database-foundation`; latest commit after this checkpoint is recorded in the Git handoff below. Re-fetch the branch before continuing.
- Added research-only `data/early-calendar-research.js` with April 11–30 and May 1–22 date records (42 dates). It is not loaded by the application. It preserves story restrictions and candidate source lists, and reuses canonical quest/answer/job/book owners.
- The audit derives all 306 route-inclusive dates from `data/calendar-date-universe.js` and enumerates 306 × 13 = 3,978 cells. Existing 192 dates / 2,496 classifications remain present; 42 early dates add 546 cells; the 72 late-game dates / 936 cells are fully classified; no late-game cell remains `not_researched`.
- Early batch: 546 cells; 462 not researched, 47 indexed/unverified, 25 source-cross-checked, 6 conditional, 6 conflicts, zero verified no-entry. Applicability is a separate field. No empty record was converted to verified absence.
- Preserve source disagreements: May 4 Phone2 vs Special Invite; May 8 Chariot phone timing; Quest 16 May 18 vs May 20. The May 19 dungeon start is conditional on story prerequisites; May 21 evening depends on whether the bathhouse has been cleared.
- Existing May 23–31, June and July work was not restarted. PR #87 remains a separate open draft on `research/june-july-playthrough-readiness`; do not update its branch accidentally. No merge/deploy/app integration/save change.


## Historical full-game calendar handoff (pre August–November category research) — 2026-12-02

- Research branch: `research/full-game-database-foundation`. Pre-handoff documentation head: `50d1405a865c6451209f0653dd176034e7d78976`; this handoff update creates a newer commit, so re-fetch the branch ref before any next work. Re-fetch PR #87 independently.
- Full route-inclusive grid: **306 dates × 13 categories = 3,978 cells**. Original May 23–November 30 baseline: 192 dates / 2,496 cells, preserved exactly. Early April 11–May 22 batch: 42 dates / 546 cells. Late December–March batch: 72 dates / 936 cells, fully classified with zero late `not_researched` cells.
- Full status totals: **2,172 not researched; 107 indexed/unverified; 1,208 verified no-entry; 143 conditional; 92 source conflicts; 12 save-dependent; 244 source-cross-checked**.
- Late 936-cell totals: **676 verified no-entry; 135 cross-checked; 81 conditional; 38 indexed/unverified; 3 conflicts; 3 save-dependent**. Early 546-cell totals: 462 not researched, 47 indexed/unverified, 25 cross-checked, 6 conditional, 6 conflicts. Original 2,496 baseline totals: **1,710 / 22 / 532 / 56 / 83 / 9 / 84** in that same status order. The 2,172 remaining unknowns belong to the early and preserved May–November blocks, not the late-game block.
- Research-only files: `data/calendar-date-universe.js`, `data/early-calendar-research.js`, `data/late-calendar-research.js`. The late file derives its 72 date labels from the canonical date universe and fixed-skip intervals. It reuses canonical `data/daily-life.js` school answers and the existing Books list rather than duplicating answer/book payloads. None of these three research files is loaded by the application.
- Late category highlights: 72 date-specific walkthrough references; 26 fusion forecasts; 20 dated classroom/cooking answer records plus 52 source-scoped no-entry dates; no new book acquisitions after November 1; date-specific day/night Social Link candidates, 6 Study markers, Ride/Junes and special-event candidates; external job-shift candidates gated by weekday, slot and weather; dated Tanaka offers; invitations and missables with explicit conditions. February 10 is the final exam day but has no selectable answer row.
- Source-scoped no-entry definitions remain narrow: no new book acquisition; no forecast listed; no dated classroom/cooking prompt; no phone-call invitation; no ordinary Day Off Invite; no dated stock-change event; no external shift under the weekday/slot/weather schedule; no specific activity in the consulted index. These do not imply that reading owned books, generic study, normal shop inventory, at-home work or ordinary Social Link rank-ups are unavailable.
- Preserve source conflicts: early-clear destination Dec 23 versus Dec 24; Marie Aeon Rank 10 must be completed before Dec 24 per Quest Compendium; conservative Christmas cutoff Dec 22 versus absolute dungeon deadline Dec 24; Tanaka Jan 8 resource-table date versus Jan 10 accessible broadcast; Valentine's invitation trigger Feb 13 versus Feb 14. The guidebook-derived Golden Calendar is marked as needing research and has inconsistent weekday labels in some answer rows. TenSquare3 pages are XBSX-labelled shared Golden references, not direct Switch captures. Quest Compendium job facts are unchecked. Neoseeker is indexed-only; Zoel's GameFAQs guide is Vita-authored despite its PS4 listing.
- January 4/6 remain reached story-occupied dates; January 9 remains the return/story date; ordinary schedules resume January 10. Fixed skips remain December 27–30, January 5, January 7–8 and February 16–March 18. March 19 is packing/departure; March 20 is the final playable day. Ending/epilogue details remain internal.
- Targeted runtime validation passed for 306 unique labels, 39 excluded fixed skips, 546 early cells, the preserved 2,496 baseline, all 936 late cells, 3,978 total cells, canonical school/book reuse, date applicability, route conditionality, sampled Social Link candidates, job shift gates and the retained source conflicts. `tests/smoke.cjs` parses and contains 772 assertions. The full smoke suite was not run on this research branch; the workflow does not trigger on `research/**`.
- PR #87 remains separate, **open, draft and unmerged** on `research/june-july-playthrough-readiness`. Re-fetched actual PR head: `2ae3d8c364da6d37dbdf3c5443de6166e58dfb9b`; base main: `ca64427297587d06be27d28c07a8838448b66063`. Latest recorded run #46925253108 failed **809/812** on the older run head `338ea6ff6eb08c3295f315944c7e047d402c988e`, with three June/July assertions: June 25 Tutor-shift condition; July 17–31 independent event-anchor evidence; and July story-blocked external shifts. The current PR head `2ae3d8c` has no status entries / no workflow run yet. This historical CI failure is on PR #87, not the full-game research branch. Do not merge, deploy or rewrite PR #87 without explicit permission.
- Compare against main at the pre-handoff documentation checkpoint: 346 commits ahead, 0 behind; 16 changed files. No `app/` modules or `index.html` changed in this research branch update. GitHub Pages remains the only hosting target; no Netlify work.
- Next: review the 2,172 remaining early/baseline `not_researched` cells in coherent date/category batches, preserving the 2,496 existing classifications and all source boundaries. Do not start broad application integration, alter localStorage/save defaults, merge or deploy without explicit approval.


## Late-game calendar completion and provenance reconciliation — 2026-12-02

- Re-fetched the live branch and PR #87. Current work remains on `research/full-game-database-foundation`; PR #87 remains open, draft and unmerged on its separate June–July branch. No merge or deployment.
- The 72 late-game dates / 936 cells are fully classified. Late status totals: 676 verified no-entry, 135 source-cross-checked, 81 conditional, 38 indexed/unverified, 3 source conflicts and 3 save-dependent; zero not-researched cells.
- Recomputed full grid: **2,172 not researched; 107 indexed/unverified; 1,208 verified no-entry; 143 conditional; 92 source conflicts; 12 save-dependent; 244 source-cross-checked**. Preserved May 23–November 30 baseline: **1,710 / 22 / 532 / 56 / 83 / 9 / 84**. The 2,172 unknown cells are in the early and original May–November blocks.
- Corrected the late-game provenance registry: canonical TenSquare source IDs replace stale aliases; book and school-answer references reuse their existing canonical IDs; the Vita GameFAQs Activities reference is registered; duplicate `goldenCalendar` row removed. All late category/helper source IDs now resolve against a unique `SOURCES.md` registry entry.
- Targeted runtime checks pass for 306 unique route-inclusive dates, 42 early dates / 546 cells, 72 late dates / 936 cells, all 3,978 cells, 39 fixed skipped labels, preserved 2,496 baseline counts, December/January/February conflicts and source-ID integrity. All research data and smoke-test JavaScript parse. The full mocked-DOM smoke suite was not run because the checked-in workflow does not trigger on `research/**`; do not claim a CI pass.
- Next: continue with the 2,172 remaining early and May–November not-researched cells in coherent batches. Do not restart the completed late datebook or the early 42-date batch. Preserve source conflicts, platform caveats and the no-empty-record-equals-absence rule.

- The research data and targeted runtime checks were verified at code/data head `f12c1949eb2f4b516a347d9cd3b22c49b2033bc3`; this final AI handoff synchronization is documentation-only. Re-fetch the branch ref for the exact next-chat starting commit.


## 2026-12-02 — August fusion forecast batch completed

- Completed August 1–31 `fusionForecast` in `data/calendar-coverage-audit.js`: 16 source-cross-checked, 2 source conflicts, 13 source-scoped no-entry, 0 not researched.
- Preserve August 2 (SAMURAI reports stats increase + skill change; Golden Calendar and TenSquare3 report skill change only) and August 6 (SAMURAI says Null Exhaust; Golden Calendar and TenSquare3 say Null Enervate). August 29 is in SAMURAI and Golden Calendar but omitted from TenSquare3; omission is not absence evidence.
- Full grid: 2,141 not researched, 107 indexed/unverified, 1,221 verified no-entry, 143 conditional, 94 conflicts, 12 save-dependent, 260 cross-checked. Fusion forecast: 137 not researched.
- Source ledger now registers `samuraiAugust`; existing `goldenCalendar` and `tenSquareFusionForecast` entries are reused. All claims remain guide-based; no direct Switch capture.
- Continue in bounded month/category batches. Do not restart the early or late datebooks, rewrite completed classifications, create duplicate canonical domains, integrate into the app, change saves/localStorage, merge PR #87 or deploy. Re-fetch branch and PR before the next batch.


## 2026-12-02 — August–September fusion forecast completion

- August and September are complete for `fusionForecast`: 61/61 cells; 34 source-cross-checked, 2 August source conflicts, 25 source-scoped no-entry, zero not researched.
- September's 18 positive dates match between `goldenCalendar` and `tenSquareFusionForecast`; 12 dates are omitted from both complete tables. September 21's Golden Calendar typo (“Stats increas”) is noted; TenSquare3 supplies the full stats-increase effect.
- Full grid: 2,111 not researched, 107 indexed/unverified, 1,233 verified no-entry, 143 conditional, 94 source conflicts, 12 save-dependent, 278 source-cross-checked. Fusion forecast category: 107 not researched.
- Keep the August 2 effect-scope and August 6 Null Exhaust/Null Enervate conflicts unresolved. All evidence is guide-based; no direct Switch observation.
- Next: continue with the largest remaining gaps (walkthrough references, study activities, classroom/cooking, evening hangouts and optional outings), prioritizing August–November while preserving existing classifications. Re-fetch branch and PR #87 before editing. Do not integrate, change save/localStorage, merge or deploy.


## 2026-12-02 — September classroom/cooking audit completed

- September `classroomCooking`: 30/30 classified; 7 source-cross-checked, 3 conditional, 20 source-scoped no-entry.
- Reuse canonical `data/daily-life.js` answer/lunch records. No duplicate data catalogue.
- Keep September 21 Vichyssoise, September 26 Marinated Spinach and September 29 Tonkatsu conditional on the Secret Laboratory / Naoto-rescue progression gate.
- The batch upgraded 10 existing indexed/unverified cells and classified 20 previously unresearched cells. Full grid: 2,091 not researched, 97 indexed/unverified, 1,253 verified no-entry, 146 conditional, 94 conflicts, 12 save-dependent, 285 cross-checked. Classroom/cooking not researched: 144.
- All evidence is guide-based; Neoseeker direct access remains limited, TenSquare3 is XBSX-labelled and Golden Calendar is guidebook-derived. No direct Switch observation.
- Next: continue the largest remaining category/month gaps. Preserve existing datebooks and completed batches. Re-fetch branch and PR #87. Do not integrate, change saves/localStorage, merge or deploy.


### Regression test update — 2026-12-02

- `tests/smoke.cjs` now contains 778 `check()` assertions (previously 772). Updated the expected full-grid and May–November baseline totals after the August–September audit changes; added four checks for August forecast totals/conflicts, September forecast totals and September classroom/cooking prerequisites.
- Full smoke suite was not run. Existing workflow triggers only `main` and `feat/**`, so this `research/**` branch does not automatically trigger it. Targeted syntax validation and the 91 forecast + 30 classroom/cooking audit-row integration check passed. Run the full 778-check suite at the next appropriate milestone, not after every documentation edit.


## 2026-12-02 — October–November fusion forecast completion

- October `fusionForecast`: 31/31 classified (14 cross-checked, 17 source-scoped no-entry).
- November `fusionForecast`: 30/30 classified (15 cross-checked, 15 source-scoped no-entry).
- August–November combined: 122/122 cells, 63 source-cross-checked, 2 unresolved August source conflicts, 57 source-scoped no-entry. Fusion forecast not-researched: 46.
- Golden Calendar and TenSquare3 agree on all 29 positive October/November date/effect rows. Keep weekday metadata errors explicit: Oct 16, Oct 23, Nov 13 and Nov 20 are labelled Monday by both tables but are Sundays. Do not turn those into date/effect conflicts.
- Full grid: 2,030 not researched, 97 indexed/unverified, 1,285 verified no-entry, 146 conditional, 94 conflicts, 12 save-dependent, 314 cross-checked.
- `tests/smoke.cjs` now has 778 checks after adding October/November forecast regression assertions and updating aggregate expectations. Full suite not run; workflow excludes `research/**`. Run at the next appropriate milestone.


## Next research priorities after the August–November batches — 2026-12-02

Updated remaining `not_researched` category gaps:

| Category | Remaining |
|---|---:|
| Walkthrough references | 70 |
| Study activities | 66 |
| Fusion forecasts | 46 |
| Classroom/cooking | 144 |
| Evening hangouts | 164 |
| Optional outings | 164 |

August–November walkthrough-reference cells are indexed but still require exhaustive candidate-list reconciliation. August–November study activities are classified with special study events kept separate from ordinary solo study. Do not repeat the completed fusion-forecast or September classroom/cooking batches. Current full-grid unknowns: 1,786/3,978.


## August–November walkthrough and study research update — 2026-12-02

- Walkthrough references: 122/122 date sections indexed; 122 remain indexed_unverified pending independent candidate-by-candidate matching. Preserve separate daytime/nighttime candidate lists and the Neoseeker/TenSquare/Golden Calendar platform/source caveats.
- Study activities: 122/122 classified (12 conditional, two source-cross-checked, 108 source-scoped no-special-study). August summer school and Nanako homework remain conditional; October 12–13 Social Link Study sessions are cross-checked. A no-special-study entry never means ordinary solo studying is unavailable.
- Full grid: 1,786 not researched, 219 indexed/unverified, 1,393 verified no-entry, 158 conditional, 94 conflicts, 12 save-dependent, 316 cross-checked.
- Remaining gaps: walkthrough references 70; study activities 66; evening hangouts 164; optional outings 164; classroom/cooking 144; fusion forecasts 46.
- The full smoke suite has not been run. Targeted validation and syntax checks are the appropriate gate for this batch; run the full suite at the next research milestone.


## Full-game social activity evidence handling — 2026-12-02

- Study audits classify special Social Link/group Study events only. A no-special-study finding never means ordinary solo desk study is unavailable.
- Keep ordinary day/night Social Link candidate lists separate from optional evening hangouts. Optional hangouts consume the evening slot and may require prior hangouts, rank/romance states or route choices.
- Keep Day Off Invites index dates, phone-call triggers, accepted outings and movie/scooter outing dates as distinct records. An invitation index does not prove the call trigger or acceptance.
- A one-route walkthrough is not an exhaustive availability matrix. Candidate lists remain candidates until independently reconciled by date and time slot.
- Preserve the known runtime aggregate mismatch. Do not update aggregate counts or weaken smoke assertions merely to make the totals appear consistent.

## 2026-12-02 — Current continuation state

Read the current branch and PR state before making changes. Research branch: `research/full-game-database-foundation`. This pass has corrected the generic-source walkthrough fallback and expanded optional activity evidence. Current full-grid totals: 1,417 not researched; 435 indexed/unverified; 1,504 verified no-entry; 166 conditional; 100 conflicts; 12 save-dependent; 344 source-cross-checked (3,978 total).

Important evidence distinctions:
- General datebook `sources` / `verification.sources` are provenance, not a date-specific walkthrough reference.
- Neoseeker daytime and nighttime pools are candidates, not guaranteed appearances. A TenSquare3 selected route does not refute candidates it does not choose.
- Optional evening hangouts are not ordinary nighttime Social Link rank-ups.
- Day Off Invites, incoming phone invitations, direct asks, text/movie prompts, accepted-invite phone follow-ups, movie outing dates, scooter ride candidates and Nanako-visit follow-ups remain separate.
- An invitation trigger does not mean the player received or accepted it; never display an outing as available without the relevant invite/acceptance state.
- Scooter candidates consume daytime and are route/availability candidates, not completed rides. Keep the June 8/9 license-date conflict.

The August–November hangout index contains 267 per-link sequence candidates across 12 Social Links and 75 unique dates; the separate 21-date one-route schedule is preserved. The Neoseeker scooter audit contains 46 party-member ride candidates; five match the TenSquare3 route example. Four movie invitation triggers and seven movie outing route dates are indexed. Thirty-four walkthrough sample comparisons are partial only; the 16 Adachi checks remain targeted only. The 70-date walkthrough reconciliation is not complete.

Continue research-first. Do not broadly integrate into Daily Plans until the evidence foundation and smoke suite are reconciled. No localStorage/save-schema/default changes, no merge/deploy/live-site change, GitHub Pages only, never Netlify, and do not modify PR #87. Always finish substantial Inaba Log work with a fresh continuation prompt.


## 2026-12-02 — Early-calendar evening hangout candidate extraction

- Re-fetched `research/full-game-database-foundation`: current branch head at start of this pass was `a3a3b9e7eb3355f2db9e79f2a101a50a782722b6`. PR #87 was re-fetched and remains open, draft, unmerged, and on its separate `research/june-july-playthrough-readiness` branch at `2ae3d8c364da6d37dbdf3c5443de6166e58dfb9b`. Do not modify PR #87.
- Added research-only `data/early-calendar-evening-hangouts.js` with 18 unique early-calendar candidate dates across eight character/route records from TenSquare3's per-Social-Link Optional Events table. Sequence prerequisites, Kou's rank condition, Yumi's relationship condition and evening slot are retained.
- This does not complete the early hangout audit: no negative findings are inferred for dates without candidates, and no full-game per-link coverage is claimed. The dataset is not application-loaded and does not alter 3,978-cell totals.
- Source is XBSX-labelled shared Golden reference; no direct North American Switch capture. The source table distinguishes optional Evening Hangout rows from other optional event types.
- Next: continue extracting the remaining per-link early/late candidate groups; then reconcile the full candidate dates against the calendar's evening-slot restrictions and independent date-specific sources. Continue the 70-date walkthrough backlog and the separate invitation/outings audits. Do not restart completed data, integrate broadly, change save/localStorage behavior, modify PR #87, merge, deploy or use Netlify.



## Verification follow-up — 2026-12-02 / 2026-12-03 UTC

- The full smoke suite ran on research commit `d3cbad50a6e96147af95383a5782ce21ad892d38`: **893/893 passed**, zero failures (GitHub Actions run #1516, ID `47005272328`). The output also confirmed the unchanged full-grid totals: 1,417 / 435 / 1,504 / 166 / 100 / 12 / 344 (3,978 total).
- The three new early-hangout regression checks passed, covering 18 unique candidate dates / eight character-route groups, sequence and route gates, evening-slot and source provenance, and candidate-only semantics.
- Branch head at verification: `d3cbad50a6e96147af95383a5782ce21ad892d38`. PR #87 re-fetched: still open, draft, unmerged on separate branch `research/june-july-playthrough-readiness`, head `2ae3d8c364da6d37dbdf3c5443de6166e58dfb9b`. No PR modification, merge, deployment or live-site change.
- This is a partial research milestone only. Early-game hangout negative findings, December–February and remaining per-link groups, the 70-date walkthrough reconciliation, full-game optional outing audit and remaining calendar-system gaps are still open. Do not call the full-game audit complete.

## Late-calendar evening-hangout research checkpoint — 2026-12-02

Added `data/late-calendar-evening-hangouts.js` after re-fetching the research branch at `edd788701ec021e4d4dbf06aab0ab7b564185ecf`. It extracts TenSquare3 positive optional evening-hangout candidates for December 2011, January 2012 and February 2012 across 12 Social Link/route records. Previous-event sequences, route variants, rank and romance gates are retained. The index remains research-only, `indexed_unverified`, conditional and explicitly non-exhaustive. The raw Strength date `03/01` is kept as an unresolved source anomaly, not normalized. This addition does not classify unlisted dates or change the 3,978-cell grid.

The test suite was extended with three regression assertions for route coverage, sequence/relationship gates and the malformed-date boundary. The latest code/data commit must be checked against GitHub Actions before claiming a passing result. PR #87 remains separate and untouched; no merge or deployment is authorized.


## Historical research branch checkpoint — 2026-12-03 (late-hangout index)

- Branch `research/full-game-database-foundation` exact head: `3932bbc39d34b2ec172b14839d06b2c24fa5ce55`.
- Full GitHub Actions smoke run #1526 [47005929886](https://github.com/smudge3000/p0gger0n1/actions/runs/47005929886) passed **896/896** on that exact head.
- Added `data/late-calendar-evening-hangouts.js`: 41 unique December 2011–February 2012 candidate dates across 12 positive-candidate link/route records. It remains research-only and non-exhaustive; the raw Strength `03/01` date remains unresolved.
- The full 3,978-cell totals remain **1,417 / 435 / 1,504 / 166 / 100 / 12 / 344**. The full date/category status counts are appended below and should be used instead of the obsolete shorthand 70-date walkthrough backlog.
- PR #87 remains open, draft, unmerged and untouched at `2ae3d8c364da6d37dbdf3c5443de6166e58dfb9b`. No merge, deployment, live-site change, application integration or save/localStorage change occurred.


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


## Historical handoff checkpoint — 2026-12-03 (pre-July closure)

- Research branch: `research/full-game-database-foundation`.
- Latest tested code/data commit: `64245b5d62238f85a9c32b7c23b0f580fe1ce33d`.
- GitHub Actions smoke run #1538 [47006391642](https://github.com/smudge3000/p0gger0n1/actions/runs/47006391642) passed **899/899** on that exact code/data commit. The full-grid totals remained 1,417 / 435 / 1,504 / 166 / 100 / 12 / 344 (3,978 cells).
- Latest data additions: `data/early-calendar-evening-hangouts.js` (18 early candidate dates) and `data/late-calendar-evening-hangouts.js` (41 December–February candidate dates, 12 positive-candidate link/route records). Both remain research-only, indexed/unverified, conditional and non-exhaustive.
- Late hangout gate corrections: only explicit source “See Previous Hangout” conditions become `requiresPreviousEvent`; relationship/rank-only variants are not inferred as sequences. Yumi's December 16 platonic and romance variants are separate. Chie's January 25/29 entry is retained. Ai's December 20 rank variants, Naoto's December 17/21 row and Kou's December 19 skip-December-12 condition are not mislabeled as previous-event requirements. The Strength raw `03/01` remains unresolved and unnormalized.
- Recalculated walkthrough-reference category: 51 not researched, 164 indexed/unverified, 3 conflicts, 88 source-cross-checked. The 34 partial comparisons and 16 Adachi checks remain separate and do not certify whole-date candidate rosters.
- Other major gaps remain: evening hangouts 42 not researched / 100 indexed / 20 conflicts; optional outings 111 not researched / 54 indexed / 5 conflicts; phone invitations 148 not researched; Day Off Invites 155 not researched; invitation triggers 147 not researched. Full category counts are in `FULL_GAME_RESEARCH_DATABASE.md` and `REPOSITORY_COVERAGE_AUDIT.md`.
- PR #87 remains open, draft, unmerged and untouched on its separate branch at `2ae3d8c364da6d37dbdf3c5443de6166e58dfb9b`. No merge, deployment, live-site change, app integration, localStorage change or save-schema change occurred. GitHub Pages only; never Netlify.

Next work: finish the full date-by-date evening-hangout negative/positive audit, then reconcile the 306-date walkthrough candidate roster (day/night separately), then finish full-game phone invitation / Day Off Invite / movie / scooter / accepted-outing triggers and acceptance. Continue remaining classroom, book, job, shop, fusion, quest, missable and reward gaps. Do not treat candidate-only indexes or selected walkthrough routes as exhaustive.


## Latest research checkpoint — 2026-12-03

- Re-fetched the branch and PR before changes. Branch began at `1377597cc52a8f626a50ce0817db5fd8a650a239`; PR #87 remained open/draft/unmerged and untouched.
- Latest Actions run at start: #1540 passed on that exact branch commit.
- Added `data/social-activities-breakdown-audit.js`: eight same-guide early hangout cross-section matches and four January movie/bike outing candidates. This is selected-route same-guide corroboration, not independent-source or acceptance verification.
- Added three regression assertions. Research-only; no application loading or save changes.
- Full-game date matrix remains unchanged pending date-complete audits. Existing 3,978-cell status totals are preserved.
- Next: use the consolidated activity list to target unresolved early and late outing cells, then audit the invitation trigger/receipt/acceptance chain separately. Continue the date-by-date hangout and walkthrough reconciliations; do not promote candidate-only rows to verified coverage.


## Early hangout and January outing audit checkpoint — 2026-12-03

- Added `data/early-hangout-and-january-outing-date-audit.js`.
- Audited all 18 early April/May per-link candidate dates (39 candidate rows) against the separate Golden Calendar night-availability matrix, the April/May SAMURAI GAMERS summaries and search-indexed Neoseeker day/night candidate rosters. Neoseeker rosters include the per-link candidate character(s) on 14 dates; April 22 is daytime-only for Yosuke, May 24's selected route lists only Dojima at night, April 29 is story-restricted, and May 1's selected route enters the TV and consumes the evening. Keep regular Night Meetings distinct from optional Evening Hangouts; selected-route omissions are not negative findings.
- Matrix comparison: six dates support all candidate evening slots; May 29 is conditional; May 20 and May 27 have mixed evidence; nine dates retain matrix omission/daytime/story-slot discrepancies. Do not call these exact optional scenes verified. The Golden Calendar is Japanese-guidebook-derived and warns of date/availability inaccuracies and conditions.
- The eight consolidated TenSquare3 cross-section matches remain same-guide evidence, not independent confirmation.
- January 14/21 Yukiko and January 31 Rise scooter-ride availability are listed by the GameFAQs RagingTasmanian page indexed under Switch, although its guide body identifies itself as Vita; do not describe this as direct Switch capture. January 30 Movie: Naoto and January 31 Hot Spring: Rise are also listed in an independent PS Vita speedrun guide. TenSquare3's detailed January route performs the January 30 Obatar movie outing and offers Rise's Hot Springs activity on January 31. The date/character evidence is cross-checked; invitation trigger, receipt and acceptance mechanics remain unknown. Do not conflate a selected-route outing action with an inbound invitation.
- The documentation-only Actions run associated with the supplied `960f2ae...` commit failed 901/902 because the README overview repeated two unconfirmed character names. README wording has been neutralized; verify the next smoke run before calling the branch green.
- The 3,978-cell status matrix remains unchanged: 1,417 / 435 / 1,504 / 166 / 100 / 12 / 344. The new audit is research-only and not app-loaded.
- No PR #87 change, merge, deployment, live-site change, app integration, localStorage change or save-schema change occurred.

Next: verify the fresh Actions run; continue resolving the nine early matrix discrepancies without converting omissions into negative findings; research the January 30 movie invitation chain; then continue December–February hangout reconciliation and the 306-date walkthrough/category backlog.
- Added `data/february-final-evening-hangouts-audit.js`: February 1/2 final evening choices are split into two groups of three in TenSquare3's detailed daily walkthrough and consolidated breakdown. Same-guide cross-section only; relationship variants and save/reload note preserved; not merged with ordinary per-link Optional Events candidates.
- The Strength `03/01` source anomaly remains unresolved. The 41-date late-game per-link audit is not complete; continue reconciling each December–February candidate date against daily walkthroughs and independent evidence.

## January 14/21 Yukiko independent gameplay evidence — 2026-12-02

- A separate PS4 gameplay recording shows the completed Yukiko Hot Springs outing on Jan 14 (00:37:33) and Jan 21 (01:53:49). Dataset records now store this in `independentGameplayEvidence`, separate from the Switch-indexed/Vita-body guide's availability statement and the source-route completion fields.
- This is not Switch verification. No inbound trigger, message receipt or acceptance mechanic is established. Do not invent a phone/text trigger or promote any unrelated date-category status. The 3,978-cell totals remain unchanged.


## Current research checkpoint — early hangout discrepancies (2026-12-02)

Latest research branch checkpoint: `d9442a70ef651c60af117f99d1a5de147aa68ba4`.

Read `data/early-hangout-discrepancy-followup.js` alongside the original early hangout datasets. The supplement preserves all original candidate rows and records:
- April 22 Yosuke: slot supported, optional scene not independently demonstrated.
- April 29 Yosuke: unresolved conflict with story-restricted evening guides.
- May 1 Chie: independently shown in two gameplay recordings; TV exploration is a separate competing daytime activity that consumes the evening in the selected Neoseeker route.
- May 20/27 Sun: Ayane and Yumi are mutually exclusive routes; Yumi's rank condition conflicts between sources.
- May 24 Yosuke A/B and Ai A remain separate; Yosuke B explicitly requires the previous hangout.

No invitation trigger/receipt/acceptance has been established. No 3,978-cell aggregate counts changed. Prioritize remaining evidence gaps and then continue chronologically through the full year. Defer routine smoke tests until a sensible checkpoint; do not merge/deploy or modify PR #87.


## Current research checkpoint — January outing and early discrepancy follow-up (2026-12-02)

Branch: `research/full-game-database-foundation`. Latest known prior checkpoint was `719e0b0913bc7ba84d5265873c4519f4934b73c5`; the January evidence supplement was added in commit `ea92dcfa49750098205726244a107afb07d3cedc`.

Read `data/january-outing-evidence-followup.js` alongside `data/early-hangout-and-january-outing-date-audit.js`:
- January 30 Naoto / Obatar: supported by TenSquare3 daily and consolidated references plus an independent Vita checklist; a Steam completionist route puts a different movie character/date, so preserve the route conflict.
- January 31 Rise / Hot Springs: supported by TenSquare3 activity list/route option and Vita checklist. Do not merge this with the movie activity.
- January invitation trigger, message receipt and acceptance remain not established; no direct Switch capture.
- April 22: new 6HourGaming video documents Yosuke's daytime Rank 3 and evening study, not the optional evening scene.
- April 29: early dungeon-clear effect remains unknown.
- May 27: Yumi is in a selected route, not direct gameplay footage; rank-condition conflict remains.
- May 24: direct scene evidence still missing; preserve Yosuke B's explicit `See Previous Hangout` condition.

Do not change the 3,978-cell aggregate. Continue chronologically across all remaining categories, reusing June/July work. Defer routine smoke tests; no merge/deploy; leave PR #87 untouched.


## Additional August source reconciliation — December 2, 2026

Added `data/august-invitation-crosscheck.js` and documented it in SOURCES.md / ROADMAP.md. It compares the Persona 4 Wiki August month calendar with TenSquare3's XBSX-labelled Optional Events table for August 5 Naoki, August 8 Ai, August 10 Kou and Nanako, August 21's distinct phone/day-off invite systems, and the August 23–29 Nanako homework sequence. Treat the August 23 homework invite as the initial decision; the subsequent dated homework nights are separate events. The source page's platform is unspecified, so do not call it Switch verification. No aggregate totals changed.

## Latest research checkpoint — September/October outing and invitation follow-up (2026-12-02)

The research-only dataset was first added at `920fbda64323503d1d6e13f75cd43ea40d418446` and expanded with the October movie-date conflict at `369b37c152b6f521696cf50d0a1e76aca77e0b4e`. The documentation updates in this sequence were committed through `3bc2f20b33038f3ddcd5339a154507296dad7aeb`; refresh the branch head before the next write.

New file: `data/september-october-evidence-followup.js`. It adds six date-level records: September 23 Kanji scooter candidate, September 24 Yukiko scooter candidate, September 25 Ai invitation, October 1 Kanji movie-date conflict, October 1 Chie call trigger, and October 2 conditional Chie outing follow-up. It preserves the distinction between the original call and TenSquare3's separate October 2 phone-call/point-award row.

Important source-quality finding: GameFAQs platform URL labels are not sufficient platform provenance. The RagingTasmanian URL is listed under Switch but its guide body explicitly says VITA; the Zoel URL is listed under PS4 but its guide body says VITA and notes PS2-derived content. Do not describe either as direct Switch/PS4 capture. Neoseeker excerpt pages are indexed-only in this pass; TenSquare3 is XBSX-labelled shared Golden evidence.

No full-grid statuses or aggregate totals were changed. Do not treat this supplemental dataset as a date/category reclassification.

Follow-up refinement: the dataset now also records the October 1 Kanji movie-text versus October 12 TenSquare3 movie-index discrepancy. This is an unresolved date conflict; the October film catalogue does not resolve the outing date. Latest data-file commit: `369b37c152b6f521696cf50d0a1e76aca77e0b4e`.


## October full-calendar evidence follow-up — December 2, 2026

Added `data/october-full-calendar-evidence-followup.js` and documented the evidence in SOURCES.md / ROADMAP.md. It cross-references October invitations and their separate trigger/follow-up stages, study rows, exam-result tiers, fixed festival/holiday restrictions, quest date disagreements and the October 31 quest/progression reminders. The TenSquare3 October per-link optional-event index was reviewed as metadata only.

**Standing spoiler constraint:** do not describe hangout scenes, dialogue, interactions, narrative outcomes or event summaries in chat or research handoffs. Keep hangout research limited to dates, candidate availability, prerequisites, rank/relationship/sequence conditions, invitation states, evidence provenance and unresolved conflicts. This applies to evening hangouts, Day Off Invites, phone invitations, scooter outings and late-game evening groups. The user considers hangout details major spoilers.

October remains incomplete across the 13-category date-level matrix. Books, jobs, shop stock, complete scooter/outing coverage and full Social Link progression remain open. The October 1/12 movie conflict, October quest date disagreements and October 12/13 study rows remain unresolved. No 3,978-cell aggregate status changed. Continue October chronologically before November onward; do not switch to implementation, tests, deployment, merge or PR #87 changes. GitHub Pages only; never Netlify.


## October category cross-check — December 2, 2026

Added `data/october-category-crosscheck.js` to supplement the October full-calendar evidence follow-up. It cross-checks Tanaka broadcasts, the October 9 Farewell to Man acquisition, weekday-derived job-shift candidate dates, three guide-listed ride dates and existing fusion forecast date reuse. The October 2 Tanaka item-label disagreement and October 30 single-source stock listing remain unresolved. Job and ride dates are candidates subject to weather, story, stat, job-acceptance and invitation conditions. No aggregate classification changed.


## October quest and school evidence audit — December 2, 2026

Added `data/october-quest-and-school-evidence-audit.js`. It records Quest 46–53 date/prerequisite/reward comparisons, October classroom answers and midterm answers, and the October 9 Farewell to Man acquisition. Key unresolved quest conflicts: Quest 46 September 28 versus October 12 repeat mention; Quests 48–50 October 8 versus October 12+; Quests 51–52 October 9 versus October 13+; Quest 47's date and reward label; Quest 52's Quest 28 versus Quest 36 prerequisite. Quest 53 is dated October 31, with an additional Quest 43 gate in one source. RPG Site and VGKAMI cross-list classroom/midterm answers. The Farewell to Man source is explicitly a Vita guide. October is still incomplete; no grid status changed. Hangout research remains metadata-only and must never include scene details.


### October Social Link / books / jobs follow-up — 2026-12-02

- New file: `data/october-social-link-books-jobs-evidence-audit.js`.
- Adachi October candidates cross-check on Oct 6, 12, 21, 24 and 26 (Vita GameFAQs Social Links guide + RPG Site); candidate availability is not a guaranteed rank-up.
- Automatic/selected-route rank metadata: Fool Oct 6; Star Oct 7, Oct 11 and Oct 30; Aeon selected-route Oct 13; Emperor selected-route Oct 20. Do not add narrative details.
- Fortune activation discrepancy remains: GameFAQs Vita guide first day Oct 21 with Courage Heroic + Knowledge Sage and Man in Black prerequisite; Golden calendar says unlock Oct 22.
- Selected-route book reading records: Who Am I? Oct 2–3; Catching Bugs Oct 7; Home Gardening Oct 9–10. Farewell to Man is listed as a ¥1,200 acquisition Oct 9 in the Vita item list; the Oct 12 walkthrough book entry is ambiguous and must not overwrite the acquisition record.
- Job weekday/weather candidates are not confirmed shifts. Check accepted job, stat prerequisite, exact free-time slot, weather and story restrictions. Quest Compendium currently says 0/9 facts confirmed; keep it low confidence.
- October remains incomplete; no aggregate statuses changed. Continue date-by-date reconciliation. Hangout content remains metadata-only.



### October date-level reconciliation follow-up — 2026-12-02

- New file: `data/october-date-level-reconciliation-followup.js`.
- The October Golden-calendar availability matrix has been transcribed with raw labels and explicit caveats. Day, Night, Varies, Ride, Study, Phone1, Phone2, Junes and Special are separate metadata states; empty cells are not proof of absence. No hangout content is included.
- Rank metadata remains: Fool 8 automatic Oct 6; Star 6/7/8 automatic Oct 7/11/30; Aeon 9 selected-route Oct 13; Emperor 7 selected-route Oct 20. Fortune activation remains disputed: Oct 21 in Vita guide versus Oct 22 in Golden calendar and TenSquare3 guide. Adachi candidate dates remain Oct 6, 12, 21, 24, 26.
- Farewell to Man has a three-way date conflict: Oct 9 Vita Item List, Oct 10 Golden item page, Oct 12 TenSquare3 Books/October route. Oct 12 bookstore stock marker is not necessarily first availability. Catching Bugs has a 3-chapter count but only an Oct 7 completion marker in the retrieved selected-route excerpt; the earlier session trail is missing.
- Job candidates were filtered against October weekday, weather and free-time slots. Daycare: Oct 3, 21, 31 (Oct 31 conditional on not losing the slot to the Junes fair). Hospital: Oct 6, 7, 12, 13, 21, 26, 27. Tutor: Oct 1, 4, 6, 8, 11, 13, 22, 25, 27. Pub dishwasher: candidate evenings listed in the data file; blocked evening slots excluded. All remain unconfirmed until job acceptance and stat gates are known. Quest Compendium remains 0/9 confirmed.
- Oct 1 Quest 46 Part 2 (Vita) / Part 3 (XBSX guide) wording conflict remains open. Existing Tanaka dates were not duplicated. No aggregate statuses changed.
- Continue October only. Preserve all hangout spoiler restrictions; no narrative descriptions.


## Latest October follow-up (Dec 2)

- Added `data/october-walkthrough-date-audit-followup.js`; branch now includes source coverage audit for Zoel PM7 (all 31 October daily headings) and Hurricanehaon Vita route (explicit headings omit Oct 15, 18 and 19; grouped midterm notes are not evidence of no activity).
- New quest reconciliation: Q48–50 RPG Site Oct 8 vs selected-route/Golden-calendar Oct 12; Q51–52 RPG Site Oct 9 vs selected-route/Golden-calendar Oct 13. Q46 Part 2/Part 3 conflict persists. Q53 Oct 31 requires Q52, reward 3 Super Sonic. Q47 Power Rocks and Q51 Fine Coal share a mutually exclusive Power Castle drop state.
- Fortune: Oct 21 flag and prerequisites vs Oct 22 calendar unlock / selected-route Rank 1. Male Gekkou Uniform: TenSquare3 Oct 20 vs Zoel/Vita checklist Oct 24. Do not resolve silently.
- Oct 24 exam rewards remain rank-dependent. Oct 12 Junes Coveralls/Overalls, Oct 30 Drag Costume/Bath Towel, and Oct 31 Halloween Costume are conditional/source-specific item records.
- Hurricanehaon records Tutor job acceptance on Oct 1 with Understanding Saintly; this is one selected-route state, not proof of confirmed shifts. Previously filtered job dates remain candidates only.
- No hangout narrative content; no 3,978-cell coverage status changed. Continue October only.


## Latest October shop/book/optional metadata follow-up (Dec 2)

- Added `data/october-shop-book-optional-metadata-followup.js` with item-level Tanaka records for Oct 2, 9, 16, 23 and 30.
- Oct 2 Tanaka second bundle: Bread Crumbs x10 in both TenSquare3 resource/daily tables (also Neoseeker indexed excerpt) vs Bait x10 in Megami Tensei Wiki's Tanaka table; store as source-specific label variants, not as two included items.
- Oct 30 Tanaka bundles: Ryugu Stone + Diet Food (¥14,000), or Bead Melon + Scapegoat Eggplant (¥9,800). Still single-source; current Golden Tanaka wiki table lists only Oct 2/9/16/23.
- TenSquare3 Books Date Order and Sofa Order both list Farewell to Man on Oct 12 for ¥1,200 (2 chapters), strengthening but not resolving Oct 9/10/12. Catching Bugs is 3 chapters, ¥1,800, available from June 11; October 7 completion marker still lacks complete session trail.
- Added optional-event metadata only: Oct 2 conditional phone follow-up after accepting earlier invite; Oct 16 phone-call row; sequence-dependent candidate dates Oct 2/7/16/21/23. Oct 12 study roster vs Oct 13 study roster/date conflict preserved. Do not add scene content or conflate trigger, receipt, acceptance and completion.
- Ordinary weapon/armor/accessory shop and Shiroku Pub stock remain unverified. No coverage changes.


## Latest October Social Link and shop follow-up (Dec 3)

- Added `data/october-social-shop-matrix-followup.js`, transcribing the Golden calendar's complete Oct 1–31 availability matrix with literal source markers. Do not interpret blank cells as universal unavailability. Varies/Ride require dungeon clear; Phone1/Phone2 refusal consequences differ; Junes, Study and Special are separate marker types.
- Automatic route ranks remain distinct from general candidate availability: Fool Rank 8 Oct 6; Star Rank 6 Oct 7, Rank 7 Oct 11, Rank 8 Oct 30 in the Vita selected route. These do not form an exhaustive rank-up roster.
- Fortune: Vita guide first day Oct 21; calendar unlock marker Oct 22; Courage Heroic + Knowledge Sage + talk to Man in Black then Naoto. Keep the conflict.
- Calendar special invites: Oct 2 Priestess/Chariot/Emperor/Lovers +10 base points; Oct 16 Magician/Priestess/Chariot/Lovers +10. Phone1 Oct 16, Phone2 Oct 2, conditional phone/ride Oct 23 remain distinct states.
- Oct 12 study markers Priestess/Emperor vs Oct 13 markers Magician/Chariot; TenSquare3 daily and optional-events rosters differ. Preserve source/date/roster distinctions.
- Shiroku Store table's last listed unlock is Aug 13 (Antibiotic Gel, Macca Leaf, Balm of Life); no October unlock is listed. Rain discount is 20%. Daidara unlocks are material-sale-dependent, and Pub trades are gem-dependent; neither can be given a universal dated October inventory from this evidence.
- No coverage totals changed; October remains open.


## Dec 2 research continuation — October optional-event candidates

Latest branch update adds `data/october-optional-event-candidate-followup.js`. Treat it as a positive-only index of TenSquare3 XBSX-labelled optional evening event rows. Preserve sequence A/B requirements, route alternatives, rank/relationship conditions, and the distinction between optional evening events and ordinary rank-up availability. Phone-call bonus rows conditioned on an accepted invite do not establish the trigger, receipt, acceptance or completion. No hangout narrative may be added. Missing rows are unknown, not unavailable. Do not change the coverage ledger from this index. Finish October's remaining categories before moving to November; December remains later in chronological order.


## Dec 2 follow-up — October weekly Social Link rules

New file: `data/october-rank-up-schedule-rules-followup.js`. This is a metadata-only transcription of TenSquare3's general Social Link availability table. Use weekday/weather/investigation/exam restrictions as filters, not as guaranteed candidates. Preserve story/year exceptions, rank-dependent Jester time slots, links without fixed weekly schedules, and the separate Golden calendar matrix. Do not infer exact dates for the Strength/Sun pre-exam restriction; the source does not define its boundary. Do not convert blank calendar cells or source omissions into negative findings. October remains the only active month until its 13-category audit is sufficiently reconciled.


## Dec 3 — October ordinary rank-up date overlay

- Added `data/october-ordinary-rankup-date-overlay.js` with 31 date rows intersecting weekday rules, daytime weather, investigation/exam restrictions and selected-route day/night candidate arrays.
- Preserve the separation between ordinary daytime rank-up candidates, selected walkthrough candidates, night candidates, optional evening events, invitation states and automatic progression.
- Rain rule: Fortune remains eligible; Sun has no separate rain restriction in the TenSquare3 table. Other listed daytime links are filtered on rain.
- Investigation rule is applied only to Magician, Priestess, Emperor, Lovers, Chariot and Fortune, as explicitly listed in the source. Do not extend it to Hanged Man, Moon or Sun.
- Midterms are Oct 14–20; normal daytime candidates are suppressed in the derived overlay. Oct 20's selected-route daytime list conflicts and must remain visible.
- Strength/Sun are provisionally filtered for Oct 7–13 under the pre-exam rule, but the source does not define the exact boundary. Keep it unresolved.
- No hangout narrative. No coverage totals changed. October remains the only active month; do not advance to November until its 13-category audit is sufficiently reconciled.


## Dec 3 — October exam and phone-state corrections

- Corrected `data/october-ordinary-rankup-date-overlay.js`: exam dates are Oct 14, 15 and Oct 17–20. Oct 16 is not an exam date. Oct 20 has an after-school free-action slot; its evening is occupied. Suppress ordinary daytime candidates only on Oct 14, 15 and Oct 17–19.
- Added `data/october-phone-invitation-state-crosscheck.js` for Oct 2 conditional phone bonus, Oct 16 Yosuke invitation, Oct 23 conditional Chie/Rise caller and Ride branches, and Oct 31 Yosuke costume invitation.
- Do not conflate Oct 2 phone-call bonus with the Special Invite marker or the original invitation trigger. Oct 23's Rise Phone1/Phone2 type remains unknown.
- Invitation trigger, receipt, acceptance, availability and completion remain separate. No optional hangout narrative. No coverage totals changed. October remains active; November/December stay queued.


## Dec 3 — October Tanaka date conflict

- Added `data/october-tanaka-date-conflict-followup.js`.
- Same two bundles/prices are listed on Oct 30 by TenSquare3 and other indexed references, but Game8 and AppMedia place them on Oct 31.
- Game8 describes Tanaka as normally Sunday-only, while Oct 31 is a compensatory Monday holiday. Preserve the date discrepancy.
- Supersedes prior "Oct 30 single-source" wording. Do not create duplicate bundle records or select a Switch date.
- No coverage totals changed. October remains active.


## Dec 3 — October movie invitation and book-session follow-up

- Added `data/october-movie-book-session-followup.js`.
- Neoseeker's indexed Oct 1 walkthrough excerpt lists a Kanji movie-text trigger candidate. TenSquare3 Movies & Dolls only establishes the October movie/month and favourite, not the trigger date.
- The inspected TenSquare3 optional-activity index labels Oct 12 as Study, not a movie outing. Keep Oct 1 as a trigger candidate; do not reinterpret Oct 12 Study as a second movie date. Receipt, acceptance, availability and completion remain separate.
- Farewell to Man remains Oct 9 (Vita item list), Oct 10 (Golden item page) and Oct 12 (both TenSquare3 book catalogue orderings plus selected chronology). Privespa also lists Oct 12 as a bookstore new-release date. Preserve all three claims.
- Catching Bugs has three chapters. The Oct 7 selected-route completion marker does not reveal the full session chronology; at least two sessions are required even with Hyperspeed Reading. Do not infer a one-session completion.
- No optional hangout narrative. No coverage classifications or aggregate totals changed. October remains open; do not advance to November yet.


## 2026-12-03 — October 13-category month-level review closed

Added `data/october-13-category-month-closure-audit.js`. It explicitly reviews all 31 October dates across all 13 calendar-coverage categories (403 date/category cells) and records positive candidate dates, story/time-slot restrictions, source-scoped limitations and unresolved evidence. October is closed for this reconciliation pass; it is not a claim that all candidate availability is exhaustive, save-specific invitation states are known, all conflicts are resolved, or Switch capture exists. No `calendar-coverage-audit.js` classifications or aggregate totals changed.

Important clarification: the October 12 Study row belongs to TenSquare3's per-Social-Link Optional Events index, while its separate Social Activities Breakdown / Movies index lists a Kanji movie outing candidate on October 12. Keep this separate from Neoseeker's October 1 Kanji movie-text trigger. Do not merge or discard either record; the trigger-to-outing chain remains unproven.

Tanaka October 30/31 is now a two-date source conflict for the same bundle pair: TenSquare3/indexed tables list Oct 30; Game8 and AppMedia list Oct 31. Do not duplicate the pair. Farewell to Man remains Oct 9/10/12; Catching Bugs session chronology remains incomplete. October can now be followed by November research while all residual claims stay visibly unresolved.


## 2026-12-03 — November and December month-level reviews closed

Added `data/november-13-category-month-closure-audit.js` and `data/december-13-category-month-closure-audit.js`.

- November: all 30 dates reviewed across all 13 categories (390 date/category cells).
- December: all 31 calendar labels reviewed across all 13 categories (403 cells). Dec27–30 are fixed skipped labels (52 cells not applicable); the route-inclusive subset is 27 dates / 351 cells.
- No `calendar-coverage-audit.js` classification or aggregate total changed.

Important November distinctions:
- Adachi Jester Rank6 checkpoint Nov1.
- Quest54 Nov1 versus Nov3 (and Nov6? uncertainty); Quest53 Oct31 versus Neoseeker Nov7; Quest55 prerequisite Q42/Q47; Quest56 Q1/Q2; Quest58 Q19/Q33; Quest57 reward Assault Signal/Fire Signal.
- Quest cutoff: conservative final safe day Nov16, before Nov17 boundary; Quest53 inclusion remains speculative.
- Nov22 room-entry invitation trigger, Strength phone call and Yosuke Day invite are three separate records. Nov23 Chie and Nov24 Rise Day invites are separate. Nanako visit candidates continue Nov22–27.
- Per-link optional evening-hangout dates include Nov1,2,3,7,8,9,10,12,13,14,15,16,17,21,22,23,24,25,26,27; previous-event/rank/romance gates retained. No hangout content.
- Nov6/13/20 Tanaka bundles itemized; Nov27 broadcast noted but item pair not itemized. Nov1 book restock and Nov7 Croco Fur update retained. November fusion has 15 matching positive rows and 15 matching source-scoped no-entry rows.

Important December distinctions:
- Dec1–3 exams; Dec3–7 story/investigation restrictions; Dec8 ordinary slots resume and Magatsu Inaba becomes accessible.
- Dec9–23 are free-time only while Magatsu Inaba remains uncleared; an early clear skips a variable remainder.
- Dec22 recommended Christmas-event cutoff, Dec23 optional-route requirements deadline, Dec24 absolute dungeon deadline; early-clear destination remains Dec23/24 conflict.
- Optional per-link evening hangout candidates on Dec8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23; metadata-only.
- Dec23 seasonal invitation is not a phone call or ordinary Day Off Invite. Dec25/26 are story-occupied, Dec27–30 fixed skip, Dec31 story event.
- No December book acquisition or Tanaka offer is listed in the consulted complete indexes; this is not proof ordinary shops are empty.
- December 11 positive fusion forecast rows cross-checked. December costume checklist is supplementary Vita evidence.

The earlier November and December entries document a month-level source-scope review only. November's formal closure remains OPEN because explicit date-level classifications, central coverage reconciliation and player-facing readiness are still pending. December remains blocked until November closes. Do not reopen October or earlier months without new evidence. No tests, merge, deployment or PR#87 operations were performed.


## January month closure checkpoint — 2026-12-03

January 1–31 is closed for this 13-category reconciliation pass. Read `data/january-13-category-month-closure-audit.js` alongside `data/late-calendar-research.js`, `data/late-calendar-evening-hangouts.js`, `data/early-hangout-and-january-outing-date-audit.js`, `data/january-outing-evidence-followup.js`, `data/daily-life.js` and `data/calendar-date-universe.js`.

The audit reviews 31 labels × 13 categories = 403 cells: 28 route-inclusive dates (364 cells) and fixed skips Jan 5, 7, 8 (39 cells). Preserve Jan 1 relationship-dependent date invitation; Jan 2 restricted movement; Jan 3–4 and Jan 6 story-occupied dates; Jan 9 return/story date; Jan 10 ordinary schedule. Preserve the same Tanaka bundle pair as a Jan 8 resource-table claim versus Jan 10 accessible-day walkthrough claim. Do not duplicate or normalize it. Jan 28 is the initial Nanako homework decision; Jan 29 is acceptance-dependent continuation with restricted evening activity; keep all event information metadata-only. The Jan 30 movie character/date disagreement, incomplete outing invitation stages, incomplete ordinary shop inventory and absence of direct Switch date capture remain unresolved.

Do not change the 3,978-cell central coverage classifications or aggregate totals. November and December remain closed; proceed next to February 1–15, then March 19–20. Preserve all spoiler boundaries, source/platform caveats and the February 13/14 invitation-trigger conflict.

Correction/precision note: the January per-link Optional Events positive-candidate union is 21 dates (Jan 10–21 except Jan 22, plus Jan 23–31), not just the smaller set of dates with Golden Calendar Night availability in the late-calendar cell. Consult `data/late-calendar-evening-hangouts.js` for individual character/route candidates and gates. Never conflate this with the separate Arcana availability matrix.


## Latest handoff — February and March late-calendar closure (2026-12-03)

- Verified branch head before edits: `9fba139bce6ec5a77efebbeae748fb34ea0cd62e`.
- Closed February 1–15 across 13 categories (195 review cells) and March 19–20 across 13 categories (26 review cells) in `data/february-march-13-category-month-closure-audit.js`.
- February 1–5 retain ordinary versus conditional free-time distinctions; February 4 homework continuation and restricted evening remain separate. February 6–10 exams, February 10 final exam day, February 11–12 ski-trip story restriction, February 13 conditional Marie/Hollow Forest access, February 14 exam results/Valentine's date and February 15 transition are explicitly recorded.
- Valentine's invitation timing remains disputed: Neoseeker February 13 versus TenSquare3 / Zoel February 14. Keep trigger, receipt, eligibility, acceptance, event availability and completion as separate states.
- Marie prerequisite wording remains source-specific: Aeon Rank 10 before the December dungeon/boss and the January 2 Margaret Velvet Room search interaction; do not invent a February 5 hard deadline.
- March 19 is packing/departure preparation; March 20 is final playable day. Farewell activity remains metadata-only. March 21 remains a source outlier, not playable denominator.
- All optional hangouts, homework, ski-trip optional activity, Valentine's invitations and farewell activity remain metadata-only. Do not disclose any scene, dialogue, character action, outcome or narrative reveal.
- No aggregate coverage status or total changed. No application code, localStorage/save schema, PR #87, merge, deployment or Netlify changes. No tests or smoke tests run.
- Late-calendar month-level reconciliation is complete. Future work should move to a new research priority only after checking the latest repository docs and preserving the existing seven-day spoiler boundary.


## 2026-12-03 — Current handoff after late-calendar closure

**Verified branch head before this update:** `a01935c2f91b5f1243122c78b3a6a51d509d8cd7`. The branch was refreshed and the six governing documents were inspected before work. November, December, January, February 1–15 and March 19–20 remain closed.

**New research checkpoint:** `data/april-13-category-research-audit.js` reviews April 11–30 across all 13 categories (260 date/category review cells). This is a first-pass inventory only, not a closure. It reuses existing canonical data and preserves open evidence rather than assigning new central coverage statuses.

**Next task:** complete the April ordinary Social Link candidate overlay using the Golden Calendar matrix, date-specific walkthrough candidate lists and weekday/weather restrictions; keep matrix availability separate from exhaustive rosters. Then reconcile April 24 invitation trigger/receipt/acceptance/availability, cross-check April fusion forecasts against the deduplicated canonical map, and audit April 18–23 shop/book/job unlock versus completion. Proceed to May 1–22 only after April is reconciled.

**Hard constraints:** no optional hangout/outing scene content, dialogue, actions, narrative or emotional outcomes. Metadata only. North American Switch target; Vita/XBSX/Japanese-guidebook sources remain supplementary with labels. Selected walkthroughs are not exhaustive. No aggregate status changes without date-level justification. No tests/smoke tests, merge, deployment, Netlify, PR #87 changes, app implementation or save-schema work in this batch.


## 2026-12-03 — April candidate and acquisition follow-up

Latest research branch follow-up: `data/april-reconciliation-followup.js` (research-only). It supplements, rather than replaces, `data/april-13-category-research-audit.js`, `data/early-calendar-research.js`, `data/early-calendar-evening-hangouts.js` and the existing early hangout discrepancy audit.

Completed this pass:
- April 18–29 ordinary Social Link candidate overlay comparing Neoseeker's date-specific selected-route rosters with the Golden Calendar's weekday/weather/time-slot matrix. Lists are not exhaustive or guaranteed.
- April 24 Strength phone invitation recorded as trigger, receipt, acceptance and resulting daytime availability, with the Kou/Daisuke route ambiguity preserved.
- All nine existing April forecast dates cross-checked against Golden Calendar, TenSquare3 and SAMURAI; no duplicate forecast rows created. Vita wording conflicts on April 23/25 remain platform-labelled.
- April 18 Shiroku Store/Pub stock, April 20 Golden bookstore stock and April 28 Daidara weather discount distinguished from purchase/completion.
- April 23 job-board unlock and Daycare route separated from accepted job and completed shifts; Temperance starts on the second successful daycare shift.
- April 25 Strength evening candidate corrected to matrix/time-slot support. April 20, 22 and 29 remain unresolved or candidate-only.

April is not closed. The April special Study category is now source-scoped no-entry in TenSquare3's per-link index (ordinary solo study separate); the April 17 Jersey, Teddie's item grants and Yosuke's ¥5,000 cash reward are itemized as story/event acquisitions; the April 25 White Miso / Ginger Pork conditions and April 29 rescue deadline are itemized; six Shiroku Pub exchange requirements and eight Shiroku Store stock prices are recorded; the three April 20 books/prices and Golden non-expiring-stock rule are recorded. Preserve the Daisuke 04/25 Sunday-versus-Monday day-off index conflict and the unresolved first jewel-based equipment exchange date (hXcHector's April 19 Pub visit is a fishing-side-quest bug trade; the Fandom source claims April 20 for jewel exchange). Remaining April closure work is the optional-outing scope, April 24 Kou/Daisuke route-specific phone ambiguity, April 29 early-clear effect, ordinary candidate/route reconciliation, classroom/cooking, job-shift conditions and walkthrough-reference scope. April remains OPEN; May 1–22 follows only after all 13 categories have defensible classifications. Keep optional hangout/invitation/outings metadata-only. No app integration, localStorage/save-schema work, Netlify, merge, deployment or PR #87 changes.


## Current handoff — June closed; July next (2026-12-03)

June 2011 is closed for current month-level research purposes. Read `data/june-13-category-month-closure-audit.js` and the June closure section in `SOURCES.md` before any future follow-up. Denominator: 30 dates × 13 categories = 390; zero applicable `not_researched` cells. Existing June matrix totals are preserved exactly: 0 not researched, 29 indexed/unverified, 265 verified no-entry, 19 conflicts, 35 cross-checked, 39 conditional, 3 save-dependent. Do not promote evidence-limited entries to verified.

Next eligible work is **July 1–31, 2011**, and only July. Do not reopen April or May, which remain strictly deferred and unchanged. One complete month per chat: inspect the latest branch and workflow, read all governing docs and existing July data, consolidate the remaining checklist, finish all 13 categories, update the source ledger/docs, run smoke on the exact final commit, and end with a fresh next-month prompt. Do not start August in the July chat. Preserve seven-day spoiler boundary, hangout metadata-only rule, North American Switch target with other platform evidence labelled supplementary, and no save/localStorage/schema changes. Do not modify PR #87, merge or deploy. Never use Netlify.

## Current handoff — August research closed; August player-facing readiness remains open (2026-12-03)

The August 1–31 13-category monthly research closure is complete in data/august-13-category-month-closure-audit.js: 31 dates × 13 categories = 403 cells, zero applicable not-researched cells. Do not repeat or reopen the August category audit. The August category results, source conflicts, item acquisitions, Tanaka windows, Marie triggers and Quest 36/39/40 lifecycle are documented in FULL_GAME_RESEARCH_DATABASE.md, SOURCES.md and PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md.

**Important: September is NOT eligible yet.** The separate August player-facing readiness review is complete but partial and its gate has not passed. The next chat is an August readiness-only follow-up, not a second monthly research audit.

Priority order:
1. Build and source-check the Void Quest / Shadow Mitsuo preparation record: enemy mechanics, weaknesses/resistances, useful skills, Persona options, fusion/acquisition routes and protagonist-level feasibility. Do not assume the user's roster or inventory.
2. Complete the August story-choice and Social Link rank-up answer overlay: exact prompts/options/best answers/effects, Arcana Persona assumptions, stat gates, club/route variants and rank prerequisites. Preserve optional hangout/outing metadata-only restrictions.
3. Reconcile every August-active quest against the canonical quest owner and connect unlock → prerequisite → item source → hand-in → reward → deadline to the daily plan. Quest 36 floor range remains disputed; QuestCompendium's Quest 40 Secret Laboratory/Elegant Turkey route is excluded.
4. Ensure Marie's first-Velvet-Room-entry poem trigger, outdoor availability, bookstore, shop, Tanaka and Fusion Forecast details are surfaced in the correct daily priority context without creating duplicate catalogues.
5. Run the full smoke suite on the exact final head and verify the matching Actions result. Keep the seven-day spoiler boundary.

**Protected boundaries:** April and May remain strictly skipped; June and July remain closed and unchanged. PR #87 remains separate/open and untouched. Do not merge or deploy research changes. Do not change localStorage keys, save schema or personal progress defaults. Do not repeat the already-published v0.8.25 UI layer or claim manual visual QA. No Netlify work.

Before any edit, fetch the actual research branch head and matching Actions result, then read README.md, ROADMAP.md, SOURCES.md, AI_WORKING_README.md, FULL_GAME_RESEARCH_DATABASE.md, REPOSITORY_COVERAGE_AUDIT.md, MONTHLY_RESEARCH_WORKFLOW.md, PLAYER_FACING_WALKTHROUGH_STANDARD.md and PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md. Continue only the readiness blockers above; do not start September until the readiness gate passes.


## Current handoff — August readiness follow-up improved; gate still open (2026-12-03)

Research branch checkpoint before this follow-up: `6c3f115cce1c7e446f0827fae0f1812e50f065fa`. The August 403-cell, 13-category research closure remains complete and unchanged. Do not repeat it.

This follow-up adds an actionable Void Quest preparation checklist to the August 1 Daily Plan, raises the August 12 deadline as a critical reminder, expands the existing quest-owner lifecycle notes for Q5, Q27 and Q29–Q40, and adds a source-attributed fixed-story answer note for August 20. August 21 festival-date, August 23 beach-date and August 30 phone-invitation dialogue remain metadata-only. The August 26/28/29 homework answer owner and consumers are preserved. Sources and platform limitations are recorded in SOURCES.md.

**Readiness is still NOT PASSED. September remains blocked.** The remaining blockers are:
1. Exhaustive August Social Link rank-up answer coverage (character × rank × club branch), including exact prompts/options/effects, matching-Arcana assumptions, stat gates and prerequisites. Existing `data/social-progression.js` remains a selected subset.
2. Complete exact fixed-story prompt/options coverage. August 21 festival-date, August 23 beach-date and August 30 phone-invitation dialogue must remain metadata-only; do not surface optional outing scenes or answers. The post-Void Quest omelette answer remains trigger-based and is not yet surfaced as a save-aware daily-plan prompt.
3. Finish reconciling older active August quests to date-specific daily-plan reminders where applicable. Q29/Q32 may remain open carryovers; Q32 gates Q38. Preserve Q5 expiry, Q30/Q35/Q36 deadline, Q33 floor, Q34 quantity and Q36 floor conflicts.

**Protected boundaries:** April and May strictly skipped; June and July closed and unchanged; PR #87 untouched; no merge or deployment; v0.8.25 UI layer not repeated; no localStorage/save-schema/personal-progress-default changes; optional hangouts/outings metadata-only; seven-day future-detail boundary preserved. Do not start September until the readiness audit explicitly passes and exact-head smoke succeeds.


## Latest continuation checkpoint — August readiness integration update (2026-12-03)

The August 403-cell research closure remains complete and untouched. The post-Void Quest omelette answer is now stored as a trigger-based record in `socialProgressionTriggeredAnswers`, with its actual trigger (Void Quest clear) distinguished from the August 1–12 rescue window. The Daily Plan surfaces it as a conditional answer reference, not a fixed-date event. The best option is Asian American, soy flavored (+2 base / +3 with a matching Justice Persona); other options retain relative effects only because exact points are not established.

The Daily Plan also has a save-aware accepted/collected quest lifecycle accordion for Q5, Q27 and Q29–Q40. It displays canonical quest-owner details without assuming acceptance, and preserves Q29/Q32 as possible carryovers and Q32 as the prerequisite for Q38. No save-schema/localStorage changes were made.

**Still blocked:** exhaustive August Social Link rank-up answer coverage; reconciliation of all August fixed-story prompts/options/effects while keeping August 21 festival-date, August 23 beach-date and August 30 phone-invitation dialogue metadata-only; final quest-source conflict and Daily Plan presentation review; full smoke and exact-head Actions verification. September remains blocked. Do not repeat the 403-cell audit, start September, merge/deploy, touch PR #87, or repeat v0.8.25 UI work. April/May remain skipped; June/July remain closed.


## Exact-head verification note — 2026-12-03

Current research branch head after the August readiness integration and source-map correction: `61164cfabcb579e3d732f7563eb01941bbf59e00`. The added smoke assertions cover the post-clear omelette consumer, its August rescue-window boundary, the seven-day spoiler boundary, and save-aware display of Q36/Q39 without assuming Q29/Q32 acceptance.

**Verification is pending on this exact head.** The latest matching Actions run available before these commits is #1964, successful at 978/978 on parent `909297771ba261ac33ab8255249fb3df702fe9ab`. No Actions run or status check has been returned for `61164cfabcb579e3d732f7563eb01941bbf59e00`; do not claim the new assertions or full smoke suite passed. The GitHub connection used for this update does not expose a workflow-dispatch action. Run `node tests/smoke.cjs` on this exact head through a normal push/CI session before considering readiness.


## CI failure correction — 2026-12-03

Actions #1967 (commit `6b8cbd9e4476fb38eba0543a28952bac89c71652`) exposed a runtime ReferenceError/TypeError in the new triggered-answer consumer: it looked up `socialProgressionSources`, but the data file exports `socialPlanSources`. The Daily Plan lookup now uses `socialPlanSources`. The next push must be checked for a new exact-head Actions run before any test claim. The readiness gate remains open.


## August candidate-roster checkpoint — 2026-12-03

A first-pass candidate list from TenSquare3's XBSX GameFAQs Social Activities Breakdown identifies August rank-up transitions: Temperance 6→7 (Aug 1), Star 3→4 (Aug 2), Magician 4→5 (Aug 4), Lovers 1→2 (Aug 7), Lovers 2→3 (Aug 9), Justice 6→7 (Aug 11), Lovers 3→4 (Aug 13), Death 1→2 (Aug 14), Magician 5→6 (Aug 22), Emperor 3→4 (Aug 24), Lovers 4→5 (Aug 26), Lovers 5→6 (Aug 28). Only the two Magician transitions currently have answer-owner records. Treat all other entries as research candidates, not guarantees. Next: classify each transition (dialogue / story / quest / stat- or route-gated), then source exact choices and CP effects where applicable. No invented answers. Gate remains open.


## August answer-owner expansion checkpoint — 2026-12-03

Added answer records for Rise/Lovers 1→2 through 5→6, Kanji/Emperor 3→4, Nanako/Justice 6→7, Hisano/Death 1→2 and Eri/Temperance 6→7. Teddie/Star 3→4 is an automatic dungeon-clear story record, not dialogue. The 12 transitions listed in the XBSX sample-route schedule now map to owner records, including the two Magician records already present. Matching-Arcana multiplier remains 1.51x over base CP. August 9 Lovers 2→3 is explicitly conditional because the source schedule conflicts with its own weekly availability table. North American Switch verification and the full August candidate/alternate club-route audit remain outstanding. Do not pass the gate or start September.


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


## Next continuation — September 2011

August's 403-cell closure and separate player-facing readiness gate are complete. Begin September 2011 only. Follow `MONTHLY_RESEARCH_WORKFLOW.md`: one month per chat, inspect governing docs and current branch first, do not reopen April/May or June/July, preserve the seven-day spoiler boundary, keep optional hangouts/outings metadata-only, and do not merge/deploy or touch PR #87 without explicit instruction. Finish the entire September checklist and update the documentation before ending the chat.

## Current handoff — September 2011 closure PASS (2026-12-03)

- Repository: https://github.com/smudge3000/p0gger0n1
- Live site: https://smudge3000.github.io/p0gger0n1/
- Branch: `research/full-game-database-foundation`
- Re-establish the live branch head and matching latest successful Actions run before work; do not rely on an old SHA.
- September 2011 is closed: 390/390 cells across 13 categories, zero not-researched; player-facing readiness PASS; exact-head smoke suite 1,020/1,020.
- August remains closed at 403/403 with its separate readiness PASS. June/July remain closed. April/May remain strictly skipped.
- October 2011 is next eligible and has not been started.
- PR #87 remains untouched. No merge or deployment was performed.

### Next-chat continuation prompt

# Inaba Log — Begin October 2011 Full-Game Research Closure

Continue my Persona 4 Golden full-game research project.

Repository: https://github.com/smudge3000/p0gger0n1  
Live site: https://smudge3000.github.io/p0gger0n1/  
Branch: `research/full-game-database-foundation`

## TL;DR

September 2011 is COMPLETE.

- 390/390 monthly research cells classified across all 13 categories.
- Zero not-researched cells.
- Player-facing Daily Plan integration reviewed and PASS.
- Quest 41–46 lifecycle data integrated.
- Exact-head smoke suite passed 1,020/1,020.
- August's 403/403 closure and separate readiness PASS remain untouched.
- April/May remain skipped; June/July remain closed.
- October is the next eligible month. Do not start November.

## 1. Re-establish repository state

Fetch the actual branch head and matching Actions run first. Read:

- README.md
- ROADMAP.md
- SOURCES.md
- AI_WORKING_README.md
- FULL_GAME_RESEARCH_DATABASE.md
- REPOSITORY_COVERAGE_AUDIT.md
- MONTHLY_RESEARCH_WORKFLOW.md
- PLAYER_FACING_WALKTHROUGH_STANDARD.md
- PLAYER_FACING_WALKTHROUGH_READINESS_AUDIT.md

Inspect October's existing datebook owners, category evidence, quest/book/shop records and actual Daily Plan consumers. Reuse existing work; do not rebuild the database.

## 2. Protected boundaries

- Do not reopen April, May, June, July, August or September.
- October only. Do not start November.
- PR #87 remains untouched.
- Do not merge or deploy.
- Do not repeat v0.8.25 UI work or redesign the existing Daily Plan.
- Do not change localStorage keys, save schema or personal progress defaults.
- Preserve the seven-day future spoiler boundary.
- Keep optional hangouts and outings metadata-only: no scenes, dialogue, choices, actions, reactions or outcomes.
- Do not convert route-specific events into universal guaranteed availability.
- Do not treat an empty field as proof of absence.
- Keep source conflicts, platform labels and retrieval limitations explicit; do not claim direct North American Switch capture where none exists.

## 3. October monthly research

Complete October 1–31 across the existing 13-category monthly workflow (31 × 13 = 403 cells):

1. Study activities.
2. Optional evening hangouts.
3. Phone invitations.
4. Day-off invitations.
5. Invitation triggers.
6. Optional outings.
7. Missables.
8. Classroom and cooking answers.
9. Books.
10. Fusion Forecast.
11. Walkthrough references.
12. Shop stock.
13. Part-time job shifts.

Reconcile each date using multiple sources where possible. Preserve route, relationship, weather, story-clear, weekday, stat and time-slot conditions. Document every conflict and platform limitation. No category cell may remain not researched at closure.

## 4. Player-facing integration

After October research, audit the actual Daily Plan presentation for:

- Important deadlines and dungeon preparation.
- Fixed-story and classroom/cooking answers.
- Books, shop stock and TV Shopping.
- Fusion Forecast.
- Quest acquisition, retention, item collection and hand-in.
- Job shifts and stat requirements.
- Weather-dependent opportunities.
- Conditional invitations and missables.
- Seven-day future-detail restrictions.

Distinguish canonical data ownership from actual player-facing display. Reuse the existing renderer and tests; do not repeat prior UI work.

## 5. Completion gate

October is complete only when:

- All 31 dates are classified across all 13 categories (403 cells).
- No applicable cell remains not researched.
- Source conflicts and platform limitations are documented.
- Missables and deadlines are actionable.
- Player-facing data is integrated where appropriate.
- Optional outings remain metadata-only.
- All regression tests pass.
- The full smoke suite passes on the exact final commit.
- The monthly closure audit explicitly records completion.
- Documentation and November eligibility are updated only after the gate passes.

If anything remains incomplete, keep November blocked.

## 6. Final response

Start with a plain-English TL;DR. Report category totals, important dates/deadlines, answers, quest lifecycle integration, Daily Plan presentation, files changed, regression and exact-head Actions results, final commit, protected boundaries and next-month eligibility. If work remains, provide a fresh copy-ready continuation prompt.


## Current handoff — October 2011 research in progress (2026-12-03)

The active branch remains `research/full-game-database-foundation`, exact checkpoint before this targeted update: `363a19304b10f75bbba33ebe521ad0f139d9bff2`; Actions #2028 passed 1,020/1,020 on that exact head. October is the only active month. The existing October 403-cell audit is an initial date-by-date review, **not** a passed monthly closure: its cells are not yet fully classified and reconciled to the canonical coverage grid. November remains blocked.

This update expands the actionable Quest 47–53 lifecycle records and adds regression checks for:
- Quest 47's 8 Power Rocks → Daidara Invincible Mini unlock/purchase → Okina hand-in; preserve Disco Fan/Juli Fan reward-name conflict and Power Castle floor-band differences.
- Quest 48 Crystal Ball / Constancy Relic / Ms. Nakayama / ¥35,000.
- Quest 49 Training Shell / Wicked Turret / Principal / Diligence + Understanding.
- Quest 50 High-Speed Gear / Mach Wheel / School 1F student / 3 Physical Mirrors.
- Quest 51 Quest 24 prerequisite, Fine Coal / Power Castle / ¥40,000, and its shared-drop lock with Quest 47.
- Quest 52 Branch Headband / Elegant Mother / younger twin / before-November-17 conservative cutoff; preserve Quest 28 versus Quest 36 prerequisite and Chain Bead/Bead Chain label conflicts.
- Quest 53 twin relay, 3 Super Sonic, Quest 52 versus Quest 43+52 prerequisite, and no false November 16 Quest 53 cutoff.

Next: finish the explicit 31 × 13 status matrix and canonical coverage-grid integration; close all date-level source gaps as far as available evidence allows; audit Daily Plan visibility for answers, missables, books, stock, forecasts, jobs, weather and accepted quest steps; add regressions for the 7-day spoiler boundary; then run exact-head Actions. Do not advance to November unless every October gate passes. Protected boundaries remain unchanged: April/May skipped; June/July/August/September closed; PR #87 untouched; no merge/deploy; no localStorage/save-schema/personal-progress-default changes; no repeated v0.8.25 UI work; hangouts/outings metadata-only.


## User-identified reference sources

- When the user says they personally use a source, record it in the source register as a **user-used reference**. Preserve that practical role separately from independent evidence quality, author/publisher country, platform/build, and direct-access status.
- Do not infer that a user-used reference qualifies for a restricted geographic/source-origin evidence pass. Verify the relevant page, attribution and platform before using its claims to adjudicate facts. If access is blocked, record the supplied URL and the access limitation without claiming to have inspected its contents.


## Current continuation checkpoint — November Phase 2 authorized (2026-12-03)

The user explicitly authorized Phase 2 to finish November, followed by December Phase 1. November remains OPEN after the 390-cell classifications reconciled to the central coverage grid and the separate player-facing readiness gate passed with documented evidence limits. Exact-head GitHub Actions smoke verification remains pending. The Daily Plan surfaces selected-route November job examples as conditional candidates with route, schedule and save caveats. December remains BLOCKED until then. Reuse existing November English-language sources and the IGN tie-breaker policy; do not discover new sources or use videos. Preserve optional-event metadata-only handling, the seven-day spoiler boundary and platform labels. Always finish substantial updates with a fresh continuation prompt.


## Superseding current project checkpoint — 2026-12-04

This dated status note supersedes older historical checkpoint statements elsewhere in this file that say November is active/open or December is blocked. It does not change the permanent workflow, evidence or spoiler rules above.

- **November 2011: CLOSED.** Do not reopen it.
- **December 2011: Phase 1 research/documentation pass READY FOR HANDOFF.** December's monthly closure is still OPEN and is not claimed complete.
- The existing registered English-language guide pool has been rechecked as far as retrieval permits. No new sources, videos or creator playthroughs were used. Remaining source conflicts and retrieval limits are documented in SOURCES.md.
- The December 403-row source-scope baseline is not the formal 351-cell route-inclusive classification matrix. Formal date/category classifications, central coverage reconciliation and the separate player-facing readiness gate remain future requirements.
- Latest documentation commits before this status note: SOURCES 1509d22c0ae0d144cadf29ec5af6a90cc2bda0d2, ROADMAP 8d79b1f64ef5f87510482705634b05c2a06665f2, README 6b861581e2fe133c9b11ea2c631667492e383061.
- Actions #2168 on 322c72a2295f7e93d79bcdc003aef8737300ac24 failed 1,054/1,055 on one stale assertion expecting November Phase 2 active and December blocked. Do not rerun or repair tests during Phase 1.
- Phase 2 has not been started or authorized. PR #87 remains untouched; no merge or deployment. Optional events remain metadata-only, and the seven-day spoiler boundary remains in force.


## Superseding current project checkpoint — December Phase 2 (2026-12-04)

- **Verified branch head at the start of the latest evidence-documentation follow-up:** `ff715d4520571b0d80d324898a529a57917c9cf9`; subsequent commits in that follow-up are documentation-only and are reflected in the live branch head. Branch: `research/full-game-database-foundation`.
- **Actions #2279:** run `47403104926` completed against prior exact head `f76bbd87c2b05c14c628054721147f8358878f38` with **1,078/1,079 passed**. Sole failure: legacy documentation-contract assertion expecting historical June–July PR #87 candidate/release reconciliation phrases.
- **Automatic Actions #2282:** run `47403603456` was observed in progress against earlier documentation head `7d850713ec9efd0e7ea896f2fc634a4995e34d51`. No exact-head run for `ff715d4` was returned at the latest check. No manual smoke tests or reruns.
- **November 2011: CLOSED. December 2011: Phase 2 active, monthly closure OPEN.** Player-facing readiness remains NOT PASSED.
- December's formal 351-cell matrix remains 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent` and 34 `source_cross_checked`; 52 fixed skips remain separately `not_applicable`. The 92 gaps are 11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast and 11 jobShifts. Central coverage remains 3,978 cells / 306 dates.
- A materially different search-index retrieval of the already-registered Neoseeker December page exposed positive daytime and nighttime meeting-candidate metadata for Dec8–22, plus broad seasonal invitation metadata for Dec23–24. The direct page-open attempt remains unavailable. Neoseeker is a PC walkthrough; treat this as indexed-only positive candidate evidence, not exhaustive coverage, guaranteed availability, rank-up eligibility or Switch capture. Keep it distinct from per-link optional evening-hangout events. The evidence note is in SOURCES.md and the player-facing readiness audit.
- The latest existing-source recheck did not justify reclassifying any formal row. No new source IDs, videos or creator playthroughs. The registered source pool remains at its practical retrieval limit.
- Player-facing blockers remain complete date-specific story/quest coverage, exhaustive daily candidate rosters, item-acquisition routes, ordinary shop-stock evidence, exact forecast effects, English-source-verified weather/time slots, and manual browser/device/touch/keyboard/screen-reader QA.
- **Authorization boundary:** evidence reconciliation and documentation only. No application code, canonical gameplay data, formal classifications, central aggregates, UI, tests or save structures. No manual smoke-test runs or reruns.
- PR #87 remains open/draft and untouched. No merge, deployment or publication. The player-informed UI/content phase remains blocked until both December gates pass and the user explicitly authorizes the transition.
- For every substantial update, start with a plain-English TL;DR and finish with a fresh continuation prompt.




## Current December Phase 2 evidence checkpoint — 2026-12-04

The user authorized December Phase 2 for evidence reconciliation and documentation. The current scope remains evidence-only; it does not authorize UI, implementation or testing work.

- Starting branch head for this follow-up: `475b5508b5ad3b08c74d3aba5f26df6fb3382a0d`.
- Exact-head automatic Actions #2290 (run `47403868920`) completed with **1,077/1,079 passed**. The two failures are documentation assertions: an old PR #87 candidate-version assertion expects an unsupported v0.8.28 label, and a current-month wording assertion. Do not falsify the candidate version. The accurate current-month wording is now explicit in this checkpoint. No manual tests or reruns were performed.
- A materially different search-index retrieval exposed additional extracts from the already-registered TenSquare3 / GameFAQs XBSX source family: date-specific December walkthrough entries, positive per-link evening-hangout candidate dates and the 11 existing December Fusion Forecast effects. Direct page opening remains unavailable. These are indexed-only XBSX evidence, not directly inspected full page bodies or North American Switch capture. See the newest dated supplement in `SOURCES.md` and the readiness audit.
- This improves evidence inventory but does not establish exhaustive rosters, universal availability, every invitation stage, complete quest/item routes or direct Switch behavior. Optional activities remain metadata-only. The seven-day spoiler boundary remains mandatory.
- Formal December status is unchanged: 351 applicable cells; 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent`, 34 `source_cross_checked`; 52 fixed skips separately not applicable. The 92 gaps remain 11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast and 11 jobShifts. Central coverage remains 3,978 cells / 306 reachable dates.
- **December monthly closure: OPEN. Player-facing readiness: NOT PASSED.** No canonical gameplay data, formal classifications, central aggregates, application code, UI, tests or save structures changed.
- PR #87 remains untouched. No merge, deployment or publication. Do not begin UI/content work until both closure gates pass and the user explicitly authorizes the transition.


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

## Persona research checkpoint — 2026-12-04 (level 46 complete)

The current research log now covers 106 of 205 profiles when the 11 previously completed text-only profiles are included: 90 existing canonical profiles, 11 carried-forward profiles from levels 41–44, two newly researched profiles at level 45 and three at level 46. The canonical profile module still contains 90 records; no data integration has occurred.

The level-45 and level-46 research adds 35 natural progression rows and identifies seven natural-skill definitions absent from the existing catalogue. The five newly researched profiles have 653 source-reported normal recipe pairs in total. Full pair extraction and formula validation remain open. Skill-card normalization, inheritance edge cases, worked inherited-skill chains and the separate fusion-mechanics workstream remain open.

Historical checkpoint from the earlier level-47 phase; superseded by the current level-100 scope and the next task recorded at the top of this document and in PERSONA_DATABASE_RESEARCH.md section 76.



## Historical Persona database research checkpoint — 2026-12-04 (level 47; superseded 2026-12-05)

The text-only all-205 Persona research now covers **110/205 profiles**: 90 existing canonical profiles, 11 carried forward from the earlier text-only batch, and nine new profiles researched at levels 45–47. **95 profiles remain.** The level-47 batch adds 26 natural progression rows, identifies six additional skill definitions missing from the current catalogue (13 missing definitions identified across levels 45–47), and counts 699 source-reported normal recipes (1,352 across levels 45–47). Only the eight-pair level-47 result has its complete pair list transcribed; full extraction/validation remains open for the other results.

The research log now includes a mandatory Social Link Persona crosswalk: 23 Arcana Rank-10 fusion rewards and seven party-member Persona evolution chains. Include these in the same 205-profile audit and explicitly record max-rank/story prerequisites. The World/New Game Plus result is tracked separately. Next batch: the three profiles at base level 48. Continue documentation-only; no canonical data, app/UI, tests, saves, PRs or deployments are authorized.


## Superseding active handoff — Persona 49–70 grouped research (2026-12-04)

**December 2011 is CLOSED. Do not reopen, repeat, or spend further research on it.** The formal 351-cell matrix and separate player-facing readiness gate are recorded PASS with documented limitations; 52 fixed skips remain separately not applicable. Manual device/keyboard/screen-reader QA is a follow-up improvement, not a December closure blocker.

**Current branch at handoff:** `8a1e4448f5559f88634580ea5c774039ad3cdc33` on `research/full-game-database-foundation`. The exact-head automatic Actions run #2386 (ID `47428845009`) completed successfully on this exact SHA. Verify the branch head and its matching workflow before each new update.

**Active task:** finish grouped Persona base levels 49–70, documentation/research only. Read the six governing docs before work: this file, README.md, ROADMAP.md, SOURCES.md, PERSONA_RESEARCH_SPEC.md and PERSONA_DATABASE_RESEARCH.md. Use only existing registered English-language sources. Do not repeat completed checks. Preserve source and platform caveats, inaccessible pages, source disagreements and all unknown fields. Never mark a profile complete until every required profile checklist item has evidence.

**Historical Persona counts (pre-expansion checkpoint):** 110/205 standalone + 3/21 party forms = 113/226 individual forms. The 49–70 grouped batch was 57 standalone rows plus the three Fortune forms. These old 0-complete/partial-row counts are superseded by the current 226-form profile reconciliation at the top of this file. The latest continuation opened 38 standalone level-56–70 profile pages and transcribed source-reported summary fields. This is not full profile completion. The registered roster yields 38 distinct standalone level-56–70 identities while the handoff expects 39 remaining rows; keep the established denominator and reconcile the extra row before changing counts.

**Next after genuine 49–70 completion:** start the 70–100 band, with level 70 excluded from duplicate work because it belongs to 49–70; begin new profile work at level 71. Do not start that band early.

**Protected scope:** documentation-only changes are authorized. Do not edit canonical data, application code, UI, tests, save structures, PRs or deployments. Do not run tests. Do not use Netlify. No merge or deployment. Keep spoilers out of ordinary user-facing status updates.

**Last continuation added:** section 22 of PERSONA_DATABASE_RESEARCH.md records 38 direct profile-page checks, source-reported normal recipe counts/easiest pairs and the unresolved 38-versus-39 row discrepancy. SOURCES.md, README.md and ROADMAP.md record the same status. No profile was promoted; overall coverage remains historical 113/226 (110/205 standalone + 3/21 party forms).


## Persona evidence addendum — special fusions and six cross-checks (2026-12-04)

The registered VelvetCalc special-fusion guide now confirms fixed ingredient sets for Yatsufusa, Tam Lin and Trumpeter. Tam Lin's VelvetCalc page remains inaccessible, but its ArcanaFuse profile page now supplies stats, affinities and natural skills; this is single-source evidence. Six explicit MTWildwood P4G profile sections (Shiki-Ouji, Taowu, Jinn, Surt, Hariti, Tzitzimitl) align with VelvetCalc for inspected stats, affinities and natural-skill progression. Do not use the Persona 2 Surt or Persona 3 Portable Hariti sections; select the explicit P4G section. MTWildwood P4G data is Steam-based, not Switch capture. No profile is complete.


## Profile cross-check addendum — 2026-12-04

MTWildwood explicit Persona 4 Golden sections corroborate base level, Arcana, five stats and seven affinities for 37/38 standalone level-56–70 profiles. Lakshmi's MTWildwood page was inaccessible; it is the sole profile in this interval without that independent cross-check. MTWildwood's P4G dataset is Steam-based, not Switch capture. Natural-skill row reconciliation remains partial.

High-count recipe pairs are not fully text-accessible: static pages show samples (often 25 easiest), and full lists require JavaScript calculators that do not render in the available text retrieval. Do not mark recipe matrices complete based on counts or samples. Current completion counts remain unchanged: 0 complete, 18 partial roster rows, 39 roster-row audits and 41 individual-form audits remaining; overall historical 113/226 (110/205 standalone + 3/21 party forms).


## Roster-count correction — Thor is the missing 39th profile (2026-12-04)

The registered Megami Tensei Wiki roster explicitly lists Thor (Chariot, level 65), resolving the earlier 38-versus-39 discrepancy. Thor's VelvetCalc and MTWildwood P4G pages were opened; base level, Arcana, stats, affinities and visible natural skill progression align. The corrected 56–70 band contains 39 standalone profiles. MTWildwood P4G sections corroborate 38/39 profiles; Lakshmi's page remains inaccessible. The existing 57-row / 59-form denominator and completion counts remain unchanged: 0 complete, 18 partial rows, 39 row-level audits and 41 individual-form audits remaining; historical 113/226 (110/205 standalone + 3/21 party forms) overall.


## Level-55 profile extraction addendum — 2026-12-04

Abaddon, Niddhoggr and Kumbhanda now have direct stat, affinity and natural-skill extraction and MTWildwood P4G cross-checks. All 17 standalone 49–55 profiles now have source-level combat fields; 16 align between VelvetCalc and ArcanaFuse, while Tam Lin is currently ArcanaFuse-only. Keep the three level-55 Fortune party-evolution forms separate. No profile is complete. Existing counts remain 0 complete, 18 partial roster rows, 39 row audits, 41 individual-form audits, historical 113/226 (110/205 standalone + 3/21 party forms) overall.


## Grouped Fortune evolution profile addendum — 2026-12-04

The three level-55 Fortune forms now have separate P4G profile extractions for stats, affinities, initial/natural skills, Social Link rewards, Bike skills and progression labels. MTWildwood page URLs for all three were inaccessible, so the data remains single-source. Their skill-card fields and independent corroboration remain open; none is promoted to complete. Keep the three forms separate and progression details spoiler-gated.


## Level-56–70 natural-skill progression addendum — 2026-12-04

Innate skill lists and natural learned-skill names/levels are now transcribed for all 39 standalone profiles in the 56–70 interval. See section 28 of PERSONA_DATABASE_RESEARCH.md. This is a single-source progression index, not a completed skill-definition/effect crosswalk. Remaining profile checklist work includes skill costs/effects, inheritance restrictions, skill-card acquisition, Persona availability/acquisition, and complete fusion recipes. No profile promotion or count change.


## Skill catalogue audit addendum — 2026-12-04

The 39 level-56–70 natural-skill progressions contain 121 unique skill names. Exact-name comparison with the existing 183-entry `data/persona-skills.js` finds 58 present and 63 missing. Section 29 of PERSONA_DATABASE_RESEARCH.md records all 63 missing names. The catalogue was read-only; do not modify canonical data or code under the current authorization. All 39 profiles remain partial until the missing definitions and the remaining profile checklist fields are researched.


## High-level skill-definition research addendum — 2026-12-04

18 of the 63 skill names missing from `data/persona-skills.js` now have dedicated MTWildwood P4G skill pages transcribed; 45 remain. Section 30 records definitions and card-field status. Preserve the Evade Physical conflict: MTWildwood says ×3 Physical evasion, VelvetCalc says ×1.4; IGN was blocked by robots.txt. Do not infer a winner or modify the canonical catalogue. Blank Skill Card fields are not proof of no card.


## Skill source-index update — 2026-12-04

All 63 high-level skill names missing from `data/persona-skills.js` now have baseline category/effect/cost entries in the registered MTWildwood P4G Skills index. Dedicated individual pages are transcribed for 17/63 missing names (plus Null Ice, already catalogued); 34 are opened but pending transcription and 12 are index-only. Evade Physical remains disputed (MTWildwood index/page says ×3; VelvetCalc says ×1.4; IGN blocked). The canonical catalogue remains untouched. No Persona profile is complete.


## Skill-page availability refinement — 2026-12-04

For the 63 high-level skills absent from the canonical catalogue: all 63 have baseline MTWildwood P4G index entries; 51 have dedicated individual pages (18 detailed, 33 opened but not yet transcribed); 12 are index-only. See section 32 of PERSONA_DATABASE_RESEARCH.md. The canonical file remains untouched. Preserve the Evade Physical conflict.


## High-level skill detail addendum — 2026-12-04

Eight more MTWildwood P4G skill pages are transcribed in section 33. Current state: 25/63 missing skill names have detailed page transcription (plus Null Ice already catalogued); 26 dedicated pages are opened but pending transcription; 12 are index-only. Skill Card presence is not the same as first-acquisition route. Preserve the “Laksmi” spelling on the Mabufudyne source as a source typo, not a separate Persona. No canonical changes.


## High-level skill detail addendum — 2026-12-04

Dedicated skill-page transcription now covers 41/63 missing catalogue names (plus Null Ice, already catalogued); 10 dedicated pages are opened but pending transcription and 12 are index-only. All 63 have baseline MTWildwood P4G index entries. The Evade Physical ×3 versus ×1.4 conflict remains unresolved. No canonical skill data changed.


## High-level skill definition checkpoint — 2026-12-04

All 63 names missing from the canonical skill catalogue have baseline MTWildwood P4G index entries. Dedicated detail pages are transcribed for all 51 names with pages; the other 12 are index-only with baseline effects recorded. Skill Card presence is recorded for the 51 pages, but first acquisition routes remain open; 12 card fields are unknown. Preserve the Evade Physical ×3 versus ×1.4 conflict and P4G/original-P4 differences. No canonical changes.


## High-level Skill Card crosswalk checkpoint — 2026-12-04

The registered P4G Skill Cards list has been crosswalked against all 63 high-level skills missing from the canonical catalogue: 55 cards listed with price/rank/Chagall source, eight no-card skills. Absorb Physical and Rebellion are Shuffle-Time-only; Debilitate and Heat Riser are Chagall-only; Auto-Mataru has a Tanaka Sunday TV add-on. See section 37. This is P4G-wide wiki data, not direct Switch validation. No canonical edits.


## Inheritance matrix checkpoint — 2026-12-04

The registered English P4G inheritance matrix maps category eligibility for 37/39 profiles. Almighty and Support inheritance types share one row. Nebiros and Yurlungur are Ailment type and remain unresolved because the English matrix has no Ailment row; do not use the Japanese ibunroku chart under the current English-only instruction. See section 38. No profile promotion.


## Persona acquisition-route checkpoint — 2026-12-04

All 39 profiles now have roster-listed availability: 26 dungeon locations, 13 Fusion. Section 22 has recipe counts/easiest pairs and Trumpeter's fixed special fusion; Cybele has no roster-listed Lovers Rank 10 gate; that note belongs to Ishtar (level 71), outside this batch. The roster source provides no floor-level detail. Do not invent floors; full recipe pairs and Switch validation remain open.


## Fusion recipe research file — 2026-12-04

The new documentation file `PERSONA_FUSION_RECIPE_RESEARCH_56_70.md` contains the full 5,847 derived normal-fusion pairs for all 38 normal-fusion targets in the 56–70 batch, plus Trumpeter's fixed special recipe. The derived counts match VelvetCalc for all 38. Preserve the ArcanaFuse no-fallback alternate counts for White Rider, Belial and Hachiman; IGN was blocked. Read this file before further recipe work. No canonical fusion data was modified.


## Persona availability checkpoint — 49–70 (2026-12-04)

All 56 standalone Persona profiles across levels 49–70 now have roster-listed availability, as do the three separate Fortune forms in the grouped row. The roster supplies dungeon names or Fusion/initial progression, not floors. Yatsufusa, Tam Lin and Trumpeter are fixed special fusions. See sections 39 and 41. No profile promotion.


## Fusion recipe research file — levels 49–55 (2026-12-04)

`PERSONA_FUSION_RECIPE_RESEARCH_49_55.md` contains all 2,331 derived normal-fusion pairs for the 15 normal-fusion profiles in the 49–55 band, plus fixed special recipes for Yatsufusa and Tam Lin and the no-normal-fusion classification for the three Fortune forms. All 15 counts match VelvetCalc; the four fully displayed low-count lists match exact pair sets. Read this file with `PERSONA_FUSION_RECIPE_RESEARCH_56_70.md`. No canonical fusion data changed.


## ArcanaFuse cross-check — full 49–70 band (2026-12-04)

All 39 individual ArcanaFuse pages for levels 56–70 were opened and compared with VelvetCalc; no discrepancy was observed in base stats, affinities or natural-skill progression. The 38 normal targets' first-listed ArcanaFuse recipe pairs are present in the full derived lists. Combined with the 49–55 cross-check, 55/56 standalone profiles have two-source combat data; Tam Lin is ArcanaFuse-only because its VelvetCalc page is inaccessible. See sections 43–44 and both fusion recipe research files. Keep all profiles partial.


## 2026-12-04 — Persona 49–70 evidence update and continuation state

**Pre-update branch head:** `dc9deb9c0c413fba731d6af30cd31a4ba9b79631`. The matching automatic Actions run #2418 (ID `47458266798`) was still in progress at the last check; verify the exact final head and matching run before relying on a pass result. December 2011 remains CLOSED and must not be reopened.

### Research added since the previous checkpoint

- Corrected the 56–70 roster availability count to **27 dungeon-location / 12 Fusion-listed** profiles. Combined with the 49–55 band, the 56 standalone profiles across levels 49–70 now classify as **37 dungeon-location / 19 Fusion-listed**. The three Fortune evolution forms remain separate non-normal-fusion profiles.
- Cross-checked the already-registered GameFAQs Vita 100% Guide dungeon pools: all ten 49–55 dungeon-location profiles appear in its Heaven list; 23 of 27 56–70 roster dungeon-location profiles appear in the Heaven/Magatsu Inaba pools. Seth is listed by GameFAQs as a Magatsu Inaba Shuffle Time Persona while the Megami Tensei Wiki roster classifies it as Fusion. Byakko, Chernobog, Yurlungur and Tzitzimitl are absent from those pools; do not treat omissions as negative evidence. The page is Vita-labelled and does not provide individual Persona floors.
- Reopened the already-registered GameRiv all-Personas guide. Preserve its Yatsufusa level 40 claim against level 49 in ArcanaFuse, VelvetCalc and MTWildwood; its Sukuna-Hikona base-stat discrepancy against the Megami Tensei Wiki; and its acquisition differences for Hariti, Mother Harlot, Tzitzimitl and Alilat. GameRiv provides partial aggregate stat-modifier evidence for the three Fortune forms, but not full skill/affinity profiles.
- Clarified source coverage: the **55/56 ArcanaFuse-versus-VelvetCalc** comparison covers base stats, listed affinities and visible natural-skill progression (16/17 in levels 49–55 plus 39/39 in levels 56–70). The separate MTWildwood-versus-VelvetCalc comparison covers base stats/affinities for 38/39 high-level profiles and natural skills only for a subset. Tam Lin remains the single-source exception for the standalone 49–70 combat/skill profile comparison.
- Updated sections 45–47 of `PERSONA_DATABASE_RESEARCH.md`, `SOURCES.md`, `README.md` and `ROADMAP.md` with the source comparisons, count correction and conflict provenance.

### Current progress — do not promote profiles

- Overall Persona coverage: **historical 113/226 (110/205 standalone + 3/21 party forms)**.
- Grouped batch: **57 roster rows / 59 individual forms**.
- **0 complete** profiles.
- **18 partially reviewed** roster rows.
- **39 row-level full audits** remain.
- **41 individual-form audits** remain after expanding the grouped Fortune row.

### Outstanding evidence blockers

- The English P4G inheritance chart has no Ailment Persona-inheritance row; Nebiros and Yurlungur remain unresolved. Category-level inheritance is not a per-skill exception matrix.
- Three normal-fusion formula disagreements remain: White Rider, Belial and Hachiman (ArcanaFuse no-fallback interpretation versus VelvetCalc strongest-available fallback).
- Preserve the Yatsufusa level discrepancy; Fortune/Sukuna-Hikona stat disagreement; Seth's Fusion-versus-Shuffle-Time disagreement; and the Hariti, Mother Harlot, Tzitzimitl and Alilat acquisition disagreements.
- Tam Lin remains single-source because its VelvetCalc page is inaccessible. The Fortune forms have partial GameRiv evidence but conflicting Sukuna-Hikona base stats and incomplete second-source skill/affinity evidence.
- Dungeon-wide pools do not establish individual floor-level Shuffle Time conditions, encounter rates or guaranteed acquisition. Special-fusion ingredient acquisition and all unlock prerequisites are not fully evidenced.
- No direct North American Nintendo Switch capture has been made. Preserve platform labels and do not invent missing facts.

### Next action

Conduct the final all-226 gap audit: investigate `statsm` only through approved evidence, seek approved corroboration for the Kamui Ice disagreement, and disposition individual-skill inheritance, encounter/floor and platform gaps. Preserve unsupported values as unresolved.

Documentation-only work is authorized. Do not change canonical data, application code, UI, tests, save structures, PRs or deployments. Do not run tests.


## Superseding targeted December evidence note — quest-date claims (2026-12-05)

The Neoseeker FAQ's indexed-only December 8 Q56 and December 12 Q60–64 “available today” claims were checked against existing directly inspected English guides. RPG Site and Final Weapon both place Q56 on November 22 and Q60–64 on January 10; the Vita-labelled GameFAQs walkthrough also places Q56 on November 22. Treat the Neoseeker dates as conflicting source-specific outliers, not first-availability dates. The FAQ remains inaccessible directly and its platform/build is unestablished.

**December 4 closure remains authoritative.** This targeted follow-up does not reopen the month, alter classifications or authorize UI/content work. No canonical data, app code, UI, tests, save structures, PRs, merges or deployments changed. Manual device/accessibility QA remains a separate follow-up. Continue only claim-specific reuse of already-registered sources; do not restart completed work.


## 2026-12-06 — authorized gameplay usability implementation

The user explicitly authorized functional changes to the unpublished research-branch candidate, with priority on a more useful Daily Plan and a substantially more interactive Social Links page. The Social Links page should separate identity/Arcana, manually tracked rank, schedule/requirements and rank-up answers into distinct columns, with a responsive mobile presentation. Also improve connections between active quest-item routes and dungeon preparation, group datebook errands by location when the data supports it, and reuse existing Persona roster/fusion/Skill Coach features. Preserve all standing spoiler, encounter-confirmation, provenance, save-compatibility and dark-only requirements. Do not publish/deploy, change the production root or touch PR #87.


## 2026-12-06 — gameplay usability pass verified

- Latest candidate commit before this documentation checkpoint: `ec9c5dc9647ba061935dc070cf00e4e6009cb43f`.
- GitHub Actions **#2889** passed on that exact code commit: **1,145/1,145 smoke assertions**, candidate-preview asset integrity, and automated desktop/mobile browser QA.
- Browser QA now checks the four-column Social Link directory, character search, and the mobile stacked-column layout, in addition to the existing daily planning and gameplay flows.
- Root and `preview/v0.8.30` app assets are synchronized. The service-worker cache was advanced for this candidate.
- Social Links retains the daily availability panel and existing rank-choice details alongside the new rank/answer columns.
- The research candidate remains unpublished. No production deployment, PR #87 change, or save-schema change. Physical iPhone Safari testing remains NOT RUN.


## Current product direction and approved work sequence — 2026-12-06

This section supersedes older handoffs that would keep the project in documentation-only mode or prioritize speculative feature work. The user's latest explicit direction is:

1. **One bounded Item and Equipment usability audit.** Inspect the existing Item, Equipment, Inventory, Quest Journal, Daily Plan and acquisition relationships. Reuse existing research and data. Identify only practical gaps, duplicated presentation, missing relationships, confusing routes or genuinely useful navigation improvements. Make necessary, proportionate improvements after inspecting the existing implementation. Do not restart completed research or build a second catalogue.
2. **Finish the existing Persona Database research target.** Continue toward full acceptance of all 226 applicable individual forms within the already approved scope. Reuse the ledger and completed evidence; investigate only specific remaining gaps. Preserve uncertainty, source disagreements, platform labels and provenance.
3. **Return to actual gameplay feedback.** Once the Persona research target is complete, prioritize the user's playthrough and the concrete information they report missing, confusing or difficult to use. Let real gameplay expose the next improvements. Do not invent features or broaden scope speculatively.

### The guide must not become another job

Inaba Log is a decision-support guide, not a spreadsheet-maintenance task. It should help answer:
- What matters today?
- What should I do or prepare next?
- What is worth obtaining, and where?
- What can safely wait?

Prefer clear recommendations, deadlines, practical routes and concise visible context. Use manual checklists only where they genuinely help the player. Do not require users to maintain inventory counts, quest lifecycle states or redundant trackers for the app to be useful. Never infer ownership, acceptance or completion from guide data. Avoid duplicate catalogues, excessive status fields, busy dashboards and feature work without a demonstrated gameplay need.

### Current authorization and boundaries

The user has authorized the bounded Item/Equipment usability audit and genuinely necessary improvements, followed by Persona research completion. This authorizes focused implementation, data presentation and regression testing needed for that audit; it is not blanket permission for unrelated redesign, save-schema changes, speculative features, publication or deployment. Keep changes focused and save-compatible. GitHub Pages only; never Netlify. Do not touch PR #87 or merge the research branch wholesale. Use a focused publishing PR for any later live update and obtain explicit publication authorization if it is not already clearly given for that exact candidate. Physical iPhone Safari testing remains NOT RUN until actually performed.

After the Persona research target is complete, the user's actual playthrough feedback becomes the primary product-discovery input. Preserve spoiler boundaries and do not include plot/gameplay spoilers in continuation prompts.


## 2026-12-06 bounded missables and Sayoko answer research checkpoint

- Added a bounded permanent-reward / one-time-opportunity evidence register in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 18. It is explicitly not exhaustive; datebook missables and book/event opportunities still need row-by-row reconciliation. Preserve the distinction between permanent reward, one-time trigger, limited stock, quest deadline, conservative planning target and confirmed hard expiry.
- Added Sayoko (Devil) preferred responses from the already-registered Steam Community Social Links guide to PRACTICAL_GUIDE_RESEARCH_READINESS.md. Rank 1→2 through 9→10 are summarized; the Understanding 5 conditional response at rank 4→5 is retained. No CP values are supplied by that source. data/social-progression.js remains unchanged and still has no Sayoko structured record.
- Keep the first- versus second-Hospital-Janitor-shift activation conflict separate from preferred dialogue answers.
- Next research priorities: row-level datebook/book/one-time-opportunity reconciliation; Sayoko cross-check against existing Neoseeker and Vita-labelled references where accessible; specific job/weather, ordinary-shop stock/access, Shiroku repeatability and Tanaka first-acquisition evidence.
- No new sources, canonical data, classifications, aggregates, app/UI, tests, save changes, merge or deployment. GitHub Pages only; never Netlify.



## 2026-12-06 registered-source permanent-opportunity follow-up

- Verify the newest main commit and exact-commit Actions before continuing; this follow-up is documentation-only.
- Reopened registered Steam Sayoko guide: answer extraction still single-readable-source evidence; Understanding 5 condition retained; no CP values. Neoseeker and Zoel Vita pages remain inaccessible; preserve first- versus second-Hospital-Janitor-shift conflict and platform labels.
- Registered Golden Yomenaido page says Golden books remain on sale after additions; book stock dates are not expiry dates. Q18's May 23 availability is not an expiry.
- Registered Shiroku Store page lists 20% bad-weather discount (including snow in Golden) and dated stock. Pub has 34 exchange outputs; some dates are unknown. Akihiko's repeatable Ryugu Stone reward does not prove every equipment exchange is repeatable.
- Registered Tanaka table offers two sets per listed date, one order per offer, with August 21 shifted to Monday August 22 because Sunday TV access is unavailable. Missing table dates are not proof of no broadcast or no other acquisition route.
- **Still incomplete:** enumerate and reconcile every existing monthly datebook missables, books, one-time trigger and quest-deadline row against its existing owner. No exhaustive claim, new source, second catalogue, canonical data/classification/aggregate, UI, tests or save changes. No merge/deployment. GitHub Pages only; never Netlify. PR #87 untouched; PR #107 remains draft.


## 2026-12-06 — main permanent-opportunity reconciliation checkpoint

- Verified `main` at `396141554a0e5d1e4e235310afcb9a0ce61d0753`, the latest repository commit returned by history. Exact-commit GitHub Actions #3336 (run `47696980272`) completed successfully (Node smoke tests).
- Read the governing README/ROADMAP and the current sections of ITEM_ACQUISITION_RESEARCH_AUDIT.md, PRACTICAL_GUIDE_RESEARCH_READINESS.md, RESEARCH_LEDGER.md and SOURCES.md.
- Added a row-owner reconciliation in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 21 and summarized the practical implications in PRACTICAL_GUIDE_RESEARCH_READINESS.md and RESEARCH_LEDGER.md.
- Existing datebook reminders now have explicit owner dispositions: book catalogue versus quest/event rewards, invitation trigger versus follow-up event, rescue deadline versus quest cutoff, and TV/shop stock versus first acquisition.
- Key unresolved claims remain explicit: Sayoko second-source/activation conflict; full job/weather/access lifecycle; complete ordinary-shop stock; per-exchange Shiroku repeatability; Tanaka all-date/first-acquisition routes; and Q60/Q67 Guardian consumption/reuse.
- Golden Yomenaido additions are cumulative stock starts, not expiries. Q18 May 23 is availability, not expiry. Q5 remains disputed. Nov 16 is a conservative completion target for Q30/Q35/Q36/Q43/Q52, not a universal hard deadline or a Q53 cutoff. Dec 22/23/24 remain separate route-planning, trigger/conflict and absolute-deadline claims.
- No new sources, canonical gameplay data, formal classifications, aggregates, app/UI, tests, save changes or closed-month reopening. No PR changes, merge or deployment. GitHub Pages only; never Netlify. PR #87 untouched; PR #107 remains draft.
- Next bounded action: if continuing research, inspect only a specific registered-source claim from the unresolved list where an existing source provides evidence not already extracted. Otherwise return to gameplay-led work when explicitly authorized; do not repeat this datebook reconciliation.


- Enumeration refinement: the existing 32-book catalogue and all explicitly registered monthly invitation/phone trigger dates are now owner-mapped in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 21. These are existing records, not a new catalogue. Book stock dates are not expiry dates; triggers are not guaranteed events; quest and event rewards remain with their current owners.


## 2026-12-06 — targeted registered-source gap reinspection checkpoint

- Verified main at 1f6bf4c97490d511e94c0746a9c0c77851ecd8a3; exact-head Actions #3347 (run 47698195620) passed.
- Completed the explicit monthly datebook owner reconciliation and 32-book crosswalk in the prior checkpoint. Do not repeat either.
- Reopened only sources already registered in SOURCES.md. The TenSquare3 XBSX rank-up guide adds partial Devil-link CP values and a third activation claim (three separate work occasions); Steam/Zoel say two shifts and Neoseeker's indexed excerpt says the first day. Preserve all three. Steam page now displays a removal notice although the guide body remains readable in the capture.
- Rechecked job lifecycle, Croco Fur stock/access, Shiroku Pub exchange mechanics, Tanaka offer examples and Q60/Q67 Guardian dependencies. The new evidence and unresolved boundaries are in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 22 and PRACTICAL_GUIDE_RESEARCH_READINESS.md.
- Remaining unknowns: exact Hospital Janitor activation count and rainy-day job eligibility; complete ordinary-shop date/access history; repeatability of each Shiroku exchange; Tanaka alternative first-acquisition routes for every offer item; whether the Q60 Guardian fish is consumed/returned and can be reused for Q67. No direct North American Switch evidence.
- Research/documentation only. No gameplay data, classifications, aggregates, UI, tests, save changes, source discovery, merge or deployment. PR #87 untouched; PR #107 remains draft. GitHub Pages only; never Netlify.
- Next: continue only a specific unresolved registered-source claim with evidence not yet extracted, or return to gameplay-led work when explicitly authorized. Do not restart the datebook/book crosswalk.


## 2026-12-06 — Persona recommendation usability priority

User feedback: the Persona Tier Lists and Best Personas for Your Level sections are important to gameplay but currently feel empty/incomplete. Repository inspection clarifies the cause:
- `tierListsPage()` has four provisional Persona examples only (Sarasvati, Rakshasa, Jack Frost, Izanagi); it is explicitly not a full-game tier ranking.
- `levelPicks` contains 31 curated picks spanning base levels 1–93. The current-level bracket is selected from saved player level; future brackets are hidden by default. If a Persona is neither encounter-confirmed nor owned, its name/level remain visible but role, build and fusion guidance are withheld. The shortlist exists, but its useful detail is gated.
- Registered English sources support selected Persona profile facts and contextual editorial recommendations, not a complete objective tier list. Do not claim direct North American Switch verification.

**Next gameplay/UI priority (separately authorized scope):** make these two sections useful for active play. Provide clear contextual roles and reasons, separate current-level options from near-term targets, and connect recommendations to supported profile/skill/fusion information. Consider spoiler-safe display of role and rationale for the existing shortlist while retaining encounter/acquisition/provenance safeguards. Do not fabricate tiers, treat level as power, or silently rank all 226 forms.

This note does not authorize changes to UI, gameplay data, classifications, aggregates, tests, saves, PRs, merges or deployments during the current research/documentation-only pass.

## Latest research checkpoint — 2026-12-06

- `main` HEAD: `0899f8e4c253491371d120d58f366520ea931118` (latest commit in the repository's recent commit search at this check).
- The documentation-triggered Node smoke workflow #3349 (run `47700444060`) completed successfully. The `smoke` job passed; `browser-qa` was skipped. This is an automatic workflow result, not a manually initiated test or browser QA.
- Section 22 of `ITEM_ACQUISITION_RESEARCH_AUDIT.md` remains the current six-topic registered-source reinspection. No additional material evidence was found in this continuation, so no source-specific claim was promoted and no unknown was resolved.
- The existing Persona recommendation audit is section 82 of `PERSONA_DATABASE_RESEARCH.md`; the new section 83 records the user's high-priority gameplay guidance gap without changing the app or canonical data.
- PR #87 remains open/draft and untouched; PR #107 remains open/draft. No merge or deployment. GitHub Pages only; never Netlify.
- Current scope boundary: research/documentation only. Do not repeat the datebook reconciliation or 32-book crosswalk. No new sources, gameplay data, classifications, aggregates, UI, tests, save changes, PR edits, merges or deployments without new explicit authorization.

## 2026-12-06 — v0.8.37 Persona guide implementation checkpoint

The user explicitly authorized a focused UI/content pass for the Persona Tier Lists and Best Personas for Your Level sections. Implementation is recorded in `PERSONA_DATABASE_RESEARCH.md` section 84.

- The existing 31-entry `levelPicks` list and existing `skillProfiles` are reused; no new Persona records or source discoveries.
- The For Level guide now shows current-level options (within the preceding 9 base levels) and near-term targets (up to 10 levels above), with nearest-pick fallback. The full shortlist is expandable.
- Role, editorial rationale and existing build notes are visible before encounter confirmation. Fusion recipes, external recipe links and acquisition/unlock requirements remain encounter/owned-roster gated.
- Tier Lists now groups the same shortlist by Physical, Elemental/Magic, Healing/SP, Support/Defense/Utility and Flexible/General-purpose. Candidate cards are ordered by base level and stacked for mobile reading; no unsupported S/A/B ranking is asserted.
- Recommendation cards navigate to the Persona Index without changing roster or encounter-confirmation state.
- App version label is v0.8.37; service-worker cache key is refreshed.
- No canonical Persona records, fusion/acquisition facts, save schema, classifications, aggregates or sources changed. No direct North American Switch verification. PR #87 remains untouched; PR #107 remains draft. GitHub Pages only; never Netlify.
- Continue with actual gameplay feedback on whether the recommendations help during play. Do not expand to a complete 226-form ranking without separate evidence and explicit scope.
