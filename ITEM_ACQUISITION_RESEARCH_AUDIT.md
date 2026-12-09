# Item and Acquisition Research Audit — 2026-12-05

## Plain-English result

The repository already contains useful item instructions, especially inside the 69 quest records. It does **not** contain a complete, connected item and equipment reference.

This is therefore a mixed gap:

- **Research gap:** some acquisition details, quantities, exact floors, repeatability, shop stock and source disagreements remain unresolved.
- **Data-integration gap:** useful facts are scattered across quest text, supplemental guidance, enemy references, shop notes and the main HTML file. There is no single canonical item/acquisition relationship model.
- **UI gap:** some existing practical facts are shown in the Quest Journal, but the small Inventory checklist is not a searchable item catalogue. This is not a reason to redesign the UI before the research and data model are ready.

This audit is a repository inventory and evidence-reuse pass. It does not claim that every item route has been independently reverified on North American Nintendo Switch.

## Scope and restrictions

- Target: North American Nintendo Switch Persona 4 Golden.
- Reuse the current quest research and the English-language sources already registered in `SOURCES.md`.
- Do not discover additional sources for this item/equipment pass. The expanded source permission for the 69-quest audit is not a general permission to expand every source pool.
- Preserve each source's stated platform/build. No direct Switch capture is claimed.
- Do not infer missing stock, item availability, enemy drops or guaranteed routes from omissions.
- Research/documentation only. No canonical gameplay data, application code, UI, tests, save structures, PRs, merges or deployments changed.
- April and May remain deferred; closed monthly records remain closed.

## 1. Existing repository inventory

### Quest records

`data/daily-life.js` contains all **69 core quest records**. The records include quest ID, title, first-listed date, giver/location, objective, reward, prerequisite IDs, optional area gates, deadline field and/or practical notes where applicable.

The objective field already carries many item routes, including enemy and dungeon/floor references, requested quantities, exchanges and shop unlocks. Some records have additional practical notes that distinguish acceptance, acquisition, retention and hand-in.

### Supplemental practical quest guidance

The same file contains **43 `questPracticalGuidance` entries**. The remaining 26 quests are not automatically missing: their core objective and note fields often already contain the practical route. A supplemental-entry count is not a completeness denominator.

The Quest Journal renders supplemental steps and caveats when present. Accepted quest detail is also used by the Daily Plan. This is an existing presentation path, not proof that every item dependency is structured or cross-linked.

### General item checklist

`index.html` contains a ten-row quick-reference list covering Goho-M, SP items, Revival Bead, Medicine, ailment cures, Chest Keys, Thick Hide, Peach Seed, fish/bugs/stickers and gems.

This is a preparation checklist, not a full item catalogue. It does not consistently identify exact item IDs, quantities, acquisition sources, shop prices, dates, prerequisites, exchange chains or every quest/equipment use.

### Enemy and dungeon references

Enemy/floor information is embedded in the application and existing dungeon reference data. Some entries mention quest-relevant drops, but the repository does not expose a complete item-to-enemy-to-floor acquisition index. Enemy encounter floors, chest contents, Shuffle Time Persona floors and item-drop floors must remain separate concepts.

### Shops, books and embedded records

`FULL_GAME_RESEARCH_DATABASE.md` already warns that books, jobs and item references partly live inside `index.html`, and that the existing 32-book, 6-job and 10-item structures must be audited before migration. Its ownership map explicitly says to identify embedded item/equipment/shop records before creating a normalized catalogue.

Existing source notes cover portions of Shiroku Store/Pub, Yomenaido, Croco Fur, Tanaka's Amazing Commodities and Daidara. These are not equivalent to a complete dated inventory.

Historical note: the registered Daidara Metalworks reference was unavailable/offline on 2026-12-03; it re-opened successfully on 2026-12-05. See section 10 for the now-accessible equipment/material/price table and current crosswalk.

### Structural conclusion

The repository tree has no dedicated, complete item/equipment/acquisition catalogue module. The current facts are distributed across:

- `data/daily-life.js` quest records and practical guidance
- `index.html` embedded quick-reference and application records
- enemy/dungeon references
- datebook and shop follow-up research
- `QUEST_RESEARCH_AUDIT.md`, `FULL_GAME_RESEARCH_DATABASE.md` and `SOURCES.md`

Do not create a second item database until the existing embedded records and canonical ownership are reconciled.

## 2. Existing quest-to-item chains worth preserving

These are examples of already documented practical chains, not a claim that the whole 69-quest item audit is complete.

| Quest / chain | Existing practical route | Important unresolved detail |
|---|---|---|
| Q31 — Cleaning Club request | Six Golden Cloth from Phantom Mage in Yukiko's Castle unlock Iai Katana at Daidara; buy it and trade it to the Practice Building apprentice for Cleaning Mop. Cleaning Uniform is a separate Croco Fur purchase with Okina/job conditions. Hand in both items. | Cleaning Uniform availability differs across registered platform-labelled guides. The shopkeeper's dialogue is not proof of purchasable stock. |
| Q34 — Hard Boots | Collect Thick Hides from Dancing Hand; sell them to Daidara to unlock Hard Boots; buy and deliver them to the Avid Reader. | Quantity conflict: RPG Site/GameRiv say five; hXcHector says ten. Floor/source details also differ. |
| Q37 — Gentleman's Tux | Obtain the Tux from a rare Golden chest in Yukiko's Castle and show it in Okina. | Some secondary guides mention a Daidara purchase route; the chest route is better supported in the current evidence. |
| Q38 — Corn harvest | Requires Q32; buy Barrier Corn Seedlings, plant them at home, then harvest one Tetracorn and one Makaracorn and deliver both to Daidara. | Seedling growth time is guide-reported (about eight days, or seven with Home Gardening read); do not turn this into a guaranteed Switch timer. |
| Q47 — Invincible Mini | Collect eight Power Rocks in Power Castle, sell all eight to Daidara to unlock Invincible Mini, buy it and show it to the Okina giver. | Critical Q47/Q51 drop-state lock; floor bands and final reward label remain source-specific. |
| Q51 — Fine Coal | After Q24, obtain Fine Coal from Power Castle and return it to the North Shopping District giver. | RPG Site reports that accepting Q51 blocks Q47's Power Rock drops until Q51 is handed in. Finish Q47 before accepting Q51. Floor bands differ. |
| Q54 — Pet request | Buy three Steak Skewers from Souzai Daigaku; feed the dog on separate days; return to the giver after the wait stage. | Three-visit/consecutive-day wording and the reported Rank 5 Understanding gate need to retain their source provenance. |
| Q60 — Samegawa Guardian | Use an Inaba Jewel Beetle as bait at Samegawa River, catch the Guardian and show it to Daidara. | Weather/time reports conflict or are omitted by some guides. Date claims also conflict. |
| Q61 — Pet request continuation | Collect five different fish and feed the cat across five separate days. | Keep this five-day collection route separate from Q60's Guardian hand-in and from other Guardian exchanges. |
| Q66 — Animal Slippers | Sell eight Bloody Hides to Daidara to unlock Vidar's Boots; buy the boots; trade them to the Practice Building apprentice for Animal Slippers; hand in the slippers. | The requested item, shop unlock, purchase, apprentice exchange and quest reward (Fighter Armor) are separate stages. |
| Q67 — Animal Paw | Trade a Samegawa Guardian to the Lady in White near Tatsuhime Shrine at night for Mondo Stone; take Mondo Stone + 8 Magatsu Xandrite to Shiroku Pub at night for Animal Paw. | Animal Paw is obtained through the Pub exchange and shown to Kashiwagi; RPG Site lists both Magical Armor and Animal Paw in its reward summary, while GameRiv/Final Weapon list Magical Armor only. Preserve the source/field disagreement. |

### Other important item findings

- Q46 requires three Proof of Passion. The audit explicitly warns that they can be sold accidentally; exact floor claims differ.
- Q62 requires one Orichalcum and Q63 requires three Golden Chains. Their floor-level evidence is not identical across registered guides.
- Q57's reward label differs: Assault Signal x3 versus Fire Signal x3. Do not treat the names as interchangeable.
- Q21's reward label differs: Antibiotic Gel versus Heal Jelly.
- Q22's fish-feeding count and Guardian equivalence differ across guides.
- Q33's Silver Lump, Q39's Eternal Lamp, Q44's Culurium, Q48's Crystal Ball, Q49's Training Shell, Q50's High-Speed Gear and Q58–59's later-dungeon materials already have core acquisition instructions, but some floor bands or prerequisites remain disputed.
- Q15 and Q60/Q67 demonstrate why bait, fish, exchange item, quest hand-in and final reward must be separate records/stages.

## 3. Concrete data-consistency issues identified

These are repository-level inconsistencies to investigate before any canonical data change.

1. **Q64 guidance appears to conflate an answer with a reward.** The core quest record describes a quiz answer (“Uruguay”) and lists three Soul Food as the reward. Its supplemental guidance describes a “Uruguay / Soul Food x3 item set” to collect. These fields contradict one another; do not implement the supplemental wording as an item-acquisition requirement without resolving the source.
2. **Q67 reward field mixes the hand-in item and reward.** The core record lists “Magical Armor + Animal Paw”; the practical guidance treats Animal Paw as the exchange output shown to Kashiwagi and Magical Armor as the final reward. RPG Site includes both in its reward summary, while GameRiv/Final Weapon list Magical Armor only. Keep the source/field disagreement visible and distinguish exchange output, show/hand-in action and final reward.
3. **Q60 and Q67 both reference a Samegawa Guardian for different actions.** The records describe a Daidara hand-in for Q60 and a Pub exchange for Q67. The cross-quest audit must establish whether these require separate fish, whether the item is repeatably obtainable, and what acquisition count the player should plan for. Do not assume one fish satisfies both.
4. **Q47/Q51 is a state-dependent acquisition conflict.** The order is not a cosmetic note: accepting Q51 can change the Power Castle drop needed for Q47. The item dependency must retain the ordering constraint.
5. **Q34 quantity and Q47/Q51 floor claims remain source-scoped.** A single numeric quantity or floor range must not overwrite the recorded disagreement.

## 4. Equipment and shop research status

### Daidara Metalworks

The existing evidence establishes the important mechanic that selling specific materials can unlock equipment. Quest chains Q31, Q34, Q47 and Q66 provide practical examples.

**Not yet established as a complete reference:** a source-level equipment/material/price catalogue is now available from the registered Daidara page (re-opened 2026-12-05). Quest-linked rows are reconciled in section 10; full item-by-item integration, independent corroboration and direct Switch verification remain outstanding.

### Shiroku Pub and Store

Existing source notes record Pub exchange items, jewel requirements and stock dates, including a six-exchange April 18 audit. Q67 adds a later Guardian-to-Mondo-Stone-to-Animal-Paw exchange route.

**Not yet established as a complete reference:** a reconciled full exchange catalogue, every input/output quantity, earliest reliable access, prices/stock, and whether item acquisition is repeatable in all relevant routes. Preserve the April 19 bug-trade versus April 20 jewel-exchange distinction in the existing notes.

### Croco Fur and other shops

Croco Fur has dated item additions and platform/source conflicts. Souzai Daigaku is already relevant to Q54. Tanaka's offers are recorded in date-specific follow-ups, but item-level conflicts and omitted entries remain. Ordinary shop stock cannot be inferred from incomplete date indexes.

**Not yet established as a complete reference:** a single reconciled stock-and-price history across all shops and all relevant dates.

## 5. Gap classification

| Area | Current status | Gap type |
|---|---|---|
| Core quest-required item names and many quantities | Present in 69 quest records | Mostly covered; claim conflicts remain |
| Quest item acquisition routes | Present for many quests in core objectives and 43 supplemental guidance entries | Partially researched |
| Quest item to enemy/floor cross-reference | Embedded in text and enemy records; not comprehensively linked | Research + data integration |
| Multi-step exchange chains | Several detailed examples exist (Q31, Q47, Q66, Q67) | Partially researched + data integration |
| Daidara equipment catalogue | Registered equipment/material/price table now accessible; quest-linked rows reconciled, full item integration remains | Research gap |
| Shiroku Pub exchange catalogue | Selected exchanges and quest-specific routes exist | Research/reconciliation gap |
| Croco Fur, Souzai and other shop inventories | Selected dates/items exist; no complete reconciled catalogue | Research gap |
| Item identity and aliases | Some names appear in source-specific conflicting forms | Research/data-normalization gap |
| Item use/dependency links across quests and equipment | Facts are scattered in prose and core quest fields | Data-integration gap |
| Inventory quick-reference page | Ten broad checklist rows, not a searchable item catalogue | Presentation gap only after data model is ready |

## 6. Next bounded research batch

Continue with a **quest item dependency crosswalk**, reusing the existing 69 records and `QUEST_RESEARCH_AUDIT.md`.

For each quest-linked item, record:

- canonical item name and source-specific aliases
- role: requested item, intermediate exchange item, material, purchase, bait, or final reward
- quantity required
- source: enemy, floor, chest, shop, gardening, fishing, event, exchange or other
- source-specific floor/date/platform claim
- prerequisites and state-dependent restrictions
- whether the item is consumed, sold to unlock stock, traded, handed in or retained
- other quests/equipment that use the same item
- repeatability and total quantity still requiring evidence
- source IDs and unresolved conflicts

Start with the cross-system chains Q31, Q34, Q37–38, Q47/Q51, Q54, Q60–61 and Q66–67, then reconcile the remaining item-bearing quests. This is a bounded crosswalk of existing evidence, not a restart of all 69 quest research.

The registered Daidara and Shiroku pages have now re-opened; continue by linking all quest-shared materials to their equipment/exchange rows and preserving unknown availability/repeatability. Do not replace these registered sources with newly discovered sources under this pass's source policy.

## 7. Implementation boundary

Do not create a canonical item catalogue, change quest data, alter application code or redesign Inventory/Quest Journal yet.

Once the crosswalk establishes which facts are already represented and which are genuinely missing, propose the smallest data-model integration. Only after the user explicitly authorizes the implementation phase should canonical item records, cross-links and player-facing lookup UI be built.

**Decision rule:** if the fact is absent from research, it is a research gap. If the fact exists only as prose and needs a stable relationship to other records, it is a data-integration gap. If the structured fact already exists but the player cannot reach it through the site, it is a UI/presentation gap.

## 8. Quest-item dependency crosswalk — first evidence batch (2026-12-05)

This pass converts existing quest prose into explicit dependency relationships. It is **not** a new canonical catalogue and does not change the quest records. Quantities below are source-reported planning requirements, not direct North American Switch measurements. Where a source does not establish repeatability, drop rate or exact quantity, that field remains unresolved.

### 8.1 Early and middle-game item-bearing requests

