# Batch 13 — Historical strict research reconciliation (PRIVATE)

**Scope:** rows 11, 13, 23 and 32 only. Research and evidence reconciliation, not implementation or QA sign-off. RC4 remains on private HOLD.

**Input:** `smudge3000/inaba-log-private-review`, `work/rc4-approved-targeted-fixes`, archive comment `611e20240820e0b0584ee212e03c99a497f38259` (matches requested SHA). The returned archive is a local derivative with this new report, not a new Git commit. The remote branch pointer and Actions logs were not accessed or independently authenticated.

**Method:** read `SOURCES.md`, `RESEARCH_LEDGER.md`, the relevant source-specific and monthly audits, `tests/smoke.cjs` and `review/diagnostics/BATCH13_HISTORICAL_STRICT_CROSS_REFERENCE.md`. The existing archived Batch 12 strict-failure log and research-integrity JSON were cross-referenced. To enumerate the current grid, used the existing smoke harness's initialization only in a disposable copy, with synthetic in-memory state, then called `calendarCoverageAllDates()` and `calendarCoverageForDate(date)` for every date. Counted the actual returned date/category keys and source lists rather than copying the report totals. No historical assertions were run or edited; this is a research data observation, not engineering QA. Line references are to the input snapshot. No external source was reopened or added; no video or raw Japanese source material was used. English guidebook-derived sources are identified as derivative evidence; historically attached Japanese-source labels are preserved as provenance, not fresh corroboration. December's existing closure and recorded limitations are retained without re-research. No direct North American Nintendo Switch gameplay verification is claimed.

## 1. Decision summary

| Row | Exact historical predicate | Recommended disposition for the original assertion | Remaining research/coverage distinction |
| --- | --- | --- | --- |
| 11 | June Books counts + exact Q20 reward linkage + conditional status | **Superseded premise; reward linkage verified current contract** | Registered evidence explicitly supports the book reward. Weather caveat remains; no broad quest reopening. |
| 13 | Global vector + total only | **Superseded premise; current global contract verified** | Full row-by-row inventory supplied; completeness of phone/invitation research and claim-level provenance is **partial**, not exhaustive. |
| 23 | Global vector only | **Superseded premise; current global contract verified** | Separate four-domain classification counts verified; incomplete source research and specific owner/projection mismatches remain. |
| 32 | Global vector only | **Superseded premise; current arithmetic verified** | Three disjoint blocks directly enumerated and evidence owners mapped. Historical batch-by-batch provenance is **partial**; no immutable old expected cell-by-cell matrix is established. |

The four historical predicates remain historical failures. None is promoted to a historical pass. The expanded wording in the Batch 13 cross-reference sometimes describes a larger audit than the literal predicate performs. Retain that larger audit as separate evidence work; do not use it to imply that an unchanged historical check passed. The archival `review/batch12/qa/batch12logs/strict-final.log` lists all four names among failures (lines 320, 328, 540, 580); `review/batch12/qa/release-research.js.json` records the separate current research-integrity checks #1–#3 as passing. The archived Q20 giver/dependency check #13 is not evidence of its reward by itself.

### Shared status order and corrected global vector

`NR` = `not_researched`; `IU` = `indexed_unverified`; `NE` = `verified_no_entry`; `CE` = `conditional_entry`; `SC` = `source_conflict`; `SD` = `save_dependent`; `XC` = `source_cross_checked`.

| Vector | NR | IU | NE | CE | SC | SD | XC | Cells |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Historical expectation | 471 | 825 | 1,840 | 350 | 89 | 20 | 383 | 3,978 |
| Observed working snapshot | 471 | 824 | 1,840 | 350 | 91 | 20 | 382 | 3,978 |
| Difference | 0 | −1 | 0 | 0 | +2 | 0 | −1 | 0 |

Both `2011-05-20/books` and `2011-06-01/books` return `source_conflict`. `SOURCES.md` “RC4 Batch 6 bounded reconciliation” (line 4040) and `review/original-rights-and-research/RC4_BATCH5_RESEARCH_CROSSCHECK_PRIVATE.md` C1–C4/D document the competing May 20 and June 1 first-stock evidence. Wiki Yomenaido and Golden Calendar share a guidebook lineage; RPG Site and archived TenSquare3 XBSX / GameFAQs Vita references support the other listing. IGN and some GameFAQs pages could not be accessed in that earlier pass. The current coverage function explicitly applies the two-cell correction (search `Batch 6 scoped correction` in `data/calendar-coverage-audit.js`). The historical aggregate difference is consistent with May 20 moving IU → SC and June 1 XC → SC; the historical vectors do not independently reconstruct every old cell or exclude compensating changes elsewhere. Do not change either Books classification, stock facts or source labels to restore the historical vector. The original Persona 4 versus Golden Forever Macho date distinction remains separate.

## 2. Row 11 — June Quest 20 book reward

### Exact historical claim

`tests/smoke.cjs:410–412`: “June book audit covers all dates and the Quest20 book reward.” It requires 30 June Books rows, 26 NE, 3 XC, 1 CE, no NR, a June 3 interaction naming Quest 20 and its exact book reward, and a CE Books cell on June 3.

### Existing evidence and provenance

