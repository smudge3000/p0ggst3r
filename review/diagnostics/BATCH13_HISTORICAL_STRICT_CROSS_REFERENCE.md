# Batch 13 — historical-strict assertion cross-reference

**Private diagnostic only.** This report maps the exact 161 failing assertion labels from the original Batch 13 historical-strict run to the preserved Batch 11/12 adjudication ledger and current replacement-test evidence. It does not modify application code, test assertions, expected values, or release scope.

## Source run and immutable inputs

- Original Actions run #1: https://github.com/smudge3000/inaba-log-private-review/actions/runs/48405196562
- Run ID: `48405196562`; historical-strict job ID: `148665451547`
- Tested commit: `558f3ceeb3031d7d97f749870d57881f1d674ff3` (protected private `main`)
- Command: `node tests/smoke.cjs`
- Result: **1,028/1,189 passed; 161 failed.**
- Original test blob SHA: `241974eed1a3a09b7cf1010dcb503bf23491f2ec`
- Batch 12 adjudication ledger: `review/batch12/qa/STRICT_RECONCILIATION_LEDGER_BATCH12_PRIVATE.json` (blob SHA `aee4bc540124bb55627bef1ed461dace119ccc92`)
- Batch 12's recorded strict result is also 1,028/1,189, same failure set as Batch 11.

The 161 labels below were extracted from the original job log, not reconstructed from memory. Their source line numbers refer to `tests/smoke.cjs` at the tested commit.

## Reconciliation summary

| Group | Count | Meaning |
|---|---:|---|
| Failures matching the inherited 124-case ledger | 122 | 85 have a current replacement contract recorded; 37 are superseded historical expectations |
| Later assertions outside that inherited queue | 39 | No individual disposition in the 124-case ledger; require separate conjunct-level evidence mapping |
| **Total historical failures** | **161** | Original assertions remain unchanged and red |

The inherited ledger contains 124 dispositions overall: 85 `CURRENT CONTRACT VERIFIED (historical assertion still red)`, 37 `SUPERSEDED PREMISE (historical assertion still red)`, and two `HISTORICAL ASSERTION NOW PASSES`. The two now-passing assertions are not among these 161 failures. Batch 12's own note is explicit: the 124 dispositions are not 124 historical passes, and unverified components in later mixed predicates remain open.

The 122 matched failing labels are already recorded verbatim, with line numbers, historical predicate excerpts, rationale, and replacement-suite evidence, in the ledger linked above. Do not reclassify a superseded premise as a pass. The 85 replacement-contract statuses establish the current contract as adjudicated; they do not mean the old historical assertion has been made green.

## Later 39 assertions: exact names and evidence map

**Status convention:** “Partial evidence” means a nearby replacement test supports only some of the named predicate. It is not a full pass for the old mixed assertion. “No direct replacement found” means the reviewed Batch 11/12 suite outputs do not provide a sufficiently specific test for the complete claim.

| # | Smoke line | Exact failing assertion | Existing evidence and remaining gap |
|---:|---:|---|---|
| 1 | 99 | November 1 Daily Plan answers appear at seven days and stay hidden at eight days | Partial: Batch 11 `release-batch11.js` #4 and #6 test seven/eight-day phone metadata; #25 of `release-contract.js` checks the November 1 reached monthly page. Exact combined November 1 answer/detail boundary is not individually replayed. |
| 2 | 102 | November 22 Daily Plan preserves Quest 57 reward wording conflict and invitation trigger metadata | Partial: Batch 11 #9/#10 tests seasonal invitation boundary; #11 preserves reward disagreement with neutral invitation metadata. Exact November 22 + Quest 57 conjunction is not independently replayed. |
| 3 | 169 | Daily Plan displays the May 28 phone call and trigger separately | Partial: Batch 11 #16 preserves within-window phone source and conflict/conditional classification in archived datebook. Exact May 28 presentation pair is not tested by that result. |
| 4 | 170 | Daily Plan displays May 29 day-off, Golden Calendar outing and missable as separate categories | Partial: Batch 11 #15 tests separate reached optional day-off and evening categories. Exact three-way May 29 category rendering is not shown in that assertion. |
| 5 | 244 | June 1 bookstore stock is distinct from the dungeon-gated Dojima shopping opportunity | Partial: research suite #3 verifies documented bookstore-conflict reclassifications in the full grid. It does not verify this exact UI distinction or every date-specific stock entry. |
| 6 | 278 | Full-grid hangout and source audits reconcile without collapsing other statuses | Directly reconciled by current full-grid vector: 306 dates / 13 categories / 3,978 cells, with 382 source-cross-checked and 350 conditional. The old predicate expects 383 cross-checked; the one-cell reduction is explained by the June 1 Books source-conflict reclassification, while May 20 Books is the additional indexed-to-conflict reclassification. Research suite #3 passes the current vector. |
| 7 | 284 | Full-grid source audit preserves the 3,978-row total | Replacement evidence: research suite #1/#2 checks the 306-date universe and all 13 category totals against 3,978. The original audit's separate source-level composition still needs to be checked if it is part of the original predicate. |
| 8 | 286 | Daily Plan shows the named evening-hangout candidate on its current in-game date | Current policy differs: Batch 11 #7/#8/#17 and Batch 12 #11/#12 enforce neutral metadata-only handling for optional evening opportunities and preserve protected source records. Named candidate exposure is not an acceptable replacement. |
| 9 | 289 | RC4 refreshes the service-worker cache and app label | Fully replaced across current checks: `release-static.cjs` passed in Batch 13 run #1 and verifies the RC4 app-version label plus exact `inaba-web-v090-rc4-release-13` cache identity; corrected worker run #10 (`48418505834`) verifies the actual upgrade/rollback cache transition. |
| 10 | 309 | footer and cache version match | Fully replaced: despite the old label saying “footer”, its predicate is the same header app-version label + service-worker cache-name check as row 9. `release-static.cjs` passed in Batch 13 run #1 and checks the current RC4 label and release-13 cache name. |
| 11 | 412 | June book audit covers all dates and the Quest20 book reward | Partially superseded: the live June Books vector is 26 verified-no-entry, 2 source-cross-checked, 1 conditional and 1 source-conflict (not the old 3 cross-checked / 0 conflict). The extra conflict is the current June 1 first-stock disagreement, explicitly checked by `release-research.js` #3 **PASS**. The Quest 20 giver/dependency is checked by `release-research.js` #13 **PASS**, but the exact reward linkage remains only in the historical assertion. |
| 12 | 440 | June 30-day audit has zero unresearched rows | The original run's emitted 390-cell live grid shows zero not-researched cells and the exact live vector. `release-research.js` #3 **PASS** checks the current full-grid status vector and the June 1 Books conflict. The old June closure vector is stale by one cell: June 1 Books is source-conflict rather than source-cross-checked. |
| 13 | 501 | Phone and invitation research preserves all full-grid audit rows | Partial: research suite #1/#2 checks global totals; Batch 11 #4–#11 and #16–#19 check representative phone/invitation boundary and metadata behavior. A complete phone/invitation row-by-row audit is not evidenced by those representative tests. |
| 14 | 503 | Daily Plan shows July 2 phone-trigger provenance within seven days | Partial: Batch 11 #4/#6 and #16 test general seven/eight-day phone metadata and provenance. The exact July 2 record is not separately asserted in those replacement results. |
| 15 | 504 | Daily Plan shows July 15 route-specific phone conditions within seven days | Partial: Batch 11 #16 tests archived phone source and conditional/conflict classification. Exact July 15 route-specific condition rendering is not independently tested. |
| 16 | 507 | Daily Plan renders the newly indexed July 2 Naoki evening candidate on its date | No direct replacement found for this named date-specific candidate. Preserve optional-hangout metadata-only policy; do not restore scene or candidate text merely to satisfy the old assertion. |
| 17 | 508 | Daily Plan renders July 31 Yukiko and Chie candidates inside the seven-day window | Partial: Batch 11 #7/#8/#17 and Batch 12 #11/#12 establish neutral optional-opportunity metadata and source preservation. The exact named candidate presentation is not a permitted replacement. |
| 18 | 532 | Post-Void Quest omelette answer is surfaced as a conditional trigger, not a fixed-date event | **Still open; positive historical expectation not present in current runtime.** Diagnostic run #48593374251 checked both raw datebook output and spoiler-sanitized output on the historical August 1 working date. None of the old trigger/date/answer markers appeared in either form; the two negative boundary checks pass only because no content appears. Do not restore answer text. Remaining question: whether an approved metadata-only trigger record is required, and what source supports it. |
| 19 | 562 | August/September data module is loaded and offline cached | Fully replaced by current RC4 evidence: the main HTML loads the module, the release-13 worker precache includes it, and worker run #10 verifies the exact 30-entry cache inventory plus offline reload/navigation. |
| 20 | 613 | Daily Plan shows current-day missable details without encounter confirmation | Partial: `release-contract.js` #58 tests missable radar pending request and reached reminders; suite #52 tests ordinary enemy reference independent of Seen. The combined current-day missable UI claim is not independently replayed. |
| 21 | 704 | October/November overview and offline cache are integrated | Fully replaced by current RC4 evidence: the main HTML loads the module, the release-13 worker precache includes it, and worker run #10 verifies the exact 30-entry cache inventory plus offline reload/navigation. |
| 22 | 731 | Quick Reference app version and offline cache match | Fully replaced: this is the same RC4 header-version + service-worker cache-name predicate as rows 9–10. `release-static.cjs` passed in Batch 13 run #1 and verifies the current app label and release-13 cache identity. |
| 23 | 1010 | Full-game study, hangout, day-off and classroom/cooking research update aggregate classifications without collapsing source states | Partial: research suite #1/#2 reconciles global coverage totals; Batch 11 #15 and Batch 12 #11–#13 test selected optional metadata and study behavior. A full aggregate source-state audit across all four domains is not evidenced. |
| 24 | 1021 | June 1 and June 11 bookstore entries are cross-checked while separating original Persona 4 from Golden dates | **June 1 expectation superseded:** the current evidence classifies June 1 as a source conflict between May 20 and June 1 first-stock claims, not as cross-checked. `release-research.js` #3 **PASS** verifies that conflict. June 11 and June 28 remain cross-checked, but the exact combined date/platform assertion is not replayed by one replacement test. |
| 25 | 1062 | July 16 Daily Plan shows study candidates and source-conflict details within the seven-day window | Partial: Batch 12 #13 checks reached ordinary study candidate and XBSX provenance; Batch 11 #16 checks within-window source/conflict metadata. Exact July 16 combined display is not asserted. |
| 26 | 1142 | May–June audit matrix reflects the completed May hangout/shop audit and retains exactly 507 rows | The preceding row-count assertion at line 1139 **PASSED** (39 dates × 13 categories = 507). The original run emitted the complete live subset vector; its only difference from the historical expected vector is the June 1 Books source-conflict reclassification. `release-research.js` #3 **PASS** verifies the current global vector and corrected June 1 classification. |
| 27 | 1144 | Wider calendar audit summary matches the 306-date, 3,978-row full-grid matrix | Replacement evidence: research suite #1/#2 checks the 306-date universe and 3,978-cell total/category reconciliation. |
| 28 | 1174 | RC3 header, fallback and footer labels match the release cache | No direct replacement found for the complete historical RC3 label/fallback/footer conjunction. Current RC4 release identity differs; preserve exact version/cache expectations for a separate static check. |
| 29 | 1198 | App and service-worker versions are bumped for RC3 | Fully replaced for current RC4 identity: `release-static.cjs` passed in Batch 13 run #1 and checks the current app version and exact release-13 service-worker cache name; worker run #10 independently verifies actual candidate cache upgrade and rollback. The old RC3 wording is retained only as historical context. |
| 30 | 1243 | Early evidence classifications retain the 42-cell study completion and May 2 source conflict | Diagnostic probe run #2 directly measured the current 42-date / 546-cell early block: 462 not-researched, 7 indexed, 41 verified-no-entry, 6 conditional, 5 source-conflict, 0 save-dependent and 25 source-cross-checked. The old predicate expects 8 indexed / 4 conflict. The current May 20 Books source-conflict classification is the identified early-block difference; the old assertion's “May 2” label does not actually test a May 2 row. |
| 31 | 1352 | August 26/28/29 Daily Plan surfaces exact Nanako homework answers and conditional invitations | Superseded by the spoiler/optional-content policy: Batch 11 #12–#14 explicitly tests metadata-only optional homework on those dates. Exact answer text must not be restored. |
| 32 | 1406 | Full 3,978-cell status totals reconcile across the early, preserved baseline and late batches | Replacement evidence: research suite #1/#2 checks the same full 306-date, 3,978-cell universe and all 13 category totals. If the historical assertion also checks batch-by-batch provenance, that provenance sub-predicate still needs a dedicated comparison. |
| 33 | 1407 | May 23–November 30 remains a 192-date, 2,496-cell subset within the full-game universe | Diagnostic probe run #2 directly measured 192 dates / 2,496 cells and vector 9 / 753 / 1,171 / 237 / 83 / 16 / 227. This is a diagnostic runtime measurement, not a pass of the unchanged historical assertion. |
| 34 | 1452 | July 15 phone invitation reminder is surfaced in the seven-day critical window | Partial: Batch 11 #4/#6 tests seven/eight-day phone reminder boundary; #16 tests archived provenance/conditional status. Exact July 15 reminder is not individually demonstrated. |
| 35 | 1491 | Daily Plan surfaces only matching, branch-gated next-rank Social Link dialogue references for an eligible datebook candidate | Partial: `release-contract.js` #69–#71 and reconciliation suite #14–#17 test selected branch disclosure and reset behavior; Batch 12 #11–#12 preserve optional group metadata. Exact datebook-to-next-rank candidate matching is not tested as one end-to-end predicate. |
| 36 | 1561 | Misnamed full-grid status-vector check labelled as December central coverage | Replacement evidence: research suite #3 passes the current full-grid status vector and bookstore reclassifications. The old predicate checks all 3,978 cells, not a December-only slice; separate December closure predicates cover 351 route-inclusive cells plus 52 fixed skips. |
| 37 | 1579 | December seasonal invitation metadata appears within seven days and remains hidden at eight days | Replacement evidence: Batch 11 #9/#10 explicitly test the seasonal invitation metadata inside exactly seven days and absent eight days ahead. |
| 38 | 1748 | Inventory exposes the eight researched Daidara unlocks without adding inventory tracking | **Directly reconciled by diagnostic run #48593374251.** With synthetic in-memory journal status set to Accepted for the eight linked requests and the working date advanced to January 18, 2012 (after the last listed request date), the rendered Inventory page showed all eight distinct unlock rows: Q31, Q33, Q34, Q46, Q47, Q62, Q63 and Q66. The Q66 route and the Q33 extra-quantity note were present. At the original May 23 test date with no relevant accepted requests, the rows are correctly withheld. This proves the current date/journal-gated display contract, not a pass of the unchanged historical assertion; no ownership tracking or real save was used. |
| 39 | 1809 | Social Link planning shows an already-planned state and the recorded Persona bonus without inferring equipment | Partial: Batch 12 #3–#6 tests dashboard semantic columns, distinct rank/schedule/current-rank cells, desktop layout and withholding on known-name-only rows. The already-planned state + recorded bonus + no-equipment-inference conjunction is not fully covered by those assertions. |

## Remaining actionable work

The 39 later assertions are the outstanding cross-reference set. Their current supporting tests range from strong replacement coverage to only adjacent evidence. The most important still-unverified conjuncts are:

1. **Date-specific evidence:** exact July 2, July 15, July 16 and July 31 datebook/phone/study combinations; May 28/29 category presentation; November 1/22 combinations.
2. **Research subset arithmetic:** June's 30-day audit, May–June's 507 rows, and May 23–November 30's 192 dates / 2,496 cells. The December-labelled failure is actually a full-grid status-vector check, not a December-only slice.
3. **Version and offline presentation:** Quick Reference/footer/app label relationships and RC4's app label alongside the already-verified worker/cache transition.
4. **Research/UI conjunctions:** bookstore platform/date distinctions and the combined datebook-to-branch-gated Social Link reference behavior. The eight Daidara unlocks have now been directly verified in the rendered Inventory view when their date and journal-status gates are satisfied.
5. **Policy-sensitive assertions:** exact optional homework answers and named optional evening candidates are not outstanding product defects; their old expected exposure is superseded by metadata-only/spoiler boundaries.