| Quest | Item / role | Quantity | Acquisition and conditions | Lifecycle / dependency | Evidence status |
|---|---|---:|---|---|---|
| Q23 | Old Key; requested hand-in | 1 | Bribed Fuzz, Steamy Bathhouse 1–2F | Return to the Floodplain giver; reward is Knowledge + Courage | Core objective gives enemy/floor; no drop-rate or repeatability evidence recorded |
| Q24 | Coal; requested hand-in | 1 | Selfish Basalt, Steamy Bathhouse 5–6F | Return to North Shopping District giver for ¥15,000; Q24 is prerequisite for Q51 | Core objective gives enemy/floor; no repeatability evidence recorded |
| Q25 | Hiranya Cabbage; garden produce | 3 | Grow through the home garden after Gardening access | Deliver all three to Junes housewife for Sharp Shovel; June 5 versus June 7 availability claim remains | Existing date conflict retained; crop yield/seed quantity not independently established |
| Q26 | Crooked Cross; requested drop | 1 | Tranquil Idol, Steamy Bathhouse 7–8F | Q4 prerequisite; hand in for 3 Ointment | Core route present; no extra acquisition claim added |
| Q27 | Charmed Veil; requested drop | 1 | Liberating Idol, Marukyu Striptease 5–10F | Q26 prerequisite; hand in for 5 Chest Keys | Core route and prerequisite present; no repeatability claim |
| Q28 | Reflecting Board; requested drop | 1 | Crying Table, Steamy Bathhouse 9–10F | Q16 prerequisite; hand in for 2 Snuff Soul; later Q46 also has a separate material request | Core route present; no shared item identity established |
| Q29 | Grand Horn; requested drop | 1 | Grave Beetle, Steamy Bathhouse 9–10F | Return to South Shopping District housewife for ¥18,000 | Core route present; no prerequisite/deadline listed |
| Q31 | Golden Cloth; Daidara unlock material | 6 | Phantom Mage, Yukiko's Castle 5–7F | Sell all six to Daidara to unlock Iai Katana; buy one katana; trade it to the Practice Building 2F artisan apprentice for Cleaning Mop. Separately buy Cleaning Uniform at Croco Fur after Okina access and Hospital Janitor job conditions; hand in Mop + Uniform for Bamboo Broom | Cleaning Uniform stock timing conflicts: Vita-labelled GameFAQs entries place it June 19 after Janitor work/visit; TenSquare3 is XBSX-labelled and places it June 11 after accepting the job. Dialogue mention is not proof of purchasable stock. No direct Switch confirmation |
| Q34 | Thick Hide; Daidara unlock material | 5 or 10 | Dancing Hand, Steamy Bathhouse; current core route says 5–8F | Sell hides to Daidara to unlock Hard Boots; buy one pair and hand in to Avid Reader for Guide to Pests + ¥5,000. Requires Q20 | Quantity conflict: RPG Site/Neoseeker and GameRiv support five; hXcHector says ten. Floor descriptions also differ. Keep both quantities visible; five is only the current working value |
| Q37 | Gentleman's Tux; requested item | 1 | Rare Golden chest in Yukiko's Castle; AstraVoy's registered quest reference lists chest floors 3–4F and 7F | Show it to the woman outside Croco Fur in Okina for 3 Royal Jelly | Chest route is better supported; alternate Daidara-purchase claims remain secondary/source-specific. Chest repeatability and exact drop chance not established |
| Q38 | Barrier Corn Seedling; input; Tetracorn + Makaracorn; outputs | Seedling count unresolved; 1 of each crop | Buy seedling from Junes housewife, plant at Dojima Residence after Garden access; guide-reported growth about 8 days, or 7 with Home Gardening read | Requires Q32; deliver both crops to Daidara for Grilled Corn | Do not convert guide growth estimates into a guaranteed Switch timer. The record does not explicitly settle seedling count/yield or whether a second planting is needed |
| Q39 | Eternal Lamp; requested drop | 1 | Amenti Raven, Void Quest 3–4F | Retain until returned to Samegawa Flood Plain old man for ¥30,000 | Core record distinguishes acquisition from hand-in; no repeatability/drop-rate evidence |
| Q40 | Fashionable Dishes; requested drops | 3 | Sky Balance, Marukyu Striptease 9–10F | Requires Q34; retain all three and return to Avid Reader for Picross Rules! + ¥10,000 | Do not sell before hand-in. RPG Site and Golden-specific sources support this route; GameRiv and QuestCompendium contain conflicting item/reward claims. QuestCompendium's alternate route remains excluded |
| Q44 | Culurium; rare requested drop | 1 | Steel Machine, Void Quest; reported floors 8–9F, 9–10F or 10F | Requires Q17; return to Ms. Sofue for 2 Mystical Scarab | Distinguish rare Culurium from Steel Machine's ordinary Tungsten. Floor band remains disputed |
| Q46 | Proof of Passion; requested materials | 3 | Furious Gigas, Secret Laboratory; RPG Site identifies B4, other sources use nearby/broader floors | Requires Q28; return all three to Practice Building 2F student for Bead | Retain all three; sources explicitly warn they can be sold accidentally. Do not collapse floor claims |

### 8.2 Secret Laboratory and linked quest dependencies

| Quest | Item / role | Quantity | Acquisition and conditions | Lifecycle / dependency | Evidence status |
|---|---|---:|---|---|---|
| Q47 | Power Rock; Daidara unlock material | 8 | Power Castle, Secret Laboratory; RPG Site says floors 4–7, SteamSolo says B3–7 | Sell all eight to Daidara to unlock Invincible Mini; buy one and show it to the Okina housewife. Q37 completion/leave-and-re-enter Okina is reported as the activation sequence | **Complete Q47 collection, purchase and hand-in before accepting Q51.** RPG Site says Q51 acceptance blocks Power Rock drops while active. Reward label differs: Disco Fan (RPG Site) vs Juli Fan (SteamSolo/GameRiv). No direct Switch verification |
| Q48 | Crystal Ball; requested drop | 1 | Constancy Relic, Secret Laboratory 1–2F | Return to Ms. Nakayama for ¥35,000 | RPG Site's October 8 date differs from October 12 Golden-calendar/selected-route listings; no deadline stated |
| Q49 | Training Shell; requested drop | 1 | Wicked Turret, Secret Laboratory 7–8F | Return to principal for Diligence + Understanding | Date listings differ (October 8 vs October 12); no deadline stated |
| Q50 | High-Speed Gear; requested drop | 1 | Mach Wheel, Secret Laboratory 5–6F | Return to Classroom Building 1F student for 3 Physical Mirrors | Date listings differ (October 8 vs October 12); no deadline stated |
| Q51 | Fine Coal; requested drop | 1 | Power Castle, Secret Laboratory; RPG Site says 4–8F, other quest references say 3–7F | Requires Q24; return to North Shopping District old man for ¥40,000 | Shares the Power Castle enemy/drop-state lock with Q47. Do not accept Q51 until Q47 has been fully handed in. Floor band remains disputed |
| Q52 | Branch Headband; requested drop | 1 | Elegant Mother, Secret Laboratory B8 | Return to younger twin at Samegawa Riverbank; conservative November 16 completion target | Prerequisite Q36 versus Q28 conflict; October 9/12/13 date conflict; Chain Bead vs Bead Chain reward wording. Keep RPG Site's before-November-17 warning source-scoped |

### 8.3 Pet, fishing and later equipment chains

| Quest | Item / role | Quantity | Acquisition and conditions | Lifecycle / dependency | Evidence status |
|---|---|---:|---|---|---|
| Q54 | Steak Skewer; purchased feeding input | 3 | Buy from Souzai Daigaku; feed the Okina dog on successive/separate days, then wait for its return | Return to worried woman in Okina for Haikara Shirt; Q61 depends on Q54 | Three purchases/visits are supported, but guide wording differs between three consecutive days and successive-day feeding. Preserve the reported Rank 5 Understanding gate as source-specific, not Switch-confirmed |
| Q58 | Old Ore; requested drop | 1 | Revelation Pesce, Heaven 6–7F | Return to Practice Building 1F boy for Spirit Radio | Prerequisite Q33 versus Q19 conflict; floor detail remains source-scoped |
| Q59 | Modest Lamp; requested drop | 1 | Phantom Lord, Heaven; RPG Site says 3–6F, GameRiv 5–6F | Requires Q39; return to Floodplain old man for ¥45,000 | Preserve the two floor bands; no repeatability/drop-rate evidence |
| Q60 | Samegawa Guardian; fish shown/handed to Daidara | 1 reported | Catch at Samegawa River using Inaba Jewel Beetle bait; RPG Site gives more restrictive weather/time/date conditions than GameRiv's rainy-day summary | Show/deliver to Daidara for Guardian weapon | Exact weather/time and date claims conflict. Whether the fish is consumed, whether it can be reused for Q67, and repeatable catch quantity are unresolved |
| Q61 | Five different fish; feeding inputs | 5 distinct fish across 5 days | Catch/obtain five different fish and feed the riverbank cat across five separate days | Requires Q54; return after the five-day sequence for Haikara Shirt | Keep separate from Q60 Guardian and Q67 exchange. Exact fish roster, acquisition sources and repeatability are not established in the current crosswalk |
| Q62 | Orichalcum; retained material | 1 | Solemn Machine, Magatsu Mandala 6F | Requires Q44; retain for Ms. Sofue; reward Silver Tray | Core record says retain one. This is a later quest chain and does not reopen December's closed date/category audit |
| Q63 | Golden Chain; retained materials | 3 | Minotaur II, Magatsu Mandala 6F | Requires Q48; retain all three for Ms. Nakayama; reward ¥65,000 | Core record says retain three; no repeatability/drop-rate evidence |
| Q64 | Uruguay; quiz answer, not an acquisition item; Soul Food is reward | 3 Soul Food reward | Answer the quiz; no item collection route is established | Requires Q55; reward is three Soul Food | Supplemental guidance's “Uruguay / Soul Food x3 item set” conflicts with the core objective/reward fields. Do not treat Uruguay as an item or Soul Food as a requested item |
| Q66 | Bloody Hide; Daidara unlock material; Vidar's Boots; apprentice exchange; Animal Slippers | 8 hides; 1 boots; 1 slippers | Sell eight Bloody Hides to Daidara to unlock Vidar's Boots; buy the boots; trade to Practice Building apprentice for Animal Slippers | Requires Q65; return Animal Slippers to Kashiwagi for Fighter Armor | Daidara lists Vidar's Boots at ¥45,200 for 8 Bloody Hides. RPG Site identifies Jotun of Blood on Heaven 8F; GameRiv gives Heaven 8–9F. Preserve the floor conflict; drop rate and repeatability remain unverified |
| Q67 | Samegawa Guardian → Mondo Stone → Animal Paw; Magical Armor is reward | 1 Guardian + 8 Magatsu Xandrite → 1 Mondo Stone + 1 Animal Paw | Trade the Samegawa Guardian to the Lady in White at Tatsuhime Shrine at night for Mondo Stone; take Mondo Stone + 8 Magatsu Xandrite to Shiroku Pub at night for Animal Paw | Requires Q66; hand in Animal Paw to Kashiwagi; Magical Armor is the quest reward | Animal Paw is an exchange output shown to the quest giver; whether it is additionally counted as a quest reward remains disputed. Whether Q60's Guardian can serve this exchange or a second fish is needed remains unresolved; do not assume reuse. Exchange repeatability and stock/access conditions need further evidence |

### 8.4 Shared item and quantity ledger

- **Samegawa Guardian:** Q15's Sea Rod trade, Q60's Daidara presentation and Q67's Lady-in-White trade are distinct actions. Until consumption/reuse is established, plan them as separate dependencies. With Q15's River Guardian now treated as a strongly supported alias of Samegawa Guardian, up to three separate fish may be needed if Q15's Sea Rod trade, Q60's Daidara presentation and Q67's Lady-in-White trade each consume one; this is a conditional planning scenario, not a verified total.
- **Magatsu Xandrite:** Q67 needs eight for the Animal Paw exchange. The separate Pub standing-stock table lists other exchanges using this jewel; do not count those as Q67 requirements or assume a single jewel stack is sufficient for multiple purchases.
- **Power Castle drops:** Q47's eight Power Rocks and Q51's Fine Coal are state-dependent, not freely farmable in any order. The hand-in of Q47 is the safe boundary before Q51 acceptance.
- **Daidara unlock materials:** Golden Cloth ×6, Thick Hide ×5 or ×10, Power Rock ×8 and Bloody Hide ×8 are not quest hand-in items. They are sold to unlock separate equipment, which must then be purchased and sometimes exchanged before the quest hand-in.
- **Retained quest materials:** Proof of Passion ×3, Fashionable Dishes ×3, Orichalcum ×1 and Golden Chains ×3 must remain in inventory through their hand-ins. Do not mark these as sale-to-unlock materials.
- **Garden inputs/outputs:** Barrier Corn Seedling is a purchased input; Tetracorn and Makaracorn are separate harvested outputs. The exact seed count/yield is unresolved.

### 8.5 Equipment and shop evidence reconciliation