- `SOURCES.md:1320` (“June 3 book reward — Quest 20, Please Feed the Cat”) **explicitly records reward evidence**, citing the GameFAQs Quest guide (FAQ 67176), RPG Site Quest guide, Megami Tensei Wiki quest page and Neoseeker Quest Guide. They support the relationship: complete Q18 to unlock Q20 June 3; fulfill Q20 and report to the reader to receive **The Punk's Way**. `SOURCES.md:1778` repeats the exact reward attribution with RPG Site and the wiki quest page. This is the existing registered written evidence, not a new external verification.
- [Uruhara GameFAQs Quest Guide](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/67176): historical Switch-listed URL; the same FAQ 67176 is registered as `gamefaqs-uruhara-questguide-vita` in `SOURCES.md:3877`. Its body is explicitly **Vita** (v1.3, 2013); the Switch or PS4 listing does not make it Switch or PS4 capture. Preserve the original listing and correct interpretation in any future attribution.
- [RPG Site Golden quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards) (`rpgSiteQuests`): Golden, platform/build unspecified. [Megami Tensei Wiki — Please Feed the Cat](https://www.megatenwiki.com/wiki/Please_Feed_the_Cat): English community secondary Golden evidence, platform/build unstated; possible guidebook lineage, not independent primary capture. [Neoseeker Quest Guide](https://www.neoseeker.com/p4golden/Quest_Guide): Golden written guide, platform/build not established in this claim; preserve the register's access limits. No assumption that all four are independent or recently reopened.
- [hXcHector Quest guide](https://www.hxchector.com/persona-4-golden-walkthrough/quests/) and the Vita-authored Switch-listed guide flag rain as a restriction; the other cited sources do not state it. This is a source caveat, not proof of an unconditional weather rule or a contrary no-restriction rule.
- `data/daily-life.js:252–263`: canonical Q20 tuple contains reward `The Punk's Way`, unlock date and Q18 prerequisite. `data/june-calendar.js:111`: the actual June 3 interaction explicitly links Q20 completion to the same book. `data/calendar-coverage-audit.js` (`juneBookDateAudit`, June 3) records the reward and four source labels; the returned June 3 Books cell is CE. `JUNE_JULY_QUEST_LIFECYCLE_AUDIT.md:22` and `QUEST_RESEARCH_AUDIT.md:430` corroborate lifecycle/giver/dependency, but are not substitutes for the explicit reward citations. `tests/release-research.js` Q20 check #13 checks giver and Q18 dependency, not the exact reward.
- `data/june-13-category-month-closure-audit.js` and `SOURCES.md` June monthly closure record 30 applicable dates and the earlier matrix; their aggregate is a historical checkpoint. The active Books classification contains the later Batch 6 correction.

### Current June Books evidence

| Measure | Historical | Observed |
| --- | --- | --- |
| Dates | 30 | 30 |
| NE | 26 | 26 |
| XC | 3 | 2 |
| CE | 1 | 1 |
| SC | 0 | 1 |
| NR | 0 | 0 |

The 26 NE dates are the complement of June 1, 3, 11 and 28 in June 1–30; June 1 is SC, June 3 CE, June 11 and 28 XC. The literal historical reward-marker conjunction is supported by the current structured interaction and source-linked coverage record. The stale XC count is the reason to reconcile rather than pass the historical predicate. Unlock/reward availability is conditional; June 3 is not proof of receipt and June 11 is not its sole completion date.

**Established:** exact reward relationship is supported by registered sources, canonical data and the June record, independently of giver/dependency assertions. **Unproven:** direct target-platform reward receipt, exact universal rain rule, source independence beyond recorded lineage. No further research is needed to close the exact reward-linkage gap at the existing evidence standard. **Disposition:** superseded premise; reward linkage verified current contract. **Next step:** cross-reference this report from the Batch 13 row 11 disposition; if engineering wants a replacement assertion, check the exact Q20 → reward relationship and June 3 CE without changing the historical assertion. Retain both Books conflicts and all weather/platform caveats.

## 3. Row 13 — Phone and invitation research

### Exact historical claim

`tests/smoke.cjs:500–501`: “Phone and invitation research preserves all full-grid audit rows.” `julyPhoneAuditCoverage` is a global `calendarCoverageAuditSummary()`; it checks all seven old global status totals and their sum of 3,978. It does **not** iterate the phone or invitation category rows, validate a caller or prove full source provenance. The Batch 13 report's broader row-by-row requirement is useful but separate from the literal predicate.

### What the current records establish

Directly enumerated all 306 reachable dates, each with one cell per category. No missing or duplicate date/category keys. The following category inventories are independently counted. Phone, invitation conditions, special day-off invitations and optional outings remain distinct; a possible trigger does not establish receipt, acceptance, attendance or completion.

| Category | NR | IU | NE | CE | SC | SD | XC | Total | Empty source lists |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| phoneInvitations | 40 | 55 | 188 | 12 | 9 | 0 | 2 | 306 | 0 |
| invitationTriggers | 41 | 60 | 180 | 6 | 12 | 1 | 6 | 306 | 1 |
| dayOffInvites | 40 | 62 | 195 | 4 | 1 | 4 | 0 | 306 | 0 |
| optionalOutings | 42 | 83 | 138 | 35 | 5 | 2 | 1 | 306 | 0 |

Appendix A lists **every date** and its actual classification plus exact returned source-bundle labels, not just representative examples. A nonempty source list is not evidence that a source supports the particular date, condition or absence; some are inherited month-level lists. NR means no completed classification even if a generic source label exists. IU means indexed, not verified. NE is source-scoped only. A list of possible activities is not exhaustive negative evidence. This is a full structural inventory, not a claim-level verification of every cell.

### Source owners, limitations and material gaps

| Range | Primary preserved records (in `data/` unless noted) | Evidence interpretation |
| --- | --- | --- |
| Apr 11–May 22 | `early-calendar-research.js`, `april-13-category-research-audit.js`, `april-reconciliation-followup.js`, `calendar-coverage-audit.js` | Early source notes use Golden Calendar (English derivative, guidebook lineage), SAMURAI GAMERS and TenSquare3 XBSX; some Neoseeker excerpts inaccessible. Many general source labels are not category-level citations. April/May remain deferred per `MONTHLY_RESEARCH_WORKFLOW.md`; inventory only, do not reopen. |
| May 23–31 | `may-calendar.js`; `mayPhoneInvitationAudit`, `mayInvitationTriggerAudit`, `mayDayOffInviteAudit`; `SOURCES.md` May 23–31 phone audit and May 28–29 reconciliation | Zoel Vita chronology, RagingTasmanian Switch-listed **Vita-authored** walkthrough, TenSquare3 XBSX selected route, Golden Calendar and indexed Neoseeker. Keep the May 28/29 trigger versus day-off versus outing distinction and unresolved condition/date conflicts. |
| June | `june-calendar.js`, `june-13-category-month-closure-audit.js`; June phone and invitation audits in central file | 28 NE phone dates, June 11/12 timing conflict (Zoel Vita vs Golden Calendar Phone 1); June 11 trigger SC, June 12 SD; outing separately conditional on acceptance. Negative dates are scoped to the consulted sources. |
| July | `july-calendar.js`, `july-13-category-month-closure-audit.js`; `julyPhoneInvitationsAudit`, `julyInvitationTriggersAudit`, `julyDayOffInvitesAudit`; `SOURCES.md` July phone/trigger audit | Explicit 31-date review. July 2/15 phone SC; trigger dates and states separated. Neoseeker (access as recorded), Zoel/KADFC Vita, SAMURAI GAMERS, TenSquare3 XBSX and supplementary Ludo.guide community evidence (July 1–16), PS4 trophy guide for a specific condition. No universal route or Switch capture. |
| Aug–Sep | `august-september-calendar.js`, respective 13-category closure audits; `augustNovemberPhoneInvitationEvidenceAudit`, `augustNovemberInvitationTriggerAudit`, `augustNovemberDayOffInviteIndex`, `augustNovemberMovieInvitationTriggerAudit` | Separate incoming calls, accepted-invite phone follow-ups, non-phone/movie triggers and day-off indexes. TenSquare3 XBSX per-link index versus one-route breakdown; Neoseeker indexed/route-specific, Zoel Vita, English derivative Golden Calendar. Don't infer omitted candidates are absent. |
| Oct | `october-november-calendar.js`, `october-13-category-month-closure-audit.js`, `october-phone-invitation-state-crosscheck.js` | Formal 403-cell audit with conditional/caller/date disagreements. Golden Calendar English derivative; XBSX/Vita and Neoseeker indexed sources; archived Privespa attribution retained, raw Japanese material excluded from this review. 25 phone and 28 trigger cells IU; specific Oct 23 discrepancy below. |
| Nov | `october-november-calendar.js`, `november-13-category-month-closure-audit.js`, central projection | 30 IU phones and 30 IU triggers in returned grid; raw saved closure differentiates some SD states (see below). TenSquare3 XBSX, Golden Calendar, indexed Neoseeker. No fresh gameplay claims. |
| Dec–Mar | `late-calendar-research.js`, existing `december-13-category-month-closure-audit.js`, `january-13-category-month-closure-audit.js`, `february-march-13-category-month-closure-audit.js` | Existing late formal closure, fixed skips and conditional/save-specific cases retained. TenSquare3 XBSX, English Golden Calendar derivative, Neoseeker indexed-only where blocked, Quest Compendium partial. Do not reopen December. |

- **Unresearched:** 40 phone cells and 41 trigger cells, all Apr–May 22. Day-off has 40 and optional outings 42 NR; these are explicitly preserved limitations, not missing grid rows. The exact dates are listed in Appendix A (NR). There are 55 phone IU (25 Oct + 30 Nov) and 60 trigger IU (one Aug, one Sep, 28 Oct, 30 Nov), also listed individually. Related day-off/outing counts are in the table. Never upgrade IU/NR to NE on the basis of omissions.
- **October 23:** current `phoneInvitations` is CE with five source labels (Appendix A), consistent with the working branch's added conditional phone entry. But `invitationTriggers` is IU with **zero sources** and a generic independent-verification-required detail. `octoberClosureOverrides.invitationTriggers["2011-10-23"]` in `data/october-13-category-month-closure-audit.js` records CE with source IDs `goldenCalendar`, `neoseekerOctober`, `zoelWalkthrough`, `tenSquareOptionalEvents`, `privespaOctober`. The distinct cross-check record in `data/october-phone-invitation-state-crosscheck.js:61–71` preserves the relationship-dependent caller/ride branches and unresolved phone type, completion not established. The active `applyOctoberMonthlyCoverageClassifications()` only forces a manual override for certain categories including phone but not invitation triggers, and otherwise skips already classified baseline rows. Thus the raw conditional trigger source can remain unprojected. Preserve its inherited source names, including the excluded raw-Japanese attribution; do not resolve its disagreement or infer receipt from the phone entry. This is a precise source-to-grid reconciliation gap, not a request for new research or an approved classification change.
- **November:** the raw `novemberMonthClosureAudit.dateCells` records Nov 22 phone SD and Nov 2, 22, 23 trigger SD, but all four project to IU in the current grid. Their source lists remain populated. The November reconciliation rewrites raw cell status/applicability/detail in memory from the base row if it is not NR, then uses raw closure source labels; that explains why saved source records and final rows can differ. This does not prove which status should prevail. See Row 32 and Appendix B. Do not automatically restore statuses or treat the raw saved records as direct gameplay observations.
- **Historical Actions run #35** and the May 28/29, July 2/15 focused observations in `BATCH13_HISTORICAL_STRICT_CROSS_REFERENCE.md` cover examples and boundary behavior, not all date/category classifications. They cannot establish a complete evidence audit.

**Established:** exact global arithmetic, 306 unique rows per category, explicit status/source inventory, documented conflicts and scope. **Unproven:** full claim-level verification of each phone/invitation classification, every negative row against a complete source index, actual save-dependent states, direct NA Switch capture. **Disposition:** the original predicate has a superseded premise and its current global contract is verified; the larger row-by-row *source* claim is partial evidence. **Next step:** engineering/research owner can compare Oct 23 trigger and the four November cells to existing source owners and decide the intended reconciliation, documenting any exact changed cell before touching classifications. Do not reopen deferred April/May or December, and do not repeat representative UI tests as research.

## 4. Row 23 — study, hangout, day-off, classroom/cooking aggregates

### Exact historical claim

`tests/smoke.cjs:1007–1010`: “Full-game study, hangout, day-off and classroom/cooking research update aggregate classifications without collapsing source states.” It only tests seven old **global** counts on `coverageSummary.byStatus`; no domain-level vector or source-level equality is tested. The current global vector is verified in section 1, and this additional audit independently enumerates all four named categories.

| Domain | NR | IU | NE | CE | SC | SD | XC | Cells | Empty source lists |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| studyActivities | 0 | 0 | 278 | 19 | 2 | 0 | 7 | 306 | 0 |
| eveningHangouts | 42 | 99 | 103 | 19 | 20 | 0 | 23 | 306 | 0 |
| dayOffInvites | 40 | 62 | 195 | 4 | 1 | 4 | 0 | 306 | 0 |
| classroomCooking | 30 | 12 | 182 | 3 | 0 | 0 | 79 | 306 | 0 |
| Four-domain combined | 112 | 173 | 758 | 45 | 23 | 4 | 109 | 1224 | 0 |

### Source/platform provenance by domain

- **Study (`studyActivities`):** `earlyStudyActivitiesAudit`, `mayStudyActivitiesAudit`, `julyStudyActivitiesAudit`, `julyStudyActivitiesRemainderAudit`, `augustNovemberStudyActivityAudit` in the central coverage owner, late research/closure records; `SOURCES.md` “Special Study,” May 23–31, July study, and August–November walkthrough/study sections. Golden Calendar English guidebook-derived markers, TenSquare3 XBSX per-link optional events, Neoseeker selected/date-indexed pages, and Zoel Vita where cited. All 306 cells classified; May 2 and July 16 conflicts remain. NE means no special/group Study marker in the reviewed source, not a prohibition on ordinary solo study. Conditional school/group activities remain separate from ordinary study. The aggregate cannot establish every roster or prerequisite.
- **Optional evening hangouts (`eveningHangouts`):** `early-calendar-evening-hangouts.js`, `early-hangout-and-january-outing-date-audit.js`, `early-hangout-discrepancy-followup.js`, `late-calendar-evening-hangouts.js`, `february-final-evening-hangouts-audit.js`; May/June/July explicit central audits and `augustNovemberEveningHangoutEvidenceAudit`. `SOURCES.md` July optional hangouts, June category research, early/late optional hangout reconciliation and monthly closure sections. TenSquare3 XBSX per-link Optional Events and one-route Social Activities Breakdown are different views of the same guide family, not two independent complete rosters. Golden Calendar and Neoseeker date-specific material have lineage/access limits. 42 early NR, 99 IU (Aug–Nov and Jan–Feb), 20 SC. June's 7 XC/9 SC/14 NE and July's 15 XC/5 SC/11 NE are directly reconciled. The 30 November raw-vs-projected status differences (Appendix B) prevent an unqualified provenance-equivalence claim. Metadata only.
- **Special day-off invitations (`dayOffInvites`):** separate early/May/June/July category audits and `augustNovemberDayOffInviteIndex`; monthly owners and `SOURCES.md` July special day-off and optional-activity expansion notes. TenSquare3 XBSX route index, Golden Calendar Special Invite markers (English derivative), Zoel Vita and indexed Neoseeker where listed. 40 NR and 62 IU. June's 30 NE entries refer to absence from the consulted index; don't equate with every possible route. Special day-off invitations are not phone receipts or accepted/completed outings.
- **Classroom/cooking (`classroomCooking`):** canonical `data/daily-life.js` answer/exam/cooking records through `answerRows(date)`, May/June/July category audits, `septemberClassroomCookingAudit`, October/November closure and late research owners. `SOURCES.md` June category research, July/September classroom/cooking audits, November classroom/cooking follow-up. RPG Site, Push Square, PC Gamer, GameRiv (English Golden editorial guides; platform not established unless noted), GameFAQs Vita school reference, TenSquare3 XBSX boxed-lunch guide, Golden Calendar English derivative. Conditional cooking opportunities remain separate from ordinary class questions. 30 early NR and 12 November IU, not a reason to change canonical answers. November's 12 raw XC → projected IU cells are explicitly listed in Appendix B. Protected answer payloads are not reproduced.

### Independent monthly domain reconciliation

The following vectors are direct counts over date cells, not estimates from samples. Each uses NR / IU / NE / CE / SC / SD / XC order. This is a compact audit of *classification state*, not a claim that each research assertion is verified.

| Month | Dates | Study | Evening hangouts | Day-off invitations | Classroom/cooking |
| --- | --- | --- | --- | --- | --- |
| 2011-04 | 20 | 0 / 0 / 20 / 0 / 0 / 0 / 0 | 20 / 0 / 0 / 0 / 0 / 0 / 0 | 19 / 0 / 0 / 1 / 0 / 0 / 0 | 13 / 0 / 0 / 0 / 0 / 0 / 7 |
| 2011-05 | 31 | 0 / 0 / 30 / 0 / 1 / 0 / 0 | 22 / 0 / 2 / 0 / 6 / 0 / 1 | 21 / 0 / 8 / 1 / 0 / 1 / 0 | 17 / 0 / 6 / 0 / 0 / 0 / 8 |
| 2011-06 | 30 | 0 / 0 / 30 / 0 / 0 / 0 / 0 | 0 / 0 / 14 / 0 / 9 / 0 / 7 | 0 / 0 / 30 / 0 / 0 / 0 / 0 | 0 / 0 / 22 / 0 / 0 / 0 / 8 |
| 2011-07 | 31 | 0 / 0 / 24 / 1 / 1 / 0 / 5 | 0 / 0 / 11 / 0 / 5 / 0 / 15 | 0 / 0 / 29 / 1 / 1 / 0 / 0 | 0 / 0 / 19 / 0 / 0 / 0 / 12 |
| 2011-08 | 31 | 0 / 0 / 19 / 12 / 0 / 0 / 0 | 0 / 18 / 13 / 0 / 0 / 0 / 0 | 0 / 4 / 26 / 1 / 0 / 0 / 0 | 0 / 0 / 28 / 0 / 0 / 0 / 3 |
| 2011-09 | 30 | 0 / 0 / 30 / 0 / 0 / 0 / 0 | 0 / 22 / 8 / 0 / 0 / 0 / 0 | 0 / 0 / 30 / 0 / 0 / 0 / 0 | 0 / 0 / 20 / 3 / 0 / 0 / 7 |
| 2011-10 | 31 | 0 / 0 / 29 / 0 / 0 / 0 / 2 | 0 / 16 / 15 / 0 / 0 / 0 / 0 | 0 / 31 / 0 / 0 / 0 / 0 / 0 | 0 / 0 / 18 / 0 / 0 / 0 / 13 |
| 2011-11 | 30 | 0 / 0 / 30 / 0 / 0 / 0 / 0 | 0 / 20 / 10 / 0 / 0 / 0 / 0 | 0 / 27 / 0 / 0 / 0 / 3 / 0 | 0 / 12 / 18 / 0 / 0 / 0 / 0 |
| 2011-12 | 27 | 0 / 0 / 27 / 0 / 0 / 0 / 0 | 0 / 0 / 11 / 16 / 0 / 0 / 0 | 0 / 0 / 27 / 0 / 0 / 0 / 0 | 0 / 0 / 20 / 0 / 0 / 0 / 7 |
| 2012-01 | 28 | 0 / 0 / 26 / 2 / 0 / 0 / 0 | 0 / 19 / 7 / 2 / 0 / 0 / 0 | 0 / 0 / 28 / 0 / 0 / 0 / 0 | 0 / 0 / 19 / 0 / 0 / 0 / 9 |
| 2012-02 | 15 | 0 / 0 / 11 / 4 / 0 / 0 / 0 | 0 / 4 / 10 / 1 / 0 / 0 / 0 | 0 / 0 / 15 / 0 / 0 / 0 / 0 | 0 / 0 / 10 / 0 / 0 / 0 / 5 |
| 2012-03 | 2 | 0 / 0 / 2 / 0 / 0 / 0 / 0 | 0 / 0 / 2 / 0 / 0 / 0 / 0 | 0 / 0 / 2 / 0 / 0 / 0 / 0 | 0 / 0 / 2 / 0 / 0 / 0 / 0 |

**Established:** all 1,224 named domain cells exist and their seven separate classification buckets reconcile; the four-domain counts are a proper subset of the 3,978 total, not four interchangeable categories. The current global vector supports the corrected aggregate contract. **Unproven:** exhaustive claim-level support for the IU/NR and inherited-source rows, and equivalence of every raw closure status to its projected value. **Disposition:** historical global premise superseded; current aggregate contract verified. Broader domain-by-domain source verification is partial, specifically the known November projection differences and source-scope limitations. **Next step:** retain this domain table in the evidence cross-reference and handle the November owner/projection discrepancies as an explicitly bounded research reconciliation, not a repeat of completed months or a historical test rewrite.

## 5. Row 32 — batch provenance of the 3,978 cells

### Exact historical claim

`tests/smoke.cjs:1406`: “Full 3,978-cell status totals reconcile across the early, preserved baseline and late batches.” It compares seven global status counts only. The adjacent code separately defines `earlyDateKeys` from `earlyCalendarResearchDates` (line 1231), `lateDateLabels` from `fullDates >= 2011-12-01` (line 1254), `lateCentralStatusCounts` and the prior residual obtained by subtraction (lines 1283–1284). The literal row 32 does not verify batch identity, source lineage, or independent pre/post snapshots. Row 33's subtraction is not provenance proof. Batch 13 run #2 measures that residual; this review independently enumerates the middle dates directly, avoiding the circularity of deriving it from the full count.

### Partition inventory — independently enumerated

| Partition | Dates | Cells | NR | IU | NE | CE | SC | SD | XC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Early: 2011-04-11–05-22 | 42 | 546 | 462 | 7 | 41 | 6 | 5 | 0 | 25 |
| Preserved middle: 2011-05-23–11-30 | 192 | 2496 | 9 | 753 | 1171 | 237 | 83 | 16 | 227 |
| Late: 2011-12-01–2012-03-20 (reachable dates only) | 72 | 936 | 0 | 64 | 628 | 107 | 3 | 4 | 130 |
| Full | 306 | 3978 | 471 | 824 | 1840 | 350 | 91 | 20 | 382 |

The historical early expectation (462 / 8 / 41 / 6 / 4 / 0 / 25) differs by May 20 Books' IU → SC correction; the historical middle expectation (9 / 753 / 1,171 / 237 / 82 / 16 / 228) differs by June 1 Books' XC → SC correction. The late vector is unchanged relative to the historical counts. These explain the aggregate delta; no unique old cell-by-cell attribution beyond the documented corrections is asserted. All blocks are disjoint and exhaustive over the existing reachable-date universe. Fixed skipped labels stay outside the 3,978 denominator, not NE rows.

### Month-level provenance and current cell counts

| Month | Reachable dates | Cells | NR | IU | NE | CE | SC | SD | XC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2011-04 | 20 | 260 | 219 | 3 | 20 | 4 | 0 | 0 | 14 |
| 2011-05 | 31 | 403 | 252 | 4 | 93 | 6 | 24 | 5 | 19 |
| 2011-06 | 30 | 390 | 0 | 29 | 265 | 39 | 20 | 3 | 34 |
| 2011-07 | 31 | 403 | 0 | 35 | 235 | 45 | 18 | 1 | 69 |
| 2011-08 | 31 | 403 | 0 | 73 | 225 | 63 | 5 | 2 | 35 |
| 2011-09 | 30 | 390 | 0 | 92 | 222 | 36 | 6 | 0 | 34 |
| 2011-10 | 31 | 403 | 0 | 243 | 79 | 36 | 13 | 0 | 32 |
| 2011-11 | 30 | 390 | 0 | 281 | 73 | 14 | 2 | 5 | 15 |
| 2011-12 | 27 | 351 | 0 | 27 | 218 | 58 | 1 | 2 | 45 |
| 2012-01 | 28 | 364 | 0 | 31 | 245 | 29 | 1 | 1 | 57 |
| 2012-02 | 15 | 195 | 0 | 6 | 144 | 19 | 1 | 0 | 25 |
| 2012-03 | 2 | 26 | 0 | 0 | 21 | 1 | 0 | 1 | 3 |

| Batch/range | Preserved owner(s) and evidence strength | Limitation |
| --- | --- | --- |
| Early Apr–May 22 | `calendar-date-universe.js`, `early-calendar-research.js`, `april-13-category-research-audit.js`, `april-reconciliation-followup.js`, early study/hangout source audits; `SOURCES.md` early-calendar sections. 42-date keys plus category source records. | Deferred early research explicitly incomplete (462 NR). The April date/category review is not a full classified matrix. A generic early datebook source list cannot prove each cell. |
| May 23–31 | `may-calendar.js` and central May category audits, `SOURCES.md` May 23–31 batches. | Recorded 9-date component of middle block, inherited route and source limits; not a version-pinned pre/post matrix. |
| June | `june-13-category-month-closure-audit.js` (`dateCategoryReview`, `scope.existingCandidateMatrixStatusTotals`) and central June audits; `SOURCES.md` June closure. | 390 reviewed keys with category evidence; older summary 0/29/265/39/19/3/35 vs current 0/29/265/39/20/3/34. Summary isn't an immutable old expected cell-by-cell matrix. |
| July | `july-13-category-month-closure-audit.js` category counts, date-specific source owners and central July audits. | 403 reviewed cells, explicit category count/source limitations; no separate per-commit history in archive. |
| August | `august-13-category-month-closure-audit.js` (`statusTotals`, `augustMonthlyCategoryEvidenceAudit`) plus August–November category evidence owners. | 403 reviewed cells; preserved 0/73/225/63/5/2/35 agrees with current. Agreement does not prove source independence or all historical transitions. |
| September | `september-13-category-month-closure-audit.js` explicit date-cell evidence and `septemberMonthlyCategoryEvidenceAudit`, central projection; `SOURCES.md` September closure. | 390 reviewed cells; source/route restrictions and candidate uncertainty remain. |
| October | `october-13-category-month-closure-audit.js` (`octoberClosureOverrides`, default source/status maps, runtime finalized matrix), source follow-ups including phone-state cross-check. | 403 final cells; preserved formal closure vector 0/243/79/36/13/0/32 matches current, but Oct 23 trigger override is not reflected. Finalization is derived from current rows, not immutable independent proof. |
| November | `november-13-category-month-closure-audit.js` raw 390 explicit cells and dynamic central reconciliation. | 91 raw saved status values differ from current projected statuses (table below), including phone, trigger, hangout and classroom cells. Runtime-mutated closure summary cannot prove historical equivalence. |
| Late Dec–Mar | `late-calendar-research.js` plus existing December, January and February–March 13-category closure audits and date-universe skip model; `SOURCES.md` late-calendar source sections and `MONTHLY_RESEARCH_WORKFLOW.md` closure checkpoints. | Existing 72 reachable dates, 936 cells and previously documented source limits. December formal 351 classified cells and 52 fixed skips remain closed; no December evidence reopened. January 28, February 15, March 2 reachable dates; formal date labels/fixed skips distinct. |

Preserved source provenance is useful and often date-specific, but source registration, candidate coverage and classification history are distinct. The ledger tracks research decisions and caveats; the monthly workflow and source notes preserve dated checkpoint totals, sometimes from older phases. For example, `SOURCES.md` October formal closure records its exact historical commit/run and then-current global vector, while `MONTHLY_RESEARCH_WORKFLOW.md` records November/December transitions and the older final aggregate. These archived summaries are evidence of reported checkpoints, not authenticated remote logs or complete before/after cell matrices. The ZIP lacks Git commit objects and immutable chronological classification snapshots. `review/diagnostics/coverage_subset_probe_batch13.cjs` and the Batch 13 report provide aggregate/runtime observations, not full historical source lineage.

### Specific owner/projection discrepancy: November

Compared the **literal saved JSON array** `novemberMonthClosureAudit.dateCells` in `data/november-13-category-month-closure-audit.js` before executing the central reconciliation with the final 390 projected November cells. No duplicate or missing keys. **91 statuses differ**. This is not 91 newly discovered gameplay errors: the code explicitly reconciles November in memory, and several base statuses may be intended. But an aggregate match against the *mutated* closure object is not independent proof that every stored research classification was preserved, and source labels may survive while status/detail are replaced. Compare both raw and projected representations, then adjudicate only source-supported discrepancies.

| Representation | NR | IU | NE | CE | SC | SD | XC | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Saved closure array | 0 | 271 | 48 | 37 | 8 | 13 | 13 | 390 |
| Current projected grid | 0 | 281 | 73 | 14 | 2 | 5 | 15 | 390 |

| Category | Differing statuses |
| --- | --- |
| books | 1 |
| classroomCooking | 12 |
| eveningHangouts | 30 |
| fusionForecast | 30 |
| invitationTriggers | 3 |
| jobShifts | 1 |
| missables | 3 |
| optionalOutings | 5 |
| phoneInvitations | 1 |
| walkthroughReferences | 5 |

Appendix B identifies every changed status in the categories directly relevant to rows 13 and 23 (and separately optional outings); the remaining categories are shown only as counts because they are outside this focused review. The sources and raw cell array are preserved unchanged. This is an evidence-reconciliation issue rather than authorization to change gameplay data.

**Established:** 306 dates × 13 categories = 3,978 unique cells, independent 42/192/72 date partitions and seven-state vectors, monthly source owners and concrete correction lineage for both Books conflicts. **Unproven:** a version-pinned per-cell pre/post history for each batch, uniqueness of historical delta attribution, full source-claim coverage for every old cell, equivalence of saved monthly audit and projected classifications where they diverge. **Disposition:** superseded historical aggregate premise; current arithmetic verified; broader batch-by-batch provenance partial evidence. **Next step:** preserve this report and the raw/projected discrepancy ledger; if historic batch provenance is materially required, use already available version-pinned matrices or commits/logs to reconstruct old classifications without re-research. If they do not exist, state that limitation instead of manufacturing historical provenance. Review the specific October/November source-owner discrepancies first. No requirement to reopen December or other completed research.

## 6. Protected boundaries and handoff

- This report alone is the documentation update. No changes to application files, canonical research/gameplay data, classifications, smoke tests, expected values, saves, workflows, existing research documents or the Batch 13 cross-reference. No other historical rows adjudicated. No GitHub modification, commit, deployment, Pages/Netlify action or publication. No personal save access. The existing optional-activity metadata-only and seven-day policies are unchanged. Protected public production and private staging branches were not accessed or modified.
- Record the precise superseded premises separately from verified current evidence. Do not force a historical pass. The exact reward question is settled at the existing registered-source evidence standard; phone/invitation and broader batch provenance remain partial, with explicit evidence gaps. No new research source is required for these conclusions.
- Recommended smallest follow-up: reference this report in the engineering cross-reference; if further work is authorized, reconcile the Oct 23 trigger and the directly identified November status differences using existing registered written evidence. Defer unrelated domain gaps under existing project policy. Keep RC4 private HOLD.

## Appendix A — complete phone/invitation classification inventory

Each date appears once. Each cell is `status / source bundle`. The status codes are defined in section 1. Source bundles reproduce the *exact displayed source labels* in original order (not fresh citations or proof of claim-level support). `P000` means no sources; all other bundles are enumerated below. This table includes special day-off and other optional outings for comparison only; they are not phone/trigger equivalents. NR and IU rows are identifiable individually. Dates omitted from the table are outside the existing reachable-date universe. No scene text, dialogue, or optional-event outcomes are included.

### 2011-04

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2011-04-11 | NR / P001 | NR / P001 | NR / P001 | NR / P001 |
| 2011-04-12 | NR / P002 | NR / P002 | NR / P002 | NR / P002 |
| 2011-04-13 | NR / P001 | NR / P001 | NR / P001 | NR / P001 |
| 2011-04-14 | NR / P002 | NR / P002 | NR / P002 | NR / P002 |
| 2011-04-15 | NR / P002 | NR / P002 | NR / P002 | NR / P002 |
| 2011-04-16 | NR / P001 | NR / P001 | NR / P001 | NR / P001 |
| 2011-04-17 | NR / P001 | NR / P001 | NR / P001 | NR / P001 |
| 2011-04-18 | NR / P002 | NR / P002 | NR / P002 | NR / P002 |
| 2011-04-19 | NR / P001 | NR / P001 | NR / P001 | NR / P001 |
| 2011-04-20 | NR / P002 | NR / P002 | NR / P002 | NR / P002 |
| 2011-04-21 | NR / P001 | NR / P001 | NR / P001 | NR / P001 |
| 2011-04-22 | NR / P001 | NR / P001 | NR / P001 | NR / P001 |
| 2011-04-23 | NR / P002 | NR / P002 | NR / P002 | NR / P002 |
| 2011-04-24 | NR / P001 | NR / P001 | CE / P001 | NR / P001 |
| 2011-04-25 | NR / P002 | NR / P002 | NR / P002 | NR / P002 |
| 2011-04-26 | NR / P002 | NR / P002 | NR / P002 | NR / P002 |
| 2011-04-27 | NR / P001 | NR / P001 | NR / P001 | NR / P001 |
| 2011-04-28 | NR / P001 | NR / P001 | NR / P001 | NR / P001 |
| 2011-04-29 | NR / P003 | NR / P003 | NR / P003 | NR / P003 |
| 2011-04-30 | NR / P002 | NR / P002 | NR / P002 | NR / P002 |

### 2011-05

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2011-05-01 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-02 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-03 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-04 | SC / P004 | NR / P004 | CE / P004 | NR / P004 |
| 2011-05-05 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-06 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-07 | NR / P005 | NR / P005 | NR / P005 | NR / P005 |
| 2011-05-08 | SC / P004 | SC / P004 | NR / P004 | NR / P004 |
| 2011-05-09 | NR / P005 | NR / P005 | NR / P005 | NR / P005 |
| 2011-05-10 | NR / P005 | NR / P005 | NR / P005 | NR / P005 |
| 2011-05-11 | NR / P005 | NR / P005 | NR / P005 | NR / P005 |
| 2011-05-12 | NR / P005 | NR / P005 | NR / P005 | NR / P005 |
| 2011-05-13 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-14 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-15 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-16 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-17 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-18 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-19 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-20 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-21 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-22 | NR / P004 | NR / P004 | NR / P004 | NR / P004 |
| 2011-05-23 | NE / P006 | NE / P006 | NE / P006 | NE / P007 |
| 2011-05-24 | NE / P006 | NE / P006 | NE / P006 | NE / P007 |
| 2011-05-25 | NE / P006 | NE / P006 | NE / P006 | NE / P007 |
| 2011-05-26 | NE / P006 | NE / P006 | NE / P006 | NE / P007 |
| 2011-05-27 | NE / P006 | NE / P006 | NE / P006 | NE / P007 |
| 2011-05-28 | CE / P008 | SC / P008 | NE / P006 | NE / P007 |
| 2011-05-29 | SC / P009 | SC / P009 | SD / P010 | SC / P011 |
| 2011-05-30 | NE / P006 | NE / P006 | NE / P006 | NE / P007 |
| 2011-05-31 | NE / P006 | NE / P006 | NE / P006 | NE / P007 |

### 2011-06

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2011-06-01 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-02 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-03 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-04 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-05 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-06 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-07 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-08 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-09 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-10 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-11 | SC / P014 | SC / P015 | NE / P013 | NE / P012 |
| 2011-06-12 | SC / P016 | SD / P016 | NE / P013 | SD / P012 |
| 2011-06-13 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-14 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-15 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-16 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-17 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-18 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-19 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-20 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-21 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-22 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-23 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-24 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-25 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-26 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-27 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-28 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-29 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |
| 2011-06-30 | NE / P012 | NE / P012 | NE / P013 | NE / P012 |

### 2011-07

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2011-07-01 | NE / P017 | CE / P018 | NE / P019 | NE / P020 |
| 2011-07-02 | SC / P021 | SC / P021 | NE / P019 | NE / P020 |
| 2011-07-03 | NE / P017 | SC / P022 | SC / P023 | NE / P020 |
| 2011-07-04 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-05 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-06 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-07 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-08 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-09 | NE / P017 | NE / P017 | NE / P019 | XC / P024 |
| 2011-07-10 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-11 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-12 | NE / P017 | NE / P017 | NE / P019 | SC / P025 |
| 2011-07-13 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-14 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-15 | SC / P026 | SC / P027 | NE / P019 | NE / P020 |
| 2011-07-16 | NE / P017 | NE / P017 | NE / P019 | IU / P028 |
| 2011-07-17 | NE / P017 | NE / P017 | CE / P029 | NE / P020 |
| 2011-07-18 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-19 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-20 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-21 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-22 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-23 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-24 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-25 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-26 | NE / P017 | NE / P017 | NE / P019 | SC / P030 |
| 2011-07-27 | NE / P017 | NE / P017 | NE / P019 | SC / P031 |
| 2011-07-28 | NE / P017 | NE / P017 | NE / P019 | SC / P032 |
| 2011-07-29 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-30 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |
| 2011-07-31 | NE / P017 | NE / P017 | NE / P019 | NE / P020 |

### 2011-08

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2011-08-01 | NE / P033 | IU / P034 | NE / P035 | IU / P036 |
| 2011-08-02 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-03 | CE / P039 | XC / P040 | IU / P035 | NE / P038 |
| 2011-08-04 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-05 | CE / P039 | XC / P040 | IU / P035 | NE / P038 |
| 2011-08-06 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-07 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-08 | CE / P039 | XC / P040 | IU / P035 | NE / P038 |
| 2011-08-09 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-10 | CE / P039 | XC / P041 | IU / P035 | NE / P038 |
| 2011-08-11 | NE / P033 | NE / P037 | NE / P035 | IU / P042 |
| 2011-08-12 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-13 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-14 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-15 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-16 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-17 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-18 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-19 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-20 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-21 | CE / P043 | CE / P044 | CE / P044 | NE / P038 |
| 2011-08-22 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-23 | NE / P033 | CE / P044 | NE / P035 | NE / P038 |
| 2011-08-24 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-25 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-26 | CE / P045 | XC / P045 | NE / P035 | IU / P038 |
| 2011-08-27 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-28 | CE / P039 | XC / P039 | NE / P035 | NE / P038 |
| 2011-08-29 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-30 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |
| 2011-08-31 | NE / P033 | NE / P037 | NE / P035 | NE / P038 |

### 2011-09

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2011-09-01 | NE / P046 | IU / P047 | NE / P035 | NE / P048 |
| 2011-09-02 | NE / P046 | NE / P049 | NE / P035 | IU / P042 |
| 2011-09-03 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-04 | XC / P050 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-05 | NE / P046 | NE / P049 | NE / P035 | IU / P051 |
| 2011-09-06 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-07 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-08 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-09 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-10 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-11 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-12 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-13 | NE / P046 | NE / P049 | NE / P035 | IU / P051 |
| 2011-09-14 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-15 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-16 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-17 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-18 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-19 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-20 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-21 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-22 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-23 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-24 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-25 | XC / P052 | SC / P053 | NE / P035 | IU / P048 |
| 2011-09-26 | NE / P046 | NE / P049 | NE / P035 | NE / P048 |
| 2011-09-27 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-28 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-29 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |
| 2011-09-30 | NE / P046 | NE / P049 | NE / P035 | IU / P048 |

### 2011-10

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2011-10-01 | CE / P054 | IU / P055 | IU / P056 | IU / P036 |
| 2011-10-02 | CE / P054 | SC / P057 | IU / P035 | IU / P058 |
| 2011-10-03 | IU / P054 | IU / P054 | IU / P056 | IU / P058 |
| 2011-10-04 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-05 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-06 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-07 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-08 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-09 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-10 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-11 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-12 | IU / P054 | IU / P054 | IU / P056 | IU / P042 |
| 2011-10-13 | IU / P054 | IU / P054 | IU / P056 | IU / P058 |
| 2011-10-14 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-15 | SC / P054 | SC / P054 | IU / P056 | IU / P059 |
| 2011-10-16 | SC / P054 | SC / P060 | IU / P035 | IU / P058 |
| 2011-10-17 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-18 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-19 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-20 | IU / P054 | IU / P054 | IU / P056 | IU / P058 |
| 2011-10-21 | IU / P054 | IU / P054 | IU / P056 | IU / P058 |
| 2011-10-22 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-23 | CE / P054 | IU / P000 | IU / P056 | IU / P058 |
| 2011-10-24 | IU / P054 | IU / P054 | IU / P056 | IU / P058 |
| 2011-10-25 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-26 | IU / P054 | IU / P054 | IU / P056 | IU / P058 |
| 2011-10-27 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-28 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-29 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-30 | IU / P054 | IU / P054 | IU / P056 | IU / P059 |
| 2011-10-31 | CE / P054 | IU / P055 | IU / P035 | IU / P058 |

### 2011-11

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2011-11-01 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-02 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-03 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-04 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-05 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-06 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-07 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-08 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-09 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-10 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-11 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-12 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-13 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-14 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-15 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-16 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-17 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-18 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-19 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-20 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-21 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-22 | IU / P061 | IU / P062 | SD / P063 | IU / P064 |
| 2011-11-23 | IU / P061 | IU / P062 | SD / P063 | IU / P064 |
| 2011-11-24 | IU / P061 | IU / P062 | SD / P063 | IU / P064 |
| 2011-11-25 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-26 | IU / P061 | IU / P062 | IU / P063 | SD / P064 |
| 2011-11-27 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-28 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-29 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |
| 2011-11-30 | IU / P061 | IU / P062 | IU / P063 | IU / P064 |

### 2011-12

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2011-12-01 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-02 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-03 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-04 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-05 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-06 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-07 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-08 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-09 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-10 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-11 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-12 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-13 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-14 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-15 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-16 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-17 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-18 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-19 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-20 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-21 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-22 | NE / P063 | NE / P065 | NE / P066 | NE / P065 |
| 2011-12-23 | NE / P063 | CE / P067 | NE / P066 | NE / P065 |
| 2011-12-24 | NE / P063 | NE / P065 | NE / P066 | CE / P067 |
| 2011-12-25 | NE / P063 | NE / P065 | NE / P066 | CE / P067 |
| 2011-12-26 | NE / P063 | NE / P065 | NE / P066 | CE / P067 |
| 2011-12-31 | NE / P063 | NE / P065 | NE / P066 | CE / P067 |

### 2012-01

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2012-01-01 | NE / P063 | CE / P068 | NE / P069 | CE / P070 |
| 2012-01-02 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-03 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-01-04 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-01-06 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-01-09 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-01-10 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-01-11 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-12 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-13 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-14 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-15 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-16 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-17 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-18 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-19 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-20 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-01-21 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-22 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-01-23 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-24 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-25 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-26 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-27 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-28 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-29 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-30 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-01-31 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |

### 2012-02

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2012-02-01 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-02-02 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-02-03 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-02-04 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-02-05 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-02-06 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-02-07 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-02-08 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-02-09 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-02-10 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-02-11 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-02-12 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |
| 2012-02-13 | NE / P063 | SC / P072 | NE / P069 | CE / P070 |
| 2012-02-14 | NE / P063 | CE / P072 | NE / P069 | CE / P070 |
| 2012-02-15 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |

### 2012-03

| Date | Phone | Invitation trigger | Day-off invite | Other optional outing |
| --- | --- | --- | --- | --- |
| 2012-03-19 | NE / P063 | NE / P071 | NE / P069 | NE / P070 |
| 2012-03-20 | NE / P063 | NE / P071 | NE / P069 | CE / P070 |

### Exact source bundles

These are the original runtime source labels; do not treat inherited or repeated same-family labels as independent witnesses. Privespa Japanese attribution is included only to preserve historical provenance, not relied on as new raw Japanese evidence. Switch-listed guide labels must be interpreted according to the recorded guide-body platform. `Existing datebook` is an internal index, not an independent external source.

| Bundle | Preserved source labels |
| --- | --- |
| P000 | None — missing source list |
| P001 | Megami Tensei Wiki Golden calendar; SAMURAI GAMERS Persona 4 Golden April walkthrough; TenSquare3 Persona 4 Golden April walkthrough (XBSX-labelled shared Golden reference) |
| P002 | Megami Tensei Wiki Golden calendar; SAMURAI GAMERS Persona 4 Golden April walkthrough; TenSquare3 Persona 4 Golden April walkthrough (XBSX-labelled shared Golden reference); RPG Site, Push Square, GameFAQs and PC Gamer Persona 4 Golden school/exam answer references |
| P003 | Megami Tensei Wiki Golden calendar; SAMURAI GAMERS Persona 4 Golden April walkthrough; TenSquare3 Persona 4 Golden April walkthrough (XBSX-labelled shared Golden reference); Neoseeker Persona 4 Golden April walkthrough (indexed excerpts; direct page retrieval blocked) |
| P004 | Megami Tensei Wiki Golden calendar; SAMURAI GAMERS May walkthrough; Neoseeker May walkthrough (indexed excerpts; direct page retrieval blocked) |
| P005 | Megami Tensei Wiki Golden calendar; SAMURAI GAMERS May walkthrough; Neoseeker May walkthrough (indexed excerpts; direct page retrieval blocked); RPG Site, Push Square, GameFAQs and PC Gamer Persona 4 Golden school/exam answer references |
| P006 | Megami Tensei Wiki Golden calendar; Neoseeker Persona 4 Golden Max Social Link Guide (indexed excerpt; direct page retrieval blocked); Zoel/GameFAQs Persona 4 Golden chronological walkthrough (Vita guide; supplementary only) |
| P007 | Megami Tensei Wiki Golden calendar; SAMURAI GAMERS May walkthrough; Neoseeker May walkthrough (indexed excerpts; direct page retrieval blocked); Zoel/GameFAQs Persona 4 Golden chronological walkthrough (Vita guide; supplementary only) |
| P008 | Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only); GameFAQs RagingTasmanian guide (listed under Switch; guide text identifies itself as VITA); TenSquare3 Social Activities Breakdown (XBSX guide; route example) |
| P009 | Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Phone1 marker); Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only) |
| P010 | Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only); GameFAQs RagingTasmanian guide (listed under Switch; guide text identifies itself as VITA); TenSquare3 Social Activities Breakdown (XBSX guide; route example); Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; book choice table); hXcHector Books guide (English P4G guide; Kanji gate claim) |
| P011 | Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Special Invite markers); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); Neoseeker May walkthrough (indexed excerpts; direct page retrieval blocked); Zoel/GameFAQs Persona 4 Golden chronological walkthrough (Vita guide; supplementary only) |
| P012 | Zoel Persona 4 Golden Guide and Walkthrough; Megami Tensei Wiki Golden calendar; Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked) |
| P013 | Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked); SAMURAI GAMERS June walkthrough; Megami Tensei Wiki Golden calendar; TenSquare3 Social Activities Breakdown |
| P014 | Existing datebook; Zoel/GameFAQs chronological walkthrough; Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked); Megami Tensei Wiki Golden calendar |
| P015 | Zoel/GameFAQs chronological walkthrough; Megami Tensei Wiki Golden calendar |
| P016 | Existing datebook; Zoel/GameFAQs chronological walkthrough; Megami Tensei Wiki Golden calendar |
| P017 | Neoseeker July walkthrough; Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only); SAMURAI GAMERS July walkthrough; Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); Ludo.guide Persona 4 Golden July walkthrough (community-verified; July 1–16) |
| P018 | Neoseeker July walkthrough; Ludo.guide Persona 4 Golden July walkthrough (community-verified; July 1–16); Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only) |
| P019 | TenSquare3 Social Activities Breakdown (XBSX guide; day-off invitation index); Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Special Invite markers) |
| P020 | GameFAQs TenSquare3 July walkthrough (XBSX heading; shared Golden reference only); TenSquare3 Social Activities Breakdown (XBSX guide; one route example) |
| P021 | Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only); Neoseeker July walkthrough; Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P022 | Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only); Neoseeker July walkthrough |
| P023 | Neoseeker July walkthrough; TenSquare3 Social Activities Breakdown (XBSX guide; day-off invitation index); Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Special Invite markers) |
| P024 | GameFAQs TenSquare3 July walkthrough (XBSX heading; shared Golden reference only); TenSquare3 July New Game Plus walkthrough (XBSX heading; route-specific supplementary evidence); Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only); Steam Community Persona 4 Golden achievement walkthrough (community guide) |
| P025 | GameFAQs TenSquare3 July walkthrough (XBSX heading; shared Golden reference only); TenSquare3 July New Game Plus walkthrough (XBSX heading; route-specific supplementary evidence); Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only); Ludo.guide Persona 4 Golden July walkthrough (community-verified; July 1–16) |
| P026 | Neoseeker July walkthrough; Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); KADFC Persona 4 Golden walkthrough (Vita guide); PlayStationTrophies Persona 4 Golden trophy guide (PS4 reference); SAMURAI GAMERS July walkthrough; Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Books catalogue (XBSX-labelled shared Golden reference) |
| P027 | Neoseeker July walkthrough; Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); KADFC Persona 4 Golden walkthrough (Vita guide); PlayStationTrophies Persona 4 Golden trophy guide (PS4 reference); SAMURAI GAMERS July walkthrough; Megami Tensei Wiki Golden calendar |
| P028 | GameFAQs TenSquare3 July walkthrough (XBSX heading; shared Golden reference only); TenSquare3 Social Activities Breakdown (XBSX guide; one route example); TenSquare3 Movies & Dolls guide (XBSX heading; shared P4G reference only); Neoseeker July walkthrough |
| P029 | Neoseeker July walkthrough; TenSquare3 Social Activities Breakdown (XBSX guide; day-off invitation index); Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Special Invite markers); SAMURAI GAMERS July walkthrough |
| P030 | TenSquare3 July New Game Plus walkthrough (XBSX heading; route-specific supplementary evidence); GameFAQs TenSquare3 July walkthrough (XBSX heading; shared Golden reference only) |
| P031 | GameFAQs TenSquare3 July walkthrough (XBSX heading; shared Golden reference only); TenSquare3 July New Game Plus walkthrough (XBSX heading; route-specific supplementary evidence) |
| P032 | GameFAQs TenSquare3 July walkthrough (XBSX heading; shared Golden reference only); TenSquare3 July New Game Plus walkthrough (XBSX heading; route-specific supplementary evidence); Steam Community 100% Achievements schedule guide (alternate route; scooter progression reference) |
| P033 | Megami Tensei Wiki Golden calendar; Neoseeker August walkthrough; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P034 | Neoseeker August walkthrough; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference) |
| P035 | GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P036 | Neoseeker August walkthrough; Neoseeker September walkthrough; Neoseeker October walkthrough; Neoseeker November walkthrough; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference) |
| P037 | Neoseeker August walkthrough; Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference) |
| P038 | Neoseeker August walkthrough; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); Quest Compendium Persona 4 Golden Bike Rides guide |
| P039 | Neoseeker August walkthrough; Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P040 | Neoseeker August walkthrough; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); Megami Tensei Wiki Golden calendar |
| P041 | Neoseeker August walkthrough; GameFAQs TenSquare3 monthly day-by-day walkthrough sections for August–November (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P042 | GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); Neoseeker August walkthrough; Neoseeker September walkthrough; Neoseeker October walkthrough; Neoseeker November walkthrough |
| P043 | GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); Megami Tensei Wiki Golden calendar |
| P044 | Neoseeker August walkthrough; Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 monthly day-by-day walkthrough sections for August–November (XBSX-labelled shared Golden reference) |
| P045 | Neoseeker August walkthrough; Megami Tensei Wiki Golden calendar |
| P046 | Megami Tensei Wiki Golden calendar; Neoseeker September walkthrough; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P047 | Neoseeker September walkthrough; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference) |
| P048 | Neoseeker September walkthrough; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); Quest Compendium Persona 4 Golden Bike Rides guide |
| P049 | Neoseeker September walkthrough; Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference) |
| P050 | Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P051 | GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); Neoseeker September walkthrough; Quest Compendium Persona 4 Golden Bike Rides guide |
| P052 | Neoseeker September walkthrough; Zoel/GameFAQs Persona 4 Golden chronological walkthrough (Vita guide; supplementary only); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P053 | Megami Tensei Wiki Golden calendar; Neoseeker September walkthrough; Zoel/GameFAQs Persona 4 Golden chronological walkthrough (Vita guide; supplementary only); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P054 | Megami Tensei Wiki Golden calendar; Neoseeker October walkthrough; Zoel/GameFAQs Persona 4 Golden chronological walkthrough (Vita guide; supplementary only); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); Privespa Japanese Persona 4 Golden October chronology (supplementary; not direct Switch capture) |
| P055 | Neoseeker October walkthrough; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference) |
| P056 | TenSquare3 Social Activities Breakdown (XBSX guide; day-off invitation index); TenSquare3 Social Activities Breakdown (XBSX guide; one route example); Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Special Invite markers); Neoseeker October walkthrough |
| P057 | Neoseeker October walkthrough; GameFAQs TenSquare3 monthly day-by-day walkthrough sections for August–November (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P058 | Neoseeker October walkthrough; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); Quest Compendium Persona 4 Golden Bike Rides guide |
| P059 | Neoseeker October walkthrough; TenSquare3 Social Activities Breakdown (XBSX guide; one route example); Quest Compendium Persona 4 Golden Bike Rides guide; Megami Tensei Wiki Scooters mechanics reference |
| P060 | Neoseeker October walkthrough; GameFAQs TenSquare3 monthly day-by-day walkthrough sections for August–November (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P061 | GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference) |
| P062 | Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); Neoseeker November walkthrough |
| P063 | GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference) |
| P064 | Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); Neoseeker November walkthrough; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); Quest Compendium Persona 4 Golden Bike Rides guide |
| P065 | Megami Tensei Wiki Golden calendar |
| P066 | GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference) |
| P067 | Megami Tensei Wiki Golden calendar; Neoseeker Persona 4 Golden December walkthrough (indexed excerpts; direct retrieval blocked); GameFAQs TenSquare3 December walkthrough (XBSX-labelled shared Golden reference); Quest Compendium December: Magatsu Mandala chapter (23/30 facts checked; supplementary guide) |
| P068 | Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 January walkthrough (XBSX-labelled shared Golden reference); Neoseeker Persona 4 Golden January walkthrough (indexed excerpts; direct retrieval blocked); Quest Compendium January: Ski Trip chapter |
| P069 | GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); Megami Tensei Wiki Golden calendar |
| P070 | Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 January walkthrough (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 February walkthrough (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 December walkthrough (XBSX-labelled shared Golden reference) |
| P071 | GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference); Megami Tensei Wiki Golden calendar |
| P072 | Megami Tensei Wiki Golden calendar; GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference); GameFAQs TenSquare3 February walkthrough (XBSX-labelled shared Golden reference); Neoseeker Persona 4 Golden February walkthrough (search-indexed excerpt; direct retrieval blocked); Quest Compendium February: Hollow Forest chapter (partially source-checked) |