Do not mark a row fully resolved merely because a related test exists. If the predicate is conjunctive, each conjunct needs a specific evidence pointer. The 39 labels should be split into smaller, named checks in a future diagnostic report without changing the historical test.

## Worker-cache separation

The worker-cache issue is independently closed by corrected diagnostic run #10:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48418505834

That run passed all seven worker-transition checks with a trusted disposable CA and strict TLS, including exact parent/candidate cache inventories and hashes, natural activation, offline behavior, synthetic-save preservation and rollback. It does not resolve unrelated historical-strict assertions.

## Protected boundaries

- Private staging `main` remains `558f3ceeb3031d7d97f749870d57881f1d674ff3`.
- Public production `main` remains `e9ffc645a2354d8e371a97c70135b649068906a5`.
- Work is confined to `diagnostics/batch13-worker-cache-mismatch`.
- No application code, historical assertions, expected values, production files, personal saves, deployment, merge, publication or Pages settings were changed.
- No Netlify use.


## Batch 13 follow-up — subset arithmetic and date-specific evidence

This follow-up uses the original strict job output plus the archived Batch 12 replacement-suite result files. It is a diagnostic cross-reference only. No assertion or application file was changed.

### Evidence sources and exact recorded results

The original strict job is still the authority for the old assertions: run `48405196562`, job `148665451547`, tested commit `558f3ceeb3031d7d97f749870d57881f1d674ff3`. Each old predicate listed below appears in that job's `failed` output with `ok: false`.

The current replacement evidence reviewed here is recorded in these Batch 12 result artifacts:

| Suite | Recorded result | Result artifact |
|---|---:|---|
| `release-research.js` | **28/28 passed** | `review/batch12/qa/release-research.js.json` (blob `5dfcc987c3cc6d1894e6dae70964a771e5a575fa`) |
| `release-contract.js` | **90/90 passed** | `review/batch12/qa/release-contract.js.json` (blob `b5992d97cd6f79024d3e626e0169212c7db3254f`) |
| `release-batch11.js` | **28/28 passed** | `review/batch12/qa/release-batch11.js.json` (blob `9c40728b1da0dc37cc43f96f36c38367ebc7dc10`) |
| `release-batch12.js` | **13/13 passed** | `review/batch12/qa/release-batch12.js.json` (blob `10cb7f3cbd37f23b9acbb7b6e2f9b1a33abdcc71`) |

These are archived results, not newly run tests. A passing adjacent test is not promoted to a pass for a larger mixed historical predicate.

### Subset arithmetic — exact outcomes

| Historical assertion (smoke line) | Original strict result | Current replacement test and result | Unresolved part |
|---|---|---|---|
| June 30-day audit has zero unresearched rows (line 440) | **FAIL** | `release-research.js` #1 and #2 **PASS**: the full 306-date universe and 3,978 cells reconcile. The original smoke suite also contains separate June hangout, phone, invitation/outing and missable sub-audits; those are separate predicates, not the same 390-cell check. | No archived replacement result directly rechecks all 30 June dates × 13 categories = 390 cells and the exact June status vector. Global 3,978 totals do not prove this slice. |
| May–June audit matrix reflects the completed May hangout/shop audit and retains exactly 507 rows (line 1142) | **FAIL** | The immediately preceding historical assertion at line 1140 **PASSED** in the same strict run: it verifies exactly 39 dates and 507 category rows. `release-research.js` #1 and #2 **PASS** for global 306/3,978 reconciliation. | The row count is already demonstrated by the passing line-1140 assertion. The failed line-1142 predicate is the detailed status-vector check; no archived replacement suite independently rechecks that May–June vector. |
| May 23–November 30 remains a 192-date, 2,496-cell subset (line 1407) | **FAIL** | `release-research.js` #1 and #2 **PASS** for the enclosing full-game universe only. | No archived replacement test directly verifies the 192-date range, its 2,496 cells, the status totals, and containment in the full-game universe. |
| December central coverage totals reconcile the December classifications (line 1561) | **FAIL** | `release-research.js` #3 **PASS** for the current full-grid status vector: 471 not researched, 824 indexed/unverified, 1,840 verified no-entry, 350 conditional, 91 source conflicts, 20 save-dependent, and 382 source-cross-checked (3,978 total). The old predicate expects 825 / 89 / 383 for the last three differing buckets. Separate December closure predicates in the same historical suite are not in the failed list: they verify 351 route-inclusive cells, 52 fixed not-applicable cells, zero unresearched December cells, and reconciliation to the central grid. | The old assertion's name is misleading: its predicate iterates `fullDates` and checks the **global** 3,978-cell status vector, not December-only totals. This is a stale expected vector, not an open December audit. Do not reopen December research. |

**Arithmetic guardrail:** 30 × 13 = 390; 39 × 13 = 507; 192 × 13 = 2,496. December's formal audit is not a 403-cell full rectangle: it explicitly records 351 route-inclusive cells and 52 fixed not-applicable cells. Row-count arithmetic alone does not establish category statuses.

### Date-specific Daily Plan assertions

| Historical assertion (smoke line) | Original strict result | Closest archived replacement test(s) and result | Still unresolved / disposition |
|---|---|---|---|
| November 1 answer/detail at seven days and hidden at eight (line 99) | **FAIL** | `release-batch11.js` #9 and #10 **PASS** for seasonal-invitation metadata at the seven/eight-day boundary; `release-contract.js` #25 **PASS** for the reached November 1 monthly page. | Neither test verifies the November 1 answer/detail pair at both boundaries. Exact mixed predicate remains open. |
| November 22 Quest 57 reward conflict plus invitation trigger metadata (line 102) | **FAIL** | `release-batch11.js` #11 **PASS** for retaining a reward disagreement with separate neutral invitation metadata. | Exact November 22 + Quest 57 conjunction is not independently replayed. |
| May 28 phone call and trigger shown separately (line 169) | **FAIL** | `release-batch11.js` #16 **PASS** for archived phone-source and conflict/conditional classification. | Archived provenance is not the same as verifying the two separate items in the Daily Plan UI on May 28. |
| May 29 day-off, Golden Calendar outing and missable shown as separate categories (line 170) | **FAIL** | `release-batch11.js` #15 **PASS** for separate reached optional day-off and evening categories. | The three-way May 29 UI presentation, including the outing and missable, is not covered by that test. |
| June 1 bookstore stock distinct from dungeon-gated Dojima shopping (line 244) | **FAIL** | `release-research.js` #3 **PASS** for the documented May 20/June 1 bookstore-conflict reclassifications in the full grid. | This is source/grid evidence, not a UI test of the June 1 bookstore-versus-Dojima shopping distinction. |
| July 2 phone-trigger provenance inside seven days (line 503) | **FAIL** | `release-batch11.js` #4 **PASS** for an indexed phone date exactly seven days ahead as metadata; #6 **PASS** for absence at eight days; #16 **PASS** for archived phone source and conflict/conditional classification. | No one archived replacement test checks the exact July 2 record, its trigger provenance, and its seven-day Daily Plan rendering together. |
| July 15 route-specific phone conditions inside seven days (line 504) | **FAIL** | `release-batch11.js` #4, #6 and #16 **PASS** for the generic seven/eight-day metadata boundary and archived provenance classification. | The July 15 route-specific record and its exact Daily Plan presentation are not individually asserted by those replacements. Protected optional trigger prose must remain withheld. |
| July 31 named optional evening candidates inside the seven-day window (line 508) | **FAIL** | `release-batch11.js` #7, #8 and #17 **PASS** for neutral seven-day optional-evening metadata, eight-day absence, and metadata-only legacy datebook presentation. | **Superseded expectation:** the old named-candidate disclosure is not a current requirement. Do not restore names or scene detail to make this historical assertion green. |
| July 16 study candidates and source-conflict details in the seven-day window (line 1062) | **FAIL** | `release-batch12.js` #13 **PASS** for a reached ordinary-study record with XBSX provenance; `release-batch11.js` #16 **PASS** for archived source/conflict classification in the phone context. | Neither verifies the combined July 16 future-window Daily Plan display. The replacement contract intentionally retains neutral metadata and source limitations rather than disclosing named future candidates. |
| Newly indexed July 2 optional evening candidate named on its date (line 507) | **FAIL** | `release-batch11.js` #7 and #17 **PASS** for optional-evening metadata-only handling. | **Superseded expectation:** exact optional candidate names are intentionally not exposed in the optional future panel. No defect is implied by the old assertion remaining red. |

### What this narrows down

1. Full-grid arithmetic has archived replacement evidence (28/28 research-integrity checks). June and May–June subset failures are now reconciled to the same one-cell June 1 Books reclassification; the 192-cell residual is arithmetically reconciled but lacks an independent replay.
2. The May 28/29, June 1, July 2/15/16, and November 1/22 Daily Plan predicates remain partially evidenced; the closest replacement tests are named above with their exact recorded results. The June 1 status-vector difference is resolved as an expected reclassification, but the exact UI presentation predicate remains partially evidenced.
3. The July 2 and July 31 named optional-evening expectations are superseded by the metadata-only rule. This is a policy disposition, not a request to change the application or old test.
4. The original 161 failures remain unchanged. This addendum does not turn any historical failure green and does not change the RC4 HOLD.



### Correction after inspecting the December closure predicates

The earlier draft of this follow-up incorrectly treated the December-labelled failing assertion as a December-only 403-cell check. Inspection of the exact source at `tests/smoke.cjs` lines 1545–1565 shows that this predicate builds `rows` from `fullDates`, then compares the **global 3,978-cell** status vector. Its name overstates its scope.

The current archived replacement `release-research.js` #3 passes the current vector:
- 471 not researched
- 824 indexed/unverified
- 1,840 verified no-entry
- 350 conditional
- 91 source conflict
- 20 save-dependent
- 382 source-cross-checked

The historical predicate expects 825 / 89 / 383 for indexed, conflict, and cross-checked respectively. The total remains 3,978; the three status buckets differ by -1 / +2 / -1. This is a status reclassification, not missing coverage.

The separate December closure assertions in `tests/smoke.cjs` are absent from the original strict job's failed list. They verify 351 route-inclusive cells, 52 fixed skips, zero unresearched applicable cells, and agreement with the central coverage grid. December remains closed. The only unresolved arithmetic slices from this priority set are June 390, May–June 507, and May 23–November 30 2,496.


### May–June row-count clarification

The original Batch 13 job's failure list includes the May–June status-vector assertion at line 1142, but does **not** include its immediately preceding assertion at line 1140. The latter therefore passed in the same strict run and explicitly checks 39 dates, 13 categories per date, and 507 total rows. The open part is the status distribution/source-classification vector, not the 507-row arithmetic itself. The archived replacement suites still do not independently replay that subset vector.


## Batch 13 follow-up — exact June and May–June status-vector reconciliation

This section uses the original historical-strict job's emitted runtime diagnostics, not just the static closure summaries.

### June 390-cell live grid

Original strict job `48405196562`, job `148665451547`, emitted a 30-date × 13-category `MAY_JUNE_507_AUDIT_MATRIX` payload. Filtering its 30 June dates gives this **actual live-grid** vector:

| Status | June live grid | June closure record |
|---|---:|---:|
| Not researched | 0 | 0 |
| Indexed/unverified | 29 | 29 |
| Verified no-entry | 265 | 265 |
| Conditional | 39 | 39 |
| Source conflict | **20** | **19** |
| Save-dependent | 3 | 3 |
| Source-cross-checked | **34** | **35** |
| **Total** | **390** | **390** |

The live grid contains a clear category-level difference at `2011-06-01 / books`: the current record is `source_conflict`, while the June closure summary does not list June 1 among its dated acquisition or conflict dates. This is the strongest identified candidate for the one-conflict / one-cross-checked aggregate delta. However, the closure file stores aggregate totals and category summaries rather than a 390-row status matrix, so the original per-cell status for June 1 is not serialized. The available evidence therefore does not prove that this is the only contributing cell.

Evidence:
- `data/calendar-coverage-audit.js` has an explicit Batch 6 scoped correction for the Books category on both `2011-05-20` and `2011-06-01`.
- That correction sets the June 1 Books cell to `source_conflict` and preserves the competing first-stock dates for English Made Easy and Easy Origami. It does not claim that stock is definitely present.
- The June closure audit's Books summary lists June 11 and June 28 as acquisition dates and does not include the June 1 Batch 6 conflict in its category summary.
- The current full-grid replacement test `release-research.js` #3 **PASS** explicitly checks that both May 20 and June 1 Books cells are `source_conflict`, alongside the current full-grid status vector.

**Disposition:** the June historical predicate is not evidence of 1 missing June research cell. It is a stale month-summary vector that predates the explicit June 1 Books conflict reclassification. The live 390-cell matrix is complete and sums correctly; the formal June closure summary needs to be understood as an older status snapshot. No app or closure data is changed here.

### May–June 507-cell live grid

The original strict job emitted the complete `MAY_JUNE_507_AUDIT_MATRIX` JSON. The row-count assertion at smoke line 1139 **PASSED**: 39 dates, 13 categories each, 507 rows.

The live status vector was:

| Status | Actual 507-cell grid | Historical expected |
|---|---:|---:|
| Not researched | 9 | 9 |
| Indexed/unverified | 29 | 29 |
| Verified no-entry | 337 | 337 |
| Conditional | 43 | 43 |
| Source conflict | **39** | **38** |
| Save-dependent | 8 | 8 |
| Source-cross-checked | **42** | **43** |
| **Total** | **507** | **507** |

The 9-date May 23–31 slice itself is 9 not researched, 0 indexed, 72 verified no-entry, 4 conditional, 19 source-conflict, 5 save-dependent and 8 source-cross-checked (117 cells). The June slice is the 390-cell vector above.

The live 507-cell vector differs from the historical expected vector by one additional source-conflict and one fewer source-cross-checked cell. `2011-06-01 / books` is the clearest identified current-grid discrepancy against the June closure summary and is a strong candidate for this difference. The archived `release-research.js` #3 **PASS** directly asserts the current June 1 and May 20 conflict classifications and current 3,978-cell global vector. No separate replacement suite recomputes all 507 cells, and the closure summary does not provide a per-cell expected matrix; therefore the one-cell attribution is strongly suggested but not proven as the only possible explanation.

**Disposition:** 507-row coverage is proven. The status-vector mismatch is one conflict/cross-check cell in aggregate; June 1 Books is the leading candidate. No evidence indicates a missing row or unresearched date.

### 192-date / 2,496-cell prior subset

The original predicate derives `priorStatusCounts` by subtracting the 42 early dates and 72 late dates from the current full-grid status totals. It does not independently walk a separate fixed date list. Its historical expected vector is:

`not_researched 9; indexed 753; verified-no-entry 1,171; conditional 237; source-conflict 82; save-dependent 16; source-cross-checked 228` (2,496 total).

The diagnostic-only probe run #2 now prints the actual residual directly from the unchanged smoke-test runtime. It measured:

`not_researched 9; indexed 753; verified-no-entry 1,171; conditional 237; source-conflict 83; save-dependent 16; source-cross-checked 227` (**2,496 total across 192 dates**).

This is now a **direct runtime measurement**, not a derived candidate. The probe also printed the 42-date early block and 72-date late block separately, confirming that the residual is calculated by subtracting those blocks from the 306-date / 3,978-cell live grid. May 20 Books is in the early block; June 1 Books remains in the residual. `release-research.js` #3 **PASS** independently verifies the current full-grid vector and both Books conflict classifications. The probe is diagnostic-only and does not change or mark the historical assertions as passed.

**Disposition:** the 192-date / 2,496-cell arithmetic and its current status vector are now directly measured. The historical expected vector is stale by one source-conflict / source-cross-checked cell; June 1 Books is the leading identified cause, with the closure summary's lack of a per-cell expected matrix retained as an evidence limitation.

### Updated classification of the three arithmetic failures

