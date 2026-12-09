# Focused practical content and research gap audit — 2026-12-06

## Plain-English result

This pass reuses the current research owners and registered English-language sources. It does not reopen a closed month, repeat the 69-quest audit, repeat the final 226-Persona acceptance audit, or claim direct North American Nintendo Switch verification.

**Overall finding:** the remaining problem is a combination of partial evidence coverage and disconnected practical presentation. Several domains already have meaningful records; do not interpret a missing supplemental row, blank field, inaccessible page or omitted guide entry as proof that the underlying game content is absent.

## 1. Social Link answers, progression and availability

- The current `data/social-progression.js` contains **39 mixed records**, including selectable-answer transitions, story/quest progression, a locked transition, stat gates and date/deadline reminders. This is not 39 complete rank-answer sets and is not an all-character/all-rank denominator.
- Selectable dialogue answers and base CP values exist for a selected subset. Some rows include next-rank point targets, a 1.51 matching-Arcana multiplier assumption, candidate dates, stat gates or branch notes. Many character/rank/route combinations are not represented. Treat unrepresented answers as unknown, not as having no special answer.
- Keep selectable answer points distinct from automatic scene CP, side-link CP, next-rank requirements and a rank-up actually occurring. For example, the Justice 4→5 record explicitly excludes an automatic scene beat from selectable answers; Nanako's 2→3 Expression gate is disputed between registered sources.
- Availability remains candidate evidence, not a guaranteed daily roster. The datebook, Golden-calendar matrix, Vita/PC/XBSX-labelled walkthroughs and indexed-only excerpts have different scope and limitations. Empty candidate lists do not establish no availability.
- Matching Persona guidance must continue to mean a matching-Arcana Persona in stock when the interaction occurs; it does not mean the Persona is equipped or that a rank-up is guaranteed. The existing Persona Arcana cross-link and 1.51 explanation are useful, but the data does not provide a complete character/rank-to-relevant-Persona recommendation map.
- Existing source owners to reuse: `data/social-progression.js`, `data/early-calendar-research.js`, the monthly datebooks, `FULL_GAME_RESEARCH_DATABASE.md` and the Social Link sections of `SOURCES.md`.

**Remaining gap:** a source-complete rank/branch matrix with answer coverage, point basis, stat and story gates, next-rank requirements, route/platform scope and date-specific candidate evidence. Do not fill gaps by copying another Persona game's answers or treating selected-route candidate lists as exhaustive.

## 2. Persona database acceptance

- The authoritative target remains **226 individual forms**: 205 standalone Golden Personas plus 21 party evolution forms.
- Profile-level records exist for **226/226**, while full acceptance remains **0/226**. This is an evidence-acceptance gap, not a missing roster.
- The final shared-gap audit and final individual-profile acceptance pass are already complete in `PERSONA_DATABASE_RESEARCH.md` sections 79–80. Do not repeat profile extraction, the 8,178 normal-fusion pair generation, the category-screen audit or broad source searches.
- Shared blockers already dispositioned: no complete P4G individual-skill inheritance exception list; the Golden Ailment inheritance row is absent; category compatibility is not proof that a named skill transfers; exact higher-level Persona encounter/Shuffle Time floors, rates and guaranteed acquisition conditions are incomplete; skill-card donor/price data is not a complete first-acquisition audit; no direct North American Switch capture; and party `statsm` remains uninterpreted.
- Preserve named profile exceptions and source conflicts in section 80, including Kamui Ice null versus drain, the 21 affinity-disagreement profiles, skill-effect disagreements, acquisition-route disagreements, and White Rider/Belial/Hachiman formula counts. Page omissions remain omissions, not negative evidence.

**Remaining gap:** only named-claim follow-up if a registered source becomes newly accessible, a concrete contradiction is found in already-held evidence, or reproducible North American Switch evidence is supplied/authorized. No new broad Persona research pass is justified.

## 3. Permanent missables, last-safe dates and quest dependencies

- The 69-quest audit is complete as a source review; 43 supplemental `questPracticalGuidance` entries do not imply the other 26 core quest records are empty. Reuse `QUEST_RESEARCH_AUDIT.md`, `ITEM_ACQUISITION_RESEARCH_AUDIT.md` and `data/daily-life.js`.
- The Q47/Q51 dependency is a high-impact practical warning: finish Q47's Power Rock collection, Daidara purchase and hand-in before accepting Q51, because the registered RPG Site source reports that Q51 acceptance blocks the Q47 drop. Keep this as a guide-reported dependency, not a Switch capture.
- Preserve the documented twin chain and conservative November 16 target only for Q30, Q35, Q36, Q43 and Q52; do not transfer that target to Q53. Keep acceptance date, last date to accept, conservative completion target and confirmed hard expiry as different concepts.
- Other named quest uncertainties remain source-scoped, including Q21/Q22 feeding counts/reward, Q33/Q34 floor and quantity claims, Q35 reward/deadline, Q41 reward, Q44–47 floors/date/reward, Q51 floor, Q52 prerequisite/date, Q55 prerequisite, Q57 reward label, Q60 fishing conditions, Q67 intermediate exchange versus final reward, and Q68/Q69 date/answer wording.
- The broad missable sweep is not proven exhaustive. Known deadline and one-time reward records are useful but do not prove every missable, dependency, last-safe date or save-dependent route has been found. Empty deadline fields are not “no deadline” findings.

