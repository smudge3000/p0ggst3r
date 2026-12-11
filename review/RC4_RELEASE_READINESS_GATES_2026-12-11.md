# RC4 release-readiness gate review — 2026-12-11

**PRIVATE REVIEW ONLY — RC4 remains HOLD.** This report records the current state of the four remaining release gates. It is not legal clearance, public-scope approval, an iPhone test result, an existing-save backup confirmation, or release authorization.

## Exact working state

- Repository: `smudge3000/inaba-log-private-review` (confirmed private).
- Branch: `work/rc4-approved-targeted-fixes`.
- Reviewed HEAD: `c5da30e9858a21c9dabf78c8e82e9c176a3b3796`.
- Latest exact-HEAD workflow: Actions run #86, `48810478423`, “RC4 approved targeted regression checks”; conclusion **success**.
- Run #86 tested the exact HEAD above. No changes to either main branch, the public production repository, historical tests/expected values, save key/schema, or release publication state.

## Gate 1 — source rights and attribution

**Status: BLOCKED / NOT CLEARED.**

There is no finalized, owner-approved exact public payload to clear. The current populated RC4 application is a mixed private candidate, not a rights-reviewed upload. The existing Batch 12 public-scope inventory is a triage inventory, not permission or a legal determination. Its recorded dispositions are:

- 37 paths: hold for exact-content and public-need review.
- 39 paths: exclude from a new public payload; curate separate spoiler-safe attribution later.
- 30 paths: hold because there is no blanket clearance.
- 273 historical previews/files: exclude from a new upload; no deletion from private or existing public history is authorized.
- 30 runtime dependencies were recorded in that inventory.
- The targeted expression queue contains 376 records across five collections (119 school-answer, 160 Social Link progression-answer, 51 wording, 7 prompt-cue, 39 boss-data records). The queue is expressly **not exhaustive**.

The existing rights decision still applies:
- Project-code authorship and the owner's chosen license require confirmation.
- Megami Tensei Wiki-derived material requires page/revision/author mapping and compliance with applicable CC BY-NC-SA 4.0 conditions; that license does not cover official publisher assets.
- The pinned fusion-tool Unlicense concerns that upstream software only; it does not license game data or other sources.
- Written-guide prose, exact dialogue/options, expressive compilations, MTWildwood material, and images/assets have no blanket redistribution permission in the reviewed evidence.
- Attribution alone does not create permission. The SEGA streaming guideline is not a blanket license for a companion website's dialogue or guide-derived content.

Required before this gate can pass: define and hash the exact proposed public payload; review every included runtime module, inline script, data collection, external asset and dependency for actual reuse and provenance; obtain any needed permissions; confirm project authorship/license; produce accurate attribution/license notices; obtain owner approval of the exact omissions and public scope; then repeat spoiler and functional checks on that exact payload. Keep all private research and historical previews intact. No public ZIP is approved.

## Gate 2 — spoiler and optional-content audit

**Status: AUTOMATED RC4 REGRESSION PASS; exact-public-payload certification remains conditional.**

Reviewed the active runtime's spoiler/datebook rendering and the relevant release suites. The latest exact-HEAD run #86 completed:

- Chromium actual-origin browser QA: pass.
- WebKit actual-origin browser QA: pass.
- Release contracts: 90/90 in each engine.
- Reconciliation: 15/15 in each engine.
- Exact reconciliation: 35/35 in each engine.
- Research integrity: 28/28 in each engine.
- Batch 6: 17/17; Batch 7: 17/17; Batch 8: 29/29; Batch 9: 40/40; Batch 10: 30/30; Batch 11: 28/28; Batch 12: 13/13 in each engine.
- Browser run reports actual-origin save upgrade/reload/rollback, 25 pages, five Persona tabs, spoiler checks, 390px layout and invalid-save guard passing.
- Chromium additionally passed HTTPS service-worker install/control and offline reload with synthetic saved progress.

Specific inspected safeguards and regression coverage include:
- Future date-specific detail is hidden beyond seven days; exact seven-day phone/seasonal invitation and optional evening metadata boundaries are checked against eight-day absence.
- Optional homework stays metadata-only, including on reached dates; no prompt/answer or choice text is exposed by the tested views.
- Optional evening hangouts, day-off invitations, group study and invitation triggers remain neutral metadata, separate from ordinary activities and guaranteed availability.
- Future missables and identity-bearing details use the existing date/identity gates; reached encounter/boss details retain explicit lookup/confirmation safeguards.
- The runtime's seven-day helper and datebook/plan renderers apply the boundary to the reviewed paths; optional-content renderers replace scene/choice/outcome details with neutral labels.

Limit: these results certify the tested private RC4 candidate and named paths/contracts, not an as-yet undefined reduced public payload, every possible data-string combination, or physical-device behavior. Re-run the same audit after any rights-driven data removal or rewrite. Do not restore exact optional-content answers, scene text, named optional candidates or outcomes to satisfy old historical assertions.

## Gate 3 — physical iPhone Safari

**Status: NOT RUN — MANUAL DEVICE GATE OPEN.**

The 390px responsive checks and Chromium/WebKit automation are not physical iPhone Safari. No claim is made about iOS Safari, installed-home-screen behavior, touch ergonomics, actual device storage, or device-specific service-worker lifecycle. A real iPhone Safari session against an approved private test copy is still required. Use a disposable/synthetic save for QA; do not send or upload the user's personal save. Record device/iOS/Safari version, viewport, navigation, plan/datebook, Social Links, Persona, import/export, reload, offline behavior and any browser console or visual defects. Do not use a public staging URL.

## Gate 4 — existing-save backup

**Status: NOT CONFIRMED — OWNER ACTION REQUIRED.**

No personal save was accessed, exported, uploaded, or inspected in this review. Run #86's save upgrade/reload/rollback checks use isolated synthetic fixtures; they do not prove that the owner's current live save has been backed up. Earlier synthetic backup edge checks also do not establish a real downloaded file.

Before any future live-site change, the owner must export the existing save JSON from the current production site, verify that the file exists and is non-empty/openable, retain an untouched offline copy in a safe location, and record the production HEAD/version associated with it. Keep the backup private; do not attach it to GitHub, this chat, CI artifacts, or a public issue. Never clear browser storage as part of verification. This gate remains open until the owner confirms that the backup is safely stored.

## Preserved research and release boundaries

- Keep the November fusion source-owner/classification mismatch explicitly unresolved. The central `novemberFusionForecastAudit` projection names Golden Calendar + TenSquare3 and carries 15 `source_cross_checked` / 15 `verified_no_entry` classifications; the November closure rows classify all 30 as `indexed_unverified` with TenSquare3 as the sole active English reference. Golden Calendar is Japanese guidebook-derived historical provenance and is outside the active English evidence pool. A trial alignment was reverted because it contradicted a frozen historical assertion. Do not alter the historical assertion or expected value, force the totals to pass, or invent provenance.
- Preserve all source disagreements, platform labels/caveats, identity safeguards, save format, and optional-activity metadata-only policy.
- April/May remains deferred. December remains closed.
- Do not edit `tests/smoke.cjs` or historical expected values.
- Do not change either main branch, create a public payload, merge, deploy, publish, use Netlify, or authorize release.

## Decision

RC4 remains **PRIVATE HOLD**. Automated private regression/browser evidence is positive, but source-rights clearance, exact public-payload definition and review, physical iPhone Safari, and owner-confirmed existing-save backup remain release blockers. No release authorization is implied by this report.