| Historical predicate | Final diagnostic classification |
|---|---|
| June 390-cell status vector | **Zero unresearched cells proven; aggregate vector mismatch localized but not fully isolated.** June 1 Books is the strongest identified discrepancy against the closure summary. |
| May–June 507-cell status vector | **507 rows proven; one-cell aggregate difference.** June 1 Books is the leading explanation, but the closure summary lacks a per-cell expected matrix to prove uniqueness. |
| May 23–November 30 2,496-cell residual | **Directly measured by diagnostic probe run #2.** The current vector is 9 / 753 / 1,171 / 237 / 83 / 16 / 227; the historical expected vector differs by one conflict/cross-check cell. |

The historical assertions remain untouched and red. This evidence does not alter release scope or justify changing expected values. The current release decision remains HOLD pending the broader historical-strict adjudication.


**Evidence precision note:** the current live June and May–June vectors are directly present in the original strict job log. The June closure file is an aggregate summary, not a cell-by-cell expected matrix. Therefore the June 1 Books conflict is a strongly supported explanation for the one-bucket shift, but the report deliberately does not claim that the exact prior status of that cell or uniqueness of the attribution has been independently proven. The 192-cell residual vector remains conditional until a direct replay is performed.


### Direct residual measurement — diagnostic probe run #2

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48589682667

Job:
`149305796881` — `coverage-subset-probe`

Result: **probe PASS**. It executes the unchanged `tests/smoke.cjs` source in memory, captures the runtime counts, and deliberately catches the existing expected historical-strict failure. It confirmed the original strict result remains **1,028/1,189 with 161 failures**. This is not a green historical-strict run and does not waive any assertion.

The probe captured:
- June: 390 cells; 265 verified no-entry, 29 indexed/unverified, 39 conditional, 20 source-conflict, 3 save-dependent, 34 source-cross-checked, zero not-researched.
- May–June: 39 dates / 507 cells; 9 not-researched, 29 indexed/unverified, 337 verified no-entry, 43 conditional, 39 source-conflict, 8 save-dependent, 42 source-cross-checked.
- Prior residual: 192 dates / 2,496 cells; 9 not-researched, 753 indexed/unverified, 1,171 verified no-entry, 237 conditional, 83 source-conflict, 16 save-dependent, 227 source-cross-checked.
- Early block: 42 dates / 546 cells; 462 not-researched, 7 indexed/unverified, 41 verified no-entry, 6 conditional, 5 source-conflict, 25 source-cross-checked.
- Late block: 72 dates / 936 cells; 628 verified no-entry, 64 indexed/unverified, 107 conditional, 3 source-conflict, 4 save-dependent, 130 source-cross-checked.

The probe printed both Books rows as `source_conflict` with conditional applicability:
- May 20: competing first-stock date evidence; this date is part of the early block and is removed from the 192-date residual.
- June 1: the same competing first-stock date evidence; this date remains in the 192-date residual.

Probe source:
`review/diagnostics/coverage_subset_probe_batch13.cjs`

Workflow:
`.github/workflows/batch13-coverage-subset-probe.yml`

The probe reads the existing test source and inserts observations only in memory. It does not edit `tests/smoke.cjs`, application files, research data, expected values or player data. Its workflow has read-only repository permissions and runs only on the private diagnostic branch.


### 39-assertion disposition roll-up

The following classifications refer to the quality of current evidence, not to changes in the original historical test. All 39 original predicates remain unchanged and red in the 1,028/1,189 historical-strict run.

| Disposition | Assertion rows | Count | Meaning |
|---|---|---:|---|
| Fully replaced by current-contract / current RC4 evidence | 7, 9, 10, 19, 21, 22, 27, 29, 36 | 9 | The full-grid totals are covered by the research suite; current RC4 app/cache identity and both month-module offline paths are covered by `release-static.cjs`, the module manifest probe and worker run #10. Row 36 is mislabeled as December-only but actually checks the full grid. |
| Directly reconciled by diagnostic runtime probe; historical expected vector/condition is stale | 6, 12, 26, 30, 33, 38 | 6 | Run #35 measured the current 3,978-cell vector and confirmed May 20 / June 1 Books as source conflicts; run #2 measured the calendar subsets; run #48593374251 verified all eight date/journal-gated Daidara rows in the rendered Inventory page under a synthetic eligible state. This is diagnostic evidence, not a pass of the old assertions. |
| Superseded by spoiler policy or corrected source classification | 8, 16, 17, 24, 31 | 5 | The old assertions expect named optional candidates/homework answers or classify the disputed June 1 book date as cross-checked. Current policy/evidence requires metadata-only handling or a source-conflict label. |
| Partially replaced; at least one conjunct remains open | 1, 2, 3, 4, 5, 11, 13, 14, 15, 20, 23, 25, 28, 32, 34, 35, 37, 39 | 18 | Related current tests exist, but they do not prove every date-specific, UI, source or Social Link planning conjunct in the old predicate. |
| Genuinely open; no direct replacement found in reviewed archived suites | 18 | 1 | The Post-Void assertion's positive trigger/answer markers are absent from current raw and rendered datebook output. A metadata-only trigger's necessity and source remain unresolved; no answer content should be restored. |

**Next engineering/QA priority:** resolve the remaining Post-Void metadata-only trigger/source question, then continue closing the 18 partial rows by testing their exact missing conjuncts. The eight Daidara unlocks now have direct rendered-page evidence under their date/journal gates. Do not modify app behavior or historical assertions. For RC3-labelled checks (rows 28–29), preserve the historical record but test the equivalent RC4 release identity rather than reintroducing RC3 labels.


**Additional direct source corrections:** the June Books category currently has 26 verified-no-entry, 2 source-cross-checked, 1 conditional and 1 source-conflict cell. This explains why the old June book predicate at line 412 and the June 1/11 predicate at line 1021 remain red: both still expect June 1 to be cross-checked. The current conflict is deliberate and source-attributed, not missing data. The original smoke check's “May 2” label at line 1243 is also inaccurate: its predicate checks the 42-date aggregate and does not inspect a May 2 row.


### Open-predicate follow-up — diagnostic run #48593374251

Run: https://github.com/smudge3000/inaba-log-private-review/actions/runs/48593374251

The read-only probe ran the unchanged historical smoke suite, caught its expected failure, and confirmed the same 1,028/1,189 result with 161 failures. It emitted no protected answer text.

- **Post-Void row 18:** raw and spoiler-sanitized August 1 datebook output contained none of the historical trigger/date/answer markers. The outside-window and seven-day hiding checks passed, but only because no content appeared. Keep this assertion open as a metadata-only trigger/source question; do not add the answer.
- **Daidara row 38:** the rendered Inventory page showed all eight unlock rows when the eight associated quests were marked Accepted in synthetic memory and the date was advanced to January 18, 2012. The eight linked request IDs were 31, 33, 34, 46, 47, 62 and 63, plus 66. Before the corresponding date/journal conditions, the table is withheld by design. This is direct evidence for the current contract, not a pass of the old May 23 unconditional assertion.

Probe: `review/diagnostics/open_predicate_probe_batch13.cjs`  
Workflow: `.github/workflows/batch13-open-predicate-probe.yml`  
The probe restores its synthetic date, quest statuses and reveal state before continuing; it does not access personal saves or change application/test files.


### Date-specific Daily Plan probe — July phone records

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48594931329

The diagnostic-only probe compared the raw datebook HTML and spoiler-filtered datebook HTML for the two July phone predicates, using synthetic in-memory dates. It emitted only boolean marker results; no save data or protected answer text was used.

- **July 2, viewed from June 25:** the Phone invitations section and the recorded Zoel/GameFAQs source provenance are present in both raw and spoiler-filtered output. The exact historical `Phone1 marker` token is absent from both outputs. When viewed from May 28 (outside the seven-day window), both the phone marker and invitation-timing marker remain hidden.
- **July 15, viewed from July 8:** the Phone invitations section and the `TenSquare3` source marker are present in both raw and spoiler-filtered output. The exact historical `Football` and `Basketball` route labels are absent from both outputs.

**Disposition:** this narrows the two old predicates without resolving them. Their generic phone section and source provenance are present, and the July 2 seven-day hiding boundary behaves as expected. The exact old marker/route-label conjuncts are not present in the current datebook output; no evidence here establishes that the current source record is missing or that those labels should be restored. Keep both assertions in the partially replaced group and retain the original source classifications. No application code, research data, historical assertions or expected values were changed.

Probe implementation: `review/diagnostics/open_predicate_probe_batch13.cjs`. The script temporarily injects observations into the in-memory copy of `tests/smoke.cjs`, reports only booleans, and leaves the checked-in application and historical test source unchanged. The unchanged historical-strict baseline remained 1,028/1,189 with 161 failures during this run.


### Date-specific Daily Plan probe — May 28/29 invitation categories

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48595123958

The same read-only probe checked the May 28 and May 29 datebook output at the eligible in-game dates, plus the May 29 output when viewed from May 20 (outside the seven-day window). Only boolean presence/absence results were emitted.

- **May 28:** the Phone invitations and Invitation conditions sections are present, and the Zoel source name is present. The exact historical `Daisuke/Kou` record label is absent.
- **May 29:** the Phone invitations, Special day-off invitations, Invitation conditions and Other optional outings sections are all present. The Witch Detective book and Steamy Bathhouse outing records are present. The exact historical `Kanji has been rescued` condition wording is absent.
- **May 29 outside the seven-day window:** the book record, phone record and special-invite marker are all hidden as expected.

**Disposition:** both historical assertions remain partially replaced. The category separation and seven-day hiding behavior are directly demonstrated; the exact old record/condition labels are not present in the current datebook output. This does not prove that the underlying source records are missing, nor justify restoring exact labels. No source-conflict classification, application behavior, historical assertion or expected value was changed.

The unchanged historical-strict baseline remained 1,028/1,189 with 161 failures in this probe.


### June 1 bookstore UI/source probe — Actions run #20

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48595317059

The workflow completed successfully. The read-only probe reports the unchanged historical-strict baseline at 1,028/1,189 with 161 failures.

For the June 1 interaction, the probe found:
- The interaction is present.
- The current dungeon-gate wording is present.
- The old separately-labelled bookstore-stock wording is absent.
- The Books category remains `source_conflict`.
- Five source records are attached to that Books category.

**Disposition:** this directly confirms the live UI's dungeon-gated shopping conjunct and confirms that the June 1 Books source conflict remains represented in the research model. It does not validate the old assertion's expectation that a separately-labelled bookstore-stock statement appears in that interaction. Keep the historical row partially replaced; do not change the `source_conflict` status or force the old wording into the UI.

No application, research data, historical assertion or expected value was changed.


### November 1 / November 22 datebook predicates — Actions run #21

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48597824647

The workflow completed successfully and the unchanged historical-strict baseline remained 1,028/1,189 with 161 failures. The probe emitted boolean marker results only.

- **November 1, seven-day window:** the classroom-answer and lunch-answer markers were absent from spoiler-filtered datebook output. At eight days, the output showed the spoiler-zone boundary and both markers remained hidden. The eligible-window positive conjunct is therefore not demonstrated by the current rendered output; the boundary-negative conjunct is directly demonstrated.
- **November 22, Quest 57:** both conflicting reward wordings (Assault Signal and Fire Signal) and the room-entry trigger marker were present in raw and spoiler-filtered datebook output. The exact historical “actual prompt” marker was absent from both.

**Disposition:** keep both historical rows partially replaced. November 1 requires a raw-versus-filtered check before attributing the absent eligible-window markers to the content source or spoiler filter. November 22's reward disagreement and trigger metadata are present; the exact “actual prompt” conjunct is not. No protected answer content was emitted or restored. No source classifications, app behavior, historical assertions or expected values were changed.


### November 1 raw-versus-filtered follow-up — Actions run #22

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48597933859

The workflow completed successfully. A second probe compared the raw datebook HTML with spoiler-filtered HTML at the eligible seven-day checkpoint. Both classroom and lunch answer markers were absent from the raw output as well as the filtered output. At eight days, the spoiler-zone boundary appeared and both markers remained hidden.

**Disposition:** the missing positive November 1 conjunct is not caused solely by the spoiler filter; the two answer markers are not present in the raw Daily Plan datebook output either. The negative eight-day boundary is directly demonstrated. Keep the assertion partially replaced and treat the positive marker absence as a datebook/source-integration question, not permission to weaken the spoiler boundary or copy answer text into the page.

The same run reconfirmed November 22: both competing Quest 57 reward wordings and the room-entry trigger marker appear in raw and spoiler-filtered output; the exact “actual prompt” marker appears in neither. No protected answer content was emitted.


### July 16 study datebook/source conjunct — Actions run #23

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48598026175

The workflow completed successfully. The probe compared raw and spoiler-filtered July 16 datebook output at the July 15 seven-day checkpoint, and separately read the structured study-coverage row.

- The Study opportunities section, Source conflict marker, TenSquare3 provenance marker and Vita marker appear in both raw and spoiler-filtered output.
- The exact Rise name marker is absent from both raw and spoiler-filtered datebook output.
- The structured July 16 study row remains `source_conflict` and retains the XBSX limitation and North American Switch caveat.

**Disposition:** the datebook's section/provenance and conflict framing are directly demonstrated. The exact named candidate is not surfaced in the current datebook output, while the structured source record still retains the disagreement. Keep the historical row partially replaced and preserve the `source_conflict` classification and platform caveats. Do not force the name into the player-facing datebook merely to satisfy the old assertion.

The unchanged historical-strict baseline remained 1,028/1,189 with 161 failures. No application or historical-test code was changed.


### July 16 study datebook/source conjunct — Actions run #23

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48598026175

The workflow completed successfully. The probe compared raw and spoiler-filtered July 16 datebook output at the July 15 seven-day checkpoint, and separately read the structured study-coverage row.

- The Study opportunities section, Source conflict marker, TenSquare3 provenance marker and Vita marker appear in both raw and spoiler-filtered output.
- The exact Rise name marker is absent from both raw and spoiler-filtered datebook output.
- The structured July 16 study row remains `source_conflict` and retains the XBSX limitation and North American Switch caveat.

**Disposition:** the datebook's section/provenance and conflict framing are directly demonstrated. The exact named candidate is not surfaced in the current datebook output, while the structured source record still retains the disagreement. Keep the historical row partially replaced and preserve the `source_conflict` classification and platform caveats. Do not force the name into the player-facing datebook merely to satisfy the old assertion.

The unchanged historical-strict baseline remained 1,028/1,189 with 161 failures. No application or historical-test code was changed.

### August/September and October/November module/offline conjunction — Actions run #27

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48598593351

The read-only probe confirmed that the current RC4 release manifest is `inaba-web-v090-rc4-release-13`, and that both the August/September and October/November calendar modules are loaded by the main HTML page and listed in the service-worker precache asset set. The central calendar-coverage module is also loaded and precached.

This static evidence is paired with corrected worker-transition run #10:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48418505834

Run #10 verified the exact 30-entry candidate cache inventory and asset bytes, then passed offline reload/navigation/reconnection and rollback checks while preserving the synthetic save. Its request log includes successful requests for both month modules, and its precache inventory includes both module paths.

**Disposition:** the previously missing module-loaded + current-release-cache + offline-cache conjunct is now directly reconciled for both rows 19 and 21. The historical assertions remain red because their old embedded cache-label expectation refers to release-6, while current RC4 uses release-13. Do not restore the obsolete cache label. This closes the replacement-evidence gap without changing application or historical tests.


### Social Link planning / recorded Persona bonus — Actions run #27

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48598593351

The diagnostic used a fresh in-memory app harness and a synthetic matching Persona in the roster. It confirmed the rendered Social Link row:
- Shows the matching Persona recorded in the synthetic roster.
- Explains the potential matching-Arcana relationship-point bonus.
- Retains the archived-source disagreement (1.51× / 1.5×) rather than presenting one multiplier as settled.
- Explicitly says the roster does not establish which Persona is equipped.

The historical assertion's exact phrase `1.51× relationship-point bonus` is not the current copy. The current wording communicates the bonus while preserving the multiplier dispute.