**Daidara Metalworks:** The material-sale unlock mechanic is demonstrated by Q31 (6 Golden Cloth → Iai Katana), Q34 (Thick Hides → Hard Boots), Q47 (8 Power Rocks → Invincible Mini) and Q66 (8 Bloody Hides → Vidar's Boots). These are quest-linked examples, not a full equipment catalogue. Historical status: the registered megatenDaidaraGolden page was unavailable/offline on 2026-12-03; it re-opened on 2026-12-05. Section 10 now reconciles all quest-linked rows and their prices. The page's full catalogue still needs item-by-item integration and independent/platform verification.

**Shiroku Pub:** The registered megatenShirokuGolden table includes six April 18 exchange options and their jewel requirements; later notes include June 6 exchanges and a June 10 stock-date marker whose item-level inventory remains unresolved. Q67 adds the Samegawa Guardian → Lady in White (night) → Mondo Stone → Shiroku Pub (night) → Animal Paw route and an eight-Magatsu-Xandrite input. Keep Pub bug-trade evidence (April 19) separate from the jewel-exchange availability claim (April 20). The registered page now exposes all 34 listed exchange outputs, costs and stock markers; section 10 transcribes the table. Availability remains unknown for rows marked '?', and repeatability/quantity limits are not stated.

**Other shops:** Croco Fur's Cleaning Uniform date/requirement claims remain platform-conflicted; Souzai Daigaku supplies Q54's three Steak Skewers; Junes supplies the Barrier Corn Seedling for Q38; Tanaka's Amazing Commodities lists Inaba Trout offers on June 5 and September 11, with one-set-per-offer rules. These are item-specific examples, not a reconciled full stock/price history. Missing date rows do not prove a shop had no stock.

### 8.6 Provenance and platform handling

This crosswalk reuses only sources already registered in SOURCES.md. RPG Site and GameRiv are Golden-specific written guides with platform/build unstated; hXcHector and the GameFAQs activity/item guides retain their Vita labels where stated; TenSquare3 retains its XBSX label; Steam-hosted quest material is platform-unspecified unless the guide body states otherwise; Neoseeker's platform/build remains unspecified where not declared; AstraVoy is an English written reference with platform/build unstated; Megami Tensei Wiki pages are English community-maintained, Japanese-guidebook-derived secondary references. Pages in one source family are not independent corroboration. No direct North American Switch capture is claimed. IGN remains the practical tie-breaker only where its already-registered relevant page directly addresses the same item claim; silence or inaccessibility does not resolve a conflict.

### 8.7 Remaining crosswalk work and classification

**Research gaps:** exact item-drop floors/conditions and repeatability where sources are silent; the hXcHector ten-Thick-Hide claim versus the Golden equipment table's five; Q60 Guardian weather/time/consumption and Q15/Q60/Q67 combined count; Q66 Jotun of Blood floor conflict (RPG Site Heaven 8F; GameRiv Heaven 8–9F); Q67 exchange repeatability/quantity limits; Q38 seedling quantity/yield; item-drop floors for Daidara materials not covered by existing sources; Guardian consumption/reuse/repeatability and Q60 weather/time conflict; Pub availability for rows marked '?'; and remaining item-bearing quest claims not yet transcribed into this crosswalk.

**Data-integration gaps:** stable item identity/alias links; shared-item dependency edges across quests and equipment; separation of requested item, intermediate exchange input/output, sale-to-unlock material, purchased equipment, hand-in and final reward; and explicit state/order constraints for Q47/Q51 and Q60/Q67. These facts exist in prose but not as a complete relationship model.

**Presentation gaps:** the current Quest Journal and Daily Plan already surface some practical steps, but do not offer a connected item-to-quest/equipment lookup. The ten-row Inventory checklist is not a searchable catalogue. Do not redesign either surface until research and ownership reconciliation are complete.

**Next bounded batch:** transcribe the remaining item-bearing Q1–14 and Q35–36/Q41–43/Q45/Q53/Q55–57/Q65/Q68–69 records as needed, cross-check item names and acquisition roles against the already-registered enemy references, then reconcile all remaining Pub/shop rows. Treat baseline-only quest records as existing evidence, not empty records. Do not reopen any closed month or repeat the 69-quest review.

## 9. Supplementary early-item, enemy-index and shop cross-checks — 2026-12-05

### 9.1 Earlier quest-item and fishing dependencies

| Quest | Item / role | Quantity | Existing route and dependency | Open points |
|---|---|---:|---|---|
| Q15 | Inaba Jewel Beetle (bait) → River Guardian → Sea Rod → Genji Beetle (bait) → Sea Guardian | One of each route input/output is implied by the guide sequence; exact stock/backup quantity not stated | Catch River Guardian at Samegawa River with night-caught Inaba Jewel Beetle; trade it with the riverbank old man for Sea Rod; use night-caught Genji Beetle as bait at Shichiri Beach for Sea Guardian; Q14 prerequisite and Beach access gate | Whether River Guardian here is the same item named Samegawa Guardian in Q60/Q67 is a candidate alias only. Do not canonicalize without source-level name equivalence. Beetle repeatability and Guardian catch repeatability are not established |
| Q16 | Fitting Board; requested drop | 1 | Laughing Table, Yukiko's Castle 5–7F; hand in for 5 Royal Jelly | Q28 depends on Q16. No drop rate/repeatability evidence |
| Q17 | Suspicious Pole; requested drop | 1 | Trance Twins, Yukiko's Castle 3–5F; hand in for 2 Pulsating Stone | Q44 depends on Q17. No drop rate/repeatability evidence |
| Q18 | Peach Seed; requested item | 1 | Existing core objective says dungeon chest; the embedded Inventory checklist explicitly says to keep one for Q18 | Exact chest/dungeon/floor and repeatability are not established in the item crosswalk. Reward is The Gentle Way |
| Q20 | Fish; feeding input | 1 reported | Feed the Samegawa Flood Plain cat, then report to the South Shopping District reader; Q18 prerequisite | Fish species, acquisition route and whether any fish is accepted are not normalized. Reward is The Punk's Way |
| Q21 | Fish; repeated feeding input | Count unresolved | Continue feeding the cat until satisfied; Q20 prerequisite | Reward name conflict: current record says Antibiotic Gel; RPG Site/GameRiv say Heal Jelly. Do not silently rename the reward |
| Q22 | Fish; repeated feeding input | Count unresolved | Continue feeding the cat; larger fish may contribute more; Q21 prerequisite | RPG Site reports seven feeds; GameRiv describes nineteen fish with Guardian equivalence; AstraVoy describes 20 different days or four Guardian feeds. These are not a settled common quantity. Reward is Soma |

The Q15 River Guardian / Q60 Samegawa Guardian / Q67 Pub Guardian naming relationship is a high-priority identity check. The same river location and quest chain suggest a possible shared fish item, but the currently inspected records do not prove that the English labels are aliases or establish whether one caught fish can be shown, traded and reused across multiple requests. Until resolved, keep separate dependency edges and a conditional multi-Guardian planning scenario.

### 9.2 Existing Steamy Bathhouse encounter-index comparison

The existing ten-floor encounter/chest index in data/bathhouse.js points to the already-registered Persona 4 Golden Wiki Steamy Bathhouse reference. It lists enemy presence, rainy encounters and chest contents; it does **not** list quest-item drops. It can therefore cross-check encounter presence, but cannot independently prove that an enemy drops a named quest item on a given floor.

| Quest item source | Quest-record item floor claim | Existing encounter-index observation | Disposition |
|---|---|---|---|
| Q23 Old Key / Bribed Fuzz | 1–2F | Bribed Fuzz listed on 1F and 2F | Encounter presence aligns; item drop remains separately guide-reported |
| Q24 Coal / Selfish Basalt | 5–6F | Selfish Basalt listed on 5F–10F | Encounter index is broader; it does not identify the Coal drop floor |
| Q26 Crooked Cross / Tranquil Idol | 7–8F | Tranquil Idol listed on 3F–8F | Encounter presence aligns with the claimed upper-floor band; lower encounters do not prove lower-floor item drops |
| Q28 Reflecting Board / Crying Table | 9–10F | Crying Table listed on 8F–10F | Encounter index is broader; retain the item-floor claim as source-specific |
| Q29 Grand Horn / Grave Beetle | 9–10F | Grave Beetle listed on 8F–10F | Encounter index is broader; retain the item-floor claim as source-specific |
| Q34 Thick Hide / Dancing Hand | 5–8F in current quest route | Dancing Hand listed on 1F, 2F and 5F–7F; no 8F entry in this index | Floor-8 discrepancy requires source review. The index omission is not proof that Dancing Hand or Thick Hide is unavailable on 8F |

Do not confuse an enemy encounter floor with a quest-item drop floor, chest floor, rainy-only spawn or Shuffle Time Persona floor. These are different evidence types. The Bathhouse index also does not resolve the five-versus-ten Thick Hide quantity conflict.

### 9.3 Shiroku Pub exchange evidence itemized

The existing registered Shiroku Pub page provides a full listed exchange table of 34 outputs, inputs and stock markers; section 10 transcribes it. These are Pub exchange outputs, not quest hand-ins unless a separate quest chain explicitly uses the resulting item.

| Stock update | Exchange output | Required inputs | Evidence boundary |
|---|---|---|---|
| April 18 | Spring Boots | 8 Magatsu Xandrite + 1 Kaiou Stone | Golden-specific community table; Japanese-guidebook-derived secondary evidence |
| April 18 | Inline Skates | 5 Blue Quartz | Same |
| April 18 | Loose Socks | 5 Blue Quartz + 1 Kingyou Stone | Same |
| April 18 | Foot-Maces | 5 Blue Quartz + 2 Takou Stone | Same |
| April 18 | Steel Slippers | 5 Milky Quartz + 1 Ryugu Stone | Same |
| April 18 | Red-Leaf Gusoku | 5 Angelite + 1 Ryugu Stone | Same |
| June 6 | Christmas Wreath | 8 Magatsu Xandrite + 1 Kaiou Stone | Itemized in registered equipment/Pub tables; date-specific inventory is single-source |
| June 6 | Half-Sized Tatami | 5 Fluorite | Same |
| June 6 | Bodyboard | 5 Lepidolite + 2 Gyosen Stone | Same |
| June 6 | Bath Lid | 5 Howlite + 1 Ryugu Stone | Same |
| June 6 | Big Cymbal | 5 Aurora Quartz + 2 Meguro Stone | Same |
| June 10 | Not itemized | Not established | Date marker is cross-checked; do not copy June 6 items onto June 10 |
| January Q67 route | Animal Paw | 1 Samegawa/River Guardian traded for 1 Mondo Stone, plus 8 Magatsu Xandrite | Quest-specific exchange route; consumption/repeatability and any stock/access gate remain unresolved |

The April 18 standing stock list is six exchanges; the June 6 list is five itemized exchanges. Neither is a complete all-date Pub catalogue. The April 19 hXcHector visit is a bug trade (Tatsuhime Ladybug → Bread Crumbs/Fishhook), not a jewel-for-equipment exchange. The separate April 20 jewel-access claim remains secondary and unresolved. Keep stock date, Pub access, jewel acquisition, sufficient inventory, exchange action and acquired output distinct.

### 9.4 Embedded Inventory checklist reconciliation

The existing index.html Inventory quick-reference is a ten-row preparation checklist, not an item catalogue. It includes Thick Hide with the instruction “Sell 5 for Hard Boots” and Peach Seed with “Keep one for Q18,” which corroborates the current practical planning values in those two specific cases. It does not include a complete Daidara inventory, all quest item identities, item IDs, acquisition routes, prices or shared dependencies. The Thick Hide checklist value of five does not erase hXcHector's ten-hide conflict; keep five as the current practical value with the conflict attached.

### 9.5 Updated next batch

Continue with item-bearing Q1–14 and the remaining Q35–36/Q41–43/Q45/Q53/Q55–57/Q65/Q68–69 records, then reconcile all remaining enemy/drop references and shop evidence. Reuse core quest objectives even when no supplemental guidance exists. No source discovery, canonical data change, UI work, test work or save-structure change is authorized.

## 10. Re-opened Daidara and Shiroku tables — 2026-12-05

The previously registered Megami Tensei Wiki pages were re-opened successfully on December 5. This is reuse of the existing authorized source pool, not source discovery. The page tables are English community-maintained, Japanese-guidebook-derived evidence with explicit Persona 4 / Persona 4 Golden distinctions where shown; they are not direct North American Switch capture.

### 10.1 Daidara: quest-linked equipment and exact Golden thresholds

The Daidara page states that equipment unlocks when the player sells Shadow materials; unlocks are based on cumulative parts sold. In Golden the shop remains open at night, applies a 20% discount during bad weather, and carries shop unlocks into New Game Plus. Listed prices below are base table prices; bad-weather discount conditions remain separate.

| Quest dependency | Material sold | Golden unlock | Daidara price | Quest interaction |
|---|---:|---|---:|---|
| Q31 | Golden Cloth ×6 | Iai Katana | ¥13,600 | Buy after unlock; trade to artisan apprentice for Cleaning Mop |
| Q33 | Silver Lump ×4 | Type-98 Gunto | ¥24,000 | Q33 separately needs 1 Silver Lump retained for hand-in |
| Q34 | Thick Hide ×5 | Hard Boots | ¥21,200 | The table explicitly separates Persona 4 ×10 from Golden ×5; buy after unlock and hand in for Q34 |
| Q46 | Proof of Passion ×6 | Divine Blouse | ¥35,600 | Q46 separately needs 3 Proof of Passion retained for hand-in |
| Q47 | Power Rock ×8 | Invincible Mini | ¥40,000 | Buy after unlock and show/hand in for Q47 before accepting Q51 |
| Q62 | Orichalcum ×4 | Triumph | ¥56,000 | Q62 separately needs 1 Orichalcum retained for hand-in |
| Q63 | Golden Chains ×4 | Black Targe | ¥58,800 | Q63 separately needs 3 Golden Chains retained for hand-in |
| Q66 | Bloody Hide ×8 | Vidar's Boots | ¥45,200 | Buy after unlock; trade to apprentice for Animal Slippers before Q66 hand-in |

**Conditional shared-material planning totals** (only if the quest hand-in consumes its retained item and the Daidara sale consumes the sold quantity):
- Silver Lump: 1 for Q33 + 4 for Type-98 Gunto = **5 total** if both uses are desired.
- Proof of Passion: 3 for Q46 + 6 for Divine Blouse = **9 total** if both uses are desired.
- Orichalcum: 1 for Q62 + 4 for Triumph = **5 total** if both uses are desired.
- Golden Chains: 3 for Q63 + 4 for Black Targe = **7 total** if both uses are desired.

These totals are dependency calculations, not verified guaranteed drop counts or a claim that all four pieces of equipment are mandatory. Keep quest-retained quantities separate from Daidara sale quantities so the player is not instructed to sell a quest hand-in item.

**Thick Hide conflict resolution:** the registered equipment table explicitly gives Persona 4 = 10 and Persona 4 Golden = 5 for Hard Boots. This strongly supports five as the correct Golden unlock threshold and explains why a ten-hide value can appear in cross-version references. hXcHector's ten-hide statement remains recorded as a conflicting guide claim; it is not silently deleted. RPG Site also says five hides and places the drop on Bathhouse 7F–8F, while the core record says 5F–8F and the Bathhouse encounter index does not list Dancing Hand on 8F. Keep encounter floor and item-drop floor separate.

**Culurium is not Tungsten:** Q44's Culurium is a rare requested drop from Steel Machine; the Daidara table separately lists Great Sword at ¥32,000 for Tungsten ×4. Do not map the quest's Culurium request to the Daidara Tungsten unlock.

**Gentleman's Tux:** no matching Gentleman's Tux entry appears in the currently accessible Daidara table. This strengthens the rare Golden chest route as the practical route already retained for Q37; it does not prove that no alternate source exists outside this table.

The full Daidara table contains many additional equipment/material pairs beyond the quest-linked rows above. It is now a source-level catalogue available for later extraction; the current crosswalk intentionally records only material dependencies that intersect the existing quest records. The page does not provide enemy/drop floors for every material, nor direct Switch confirmation.

### 10.2 Shiroku Pub: complete listed exchange table and shared inputs

The registered Shiroku Pub page now exposes a full exchange table. It lists 34 outputs: ten with default/unknown availability, six dated April 18, five May 1, five June 6, four July 11 and four October 6. A question mark in the source's availability column remains unknown; do not invent a stock date.

| Availability | Output | Required inputs |
|---|---|---|
| Default | Musashi Shinai | 8 Magatsu Xandrite + 8 Ryugu Stone |
| Unknown (?) | Spiked Bat | 5 Iolite |
| Unknown (?) | Skull Rod | 5 Fluorite + 1 Yazu Stone |
| Unknown (?) | Titanium Club | 1 Ryugu Stone |
| Unknown (?) | Beach Parasol | 5 Howlite + 1 Yazu Stone |
| Unknown (?) | Bass | 5 Meteorite + 2 Taisui Stone |
| Unknown (?) | Happy Maracas | 8 Magatsu Xandrite + 1 Mondo Stone |
| Unknown (?) | Bowling Pin | 5 Iolite + 1 Kingyou Stone |
| Unknown (?) | Titanium Wrench | 5 Buffalo Stone + 1 Takou Stone |
| Unknown (?) | Megaphone | 5 Sunstone + 1 Ryugu Stone |
| April 18 | Spring Boots | 8 Magatsu Xandrite + 1 Kaiou Stone |
| April 18 | Inline Skates | 5 Blue Quartz |
| April 18 | Loose Socks | 5 Blue Quartz + 1 Kingyou Stone |
| April 18 | Foot-Maces | 5 Blue Quartz + 2 Takou Stone |
| April 18 | Steel Slippers | 5 Milky Quartz + 1 Ryugu Stone |
| April 18 | Red-Leaf Gusoku | 5 Angelite + 1 Ryugu Stone |
| May 1 | Santa Fan | 8 Magatsu Xandrite + 1 Mondo Stone |
| May 1 | Festival Fan | 5 Smoky Quartz |
| May 1 | Flying Disc | 5 Smoky Quartz + 1 Kingyou Stone |
| May 1 | Duchess | 5 Lepidolite + 1 Ryugu Stone |
| May 1 | Tambourine | 5 Milky Quartz + 1 Taisui Stone |
| June 6 | Christmas Wreath | 8 Magatsu Xandrite + 1 Kaiou Stone |
| June 6 | Half-Sized Tatami | 5 Fluorite |
| June 6 | Bodyboard | 5 Lepidolite + 2 Gyosen Stone |
| June 6 | Bath Lid | 5 Howlite + 1 Ryugu Stone |
| June 6 | Big Cymbal | 5 Aurora Quartz + 2 Meguro Stone |
| July 11 | Animal Paw | 8 Magatsu Xandrite + 1 Mondo Stone |
| July 11 | Crab Claw | 5 Olive Stone + 2 Takou Stone |
| July 11 | Cute Assassin | 5 Lemon Quartz + 1 Ryugu Stone |
| July 11 | Reindeer Hoof | 5 Moonstone + 3 Taisui Stone |
| October 6 | Rubber Band Gun | 8 Magatsu Xandrite + 1 Kaiou Stone |
| October 6 | Frost Shot | 5 Rose Quartz + 2 Masuda Stone |
| October 6 | Water Gun | 5 Sphalerite + 1 Masuda Stone |
| October 6 | Machine Pistol | 5 Rainbow Quartz + 3 Yazu Stone |

**Q67 is now materially reconciled:** Animal Paw is explicitly listed as a Shiroku Pub exchange output available July 11, costing 8 Magatsu Xandrite + 1 Mondo Stone. Q67's quest route obtains the Mondo Stone by trading a Guardian to the Lady in White near the Shrine at night, then exchanges the Mondo Stone and eight Magatsu Xandrite at Shiroku Pub at night for Animal Paw. The Pub output is therefore available months before Q67's January request; July 11 is a shop-stock date, not the quest acceptance date. Animal Paw is the exchange output shown to Kashiwagi; RPG Site includes it in the reward summary while GameRiv/Final Weapon list Magical Armor only.

**Mondo Stone is a shared exchange input:** the table also lists Santa Fan (May 1) and Happy Maracas (availability unknown) with the same 8 Magatsu Xandrite + 1 Mondo Stone cost. A Mondo Stone obtained from a Guardian is therefore not automatically reserved for Animal Paw. If Q67 is a goal, do not spend that Mondo Stone on another output first. The table's availability field does not establish repeatability or unlimited purchase quantity.

**Magatsu Xandrite is shared across multiple Pub outputs:** Musashi Shinai, Happy Maracas, Spring Boots, Santa Fan, Christmas Wreath, Animal Paw and Rubber Band Gun all list eight. Q67's eight are a distinct spend requirement if the player also wants any of those other outputs.

**Ryugu Stone acquisition:** the same registered page says Akihiko accepts one insect per day, in a listed progression of five each of Tatsuhime Ladybug, Yaso Locust, Meiou Cricket, Inaba Jewel Beetle, Daimyo Grasshopper, Heike Stag Beetle and Genji Beetle. The first feeding of each new insect yields a Ryugu Stone; after the Genji Beetle stage, each five Genji Beetles fed yields another Ryugu Stone. This is an acquisition route for several Pub exchange recipes. Q15's Inaba Jewel Beetle and Genji Beetle fishing-bait requirements overlap with this insect-feeding sequence; exact extra bug quantities should be tracked as separate bait versus feeding uses, not assumed to be the same consumed item.

### 10.3 Guardian dependency status after Pub reconciliation

The Q15 River Guardian, Q60 Samegawa Guardian and Q67 Samegawa Guardian are strongly supported as the same fish under source-specific English naming: Q60 explicitly identifies the Samegawa River's Guardian and Q67 calls for a Samegawa Guardian. Keep River Guardian as a source-specific alias. Their current actions differ: Q15 trades a River Guardian for Sea Rod, Q60 presents/delivers a Guardian to Daidara for a weapon, and Q67 trades a Guardian for Mondo Stone. If all three actions consume the fish, the conditional plan would require three separate Guardian catches. This is not a verified total: consumption and repeatable catch conditions remain unresolved. Preserve all three edges and do not merge the names or claim one fish can satisfy multiple transactions.

### 10.4 Revised gap classification

- **Resolved at registered-source level:** Daidara's listed quest-linked equipment prices and material thresholds; Golden Hard Boots quantity (five); Pub's listed exchange outputs, inputs and dated stock markers; Animal Paw's July 11 availability and exact exchange cost.
- **Still a research gap:** item-drop enemy/floor conditions for materials without registered claim-level support; Q66 Jotun of Blood floor disagreement (Heaven 8F vs 8–9F); Q38 seedling yield; Guardian consumption/reuse/repeatability and Q60 weather/time conflict; Pub entries marked unknown availability; exact repeatability/stock limits; direct North American Switch confirmation.
- **Still a data-integration gap:** link the newly accessible Daidara rows to the quest-item nodes, calculate conditional shared-material totals, link the 34 Pub outputs to jewel/bug/Guardian acquisition routes, and preserve shop date versus purchase state.
- **Still a presentation gap:** surface these dependencies in the existing quest/inventory/shop experience without building a duplicate item catalogue or exposing spoilers outside the user's seven-day boundary.

## 11. Guardian and late quest route correction — 2026-12-05

The already-registered sources now allow a more exact route description and require several earlier provisional statements to be corrected.

- **Guardian identity:** Q60's registered Megami Tensei Wiki page calls the fish the Guardian of the Samegawa River; Q67's registered quest guide calls it a Samegawa Guardian; Q15's route calls it the River Guardian. Treat these as strongly supported source aliases for the same fish, while retaining each source's wording. The unresolved question is consumption/reuse, not whether the names refer to the same river fish.
- **Q67 Mondo Stone route:** the Guardian is traded to the Lady in White near the Shrine entrance at night for Mondo Stone. The player then takes Mondo Stone and eight Magatsu Xandrite to Shiroku Pub at night for Animal Paw. The Guardian is **not** traded at the Pub. The Pub table lists Animal Paw stock from July 11, with the exact eight-Xandrite + one-Mondo-Stone cost.
- **Q67 reward field:** RPG Site's quest summary lists Magical Armor and Animal Paw in its reward line, while GameRiv and Final Weapon list Magical Armor as the reward and describe Animal Paw as the acquired weapon shown to Kashiwagi. The working lifecycle is exchange output → show/hand-in action → Magical Armor reward; retain the RPG Site reward-column wording as a source conflict rather than silently treating the canonical field as settled.
- **Q60 fishing conditions:** RPG Site lists rainy days, December, snowy days or January nights; GameRiv reduces this to rainy day; the registered Megami Tensei Wiki quest page gives the Inaba Jewel Beetle bait and Samegawa River but states no weather restriction. This is a source disagreement, not evidence that any source's omitted conditions are false.
- **Q66 Bloody Hide source:** RPG Site identifies Jotun of Blood on Heaven 8F; GameRiv lists Heaven 8–9F. Both support eight Bloody Hides and the Daidara Vidar's Boots unlock. Keep the floor band disputed; the enemy itself is no longer an unknown.
- **Guardian planning quantity:** Q15 trades the River Guardian for Sea Rod; Q60 presents Samegawa Guardian to Daidara for Guardian weapon; Q67 trades Samegawa Guardian to the Lady in White for Mondo Stone. If all three actions consume the fish, a player pursuing all three needs three separate catches. Q60's “show” wording does not establish consumption, and repeatable catch conditions are not fully settled, so three is a conditional plan, not a verified mandatory total.


## Repository checkpoint

- Branch: `research/full-game-database-foundation`
- Audited HEAD before this document: `4bc4068b2192310c873dc4a66984f4af542f7017`
- Exact-head automatic Actions #2568 failed in the smoke-test step. Research phase does not authorize rerunning or repairing tests; retain the result as a known failure.
- This audit is documentation-only. No canonical data, application code, UI, tests, save structures, PRs, merge or deployment changed.

## 12. Mandatory quest availability and site visibility assessment — 2026-12-05

Quest availability, prerequisites and deadlines are now required parts of this audit, not optional metadata. This section links the item/acquisition work to the completed 69-quest review without duplicating the quest catalogue.

### 12.1 Current evidence and data inventory

The existing `data/daily-life.js` quest owner contains 69 records. All 69 have a dated entry, giver/location field and prerequisite-array slot. Thirty-nine have one or more explicit quest-ID prerequisites. Six have a structured deadline date (Q5, Q30, Q35, Q36, Q43 and Q52), and 43 have supplemental practical guidance objects.

These are implementation-presence counts, not research-completion counts:
- the date slot is a first-listed/working date, not a universally verified earliest acceptance date;
- the giver/location label may need more exact person/place detail;
- the prerequisite array captures quest-ID dependencies, not every story, dungeon, location, time, weather, stat or job gate;
- blank deadline fields do not prove that no deadline exists;
- the six deadline dates include conservative or disputed timing, not six confirmed hard expiries;
- the 26 quests without supplemental guidance still have core quest records and must be checked against those records rather than treated as blank.

### 12.2 Site visibility: existing support and missing coverage

The current Quest Journal in `index.html` already displays each visible quest's date, giver/location, objective, reward and explicit quest-ID prerequisites. It displays a deadline label when structured deadline guidance exists, and displays step-by-step practical instructions, caveats and a source link when a supplemental guidance object exists. Future quest details remain gated until the date and existing spoiler/encounter conditions are satisfied.

The Daily Plan displays potential request-board checks for the next seven days, clearly labelled as earliest listed dates rather than guaranteed appearances. It separately renders disputed acceptance-window checks where a structured acceptance date exists, and active accepted/collected quest steps.

The existing site is therefore a useful foundation, but the new requirement is not met yet. Availability conditions are not consistently represented as structured fields; non-quest gates often live in free-text notes or are missing. Deadline states are not explicit for all quests, and no blank deadline field should be shown to the player as “no deadline.” Practical steps and source/caveat coverage are 43/69, not 69/69. The future implementation should extend the existing quest presentation and relationships, not add a second catalogue.

### 12.3 Required end-state for each quest

A player must be able to find, within the existing site:
1. Earliest supported date to check/accept the quest, with uncertainty and any acceptance window.
2. Exact giver and location.
3. Quest prerequisites and separate story/dungeon/location/stat/job/time/weather gates.
4. Required items and quantities, with acquisition source and location.
5. Completion/hand-in steps and reward.
6. Last date to accept versus last date to complete, clearly distinguished.
7. Evidence/source, platform caveat and disputed or unknown details.

This requires a relationship map connecting quest → prerequisite/access gate → required item/quantity → acquisition source → hand-in → reward/deadline. Item shop-stock dates must remain separate from quest acceptance dates.

### 12.4 Research status

The item acquisition crosswalk remains partial. The 69-quest source review is complete as a review, but the claim-level availability audit is not: first-listed dates are not uniformly proven earliest acceptance dates; some giver/location labels and non-quest gates need refinement; deadline states and practical step/source coverage are incomplete. Continue only those targeted gaps using sources already registered in `SOURCES.md`. Do not repeat the 69-quest review, discover new sources, modify canonical data or UI, or close this audit prematurely.


## 13. Early quest item dependency crosswalk — Q1–15 (2026-12-05)

This batch reuses the existing core quest records and the already-registered RPG Site and GameRiv full quest guides. It records acquisition relationships, not a new item catalogue. All quantities are source-reported; no drop-rate, guaranteed-drop or direct Switch claim is added.

| Quest | Item / role | Quantity | Acquisition route and location | Lifecycle / dependency | Evidence caveat |
|---|---|---:|---|---|---|
| Q1 | No requested item; quiz task | 0 | Answer the two questions for the Funky Student, Classroom Building 3F | Reward is 3 Chest Keys | No item acquisition chain. |
| Q2 | No requested item; repeated interaction | 0 | Speak to the rooftop girl on three separate days | Rainy-day absence is a reported availability condition | Do not represent this as a farmable item route. |
| Q3 | Mori Ranmaru Shochu; requested pickup | 1 | Interact with the center table in Twisted Shopping District inside the TV World | Return to the Samegawa Flood Plain man; reward ¥4,000 | Fixed pickup route in both registered full guides; not a shop date. |
| Q4 | Angel Statue; requested enemy drop | 1 | Avenger Knight, Yukiko's Castle | Return to the timid female student in Classroom 2-2; reward 3 Chest Keys | GameRiv: 6–7F; RPG Site: around 7F; core record: 5–7F. Keep floor band source-specific. |
| Q5 | Demon Statue; requested enemy drop | 1 | Magical Magus, Yukiko's Castle | Return to the Shady Student, Classroom Building 2F; reward 3 Dokudami Tea | GameRiv: 6–7F; RPG Site: around 7F; core record: 5–7F. Keep separate from the Q5 acceptance/expiry conflict. |
| Q6 | Ritz Wire; requested enemy drop | 1 | Heat Balance, Yukiko's Castle | Return to the boy in Practice Building 1F; reward Olympic Tape | GameRiv: 6–7F; RPG Site: around 7F; core record: 5–7F. Q6 is also a prerequisite for Q33. |
| Q7 | Letter / ema; quest trigger, not a retained inventory item | 1 interaction | Accept the ema from the Fox at the Shrine; follow the student/report sequence | First Fox request; no consumable item hand-in is recorded | Do not add the ema as an inventory acquisition dependency. |
| Q8 | Meat Gum; requested hand-in | 1 | Receive from Chie | Give to the woman in the South Shopping District, then report to the Fox | Acquisition is a character handoff, not a shop purchase. |
| Q9 | Beef Skewer; requested hand-in | 1 | Souzai Daigaku | Feed the dog after the required earlier interactions and return/report through the Fox chain | Keep the multi-day dog progression separate from the single skewer acquisition. Rainy-day restriction is source-reported. |
| Q10 | Prize Sticker + Tankiriman Sticker; requested hand-ins | 1 each | Prize Sticker: Tanaka's Amazing Commodities. Tankiriman Sticker: Nanako | Give both to the boy at Samegawa Flood Plain and report to the Fox | Two distinct items and sources; do not collapse into one sticker record. |
| Q11 | Unfinished Model; multi-evening task object | 1 task | Complete the model for the man in North Shopping District across the required evenings | Report to the Fox after completion | The guide describes a task sequence, not an independently acquired drop or shop item. |
| Q12 | No item hand-in; dialogue/stat gate | 0 | Rooftop girl at school across the listed conversations | Requires the Fox chain to reach Q12; current record notes Understanding, Expression and Courage rank 3 | Keep stat prerequisites separate from quest-item requirements. |
| Q13 | Red Goldfish; requested hand-in | 1 | Catch through fishing or use the registered Tanaka offer dated June 5 | Give to the Samegawa Flood Plain man after the cat introduction sequence; later return/report | Tanaka stock date precedes the quest's sequential availability; stock date is not quest acceptance date. |
| Q14 | Round Wallet + Square Wallet; quest objects | 1 each, sequential | Round Wallet: bushes/sign by the riverbank stairs. Square Wallet: lamp post near the Shrine entrance in Shopping District North | Return the first wallet; after the giver rejects it, find and return the second | These are location pickups, not shop purchases. |

### Q15 fishing and bait dependency

Q15 requires two distinct fishing catches and a rod exchange:

1. Catch the River Guardian at Samegawa using Inaba Jewel Beetle bait caught at night.
2. Show the River Guardian to the old man at the riverbank to obtain the Sea Rod.
3. Catch the Sea Guardian at Shichiri Beach using Genji Beetle bait caught at night.

The quest also requires scooter access to Shichiri Beach. GameRiv says rainy days increase Guardian appearance frequency; RPG Site's high-level Fox summary does not establish an exclusive weather condition. Keep the rain note as a frequency modifier, not a hard access gate.

The two insect types also appear in the registered Shiroku/Akihiko insect-feeding route for Ryugu Stones. Treat fishing-bait use and insect-feeding use as separate dependency edges. Do not assume an insect used as bait can also be fed to Akihiko, or calculate a combined total, until consumption/reuse is established.

### Crosswalk outcome

This batch adds explicit acquisition relationships for the first item-bearing requests and confirms which Fox tasks are not item pickups. It does not resolve the Q4–6 floor disagreement, prove drop rates/repeatability, or establish direct North American Switch behavior. Continue with the remaining item-bearing records already identified in section 9.5; do not repeat this batch without new evidence.


## 14. Cat, school and early dungeon item crosswalk — Q16–22 (2026-12-05)

| Quest | Item / role | Quantity | Acquisition route | Lifecycle / dependency | Evidence caveat |
|---|---|---:|---|---|---|
| Q16 | Fitting Board; requested enemy drop | 1 | Laughing Table, Yukiko's Castle 6–7F | Return to Homely Student in Practice Building 2F; reward 5 Royal Jelly | RPG Site gives floors 6–7; GameRiv gives 6–7F; core note currently says 5–7F. Keep the core's broader range as a source discrepancy. |
| Q17 | Suspicious Pole; requested enemy drop | 1 | Trance Twins, Yukiko's Castle | Return to Ms. Sofue in Classroom Building 2F; reward 2 Pulsating Stone | RPG Site says around 4F; GameRiv says 3–5F; core note says 3–5F. |
| Q18 | Peach Seed; requested hand-in | 1 | Loot from dungeon treasure chests | Give to Avid Reader in South Shopping District; reward The Gentle Way | Sources describe chest loot, not a fixed floor or guaranteed chest. |
| Q19 | Tissues; distribution task supplies | One distribution task | Receive the tissues from the man in front of the Theatre, Okina City | Distribute around the plaza and report back for ¥5,000 | Scooter access to Okina is a separate gate. Do not model the tissues as a quest reward or ordinary shop item. |
| Q20 | Fish; cat-feeding input | At least one feeding; exact total not stated in these guides | Fish caught in the river or bought from Tanaka's Amazing Commodities | Feed the cat at Samegawa Flood Plain and return to the Avid Reader; Q18 prerequisite | Do not infer a fixed number from the short guide instruction. |
| Q21 | Fish; repeated cat-feeding input | Repeated feeds; count disputed | River fishing or Tanaka's Amazing Commodities | Feed the cat after Q20; reward label conflicts: Antibiotic Gel vs Heal Jelly | GameRiv gives seven feeds for Q21; RPG Site only says feed the cat. Keep reward and count source-specific. |
| Q22 | Fish; repeated cat-feeding input | Count disputed | River fishing or Tanaka's Amazing Commodities; Guardian fish may reduce feed count in GameRiv's description | Feed the cat after Q21; reward Soma | RPG Site says seven feeds for Q22; GameRiv says 19 fish, reduced to 4–5 when Guardian fish are used. Do not collapse these into a single count. |

### Shared fish and Guardian dependency

Q20–22 create a multi-stage fish demand, while Q15, Q60 and Q67 also involve Guardian fish for other purposes. The current sources do not prove whether a Guardian used for feeding, showing or exchange is consumed, reusable, or obtainable in a repeatable quantity under all relevant conditions. Keep these as separate conditional dependency edges; do not calculate a single mandatory total or assume one catch satisfies multiple quests.

Tanaka's dated offer and fishing are alternative acquisition routes where the guides state them. A Tanaka stock date is not the quest acceptance date. Do not infer unlimited stock or repeatability from the existence of an offer.

### Crosswalk outcome

Q16–22 now have item roles and acquisition sources represented in the research notes. The unresolved floor and cat-count/reward conflicts remain open. No canonical data, item model or UI was changed.


## 15. Remaining quest-item dependency crosswalk and item-role closure — Q32–69 (2026-12-05)

This final crosswalk batch fills the material gaps left by sections 8–14. It reuses the existing core quest objectives and registered full guides, Daidara table, Shiroku Pub table and existing dungeon references. It is not a new item catalogue. “No item” means the quest is a quiz, dialogue, multi-location interaction or other task, not an omitted acquisition record.

| Quest | Required item / task | Quantity / role | Acquisition and lifecycle | Remaining evidence caveat |
|---|---|---:|---|---|
| Q32 | Inaba Trout | 1 requested fish | Catch through fishing or use the Tanaka's Amazing Commodities offer dated June 5; hand to Daidara | Tanaka stock date is distinct from Q32's June 14 availability; exact stock quantity/repeatability not established |
| Q33 | Silver Lump | 1 retained for hand-in; separate 4 sold to Daidara for Type-98 Gunto | Silver Dice, Marukyu Striptease; RPG Site says 8–10F, GameRiv 7–10F. Complete Q6, receive quest, retain one Lump for hand-in. Four additional Lumps are a separate optional equipment-unlock spend | Do not instruct player to sell the quest hand-in Lump. Drop rate/repeatability and exact floor disagreement remain |
| Q34 | Thick Hide → Hard Boots | 5 sold to unlock; 1 purchased pair | Dancing Hand, Steamy Bathhouse; sell five Golden hides to Daidara, buy Hard Boots, hand to Avid Reader | Golden table distinguishes P4 ×10 from Golden ×5. Floor evidence differs; keep encounter index separate from item-drop floor |
| Q35 | Flower Brooch | 1 requested drop | Soul Dancer, Marukyu Striptease 1–3F; return to the young girl at Samegawa Riverbank | Before-Nov-17 completion warning; no direct Switch drop-rate evidence |
| Q36 | Leaf Pochette | 1 requested drop | Blind Cupid, Void Quest 3–4F; return to same girl after Q35 | Before-Nov-17 completion warning; no direct Switch drop-rate evidence |
| Q37 | Gentleman's Tux | 1 equipment item | Rare/locked golden chest in Yukiko's Castle; show to woman in Okina | Alternate Daidara purchase claims are weaker; no matching Tux row in the re-opened Daidara table |
| Q38 | Barrier Corn seedling → Tetracorn + Makaracorn | Seedling count/yield unresolved; 1 of each required crop | Buy seedling from Junes housewife, plant at Dojima Residence after garden access, harvest both corn types and deliver to Daidara; Q32 prerequisite | Guide growth estimates and exact seed count/yield are not proven; do not convert “about 8 days / 7 with book” into a guaranteed timer |
| Q39 | Eternal Lamp | 1 requested drop | Amenti Raven, Void Quest 3–4F in GameRiv; RPG Site lists nearby floor alternatives; return to Samegawa Flood Plain old man | Keep floor claims source-specific |
| Q40 | Fashionable Dishes | 3 requested materials | Sky Balance, Marukyu Striptease 9–10F; retain all three for Avid Reader; Q34 prerequisite | Materials can be sold to Daidara accidentally; QuestCompendium's conflicting alternate route remains excluded |
| Q41 | No item; information relay | 0 | Ask Ms. Sofue about the movie/object, then report to the Okina Theatre-area giver | AstraVoy/Final Weapon Aug 9 + Q34 claim conflicts with RPG Site/GameRiv Sep 2 and no listed prerequisite |
| Q42 | No item; quiz | 0 | Answer Funky Student's questions; Q1 prerequisite | No acquisition chain |
| Q43 | No item; twin interaction | 0 | Visit the other twin and report back; Q30 prerequisite | Completion cutoff before Nov 17; no item acquisition chain |
| Q44 | Culurium | 1 rare requested drop | Steel Machine, Void Quest; RPG Site says 9–10F, GameRiv 9–10F, other registered claims include nearby floors; Q17 prerequisite | Do not confuse Culurium with Tungsten used for Daidara's Great Sword |
| Q45 | No item; quiz | 0 | Answer Avid Reader's literary questions; Q40 prerequisite | No acquisition chain |
| Q46 | Proof of Passion | 3 retained quest items; separate 6 sold to unlock Divine Blouse | Furious Gigas, Secret Laboratory B4; retain three for Practice Building 2F student. Six additional units are the Daidara sale threshold for Divine Blouse | Conditional total is nine only if both goals are pursued and each use consumes its material |
| Q47 | Power Rock → Invincible Mini | 8 sold to unlock; 1 purchased Mini | Power Castle, Secret Laboratory; sell eight to Daidara, buy Mini and hand/show to Okina woman | Finish Q47 before accepting Q51; Q51 changes the Power Castle drop state. Date and reward-label conflicts remain |
| Q48 | Crystal Ball | 1 requested drop | Constancy Relic, Secret Laboratory B1–2F; return to Ms. Nakayama | Oct 8 vs Oct 12 date conflict |
| Q49 | Training Shell | 1 requested drop | Wicked Turret, Secret Laboratory B7–8F; return to Principal | Oct 8 vs Oct 12 date conflict |
| Q50 | High-Speed Gear | 1 requested drop | Mach Wheel, Secret Laboratory B5–6F; return to Classroom Building 1F student | Oct 8 vs Oct 12 date conflict |
| Q51 | Fine Coal | 1 requested drop | Power Castle, Secret Laboratory; Q24 prerequisite; return to North Shopping District old man | Complete Q47 first; accepting Q51 blocks Q47's Power Rock drop |
| Q52 | Branch Headband | 1 requested drop | Elegant Mother, Secret Laboratory B8; return to twin at Samegawa Riverbank | Q36 vs Q28 prerequisite conflict; before-Nov-17 completion cutoff; reward wording conflict |
| Q53 | No item; multi-location dialogue | 0 | Shopping District South ↔ Samegawa Riverbank conversation sequence; Q52 prerequisite | Do not inherit Q52's deadline |
| Q54 | Steak Skewer | 3 purchased feeding inputs | Souzai Daigaku; feed dog across separate days, then await return and report to Okina giver | “Consecutive” vs “successive” day wording and reported Understanding gate remain source-specific |
| Q55 | No item; quiz | 0 | Funky Student quiz; Q42 versus Q47 prerequisite conflict | Keep prerequisite disagreement; no acquisition chain |
| Q56 | Animal Guide | 1 requested drop | Prime Magus, Heaven 1–2F; give to male student in Classroom 2-2; RPG Site/GameRiv support Q2 prerequisite | Another registered/Vita-labelled guide lists Q1; December 8 Neoseeker mention is not first-availability proof |
| Q57 | Classy Lumber | 1 requested material; reward label is disputed | Angry Table, Heaven 5–7F; return to Homely Student, Practice Building 2F | Fire Signal vs Assault Signal wording remains disputed; no floor/drop-rate guarantee |
| Q58 | Old Ore | 1 requested drop | Revelation Pesce, Heaven; GameRiv lists 6–8F; return to Practice Building 1F boy | Q33 is stronger Golden prerequisite; Q19 comes from Vita-labelled references; preserve floor provenance |
| Q59 | Modest Lamp | 1 requested drop | Phantom Lord, Heaven; RPG Site lists 3–6F, GameRiv 5–6F; return to Samegawa Flood Plain old man | Floor disagreement remains |
| Q60 | Samegawa Guardian | 1 reported fish for Daidara | Catch at Samegawa using Inaba Jewel Beetle bait; present to Daidara | Weather/time/date requirements conflict; fish consumption and repeatability unresolved |
| Q61 | Five distinct fish | 5 different fish across 5 days | Feed the riverbank cat on five separate days after Q54; return to Okina giver | Exact fish roster, purchase/catch alternatives and availability/repeatability are not fully reconciled |
| Q62 | Orichalcum | 1 retained for quest; separate 4 sold for Triumph | Solemn Machine, Magatsu Mandala 6F; retain one for Ms. Sofue, optionally sell four more to unlock Triumph | Conditional combined total is five if both goals are pursued |
| Q63 | Golden Chains | 3 retained for quest; separate 4 sold for Black Targe | Minotaur II, Magatsu Mandala 6F red shadows; retain three for Ms. Nakayama, optionally sell four more to unlock Black Targe | Conditional combined total is seven if both goals are pursued |
| Q64 | No item; quiz | 0 | Answer Funky Student's question; Q55 prerequisite; reward is Soul Food ×3 | Uruguay is an answer, not an item requirement |
| Q65 | No item; quiz | 0 | Answer Ms. Kashiwagi's quiz | No acquisition chain |
| Q66 | Bloody Hide → Vidar's Boots → Animal Slippers | 8 hides; 1 purchased boots; 1 apprentice exchange output | Jotun of Blood, Heaven 8F per RPG Site / 8–9F per GameRiv; sell eight to Daidara, buy boots, trade to Practice Building 2F apprentice, hand slippers to Kashiwagi | Keep floor conflict; no drop rate/repeatability evidence |
| Q67 | Guardian → Mondo Stone → Animal Paw | 1 Guardian + 1 Mondo Stone + 8 Magatsu Xandrite; 1 Animal Paw output | Trade Guardian to Lady in White near Shrine at night for Mondo Stone; trade Mondo Stone + eight Magatsu Xandrite at Shiroku Pub at night for Animal Paw; show to Kashiwagi | RPG Site reward column also lists Animal Paw, while GameRiv/Final Weapon treat it as hand-in output and Magical Armor as reward; Guardian consumption/repeatability unresolved |
| Q68 | No item; quiz | 0 | Answer Kashiwagi's quiz after Q67 | Jan 18 vs Jan 19 date conflict |
| Q69 | No item; quiz | 0 | Answer Principal's quiz | No acquisition chain |

### Final item-chain disposition

- The crosswalk now represents every item-bearing quest route identified in the current registered full-guide sources and existing core quest records, including the material-sale equipment chains, fishing/bait, gardening, shop exchange and multi-day feeding tasks.
- Quests without item acquisition have been explicitly classified as quiz, dialogue, task-object or interaction cases in this crosswalk. They are not blank item records.
- Conditional shared-material totals are not mandatory completion totals. Keep retained quest items separate from Daidara sale quantities, and preserve uncertainty about item consumption, repeatability, drop rates and shop stock limits.
- The item crosswalk is research-complete enough for site relationship design, with the unresolved claims above carried forward as visible evidence limitations. No duplicate item catalogue, canonical data or UI has been created.

Sources reused: the already-registered RPG Site and GameRiv quest guides; registered Daidara and Shiroku Pub tables; existing registered enemy/floor references. No source discovery or source-register addition occurred.

## v0.8.31 integration checkpoint — 2026-12-06

The user authorized a bounded usability integration. The Inventory page now exposes the eight quest-linked Daidara material-sale unlocks already documented in this audit, with base prices and direct Quest Journal links. The table is collapsed by default and does not create an inventory checklist, alter save data or establish a second item catalogue. It distinguishes the sale quantity from the additional retained hand-in quantities for Q33, Q46, Q62 and Q63.

The 34 Shiroku Pub outputs are not surfaced as a separate catalogue; the quest-linked Q67 exchange chain already appears in the Inventory acquisition routes. The complete equipment catalogue, all shop/exchange routes and direct Switch verification remain out of scope for this small UI crosswalk. No source discovery or SOURCES.md change was made.


## 16. v0.8.31 connected exchange review — 2026-12-05

The remaining Shiroku Pub exchange relationships were reviewed against the existing quest-item dependency model and Inventory rendering.

- The registered Shiroku Pub source's 34 exchange outputs remain transcribed in this audit. Do not add all 34 as a second item catalogue or bulk-expand the Inventory page.
- The quest-relevant Guardian → Mondo Stone → Animal Paw chain is already represented in `questItemDependencies[67]`, including the eight Magatsu Xandrite input and the distinction between exchange output / hand-in and final quest reward. The existing Inventory “Quest-linked item acquisition routes” table renders those dependency rows when they are within the applicable reveal window.
- Keep the Q60 and Q67 Guardian uses distinct. Consumption, repeatability and whether a second fish is needed remain unresolved; never imply that one Guardian satisfies both routes.
- Pub stock markers, unknown availability rows, repeatability and quantity limits remain caveated in the source audit. The current integration is sufficient for the connected quest route; no standalone 34-row Pub catalogue is justified by the present gameplay need.
- The v0.8.31 Inventory crosswalk separately exposes the eight Daidara material-sale equipment unlocks. Retained quest hand-in quantities remain separate from additional sale quantities. No new source, canonical item database or inventory inference was introduced.



## 17. Permanent missables and practical logistics evidence map — 2026-12-06

This section connects the existing acquisition crosswalk to datebook missables, jobs, ordinary shops, Shiroku exchanges and Tanaka offers. It is a research map only; it does not add a second catalogue or change canonical data.

### Existing owner and evidence map

| Relationship | Existing owner/evidence | Status and unresolved edge |
|---|---|---|
| Permanent reward / one-time opportunity → date or trigger → last-safe action | Monthly datebooks' `missables`, book and event notes; core quest date/prerequisite/deadline fields; `QUEST_RESEARCH_AUDIT.md` | Useful selected reminders and known dependencies exist, but no exhaustive cross-domain missable/one-time reward register is established. Blank deadline fields and absent entries are not proof of no deadline. Keep acceptance cutoff, conservative completion target, hard expiry and trigger separate. |
| Job → unlock/stat gate → weekday/time/weather → shift | Six-job summary in `index.html`; datebook `jobShifts`; selected calendar/job research | Six jobs and selected stat/schedule examples are present. Full unlock/acceptance lifecycle, weather exceptions and date/platform reconciliation are partial. A candidate shift is not proof of accepted/completed work. |
| Shop → access/date stock → price/input → purchase | Existing datebook `shopStock`; registered Yomenaido, Shiroku Store, Croco Fur, Souzai and Daidara notes | Selected dates/prices and the Daidara equipment/material table exist. No complete ordinary-shop stock history. A listed item, dated stock, access, purchase and owned state remain separate. |
| Shiroku Pub → input items → exchange → output → repeatability | Registered 34-output Pub transcription; April 18 six-exchange audit; Q67 dependency | Selected inputs/outputs and stock markers are documented. Earliest access, full quantities, all stock windows and repeatability remain partial. Preserve April 19 bug trade versus April 20 jewel exchange. |
| Tanaka broadcast → date/offer bundle → item route → first acquisition | Selected datebook offer records and registered broadcast notes | Selected offers exist; no complete all-date bundle/price/first-acquisition history. Do not treat a missing offer row as proof of no broadcast or item availability. |
| Quest prerequisite → item acquisition → material sale/exchange → hand-in → reward | 69 core quest records; 43 supplemental guidance entries; this audit's sections 8–16 | Reuse the completed quest audit and crosswalk. Preserve Q47-before-Q51, Q24→Q51, Q32→Q38, Q54→Q61, Q66→Q67, Q60/Q67 Guardian reuse uncertainty, Q64 answer/reward mismatch and Q67 exchange-output/reward disagreement. |

### High-value dependency warnings

- Q47 must be fully completed and handed in before Q51 is accepted, based on the RPG Site-reported Power Rock drop lock. This is guide evidence, not Switch capture.
- Daidara unlock materials are sold to unlock equipment; the equipment purchase and any apprentice exchange are separate steps. Keep Q31, Q34, Q47 and Q66 roles/quantities distinct.
- Q60 and Q67 both require a Samegawa Guardian for different actions. Consumption, reuse and total quantity remain unknown; do not assume a single fish satisfies both.
- Q54's Steak Skewer/dog sequence precedes Q61's five-distinct-fish/five-day cat sequence. Keep visit/day wording and the stat gate source-scoped.
- Q67's Guardian → Mondo Stone → Animal Paw exchange is already represented in the existing dependency model and Inventory route. Do not add a duplicate Pub catalogue.

### Next evidence priorities

1. Cross-check datebook missables and existing quest deadlines to assemble a source-scoped list of permanent rewards and one-time opportunities, marking last-safe dates only where supported.
2. Reconcile job unlock, stat, schedule and weather claims across the six embedded job definitions and existing datebook shifts.
3. Reconcile dated stock/access/price evidence for ordinary shops and Tanaka without treating selected datebooks as exhaustive.
4. Resolve Shiroku access, stock and repeatability only where the registered source text supports it; keep the existing 34-output transcription as the source owner.
5. Keep unresolved claims and platform/build labels visible. No new sources, no direct North American Switch claim, no canonical data/UI/test/save changes.


## 18. Bounded permanent-reward and one-time-opportunity evidence pass — 2026-12-06

This is a source-scoped evidence register assembled from the existing quest audit, item dependency crosswalk, registered datebook/calendar owners and registered written guides. The explicit opportunity-bearing rows in the existing monthly datebooks have since been reconciled to their current owners in section 21. This register is still **not exhaustive of every possible permanent or one-time opportunity**; no omitted row or blank deadline is treated as proof that an opportunity is repeatable or has no expiry.

### Evidence register

| Opportunity / reward | Type | Dependency / last-safe action | Evidence status | Confidence boundary |
|---|---|---|---|---|
| Q47 Invincible Mini route | Quest reward + mutually exclusive item opportunity | Collect the eight Power Rocks, sell them to Daidara to unlock the Mini, purchase it and complete Q47 **before accepting Q51** | **Supported, source-scoped** | RPG Site reports Q51 acceptance blocks the Q47 Power Rock drop. This is guide evidence, not direct North American Switch capture. |
| Q51 Fine Coal route | Quest item / conflicting drop state | Do not accept Q51 until Q47's Power Rock collection, purchase and hand-in are complete | **Supported dependency; exact route remains source-scoped** | Reuses the Q47/Q51 conflict in the completed quest audit. |
| Q30 → Q35 → Q36 → Q52 → Q53 twin-request chain; Q43 separate Q30 branch | Quest chain with conservative completion target | Complete Q30, Q35, Q36, Q43 and Q52 by the conservative **Nov 16** target where sources say “before Nov 17”; do not transfer this target to Q53 | **Supported conservative target; hard expiry not independently established** | Keep quest availability, acceptance cutoff and completion target distinct. Reuse the completed 69-quest audit. |
| Q24 → Q51; Q32 → Q38; Q54 → Q61; Q66 → Q67 | Prerequisite / multi-stage acquisition dependencies | Preserve prerequisite order and the intermediate material, fish, shop and exchange steps; do not collapse them into a single reward or assume shared items are reusable | **Supported dependencies with conditional/unknown edges** | Q60/Q67 Guardian consumption and repeatability remain unknown; Q64 and Q67 reward-role conflicts remain open. |
| Daidara material-sale equipment unlocks (Q31, Q34, Q47, Q66 and other crosswalked routes) | Limited material threshold → shop unlock → purchase | Keep sale quantity, quest-retained quantity, equipment purchase and any later hand-in/exchange separate | **Supported as source-documented unlock chains; stock/repeatability varies or is unknown** | Not automatically a permanent reward or a missable. The registered Daidara table is guide-derived, not Switch capture. |
| Marie / December route checkpoint | Conditional route milestone and conservative planning target | Preserve the documented Dec 22 conservative Christmas-preservation target, Dec 23 route/transition disagreement and Dec 24 dungeon deadline as three different claims | **Conditional / source-conflicted** | Reuse the existing Marie/story readiness notes; no universal final usable slot or complete trigger/recoverability model is established. |
| Books and datebook one-time opportunities | Potential permanent reward / one-time trigger | Use the completed explicit-row owner crosswalk in section 21; pursue only newly evidenced source-specific gaps | **Explicit existing rows reconciled; global exhaustiveness unknown** | The 32-book owner and registered trigger rows are mapped, but this does not prove every possible one-time opportunity has been identified. |
| Job unlocks, shop access, Shiroku Pub exchanges and Tanaka offers | Access / stock / exchange opportunities, not automatically permanent rewards | Verify access date, stat gate, weekday/time/weather, offer date, stock quantity, exchange inputs and repeatability separately | **Partial / conditional / unknown by owner** | Selected examples exist; no complete all-date schedule, ordinary-shop stock history, Pub repeatability ledger or Tanaka first-acquisition history is established. |

### Classification rules retained

- **Permanent reward:** an outcome that remains obtainable once its documented conditions are met; do not use this label merely because an item is listed as a quest reward.
- **One-time trigger:** a unique event/interaction/offer opportunity; its trigger is distinct from the reward and from whether the player has already used it.
- **Limited stock:** a dated or quantity-limited offer; do not infer a permanent missable from a single dated stock note.
- **Quest deadline:** a source-stated acceptance or completion cutoff.
- **Conservative planning target:** an earlier safe date recommended to avoid route risk; not a confirmed hard expiry.
- **Confirmed hard expiry:** reserve this label for a source-supported cutoff that actually makes the opportunity unavailable.
- Each claim must retain **supported**, **source-conflicted**, **conditional** or **unknown** status, source identity, platform/build label and whether the source was directly accessible or represented only by an indexed excerpt.

### Explicit unresolved work

1. The explicit monthly datebook missables/books/triggers/deadline rows are reconciled in section 21. Do not repeat that pass; continue only claim-specific gaps where an already-registered source contains evidence not yet extracted.
2. Reconcile job schedules/weather/access against the six embedded job definitions and existing jobShifts; distinguish application, accepted job, eligible shift, completed shift and link activation.
3. Reconcile ordinary-shop dated stock/access/price notes without treating selected dates as complete stock history.
4. Keep the existing 34-output Shiroku Pub transcription as the source owner; resolve only specific access, dated stock and repeatability claims. Do not create a duplicate catalogue.
5. Reconcile Tanaka offer dates and item bundles against first-acquisition routes; selected broadcasts do not prove every offer or repeatability.
6. Keep Q60 and Q67 Guardian uses separate until consumption/reuse evidence is resolved.

No new sources were added. No canonical gameplay data, classifications, aggregates, app/UI, tests or save data changed.


## 19. Sayoko (Devil) Social Link answer research pointer — 2026-12-06

The registered Steam Community “Persona 4 Golden Social Links” guide includes a rank-by-rank Sayoko answer summary. The extracted preferred responses and their one stated Understanding 5 condition are recorded in PRACTICAL_GUIDE_RESEARCH_READINESS.md under “Sayoko (Devil) preferred-answer evidence”. The guide gives no numerical CP values; do not invent them. The structured data/social-progression.js owner remains unpopulated for Sayoko, so this is source research only. Platform/build is unspecified by the Steam page, and this is not direct North American Switch evidence. The separate one-versus-two Hospital Janitor shift activation conflict remains open.



## 20. Registered-source follow-up: books, shops, exchanges, Tanaka and Sayoko — 2026-12-06

This follow-up re-opened only sources already listed in SOURCES.md. It narrows several claims but does **not** complete the requested row-by-row monthly datebook reconciliation. No datebook rows, gameplay classifications, canonical data or aggregates were changed.

### Books and datebook opportunity interpretation

- The registered Golden-specific Central Shopping District / Yomenaido page states that **Golden books remain on sale after later books are added**. Its dated list gives stock-addition dates, not expiry dates. Therefore the Golden book rows currently represented by that source should not be labelled missable merely because a later book is added. This is distinct from the original Persona 4 stock rule printed on the same page; do not transfer that rule to Golden.
- The registered datebook records the Q18 / The Gentle Way book exchange from May 23 onward. May 23 is the request's availability start; the existing quest evidence says it can be completed later. Keep this quest-reward book separate from bookstore stock and from a one-time event reward.
- The shop source lists Golden Yomenaido additions through World Class Bugs on November 11. That supports no later addition in that particular table; it does not prove the store closes, that no other book source exists, or that every datebook book/event opportunity has been reconciled.
- **Disposition:** no Golden bookstore expiry has been established by these registered records. The datebook books and missables rows still require date-by-date reconciliation against quest, Social Link, event and item owners before a comprehensive opportunity index can be claimed.

### Ordinary shops and weather/access

- The registered Golden-specific Shiroku page lists a baseline set plus dated stock additions. It explicitly says Shiroku Store gives a 20% discount in bad weather and, in Golden, also during snow. This is a conditional price rule, not an access gate or a guarantee that a particular item is in stock.
- The page's Golden stock table lists April 18 additions (including Revival Bead, Stimulant, Goho-M, Vanish Ball, Firecracker, Ice Cube, Pinwheel and Ball Lightning), May 18 additions (including Ointment, Medical Kit, Royal Jelly, Dokudami Tea, Mouthwash and Sedative), June 5 additions (including San-zun Tama, Dry Ice, Yashichi and Tesla Coil) and August 13 additions (Antibiotic Gel, Macca Leaf and Balm of Life). Treat each date as a source-listed stock start, not a datebook expiry or proof of purchase.
- The registered Croco Fur page lists the Cleaning Uniform at ¥14,800 only after starting the Hospital Janitor job. Separate Vita and XBSX guide records disagree about whether June 11 or June 19 is the practical purchase date; preserve that platform/source conflict. The quest's mention of the uniform is not proof that it is already purchasable.
- The registered Yomenaido page's Golden-specific retention rule means book additions are cumulative, unlike the original Persona 4 stock replacement rule. Do not flatten those two game versions into one shop schedule.
- **Disposition:** ordinary-shop evidence remains partial but useful: stock start, access prerequisite, weather discount and price are distinct facts. No complete all-date inventory/access audit has been established.

### Shiroku Pub: access, inputs and repeatability

- The registered page says the Store becomes the Pub at night in Golden. Its exchange table lists 34 outputs with jewel inputs and stock markers; some rows have explicit dates (April 18, May 1, June 6, July 11 and later), while several early rows show ?. Do not convert ? into a date or a claim of unavailable stock.
- The same page documents Akihiko's insect-feeding sequence: one insect per day; each new insect type yields a Ryugu Stone the first time, and after the protagonist has introduced Genji Beetles, every five Genji Beetles fed yields another Ryugu Stone. This is evidence for a repeatable jewel-generation route, not proof that every Pub equipment exchange is unlimited or repeatable.
- The exchange table lists input quantities for each output. The page does not explicitly settle whether a given exchange can be repeated indefinitely, whether any stock limit applies, or whether all exchanges are accessible from the first Pub visit. Preserve the earlier distinction between the April 19 bug trade and the unresolved earliest jewel-based equipment exchange; do not use the fish-hook/bug interaction as proof of jewel exchange access.
- Q60 and Q67 still use a Samegawa Guardian in separate actions. The general exchange table does not answer Guardian consumption/reuse. Keep the required total unresolved.

### Tanaka's Amazing Commodities: selected offers versus complete first acquisition

- The registered Golden Tanaka table says the program occurs on Sundays and offers a choice of one of two sets per listed offer. It lists item bundles, quantities and prices for selected dates. The source's own calendar note explains the August 21 offer is listed for Monday August 22 because the TV cannot be used on Sunday; retain the date/weekday exception rather than normalizing it away.
- The table includes the June 5 Inaba Trout offer and September 11 Inaba Trout ×4 offer, matching existing item/quest route notes. These are alternative acquisition routes, not proof of how many fish the player owns or whether an offer was purchased. Other listed examples include June 5 Red Goldfish/Amber Seema, July 3 Peach Seeds/Soul Drops and October 2 Red Goldfish/Bait; retain each bundle's exact quantities and choice structure when citing it.
- The source's table does not establish that every omitted Sunday had no broadcast, that all items are exclusive to Tanaka, or that a particular item has no earlier/later first-acquisition route. The source is an English community-maintained, Japanese-guidebook-derived reference, not direct North American Switch capture.
- **Disposition:** keep the existing datebook offer rows as positive dated evidence. Do not call the Tanaka register complete or infer a missed purchase from an omitted row. A first-acquisition audit still requires comparing each item against shops, exchanges, drops, fishing, gardening and quest rewards.

### Sayoko cross-check status

- The already-registered Steam Community guide was directly reopened. It confirms the previously extracted rank response wording, including the Understanding 5 condition for Comfort her at Rank 4→5; it gives no numerical CP values. The page is English, posted June 13, 2020 and updated June 27, 2020; platform/build is not established by the page.
- The already-registered Neoseeker Sayoko page and Zoel Vita walkthrough were attempted again but remained inaccessible through the available page reader. The repository's existing Neoseeker indexed excerpt still says the Devil link starts on the first job day; Steam and Zoel say the Hospital Janitor job must be worked twice. No new independent readable answer table was obtained.
- **Disposition:** answer wording remains a single-readable-source extraction, not multi-source consensus. Keep CP values unknown, the Understanding 5 gate intact, the first-versus-second-shift activation disagreement open, and Zoel explicitly Vita-labelled. Do not claim direct North American Switch verification.

### Bounded datebook reconciliation status and next pass

The requested month-by-month row reconciliation is **not complete**. This pass checked existing source owners and selected positive datebook examples; it did not enumerate every monthly missables, books, one-time trigger, quest deadline, job shift or shop row. The next pass must enumerate those existing rows in place and reconcile each against its current quest/Social Link/item/event owner, recording one of: permanent reward, one-time trigger, limited stock, quest deadline, conservative target, confirmed hard expiry, conditional or unknown. Do not create a second catalogue, reopen closed monthly classifications, or treat missing/blank fields as negative evidence.

No new sources, canonical gameplay data, formal classifications, aggregates, app/UI, tests or save changes were added.


## 21. Monthly datebook permanent-opportunity reconciliation — 2026-12-06

This is a row-owner reconciliation of the existing datebook evidence, not a second catalogue. The review covered the central milestone/book owners in `index.html`, the early/May–November monthly calendar files, the late-game research datebook, the quest deadline owner in `data/daily-life.js`, and the existing quest/item crosswalks. It records the rows that actually carry opportunity, book, trigger or deadline meaning; ordinary daily candidate rows and empty fields are not promoted into opportunities.

### Datebook opportunity rows and existing owners

| Date / range | Existing datebook row | Existing owner and disposition |
|---|---|---|
| Apr 20 | Yomenaido new-stock update | Shop/book stock owner. A stock-addition date is not an expiry or proof of purchase. |
| Apr 25 | Temporary White Miso / pre-rescue cooking opportunity | Existing cooking/event and item owner. Rescue timing changes availability; preserve as a temporary item/event, not a permanent reward. |
| Apr 29 | Yukiko's Castle rescue deadline | Existing rescue milestone owner. This is a hard story deadline in the indexed datebook, not a quest cutoff. |
| May 23 | Q18 / The Gentle Way book exchange | Q18 quest owner and book reward owner. Availability begins May 23; this is not a book expiry. |
| May 29 | Witch Detective book and Strength-club outing | Existing `books` record + Strength Social Link/club route + invitation/event owner. Accepted May 28 call and Bathhouse clear are recorded gates. hXcHector's Kanji-rescue book gate conflicts with GameFAQs Vita/XBSX book guides; the separate Golden Calendar special-invite Kanji gate must not be substituted for a book requirement. |
| May 30–Jun 1 | Expired Milk fridge opportunity | Existing item/event owner. GameFAQs Activities (Vita) says May 30 only; Megami Tensei Wiki gives May 30–June 1. Keep the window disputed and separate from Witch Detective. |
| Jun 4 | Rescue deadline | Existing rescue milestone owner; not a quest deadline. |
| Jun 11–12 | Phone invitation trigger / conditional outing | Existing phone-invitation and event owners. Trigger date is disputed; the June 12 outing depends on accepting the call. Do not count trigger and outing as two independent free-time activities. |
| Jun 17 | Courage-gated one-time interaction | Existing monthly missables/event owner. Preserve the stat condition; the current record does not justify expanding it into an unconditional event. |
| Jul 9 | Rescue deadline | Existing rescue milestone owner. |
| Jul 15–17 | Bedroom phone trigger → group study → Poly-land | Existing phone invitation, Strength route and book owner. The July 15 bedroom interaction is the trigger; July 17 is the conditional event/reward. The allergy answer and club-rank gates retain source differences. |
| Jul 18 | Knowledge Rank 4 exam-preparation target | Existing stat/exam reward owner. It is a preparation target, not a book expiry or a quest deadline. |
| Aug 10 | O-Cha Way | Existing book owner + conditional sports invitation/club route. One-time reward is tied to the eligible invitation. |
| Aug 12 | Rescue deadline | Existing rescue milestone owner. |
| Aug 21 | Divine Way | Existing book owner + conditional festival invitation/relationship route. Do not treat it as a general bookstore stock date. |
| Aug 29 | Summer homework completion / conditional evening response | Existing homework and event owner. Keep the evening response conditional; it is not a universal extra activity slot. |
| Sep 17 | Multi-step information sequence | Existing story/progression owner. It unlocks the next dungeon; it is mandatory progression metadata, not an optional missable reward. |
| Sep 25 | Conditional special invitation | Existing invitation/event owner. Eligibility and actual prompt remain save-dependent. |
| Sep 27 | Q45 / Who Am I? book reward | Existing Q45 quest and book owner. The request must be accepted before its materials/answers are completed. Quest/datebook date disagreement remains in the quest audit. |
| Oct 5 | Rescue deadline | Existing rescue milestone owner. |
| Oct 13 | Q52 completion reminder and Tanaka offer | Q52 belongs to the existing quest dependency chain; the Tanaka bundles belong to the existing TV Shopping/item owner. The Tanaka entry is a one-of-two choice, one order per offer, not proof of acquisition or an exclusive first route. The Q52 reminder points to the Nov 16 conservative target. |
| Oct 21 | Fortune route/stat unlock reminder | Existing Fortune Social Link activation owner. Knowledge/Courage gates are unlock conditions, not an automatic appointment or deadline. |
| Oct 31 | Justice progression checkpoint; Q53 after Q52 | Existing Justice Social Link and Q53 quest owners. A progression checkpoint is not a confirmed hard expiry. |
| Nov 1 | Jester rank-6 checkpoint and final Yomenaido additions | Existing Jester Social Link owner and 32-book catalogue/shop owner. The Final Lesson and World-Class Bugs are the final dated bookstore additions in that source; purchase, ownership and reading remain separate. |
| Nov 16 | Q30, Q35, Q36, Q43 and Q52 completion target | Existing quest deadline guidance owner. Consulted full guides say complete before Nov 17; Nov 16 is the conservative target, not a proven universal hard expiry. Q53 is not included in the explicit cutoff list. |
| Nov 20 | Rescue deadline and Tanaka offer | Rescue owner and TV Shopping/item owner remain separate. The offer contains two bundles, only one may be ordered; no ownership is inferred. |
| Nov 22–23 | Invitation trigger and follow-up | Existing seasonal invitation/event owner. Accept/decline state controls the following day's optional event; keep this separate from an ordinary Social Link rank-up. |
| Dec 3 / 5 | Separate-save reminders | Existing route/save decision safeguards. These are not ordinary free-time activities or collectible rewards. |
| Dec 7 | One-time social-progression branch | Existing Social Link/progression owner; exact identity and dialogue remain spoiler-gated. Trigger, eligibility and completion are distinct. |
| Dec 8 | Dungeon-access / calendar-transition reminder | Existing story progression and rescue planning owner. Clearing immediately advances the calendar; preserve the Dec 22 conservative target and Dec 24 absolute deadline separately. |
| Dec 22 | Christmas-event conservative clear target | Existing Marie/route planning owner. This is not the absolute rescue deadline. |
| Dec 23 | Invitation trigger and early-clear destination conflict | Existing seasonal invitation and route owners. Invitation trigger, Marie prerequisite, destination date and Dec 22 conservative target are separate claims. |
| Dec 24 | Absolute rescue deadline | Existing rescue milestone owner. Do not merge with Dec 22 recommendation or Dec 23 route conflict. |
| Dec 26 | Story transition before fixed skipped dates | Existing calendar/story owner. Not a separate optional missable. |
| Jan 2 | Margaret Velvet Room prompt | Existing Aeon/Velvet Room progression owner. Save-dependent trigger, not proof the later route is already unlocked. |
| Jan 10 | Q60–64 availability and crane-game doll window | Existing quest owners and item acquisition owner. Quest availability and item collection are separate; the doll window is listed through Feb 5. |
| Jan 23 | Q69 availability | Existing quest owner. Unlock date, not proof of prerequisites or completion. |
| Feb 5 | Marie/Aeon planning target | Existing Aeon route owner. Source wording differs on the exact deadline; keep it conditional, not a universal hard expiry. |
| Feb 13 | One-day route access window | Existing story/event owner. Conditional on route prerequisites; do not expand beyond the source-supported date. |
| Feb 14 | Valentine's event / exam results | Existing event and exam owners. Relationship/choice state remains save-dependent. |
| Mar 20 | Final playable-day save/route reminder | Existing story/save owner. Keep route details spoiler-gated; do not create a generic collectible missable. |

### Book catalogue reconciliation

The central 32-book list in `index.html` is the acquisition owner; monthly datebook rows are reminders or dated stock/event pointers, not separate book records.

- Quest rewards remain attached to their quest owners: The Gentle Way (Q18), The Punk's Way (Q20), Guide to Pests (Q34), Picross Rules! (Q40), and Who Am I? (Q45). Their datebook entries do not create independent shop expiry dates.
- Event books remain attached to their invitation/event and Social Link route owners: Witch Detective (May 29), Poly-land (July 17), O-Cha Way (Aug 10), and Divine Way (Aug 21). Their eligibility and trigger stages must remain visible.
- Dated bookstore stock remains attached to Yomenaido. The registered Golden-specific rule says books remain on sale after later additions; dated rows are stock starts, not expiry dates. The final dated additions in the registered 32-book index are Nov 1. Reading already-owned books remains possible later where time is available.
- The remaining dated stock/book rows (including the June, July, August, September and October additions) are catalogue additions or quest/event reward pointers. They are not confirmed one-time expiries merely because a date appears in the datebook.
- Farewell to Man retains the Oct 9 Vita item-list / Oct 10 Golden item-page / Oct 12 XBSX Books-index conflict. Keep the existing platform labels; do not normalize to one Switch date.
- Q18's May 23 date is availability start, not an expiry. The May 29 Witch Detective Kanji requirement remains disputed as described above.

### Quest deadline owner reconciliation

The only explicit `questDeadlineGuidance` records in `data/daily-life.js` are:

- **Q5:** disputed July 26 acceptance availability versus an Aug 31 completion instruction. These may describe different lifecycle stages; no universal expiry is confirmed.
- **Q30, Q35, Q36, Q43 and Q52:** Nov 16 conservative completion target, based on “before Nov 17” guide language. The Golden quest page gives later availability for some records; preserve acceptance, completion and recommended target as separate concepts.
- **Q53:** not included in the explicit before-Nov-17 completion list. Its availability follows Q52; do not transfer Q52's cutoff automatically.
- **All other quest rows:** the consulted quest guides do not state a cutoff unless separately called out in their individual notes. “No cutoff stated” is not proof that none exists.
- Rescue deadlines (Jun 4, Jul 9, Aug 12, Oct 5, Nov 20 and Dec 24) belong to the rescue milestone owner, not the numbered quest deadline map.

### Specific unresolved registered-source gaps retained

- **Sayoko:** Steam answer extraction remains single-readable-source evidence; Neoseeker and Zoel Vita pages remain inaccessible. The first- versus second-Hospital-Janitor-shift activation conflict remains unresolved; no CP values or direct North American Switch claim.
- **Jobs/weather/access:** six job types and selected candidate shifts are already recorded. A candidate is not job application, acceptance or completed work. Full access, schedule exceptions, weather, stat gates and story restrictions are not uniformly reconciled.
- **Ordinary-shop stock:** selected Yomenaido, Shiroku Store, Croco Fur, Souzai Daigaku and Daidara rows exist. Golden book stock is cumulative; Shiroku's 20% bad-weather discount (including snow) is a price rule, not an access gate. No exhaustive dated ordinary-shop inventory is established.
- **Shiroku Pub:** reuse the existing 34-output table. Akihiko's repeatable Genji Beetle → Ryugu Stone route proves renewable jewel acquisition, not unlimited repeatability of each Pub equipment exchange. Unknown (?) stock dates remain unknown.
- **Tanaka:** selected offers document two choices and one order per offer. Omitted Sundays do not prove no broadcast; a listed offer does not prove first acquisition or exclusivity. First-acquisition comparison against shops, drops, fishing, gardening, exchanges and quest rewards remains incomplete.
- **Q60/Q67 Guardian:** Q60 presents a Guardian to Daidara; Q67 trades a Guardian to the Lady in White for Mondo Stone, then exchanges it plus eight Magatsu Xandrite at the Pub for Animal Paw. The same named fish in separate actions does not prove one catch can be reused or establish a total catch count. Keep the two dependencies separate.

### Disposition

This pass reconciles the explicit reminder and opportunity rows to their existing owners and narrows several interpretations. It does **not** establish an exhaustive all-date permanent-opportunity catalogue, complete shop/broadcast history, or direct North American Switch verification. No monthly closure is reopened; no gameplay data, classifications, aggregates, app/UI, tests or save changes are authorized or made.


### Full existing 32-book owner crosswalk

The existing `index.html` `books` array contains 32 book records. This table names the records without creating a second book catalogue; the existing array remains the source of book metadata.

| Datebook/catalogue date | Existing book record(s) | Owner classification |
|---|---|---|
| Apr 20 | The Lovely Man; Expert Study Methods; Beginner Fishing; The Ramen Way* | Yomenaido stock for the first three. The Ramen Way is an Aiya eight-visit unlock with no fixed release date indexed (*Apr 20 is the array's placeholder date, not a sourced expiry*). |
| May 6 | Off Today; Office Work Manual | Yomenaido stock; Off Today retains the May 5–6 source-date disagreement. |
| May 23 | The Gentle Way | Q18 quest reward; Peach Seed hand-in. |
| May 29 | Witch Detective | Conditional Strength-club event reward; May 28 accepted-call and Bathhouse-clear prerequisites; Kanji book-gate conflict retained. |
| Jun 1 | English Made Easy; Easy Origami | Yomenaido stock; work-efficiency books. |
| Jun 3 | The Punk's Way | Q20 quest reward, after Q18. |
| Jun 11 | Forever Macho; 100 Ghost Stories; Catching Bugs | Yomenaido stock; Forever Macho retains the original-P4 June 1 versus Golden June 11 distinction. |
| Jun 28 | Short on Cash; Expert Fishing | Yomenaido stock. |
| Jul 3 | Guide to Pests | Q34 quest reward, after Q20. |
| Jul 15 | Man of History; Home Gardening | Yomenaido stock. |
| Jul 17 | Poly-land | Conditional Strength invitation/group-study reward; July 15 trigger and route gates apply. |
| Aug 4 | Changing Careers; Hyperspeed Reading | Yomenaido stock; reading-efficiency unlock. |
| Aug 10 | The O-Cha Way | Conditional sports invitation reward; club/rank gates differ. |
| Aug 11 | Picross Rules! | Q40 quest reward, after Q34. |
| Aug 21 | The Divine Way | Conditional festival invitation reward; relationship/rank gate. |
| Aug 24 | Man-God; Food Fight! | Yomenaido stock. |
| Sep 20 | Sensei's Friends | Yomenaido stock. |
| Sep 26 | Who Am I? | Q45 quest reward; prior book-quest chain applies. |
| Oct 12 | Farewell to Man | Yomenaido stock date disputed: Oct 9 Vita item list, Oct 10 Golden item page, Oct 12 XBSX Books index. |
| Nov 1 | The Final Lesson; World-Class Bugs | Final dated Yomenaido additions in the registered 32-book index; additions do not remove earlier Golden stock. |

**Interpretation:** 32 records does not mean 32 independently missable opportunities. Quest rewards, event rewards, dated shop stock, stat/work books and an activity-unlock book have different owners and conditions. Book purchase, ownership and reading are separate states. Do not infer any of them from the datebook reminder alone.

### Explicit one-time trigger rows retained by their existing event owners

The existing monthly `invitationTriggers` and `phoneInvitations` fields include these source-indexed trigger/follow-up pairs:

- **May:** May 28 accepted Strength phone call → May 29 Witch Detective outing/reward.
- **June:** June 11 invitation trigger (date disputed) → June 12 conditional outing; June 17 Courage-gated one-time interaction.
- **July:** July 15 bedroom/phone trigger → July 17 group study and Poly-land.
- **August:** Aug 3 Moon phone invitation; Aug 5 conditional daytime invitation; Aug 8 follow-up to an earlier accepted call; Aug 21 festival invitation; Aug 23 homework decision; Aug 26 Chariot phone invitation; Aug 28 Lovers phone invitation.
- **October:** Oct 2 conditional special Sunday invitation; Oct 15 phone invitation → Oct 16 group-study follow-up; Oct 23 regular invitation.
- **November:** Nov 22 room-entry invitation trigger → Nov 23 follow-up.
- **December–February:** Dec 23 Christmas Eve invitation prompt; Jan 1 New Year date invitations; Feb 13 versus Feb 14 Valentine's invitation trigger conflict. Seasonal invitations are not ordinary phone calls or additional guaranteed free-time slots.

These are trigger records, not proof that the user meets the save-specific relationship, rank, route or acceptance conditions. Optional hangouts and event scenes remain metadata-only.



## 22. Targeted registered-source reinspection — 2026-12-06

This follow-up re-opened only English-language sources already listed in SOURCES.md. It does not restart the monthly datebook reconciliation, the 32-book crosswalk or the 69-quest audit. Findings are attached to existing owners; no second catalogue or global completeness claim is created.

### Sayoko answers and Hospital Janitor activation

- The registered Steam Community Social Links guide remains readable in the current page capture, but the page now displays a notice that the community item was removed. Its body still provides preferred response wording for the Devil link's rank sequence, including the Understanding Rank 5 conditional response; it supplies no numerical CP values. Treat it as a captured user-guide source, not direct game evidence.
- The already-registered TenSquare3 GameFAQs rank-up guide is explicitly labelled **XBSX**. Its Devil section adds a partial structured response/CP table. Examples include 10 CP for “For the money,” 5 CP for “I do,” and the Understanding Rank 5 “Comfort her” response at 15 CP versus 5 CP for “Cheer her up.” The page omits or leaves blank several rank sections, and its rank-row layout does not provide a complete, safely alignable second copy of the Steam answer list. This is partial corroboration, not a complete 1–10 cross-check. Preserve the XBSX label and do not convert its values into Switch-confirmed data.
- Activation evidence now contains three distinct source claims: Neoseeker's indexed Sayoko page says the link starts on the first job day; Steam and Zoel's Vita guide say two Hospital Janitor shifts; TenSquare3's XBSX guide says three separate work occasions. The Neoseeker page and Zoel's Vita page remain inaccessible to direct page retrieval in this pass. Do not choose a shift count. Keep job posting, application/acceptance, each completed shift and Social Link activation as separate states.
- The XBSX availability table also lists Devil Social Link availability on Wednesday, Friday and Saturday, while the Steam guide gives Wednesday, Thursday and Friday. These are post-activation Social Link schedule claims, not the Hospital Janitor job's Wednesday–Friday shift schedule; preserve the separate schedule disagreement.

### Job, weather and access lifecycle

- The registered RPG Site Golden job guide explicitly describes the Town Bulletin Board application step, the April 23 general job opening, and the May 25 Hospital Janitor opening with Diligence Rank 3, Wednesday–Friday nights, bus access to the hospital and Courage gain. Its Daycare Assistant entry specifies Monday/Friday/Saturday afternoons and no rainy-day work; its Hospital Janitor entry does not itself state a rainy-day prohibition.
- The registered Megami Tensei Wiki job table separately identifies Golden bus-stop access for Hospital Janitor and Tutor, night-job permission to leave home when Dojima is home, and the Pub Dishwasher's Understanding Rank 2 gate / weather-linked bonus. The English guide disagreement over the Pub Dishwasher gate and pay remains unresolved. The XBSX and Steam Devil-link schedule claims above must not be used as a substitute for job-shift rules.
- Rain restrictions remain distinct by lifecycle: Daycare's rainy-day shift prohibition is repeatedly stated; Steam says the Devil link cannot be started on rainy days, but this does not establish that the Hospital Janitor shift itself is unavailable in rain. No registered English source inspected here resolves that job-versus-link weather question or proves the full application → accepted job → eligible shift → completed shift → link activation state machine for every job.

### Ordinary-shop stock and access

- Reinspection of the registered Croco Fur/Okina page confirms a concrete clothing-stock list: Tsukesage and Agent Set are default; other outfit rows have dated availability (including June 19, July 12, August 22/24, September 12, October 12 and November 7). Cleaning Uniform is gated by starting the Hospital Janitor job; Ceremonial Kimono and Detective Costume have Social Link-rank gates. The page does not provide a full daily opening/access calendar or evidence that every dated item is available on every platform/build.
- The existing Shiroku Store page gives default and dated consumable stock, plus a 20% bad-weather discount (including snow in Golden). The Central Shopping District page lists daily Souzai Daigaku stock, Monday vending-machine restocks and Aiya's weekday/rainy-afternoon menu. The Daidara page says the shop remains open at night, gives a bad-weather discount and unlocks equipment through cumulative material sales. These are useful shop-specific rules, not a complete date-aware inventory of all shops or a record of player purchases.
- Keep all such entries as guide-derived English community-wiki evidence with platform/build unspecified or guidebook-derived lineage where already recorded. No direct North American Switch stock snapshot was found.

### Shiroku Pub exchange repeatability

- The registered Shiroku Pub page confirms that Akihiko accepts one insect per day; the first feeding of each new insect type yields a Ryugu Stone, and after the Genji Beetle stage he yields another Ryugu Stone for every five Genji Beetles. This is a renewable Ryugu Stone route only.
- The same page lists the 34 equipment-exchange outputs and their jewel inputs; many availability dates are shown as unknown (“?”). It does not say whether every individual equipment exchange can be repeated, whether outputs are one-time, or whether a particular output is quantity-limited. Do not generalize the renewable Ryugu Stone route to the 34 equipment exchanges.

### Tanaka first-acquisition routes

- The registered Golden Tanaka table confirms two selectable sets per listed offer, one set purchasable per offer, and the Sunday–Tuesday broadcast window. Its dates and bundles describe offers, not an exhaustive first-acquisition route for every included item.
- Specific existing crosswalk examples show that a Tanaka offer need not be the only acquisition route: Inaba Trout in the June 5 offer can also be caught; Ryugu Stone appears in Tanaka offers but can also be obtained repeatedly through Akihiko's five-Genji-Beetle reward. These examples do not establish alternative first-acquisition routes for every item in every offer. Keep the full Tanaka first-acquisition/exclusivity question open rather than inferring exclusivity from an offer table.

### Q60 / Q67 Guardian consumption and reuse

- The registered Golden Q60 page says to catch Samegawa's Guardian with Inaba Jewel Beetle bait and show it to Daidara for the Guardian weapon. The Steam All Quests guide specifies a rainy day for Q60. The Q67 entry in that same Steam guide says to trade one Guardian to the Shrine Maiden at night for a Mondo Stone, then exchange the Mondo Stone plus eight Magatsu Xandrite at Shiroku Pub for Animal Paw.
- These sources establish two separate actions and a one-Guardian input for the Q67 Shrine exchange. They do **not** state whether showing the Q60 fish to Daidara consumes it, returns it, or leaves the same catch available for Q67. They also do not establish whether the fish can be reused for the Cat quest, or the total number of catches needed across all active requests. Keep consumption, retention, reuse and catch-count semantics **unknown**.

### Remaining disposition

The targeted reinspection adds partial Sayoko CP corroboration and a third activation claim, specific Croco Fur stock/access gates, and clearer source-backed examples for renewable Ryugu Stone and the Q60/Q67 item sequence. It does not close the job/weather lifecycle, complete ordinary-shop inventory, per-exchange Pub repeatability, Tanaka first-acquisition coverage or Guardian reuse. No source discovery, gameplay data, classifications, aggregates, UI, tests, save changes, merge or deployment occurred.