**Remaining gap:** a cross-domain, evidence-backed dependency/last-safe-date review for permanent rewards, time-limited books, quest chains, rescue/route conditions and other one-time actions. Reuse the named existing quest and datebook findings; do not restart month classifications or repeat the quest audit.

## 4. Practical logistics: jobs, shops, exchanges and TV Shopping

- Existing foundations include embedded book/job/item structures, monthly/datebook logistics, Tanaka offer notes, Shiroku Store/Pub stock references, Croco Fur notes and the re-opened Daidara equipment/material/price table.
- `ITEM_ACQUISITION_RESEARCH_AUDIT.md` already records 69 quest records, 43 supplemental practical guidance entries, the absence of a complete connected item/equipment catalogue, and the need to reconcile existing embedded owners before normalizing anything. Do not create a duplicate catalogue.
- Shiroku Pub's 34 exchange outputs and Daidara material-sale thresholds are useful evidence, but they do not equal a complete dated, player-actionable stock history. Preserve the distinction between an item being listed, stock date, access to the shop, required input ownership, performing the exchange and receiving the output.
- Tanaka offers are itemized for selected dates and item routes, not a complete first-acquisition or all-date stock ledger. A TV Shopping broadcast date, a bundle offer, a quest acceptance date and an item already owned are different facts.
- Six job definitions and selected route examples exist, but complete unlock/access requirements, stat gates, weekday/weather schedules, job acceptance and completed shift state are not uniformly connected. Treat dated job entries as conditional candidates; never infer that a job was accepted or a shift completed.
- The registered sources include platform-labelled XBSX/Vita material and platform-unspecified Golden references. None should be represented as direct North American Switch capture.

**Remaining gap:** reconcile the existing job/shop/TV/exchange facts into a connected evidence map (access → date/stock → price/input → action → output/reward), retaining source/platform and repeatability uncertainty. First audit the embedded canonical owners; do not migrate or normalize data in this research-only pass.

## 5. Marie and spoiler-conscious story choices

- Existing Marie records distinguish the first Velvet Room entry poem trigger from outdoor Aeon availability. The poem is not a universal fixed-date event; the first-entry stage and route-dependent dates must remain separate.
- The December references support a general availability window and Rank 10 before the December dungeon clear, but do not settle one universal final usable slot. Preserve December 22 as a conservative Christmas-event preservation target, the December 23 route/transition disagreement and Marie checkpoint, and December 24 as the separate absolute dungeon deadline.
- The Marie trigger-stage/recoverability model is still incomplete: first entry, poem, outdoor appearance, Aeon rank progression, clear-state dependency and last-safe opportunity must not be collapsed into one availability flag. Optional meetings and invitations remain metadata-only.
- Story-choice coverage is not complete. School/exam answers and selected Social Link answer rows are not a substitute for a complete source-supported inventory of consequential story prompts, options and practical effects. Do not put plot summaries, scene outcomes or future revelations into progress summaries. Preserve the seven-day spoiler boundary and only add choice detail when the exact evidence and display policy support it.

**Remaining gap:** targeted, spoiler-safe trigger and recoverability evidence for Marie plus a source-complete index of consequential choice prompts/options/effects. No plot walkthrough expansion is authorized by this audit.

## 6. Encounter preparation connected to feasible acquisition

- Existing enemy weakness/mechanics, Persona profiles, skill definitions, fusion references, equipment/material records and quest-item routes provide useful pieces.
- The missing player-facing connection is a complete evidence-backed preparation chain for mandatory encounters: encounter requirement → documented enemy mechanics → useful Persona/skill options → protagonist-level and fusion constraints → feasible acquisition/fusion/card/equipment/item route before the encounter.
- A weakness match or a Persona listed in a dungeon pool is not proof that the player can obtain it at the required time, on the relevant route or at a guaranteed floor. Preserve encounter-confirmation and spoiler safeguards.

**Remaining gap:** join the existing combat, Persona, fusion, item and equipment evidence only where the route and timing are supported. Do not invent “best build” recommendations or claim guaranteed acquisition.

## Disposition and next work

1. **Do not restart completed work:** December and other closed months remain closed; the 69-quest review and final 226-Persona shared/individual audits remain complete at their documented scope.
2. **Do not broaden the source pool:** use only references already registered in `SOURCES.md`; no new source discovery.
3. **Research-first boundary remains:** this audit changes documentation only. It does not alter canonical gameplay data, formal classifications, central aggregates, application code, UI, tests, save structures or deployment.
4. **Best next research action:** create a bounded evidence map for permanent missables and practical logistics, while only reopening named Social Link/Marie/story/encounter claims where existing registered evidence is specific enough to resolve a concrete gap. Persona research waits for a qualifying evidence change.