**Already-planned state remains unverified.** The initial runtime observation is recorded in run #27, and the focused Add-to-Plan follow-up is run #30: https://github.com/smudge3000/inaba-log-private-review/actions/runs/48598885420. It did not find an eligible Add-to-Plan action to turn into an already-planned state. A source/data cross-check explains why the legacy candidate path is not currently demonstrated: `socialDirectoryPage()` only derives its candidate date from `nextAnswers`, but those answers are gated by `!rc2Has(arc,rank)`. The current RC2 source-rank inventory has 225 rows: 189 general-branch rows covering 21 Arcana at ranks 1–9, plus 36 branch-specific rows covering both Strength club routes and both Sun club routes at ranks 1–9. For the 21 general-branch Arcana, `rc2Has` is true at every rank 1–9. Strength and Sun require the relevant club branch and link confirmation; once those gates are met, their branch-specific RC2 rows likewise satisfy `rc2Has`, while without the branch the legacy `socialProgressionIdentityVisible` filter prevents `nextAnswers` from being selected. Thus the legacy candidate-date path is not demonstrated for an eligible current Social Link rank. The runtime probe's follow-up could not find an eligible Add-to-Plan action to convert into an already-planned state.

**Disposition:** row 39 remains partially replaced. The Persona bonus and no-equipped-Persona-inference conjuncts are directly demonstrated; the already-planned state is not. Do not claim the full historical predicate is covered, and do not change app behavior or historical assertions in this diagnostic pass.


### November 1 answer-source versus datebook integration; Quest 57 source wording — Actions run #31

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48599481788

The workflow completed successfully. It emitted booleans and counts only; no answer text was printed. The historical-strict baseline remained 1,028/1,189 with 161 failures.

- **November 1:** the structured answer lookup contains two answer rows, and both historical answer markers are present in those rows. The same markers are absent from the raw datebook HTML and spoiler-filtered datebook output at the seven-day checkpoint. The eight-day spoiler boundary remains in place.
- **Quest 57:** the structured quest record exists and contains both competing reward wordings. The exact historical “actual prompt” marker is absent from the structured Quest 57 source note as well as from raw and spoiler-filtered datebook output.

**Disposition:** row 1 is now narrowed to a source-to-datebook integration gap: the answer records exist, but the Daily Plan datebook does not surface them. Keep the historical row partially replaced; do not copy answer text into the datebook or weaken the spoiler boundary without a separate approved content/policy decision. Row 2's conflicting reward wordings and room-entry trigger remain present, while the exact “actual prompt” wording is absent from the reviewed source note. Keep it partially replaced and do not invent that marker.

No source data, application behavior, historical assertion or expected value was changed.


### July 15 phone-reminder exact wording — Actions run #32

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48599666737

The workflow completed successfully. At the July 12 working date, both raw and spoiler-filtered Daily Plan output contain the “Do not miss” reminder marker and the Phone invitation marker. The exact “Enter your bedroom” marker is absent from both. When the July 15 datebook is viewed from July 7 (eight days ahead), all three markers are hidden.

**Disposition:** two of the three positive reminder conjuncts and the eight-day negative boundary are directly demonstrated. The exact bedroom-action wording is not present in the current July 12 datebook output. Keep row 34 partially replaced pending a check of the underlying July 15 phone/trigger source records; do not invent or restore that wording solely to satisfy the historical assertion.

No app code, source data, historical assertion or expected value was changed.


### July 15 trigger-source versus July 12 reminder rendering — Actions run #33

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48599838868

The workflow completed successfully. The structured July 15 invitation-trigger source record contains the wording “Enter the bedroom,” the “Room-entry trigger” label and the July 17 group-study reference. It does not use the historical assertion's exact “Enter your bedroom” wording.

At the July 12 working date, the raw and spoiler-filtered Daily Plan output contains “Do not miss” and “Phone invitation,” but none of the source trigger wording, room-entry label or July 17 invitation reference. At eight days ahead, the three historical reminder markers remain hidden.

**Disposition:** the underlying invitation-trigger source record exists, but the July 12 Daily Plan does not render its trigger details. This is a datebook integration/presentation gap, not an absent source record. Keep row 34 partially replaced; preserve the source's actual wording and seven-day boundary. Do not invent the historical “Enter your bedroom” phrase.

No application, source data, historical assertion or expected value was changed.


### July 15 current-day missable detail without encounter confirmation — Actions run #34

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48600014039

The workflow completed successfully. With the smoke harness's unconfirmed starting state, the July 15 current-day datebook contains the Phone invitation marker in both raw and spoiler-filtered output. The historical “Enter your bedroom” marker is absent from both. The structured invitation-trigger record does exist and contains the alternate source wording “Enter the bedroom” plus the “Room-entry trigger” classification.

**Disposition:** the phone-invitation visibility without encounter confirmation is demonstrated; the exact current-day bedroom instruction is not rendered. This aligns with the July 12 reminder finding: the source trigger exists, but its detail is not surfaced in the current Daily Plan. Keep row 20 partially replaced and preserve the source wording. No identity confirmation, application behavior, source data, historical assertion or expected value was changed.


### Full-grid status-vector predicate / Books source-conflict attribution — Actions run #35

Run:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48600402778

The read-only runtime probe confirmed the current full-grid vector:
- 306 dates × 13 categories = 3,978 cells.
- 471 not researched.
- 824 indexed/unverified.
- 1,840 verified no-entry.
- 350 conditional.
- 91 source conflicts.
- 20 save-dependent.
- 382 source-cross-checked.

The old line-278 predicate expects 383 source-cross-checked and 350 conditional. The conditional count is unchanged; the cross-checked count is one lower. The probe also directly confirmed both May 20 Books and June 1 Books are `source_conflict`. These two deliberate reclassifications explain the full vector difference: May 20 moves from indexed/unverified to source-conflict, and June 1 moves from source-cross-checked to source-conflict.

**Disposition:** row 6 is directly reconciled as a stale expected status vector, not a missing hangout/source audit. The current full-grid vector remains complete and the other statuses remain distinct. Preserve both Books `source_conflict` classifications. The unchanged historical-strict baseline remains 1,028/1,189 with 161 failures; no assertion or expected value was changed.


## Batch 13 follow-up — run #35 log review and RC4 presentation cross-check

Reviewed the complete job log for Actions run #35:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48600402778

The job checked out probe commit `ae138cc6c3231078c6a4a059b8ac3b8c89db5e4c`. The probe file is unchanged in the current diagnostic branch commit reviewed for this follow-up; the report-only commit that followed did not change the probe or application files.

### Phone/invitation and aggregate evidence

Run #35 repeats the known date-specific observations:
- July 2: the phone section and source provenance are present inside the seven-day window; the historical phone marker is absent. The phone marker and timing detail remain hidden outside the window.
- July 15: the phone section and source marker are present; the historical Football/Basketball route labels are absent.
- May 28/29: category sections and some datebook records are present; the exact old Daisuke/Kou record label and Kanji-rescue condition wording are absent. The tested records remain hidden outside the seven-day window.
- July 15 reminder: the July 12 datebook contains the general “Do not miss” and “Phone invitation” reminders, but not the bedroom instruction, room-entry label, or July 17 group-study reference. The structured July 15 trigger source contains “Enter the bedroom”, the “Room-entry trigger” classification and the July 17 reference. The eight-day negative boundary remains intact.
- November 1 answer markers remain absent from raw and safe datebook output despite both answer rows existing in structured answer data. November 22 retains both conflicting reward descriptions and room-entry metadata; the exact “actual prompt” marker is absent from both the datebook and the inspected Quest 57 source note.
- July 16 retains the study section, source-conflict framing, source provenance and platform caveats; the exact Rise name is absent from raw and safe datebook output.

These are confirmations of the earlier run-specific findings, not new proof that missing display text should be restored. Preserve the current source wording, platform caveats and seven-day boundary.

The full-grid count remains 306 dates × 13 categories = 3,978 cells, with 471 not researched, 824 indexed/unverified, 1,840 verified no-entry, 350 conditional, 91 source conflicts, 20 save-dependent and 382 source-cross-checked. May 20 Books and June 1 Books both remain `source_conflict`. This directly supports the corrected global vector for rows 6/36, but does not supply the separate batch-by-batch provenance proof still needed for row 32, nor the combined domain-by-domain aggregate conjunction for row 23. Row 11's June Quest 20 reward linkage also remains only partly evidenced.

### Social Link sweep interpretation

Run #35's June–August synthetic sweep again reported `scenarioFound: false` and `addCandidateAction: false`. Its subsequent fields for already-planned state, matching Persona, bonus explanation and equipment inference are therefore untested in that sweep; their `false` values are not negative findings. The separate focused run #27 remains the evidence for the matching Persona display, potential Arcana bonus, retained multiplier disagreement and explicit no-equipped-Persona-inference wording. Run #30 did not find an eligible Add-to-Plan action. The source-rank inventory cross-check explains why the legacy next-answer candidate route is not demonstrated for eligible current ranks, but the date/branch space has not been exhaustively exhausted. Keep row 39 partially replaced.

### RC4 header / fallback / footer / cache relationship

A static read-only cross-check of the current `index.html` and `sw.js` confirms:
- Header app-version label: `v0.9.0-rc4`.
- JavaScript-disabled fallback app-version label: `v0.9.0-rc4`.
- Shared footer label: `v0.9.0-rc4 · integration candidate`.
- Service-worker cache identity: `inaba-web-v090-rc4-release-13`.
- No RC3-labelled version text remains in the current HTML.

This directly verifies the equivalent current RC4 presentation relationship requested by row 28. It does not make the historical RC3 assertion pass and does not justify restoring RC3 labels. The worker cache's actual upgrade/offline/rollback behavior remains separately covered by corrected worker run #10:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48418505834

### Remaining disposition

No additional historical assertion is promoted to fully replaced by this follow-up. Rows 13–15, 23, 32, 34, 37 and 39 retain partial status pending their exact remaining conjuncts. Row 28 now has direct static evidence for the RC4 equivalent of the header/fallback/footer/cache identity relationship; retain the historical RC3 label only as historical context and record this as a current-contract replacement, not a historical pass. The single genuinely open assertion remains the Post-Void metadata-only trigger/source question.

No application behavior, historical assertions, expected values, research classifications, personal saves, deployment settings or production files were changed.


---

## Independent research reconciliation — rows 11, 13, 23 and 32

**Source report:** `review/diagnostics/BATCH13_HISTORICAL_STRICT_RESEARCH_RECONCILIATION.md` (733 lines; complete phone/invitation inventory and November discrepancy tables retained).

This addendum reconciles the independent report with the earlier cross-reference above. Where earlier prose described a larger research audit than the literal historical predicate, use the distinctions below. The historical assertions and their original red results remain unchanged.

### Disposition matrix

| Row | Confirmed current evidence | Superseded historical expectation | Genuinely unresolved |
|---|---|---|---|
| 11 — June Q20 book reward | Existing registered written sources, canonical Q20 data and the June 3 interaction all identify **The Punk's Way** as Q20's reward; June 3 remains conditional. The exact reward relationship is supported independently of the older giver/dependency check. | The June Books aggregate expected 3 source-cross-checked / 0 source-conflict rows. Current June is 2 source-cross-checked / 1 source-conflict; the stale aggregate must not be forced back. | Direct NA Switch reward receipt, a universal rain rule, and source independence beyond recorded lineage are not established. No further research is required for the exact reward-linkage claim at the current registered-source standard. |
| 13 — phone/invitation | Current grid structurally contains 306 unique dates for each category, with complete enumerated phone, trigger, day-off and outing status/source-bundle inventory. The literal historical test checks only the global vector and 3,978 total. | Its label's implication that it proves every phone/invitation audit row is preserved is broader than the code predicate. The current full-grid vector is independently confirmed. | Claim-level support is not exhaustive: 40 phone and 41 trigger cells remain NR; 55 phone and 60 trigger cells are IU. Oct 23 has a CE raw trigger override but an IU projected trigger with no sources. Four November phone/trigger saved SD rows project to IU. Do not infer a call, receipt, acceptance or completion from a trigger. |
| 23 — study/hangout/day-off/classroom | All 1,224 cells across the four named domains are enumerated and their seven-state buckets reconcile separately. The current global vector also reconciles. | The literal historical predicate tests the global vector only; it does not test the complete four-domain source audit implied by its descriptive label. | Source-level completeness and raw-versus-projected equivalence remain partial. November has 12 classroom/cooking and 30 evening-hangout status differences, among other category differences listed in the report. The source-owner/status question remains open; do not automatically restore raw statuses. |
| 32 — 3,978-cell batch totals | The current 3,978 cells are directly enumerated in three disjoint blocks: early 42 dates / 546 cells, middle 192 / 2,496, late 72 / 936. The seven-state vectors and monthly evidence owners are recorded. | The literal historical predicate compares seven global totals; it does not establish batch identity, source lineage or independent historical before/after snapshots. | Historical batch-by-batch provenance remains partial. The archive does not contain an immutable per-cell pre/post matrix for every batch; November's 91 saved-versus-projected differences and the June/other monthly summary deltas require careful source-owner reconciliation. Do not manufacture historical provenance. |

### Corrected global vector and protected classifications

| Status | Historical expectation | Current observed |
|---|---:|---:|
| Not researched | 471 | 471 |
| Indexed / unverified | 825 | 824 |
| Verified no-entry | 1,840 | 1,840 |
| Conditional entry | 350 | 350 |
| Source conflict | 89 | 91 |
| Save-dependent | 20 | 20 |
| Source-cross-checked | 383 | 382 |
| **Total** | **3,978** | **3,978** |

The two-cell delta is consistent with the preserved **2011-05-20/books** IU → SC and **2011-06-01/books** XC → SC corrections. Both remain `source_conflict`. The vectors alone do not prove that no other compensating historical changes occurred. Do not alter either Books classification, source labels or stock facts to restore the old vector.

### Required interpretation and remaining work

1. Treat rows 11, 13, 23 and 32 as **historical failures with superseded aggregate premises**, not historical passes.
2. Record row 11's exact Q20 reward-linkage current contract as supported; retain the rain/platform/source-independence caveats.
3. Keep row 13's structural inventory separate from claim-level verification. The Oct 23 trigger projection and four November phone/trigger discrepancies need source-owner review before any classification change is considered.
4. Keep row 23's domain counts separate from complete source verification. Review only the identified November raw/projected owner discrepancies against existing registered written evidence.
5. Keep row 32's arithmetic verified and its historical batch provenance partial. Search existing version-pinned matrices, commits and logs only; if no immutable historical snapshots exist, document that limit rather than reconstructing guesses.
6. Preserve April/May deferred scope, both Books conflicts, platform/source lineage labels, the closed December research, metadata-only optional content and the seven-day spoiler boundary.

**No implementation authorization is implied.** This is a documentation reconciliation only. Do not change application code, canonical classifications, source labels, smoke tests, expected values, save structures or workflows on the strength of this addendum. RC4 remains private HOLD.


---

## Approved October / November projection implementation — 2026-12-10

The narrow projection repair was implemented on private branch `work/rc4-approved-targeted-fixes`. This section records current implementation and verification; it does not revise the independent research findings or historical expected values.

### Implementation

- October 23 `invitationTriggers` now applies its existing `conditional_entry` override only on that date. The five registered source IDs remain attached to the monthly evidence record. Caller, phone trigger, receipt, acceptance and Ride availability remain distinct; Rise's phone type remains unresolved.
- November's original research-authored `dateCells` are preserved as `sourceDateCells`, with separate `sourceStatusTotals` and `sourceCategorySummaries`. The existing `dateCells` property remains the live projected interface.
- November 2 invitation trigger remains `indexed_unverified`, with the movie-message candidate and Nov 3/4 outing-date discrepancy retained.
- November 22 phone invitation, November 22 invitation trigger and November 23 accepted-invitation follow-up project as `save_dependent`, with separate Yosuke / Strength branches and room-entry / acceptance gates.
- The 12 adjudicated classroom/cooking dates project as `source_cross_checked`; Nov 1 is identified as classroom plus cooking, Nov 4–26 listed dates as classroom, and Nov 28–30 as exams. `data/daily-life.js` remains the canonical answer owner.
- Evening hangouts retain 20 `indexed_unverified` candidate dates and ten source-scoped `verified_no_entry` dates. Both `tenSquareOptionalEvents` and `tenSquareSocialActivities` are retained, with route, rank, relationship and previous-event gates.

### Current projected full-grid vector

The current 3,978-cell projected vector is:

