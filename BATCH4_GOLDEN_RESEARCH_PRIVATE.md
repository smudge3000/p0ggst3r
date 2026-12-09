# Inaba Log RC4 Batch 4 — Golden-specific research reconciliation (PRIVATE)

Date: 2026-12-09. **HOLD — not approved for public upload or merge.** Batch 3 is the immediate parent; the original owner-supplied main ZIP remains the comparison baseline, not verified remote HEAD. No personal save, remote repo, or live site accessed. This is a targeted research/correction pass, not an exhaustive guide or a direct Nintendo Switch playtest. All older research remains historical evidence; where this memo differs, the revised active records take precedence subject to their caveats.

## 1. Healing item version conflict (six records corrected)

| Item | Prior working effect | Revised Golden working effect | Target |
|---|---:|---:|---|
| Medicine | 50 HP | 100 HP | One ally |
| Ointment | 100 HP | 200 HP | One ally |
| Antibiotic Gel | 200 HP | 400 HP | One ally |
| Value Medicine | 50 HP | 100 HP | Party |
| Medical Kit | 100 HP | 200 HP | Party |
| Macca Leaf | 200 HP | 400 HP | Party |

Evidence, accessed 2026-12-09:
- https://persona.mtwildwood.net/p4g/items/ — Golden-specific item catalogue supports all six revised values. https://persona.mtwildwood.net/p4g/items/antibiotic-gel/ also lists its multilingual identity and the August 13 availability. Platform/build provenance is not established here.
- https://megatenwiki.com/wiki/Items_in_Persona_4_Golden and https://megatenwiki.com/wiki/Items_in_Persona_4 — explicitly separate Golden and original values, and support the version distinction. Community wiki, not direct Switch evidence; these lists may share upstream data with other sources.
- https://megamitensei.fandom.com/wiki/Shiroku_Store — explicit side-by-side original/Golden shop values agree. https://www.hxchector.com/persona-4-golden-walkthrough/items/ supports Golden effects but has some price inconsistencies; do not use it to change prices.
- Contrary evidence: https://megamitensei.fandom.com/wiki/List_of_Persona_4_Golden_Items and https://origin.ludo.guide/guide/persona-4-golden/items-equipment/item-management include original-like values even under Golden headings (e.g. Antibiotic Gel, Value Medicine and Medical Kit). Related lists are not independent confirmations. The version-separated and Golden-specific item evidence is stronger, but no claim of actual NA Switch verification.
- Integration: six `rcData.cons` effects updated in `index.html`; each displays a Golden-reference/confirm-in-game caveat. Prices, unlock dates, item identities, routes (except clarified Q21 name), other stats and counts are unchanged. Do not globally double healing effects; review each item separately. Any historical source or earlier audit listing the older values is preserved as evidence, not the current working effect.

## 2. Quest-specific review (contains quest IDs and mechanics; spoiler-sensitive)

| Quest | Review result / active decision |
|---|---|
| Q20 | Original base guidance misidentified the acceptance NPC. Batch 3 runtime already corrected it; reconcile the base record to the reader in Shopping District South after Q18. Feed the cat separately, then report back. |
| Q21 | Retain Antibiotic Gel as the English item identity. Heal Jelly is consistent with a literal rendering of Japanese ヒールゼリー, not evidence of a separate item. Multiple Golden quest guides still use the alternate name; retain caveat. Counts remain unsettled. |
| Q22 | Do not introduce a mandatory count or same-day assumption. Seven feeds, nineteen fish, trigger+nineteen and twenty distinct days remain conflicting reports. Guardian weighting is guide-reported, not a fixed universal rule. |
| Q25 | June 5 plus garden access remains the working opportunity. June 7 remains an alternate claim. Three cabbages are the target, not three assumed planting cycles. No date changed. |
| Q28 | Original base guidance incorrectly describes two Snuff Soul as an input. Batch 3 runtime already corrects this. Reflecting Board is the sole hand-in; two Snuff Soul is the working reward (one guide lists singular). Retain date/reward uncertainty. |
| Q30 | Base guidance contradicted the existing deadline and runtime correction. Align to the existing conservative November 16 target for Q30 and related chain; do not claim hard expiry. |
| Q32 | June 14 working date supported again, June 19 alternative remains. Retain June 5 and September 11 offer dates; don't imply instant delivery or guaranteed availability. |
| Q33 | Golden-specific enemy references list 5–8F and 10F, consistent with the existing recovered enemy/material rows. Older quest guides list 6–8F, 7–10F, 8–10F. Recommend 8F first as a common candidate; no guaranteed encounter. Reserve one quest Lump; four additional Lumps are a distinct optional equipment unlock. |
| Q34 | Stronger version-specific equipment evidence: five hides in Golden vs ten in original Persona 4. One Golden guide still says ten, so do not claim universal certainty. Check shop after five. Retain the material sale, purchase and hand-in as distinct steps. |