## Appendix B — November source-owner status differences within the focused domains

Source: raw `novemberMonthClosureAudit.dateCells` versus the final current `calendarCoverageForDate()` result. The table includes all changed status values for phone, trigger, day-off, other outings, study, hangout and classroom/cooking; it excludes unrelated categories except the aggregate count in section 5. The presence of a listed source does not establish that the old or new classification is correct. No answer or scene content is reproduced.

| Date | Category | Raw status | Projected status | Raw source IDs |
| --- | --- | --- | --- | --- |
| 2011-11-01 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-01 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-02 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-02 | invitationTriggers | save_dependent | indexed_unverified | goldenCalendar, tenSquareOptionalEvents, neoseekerNovember |
| 2011-11-03 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-04 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-04 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-05 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-06 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-07 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-07 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-08 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-09 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-10 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-11 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-11 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-12 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-13 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-14 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-15 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-16 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-17 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-17 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-18 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-19 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-20 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-21 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-22 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-22 | phoneInvitations | save_dependent | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-22 | invitationTriggers | save_dependent | indexed_unverified | goldenCalendar, tenSquareOptionalEvents, neoseekerNovember |
| 2011-11-22 | optionalOutings | save_dependent | indexed_unverified | goldenCalendar, tenSquareOptionalEvents, neoseekerNovember, tenSquareSocialActivities, questCompendiumBikeRides |
| 2011-11-22 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-23 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-23 | invitationTriggers | save_dependent | indexed_unverified | goldenCalendar, tenSquareOptionalEvents, neoseekerNovember |
| 2011-11-23 | optionalOutings | save_dependent | indexed_unverified | goldenCalendar, tenSquareOptionalEvents, neoseekerNovember, tenSquareSocialActivities, questCompendiumBikeRides |
| 2011-11-24 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-24 | optionalOutings | save_dependent | indexed_unverified | goldenCalendar, tenSquareOptionalEvents, neoseekerNovember, tenSquareSocialActivities, questCompendiumBikeRides |
| 2011-11-24 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-25 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-25 | optionalOutings | save_dependent | indexed_unverified | goldenCalendar, tenSquareOptionalEvents, neoseekerNovember, tenSquareSocialActivities, questCompendiumBikeRides |
| 2011-11-25 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-26 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-26 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-27 | eveningHangouts | conditional_entry | indexed_unverified | tenSquareOptionalEvents |
| 2011-11-27 | optionalOutings | save_dependent | indexed_unverified | goldenCalendar, tenSquareOptionalEvents, neoseekerNovember, tenSquareSocialActivities, questCompendiumBikeRides |
| 2011-11-28 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-28 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-29 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-29 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |
| 2011-11-30 | eveningHangouts | indexed_unverified | verified_no_entry | tenSquareOptionalEvents |
| 2011-11-30 | classroomCooking | source_cross_checked | indexed_unverified | rpgSiteAnswers, gameRivAnswers, tenSquare3LunchXbsx |

## Archive integrity note

The companion returned ZIP adds this file at `review/diagnostics/BATCH13_HISTORICAL_STRICT_RESEARCH_RECONCILIATION.md`. Original member paths and original file bytes are preserved; verification compares SHA-256 of every original file against the input archive. Its ZIP comment identifies the base SHA and the added uncommitted report, rather than claiming that the modified archive is the exact Git commit. No remote action was performed.