| Status | Current projected cells |
|---|---:|
| Not researched | 471 |
| Indexed / unverified | 808 |
| Verified no-entry | 1,840 |
| Conditional entry | 351 |
| Source conflict | 91 |
| Save-dependent | 23 |
| Source-cross-checked | 394 |
| **Total** | **3,978** |

This is a projected vector, not a reconstruction of historical batch provenance. Both Books rows remain `source_conflict`: 2011-05-20 and 2011-06-01. Their source facts and labels were not changed.

### Verification

- Ten added focused current-contract assertions pass.
- Smoke comparison: original diagnostic base 1,028/1,189 (161 failures); current candidate 1,036/1,199 (163 failures). One existing December seven-day assertion is now green. Three existing aggregate-only assertions remain red because they encode the superseded October/November status distributions:
  - `Classroom/cooking coverage retains canonical answerRows ownership and the current 48/12/165/3/78 evidence split`
  - `October status split is explicit across all 403 cells`
  - `Phone, invitation and optional-outing category totals reflect separate trigger, acceptance and candidate states`
- The original smoke assertions and expected values remain unchanged. The private workflow explicitly identifies only these three aggregate deltas; it does not change saved classifications to restore the former totals.
- Static release checks, Post-Void/open-predicate diagnostic, historical coverage-subset diagnostic and frozen-preview integrity checks pass.
- Real-browser QA remains **not passed**. The existing browser test stops at `tests/release-browser.cjs:25`: with saved date 2011-06-10 and preview date 2011-07-02, it finds one generic `.p14-event` banner. Diagnostic text contains only the generic scheduled-event placeholder. `index.html` was not changed in this work; investigate this browser assertion separately before any release decision.

No canonical gameplay data, source labels, save structures, historical test expectations, Books classifications or public production files were changed. No merge, deployment or publication occurred. RC4 remains private HOLD.


---

## RC4 browser QA — stale projected full-grid assertion corrected (2026-12-10)

### Run #52 diagnosis

Actions run #52:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48644119669

The actual-origin Chromium session completed its browser journey before the final contract assertion: save upgrade/reload/rollback, 25 pages, five Persona tabs, spoiler checks, 390px mobile layout and invalid-save protection all passed. The job then failed only because the third research-integrity assertion in `tests/release-research.js` still compared the runtime full-grid summary with the pre-October/November-projection vector.

The focused diagnostic output from the same run directly observed 306 dates × 13 categories = 3,978 cells and this runtime vector:

| Status | Runtime projected cells |
|---|---:|
| Not researched | 471 |
| Indexed / unverified | 808 |
| Verified no-entry | 1,840 |
| Conditional entry | 351 |
| Source conflict | 91 |
| Save-dependent | 23 |
| Source-cross-checked | 394 |
| **Total** | **3,978** |

The runtime probe also directly reported `source_conflict` for Books on 2011-05-20 and 2011-06-01. This matches the current projected vector documented in the approved October/November implementation section above. The earlier vector (471 / 824 / 1840 / 350 / 91 / 20 / 382) is stale for the live projected grid; it describes the prior aggregate state, not the current October/November projection.

### Narrow correction

Changed only the third research-integrity assertion in `tests/release-research.js`:

- Replaced the stale expected vector with the documented projected vector: 471 / 808 / 1840 / 351 / 91 / 23 / 394.
- Retained explicit checks that both 2011-05-20 Books and 2011-06-01 Books are `source_conflict`.
- Updated the assertion label to identify the projected October/November reconciliation.

No historical smoke assertion or expected value was changed. No canonical gameplay data, source classification, source label, saved data, save structure, browser behavior or application code was changed. The report update itself records this diagnosis and correction only.

### Verification status

Run #52's browser journey and the focused diagnostic prove the failure was the stale assertion described above; they do not count as a pass for the corrected assertion. A fresh focused-regression and actual-origin browser run is required against the corrected commit before this issue can be marked passed. RC4 remains private HOLD pending that rerun and all other required QA.

Protected refs were checked before this correction: private `main` remained `558f3ceeb3031d7d97f749870d57881f1d674ff3`; public production `main` remained `e9ffc645a2354d8e371a97c70135b649068906a5`. Only `work/rc4-approved-targeted-fixes` was modified. No merge, deployment, publication or production change occurred.


---

## RC4 post-correction verification — run #53 (2026-12-10)

Actions run #53:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48646712444

Run #53 checked out the exact corrected branch commit `af0134cbc5731b01b73e56853066b09c88af0ee0`. Both required jobs completed successfully:

- `focused-regressions`: **success**
- `real-browser`: **success**

### Focused regression results

- The baseline comparison preserved the historical strict smoke outcome: baseline **1,028/1,189 passed, 161 historical failures**.
- The candidate comparison reported **1,036/1,199 passed, 163 remaining historical failures**. The two-count increase is the three already-adjudicated projection drift assertions minus the one approved December seasonal-invitation fix; no unexpected new historical failures were reported.
- All **10 focused regressions passed**.
- Static release checks passed.
- The diagnostic-only projected full-grid probe reported 306 dates × 13 categories = 3,978 cells and the corrected vector:
  **471 / 808 / 1,840 / 351 / 91 / 23 / 394**.
- The same probe explicitly reported Books as `source_conflict` on both **2011-05-20** and **2011-06-01**.
- The focused output also retained the approved seven-day seasonal-invitation boundary check: visible within seven days and hidden at eight days.

Historical smoke assertions and expected values were not edited.

### Actual-origin browser results

The browser job passed on both engines against the corrected commit:

- **Chromium:** actual-origin save upgrade/reload/rollback, 25 pages, five Persona tabs, spoiler checks, 390px layout and invalid-save protection passed.
- **WebKit:** the same actual-origin journey and protections passed.
- Both engines reported release contracts **90/90**, reconciliation **15/15**, exact reconciliation **35/35**, research integrity **28/28**, and all listed Batch 6–12 suites passed.
- Chromium additionally passed actual HTTPS service-worker install/control and offline reload with saved progress.

This run therefore verifies the corrected research-integrity assertion; it is not a reuse of run #52.

### Protected refs and scope

After run #53, private `main` remained `558f3ceeb3031d7d97f749870d57881f1d674ff3` and public production `main` remained `e9ffc645a2354d8e371a97c70135b649068906a5`. Only `work/rc4-approved-targeted-fixes` was changed.

No canonical gameplay data, Books classification, source labels, save structure or historical expected values were changed. No merge, deployment, publication or Netlify action occurred.

**This specific post-correction research-integrity/browser gate is PASS.** RC4 remains private HOLD pending the remaining release gates and final approval.


---

## RC4 exact-HEAD repeat verification and next release blocker — run #54 (2026-12-10)

Actions run #54:
https://github.com/smudge3000/inaba-log-private-review/actions/runs/48647067082

Run #54 was triggered by the documentation-only HEAD `cc5ac420289f782e218c908da7e10c9b7bfba9c6`. Both jobs completed successfully:

- `focused-regressions`: success
- `real-browser`: success

The focused job again reported baseline **1,028/1,189 (161 historical failures)** and candidate **1,036/1,199 (163 remaining historical failures)**, with **zero unexpected new historical failures**, the single approved December seasonal-invitation fix, and all **10 focused regressions passing**. Static release checks and frozen-preview integrity also passed. The diagnostic probes again confirmed the 3,978-cell projected vector **471 / 808 / 1,840 / 351 / 91 / 23 / 394**, both Books `source_conflict` rows (2011-05-20 and 2011-06-01), and the seven-day / eight-day disclosure boundary.

Actual-origin browser QA passed in Chromium and WebKit: save upgrade/reload/rollback, 25 pages, five Persona tabs, spoiler checks, 390px layout and invalid-save protection. Each engine reported release contracts **90/90**, reconciliation **15/15**, exact reconciliation **35/35**, research integrity **28/28**, and Batch 6–12 suites passing. Chromium also passed HTTPS service-worker install/control and offline reload with saved progress.

### Next unresolved release blocker: historical-strict evidence reconciliation

The next engineering gate is **not another browser or worker-cache fix**. Those current gates are passing. It is the remaining historical-strict reconciliation:

- The original 161-failure strict baseline remains preserved and red; the current candidate has 163 remaining failures.
- The cross-reference maps 122 of the 161 labels to the preserved 124-case Batch 11/12 adjudication ledger (85 current replacement contracts, 37 superseded premises; the two ledger items now passing are not among the 161).
- The other **39 later mixed assertions** do not yet have complete conjunct-by-conjunct evidence dispositions. Nearby tests are not sufficient to call a whole mixed assertion resolved.
- Three aggregate-only historical assertions still encode the superseded October/November projection distributions. Keep those historical assertions and expected values unchanged; the current projected grid is separately tested and correct.

Prioritize direct, spoiler-safe evidence for the still-partial combinations: exact date-specific Daily Plan/phone/study displays (including July 2, July 15, July 16, July 31, May 28/29 and November 1/22); research subset arithmetic and provenance; June bookstore date/platform distinctions; and the combined datebook-to-branch-gated Social Link reference behavior. Preserve metadata-only optional content. The Post-Void conditional trigger remains a separate unresolved metadata/source question; do not restore protected answer text.

Other independent release holds remain: public source-rights/attribution clearance for the exact proposed payload, a complete spoiler audit, physical iPhone Safari testing, and confirmation of an existing-save backup. No public payload is rights-cleared by this QA result.

Run #54 verifies the current documentation HEAD but does not resolve these independent release holds. No historical assertion, expected value, gameplay data, source classification, save data or application code was changed. No merge, deployment, publication or Netlify action occurred. RC4 remains private HOLD.


## Run #54 granular date-specific diagnostic probes

**Evidence source:** focused-regressions job `149511983600` in Actions run #54 (`48647067082`), tested against the preceding exact candidate HEAD `cc5ac420289f782e218c908da7e10c9b7bfba9c6`. The job emitted a structured diagnostic snapshot before its historical assertion summary. These observations are not a new test pass and do not change the historical smoke file.

### Date-specific Daily Plan: conjunct-level results

| Historical mixed assertion | Run #54 observed sub-claims | Current disposition |
|---|---|---|
| November 1 answers at seven days, hidden at eight | Two November 1 answer rows exist; classroom and lunch markers are present in the answer data. At seven days, both raw and spoiler-safe Daily Plan output lack the classroom and lunch answers. At eight days, the spoiler zone is present and both answers are hidden. | **Positive-window display remains open; eight-day withholding is verified.** The data is present, so investigate the Daily Plan projection/window path rather than researching the answers again. Do not weaken the eight-day boundary. |
| November 22 Quest 57 reward conflict and invitation trigger metadata | Quest 57 exists; Assault Signal and Fire Signal source markers are present; the room-entry trigger is present in raw and spoiler-safe output. The actual-prompt source marker is false, and no actual prompt appears in either output. | **Reward disagreement + trigger metadata are present; actual prompt is unsupported.** Keep the two reward wordings and neutral trigger metadata. Do not invent prompt text or claim a source confirms it. |
| May 28 phone call and trigger shown separately | Phone and trigger sections both render; source-name marker is present; the expected record-name marker is absent. | **Section separation is present; record identity/display remains open.** Check the intended source-backed record label and whether the current generic label is deliberate. Do not infer acceptance or a completed call. |
| May 29 day-off, outing and missable shown separately | Phone, day-off, trigger and optional-outing sections render; book and outing records are present. The expected rescue-condition marker is absent. | **Category separation is present; rescue-condition wording remains open.** Verify whether the condition is represented elsewhere or omitted from the datebook projection. Do not convert a conditional outing into a guaranteed event. |
| June 1 bookstore stock distinct from dungeon-gated Dojima shopping | Interaction exists; dungeon-gate phrase is present; expected bookstore phrase is absent; Books remains `source_conflict` with five sources. | **Dungeon gate and source conflict are preserved; bookstore distinction is not fully rendered.** This is a narrow presentation/data-string gap, not a reason to reclassify the Books row or collapse the source conflict. |
| July 2 phone-trigger provenance within seven days | Phone heading and source provenance are present in raw and spoiler-safe output; the phone marker itself is absent. Beyond seven days, phone marker and invitation timing are hidden as expected. | **Positive-window phone marker remains open; outside-window withholding is verified.** Preserve the existing seven-day/eight-day behavior while fixing or explaining the missing within-window marker. |
| July 15 route-specific phone conditions within seven days | Phone heading and source marker are present; Football and Basketball route labels are absent from both raw and spoiler-safe output. The eight-day phone and bedroom details are hidden. | **Route-specific condition display remains open; boundary withholding is verified.** Keep both source claims distinct and disputed; do not invent a universal Strength-rank gate or expose optional scene detail. |
| July 16 study candidates and source-conflict details within seven days | Study section, source-conflict marker, TenSquare3 and Vita provenance, XBSX limitation and North American Switch caveat are present. The Rise candidate-name marker is absent. | **Study/provenance/conflict display is present; candidate identity is not.** Determine whether the name is intentionally behind identity confirmation. Do not bypass encounter/identity safeguards merely to satisfy the old named-candidate expectation. |

### Related conjunction: datebook-to-Social-Link planning

The Run #54 diagnostic snapshot reports the scenario, add-candidate action, already-planned state, open-planned action, matching Persona, relationship-bonus explanation, multiplier conflict, no-equipped-Persona inference, and matching plan date all present. Only the exact legacy bonus phrase is absent.

**Disposition:** the behavior-level conjunction is substantially represented; the remaining mismatch is the old literal phrase. Compare the current explanation with the original assertion before treating this as a defect. Do not restore wording that implies an equipped Persona bonus when the app correctly avoids inferring equipment.

### What this changes in the 39-assertion queue

1. The November 1 eight-day negative boundary is verified; its seven-day positive rendering is the remaining defect.
2. November 22's source-backed reward disagreement and trigger metadata are present; actual prompt text is not supported and must stay absent unless a permitted written source is found.
3. May 28/29 and June 1 are not broad research gaps: the date-specific sections/records exist, with narrow record-label, rescue-condition, or bookstore-label sub-claims still open.
4. July 2/15 have the correct section/provenance and eight-day withholding, but lack their within-window phone marker or route labels.
5. July 16 has the study/source-conflict/provenance layer; the remaining name check must respect identity confirmation.
6. The Social Link planning behavior is present except for an exact legacy phrase; judge semantics, not literal text.

These are diagnostic findings only. No application code, gameplay data, save format, historical assertions, expected values, source classifications, or protected branch was changed. The 39-assertion queue remains open until each surviving conjunct has evidence or an explicit policy/source disposition.


## Rendering-path investigation — November 1 fix and policy dispositions

**Implementation commit:** `24a9fb342a12f150c7a31e01633d89ad5d66b042` (supersedes the intermediate implementation attempt in `1cd1630903300754d460c2bf32dcababca180988`).

### November 1 — confirmed Daily Plan rendering defect; narrow fix applied

The data path is `dailyPlanRecord(d)` → `dailyPlanDatebookContent(d)` → `answerRows(d)` → `todayAnswers(d)` → `answerCards(rows)`. The source rows existed, but `answerCards` filtered every row with `x[0] <= state.date`. That contradicted the datebook's seven-day detail policy for a selected future date. The datebook now uses a dedicated `datebookAnswerCards(answers)` projection that allows rows only when they are on/before the saved date or the selected date is inside the seven-day window. It retains the existing optional-homework metadata-only treatment and `hasUnconfirmedCharacterReference` check. The general Answer Finder and its original `answerCards` / `todayAnswers` contracts remain unchanged.

### May 28 — source-backed caller branch exists; optional record is deliberately not expanded

`data/may-calendar.js` stores a separate `phoneInvitations` record and `invitationTriggers` record for May 28. The source note explicitly distinguishes the May 28 call from the May 29 outing and the Golden Calendar's separate Phone1 marker; it preserves the Zoel Daisuke claim versus the GameFAQs Daisuke/Kou club-route variants and the differing rank conditions. The Daily Plan's `extrasHtml` intentionally renders optional categories as counts and metadata-only notices rather than exposing optional-event row names, dialogue or outcomes.

**Disposition:** the underlying caller/trigger evidence is present and properly separated. The missing raw record name is a consequence of the metadata-only projection, not missing research. Do not expand it into a named call or merge the competing route/rank claims. The May 28 generic phone/trigger headings are the safe display contract.