Evidence accessed 2026-12-09 (claim-specific, secondary written sources):
- Q20/Q21/Q22/Q28/Q32: https://www.neoseeker.com/p4golden/Quest_Guide (retrieved excerpts), https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards, https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/68730 (old guide; platform heading alone does not establish modern-port testing). Q28 explicitly lists Snuff Soul as reward. https://megatenwiki.com/wiki/Feed_the_Cat supports English reward and predecessor; https://persona.mtwildwood.net/p4g/items/antibiotic-gel/ provides English/Japanese mapping. https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/walkthrough reports the English reward in a route example. These support the canonical label, not a verified feed count.
- Q22 additional conflicting evidence: https://megamitensei.fandom.com/wiki/List_of_Persona_4_Requests (distinct-day account), https://steamcommunity.com/sharedfiles/filedetails/?id=2425834890 (route observation with twenty feeds; no reliable NA Switch build designation). Do not infer these accounts are independent or compatible.
- Q25/Q32: https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/ supports the working June dates; https://www.hxchector.com/persona-4-golden-walkthrough/quests/ gives alternative Q32 date. Q25 gardening and exact harvest mechanics remain conditional. No canonical date or calendar classification changed.
- Q33: https://persona.mtwildwood.net/p4g/shadows/silver-dice/ and https://megatenwiki.com/wiki/Silver_Dice agree on Golden floor set. The latter also separates the original game floor set. https://megatenwiki.com/wiki/Silver_Lump supports the separate four-material equipment unlock. Older quest guide bands retained as alternatives, not discarded.
- Q34: https://megatenwiki.com/wiki/Hard_Boots explicitly separates original and Golden and flags guidebook-derived, unplaytested data; https://megatenwiki.com/wiki/Thick_Hide and https://megatenwiki.com/wiki/Daidara_Metalworks corroborate the distinction within the same wiki (not independent sources). https://persona4.wikidot.com/equipment is original-game evidence, not Golden. The existing Golden quest references and existing recovered gear/material records support five. This is stronger evidence, not new Switch capture.

## 3. Implementation and regression results
- `data/daily-life.js`: align stale base quest steps, reward/requirement distinction, deadline wording, and Q21/Q33/Q34 caveats with the current runtime. Older floor bands are retained in the active Q33 record. Existing quest IDs, dates, quantities and save state are preserved. Q20/Q28/Q30 were already fixed by runtime overrides in Batch 3; this pass removes contradictory base instructions, not three newly discovered live UI regressions.
- `index.html`: six item effects, three lifecycle caveats. No new future event identity, save migration or data collection. `sw.js` cache `inaba-web-v090-rc4-release-5`; no storage key change (`inaba-log-v01`).
- `tests/release-research.js`: eight additional assertions (20 research checks total). Existing browser workflow already runs the full file. Static and legacy tests updated only for the cache identifier. The initial patch briefly failed one old source-disagreement assertion; the older floor description was restored in the data, and the assertion is unchanged.
- Fresh Chromium synthetic-storage DOM: **160/160** (90 + 15 + 35 + 20); zero page errors. Static release and frozen v0.8.36 preview: pass. Strict legacy smoke: **1064/1189**, exactly the same 125 failure records as Batch 3; no bypass or waiver. Actual-origin migration, HTTPS offline, WebKit and physical Safari remain unverified. Do not imply this is the full browser-origin suite.
- Calendar research classifications unchanged (3978 cells; 89 conflicting, 471 not researched, 825 indexed unverified). No new full-guide completeness claim. No source-rights permission obtained.

## 4. Next pass / public release gates
1. Reconcile the 125 historical failures individually, prioritizing real user-facing failures and then writing explicit replacement contracts for obsolete expectations. Do not disable required checks. Continue research on exact rank gates/points, calendar conflicts and recipe matrix gaps; keep direct playtest evidence separate from secondary sources.
2. Review the exact release scope for third-party dialogue, guide expression, source compilation, game assets, licensing and attribution. Preserve private originals. A separately scoped public factual-summary build requires owner approval; this checkpoint does not grant that approval. See Batch 3 and previous rights notes. Do not upload private research to a public PR merely for testing.
3. In the GitHub-connected chat, inspect current main against the original baseline manifest; reconcile intervening edits. Use a genuinely private test repository/branch to run all required checks on the same candidate, including actual-origin upgrade/download/rollback and HTTPS cache verification. Only merge a publicly cleared payload with all required checks green. Back up a real save privately; use synthetic saves in QA. No public merge performed here.