## New user-authorized practical research task — item acquisition

A separate item/equipment acquisition audit is now active by explicit user direction. It does not reopen December or any closed month. The initial repository inventory is documented in [ITEM_ACQUISITION_RESEARCH_AUDIT.md](ITEM_ACQUISITION_RESEARCH_AUDIT.md): 69 quest records and 43 supplemental guidance entries already exist, but item and equipment facts remain distributed across quest text, enemy references, shop notes and the application. There is no complete connected item/equipment catalogue. The next task is a quest-item dependency crosswalk using existing evidence, followed by a targeted review of registered shop/equipment sources. This is research/documentation only; no canonical data, application/UI, tests or save structures are authorized.

# Practical Guide Research Readiness Audit — 2026-12-05

## Plain-English status

Inaba Log has completed its current December research closure and the broad 69-quest review, but neither should be described as independently verified on North American Nintendo Switch. The remaining work is now specific and documented rather than an unbounded search.

The active tracked research workstream is the 226-form Persona database. Its profile records exist, but none currently meets the project's full acceptance standard. Quest evidence is reconciled across the approved source pool, but named source conflicts remain. December is closed with limitations; this audit does not reopen its formal closure.

This is a documentation/research audit only. It does not change canonical gameplay data, date/category classifications, coverage aggregates, application code, UI, tests, save structures, PRs, merges or deployments.

## Verified repository checkpoint