### May 29 — two distinct invitation records; historical rescue assertion conflates them

`data/may-calendar.js` stores:
- a `dayOffInvites` record whose stated prerequisites are an accepted May 28 call and the Steamy Bathhouse being cleared, with the route/rank conflict retained; and
- a separate `optionalOutings` record for the Golden Calendar's Chariot/Strength special invitation, whose condition is Kanji having been rescued.

The latter rescue condition is not a prerequisite stated for the former day-off outing by all consulted sources. The data explicitly says hXcHector adds the Kanji gate while the consulted Vita/XBSX book guides do not state it as a book prerequisite.

**Disposition:** not a missing universal rescue condition. The two candidate records must remain separate and conditional. The current metadata-only Daily Plan count is intentional; do not move the Kanji gate onto the accepted May 28 phone outing or imply the outing is guaranteed.

### June 1 — conflict is represented; Daily Plan's book-stock projection excludes conflicted first-stock rows

The June 1 interaction in `data/june-calendar.js` combines two separate facts: conditional Dojima shopping after the current dungeon is cleared, and the disputed first-stock date for English Made Easy / Easy Origami (May 20 versus June 1). The book list separately marks these titles as first-stock conflicts. `dailyPlanDatebookContent` builds `booksToday` with `!bookFirstStockConflict(b)`, so those titles do not appear as ordinary confirmed book opportunities. The shared book-stock reminder does explicitly say “Check actual bookstore stock” and “one disputed first-stock window, not two restocks,” but its current call site is the timeline/book reminder path, not the datebook's ordinary `booksToday` list.

**Disposition:** source conflict is correctly preserved and the Dojima dungeon gate is distinct. The narrow remaining gap is that the selected-date Daily Plan does not have an explicit bookstore-stock conflict block alongside the June 1 interaction. Do not turn either date into a confirmed first-stock date or add a second restock. This remains a presentation gap for a later targeted fix.

### July 2 — phone and trigger are separate source rows; Daily Plan keeps optional invitation details metadata-only

`data/july-calendar.js` stores a July 2 `phoneInvitations` row and a separate `invitationTriggers` row. The trigger note preserves the Zoel previous-day call versus the Golden Calendar July 3 Phone1 marker conflict and explicitly keeps the July 3 day-off event separate. The generic Daily Plan invitation projection shows category/count metadata rather than the source row's exact name and timing prose.

**Disposition:** source evidence and date distinction exist; the missing exact marker is due to the optional-invitation metadata policy. Keep the July 2 trigger / July 3 activity separation and the unresolved matrix alignment. Do not promote the Phone1 matrix date into a settled call date.

### July 15 — route/phone reminder is not fully adjudicated by the current rendering probe

The current datebook's generic optional-invitation projection does not print the raw phone-invitation rows or their route prose. The Run #54 probe confirms source markers exist and the eight-day details are hidden, but does not establish a safe player-facing route label that can be shown without exposing optional event detail or choosing between source variants.

**Disposition:** remain open as a metadata presentation question. Do not restore Football/Basketball route labels from the historical assertion until the exact source row, date linkage and allowed metadata level are demonstrated. Keep the eight-day withholding.

### July 16 — study names are intentionally withheld for future dates

`dailyPlanDatebookContent` applies `protectedStudyMetadata(row,d)`; that helper returns true for every future date (`d > state.date`) and for named group-study / optional-event categories. The renderer therefore shows a count and metadata-only note rather than listing candidate names while the selected date is still in the future. The July 16 source row itself retains Yosuke, Chie, Rise and Kanji, with TenSquare3's XBSX limitation and the Vita-only Zoel/GameFAQs comparison in its note.

**Disposition:** the absent Rise name is a future-study metadata safeguard, not missing source data. Do not bypass it to satisfy the old named-candidate probe. The source conflict and platform caveat remain visible in the permitted metadata.

### Social Link legacy bonus wording — current data distinguishes Base CP from the Arcana multiplier

The current Social Link research records source-listed Base CP and a separate `matchingArcanaMultiplier: 1.51` field; source notes explicitly state that the value is a matching-Arcana multiplier, not a claim that a Persona is equipped. The datebook candidate code independently requires a matching character/branch and the tracked current rank before it attaches a next-rank dialogue reference. The Social Link plan's existing behavior and no-equipped-Persona inference were already present in Run #54's structured diagnostic snapshot; only an exact old bonus phrase was absent.

**Disposition:** treat the legacy phrase as superseded wording unless a current UI rendering defect is demonstrated. Preserve Base CP versus multiplier separation and do not infer equipped status from the Persona roster.

### Regression run after the November 1 correction

- Intermediate commit `1cd1630903300754d460c2bf32dcababca180988`, Actions run #57 (`48650358926`): focused-regressions failed because the first patch changed the shared `answerCards` / `todayAnswers` signatures, producing additional source-contract drift. This implementation was superseded; do not use it as release evidence.
- Corrected implementation commit `24a9fb342a12f150c7a31e01633d89ad5d66b042`, Actions run #58 (`48650576433`): focused-regressions still reports failure. The structured summary shows the November 1 seven-day assertion moved from failing to passing, but the release reconciliation guard also sees the previously approved December invitation fix; it requires exactly one fixed assertion, so the second independently valid fix prevents the aggregate gate from declaring reconciliation complete. It also reports three projection-drift labels, with zero unexpected new historical failures. The focused job is therefore **not green** and this commit is not release-cleared. Real-browser job was still running at the time of this report update.

No `tests/smoke.cjs` or historical expected values were modified. No canonical gameplay data, source classifications, save schema, or protected branches were changed. The November 1 renderer fix is narrow; all other dispositions above are research/presentation findings, not authorization to expose optional scene content. RC4 remains private HOLD.


## Run #59 reconciliation and final targeted datebook correction

### Run #59 — exact historical accounting

Actions run #59 (48650963173) completed with:
- Baseline: **1,028 / 1,189 passed**, 161 historical failures.
- Candidate at f12e80d: **1,037 / 1,199 passed**, 162 failures.
- Two fixed historical assertions: December seasonal invitation metadata and November 1 seven-day Daily Plan answers.
- Three newly failing aggregate projections were exactly the three already-adjudicated projection-drift assertions.
- unexpectedNewFailures and missingProjectionDrift were both empty.
- Real-browser job: **success**.

The focused gate was stale in two places: it only allowed the December fix, and it expected a +8 passed / +2 failed delta. The current candidate already contained ten added focused checks relative to the diagnostic baseline; all ten were passing. The later approved datebook fixes and the three adjudicated aggregate projections changed the net accounting, so the gate was updated to check the actual reviewed deltas rather than suppress or rewrite historical assertions.

### June 1 — selected-date bookstore conflict block added

dailyPlanDatebookContent now includes a dedicated **Bookstore stock · source conflict** block when the selected date falls inside the May 20–June 1 disputed stock window and is inside the existing seven-day detail boundary. It lists the affected titles, preserves the May 20 versus June 1 evidence split, says to check actual stock, and explicitly states that this is one disputed first-stock window rather than two restocks. It does not turn the conditional Dojima shopping interaction into a book-stock prerequisite or change the Golden Calendar's separate June 11 Forever Macho entry.

The Batch 13 coverage-subset probe independently confirms both May 20 and June 1 book cells remain source_conflict / conditional, with the same two titles and the same source qualifications. The separate Dojima dungeon-clear condition remains in the June 1 interaction record.

### July 15 — safe trigger metadata displayed separately; route threshold remains unresolved

The source row confirms a July 15 bedroom-entry phone trigger, a conditional later group-study event, and a route-specific Strength-rank threshold disagreement. The Daily Plan now surfaces a narrowly scoped **Phone invitation · conditional metadata** reminder inside the seven-day window: enter the bedroom before evening activity and check for the conditional invitation; eligibility varies by route and no universal Strength-rank threshold is assumed. It does not expose Football/Basketball route labels, scene/dialogue, choices or outcomes.

Important policy detail: the shared milestoneDisplay projection remains generic (Phone invitation + metadata-only text). The specific bedroom trigger is a separate reviewed datebook metadata block, preserving the browser contract that all optional-milestone projections stay neutral. The July 15 phone trigger and July 17 activity remain separate source records.

### Focused gate and diagnostic snapshot alignment

The focused reconciliation workflow now explicitly whitelists the four independently adjudicated fixes:
1. Daily Plan current-day missable details without encounter confirmation.
2. December seasonal invitation metadata within seven days.
3. July 15 phone invitation reminder in the seven-day window.
4. November 1 classroom/cooking answers within seven days.

The workflow expects the observed reviewed accounting: **+10 total assertions, +11 passed, and one fewer failure** against the diagnostic base. This reflects ten additional passing focused assertions, four fixed historical assertions, and the three known aggregate projection-drift assertions becoming newly failing. The guard still rejects any other newly failing assertion and still requires all three approved projection-drift labels to remain present. No historical expected value was edited.

The diagnostic-only coverage_subset_probe_batch13.cjs snapshot was refreshed from its old 1,199 / 163 expectation to **1,199 / 160** after the four fixes were confirmed. It continues to run the unchanged tests/smoke.cjs in memory and reports the same coverage arithmetic: 306 dates / 3,978 cells overall; 39 May–June audit dates / 507 cells; 192 prior dates / 2,496 cells; June 390 cells. The historical smoke file and its expected values were not modified in this work.

### Final validation — Actions run #67

Actions run #67 (48653523385), candidate HEAD 45e4e0d2194c64988a780d06d6c353f53325c829, completed **successfully**.

- focused-regressions: **success**.
  - Historical reconciliation gate: success.
  - RC4 static release checks: success.
  - Batch 13 Post-Void / open-predicate probe: success.
  - Batch 13 coverage-subset probe: success.
  - Frozen preview integrity: success.
- real-browser: **success**.
  - Chromium and WebKit actual-origin save upgrade/reload/rollback, 25 pages, five Persona tabs, spoiler checks, 390px layout and invalid-save guard: passed.
  - Each engine: release contracts 90/90; reconciliation 15/15; exact reconciliation 35/35; research integrity 28/28; Batch 6 17/17; Batch 7 17/17; Batch 8 27/27; Batch 9 40/40; Batch 10 30/30; Batch 11 28/28; Batch 12 13/13.
  - Actual HTTPS service-worker install/control and offline reload with saved progress: passed.

Intermediate validation caught and corrected two implementation issues before run #67: the first July 15 projection placement violated the neutral milestone contract, so the trigger moved to a separate metadata block; then the trigger sentence was capitalized to match the established reminder wording. Run #67 validates the final placement and wording.

### Remaining research / release work

These are not resolved by the engineering changes above:
- The 39-assertion historical cross-reference queue remains open until each surviving conjunct has source evidence or an explicit policy/source disposition.
- May 28 caller/trigger variants and May 29 invitation records remain distinct; optional invitation identities and outcomes stay metadata-only.
- July 2 previous-day trigger versus July 3 Golden Calendar Phone1 marker remains an unresolved source alignment; do not move the trigger or merge the activity.
- July 15 exact Strength-rank threshold remains source-disputed; only the neutral bedroom-trigger metadata is displayed.
- July 16 study candidate names remain withheld while the selected date is in the future.
- November 22 reward wording disagreement and invitation-trigger metadata remain; do not restore unsupported prompt/answer text.
- Post-Void Quest omelette trigger remains an unresolved source question; keep answer text absent.
- The three aggregate projection-drift assertions remain historically red by adjudication; do not rewrite their expected vectors.
- Independent release gates remain: payload/source-rights and attribution clearance, complete spoiler audit, physical iPhone Safari validation, and confirmation of the existing-save backup.

No canonical gameplay data, tests/smoke.cjs, historical expected values, save schema, protected main branch or public production repository was changed. The working branch remains private staging only. RC4 remains **private HOLD** pending the remaining research and release gates.


## Research-lead targeted completion decision — 2026-12-10

### Scope and method

This was a targeted reconciliation against the existing research ledger, November category audit, quest audit, current renderers and the latest private-branch diagnostics. No broad research pass was commissioned; no new external sources were added. December remains closed, April/May scope remains deferred, and no protected source classification was silently replaced.

The current diagnostic-only coverage probe now records the actual full-grid category totals, October closure totals and the exact November source-to-projection changes. Actions run #70 (48658370297) and #71 (48659377900), candidate HEAD 7c40413af3bf1e7f357b0152d87876f2a5b4fd10, both completed successfully: focused-regressions and real-browser passed. The historical smoke file and its expected values were not edited.

### Final disposition of all 39 historical assertions

| # | Historical assertion / subject | Current disposition |
|---:|---|---|
| 1 | November 1 answer details within seven days | **Current contract verified.** The dedicated datebook renderer passes the seven-day case and keeps the eight-day case hidden. |
| 2 | November 22 Quest 57 prompt and invitation | **Historical expectation superseded.** Invitation trigger metadata and Quest 57 reward-name disagreement are researched; exact prompt text remains absent by policy and source limits. Preserve Assault Signal ×3 vs Fire Signal ×3 as distinct source labels. |
| 3 | May 28 phone call and trigger | **Metadata contract verified.** Phone-call and trigger records remain separate; the exact optional caller/record identity is not promoted into player-facing content. |
| 4 | May 29 day-off, Golden Calendar outing and missable | **Separate records verified.** Do not merge the May 28 accepted call with the May 29 activity. The Kanji-rescue condition is a source-specific claim, not a universal gate. |
| 5 | June 1 bookstore stock vs Dojima shopping | **Presentation implementation present; targeted UI assertion still missing.** The datebook has a separate bookstore-stock conflict block; the old diagnostic phrase checks a source interaction string, not that rendered block. Both May 20 and June 1 Books cells remain source_conflict / conditional. |
| 6 | Full-grid hangout/source-audit reconciliation | **Historical aggregate superseded.** Current grid is 3,978 cells with the current status vector below. The 30 November hangout projections are separately adjudicated; do not force the older vector. |
| 7 | 3,978-cell full-grid count | **Current arithmetic verified:** 306 dates × 13 categories = 3,978 cells. |
| 8 | Named optional evening-hangout candidates | **Expectation superseded by policy.** Candidate/route information remains metadata-only; no scene, dialogue, choices or outcome. |
| 9 | RC4 service-worker cache behavior | **Current contract verified** by focused checks and actual-origin Chromium/WebKit QA. |
| 10 | RC4 app identity/cache key | **Current contract verified.** The RC4 label and cache identity are the current candidate identity; no RC3 label is restored. |
| 11 | June Quest 20 reward and dependency | **Source-backed.** Q18 dependency and The Punk's Way reward remain distinct. This does not validate unrelated June Books totals. |
| 12 | June 390/390 closure and status split | **Current closure arithmetic verified.** June's Books source conflict remains preserved; no historical expected status vector is rewritten. |
| 13 | Full-grid phone/invitation source rows | **Structural coverage verified; stage uncertainty retained.** Trigger, phone receipt, acceptance and activity availability remain separate; source disagreements are not collapsed into a single event. |
| 14 | July 2 phone-trigger provenance | **Historical exact-marker expectation superseded.** Generic source provenance and metadata remain; July 2 trigger and July 3 Phone1/activity markers remain separate. |
| 15 | July 15 route-specific phone conditions | **Current metadata contract verified.** The bedroom-trigger reminder is visible in the seven-day window. Football/Basketball labels and a universal Strength-rank threshold remain withheld because the sources disagree. |
| 16 | July 2 named Naoki evening candidate | **Expectation superseded by optional-activity policy.** No named scene/candidate is exposed in the Daily Plan. |
| 17 | July 31 named Yukiko/Chie optional candidates | **Expectation superseded by optional-activity policy.** Candidate names and optional-event outcomes remain metadata-only. |
| 18 | Post-Void Quest omelette trigger | **Current metadata contract verified.** The neutral Post-Void interaction is sufficient for RC4; prompt/answer/choices remain withheld. The target-platform verification limitation remains explicit. |
| 19 | August/September module and offline cache | **Current integration verified** by module/worker diagnostics and browser offline QA. |
| 20 | Current-day missable detail without encounter confirmation | **Current contract verified.** The detail is not incorrectly gated on an encounter-confirmation flag. |
| 21 | October/November module and offline cache | **Current integration verified** by module/worker diagnostics and browser offline QA. |
| 22 | RC4 identity/cache release checks | **Current contract verified.** Static and actual-origin browser checks pass. |
| 23 | Study, hangout, day-off and classroom/cooking aggregates | **Current category counts measured.** The classroom/cooking predicate has 12 newly cross-checked November dates relative to its older expected split; exact changes are below. Candidate rosters remain non-exhaustive. |
| 24 | June 1 / June 11 Books entries | **Source conflict preserved.** May 20 and June 1 are competing first-stock dates for two books; Forever Macho remains distinct between original Persona 4 (June 1) and Golden (June 11). |
| 25 | July 16 study candidates/source conflict | **Expectation superseded by future-study safeguard.** The source conflict and XBSX platform caveat remain; future candidate names are hidden. |
| 26 | 507-cell May–June subset | **Current arithmetic verified:** 39 dates × 13 categories = 507 cells. The Books conflict changes status counts, not the denominator. |
| 27 | Full-grid 3,978-cell matrix | **Current arithmetic verified.** The current status vector is recorded below; no historical per-cell snapshot is inferred. |
| 28 | RC3 header/fallback/footer conjunction | **Superseded by RC4 identity.** The old RC3 label is not a current acceptance target; no claim is made that the exact old conjunction was re-proven. |
| 29 | RC3 service-worker version bump | **Superseded by RC4 cache identity.** Current RC4 worker/cache behavior is verified; no publication follows from this. |
| 30 | Early 42-date evidence block | **Current arithmetic verified:** 42 dates × 13 categories = 546 cells. The May 20 Books conflict is preserved; April/May research scope remains deferred. |
| 31 | August 26/28/29 Nanako homework/invitation detail | **Expectation superseded by metadata-only policy.** Exact homework answers and optional invitation content are not restored. |
| 32 | Historical batch provenance for all 3,978 cells | **Arithmetic verified; historical provenance unavailable.** No immutable per-cell/per-batch baseline exists for every earlier batch. Do not manufacture one from aggregate totals. |
| 33 | May 23–November 30 192-date subset | **Current arithmetic verified:** 192 × 13 = 2,496 cells. The current status vector differs from the older aggregate; exact historical cell lineage is unavailable. |
| 34 | July 15 phone reminder | **Current contract verified.** The generic bedroom-trigger reminder passes the seven-day window check. |
| 35 | Branch-gated next-rank Social Link references | **Partially verified current UI.** The planner uses character/branch/current-rank context and retains the already-planned action. Base CP and the 1.51× / 1.5× multiplier disagreement remain distinct; no equipped-Persona inference is made. The literal legacy bonus phrase is superseded wording. |
| 36 | Mislabelled December/full-grid coverage assertion | **Current full-grid arithmetic verified; historical label is inaccurate.** December remains separately closed; do not reopen it to repair the old label. |
| 37 | December seasonal invitation metadata | **Current contract verified.** Seven-day visibility and eight-day withholding pass. December research remains closed. |
| 38 | Eight Daidara inventory unlocks | **State-dependent contract verified.** With no accepted requests, no unlock block appears; with the eight synthetic accepted requests, exactly eight researched unlocks appear. The old unconditional-list expectation is superseded. |
| 39 | Social Link planned state and Persona bonus | **Current contract verified.** Already-planned state, base CP, multiplier conflict and no-equipped-Persona inference are preserved; only the exact legacy phrase is absent. |

### The three aggregate projection-drift assertions

The old assertions and their expected values remain unchanged. The current values below come from the latest diagnostic run.

#### 1. Classroom/cooking

The smoke predicate expects not_researched=30, indexed_unverified=12, verified_no_entry=182, conditional_entry=3, source_cross_checked=79. The current runtime is:

- not_researched=30
- indexed_unverified=0
- verified_no_entry=182
- conditional_entry=3
- source_cross_checked=91

The exact 12 current source_cross_checked dates are **November 1, 4, 7, 11, 17, 22, 24, 25, 26, 28, 29 and 30**. Each row is owned by the canonical answer rows in data/daily-life.js and the November review in data/november-13-category-month-closure-audit.js; its listed English sources are rpgSiteAnswers, gameRivAnswers and tenSquare3LunchXbsx. The 12 cells are now cross-checked in the November source review rather than left as indexed/unverified. This is a legitimate current evidence expansion, not a missing answer payload. The XBSX label remains source-specific; no direct North American Switch capture is claimed.

#### 2. October 403-cell status split

Historical expected vector: 0 not_researched / 243 indexed_unverified / 79 verified_no_entry / 13 source_conflict / 32 source_cross_checked / 36 conditional_entry / 0 save_dependent.

Current vector: **0 / 242 / 79 / 13 / 32 / 37 / 0**.

The exact current additional conditional cell is **2011-10-23 · invitationTriggers**, now conditional_entry rather than indexed_unverified. Its owner is octoberClosureOverrides.invitationTriggers["2011-10-23"] in data/october-13-category-month-closure-audit.js; registered sources are Golden Calendar, TenSquare3 Optional Events, Neoseeker October, Zoel and Privespa October. The record is a conditional invitation marker only. It does not establish receipt, acceptance, a caller or guaranteed activity availability. The +1 conditional / −1 indexed change is supported by the existing date-specific source record; the historical total is stale.

#### 3. Phone, invitation and optional-outing category totals

Historical predicate expects phone-invitation indexed_unverified=55, source_cross_checked=2; invitation-trigger indexed_unverified=60; optional-outing indexed_unverified=83, conditional_entry=35.

Current runtime:
- phoneInvitations: indexed_unverified=54, source_cross_checked=2, save_dependent=1.
- invitationTriggers: indexed_unverified=57, conditional_entry=7, source_conflict=12, save_dependent=3, source_cross_checked=6.
- optionalOutings: indexed_unverified=83, conditional_entry=35, source_conflict=5, save_dependent=2, source_cross_checked=1.

The current stage records responsible for the changed classification are:
- **November 22 · phoneInvitations**: save_dependent. TenSquare3 Optional Events indexes separate Strength and Yosuke branches; phone receipt, room-entry trigger and acceptance are separate stages.
- **November 22 · invitationTriggers** and **November 23 · invitationTriggers**: save_dependent. Golden Calendar, TenSquare3 Optional Events and Neoseeker November preserve the trigger/follow-up stages separately; acceptance is not inferred.
- **October 23 · invitationTriggers**: conditional_entry, described above.
- The current November projection also normalizes **November 2 · invitationTriggers** from save_dependent to indexed_unverified: the movie-message/invitation candidate is indexed, but exact trigger type and receipt are not independently established. It remains distinct from the November 3/4 outing-date disagreement.

The optional-outing totals themselves still match the historical predicate. The old assertion contains aggregate counts, not a per-cell historical snapshot; therefore the current records and net category changes are exact, but a complete historical before-state for every phone/trigger date cannot be reconstructed. No per-cell provenance has been invented.

### November 45 discrepancies outside the earlier narrow adjudication

The latest diagnostic compared novemberMonthClosureAudit.sourceDateCells with the live projected dateCells. It confirms that **all 45 previously identified category differences still exist**. These are source-to-projection status changes, not 45 newly discovered missing game facts.

| Category | Exact dates | Source status → current projection | Current disposition |
|---|---|---|---|
| Fusion forecasts (30) | Nov 1–30, every date | indexed_unverified → 15 source_cross_checked, 15 verified_no_entry | **Consequential source-classification issue; details below.** |
| Optional outings (5) | Nov 22, 23, 24, 25, 27 | save_dependent → indexed_unverified | Candidate-only records; no accepted save state is established. Keep all stages separate and metadata-only. |
| Walkthrough references (5) | Nov 1, 3, 7, 12, 17 | source_conflict → indexed_unverified | These rows establish a dated monthly walkthrough heading, not a date-specific contradiction. Candidate rosters are route-specific/non-exhaustive; actual quest/date conflicts remain in their own source notes. |
| Missables (3) | Nov 1, 16, 20 | Nov 1 source_conflict; Nov 16/20 conditional_entry → all indexed_unverified | Coverage projection is under-informative, but the Daily Plan still renders the specific record.missables as “Critical reminders · check against your save.” See deadline wording review below. |
| Books (1) | Nov 1 | source_cross_checked → indexed_unverified | Conservative projection is appropriate: a dated book entry exists, but acquisition, ownership and reading are distinct; no complete daily reading inventory is claimed. Sources: TenSquare3 Books and Neoseeker November. |
| Job shifts (1) | Nov 15 | conditional_entry → save_dependent | Selected-route candidate only. Sources: TenSquare3 XBSX monthly walkthrough, Quest Compendium Jobs and Megami Tensei part-time-jobs reference. The record does not identify a job title or slot; actual availability depends on weekday, weather, stats, acceptance and free-time state. |

#### Fusion forecast source-owner issue

The 30 dates divide into:

- **Positive forecast entries (15):** Nov 2, 3, 4, 7, 8, 9, 11, 12, 13, 15, 18, 19, 24, 26 and 29. Current projection marks these source_cross_checked.
- **Source-scoped no-entry dates (15):** Nov 1, 5, 6, 10, 14, 16, 17, 20, 21, 22, 23, 25, 27, 28 and 30. Current projection marks these verified_no_entry.

The projection owner novemberFusionForecastAudit in data/calendar-coverage-audit.js names Golden Calendar + TenSquare3 as its pair of sources. However, the November raw source rows name only tenSquareFusionForecast and explicitly describe it as one English reference, XBSX-labelled, not an independent cross-check or direct Switch verification. Golden Calendar is Japanese guidebook-derived historical provenance and is not part of the active English evidence pool under the current source policy.

Therefore:
- The 15 positive rows should **not** be represented as independently source_cross_checked on the active evidence pool currently recorded. Their source status is at most single-source indexed/unverified unless a second permitted English source is already recorded.
- The 15 absences may remain **source-scoped no-entry only** if the complete TenSquare3 table is the sole basis; they must not be described as universal absence or independently corroborated.
- This is a source-owner/status reconciliation issue, not a reason to invent forecasts or reopen general fusion research. No classification was changed in this pass.

#### Other 31 November projection changes

In addition to the requested 45, the current projection contains 30 already-adjudicated evening-hangout changes and one November 2 invitation-trigger normalization. The hangout projection keeps the per-link candidate index separate from the one-route Social Activities Breakdown; candidates are not guaranteed appearances, and all optional activity detail remains metadata-only. The November 2 trigger remains an indexed candidate with its exact trigger/receipt unresolved, not a confirmed accepted invitation.

### Final accuracy check: deadlines, missables, prerequisites and progression

#### Deadlines and irreversible missables

- Quest 5 is marked kind=disputed; questExpired only treats kind=hard as expiry. Its acceptance/completion-date disagreement is not silently converted into a hard deadline.
- Quests 30, 35, 36, 43 and 52 are kind=recommended; the Quest Journal labels these as recommended targets, not confirmed hard expiry.
- **November 16 Daily Plan wording is too definitive:** novemberMissables["16"] says “Final safe day” and “complete before November 17”, while the quest guidance says this is a conservative planning target and another Golden page lists availability through November 23. This should be worded as a conservative target, not a universal hard expiry.
- November 20 is a guide-reported Heaven rescue deadline supported by the existing English quest/walkthrough sources. The Daily Plan already labels the section “check against your save”; retain the target-platform verification caveat and do not imply direct North American Switch capture.
- November 1 Jester Rank-6 reminder is a checkpoint, not a confirmed hard expiry; its current text already recommends reaching it earlier. Quest 53 is not in the supported November 17 cutoff list and must not be added to it.
- The outstanding register does not establish an exhaustive whole-game permanent-missables inventory. Do not describe the current list as exhaustive or imply recoverability where the source record says unknown.

#### Quest prerequisites and first-availability dates

- **Q55 is internally inconsistent and consequential.** The quest tuple stores Q47 in q[6]; the practical-guidance caveat identifies Q42 as the current working alternative; the latest November source follow-up records Q42 as the working research value and Q47 as the canonical tracker value. The November 12 source note says the tracker does not enforce a disputed gate, but questLock() currently applies every q[6] prerequisite and questVisible() hides Q55 until Q47 is complete. This is a real mismatch between the documented policy and current Quest Journal behavior. It needs a targeted decision before release; neither Q42 nor Q47 should be described as settled.
- Q56 uses Q2 while RPG Site lists Q1; Q2 is the stronger Golden-source working value. Q58 uses Q33 while a Vita-labelled source lists Q19; Q33 is the stronger Golden-source working value. The conflicts are documented in the existing research, but questAccessSummaryHtml() surfaces availabilityNote, not a caveat-only questPracticalGuidance record. Their alternative prerequisite notes therefore need a player-facing availability note if the Quest Journal is to preserve the disagreement at the point of use.
- Q38 uses July 25 as the working date; an archived July 24 alternative remains unresolved. The caveat exists in practical guidance, but the Quest access summary does not surface caveat-only notes. Preserve July 24/25 rather than claiming a settled first-availability date.
- Q68 uses January 19; RPG Site and Final Weapon list January 18, while GameRiv lists January 19. The caveat exists in the research record but is not surfaced by the access summary unless an availability note is added. Keep the date provisional.
- Q25 (June 5/7) and Q32 (June 14/19) already carry working-date caveats in their preparation guidance; their working dates are not hard deadlines.
- Q31 correctly separates the Iai Katana/Cleaning Mop path from the Okina scooter + Hospital Janitor job gate for the Cleaning Uniform. Q21/Q22 feeding counts, Q34 five-vs-ten Thick Hides and Q38 seedling timing remain qualified rather than asserted as guaranteed quantities/timers.
- Q60–64 December 12 vs January 10 remains the existing source-specific availability mention, not a proven earliest-start date. December is closed; no new December research was done.

#### Social Link progression gates

The reviewed renderer removes the disputed entrance gate for Justice 2→3, Justice 4→5 and Hierophant 5→6; it labels the source disagreement rather than enforcing it. Hierophant 4→5 Expression 4 remains source-backed by the registered GameFAQs/RPG Site references. Matching-Arcana Base CP remains separate from the 1.51× / 1.5× multiplier disagreement, and the UI does not infer that a matching Persona is equipped. No disputed Social Link rank condition was newly enforced.

### Preservation and release decision

- Both Books conflicts remain source_conflict / conditional: May 20 and June 1. June 11 Forever Macho remains the Golden date, separate from the original Persona 4 June 1 listing.
- April/May research scope remains deferred. December remains closed.
- No source attribution, platform label, identity safeguard, save schema or seven-day spoiler boundary was changed.
- tests/smoke.cjs and all historical expected values remain untouched.
- This pass changed only the private diagnostic probe and this report; no canonical gameplay data or app renderer was changed.
- Private staging only. No public repository changes, merge, deployment, publication or release authorization.

**Research decision:** broad historical reconciliation is complete enough to stop. Remaining work is a short, named accuracy/presentation queue, not another full research pass: (1) reconcile Q55's disputed prerequisite behavior; (2) surface the Q56/Q58/Q38/Q68 caveats at the Quest access point; (3) soften the November 16 “Final safe day” wording; and (4) reconcile the 15 positive fusion forecast source_cross_checked labels with the active source policy. RC4 remains **private HOLD**.


## Research-lead targeted completion — 2026-12-11

This is a bounded reconciliation of the existing register and the 39-row historical cross-reference. It is not a new broad research pass. The existing row-by-row 1–39 table remains the audit index; the dispositions below supersede earlier “still open” wording where the RC4 contract has since been implemented or the old expectation is now explicitly superseded.

### 1. Final disposition of the 39 historical assertions

The categories below are primary dispositions; a row can also carry a separate source/platform limitation.