- Repository: https://github.com/smudge3000/p0gger0n1
- Branch: `research/full-game-database-foundation`
- Audited HEAD: `d5bed701c43631418bbc13ab6a38fc7a2089f04a`
- Matching automatic Actions run: [#2564](https://github.com/smudge3000/p0gger0n1/actions/runs/47536688910), run ID `47536688910`
- Run result: failed in the `Run smoke tests` step. This research pass did not rerun or repair it. The existing protected documentation-contract assertion must not be edited merely to turn the run green.
- No PR #87 changes, merge or deployment were made.

## December 2011 — closed with documented limitations

The December 4 closure remains authoritative:

- 351/351 applicable date/category rows classified; zero `not_researched`.
- 52 fixed calendar skips remain separately not applicable.
- December classifications: 27 indexed/unverified, 218 source-scoped verified-no-entry, 58 conditional, 1 source conflict, 2 save-dependent and 45 source-cross-checked.
- Central coverage: 3,978 entries across 306 reachable dates. The closure record reports 471 not researched, 825 indexed/unverified, 1,840 source-scoped verified-no-entry, 350 conditional, 89 source conflicts, 20 save-dependent and 383 source-cross-checked.

The separate player-facing content-readiness gate passed **with documented limitations**. This is not proof that every game fact was independently verified on Switch.

### Practical limitations still recorded

1. Exhaustive date-specific NPC and activity rosters are not established for every date and time slot.
2. A complete story-choice walkthrough is not established. Do not fill this gap with plot detail or violate the first-playthrough spoiler boundary.
3. Date-specific ordinary shop inventory snapshots are incomplete. Source-scoped absence from Tanaka/book indices does not establish that ordinary shops are closed or empty.
4. Claim-level comparison against the accepted IGN day pages remains blocked where the exact pages are inaccessible. An access failure is not evidence of source silence.
5. Date-specific Social Link candidate lists remain route/source-specific rather than exhaustive. The Neoseeker December 8–22 lists are indexed-only; the December 17 night list is partly corroborated and December 21 night matches the registered calendar, but neither proves an exhaustive roster.
6. The Neoseeker Q56 December 8 and Q60–64 December 12 mentions conflict with directly inspected guides that place those requests in November/January. Keep them as source-specific outliers, not first-availability corrections.
7. The December 22 recommended clear target, December 23/24 transition disagreement, December 24 absolute deadline, Marie-before-clear condition and Pub Dishwasher stat-gate disagreement must remain distinct and caveated.
8. The December quest-lifecycle limitation has been narrowed by the subsequent 69-quest research and practical-guidance work, but unresolved quest claims and incomplete direct-platform evidence remain. See the quest section below.

**Disposition:** December stays closed with its documented limitations. This audit does not change the formal classifications, central aggregates or closure result. The next stage for December is not another blanket month audit; it is only a claim-specific evidence follow-up if an already-approved source becomes newly accessible or reproducible Switch evidence is supplied.

## Quest reference — 69 IDs reviewed, evidence not universally settled

The repository contains all 69 core quest records. The quest audit reviewed all 69 against the approved English-language references and records the claim-level disagreements.

The current `questPracticalGuidance` object contains supplemental guidance for 43 quests. The 26 without a separate supplemental object are:

`1, 3–6, 16–20, 23–24, 26–31, 36, 38–39, 42–43, 48–50`.

**Important interpretation:** these 26 are not automatically missing from the Quest Journal. Their core records already contain the date, giver, objective, reward and prerequisite fields where applicable; many objectives themselves specify the requested item, enemy, dungeon/floor, answer or trade route. The full RPG Site quest guide, already registered in `SOURCES.md`, was directly rechecked for this sufficiency review. Its practical entries support the basic routes for these baseline-only records, including the quiz answers, TV-world table location, early enemy drops, Peach Seed chest source, Okina tissue-distribution requirement, cat location, twin hand-offs, gardening route, item exchanges and later dungeon drops.

A separate supplement is therefore not required merely to make the count 69/69. The remaining concern is **claim quality and source disagreement**, not the existence of 26 empty quest records.

### Targeted practical caveats to preserve

- Q31's main objective contains the multi-step weapon/trade/costume hand-in route. The source notes also preserve the additional Iai Katana unlock-material route and the disputed Cleaning Uniform availability/job gate; do not flatten these into a guaranteed single purchase route.
- Q39's exact drop-floor description differs between the core record and the RPG Site guide; keep the floor claim source-scoped.
- For other drop quests, retain the source-specific floor bands already listed in `QUEST_RESEARCH_AUDIT.md`; do not turn overlapping bands into a fabricated exact floor.
- Q47 must be completed and handed in before accepting Q51, because the reported Power Castle drops cannot be farmed simultaneously.
- Keep requested items, intermediate exchange items and final rewards separate.
- Keep acceptance windows, recommended completion targets and confirmed hard deadlines separate.

### Remaining quest evidence gaps

The quest audit's named reward, prerequisite, date, quantity, answer-wording and floor conflicts remain open where the existing evidence does not settle them. The most material examples are Q21/Q22, Q33/Q34/Q35, Q41, Q44–47, Q51–52, Q55–60 and Q68–69. The detailed competing claims and source provenance remain in `QUEST_RESEARCH_AUDIT.md` and `SOURCES.md`.

**Disposition:** all 69 IDs have been reviewed and the practical baseline is present. The quest research is evidence-reconciled for the current source pass, not fully accepted or directly Switch-verified. Do not mark every disputed field verified simply because a working value is shown.

## Persona database — active incomplete research workstream

- Scope: 205 standalone Golden records plus 21 party evolution forms = 226 individual forms.
- Profile-level research records: 226/226.
- Full acceptance: 0/226.
- This is not a missing-roster problem. The profile records exist; required evidence and conflicts remain.

Shared blockers include:
- No complete P4G individual-skill inheritance exception list; the available matrix is category-level, and its Ailment row is absent.
- Exact encounter floors, Shuffle Time floors, rates and guaranteed acquisition conditions remain incomplete for dungeon-listed profiles.
- Skill Card donor/price data is not a complete first-acquisition audit.
- No direct North American Switch capture has been established.
- Party `statsm` has no supported decoder in the pinned importer/model.
- Kamui's Ice null-versus-drain claim remains disputed.
- Named profile-level affinity, skill-effect, acquisition and fusion-count disagreements remain recorded in section 80 of `PERSONA_DATABASE_RESEARCH.md`.

The final shared-gap audit and final individual-profile acceptance pass are complete. Do not repeat them, regenerate the 8,178 completed normal-fusion pairs, or search broadly. The next Persona action is only a named-claim follow-up if an already-approved source becomes newly accessible, a concrete discrepancy is identified, or direct reproducible Switch evidence is supplied/authorized.

## Monthly and other workstreams

- April and May: deferred by the user; do not reopen.
- June and July: closed.
- August: closed with readiness pass.
- September: closed with readiness pass.
- October: closed with readiness pass.
- November: closed.
- December: closed with documented limitations as above.
- No other separate open month is identified by the current governing roadmap.
- Books, fishing, jobs, shops, items and other practical domains are represented in the existing monthly/datebook and quest records where supported. This audit does not claim every item or inventory field is independently verified or that a separate unfinished workstream exists without a corresponding current roadmap/ledger entry.

## Research-phase boundaries and next action

Continue to distinguish research completeness from presentation work. Do not begin a broad UI, responsive, accessibility or visual QA campaign. Do not change canonical data, formal classifications, aggregates, application code, UI, tests or save structures during the research-only phase. Documentation-only updates are permitted when they preserve a material status change. Do not discover new sources under the current user instruction; reuse only the approved sources already registered in `SOURCES.md`.

**What is actionable now:** preserve the exact unresolved claims and wait for a qualifying evidence change. The current approved-source reviews have already been exhausted for the named Persona and quest conflicts, and the December closure records the remaining evidence limitations. Without new access to an approved source or direct reproducible North American Switch evidence, further searching the same pages would repeat completed work rather than close a real gap.

The separate player-informed UI/content phase can happen later, when the user explicitly authorizes it. Manual browser/device/accessibility QA remains a separate later follow-up, not the next research task.


## Permanent missables and practical logistics evidence map — 2026-12-06

This is a connected evidence/status map over existing owners, not a new catalogue or a claim of exhaustive discovery. It separates what can already guide a player from what remains source-limited or structurally disconnected.

### Cross-domain map

| Domain / owner | Sufficiently documented for current use | Partial or unresolved | Practical interpretation |
|---|---|---|---|
| Permanent rewards and one-time opportunities — datebooks, `data/daily-life.js`, monthly research owners, quest audit | Datebook records already carry selected `missables`, books, dated shop stock, job-shift candidates and other date-specific reminders. Core quest records retain prerequisites, item routes, deadlines where sourced and practical notes. The known Q47/Q51 state-dependent drop lock and the conservative November 16 twin-chain target are explicitly recorded. | There is no demonstrated exhaustive cross-domain register of every permanent reward, one-time opportunity, last-safe date or save-dependent route. Blank deadline fields and absent datebook entries are not negative evidence. Distinguish accept-by, last-safe completion target, hard expiry, event trigger and reward acquisition. | Treat existing reminders as actionable evidence with their stated confidence; do not label the missable sweep complete. A conservative target is a planning safeguard, not a confirmed universal expiry. |
| Jobs — embedded six-job table in `index.html`, datebooks and job-shift notes | Six job types are represented: Envelope, Translation, Origami, Daycare, Hospital and Tutor. The player-facing table records home/work location, selected weekday/night schedule, stat gates and benefits; the Daily Life stat panel exposes selected job gates. Datebooks separately carry candidate shifts. | The compact table is not a full lifecycle audit. Unlock/acceptance steps, every schedule exception, weather restrictions, exact first/last availability and source/platform scope are not uniformly reconciled across all six jobs. Candidate shift ≠ job accepted or shift completed. | Use listed weekday/stat information as a practical index, not proof a shift is available today. Confirm the board, weather and in-game requirements; preserve manual acceptance/completion state. |
| Ordinary shops — `ITEM_ACQUISITION_RESEARCH_AUDIT.md`, datebook `shopStock`, registered shop notes | Selected dated stock/price notes exist for Yomenaido, Shiroku Store, Croco Fur, Souzai Daigaku and Daidara. The registered Daidara source now supplies an equipment/material/price table, and quest-linked material-sale unlock chains have been crosswalked. | No complete reconciled, date-by-date stock/price/access history across ordinary shops. Shop item listing, date stock, shop access, price, purchase action and ownership are distinct. Croco Fur has platform/source conflicts; dialogue mention alone does not prove stock. | A listed item is not a guarantee it is currently purchasable. Verify stock and price in-game; do not infer a closed/empty shop from an omitted datebook row. |
| Shiroku Store / Pub — registered Shiroku shop notes and item audit | The registered Pub page lists 34 exchange outputs with inputs and dated stock markers; selected early exchanges and the Q67 Guardian → Mondo Stone → Animal Paw chain are documented. A six-exchange April 18 audit exists. | Full access chronology, every exchange's input quantity/stock window, price and repeatability are not uniformly settled. Keep April 19 bug-trade evidence separate from April 20 jewel-exchange evidence. Q60 and Q67 both use a Samegawa Guardian for different actions; consumption/reuse and required total remain unresolved. | Reuse the existing 34-row source transcription and Q67 dependency. Do not create a second exchange catalogue or assume one fish can satisfy both Q60 and Q67. |
| Tanaka's Amazing Commodities — datebook offer notes and registered broadcast references | Selected broadcast dates and itemized offers/routes are recorded in existing datebook and acquisition notes. | Not a complete all-date broadcast, bundle, price and first-acquisition ledger. Broadcast date, bundle contents, item availability elsewhere, quest acceptance date and player ownership are different facts. Omitted broadcasts/offers are not evidence of no offer. | Treat each recorded offer as date-specific evidence only. A complete first-acquisition route requires comparing TV offer, ordinary shops, exchanges, drops, fishing/gardening and quest rewards without assuming duplicate sources are interchangeable. |
| Quest dependencies — `data/daily-life.js`, `QUEST_RESEARCH_AUDIT.md`, `ITEM_ACQUISITION_RESEARCH_AUDIT.md` | All 69 core quest records and the completed source review are reused; 43 supplemental practical guidance entries exist. Key multi-step chains distinguish acquisition, material sale, equipment unlock/purchase, exchange, hand-in and reward. Q47 must be finished and handed in before Q51 acceptance on the RPG Site-reported drop lock. Q24 precedes Q51; Q32 precedes Q38; Q54 precedes Q61; Q66 precedes Q67. | Named conflicts remain for quantities, floors, dates, prerequisites and rewards. Q60/Q67 fish consumption/reuse is unknown; Q64 supplement conflates answer/reward; Q67 core reward field mixes exchange output and final reward. Do not repeat the 69-quest audit. | Keep dependency order and item roles explicit. Preserve source-scoped conflicts; do not turn a working route into a guaranteed drop, exact floor or Switch-confirmed mechanic. |

### Connected chains worth retaining as practical examples

- **Q47 → Q51:** eight Power Rocks are sold to Daidara to unlock Invincible Mini, which is purchased and shown to the giver. The RPG Site source reports Q51 acceptance blocks the Power Rock drops until Q51 is handed in. Finish Q47's collection, purchase and hand-in before accepting Q51. This is guide-reported, not direct Switch capture.
- **Q31 / Q34 / Q47 / Q66 equipment unlocks:** materials are sold to Daidara to unlock stock; equipment is then purchased and may be exchanged with the Practice Building apprentice before quest hand-in. Do not count sale materials as requested hand-in items or as owned equipment.
- **Q60 / Q67 Guardian:** Q60 presents a Guardian to Daidara; Q67 trades a Guardian to the Lady in White for Mondo Stone, then exchanges Mondo Stone plus eight Magatsu Xandrite at Shiroku Pub for Animal Paw. Whether the fish is consumed/reusable and how many are required is unresolved.
- **Q54 → Q61:** Steak Skewer purchases and separate dog visits precede the five-distinct-fish/five-day cat sequence. Preserve the day/visit wording conflict and the source-specific Understanding gate.
- **Q32 → Q38:** Inaba Trout quest completion precedes the corn route; Barrier Corn Seedling is a purchased input and Tetracorn/Makaracorn are separate garden outputs. Seed count/yield and guide-reported growth timing are not Switch-confirmed.

### Evidence disposition and next bounded action

1. **Ready to reuse:** existing quest dependency crosswalk, Daidara material-sale table, Shiroku Pub 34-output transcription, selected shop/datebook stock entries, six-job summary, selected Tanaka offer records and datebook missable fields.
2. **Research gaps:** exhaustive permanent-reward/one-time-opportunity sweep; job unlock/schedule/weather reconciliation; dated ordinary-shop stock and access; full Shiroku access/repeatability/quantity reconciliation; Tanaka all-date and first-acquisition coverage; unresolved Guardian reuse and named quest conflicts.
3. **Integration gaps:** facts exist across prose, datebooks, quest records and shop tables without one consistent relationship from access → date/stock → input/price → action → output → quest/reward. Do not normalize or migrate during this pass.
4. **Do not repeat:** the 69-quest review, final 226-Persona acceptance audits or closed monthly classifications. No new sources are authorized; use only `SOURCES.md` entries and preserve their platform/build labels.
5. **Next evidence pass:** prioritize a permanent-reward/one-time-opportunity index against existing datebook and quest owners, then fill only named job/shop/Tanaka/Guardian gaps where registered sources contain specific evidence. Do not claim exhaustive coverage if the source set cannot establish it.

No canonical gameplay data, classifications, aggregates, app code, UI, tests, save structures, PRs, merge or deployment changed in this documentation-only pass.


## Focused follow-up: Sayoko answers and one-time opportunity readiness — 2026-12-06

### Sayoko (Devil) Social Link answer coverage

- The current data/social-progression.js has no Sayoko character record. The existing mixed-record count is not a complete rank-answer denominator, and the absence of Sayoko rows must be treated as **unknown / missing structured coverage**, not as evidence that her responses have no preferred answers.
- The registered sources already distinguish her Hospital Janitor unlock from link activation. Neoseeker's dedicated Sayoko page says the link starts on the first job day; Steam's P4G Social Links guide and Zoel's Vita-labelled walkthrough say to work the Hospital Janitor job twice. Preserve this conflict. Do not collapse job posting, application/acceptance, each shift, and Devil link activation.
- The next answer-research task should extract every rank's selectable prompts and choices, source-stated preferred response and CP values, and any route/scene context from the already registered Sayoko/Devil Social Link references. Keep selectable-answer CP separate from automatic scene CP, side-link CP, matching-Arcana bonus, next-rank requirement and actual rank-up.
- Preserve each source's platform/build label. Zoel is explicitly Vita-labelled; Steam hosting does not establish a specific capture platform; Neoseeker's platform/build is unspecified. No direct North American Switch claim without reproducible evidence.
- Until that extraction and cross-check is complete, expose no guessed best-answer values. Mark unrepresented ranks unknown.

### Permanent reward / one-time opportunity evidence

The bounded register is in ITEM_ACQUISITION_RESEARCH_AUDIT.md, section 18. It currently supports the Q47-before-Q51 item lock and the conservative Nov 16 twin-chain target, preserves the December Marie planning/route distinctions, and identifies the remaining datebook/book-opportunity reconciliation as incomplete. It is not an exhaustive missables list.

### Highest-value next improvements

1. Add a source-complete Sayoko answer set before expanding other partial Social Link answer records; this is directly useful during play and has a clear missing structured owner.
2. Build a datebook-to-existing-owner reconciliation for book triggers, one-time rewards and deadline reminders, without creating a second missables catalogue.
3. Connect each critical quest dependency to a player-facing last-safe action only when the source supports it; keep conservative targets visually distinct from hard deadlines.
4. Continue the narrow job, ordinary-shop, Shiroku and Tanaka evidence gaps recorded in section 18.
5. Later, connect encounter preparation to feasible Persona/skill/item acquisition routes; do not recommend a Persona solely because its affinity matches an enemy weakness.

No gameplay data, classifications, aggregates, app/UI, tests or save structures changed.


## Sayoko (Devil) preferred-answer evidence — registered-source extraction — 2026-12-06

A direct read of the already-registered Steam Community guide, “Persona 4 Golden Social Links” (English; posted June 13, 2020, updated June 27, 2020; platform/build not established by the page), provides this rank-by-rank answer summary:

| Transition | Guide-listed preferred response(s) | Conditions / evidence note |
|---|---|---|
| Rank 1→2 | “What do you mean?” | One listed answer |
| Rank 2→3 | “For the money”; “I do”; “Stop it!” | Three listed prompts/responses |
| Rank 3→4 | “...Okay” | One listed answer |
| Rank 4→5 | “It's like a soap opera”; “Comfort her” | “Comfort her” is gated by Understanding 5; otherwise the guide says “Cheer her up” |
| Rank 5→6 | Choices don't matter | Guide explicitly says so |
| Rank 6→7 | “Hang in there” | One listed answer |
| Rank 7→8 | Choices don't matter | Guide explicitly says so |
| Rank 8→9 | Choices don't matter | Guide explicitly says so |
| Rank 9→10 | Choices don't matter | Guide explicitly says so |

**Limitations:** this guide supplies answer wording, not numerical CP values or a per-prompt point table. Do not assign CP values, infer unlisted secondary answers, or treat “choices don't matter” as a measured zero-point result. The structured owner data/social-progression.js still has no Sayoko record; this extraction is research evidence only, not a canonical data change. Cross-checking against the already-registered Neoseeker Sayoko page and Zoel Vita walkthrough remains limited by access/platform differences. The separate first- versus second-Hospital-Janitor-shift activation disagreement remains unresolved.

The preferred responses above are source-supported and useful for player reference, but do not claim multi-source consensus or direct North American Switch verification.



## Registered-source cross-check: Sayoko and permanent-opportunity evidence — 2026-12-06

- **Sayoko answers:** the registered Steam Community Persona 4 Golden Social Links guide was re-opened and the extracted rank responses remain supported by that page. The page has no numerical CP values. At Rank 4→5, Comfort her requires Understanding 5; otherwise the page directs Cheer her up. Choices don't matter is the guide's wording for selected transitions, not a measured zero-CP result. English source; Steam page posted June 13, 2020 / updated June 27, 2020; platform/build unspecified.
- **Cross-check limit:** registered Neoseeker Sayoko page and Zoel Vita walkthrough were retried but inaccessible through the available page reader. Preserve the existing Neoseeker indexed first-shift statement against Steam/Zoel's two-shift statement. Zoel is Vita-labelled; no direct North American Switch claim.
- **Golden books:** the registered Central Shopping District / Yomenaido page states Golden books remain on sale after later additions. Its dated book rows are stock-addition dates, not expiry deadlines. Do not apply the original Persona 4 replacement-stock rule to Golden. Q18's May 23 book exchange is an availability start and quest reward, not evidence of a book deadline.
- **Shop and exchange notes:** Shiroku Store's registered page gives a 20% bad-weather discount (including snow in Golden) and dated stock additions. Shiroku Pub's 34-output table has both dated and unknown (?) availability rows. Akihiko's five-Genji-Beetle repeat reward documents renewable Ryugu Stone acquisition, but does not establish unlimited repeatability of every equipment exchange.
- **Tanaka:** the registered Golden table presents two selectable bundles per listed offer and says only one set can be ordered per offer. Preserve the August 21 / Monday August 22 TV exception. Listed offer dates are not a complete no-offer calendar or proof of first acquisition/ownership.
- The datebook missables/books/one-time-trigger reconciliation remains **incomplete**. No comprehensive or exhaustive permanent-opportunity claim is authorized by this evidence.


## 2026-12-06 monthly datebook owner reconciliation

The explicit datebook opportunity rows have now been traced to their existing owners in `index.html`, the monthly calendar files, `data/daily-life.js`, the quest audit and the item-acquisition audit. The detailed row-by-row disposition is in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 21. This is not a new catalogue.

### Practical outcomes

- Keep the 32-book acquisition owner separate from datebook reminders. Quest books remain with Q18/Q20/Q34/Q40/Q45; event books remain with their Strength/sports/festival invitation routes; dated Yomenaido additions are stock starts, not expiry dates. Golden books remain on sale after later additions in the registered Golden-specific reference.
- Treat May 29 Witch Detective, July 17 Poly-land, August 10 O-Cha Way and August 21 Divine Way as conditional event rewards with their invitation/club/relationship gates. Do not treat an invitation trigger and its follow-up reward as two independent activities.
- Preserve the May 30 expired-milk window conflict (Vita Activities: May 30 only; Megami Tensei Wiki: May 30–June 1) and the May 29 Witch Detective Kanji-rescue disagreement.
- Keep rescue deadlines separate from quest cutoffs. Q5 remains a disputed acceptance/completion lifecycle claim. Nov 16 is a conservative completion target for Q30/Q35/Q36/Q43/Q52, not a proven hard expiry; do not transfer it to Q53.
- Keep Dec 22 conservative route planning, Dec 23 invitation/destination conflict and Dec 24 absolute rescue deadline as three separate facts. Jan 2 Margaret prompt and Feb 13 one-day route window remain conditional progression/event owners.
- Selected Tanaka offers and Shiroku Pub outputs are not evidence of complete broadcast/stock coverage or universal repeatability. A dated offer is not proof of first acquisition or player ownership.
- Q60 and Q67 Guardian actions remain separate item dependencies. Consumption/reuse and total required catches are unresolved.
- Sayoko's answer wording is extracted from one readable registered guide only. The activation shift conflict and cross-source answer corroboration remain unresolved.

### Remaining evidence limits

No new source discovery was performed. The pass does not resolve the inaccessible Neoseeker/Zoel Sayoko pages, full job/weather/access lifecycle, complete ordinary-shop stock chronology, every Shiroku exchange's repeatability, Tanaka's complete first-acquisition routes, or Guardian reuse. Platform labels and source access status remain attached to each claim. Direct North American Switch evidence is still absent.

No canonical gameplay data, formal classifications, central aggregates, app/UI, tests or save structures changed. The permanent-opportunity sweep remains evidence-bounded rather than exhaustive.


### Book and trigger enumeration boundary

The existing central `books` owner contains 32 records. Their date/owner crosswalk is in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 21. It distinguishes Yomenaido stock from Q18/Q20/Q34/Q40/Q45 quest rewards, conditional invitation rewards (Witch Detective, Poly-land, O-Cha Way and Divine Way), and The Ramen Way's eight-Aiya-visit unlock. The 32 rows are not 32 missables. Golden bookstore additions remain cumulative; stock dates are not expiry dates.

The existing trigger rows are also reconciled by date: May 28→29; June 11→12 and June 17; July 15→17; August 3/5/8/21/23/26/28; October 2/15→16/23; November 22→23; December 23; January 1; and the February 13/14 Valentine's date disagreement. Keep trigger, acceptance, follow-up event and reward separate. These entries are conditional metadata, not guaranteed appearances or extra free-time slots.


## 2026-12-06 targeted registered-source evidence update

This update reuses only sources already registered in SOURCES.md and supplements the existing owners; it does not repeat the datebook reconciliation or the 32-book crosswalk.

- **Sayoko answer evidence:** the Steam Community Social Links guide provides preferred wording and the Understanding Rank 5 conditional answer but no CP values. Its current page now carries a removal notice, although its guide body remains readable in the page capture. The XBSX-labelled TenSquare3 rank-up guide adds partial CP values for selected Devil-link answers, including “For the money” (10 CP), “I do” (5 CP), and the Understanding Rank 5 “Comfort her” choice (15 CP; “Cheer her up” 5 CP). Several rank sections are omitted/blank, so this is partial corroboration rather than a complete second answer matrix. Neoseeker and Zoel remain inaccessible for direct cross-checking.
- **Activation remains unresolved:** Neoseeker's indexed excerpt says first shift; Steam and Zoel's Vita guide say two shifts; TenSquare3's XBSX guide says three separate work occasions. Preserve all three claims. Job application, acceptance, shift completion and link activation remain separate.
- **Job lifecycle:** RPG Site directly states bulletin-board application, May 25 Hospital Janitor opening, Diligence Rank 3, Wednesday–Friday night shifts and bus access. Daycare's Monday/Friday/Saturday shifts are rain-restricted. The Hospital Janitor job's rainy-day availability is not resolved by the job guide; a rainy-day Social Link restriction must not be promoted into a job restriction. The XBSX Devil weekly schedule also differs from Steam's; treat those as post-activation Social Link schedules, not job shifts.
- **Ordinary shops:** the registered Croco Fur page adds a specific outfit stock list and access gates: Cleaning Uniform after starting the Hospital Janitor job; Ceremonial Kimono and Detective Costume after maxing the relevant Social Links. Shiroku, Souzai Daigaku, vending machines, Aiya and Daidara retain their previously documented shop-specific stock/access rules. This improves the partial baseline but does not create a complete date-aware inventory or opening-hours matrix.
- **Shiroku Pub:** Akihiko's one-insect-per-day progression and renewable one-Ryugu-Stone-per-five-Genji-Beetles route are confirmed by the registered page. The 34 equipment exchanges still have no source-backed per-exchange repeatability/quantity rules.
- **Tanaka:** Inaba Trout and Ryugu Stone have documented non-Tanaka routes (fishing and Akihiko respectively), so those offers are not exclusive acquisition evidence. No exhaustive alternative-route comparison exists for all offer items; first-acquisition exclusivity remains unknown item by item.
- **Q60/Q67:** Q60 requires the Guardian fish for Daidara's weapon reward; Q67 uses one Guardian in a night Shrine exchange for Mondo Stone, then Mondo Stone plus eight Magatsu Xandrite at the Pub for Animal Paw. No registered source says whether Q60 consumes or returns the fish. Same-catch reuse and total required catches remain unknown.

**Readiness effect:** these findings improve source-specific guidance but do not close the six requested evidence gaps. No direct North American Switch evidence was established; platform labels and guide-family lineage remain attached. No canonical gameplay data, classifications, aggregates, app/UI, tests or save structures changed.