**Current-contract verification or replacement**
- **1** — November 1 answer visibility is implemented with the separate datebook answer renderer; the seven-day boundary is retained and the eight-day boundary remains withheld.
- **5** — June 1 has a separate bookstore-stock conflict block. It does not merge the Dojima dungeon-clear interaction with book stock.
- **6, 7, 12, 26, 27, 30, 33, 36** — Current full-grid and named-subset arithmetic is measured. The historical expected vectors that differ remain unchanged; the December-labelled predicate is a global vector, not a reason to reopen December.
- **9, 10, 19, 21, 22, 29** — Current RC4 app/cache identity and offline integration replace the obsolete RC3 labels and cache expectations.
- **20** — Current-day missable details are not gated on encounter confirmation.
- **34** — The July 15 neutral bedroom-trigger reminder is surfaced within the seven-day boundary.
- **37** — December seasonal invitation metadata has the tested seven-day/eight-day boundary. December research remains closed.
- **38** — Eight Daidara unlocks are state/date-gated and were verified with synthetic accepted-request state; no inventory ownership inference was added.

**Superseded historical expectations**
- **8, 16, 17** — Exact optional evening candidate names are not a current requirement. Keep optional activities metadata-only.
- **18** — The old expectation to show the Post-Void prompt/answer is superseded. The current neutral interaction is sufficient for the RC4 metadata-only contract; see §6.
- **24** — June 1 is a source conflict, not a cross-checked first-stock date. June 11 Golden Forever Macho remains distinct from the original Persona 4 June 1 listing.
- **28, 29** — RC3 labels/version are historical, not current RC4 acceptance targets.
- **31** — Exact optional homework answers remain withheld by policy.
- **36** — The old “December central coverage” label is inaccurate; its predicate checks the full 3,978-cell vector. December remains closed.

**Presentation or combined-coverage predicates that are only partially evidenced**
- **2** — November 22 invitation metadata is researched and the Quest 57 reward caveat is now available in the Quest access evidence panel. Keep phone-call branches, room-entry trigger, day-invites and optional outings separate. The original combined historical UI assertion is not a historical-test pass.
- **3, 4** — May 28 caller/trigger and May 29 day-off / separate outing / missable records remain distinct. The exact multi-category Daily Plan conjunction is not independently asserted by the old replacement tests.
- **11** — June Books classifications are source-corrected; the precise Quest 20 reward linkage remains less directly tested than its giver/dependency.
- **13, 23** — Full-grid totals and selected phone/invitation/study/hangout contracts are covered; the old all-rows/all-domains conjunction is not promoted to a pass from representative tests.
- **14, 15** — July 2 and July 15 trigger metadata remain source-qualified; the date/marker and route/rank disagreements are preserved rather than converted into guaranteed appointments.
- **25** — July 16 future-study candidate names remain hidden. The source/platform disagreement remains recorded in metadata.
- **35, 39** — Branch/current-rank Social Link disclosure and the already-planned/base-CP/multiplier/no-equipped-Persona conjunction have partial replacement coverage; no unsupported equipment inference or disputed entrance gate is added.

**Genuine evidence limitations / bounded uncertainty**
- **14** — July 2 previous-day phone trigger versus July 3 Golden Calendar Phone1 marker remains a source-alignment conflict.
- **15** — July 15 exact Strength-rank threshold remains route/source-disputed. The UI only says to check the bedroom trigger; no universal threshold is enforced.
- **18** — The metadata contract is satisfied, but target-platform capture is unavailable.
- **25** — July 16 candidate roster remains route/platform-specific and non-exhaustive; future names remain protected.
- **32** — No immutable historical per-cell/per-batch provenance exists for all 3,978 cells. Do not manufacture it from totals.
- **33** — The 192-date / 2,496-cell subset is measured in the current diagnostic, but no immutable historical per-cell snapshot exists for that earlier state.

The remaining May 28/29, June 11/12, July 2/3, July 15/16 and November 22 differences are already documented, bounded source disagreements—not invitations to restart those research sweeps. The current implementation keeps the stages separate and optional activity detail metadata-only.

### 2. Three aggregate projection-drift assertions — exact current accounting

Historical test predicates and expected values are unchanged.

| Aggregate | Historical expected classification | Current classification | Exact affected records and source owner |
|---|---|---|---|
| Classroom / cooking | not_researched **30**, indexed_unverified **12**, verified_no_entry **182**, conditional_entry **3**, source_cross_checked **79** | **30 / 0 / 182 / 3 / 91** | Twelve rows moved from indexed_unverified to source_cross_checked: **Nov 1, 4, 7, 11, 17, 22, 24, 25, 26, 28, 29, 30**. Canonical answer rows are owned by data/daily-life.js; the November reconciliation is data/november-13-category-month-closure-audit.js. Registered English answer/lunch references: RPG Site, GameRiv and TenSquare3 lunch (XBSX-labelled shared Golden reference). These are now source-cross-checked records, not missing answer payloads. No direct North American Switch capture is claimed. |
| October 403-cell status split | **0 / 243 / 79 / 13 / 32 / 36 / 0** in status order not_researched / indexed / verified-no-entry / source-conflict / source-cross-checked / conditional / save-dependent | **0 / 242 / 79 / 13 / 32 / 37 / 0** | **2011-10-23 · invitationTriggers** changed indexed_unverified → conditional_entry. Owner: octoberClosureOverrides.invitationTriggers["2011-10-23"] in data/october-13-category-month-closure-audit.js. Registered sources: Golden Calendar, TenSquare3 Optional Events, Neoseeker October, Zoel and Privespa October. The row is a conditional invitation marker only; it does not establish receipt, acceptance, caller identity or guaranteed activity availability. |
| Phone / invitation / optional-outing category totals | Historical predicate: phoneInvitations indexed **55**, cross-checked **2**; invitationTriggers indexed **60**; optionalOutings indexed **83**, conditional **35** | phoneInvitations: indexed **54**, cross-checked **2**, save-dependent **1**. invitationTriggers: indexed **57**, conditional **7**, source-conflict **12**, save-dependent **3**, cross-checked **6**. optionalOutings: indexed **83**, conditional **35**, source-conflict **5**, save-dependent **2**, cross-checked **1**. | **Nov 22 · phoneInvitations** is save-dependent: TenSquare3 Optional Events records separate Strength and Yosuke phone branches; receipt, room-entry trigger and acceptance remain separate. **Nov 22 and Nov 23 · invitationTriggers** are save-dependent: Golden Calendar, TenSquare3 and Neoseeker preserve trigger/follow-up stages, not accepted completion. **Oct 23 · invitationTriggers** is conditional_entry as above. **Nov 2 · invitationTriggers** is normalized save_dependent → indexed_unverified: a message/invitation candidate is indexed, but exact trigger type and receipt are not independently established. Optional-outing totals themselves still match the historical predicate. |

The third historical assertion stores aggregate counts, not an immutable per-cell prior snapshot. Current records and net category counts are exact; a full historical before-state for every phone/trigger date cannot be reconstructed. No per-cell provenance was invented.

### 3. November discrepancy set — all 45 remain in the current central projection

The previous 45 differences are confirmed. Their source/projection comparison is:

| Category | Exact dates | Source status → current central projection | Disposition |
|---|---|---|---|
| Fusion forecasts (30) | Nov 1–30 | indexed_unverified → 15 source_cross_checked / 15 verified_no_entry | Consequential source-owner/classification mismatch; details below. |
| Optional outings (5) | Nov 22, 23, 24, 25, 27 | save_dependent → indexed_unverified | Candidate-only; no accepted save state inferred. Keep each stage separate and metadata-only. |
| Walkthrough references (5) | Nov 1, 3, 7, 12, 17 | source_conflict → indexed_unverified | These are monthly walkthrough headings, not date-specific contradictory event claims. Candidate rosters remain route-specific and non-exhaustive. |
| Missables (3) | Nov 1, 16, 20 | Nov 1 source_conflict; Nov 16/20 conditional_entry → indexed_unverified | Daily Plan still renders the actual date-specific reminders under “Critical reminders · check against your save.” November 16 wording is now a conservative target; November 20 is explicitly guide-reported with target-platform caveat. |
| Books (1) | Nov 1 | source_cross_checked → indexed_unverified | Appropriate conservative projection: the dated acquisition index is not proof of ownership, purchase or reading. Sources remain TenSquare3 Books and Neoseeker November. |
| Job shifts (1) | Nov 15 | conditional_entry → save_dependent | Selected-route example only; no job title/slot is established. Weekday, weather, stats, job acceptance and free-time state still govern availability. |

**Fusion forecast owner mismatch:** the 15 positive dates are Nov 2, 3, 4, 7, 8, 9, 11, 12, 13, 15, 18, 19, 24, 26 and 29. The 15 source-scoped no-entry dates are Nov 1, 5, 6, 10, 14, 16, 17, 20, 21, 22, 23, 25, 27, 28 and 30.

The central novemberFusionForecastAudit still carries Golden Calendar + TenSquare3 as its two source IDs and retains 15 source_cross_checked / 15 verified_no_entry classifications. The formal November closure dateCells instead classifies all 30 fusionForecast cells indexed_unverified, with TenSquare3 as the sole active English reference. The Golden Calendar is Japanese-guidebook-derived historical provenance and is excluded from the active English evidence pool in this pass. TenSquare3 is XBSX-labelled shared Golden evidence, not direct Switch capture.

A trial change aligning the central 30 rows to the closure ledger's single-source indexed_unverified state created an unexpected failure in the frozen smoke assertion “November fusion forecast audit classifies all 30 dates with the documented source totals” (which requires 15 source_cross_checked and 15 verified_no_entry). That change was reverted. **No historical test or expected value was edited.** Therefore the 30-row mismatch remains explicitly unresolved rather than being hidden or forced green. It is a source-owner/classification inconsistency, not a request for a new fusion research sweep.

The other 15 differences retain their dispositions above. The optional-outing records do not prove acceptance; walkthrough headings are not event conflicts; the Books entry does not prove acquisition/reading; the job-shift row is save/route-dependent. The discrepancy set is not 45 missing game facts.

### 4. Targeted player-facing accuracy corrections

- **Q55:** the stored Q47 field is retained as legacy tracker provenance, but the Quest Journal no longer blocks the request solely on Q47. The access summary says Q42 is the current working value, Q47 is also reported, and neither is enforced as a universal gate. The in-game request board remains the confirmation point. Q64 still retains its separate Q55 prerequisite.
- **Q56 / Q58:** existing Q1-vs-Q2 and Q19-vs-Q33 disagreements are now surfaced in the Quest access evidence panel. Q2 and Q33 remain the stronger working values; alternatives and Vita/platform labels remain visible.
- **Q57:** the Quest access evidence panel surfaces Assault Signal ×3 versus Fire Signal ×3 with the existing source attribution. The tracker reward remains Assault Signal ×3; the names are not treated as equivalent.
- **Q38 / Q68:** existing July 24/25 and January 18/19 date disagreements are now surfaced in the Quest access evidence panel, and those rows are labelled as working dates with source disagreement rather than settled first-availability dates.
- **Q25 / Q32:** their existing June 5/7 and June 14/19 working-date caveats remain visible in the same evidence panel.
- **November 16:** “Final safe day” wording is removed. The datebook now calls November 16 a conservative completion target for Q30, Q35, Q36, Q43 and Q52 when following guides that say before November 17. The later Golden-source availability claim through November 23 remains. This is not a universal hard expiry; Q53 is not added to the documented cutoff list.
- **November 20:** the Heaven rescue cutoff is labelled guide-reported, asks the player to confirm the active dungeon/in-game status, and retains the no-direct-North-American-Switch-verification caveat.
- **Q5:** remains disputed; only a hard deadline can trigger expiry. Q30, Q35, Q36, Q43 and Q52 remain recommended, not hard. November 1 Jester Rank-6 remains a checkpoint, not a confirmed hard expiry.
- **Other quest mechanics:** Q31's Iai Katana/Cleaning Mop route remains separate from the Okina + Hospital Janitor gate for the Cleaning Uniform. Q21/Q22 feeding counts, Q34 five-vs-ten Thick Hides and Q38 seedling yield/timing remain qualified planning notes, not guaranteed quantities/timers.
- **Missables completeness:** the existing register does not establish an exhaustive permanent-missables list. No claim of exhaustive coverage or guaranteed recoverability is made.
- **Social Link progression:** the reviewed UI continues to avoid enforcing the disputed Justice 2→3, Justice 4→5 and Hierophant 5→6 entrance gates. Hierophant 4→5 Expression 4 remains source-backed. Base CP and the 1.51× / 1.5× multiplier disagreement remain separate; no equipped-Persona inference is made.

### 5. Invitation, outing, Books and study-stage preservation

- **May 28/29:** phone caller/trigger, acceptance, day-off invitation, Golden Calendar special outing and the separate Kanji-rescue-gated outing remain distinct records. No universal route/rank gate is inferred.
- **June 11/12:** Yukiko's phone invitation and the separate June 12 outing remain distinct; the trigger-date disagreement remains. June 11 Golden Forever Macho is not merged with the original Persona 4 June 1 listing. The June Croco Fur June 11 XBSX versus June 19 Vita stock/prerequisite conflict also remains source-labelled.
- **July 2/3:** phone trigger, Golden Calendar Phone1 marker and the later daytime outing remain separate. No marker date is silently promoted to the call date.
- **July 15:** the neutral bedroom-trigger reminder remains separate from the later study activity. The disputed Strength threshold is not enforced.
- **July 16:** future study candidate names remain hidden; source/platform qualifications stay in metadata.
- **November 22:** phone-call branches, room-entry special-invite trigger, daytime Day invites and Nanako optional visits remain separate. Invitation metadata is researched; no acceptance or completion is inferred.
- Both Books source conflicts (May 20 / June 1 first-stock dates) remain. June 11 Forever Macho remains a distinct Golden date.
- April/May broad research scope remains deferred. December remains closed.

### 6. Post-Void metadata-only disposition

The existing socialProgressionTriggeredAnswers record and index.html renderer already provide a neutral **Post-Void interaction · metadata only** block. It describes the dungeon-clear trigger and indexed window, says availability depends on actual clear state and in-game prompt, and omits prompt, answer choices and outcomes. This is sufficient for the RC4 metadata-only contract. The old positive expectation to disclose the answer text is superseded. The target-platform capture limitation remains explicit; this is not direct North American Switch verification.

### 7. Preservation and current release state

- No tests/smoke.cjs assertion or historical expected value was changed. The added Q55 / quest-caveat checks are additive private synthetic regression checks only.
- The attempted November fusion status alignment was reverted because it contradicted the frozen historical smoke assertion. The central source/projection mismatch remains documented above.
- No save schema, identity safeguard, canonical quest prerequisite field, source registry, or protected branch was changed. Q55's stored Q47 field remains intact; only its disputed enforcement and player-facing explanation were corrected.
- Seven-day spoiler boundary remains intact. Optional phone, hangout, outing, homework and study details remain metadata-only.
- Private staging branch only. No public repository changes, merge, deployment, publication or release authorization. GitHub Pages only; no Netlify.
- RC4 remains **private HOLD**. The targeted research reconciliation is complete enough to stop broad research; remaining release blockers are source-rights/attribution clearance, full spoiler audit, physical iPhone Safari validation and existing-save backup confirmation.


### 8. Final exact-head validation — Actions run #85

Actions run **#85 (48810115700)** completed successfully on candidate HEAD **8e72cda04c2b73d9075c18498b920f4cfa238aaf**.

- focused-regressions: **success** — historical reconciliation guard, RC4 static release checks, Post-Void/open-predicate probe, coverage-subset probe and frozen preview integrity all passed.
- real-browser: **success** — Chromium and WebKit actual-origin save upgrade/reload/rollback, 25 pages, five Persona tabs, spoiler checks, 390px layout and invalid-save guard passed.
- In each engine: release contracts **90/90**; reconciliation **15/15**; exact reconciliation **35/35**; research integrity **28/28**; Batch 6 **17/17**; Batch 7 **17/17**; Batch 8 **29/29**; Batch 9 **40/40**; Batch 10 **30/30**; Batch 11 **28/28**; Batch 12 **13/13**.
- Actual HTTPS service-worker install/control and offline reload with saved progress passed.
- The two added Batch 8 checks specifically verify that Q55 is not blocked by either disputed prerequisite and that the Quest Journal access panel surfaces the existing Q38/Q55–58/Q68 caveats. The Batch 8 assertion-count guard was updated from 27 to 29 to include these additive checks; no existing assertion or expected gameplay value was changed.

The earlier run #84 failure was only that static assertion-count guard still expected 27 after the two additive checks. Run #85 includes the corrected guard and passed both jobs. RC4 remains private HOLD.
