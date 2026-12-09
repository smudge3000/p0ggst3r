# Game data provenance

## Quest availability evidence handling — current user-directed pass (2026-12-05)

For the current availability/dependency audit, use only the English-language sources already registered in this file; do not discover or add sources. The 2026-12-05 source-policy expansion remains historical context, but this task's narrower instruction governs the present pass.

For each of the 69 quests, distinguish:
- first-supported acceptance/availability date from a later walkthrough mention;
- quest-giver location from the location where an item is acquired or handed in;
- quest-ID prerequisites from story, dungeon, location, stat/job, time and weather gates;
- last date to accept from last date to complete;
- hard expiry from a conservative planning target or disputed source window;
- item/shop stock date from quest availability.

Preserve source-specific dates and wording, platform/build labels, source-family lineage, direct-access limitations and unresolved disagreements. A blank field or silent source is not proof of no deadline or no access condition. The site-facing research must retain evidence and uncertainty rather than flattening conflicting claims into a single unsupported answer.


Inaba Log is an unofficial fan-made Persona 4 Golden companion. Data entries are factual game mechanics, short answer labels, and independently summarized activity descriptions; no guide prose or artwork is imported. External sites may reveal future story events.

## Quest-research source policy update — 2026-12-05

The user authorized a controlled expansion for the 69-quest audit. New English-language written sources are now eligible, including independent walkthroughs, community-maintained wikis/reference databases, user-contributed guides and platform-specific written guides. The previous “already-registered sources only” restriction is superseded for quest research only.

Videos, streams, creator playthroughs and video-derived claims remain excluded. Raw Japanese-language sources remain excluded. English-language secondary pages that translate or derive from Japanese guidebooks may be used only as explicitly labelled derivative evidence; do not count pages from the same lineage as independent corroboration. Preserve each guide body's actual platform/version label; do not infer platform from hosting or catalogue metadata. Treat wiki and community claims as secondary evidence, track source-family dependence, and do not claim direct North American Switch verification. Reopen only the specific unresolved claims addressed by new evidence. Persona database source restrictions are unchanged.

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

---


## How sources support the player-facing walkthrough standard

Sources must support the actual player action being presented, not merely a date association. For dialogue, retain prompt wording, answer wording and point/effect basis; for quests, distinguish unlock, acceptance, item acquisition, hand-in and reward; for Marie poems/mini-events, verify the trigger rather than copying a calendar date; for Persona recommendations, cite the relevant encounter mechanics and acquisition/fusion feasibility. Keep source platform and confidence visible. The walkthrough quality standard is documented in [PLAYER_FACING_WALKTHROUGH_STANDARD.md](PLAYER_FACING_WALKTHROUGH_STANDARD.md); it does not change the evidence classifications or source provenance rules below.


## Item and equipment dependency crosswalk provenance — 2026-12-05

The item/acquisition audit reuses the existing registered source pool only; no source was discovered or added for this workstream. The previously inaccessible Daidara page is now directly readable; Q60's registered quest page and RPG Site/GameRiv provide further source-specific Guardian and Q66 details. Claim-level provenance is recorded in ITEM_ACQUISITION_RESEARCH_AUDIT.md. Relevant registered source families include:

- **RPG Site Golden quest guide:** platform/build unstated; practical evidence for material-sale unlock chains, the Q47/Q51 mutually exclusive Power Castle drops, Q54 feeding sequence and Q60 fishing conditions. Guide evidence, not direct Switch capture.
- **GameRiv Golden quest guide:** platform/build unstated; cross-checks quest items, rewards and Q54/Q60 practical claims. Preserve differences from RPG Site.
- **hXcHector and GameFAQs guides:** retain the platform label stated in each guide body (including Vita-labelled material). hXcHector's ten-Thick-Hide claim remains in conflict with five-Hide claims.
- **SteamSolo / Steam Community quest guide:** Steam hosting alone does not establish PC capture. Preserve its Quest 47 Juli Fan reward label and B3–7 Power Castle floor claim separately from RPG Site.
- **Neoseeker:** platform/build unspecified where the guide does not state one; use only already-registered quest/floor claims and preserve direct-access limitations.
- **AstraVoy:** English written quest reference, platform/build unstated; its Quest 37 chest-floor details and January quest-route material remain secondary evidence.
- **Megami Tensei Wiki shop/equipment pages:** English community-maintained, Japanese-guidebook-derived secondary evidence. Both registered pages re-opened successfully on 2026-12-05. Daidara provides a full equipment/material/price table with Persona 4 and Golden thresholds; Shiroku Pub lists 34 exchange outputs, inputs and dated stock markers. Neither is direct North American Switch capture.
- **TenSquare3:** XBSX-labelled shared Golden evidence; retain its Cleaning Uniform stock timing as XBSX evidence, not Switch capture.

The crosswalk distinguishes requested/hand-in items, sale-to-unlock materials, purchased equipment, apprentice exchanges, bait, fish, garden inputs/outputs and final rewards. Source-family dependence is not independent corroboration. No direct North American Nintendo Switch observation is claimed. No omission from an incomplete or inaccessible source is treated as proof of item/shop absence.



### Existing enemy-floor index limits relevant to item acquisition

The registered Persona 4 Golden Wiki dungeon-floor reference is represented in data/bathhouse.js for Steamy Bathhouse. Its ten-floor lists establish encounter presence, rainy-only spawns and chest contents, not quest-item drop tables. The crosswalk compares this index with the existing Q23/Q24/Q26/Q28/Q29/Q34 quest floor claims in ITEM_ACQUISITION_RESEARCH_AUDIT.md. Notable differences: Dancing Hand is listed on Bathhouse 1F, 2F and 5F–7F, while Q34's item route says 5F–8F; Grave Beetle is listed 8F–10F while Q29's item route says 9F–10F. These are encounter-versus-item-floor comparisons, not proof of absent drops. Preserve them as evidence-type distinctions and unresolved floor questions.

## Full-game calendar date-universe research — 2026-12-02

The canonical research-only definition is `data/calendar-date-universe.js`. The calendar-label envelope is April 11, 2011 through March 20, 2012 inclusive (345 labels). This is not equivalent to 345 independent free-time days: story transitions and automatic time jumps can bypass dates, and daily slots vary by story progress, dungeon clear state, route and other prerequisites.

| Source ID | Reference | Use and limitation |
|---|---|---|
| `megaten-golden-calendar` | [Calendar in Persona 4 Golden](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) | Broad Japanese-guidebook-derived date schedule, availability matrix, daily weather/free-time and Arcana markers, and invitation/Fortune unlock markers. The page explicitly warns that dates can be inaccurate or conditional and that job/dungeon state changes availability; use as a baseline, not sole proof. |
| `samurai-gamers-april` | [SAMURAI GAMERS April walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-april-walkthrough/) | English Golden-specific April 11–30 day summary and early story/dungeon anchors. Supplementary walkthrough evidence, not a Switch capture. |
| `hxchectorApril` | [hXcHector April walkthrough](https://www.hxchector.com/persona-4-golden-walkthrough/finding-yukiko/) | Supplementary Golden walkthrough; records Yosuke's ¥5,000 April 17 cash reward, the clothing handoff sequence, and an April 19 Pub visit to exchange a Tatsuhime Ladybug for Bread Crumbs/Fishhook after a prior-day Gem drop. This is a bug trade, not evidence of a jewel-for-equipment exchange. Not direct Switch capture. |
| `fandomShirokuGolden` | [Megami Tensei Wiki Fandom Shiroku Store / Pub](https://megamitensei.fandom.com/wiki/Shiroku_Store) | Supplementary Pub/jewel-exchange timing claim; says April 20 is the earliest date to obtain a jewel and visit for the Pub's exchange function. hXcHector's April 19 entry is a bug trade, not contrary evidence. Treat the April 20 claim as secondary and not independently verified here. |
| `megatenShirokuGolden` | [Megami Tensei Wiki Shiroku Store / Pub](https://megatenwiki.com/wiki/Shiroku_Pub) | Golden-specific Shiroku Store inventory, prices, Pub exchange items, jewel requirements and stock dates. Japanese-guidebook-derived community reference; use with source caveats. |
| `megatenYomenaidoGolden` | [Megami Tensei Wiki Yomenaido Bookstore](https://megatenwiki.com/wiki/Central_Shopping_District#Yomenaido_Bookstore) | Golden-specific book stock dates, prices and the rule that previously listed Golden books remain available after later additions. Japanese-guidebook-derived community reference; use with source caveats. |
| `megatenDaidaraGolden` | [Megami Tensei Wiki Daidara Metalworks](https://megatenwiki.com/wiki/Daidara_Metalworks) | Golden-specific weapons, armor, accessories, prices and material-sale unlock thresholds, with Persona 4 and Golden quantities separated where they differ. Re-opened successfully 2026-12-05 after being unavailable on 2026-12-03; the quest-linked material rows are reconciled in ITEM_ACQUISITION_RESEARCH_AUDIT.md. English community-maintained, Japanese-guidebook-derived secondary evidence; not direct Switch capture. Unlocks are based on cumulative material sales, not fixed calendar-date stock changes. |
| `megatenCrocoFur` | [Megami Tensei Wiki Croco Fur](https://megatenwiki.com/wiki/Okina#Croco_Fur) | Golden-specific clothing-shop item additions, prices and dated stock updates, including the August 22 Festival Set and August 24 clothing items. Japanese-guidebook-derived community reference; use with source caveats. |
| `megatenCentralShoppingDistrict` | [Megami Tensei Wiki Central Shopping District](https://megatenwiki.com/wiki/Central_Shopping_District) | Golden-specific Yomenaido book additions/prices, Monday vending-machine restocks and general shopping-district shop mechanics. Japanese-guidebook-derived community reference; compare dated walkthrough claims rather than assuming an omitted restock. |
| `megatenTanakaGolden` | [Megami Tensei Wiki Tanaka's Amazing Commodities](https://megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities) | Golden-specific Tanaka offer dates, item sets/prices and Sunday/Monday/Tuesday broadcast rule. The August 21 offer is listed for Monday August 22 because the TV cannot be used on Sunday. Japanese-guidebook-derived community reference; only one set can be ordered per offer. |
| `megatenQuest40` | [Megami Tensei Wiki — Acquire Some Fashionable Dishes](https://megatenwiki.com/wiki/Acquire_Some_Fashionable_Dishes) | Golden Quest 40 activation, Quest 34 prerequisite, Avid Reader giver, Sky Balance drop in Marukyu Striptease 9F–10F, three-item hand-in and Picross Rules!/¥10,000 reward. |
| `rpgSiteQuests` | [RPG Site — Persona 4 Golden Quests Guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards) | Golden quest lifecycle cross-check for Quests 36, 39 and 40, including prerequisites, givers, item sources, turn-ins and rewards. |
| `questCompendiumQuests` | [QuestCompendium — Persona 4 Golden Quest List](https://questcompendium.com/guides/persona-4-golden/quest-list/) | Supplementary quest index. Its Quest 40 entry lists Fashionable Trays/Elegant Turkeys/Secret Laboratory, which conflicts with Golden-specific Megami Tensei Wiki, Neoseeker, GameFAQs and RPG Site sources. Excluded from the canonical Quest 40 route pending correction. |
| `megatenGameplayMarie` | [Megami Tensei Wiki — Gameplay: Marie](https://megatenwiki.com/wiki/Gameplay%3AMarie) | Golden Marie daytime availability dates and the Velvet Room Speak to dwellers interaction trigger. No optional scene content is used. |
| `steamMariePoems` | [Steam Community — Persona 4 Golden 100% Walkthrough](https://steamcommunity.com/sharedfiles/filedetails/?id=2671023876) | Supplementary poem-trigger note: Marie's monthly poem is triggered on the first Velvet Room entry that month, so guide-listed dates can vary. No poem text or scene content is reproduced. |
| `neoseeker-february` | [Neoseeker February walkthrough](https://www.neoseeker.com/p4golden/February) | Search-indexed Golden walkthrough excerpt identifies February 15 story transition and jump to March 19. Direct page retrieval was unavailable during this audit; treat as indexed evidence. |
| `neoseeker-march` | [Neoseeker March walkthrough](https://www.neoseeker.com/p4golden/March) | Search-indexed Golden walkthrough excerpt identifies March 19 packing and March 20 final farewell day. Direct page retrieval was unavailable during this audit; treat as indexed evidence. |
| `zoel-gamefaqs-ps4` | [Zoel's GameFAQs Golden guide](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387) | Page is listed under PS4, but the guide body explicitly labels itself a VITA guide (version 0.83, updated 2013). It documents February 15 fast-forward to March 19 and other December/January automatic skips. Supplementary chronology only; preserve its platform label and age. |
| `rpgsite-switch-port` | [RPG Site Switch port impressions](https://www.rpgsite.net/feature/13687-persona-4-golden-has-finally-come-out-on-a-portable-system-switch-impressions) | Direct review of the Switch port; says it is essentially the PC conversion and the same Golden game. Broad platform-parity context only, not date-specific event verification. |
| `slashgear-switch-port` | [SlashGear Switch review](https://www.slashgear.com/1179687/persona-4-golden-switch-review-as-good-as-ever/) | Direct Switch review describing no significant differences from other Golden releases. Broad parity context only. |

### Calendar boundaries and time jumps

- April 11, 2011 is the opening date. March 20, 2012 is the final playable day, supported by the Golden calendar and English Golden walkthroughs.
- February 15 is a story-transition date. The game then advances to March 19; February 16–March 18 are a 32-day fixed time-skip interval. March 19 is a story-only packing/departure date; March 20 is the final day.
- March 21 appears as a row in the Japanese-guidebook-derived calendar even though that same source identifies March 20 as the Yomotsu Hirasaka start/end date. English Golden guides also identify March 20 as the final day. Keep March 21 as an outlier, not a playable date.
- Other time jumps: an early Magatsu Inaba clear can advance to December 24; the December 26 event can advance to December 31; and the January 3 event can advance to January 9. The Magatsu skip is route-dependent.
- The application helper `coverageDates()` excludes February 15 through March 19 (34 dates), returning 311. This is not the full calendar-label universe because it drops the two story-only dates together with the fixed skip interval. Do not use it as the final date denominator.
- The full-game calendar-label envelope contains 345 labels. Do not calculate a 13-category coverage denominator until date-level applicability and route-dependent skips have been modeled. A skipped date is not a verified no-entry date.

## April 2011 category reconciliation follow-up — 2026-12-02

**Scope:** April 11–30, North American Nintendo Switch target. This is a source-scoped reconciliation, not direct Switch capture and not an April-closure declaration. Optional hangouts, study events, invitations and outings remain metadata-only.

### Special Study

The TenSquare3 [Social Links Optional Events index](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) describes optional events including study sessions and indexes later Study dates, but contains no April 11–30 Study rows in its per-link tables. Classify this as **source-scoped no-entry in that index only**. Ordinary solo studying is a separate free-time activity and is not ruled out. TenSquare3 is XBSX-labelled shared Golden evidence, not direct North American Switch observation.

### Optional outings and day-off index discrepancy

The TenSquare3 [Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) lists a Daisuke day-off invitation as “04/25 Sunday.” April 25, 2011 is Monday. This row belongs to the separate **dayOffInvites** category and is retained there as a date/weekday conflict. The Golden Calendar independently marks a Strength Special Social Link Invite on April 24 (Sunday), and both Neoseeker and TenSquare3's XBSX-labelled April walkthrough record accepting Kou's day-off invitation on April 24. The per-link optional-event index separately lists an April 24 Kou Phone Call and an April 25 Strength Evening Hangout. Do not silently shift the Daisuke 04/25 Sunday index row to April 24 or merge the trigger, phone receipt, accepted Kou invite, daytime invite and evening hangout. The same Social Activities Breakdown lists no April movie or scooter/bike outing rows; this is source-scoped evidence for **optionalOutings**, not proof that every possible route-specific outing is absent.

### April 17 clothing acquisition and conditional missables

The Golden Calendar identifies the **Yasogami High Jersey** as an April 17 event clothing acquisition and notes that picking it up from Morooka precedes the evening restriction. hXcHector's [April 17 section](https://www.hxchector.com/persona-4-golden-walkthrough/finding-yukiko/) also records Yosuke giving ¥5,000 for equipment shopping and describes receiving new clothes at the Central Shopping District gas station after the evening permission-to-leave-home sequence. TenSquare3's XBSX-labelled April walkthrough records Teddie's April 17 grants of **3 Revival Beads, 5 Peach Seeds and 5 Soul Drops** when entering Yukiko's Castle; it says to reserve at least one Peach Seed for a later quest. Preserve the Jersey handoff/location wording difference and the platform caveat. Treat the clothing, item grants and cash as story/event acquisitions, not discretionary purchases; no separate missable purchase window is established.

Keep the separate conditional windows intact:
- April 25 **White Miso** is present only before Yukiko is rescued.
- April 25 **Ginger Pork** boxed-lunch preparation is available only if Yukiko was rescued by April 24.
- April 29 is the final Yukiko's Castle rescue deadline; this is distinct from the conditional fridge item and lunch-preparation window.

### April 18 Shiroku Store stock and April 20 bookstore stock

The Golden-specific Shiroku Store table lists these April 18 additions: Revival Bead (¥1,950), Stimulant (¥450), Goho-M (¥950), Vanish Ball (¥950), Firecracker (¥450), Ice Cube (¥450), Pinwheel (¥450) and Ball Lightning (¥450). These are stock/price facts, not proof that the player purchased any item.

The Golden-specific Yomenaido table lists three April 20 additions: Expert Study Methods (¥2,800), Beginner Fishing (¥1,600) and The Lovely Man (¥1,200). Crucially, the source states that **Golden books remain on sale even after new books are added**. April 20 is therefore a stock-addition date, not an expiry deadline for earlier books. The selected Neoseeker route purchases all three; do not infer universal player acquisition or reading.

### Shiroku Pub exchange prerequisites

The Golden-specific [Shiroku Pub stock and exchange table](https://megatenwiki.com/wiki/Shiroku_Pub) lists six exchange options added April 18. The listed jewel requirements are:

| Item | Required jewels |
|---|---|
| Spring Boots | 8 Magatsu Xandrite + 1 Kaiou Stone |
| Inline Skates | 5 Blue Quartz |
| Loose Socks | 5 Blue Quartz + 1 Kingyou Stone |
| Foot-Maces | 5 Blue Quartz + 2 Takou Stone |
| Steel Slippers | 5 Milky Quartz + 1 Ryugu Stone |
| Red-Leaf Gusoku | 5 Angelite + 1 Ryugu Stone |

The April 18 date is the stock-addition date, not automatic acquisition. Pub access begins at night on April 17, but the hostess initially declines service until the protagonist has a jewel. The earliest **jewel-based equipment exchange** date remains unresolved. hXcHector's April 19 Pub visit is for exchanging a Tatsuhime Ladybug for Bread Crumbs and a Fishhook; it does not document a jewel-for-equipment exchange. The Fandom Shiroku article claims April 20 is the earliest date to obtain a jewel and visit for the Pub exchange function. Treat that as a secondary claim, not a confirmed date or a direct conflict with the April 19 bug-trade visit. For every exchange, keep stock availability, jewel acquisition, sufficient inventory, the player's exchange action and actual item acquisition as separate states. Do not imply that all six exchanges can be afforded or completed on either date.

### April 29 Yosuke early-clear question

TenSquare3's per-link Optional Events index retains a Yosuke April 29 evening candidate. The Golden Calendar marks the evening as Living Room/story-occupied and the Yukiko's Castle deadline; Neoseeker's indexed April 29 route says the evening is spent watching the Midnight Channel; hXcHector says that even if Yukiko is rescued early, the player must wait until April 29 to continue the story. These sources support the story-occupied default schedule, but none explicitly describes whether an early-clear save has a free evening or can/cannot trigger the indexed Yosuke event. Keep the candidate and conflict unresolved rather than inferring universal availability or impossibility.

### April 24 Strength invitation chain

Retain the existing stage split: calendar Phone1 marker / route-specific call record, receipt and its source-specific rank condition, acceptance, and conditional daytime availability are separate states. TenSquare3 lists Kou's April 24 Phone Call with a Kou rank gate and also a Daisuke-table call row conditioned on accepting Kou's invite. Neoseeker identifies the Kou call but does not state the same rank gate. No stronger evidence in this pass establishes a second caller or a second invitation. The April 25 Daisuke day-off index anomaly is an additional unresolved outing discrepancy, not a reason to merge the records.

### Source limitations

- [Megami Tensei Wiki Golden calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) is Japanese-guidebook-derived and explicitly warns that dates and availability may be inaccurate or conditional.
- [TenSquare3 Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) and [Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) are XBSX-labelled shared Golden references.
- [Neoseeker April walkthrough](https://www.neoseeker.com/p4golden/April) remains indexed/searchable but direct page retrieval is blocked; treat its daily candidate rows as indexed evidence.
- [hXcHector April walkthrough](https://www.hxchector.com/persona-4-golden-walkthrough/finding-yukiko/) is supplementary walkthrough evidence for the April 17 item handoff and an April 19 Pub visit to trade a Tatsuhime Ladybug for Bread Crumbs/Fishhook after a prior-day Gem drop; this is not a jewel-equipment exchange, and it is not direct Switch capture.
- [Megami Tensei Wiki Fandom Shiroku Store / Pub](https://megamitensei.fandom.com/wiki/Shiroku_Store) claims April 20 is the earliest jewel-based Pub exchange date. hXcHector's April 19 entry documents a bug trade, not a conflicting jewel-equipment exchange.

## June 25 conditional job-shift display correction — 2026-12-02

The June 25 evening is classified **Conditional** because clearing Marukyu Striptease that day occupies the evening, while deferring the rescue may leave the slot available. The Daily Plan's job-shift candidate renderer previously treated every status other than Available as an unconditional block, so the Tutor row could say both that the Conditional evening was not workable and that tutoring remained a candidate if the rescue was deferred. The renderer now distinguishes Unavailable/Home only (external shift blocked), Conditional (check the date-specific save/story condition), and Unverified (check in-game). June 25's Tutor note explicitly states the clear-versus-defer sequence and retains Understanding Rank 5 / Saintly, job acceptance and rainy-night caveats. This is a presentation correction only: no source classification, job status, personal progress, save field or research count changes.

## July walkthrough source attribution correction — 2026-12-02

The July date-specific walkthrough provenance rows may include SlashGear's Persona 4 Golden Switch-port comparison as **broad platform-parity context only**. Its registered source key is `switchPortParity`, displayed as “SlashGear Persona 4 Golden Switch port comparison (broad parity only).” This review does not establish any date-specific NPC appearance, activity, schedule or prerequisite. LUDO's independent candidate-list cross-check still ends on July 16; July 17–31 remain Neoseeker-indexed/unverified unless genuinely independent date-specific evidence is found. Correcting the display key changes no candidate, date, source-confidence state or research count.

## July phone invitations and invitation-trigger audit — 2026-12-02

**Scope:** all 31 dates, July 1–31. This is a source-scoped audit of invitation triggers, not a claim that every possible phone call or Social Link event has been observed on North American Switch. Reviewed the complete July daily walkthroughs and the per-Social-Link optional-event tables rather than treating empty app arrays as proof of absence. LUDO covers July 1–16 only; Neoseeker's July page is indexed/searchable but direct retrieval returned 403; Zoel is a Vita guide; TenSquare3's optional-event tables are XBSX-labelled; SAMURAI is an additional July day-by-day reference; the Golden calendar is based on a Japanese guidebook and explicitly warns about research/date discrepancies.

### Phone invitations — all 31 dates

| Date(s) | Status | Finding |
| --- | --- | --- |
| July 1 | Verified no entry | Yosuke's room-entry movie text is a separate non-phone invitation trigger; it is not a phone invitation. |
| July 2 | Source conflict | Sun invitation trigger is supported by the July 3 activity being described as following a call from the previous day. Keep July 2 as trigger and July 3 as accepted activity. |
| July 3–14 | Verified no entry | No additional day-off phone invitation trigger is established. July 3's generic Jester Phone1 marker and TenSquare3 call entries are retained separately under Invitation conditions. |
| July 15 | Source conflict | Strength room-entry call triggers the conditional July 17 event. Football/Soccer and Basketball rank claims differ; no universal Strength threshold. |
| July 16–31 | Verified no entry | The July 17 activity is the accepted event date, not another phone-trigger date; no later July phone invitation trigger is established in the reviewed references. |

**July 2 / July 3 evidence split**

- Zoel's Vita chronological walkthrough describes the July 3 Sun event as available via a phone call from the previous day, supporting July 2 as the trigger. Neoseeker's July walkthrough is consistent with the previous-day trigger. The July 3 accepted Sun activity remains a separate record.
- The Golden calendar legend defines Phone1 as a call from the named Social Link and its July 3 matrix places Phone1 under **Jester**, not Sun. That marker is not evidence that the Sun invitation trigger moved to July 3.
- TenSquare3's XBSX Optional Events index separately lists **three** July 3 Phone Call entries: two in the Strength Football/Basketball tables (one conditional on accepting the Sun invite, one with no listed condition) and one in the Sun table awarding Strength points. None is explicitly identified as the original July 2 invitation call. Keep these separate; do not merge them into one confirmed invitation or count them as a replacement trigger.

### Invitation triggers — all 31 dates

| Date | Status | Record |
| --- | --- | --- |
| July 1 | Conditional entry | Yosuke's room-entry text inviting the protagonist to a movie in Okina City. This is a text-message trigger, not a phone invitation. Keep it separate from the July 16 movie outing; actual access depends on prior scooter rides and available time. |
| July 2 | Source conflict | Sun phone-invitation trigger; preserve the July 2 / July 3 timing conflict and the Jester Phone1 marker. |
| July 3 | Source conflict | Generic Jester Phone1 marker and the three TenSquare3 phone-call entries; their relationship to the Sun trigger is unresolved. |
| July 4–14 | Verified no entry | No separate invitation trigger identified in the reviewed date-by-date and per-link sources. |
| July 15 | Source conflict | Strength room-entry phone trigger for July 17; retain route-specific rank disagreement. |
| July 16–31 | Verified no entry | July 17 is the accepted activity, not a trigger; no additional July invitation trigger identified. |

**July 15 / July 17 Strength event**

- Keep July 15 room entry and the July 17 group-study/day-off activity as separate records. The book reward *Poly-land* is tied to the accepted July 17 event and the correct response; the activity is not a second invitation trigger.
- TenSquare3's Football/Soccer table gives below Rank 10; its Basketball table gives below Rank 4 or above Rank 7. KADFC's Vita walkthrough and the PS4 trophy guide describe a Basketball restriction around ranks 5–6. Zoel's older Vita guide gives a narrower Rank 3–4 window. A maxed link is also reported as ineligible. These do not establish a universal Strength-rank prerequisite.
- SAMURAI's July 17 daily row says to get a call from Kou, while its strategy note points to an earlier room-entry invitation (and contains a date typo). Preserve the discrepancy without moving the trigger away from July 15 or the accepted activity away from July 17.

### Sources

- [Neoseeker — July walkthrough](https://www.neoseeker.com/p4golden/July) (indexed page; direct retrieval returned 403).
- [Zoel — Persona 4 Golden Vita walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (supplementary Vita evidence).
- [Megami Tensei Wiki — Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (Japanese guidebook-derived matrix; Phone1 legend and Jester marker).
- [TenSquare3 — Social Links Optional Events: Base Values and Responses](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) (XBSX-labelled; per-link Phone Call entries).
- [LUDO.guide — July walkthrough](https://www.ludo.guide/guide/persona-4-golden/story-progression-walkthrough/july) (July 1–16 only; community-verified).
- [SAMURAI GAMERS — July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/).
- [KADFC — Vita walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65714/detailed-list) and [PlayStationTrophies — PS4 guide](https://www.playstationtrophies.org/game/persona-4-golden/guide/) (supplementary Strength-rank claims).

---

## July optional outings and scooter routes — 2026-12-02

PR #83 adds a source-scoped 31-date audit of the `optionalOutings` category. This category is separate from regular daytime/nighttime Social Link candidates, optional evening hangouts, phone invitation triggers and special day-off invitations.

- **July 1 Yosuke movie invitation:** Neoseeker's July walkthrough, LUDO.guide and Zoel's chronological walkthrough describe a room-entry text from Yosuke inviting the protagonist to a movie in Okina City. This is the trigger only; it is not a July 1 movie visit.
- **July 9 and July 12 — neighborhood scooter rides:** the standard July walkthrough and Zoel's Vita walkthrough list neighborhood rides on both dates; the New Game Plus route lists a neighborhood ride on July 9 but a long ride on July 12. The New Game Plus route reports Okina Station unlocked July 9, while the standard route places the third neighborhood ride and Okina City unlock on July 12. Three short neighborhood rides are required, so unlock timing depends on prior rides.
- **July 16 — Yosuke movie outing:** TenSquare3's July daily walkthrough and Social Activities Breakdown list Dumminator II with Yosuke on July 16. The movie is his favourite; the outing grants a level/stat bonus and Social Link points, not an automatic rank-up. Okina access is required.
- **July 26–28 scooter-route disagreement:** TenSquare3's standard July walkthrough places long rides on July 27 and July 28; its New Game Plus schedule places one on July 26 and another on July 28; a Steam 100% schedule instead lists a neighborhood ride (2/3) on July 28. Preserve these route/date/type differences. Courage, prior rides, Okina access and the route's progression state matter; do not merge the guides into a universal schedule.
- **No-entry classifications:** the remaining dates are source-scoped absences in the reviewed July daily walkthrough and Social Activities indexes. They do not claim that no other optional activity is possible on a particular save.

Sources: [TenSquare3 July walkthrough (XBSX)](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/july); [TenSquare3 Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown); [TenSquare3 Movies & Dolls](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/movies-and-dolls); [TenSquare3 July New Game Plus walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/july-ng-plus-); [Neoseeker July walkthrough](https://www.neoseeker.com/p4golden/July); [LUDO.guide July walkthrough](https://www.ludo.guide/guide/persona-4-golden/story-progression-walkthrough/july); [Zoel/GameFAQs Vita walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65652); [Steam achievement walkthrough](https://steamcommunity.com/sharedfiles/filedetails/?id=2671023876); [Steam Community 100% schedule guide (alternate scooter route)](https://steamcommunity.com/sharedfiles/filedetails/?id=2314361996); [Megami Tensei Wiki scooter mechanics](https://megatenwiki.com/wiki/Scooters). These are cross-platform Golden references, not direct North American Switch observations.

## May–July job-shift audit correction — 2026-11-30 to 2026-12-01

Date-specific potential shifts are indexed for May 23–31, June 1–30 and July 1–31. The Daily Plan distinguishes at-home work-table jobs from afternoon Daycare Assistant shifts and the three May 25 night jobs. A candidate shift is not evidence that the player applied, accepted the job, meets the gate, received permission to leave home at night or completed work.

- Envelope Constructor / Folder: daily at the work table; no stat gate in the consulted guide tables; raises Diligence.
- Translator: daily at the work table; Knowledge Rank 2; raises Expression.
- Origami Crane Folder: daily at the work table; Diligence Rank 2; raises Understanding; unpaid. It is not a new May 25 night job.
- Daycare Assistant: Monday/Friday/Saturday afternoons in good weather; rain blocks the shift; raises Understanding; Eri's Temperance link starts on the second shift. Some guide tables differ on the application stat wording.
- Pub Dishwasher: Golden-specific sources place it at Shiroku Pub from May 25, on any night; it raises Diligence and another stat. The stat gate remains a source conflict: Megami Tensei Wiki lists Understanding Rank 2; hXcHector lists Understanding without a rank; Neoseeker's indexed excerpt says Reliable / Rank 3; RPG Site, Quest Compendium and Final Weapon do not specify a gate. Quest Compendium's current page now lists Pub Dishwasher but does not state a stat requirement. The GameFAQs Activities guide (Vita) instead lists Dishwashing from April 23, every day, with no stat requirement. Keep that separate date/gate claim visible; it does not corroborate the Golden-specific May 25 start or Rank 2 requirement. Pay also differs by source (Megami Tensei Wiki ¥1,500–3,000 plus a ¥2,000 Fri/Sat/Sun bonus; RPG Site and GameFAQs Activities ¥2,000–4,000).
- Hospital Janitor: Wednesday/Thursday/Friday nights from May 25; Diligence Rank 3 / Strong; bus to hospital; raises Courage; Sayoko's Devil link starts on the second hospital shift. The job is listed as available in rainy weather.
- Tutor: Tuesday/Thursday/Saturday nights from May 25; Understanding Rank 5 / Saintly; bus to the tutor workplace; raises Expression and Knowledge. Neoseeker says the Tower link starts after the first tutoring session. Rainy-night availability is disputed: RPG Site says no rainy days, while the Megami Tensei Wiki Golden table marks the eligible rainy-night slots available. Preserve the conflict rather than removing the weekday candidate.

The earlier June shift audit stated the Pub Dishwasher Understanding Rank 2 requirement as if uncontested and misattributed that claim to GameFAQs Activities. The Vita GameFAQs Activities table actually lists Dishwashing from April 23, every day, with no stat requirement. Golden-specific sources place the Pub Dishwasher from May 25; Megami Tensei Wiki says Understanding Rank 2, hXcHector says Understanding without a rank, Neoseeker says Reliable / Rank 3, and RPG Site, Quest Compendium and Final Weapon do not specify a gate. Quest Compendium's current part-time-jobs page now lists Pub Dishwasher but does not settle the requirement. The date-level job-shift category exposes these date/gate disagreements on every May, June and July date while retaining weekday and weather-based candidates for other jobs. The 2,496 date/category row total is unchanged; classifications shift because the unresolved source claims are now visible.

Sources: [Megami Tensei Wiki Part-Time Jobs](https://megatenwiki.com/wiki/Part-Time_Jobs); [GameFAQs Activities guide (Vita)](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities); [RPG Site part-time jobs guide](https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards); [Quest Compendium part-time jobs guide](https://questcompendium.com/guides/persona-4-golden/part-time-jobs/); [hXcHector Part-Time Jobs guide](https://www.hxchector.com/persona-4-golden-walkthrough/part-time-jobs/); [Final Weapon Part-Time Jobs guide](https://finalweapon.net/2023/01/20/persona-4-golden-p4g-part-time-jobs-guide/); [Neoseeker May walkthrough](https://www.neoseeker.com/p4golden/May), [June walkthrough](https://www.neoseeker.com/p4golden/June) and [July walkthrough](https://www.neoseeker.com/p4golden/July) (indexed excerpts; direct monthly-page retrieval returned 403); [RPG Site Shu guide](https://www.rpgsite.net/feature/9836-persona-4-golden-shu-nakajima-tower-social-link-choices-unlock-guide); [Megami Tensei Wiki Shu page](https://megatenwiki.com/wiki/Gameplay:Shu_Nakajima); [Neoseeker Shu guide](https://www.neoseeker.com/p4golden/Shu_-_Tower).

## May 23–31 books audit — 2026-11-30

The books category distinguishes dated acquisitions and conditional outing rewards from ordinary at-home reading.

- **May 23 — The Gentle Way:** Quest 18, Book Exchange, becomes available from May 23 onward. Speak to the Avid Reader outside Yomenaido and exchange a Peach Seed for The Gentle Way. May 23 is the availability start, not an expiry; the quest can be completed later. The reward is conditional on completing Quest 18.
- **May 24–28 and May 30–31:** no separate date-specific book acquisition is identified. This does not mean The Gentle Way expires or becomes unavailable; Quest 18 remains available. Ordinary reading at home is not a dated acquisition event.
- **May 28 distinction:** the Strength phone trigger is separate from the May 29 accepted outing and is not a book reward.
- **May 29 — Witch Detective:** a conditional reward during the Strength-club outing. The relevant invitation must be received and accepted, the Steamy Bathhouse must be completed, and the book must be accepted during the event. This is save-dependent, not a guaranteed event.
- **May 29 source conflicts:** Kou/Basketball rank wording differs between guides; Daisuke/Soccer has different rank restrictions. hXcHector adds a Kanji-rescue requirement for the book, while the other consulted book guides do not. The Golden Calendar's Kanji-rescue condition applies to its separate Chariot/Strength Special Invite, not automatically to the Witch Detective book reward.
- **Bookstore stock:** May 20 stock includes English Made Easy and Easy Origami; no new May 23–31 bookstore restock was identified. The next Golden-specific restock is June 11. The older GameFAQs Activities table's June 1 Forever Macho date applies to original Persona 4; Golden-specific sources place Forever Macho on June 11 in Persona 4 Golden.
- **Platform/access limits:** Zoel and the GameFAQs walkthrough material are Vita sources; the GameFAQs Activities guide body identifies Vita despite its listing context; TenSquare3 Books is XBSX; the Golden Calendar is Japanese guidebook-derived. Neoseeker monthly pages may be indexed excerpts where direct retrieval returns 403. These are cross-source guide findings, not direct North American Switch in-game observations.

Sources consulted:
- RPG Site Persona 4 Golden Quests guide.
- GameFAQs Persona 4 Golden Activities guide (Vita).
- TenSquare3 Persona 4 Golden Books guide (XBSX).
- hXcHector Persona 4 Golden Books guide.
- Steam Community All Equipment + Books guide.
- PlayStationTrophies Persona 4 Golden trophy guide (PS4).
- Megami Tensei Wiki Golden Calendar and Forever Macho item page.
- Neoseeker May/June walkthrough indexed excerpts where available; direct monthly-page access may return 403.



## May 23–27 candidate and location correction — 2026-12-01

This correction resolves three concrete presentation issues in the May datebook without treating the candidate lists as exhaustive or merging the guides.

- **May 23 Yosuke location:** Zoel's Vita daybook explicitly lists Junes for May 23. General English P4G location references describe Classroom Building 2F on school days and Junes on days off. May 23 is a Monday, so retain the Junes versus Classroom Building 2F disagreement in the displayed location and check in-game. Do not silently replace one source with the other.
- **Strength route:** use the joined-club alternative, Kou (Basketball) or Daisuke (Soccer), rather than the generic Strength-club label. The general location guide lists the Sports Field by the Emergency Exit on Tuesday/Thursday/Saturday when dry, and Classroom Building 2F for other school-day meetings. This is location guidance, not a guarantee of a meeting.
- **Sun route:** use Ayane (Music Club) or Yumi (Drama Club), rather than the generic Sun-club label. The location sources disagree between Practice Building 1F and 2F; preserve both.
- **May 25 Sayoko:** the Hospital Janitor job is posted/available, but the first shift is not treated as confirmed Devil Social Link activation. Steam’s P4G Social Links guide and Zoel’s Vita Social Link section say to work the job twice; Neoseeker’s dedicated Sayoko page says the link starts on the first day; TenSquare3’s XBSX rank-up guide says to work on three separate occasions. Preserve all three source claims and keep job posting, job acceptance, each shift and link activation separate. The same XBSX guide adds partial rank-up CP values, including 10 CP for “For the money,” 5 CP for “I do,” and the Understanding Rank 5 “Comfort her” response at 15 CP versus 5 CP for “Cheer her up.” Its Devil answer table is incomplete, so it does not provide a full second answer matrix. The Steam page currently displays a removal notice although its guide body remains readable in the page capture.
- **May 27 Shu:** remove Shu from the Friday night Social Link candidates. The date-specific Zoel and Neoseeker lists do not list him that day, and the Tutor job/Tower link is scheduled Tuesday, Thursday and Saturday nights. Do not infer a Tutor shift or Shu meeting from the job's general availability.

Sources:
- [Zoel — GameFAQs Persona 4 Golden walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (Vita; May 23 and May 27 daybook entries).
- [hXcHector — Persona 4 Golden Social Links](https://www.hxchector.com/persona-4-golden-walkthrough/social-links/) (general location guidance for Yosuke, Strength and Sun).
- [Steam Community — 100% Social Link Guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2131261904) (states Yosuke is at Classroom Building 2F on weekdays and Junes on Sundays/holidays; this conflicts with Zoel's May 23 Vita daybook location).
- [Steam Community — True Ending Guide (Social Links)](https://steamcommunity.com/sharedfiles/filedetails/?id=2512372178) (supplementary Sun Practice Building 2F location; hXcHector lists 1F).
- [Megami Tensei Wiki — Shu Nakajima availability](https://www.megatenwiki.com/wiki/Gameplay:Shu_Nakajima) (Tower/Tutor availability Tuesday, Thursday and Saturday nights).
- [RPG Site — Part-time jobs](https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards) (Tutor schedule and bus-stop route).
- [Neoseeker — May walkthrough](https://www.neoseeker.com/p4golden/May) (indexed excerpts; direct monthly page retrieval may return 403).
- [Neoseeker — Sayoko / Devil Social Link](https://www.neoseeker.com/p4golden/Sayoko_-_Devil) (indexed excerpt says the link starts on the first day of the job; conflicts with guides that require two shifts).
- [Steam Community — Persona 4 Golden Social Links](https://steamcommunity.com/sharedfiles/filedetails/?id=2129678278) (says the Hospital Janitor job must be worked twice to start the Devil link; current page displays a removal notice but the body remains readable in the current capture).

## May 23–31 study opportunities audit — 2026-12-01

**Scope:** this category tracks dated after-school/group-study opportunities, not the ordinary at-home desk-study action.

- The Megami Tensei Wiki Golden Calendar availability matrix marks Study on May 2 (Magician and Justice) but has no Study marker on May 23–31. The same page's May daily schedule lists the date-specific events for May 23–31 without a study/group-study event.
- Neoseeker's Persona 4 Golden Max Social Link Guide v1.45 has date-by-date entries for May 23–31 but lists no Study-in-room or group-study event on those dates. The same guide explicitly lists Study-in-room on earlier May dates, so this is a meaningful date-specific omission. It is currently available only through indexed excerpts because direct retrieval returns 403.
- Zoel's Vita day-by-day walkthrough entries for May 23–31 likewise list the day's scheduled activities without a dated study/group-study opportunity. This is a Vita guide and remains supplementary to the target North American Switch version.

**Classification:** all nine May 23–31 Study opportunities rows are now `verified_no_entry`. This is limited to date-specific after-school/group study. It does **not** mean the player cannot study at home in the evening, and it is not direct North American Switch in-game confirmation.

Sources:
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (Japanese guidebook-derived availability matrix; its page warns that guidebook date discrepancies can occur).
- [Neoseeker — Persona 4 Golden Max Social Link Guide v1.45](https://www.neoseeker.com/p4golden/faqs/256555-persona-4-golden-max-social.html) (indexed date-by-date excerpts; direct page retrieval may return 403).
- [Zoel — Persona 4 Golden chronological walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (Vita guide; supplementary date-by-date comparison).

## May 23–31 phone, invitation-trigger and special day-off audit — 2026-12-01

- The Golden Calendar May availability matrix has no Phone1/Phone2 marker on May 23–28 or May 30–31. Neoseeker's Persona 4 Golden Max Social Link Guide v1.45 and Zoel's Vita day-by-day guide list no dated phone invitation on May 23–27 or May 30–31. Those seven dates are now `verified_no_entry` for both **Phone invitations** and **Invitation triggers**.
- Keep May 28 conditional: Zoel records a Daisuke phone-call chronology, while the Golden Calendar has no Phone1 marker on May 28. Keep May 29 as the unresolved timing conflict: the Golden Calendar marks Strength Phone1 on May 29, while Zoel's chronology places the call on May 28. Neoseeker does not establish a second confirmed phone call. Do not duplicate the call or silently choose one date.
- The Golden Calendar's May daily schedule lists the Kanji-rescue Chariot/Strength Special Social Link Invite on May 29 only. Neoseeker and Zoel list no such special day-off invitation on May 23–28 or May 30–31; those eight dates are now `verified_no_entry` for **Special day-off invitations**. May 29 remains save-dependent.
- Keep the May 29 accepted Strength-club outing, Witch Detective book reward, and separate Kanji-rescue Chariot/Strength special invite in their distinct categories. The optional outing is not the phone trigger or the special invite.

These are guide-based classifications, not direct North American Switch in-game confirmation.

Sources:
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (Japanese guidebook-derived availability matrix and daily event markers).
- [Neoseeker — Persona 4 Golden Max Social Link Guide v1.45](https://www.neoseeker.com/p4golden/faqs/256555-persona-4-golden-max-social.html) (indexed date-by-date excerpts; direct page retrieval may return 403).
- [Zoel — Persona 4 Golden chronological walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (Vita guide; supplementary phone-call chronology).

## May 23–31 candidate and night-job cross-check — 2026-11-30

This is a first source-reconciliation checkpoint, not a declaration that the May calendar is complete. The May 23–31 walkthrough candidate lists must remain separate because Neoseeker and Zoel often disagree. Neoseeker's direct monthly page currently returns HTTP 403; the details below use indexed search excerpts. Zoel's GameFAQs guide is explicitly a PlayStation Vita guide (version 0.83, updated 2013-01-14), so it is supplementary evidence, not direct North American Switch confirmation. The Megami Tensei Wiki Golden calendar is based on a Japanese P4G guidebook and itself warns that dates and availability may differ.

### Daily candidate comparison (do not merge into one guaranteed roster)

| Date | Neoseeker indexed excerpt | Zoel / GameFAQs Vita guide | Reconciliation note |
|---|---|---|---|
| May 23 | Day: Yosuke, Chie, Yukiko, Ayane/Yumi, Eri. Night: Nanako, Kou/Daisuke. | Day: Yosuke, Chie, Yukiko, Sun club, Eri, Margaret, Fox. Night: Nanako. | The current datebook's Daisuke night candidate comes from the alternate list; Margaret/Fox are also source-listed only by Zoel here. Keep both lists visible as separate source claims. Quest 18 is newly available in both walkthrough references. |
| May 24 | Day: Chie, Yukiko, Kou/Daisuke, Ayane/Yumi. Night: Dojima. | Day: Chie, Yukiko, Strength club, Sun club, Margaret, Fox. Night: Dojima. | The Golden calendar availability matrix separately marks a Sun-Arcana night opportunity; do not treat that as a named guaranteed club-member appearance. |
| May 25 | Day: Yukiko, Adachi, Marie. Night: Adachi, Chie, Sayoko, Nanako. | Day: Yukiko, Strength club, Ai, Sun club, Margaret, Fox. Night: Nanako, Adachi, Sayoko; Tower job can be applied for. | Material day/night candidate disagreement. Zoel lists Hospital Janitor and Tutor but omits Pub Dishwasher; Neoseeker lists all three night jobs. Neoseeker’s dedicated Sayoko page says first day, while Steam and Zoel say two hospital shifts; the datebook does not treat the first shift as confirmed link activation. Preserve this source disagreement alongside the Pub Dishwasher gate conflict. |
| May 26 | Day: Yosuke, Chie, Yukiko, Ai, Kou/Daisuke, Ayane/Yumi. Night: Dojima, Shu, Sayoko. | Day: Yosuke, Chie, Yukiko, Strength club, Sun club, Ai, Margaret, Fox. Night: Dojima, Sayoko, Shu. | Both lists support the main job-linked night opportunities, but their daytime candidate pools differ. Neoseeker says to speak to Dojima if the player has accepted a night-only job to gain permission to leave home at night while he is present. |
| May 27 | Day: Ai, Eri, Adachi. Night: Nanako, Ayane/Yumi, Adachi, Yukiko, Yosuke, Sayoko. | Day: Ai, Eri, Margaret, Fox. Night: Nanako, Sayoko. | Keep the source-specific candidate lists separate. Remove the datebook’s unsupported Shu night candidate: neither daily list names him on Friday, and the Tutor job/Tower link is scheduled Tuesday, Thursday and Saturday nights. Retain the Neoseeker-only and Zoel-only candidates with attribution. |
| May 28 | Day: Yosuke, Chie, Marie, Kou/Daisuke, Eri. Night: Dojima, Shu. | Day: Yosuke, Chie, Yukiko, Eri, Margaret, Fox. Night: Dojima, Shu. | Daytime pools disagree. Zoel separately records a random Daisuke phone call asking about the next day's event; it may not occur above Strength rank 4. |
| May 29 | Day: Yosuke, Marie. Night: Dojima, Yukiko, Chie. | Day: Yosuke, Strength club (following May 28 phone call), Margaret, Fox. Night: Dojima. | Keep the Strength phone trigger on May 28 distinct from the May 29 accepted day-off event. The Witch Detective book depends on the event/dialogue; the special Chariot/Strength invite in the Golden calendar is a separate conditional event requiring Kanji rescued. |
| May 30 | Day: Yosuke, Chie, Yukiko, Eri, Adachi. Night: Nanako, Adachi, Kou/Daisuke. | Day: Yosuke, Chie, Yukiko, Sun club, Eri, Margaret, Fox. Night: Nanako. | The Jester time window and evening candidate pool differ. The fridge leftovers are a separate evening-consuming home activity, not a Social Link candidate. |
| May 31 | Day: Chie, Yukiko, Kou/Daisuke, Ayane/Yumi. Night: Dojima, Shu, Ai, Yosuke. | Day: Chie, Yukiko, Strength club, Sun club, Margaret, Fox. Night: Dojima, Shu. | Neoseeker adds Ai and Yosuke at night; Zoel does not. Preserve the existing Ai optional-hangout record as its own event type, not a regular link. |

Locations and availability in the walkthrough lists are not always identical; where a source does not give a location for a candidate, do not infer one from the Arcana or another date. The candidate lists are guide schedules, not a proof of universal availability. Rank, route, matching club, dungeon-clear and save conditions still apply.

### May 25–31 job posting, shift and permission distinctions

- The three newly posted night jobs are Pub Dishwasher, Hospital Janitor and Tutor. Origami Crane Folder is an older at-home work-table job, not a newly posted night job.
- Pub Dishwasher: available from May 25 at Shiroku Pub at night; RPG Site lists any night and ¥2,000–¥4,000; Megami Tensei Wiki lists daily evenings. Its Understanding gate remains disputed: Megami Tensei Wiki says Rank 2; Neoseeker says Reliable / Rank 3; RPG Site does not state a gate. Other guide tables disagree on base pay, so do not publish one definitive salary without more evidence.
- Hospital Janitor: available from May 25, Diligence Rank 3 / Strong; Wednesday, Thursday and Friday nights; bus to hospital; raises Courage and leads to Sayoko's Devil link. The Golden calendar's May 26 availability footnote says the Devil link does not start until the second hospital shift. Keep the first shift, second shift/link start and later rank progression separate.
- Tutor: available from May 25, Understanding Rank 5 / Saintly; Tuesday, Thursday and Saturday nights; bus to the workplace; Neoseeker says Shu's Tower link starts after the first tutoring session. Rainy-night availability conflicts between RPG Site (not rainy days) and Megami Tensei Wiki (eligible rainy-night slots available).
- The shift weekdays above are schedules, not a statement that the player has applied, accepted the job, has the required stat, has permission to leave home or has completed any shift. The player may choose which eligible shifts to work.
- Neoseeker's May 26 note says a player who has accepted a night-only job should speak to Dojima to gain permission to leave at night even when Dojima is home. Keep this as a separate permission interaction, not a job application or Social Link shift.
- Job posting, application, acceptance, individual work shifts, permission to leave home at night, and job-linked Social Link activation are six distinct states.

### Sources and access limits

- [Neoseeker — May walkthrough](https://www.neoseeker.com/p4golden/May): indexed excerpts used for May 23–31 candidate lists and job/permission notes; direct page retrieval returned 403.
- [Zoel — GameFAQs Persona 4 Golden guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387): explicitly Vita guide; May 23–31 daily lists, Daisuke phone call/event and book condition, and job application notes.
- [Megami Tensei Wiki — Persona 4 Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden): Japanese guidebook-derived calendar; warns of date/availability discrepancies; schedule, May 26 Devil-link footnote, special invite, lunch, fusion and other fixed-date markers.
- [Megami Tensei Wiki — Part-Time Jobs](https://megatenwiki.com/wiki/Part-Time_Jobs): Golden-only Dishwasher, job requirements and shift weekdays.
- [RPG Site — Persona 4 Golden part-time jobs](https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards): job dates, workdays, salary ranges and stat requirements.

## June 1 named-candidate comparison — 2026-11-30

June 1 is a concrete example of why the current generic Arcana pools cannot be treated as a complete schedule:

- Neoseeker indexed June excerpt: daytime Yukiko (Priestess), Ai (Moon), Kou/Daisuke (Strength), Marie (Aeon); nighttime Sayoko (Devil), Chie (Chariot).
- Zoel's Vita walkthrough: daytime Yukiko (Priestess), Strength club, Eri (Temperance), Margaret (Empress), Fox (Hermit); nighttime Sayoko (Devil), with Chie as a separate nighttime Shopping District hangout.
- The current data/june-calendar.js June 1 candidate pool is the Neoseeker Arcana set, not named people or locations. Keep the Zoel set as an independent alternate-source list; do not combine both into one guaranteed roster.
- Zoel separately notes the new bookstore titles Easy Origami and English Made Easy, the Shrine bug-catching activity, Dojima's optional grocery-shopping interaction and Chie's Shopping District night hangout. Neoseeker separately mentions the Junes Apron interaction and Dojima shopping conditional on the Steamy Bathhouse being cleared. Audit these in their own categories rather than treating them as Social Link availability.

Sources: [Neoseeker June walkthrough](https://www.neoseeker.com/p4golden/June) (indexed excerpt; direct retrieval returned 403); [Zoel GameFAQs Vita guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387), June 1 section; [Megami Tensei Wiki Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), which lists fixed events and Arcana availability but warns that guidebook dates/availability may differ.

This checkpoint does not mark any May/June candidate list exhaustive, does not classify unresearched audit rows as absent, and does not claim North American Switch observation. Continue the 39-date / 13-category audit source-by-source.


## May 25 night-job posting cross-check (2026-11-30)

The May 25 daybook entry previously omitted the new Pub Dishwasher job and incorrectly described the already-existing Origami Crane Folder as one of the newly posted night jobs. The corrected entry now lists all three night jobs and preserves the Pub Dishwasher requirement disagreement.

- **Neoseeker May walkthrough** (indexed excerpts; direct page retrieval returned 403) lists Pub Dishwasher, Hospital Janitor and Tutor as the three new night jobs on May 25. It says Pub Dishwasher requires Understanding to be Reliable, Hospital Janitor requires Diligence to be Strong, and Tutor requires Understanding to be Saintly. Pub Dishwasher is taken at Shiroku Pub at night; Hospital Janitor and Tutor are accessed from the Central Shopping District bus stop at night.
- **Zoel / GameFAQs Golden walkthrough** lists Hospital Janitor and Tutor on May 25 but does not list Pub Dishwasher. Its guide identifies itself as a PlayStation Vita guide, so preserve this as a platform-limited omission rather than proof the job is absent in the North American Switch release.
- **Megami Tensei Wiki Part-Time Jobs** lists the Golden-only Dishwasher as available from May 25, daily evenings at Shiroku Pub, with Understanding Rank 2; Hospital Janitor requires Diligence Rank 3 and runs Wednesday/Thursday/Friday evenings; Tutor requires Understanding Rank 5 and runs Tuesday/Thursday/Saturday evenings.
- **RPG Site Part-Time Jobs** independently lists Pub Dishwasher from May 25 on any night, Hospital Janitor on Wednesday/Thursday/Friday (Diligence Rank 3), and Tutor on Tuesday/Thursday/Saturday (Understanding Rank 5). It does not state a Pub Dishwasher stat gate.

**Retain the Pub Dishwasher requirement conflict:** Megami Tensei Wiki says Understanding Rank 2; Neoseeker says Reliable (Rank 3); RPG Site gives no stat requirement. Do not silently choose one. Use the in-game job prompt as final authority.

The Envelope Folder, Translator and Origami Crane Folder are pre-existing work-table jobs from April 23, not new May 25 night jobs. Translator requires Knowledge Rank 2; Crane Folder requires Diligence Rank 2. Distinguish job posting/application, accepting the job, each actual shift, permission to leave home at night, and the Social Link's own rank/shift prerequisites. This correction does **not** complete the May 25–31 job-shift audit or establish which shifts the user's save can take.

Source register:
- [Neoseeker — Persona 4 Golden May walkthrough](https://www.neoseeker.com/p4golden/May) (indexed excerpt; direct retrieval returned 403).
- [Zoel — Persona 4 Golden walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (Vita guide; May 25 lists Hospital Janitor and Tutor).
- [Megami Tensei Wiki — Part-Time Jobs](https://megatenwiki.com/wiki/Part-Time_Jobs) (Golden-specific job schedule and stat requirements).
- [RPG Site — Persona 4 Golden Part Time Jobs](https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards) (job dates, workdays and gates).

## May 23–June 30 completeness audit kickoff (2026-11-30)

The current research priority is a source-by-source completeness audit of all 39 existing dates from May 23 through June 30 across the 13 calendar categories. This is not a claim that the existing records are complete.

### Current indexed data versus verified completeness

- `data/may-calendar.js` contains nine date records (May 23–31) with named daytime and nighttime candidates, locations, optional hangouts, interactions and date-specific notes. The existing lists are route candidates, not guarantees or a proven exhaustive list. Verify each named candidate, location, rank requirement, route choice and time-slot condition separately.
- `data/june-calendar.js` contains 30 date records with weather triplets, free-time flags, daily summaries, selected fusion forecasts, missable notes, seven optional evening-hangout route examples, and the June 11 phone-trigger / June 12 conditional outing records. Its daytime/nighttime candidate pools are currently generic Arcana labels derived from the Neoseeker June daily walkthrough, not named individual characters and locations. The Arcana pools must not be presented as proof that every person or location has been indexed.
- June's initial category batch was published in v0.8.6. That release included selected study, hangout, invitation, missable, classroom/cooking, book, fusion, shop-stock and job-shift records. Publication of that batch does not establish completeness of all 30 dates or all 13 categories.
- The per-date coverage audit has 13 separate categories: study activities, evening hangouts, phone invitations, special day-off invitations, invitation triggers, optional outings, missables, classroom/cooking, books, fusion forecasts, walkthrough/source references, shop stock and job shifts. A generic Arcana candidate, indexed date, or empty array does not establish a named character/location, a verified absence, or guaranteed availability.

### Audit checklist and evidence policy

For every date, check named daytime/nighttime candidates and locations; Basketball/Football and Music/Drama route alternatives; Social Link rank and schedule requirements; job applications, accepted jobs, shift completion and job-linked links; classroom questions, exams, homework, cooking and study; dungeon deadlines, rescue and clear-dependent activities; quests, one-time interactions and missables; books, shop inventory/restocks and TV Shopping; phone invitations, day-off invitations, hangouts and outings as separate event types; weather restrictions and fixed daily schedule changes.

Use Neoseeker as a route-oriented candidate source where accessible/indexed, Zoel as a separate chronological second opinion with its platform limits explicit, the Golden calendar as guidebook-derived supporting evidence, and SAMURAI GAMERS / relevant category-specific sources as independent cross-checks. Do not collapse sources into one synthetic exhaustive schedule. Record exactly what each source says, preserve disagreements, and distinguish source-reviewed guide evidence from direct North American/USA Nintendo Switch observation. Broad Switch-port parity claims are not date-specific verification.

### Known June conflicts to retain

- June 11 versus June 12 Priestess phone trigger: Zoel's chronological guide places the call on June 11; the Golden calendar matrix marks Phone 1 on June 12. The independently accessible Steam chronological walkthrough places the Yukiko call in its June 12 daytime entry, while the June 12 outing remains conditional on accepting the call. SAMURAI GAMERS' June 12 summary confirms the date's lunch/TV-shopping events but does not independently settle the phone marker. Keep the two-date disagreement; do not duplicate the invitation or turn it into an unconditional outing. Sources: [Steam achievement walkthrough](https://steamcommunity.com/sharedfiles/filedetails/?id=2671023876); [SAMURAI GAMERS June walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/); [Zoel/GameFAQs walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387).
- June 11 / June 19 Croco Fur dates and prerequisites: the Vita GameFAQs checklist lists Agent Suit and Tsukesage on June 11 and Cleaning Uniform on June 19. Its detailed costume entries refine that: Tsukesage is available as soon as Okina City unlocks (the third scooter ride makes the city reachable from June 11), while Cleaning Uniform is not in the shop inventory until June 19 and requires starting the Hospital Janitor job and visiting the hospital at least once. The separate GameFAQs Item List also dates it June 19 and says to work as Janitor once; keep that as a distinct requirement claim. The guide warns that after accepting Quest 31, the shopkeeper may mention the uniform before June 19 even though it is not yet purchasable. TenSquare3's XBSX costume table instead lists Cleaning Uniform on June 11 after accepting the Janitor job, and moves Agent Set and Tsukesage to June 19. It lists the uniform at ¥14,800, Agent Set at ¥19,400 and Tsukesage at ¥19,800. Preserve the platform/source conflict; for practical planning, check Croco Fur after Okina unlocks on June 11, then recheck on June 19, and do not infer actual stock from the Quest 31 dialogue alone. June 26 is not a new Croco Fur stock date: the swimsuit stock began June 19. Kingpin Duster is a separate Fox reward, not store stock; TenSquare3 says the first Fox visit gives no costume, Kung Fu Costume requires two separate good-mood visits, and Kingpin Duster follows after three further good-mood visits; its listed Fox good-mood dates include June 1, 9, 13, 21, 25 and 29. The earliest date still differs: Megami Tensei Wiki lists June 17, while the Vita checklist and the XBSX Fox-visit sequence support June 21 as the practical target. Keep the platform/route caveat; do not attach this Fox reward to June 26 Croco Fur inventory. Sources: [GameFAQs Vita costume checklist and detailed entries](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65828); [TenSquare3 XBSX Costumes](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/costumes); [GameFAQs Vita Item List](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list); [Privespa Japanese P4G daily-life guide](https://privespa.org/p4g/manual/nichijou.html); [Megami Tensei Wiki Equipment](https://megatenwiki.com/wiki/Equipment_in_Persona_4_Golden).
- June 26 TV Shopping: the stronger listing is two **Purifying Salt** plus two Segaki Rice for **¥3,980**. It is corroborated by the GameFAQs XBSX Tanaka guide, GameFAQs Vita Activities table (which spells the item “Purified Salt”), and Megami Tensei Wiki's Tanaka table. SAMURAI GAMERS lists the same quantity at **¥3,900** and uses “Purifying Salt.” The Golden calendar confirms the program date but gives no price. Keep the date's category as a source conflict until checked in-game; ¥3,980 / Purifying Salt is the better-supported candidate, not Switch-confirmed. Sources: [GameFAQs XBSX Tanaka guide](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities); [GameFAQs Vita Activities](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities); [Megami Tensei Wiki Tanaka's Amazing Commodities](https://megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities); [SAMURAI GAMERS June walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/).
- June 27 fusion forecast: Golden calendar Jester versus SAMURAI GAMERS Hunger Arcana. Zoel's Vita walkthrough also lists Jester, creating a two-to-one guide split, but not direct North American Switch confirmation.
- Shiroku Pub: the June 6 update is itemized in Megami Tensei Wiki's equipment and Pub tables: Christmas Wreath (Magatsu Xandrite x8 + Kaiou Stone x1), Half-Sized Tatami (Fluorite x5), Bodyboard (Lepidolite x5 + Gyosen Stone x2), Bath Lid (Howlite x5 + Ryugu Stone x1), and Big Cymbal (Aurora Quartz x5 + Meguro Stone x2). The June 10 restock date is now cross-checked by the Golden calendar, GameWith's Japanese P4G June schedule and Game8's Japanese June schedule, but those date-specific schedules do not itemize the new exchange stock. TenSquare3's XBSX Pub table and Megami Tensei Wiki's general Pub/Equipment lists show available exchanges but do not tie a separate item list to June 10. Keep June 6's dated inventory single-source/indexed-unverified and June 10's date marker cross-checked while its item-level inventory remains unresolved; do not copy June 6 items onto June 10. Sources: [Megami Tensei Wiki Equipment](https://megatenwiki.com/wiki/Equipment_in_Persona_4_Golden); [Megami Tensei Wiki Shiroku Pub](https://megatenwiki.com/wiki/Shiroku_Pub); [Golden calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden); [GameWith Japanese P4G June schedule](https://gamewith.jp/persona4/538209); [Game8 Japanese P4G June schedule](https://game8.jp/p4/784006).
- Pub Dishwasher: Golden-specific sources place the job from May 25 at Shiroku Pub. Understanding gate: Megami Tensei Wiki, GameWith's Japanese P4G guide and Privespa's Japanese P4G guide list Rank 2; Neoseeker lists Reliable/Rank 3; RPG Site states no gate. The Vita GameFAQs Activities guide instead lists a differently dated April 23 daily dishwashing job without a stat requirement. Pay: Megami Tensei Wiki, GameWith and Privespa describe ¥1,500–3,000 scaling by Understanding, with Privespa specifying a ¥2,000 Fri/Sat/Sun bonus; RPG Site and GameFAQs Activities list ¥2,000–4,000. The newer Japanese P4G-specific sources strengthen the Rank 2 / ¥1,500–3,000-plus-weekend-bonus candidate, but keep the English-guide conflict and platform caveat. Do not publish a definitive gate or pay figure as Switch-confirmed. Sources: [GameWith Japanese P4G jobs](https://gamewith.jp/persona4/540859); [Privespa Japanese P4G jobs](https://privespa.org/p4g/action/arubaito.html).
- Quest 30 chain: the supported graph is Quest 30 → Quest 35 → Quest 36 → Quest 52 → Quest 53, plus a separate Quest 30 → Quest 43 branch. Quest 30, 35, 36, 43 and 52 have RPG Site sources listing a before-November-17 cutoff; the Golden quest page lists Quest 30 as available through November 23. November 16 is the conservative completion target. Quest 52's own prerequisite is disputed: RPG Site says Quest 28, while Neoseeker, hXcHector, Zoel and the GameFAQs PS4 quest table say Quest 36. Retain Quest 36 as the stronger cross-source chain candidate, but surface the RPG Site alternative and verify against the in-game request. Quest 53 requires Quest 52; the consulted quest references do not establish a separate Quest 53 expiry. Sources: [RPG Site Quests](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards); [Neoseeker Quest Guide](https://www.neoseeker.com/p4golden/Quest_Guide); [hXcHector Quests](https://www.hxchector.com/persona-4-golden-walkthrough/quests/); [Zoel/GameFAQs Vita walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387); [GameFAQs PS4 Quest Guide](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/68730).

Do not resolve these by guessing. Add a source-complete no-entry classification only when the relevant category has actually been checked; otherwise preserve not researched, indexed/unverified, conditional, save-dependent or source-conflict states. No direct Switch observation is implied by this audit kickoff.

### Independent walkthrough cross-check of the indexed Neoseeker dates

Neoseeker's June page still returns HTTP 403 on direct retrieval, but current search-index results expose extensive date-by-date text, including its named daytime/nighttime candidates and practical June instructions. A newly opened independent [GameFAQs TenSquare3 XBSX June walkthrough](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/81937/june) is available as a full June 1–30 route, with locations, jobs, quests, item preparation, story restrictions and time-slot actions. It cross-checks useful daily actions now surfaced in the June plan: June 15 Okina City cat/Croco Fur interactions; June 20 Saki Konishi's brother in Classroom Building 1F for Hanged Man progression; June 25 Wall Paprika and Barrier Corn seed stock; June 26 TV Shopping; June 27 quest turn-ins and the Individuality answer; June 29 Hanged Man follow-up; and June 30 Quest 33, Silver Lump and the Titania/Makami forecast. It is labelled XBSX, not a direct North American Switch playthrough. Its selected route actions are not an exhaustive NPC availability list. Use it to cross-check actionable plans and identify disagreements, but do not promote all 27 Neoseeker candidate references from indexed/unverified to source-cross-checked merely because an independent route exists. The indexed Neoseeker candidate list remains source-specific and is not guaranteed availability.

### July 29–31 conditional evenings

The Golden calendar marks the July 29, 30 and 31 evening slots conditional: free time is unavailable only when that date is the day Void Quest is cleared. Neoseeker's route clears Void Quest on July 29 and records the Investigation Team story evening (including the Rise relationship response and Star rank 4); its July 30–31 candidate lists are ordinary alternatives after that clear. TenSquare3's XBSX route records a Nanako evening on July 29 rather than a same-day dungeon-clear event, demonstrating why July 29 cannot be treated as universally blocked. Keep all three dates conditional on the player's actual clear date; do not convert the source author's route into a fixed story restriction. XBSX and Neoseeker guide evidence is not direct Switch observation. Sources: [Golden calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden); [Neoseeker July](https://www.neoseeker.com/p4golden/July); [TenSquare3 XBSX July](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/july).


## Persona Index search behavior and reference visibility (v0.8.10 published)

The published v0.8.9 Persona Index provides browser-native autocomplete suggestions for all 205 canonical Persona names and relevance-ranked exact/prefix/word-prefix/substring/subsequence matching plus conservative typo tolerance. Example: `iz` and `izanagii` find Izanagi. Published v0.8.10 keeps this name-only suggestion behavior and makes generic reference data available without encounter confirmation for the 90 full profiles: base stats, affinities, natural skills, inheritance rules and fusion ingredients. The 115 remaining ingredient records are still summary-only. Acquisition routes, story prerequisites, Shuffle Time locations, source disagreements and field-level provenance remain encounter-gated. Search suggestions and generic reference fields do not count as encounter confirmation.

## Display and spoiler boundary

Inaba Log distinguishes generic gameplay reference information from story/route revelations.

- **Persona reference:** generic stats, affinities, natural skills, inheritance and fusion ingredients are visible for the 90 full profiles. Acquisition routes, Social Link/story prerequisites, Shuffle Time locations and provenance remain encounter-gated. The 115 summary-only records do not gain invented details.
- **Enemy reference:** generic enemy names, levels, HP and weaknesses are visible in currently available indexed dungeons without a Seen flag. Bathhouse floor lists show names only for floors explicitly marked reached. Seen remains personal progress tracking. Later-area sections and boss/story-specific details retain progression safeguards.
- **Daily Plan:** names, interaction candidates, conditions and activity details are visible for the tracked in-game day and up to seven days ahead without identity confirmation. All future daily details, including missable specifics, remain protected beyond seven days; only generic future-reminder labels may appear.
- **Story protection:** major unencountered story revelations and story/route-specific information remain protected.

These are display rules, not source-confidence changes. Keep four questions separate: spoiler safety, source-verification confidence, personal encounter confirmation, and date-specific availability/prerequisites. Safe-to-display information may still be indexed/unverified, conditional, source-conflicted or save-dependent; do not hide it solely because verification is incomplete. A guide-listed candidate is not guaranteed availability, and source-reviewed information is not in-game confirmation. The v0.8.10 release changes no save keys/schema, localStorage compatibility, JSON backup/restore, personal progress defaults or accepted-job defaults. The public source files and client-side data are not encrypted.

## July 2011 study opportunities (v0.8.10 published)

This batch updates the `studyActivities` category for July 11–17 only. The other 24 July dates remain not researched for this category; no absence is inferred. The audit keeps source-cross-checked, indexed/unverified, conditional, save-dependent and verified-no-entry states distinct.

| Date | Indexed opportunity | Audit state | Evidence and limitations |
|---|---|---|---|
| July 11 | Group study during the fixed daytime story event | Source-cross-checked | Neoseeker and Ludo both describe studying with the group. This is not an extra free-time appointment. |
| July 12 | After-school study with Yosuke, Chie or Yukiko | Source-cross-checked | Neoseeker lists the three candidates; TenSquare3's XBSX per-Social-Link tables independently index July 12 Study entries under Yosuke, Chie and Yukiko. Ludo's at-home evening study is a separate activity. |
| July 13 | Study with Kanji | Source-cross-checked | Neoseeker and Ludo both list the study opportunity. Ludo also records a separate at-home study session. |
| July 14 | Study with Yukiko | Source-cross-checked | Neoseeker lists Yukiko; TenSquare3's optional-events table also indexes a Yukiko study event. |
| July 15 | Study with Rise; Knowledge only, no relationship points | Source-cross-checked | Neoseeker and Ludo agree on the Knowledge-only nature. The separate room-entry invitation for July 17 must not be conflated with this study. |
| July 16 | Study with Yosuke, Chie, Rise or Kanji | Source conflict | Neoseeker lists four candidates. TenSquare3's XBSX per-Social-Link tables show July 16 Study entries under Yosuke (Magician), Kanji (Emperor) and Chie (Chariot); no corresponding July 16 entry appears in its Rise section. The Vita-only Zoel/GameFAQs walkthrough also lists Yosuke, Chie and Kanji without Rise. Both are platform-limited references, not Switch confirmation; the omission does not prove Rise is unavailable on Switch. |
| July 17 | Conditional group study with Kou/Daisuke, Chie and Yukiko; “I'm allergic to math” awards Poly-land | Conditional entry | Neoseeker supplies the named group-study details; the Steam community achievement guide independently records the July 15 invitation, July 17 event and Poly-land reward; SAMURAI GAMERS corroborates the invitation/book reward. Availability requires accepting the July 15 invitation; this is not a separate free-time appointment. Source support is cross-checked, but the audit state remains conditional. |

### July study source register

- [Neoseeker — Persona 4 Golden July walkthrough](https://www.neoseeker.com/p4golden/July) (accessed 2026-11-30; indexed content; direct page retrieval returned 403): date-specific candidates and study details for July 11–17. The indexed page is a general Golden walkthrough, not a North American Switch in-game test.
- [Ludo.guide — Persona 4 Golden July walkthrough](https://origin.ludo.guide/guide/persona-4-golden/story-progression-walkthrough/july) (accessed 2026-11-30; community verified; covers July 1–16): corroborates July 11 group study, July 13 Kanji study, July 15 Rise study, and separates home study from after-school study. It does not cover July 17.
- [GameFAQs — TenSquare3, Social Links Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) (accessed 2026-11-30; guide heading explicitly XBSX): its per-Social-Link tables index July 12 Study entries under Yosuke, Chie and Yukiko; July 14 under Yukiko; and July 16 under Yosuke, Kanji and Chie. No corresponding July 16 Study entry appears in its Rise section. This is a source-structure comparison, not a consolidated availability list or Switch-specific verification.
- [Zoel/GameFAQs — Persona 4 Golden walkthrough (Vita)](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (accessed 2026-11-30; Vita-only supplementary reference): its July 16 candidate list omits Rise. This is preserved as a platform-limited source disagreement only; Vita calendar equivalence to the North American Switch release is not established, so it is not treated as confirmation that Rise is unavailable.
- [SAMURAI GAMERS — Persona 4 Golden July calendar](https://samurai-gamers.com/persona-4-golden-p4g/calendar-july/) (accessed 2026-11-30; general Golden calendar reference): supplementary cross-check for the July 15 invitation / July 17 book event. Not a Switch-specific in-game observation.
- [Steam Community — 100% Achievements Guide for Persona 4 Golden](https://steamcommunity.com/sharedfiles/filedetails/?id=2314361996) (accessed 2026-11-30; PC/community achievement guide): supplementary cross-check for the July 17 study-group event and Poly-land reward. Not a Switch-specific in-game observation.

No source in this batch is a direct North American Nintendo Switch observation. Neoseeker and Ludo are used as general English Golden references; TenSquare3 explicitly identifies its guide as XBSX; the Steam walkthrough is a PC/community source. Platform limitations remain explicit. The Vita guide is retained only to document the July 16 platform-limited disagreement; it is not treated as Switch-equivalent evidence or used to confirm candidate availability. The Switch port review supports broad Golden content parity only, not fact-specific calendar equivalence.

The July 11–17 study entries are guide-supported candidates, not guaranteed daily availability. July 17 is a conditional entry because it requires accepting the July 15 phone invitation; its event and reward are nevertheless corroborated by multiple sources. July 16 remains a source conflict: Neoseeker includes Rise, while the XBSX and Vita references do not list a matching July 16 Rise study. Neither platform-limited source establishes North American Switch availability. Do not mark the other July dates verified-no-entry without category-complete source review.

**Published v0.8.13 calendar coverage aggregate (192 dates × 13 categories = 2,496 records):** 2,003 not researched; 229 indexed/unverified; 79 verified no entry; 24 conditional; 61 source conflicts; 36 save-dependent; 64 source-cross-checked. These are distinct audit states, not interchangeable quality scores.

## July 2011 optional evening hangouts (v0.8.11 published)

The original v0.8.11 batch audited eight route examples on July 3, 4, 5, 13, 15, 17, 24 and 25. A December 2, 2026 follow-up completes the separate `eveningHangouts` category across all 31 July dates by reviewing TenSquare3's per-Social-Link Optional Events tables alongside its Social Activities Breakdown and the Golden calendar's date-specific evening-availability matrix. The resulting list is source-scoped, not a claim of direct North American Switch observation or guaranteed availability.

| Date | TenSquare3 route example | Golden calendar availability matrix | Steam guide (supplementary) |
|---|---|---|---|
| July 3 | Yukiko (Priestess) | Priestess: Night | Priestess evening schedule includes July 3 |
| July 4 | Daisuke (Strength) | Strength: Night | Strength evening schedule includes July 4 |
| July 5 | Ai (Moon) | Moon: Night | Moon evening schedule includes July 5 |
| July 13 | Chie (Chariot) | Chariot: Night | Chariot evening schedule includes July 13 |
| July 15 | Ayane (Sun) | Sun: Night | Sun evening schedule includes July 15 |
| July 17 | Yukiko (Priestess) | Priestess: Day and Night | Priestess evening schedule includes July 17 |
| July 24 | Chie (Chariot) | Chariot: Night | Chariot evening schedule includes July 24 |
| July 25 | Rise (Lovers) | Lovers: Night | Lovers evening schedule includes July 25 |

### Conditions, location and limits

- The Steam guide describes evening hangouts as classmates-only, non-rank-up interactions; they are unavailable if the player spent time with that classmate during the day. The guide says the evening cutscene can still award additional Social Link points. The Steam page is currently marked removed by Steam Community and its contents are visible only to the owner; treat it as supplementary, not a stable public reference.
- Social Link rank, club choice and prior-hangout state can affect which person/event is available. The route list is one selected playthrough path; the Steam schedule lists additional candidate dates. This batch does not combine all those schedules into a fabricated exhaustive list.
- The Megami Tensei Wiki Golden calendar's July availability matrix marks the corresponding Arcana as Night on all eight route dates (July 17 shows Day and Night). Its legend maps evening availability to the Shopping District for Evening Hangouts. The page is based on a Japanese complete guidebook and explicitly warns that date discrepancies may exist; use it as supplementary date-specific corroboration, not direct Switch confirmation. Exact north/south map sub-areas are not confirmed in this batch.
- The Daisuke/Kou and Ayane/Yumi identities are alternatives determined by club choice. The data displays both alternatives instead of assuming the user's route.
- The original eight route examples remain source_cross_checked. The December 2 per-link audit adds 11 more candidate dates: July 2 (Naoki), 6 (Chie), 7 (Kanji), 11 (Kanji and Strength), 12 (Yosuke and Ai), 14 (Kanji), 16 (Naoki), 18 (Kanji), 29 (Sun), 30 (Naoki) and 31 (Yukiko and Chie). Seven of these date groups match the Golden calendar matrix; July 11's Daisuke/Kou Strength candidate, July 12's Ai/Moon candidate, July 16's Naoki/Hanged Man candidate and July 29's Sun candidate remain source conflicts. July 28 is a separate conflict: the Golden matrix marks Star and Moon as Night, but TenSquare3 does not list an optional hangout for either. Eleven dates have source-scoped no-entry findings: July 1, 8–10, 19–23 and 26–27. All 31 rows are now classified; none of these findings proves that no ordinary NPC or Social Link activity can occur.
- Platform limitation: the GameFAQs Social Activities Breakdown URL is under the Xbox Series X listing and the guide identifies itself as XBSX; the Steam source is a PC/community guide; the calendar location reference is Japanese guidebook-derived. No direct North American Nintendo Switch observation is available for these events. Switch-port reviews support broad content parity only, not fact-specific calendar equivalence.

### December 2, 2026 — expanded 31-date per-link audit

The TenSquare3 XBSX Optional Events page provides per-link July event dates that were not present in the original one-route Social Activities Breakdown. The Daily Plan now lists the additional named candidates separately, preserving club alternatives and treating them as optional, non-rank-up scenes rather than guaranteed appearances.

| Date | Per-link candidate(s) | Classification |
|---|---|---|
| July 2 | Naoki (Hanged Man) | Source-cross-checked |
| July 6 | Chie (Chariot) | Source-cross-checked |
| July 7 | Kanji (Emperor) | Source-cross-checked; calendar says Varies and Night |
| July 11 | Kanji (Emperor); Daisuke/Kou (Strength) | Source conflict: Emperor is corroborated, Strength is not marked Night by the calendar; club route determines Strength identity |
| July 12 | Yosuke (Magician); Ai (Moon) | Source conflict: calendar supports Magician at night but does not mark Moon as Night |
| July 14 | Kanji (Emperor) | Source-cross-checked |
| July 16 | Naoki (Hanged Man) | Source conflict: the calendar does not mark Hanged Man as Night |
| July 18 | Kanji (Emperor) | Source-cross-checked |
| July 29 | Ayane/Yumi (Sun) | Source conflict: calendar does not mark Sun as Night |
| July 30 | Naoki (Hanged Man) | Source-cross-checked |
| July 31 | Yukiko (Priestess); Chie (Chariot) | Source-cross-checked |
| July 28 | No per-link optional-event entry | Source conflict: Golden matrix marks Star and Moon as Night |

The remaining 11 source-scoped no-entry dates are July 1, 8, 9, 10, 19, 20, 21, 22, 23, 26 and 27. The no-entry finding applies only to the reviewed optional-evening-event indexes; it is not proof that no regular NPC or Social Link activity is available. Story/exam restrictions explain several dates. Other Night markers are not automatically converted into named special hangout events.

**Final July category totals:** 15 source-cross-checked dates, 5 source-conflict dates, 11 verified source-scoped no-entry dates, 0 not-researched dates. The 31-date audit preserves all seven research states and does not modify the separate day-off invitation, phone invitation, invitation-trigger, optional-outing or job-shift categories.

### July evening-hangout source register

- [GameFAQs — TenSquare3, Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) (accessed 2026-11-30; XBSX guide heading): primary route-list source for the eight date/person pairs above. The guide author's list is one route example, not a universal schedule or exhaustive availability list.
- [GameFAQs — TenSquare3, Social Links - Optional Events: Base Values and Responses](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) (accessed 2026-12-02; XBSX guide heading): per-Social-Link July optional-evening-event dates used to expand the audit beyond the original eight route examples. Keep the XBSX platform caveat and the source-specific rank/route conditions.
- [Steam Community — HayateButler, Complete Social Link Schedule](https://steamcommunity.com/sharedfiles/filedetails/?id=2156615735) (accessed 2026-11-30; Steam/PC community guide): additional per-Social-Link evening-hangout date schedules and general rules (classmates-only, no rank-up, unavailable after spending time with the classmate during the day). Steam currently marks the page removed from the community and says its content is visible only to the owner. It is supplementary and may not be independently accessible to readers; do not rely on it as the sole evidence.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-30; Japanese complete-guidebook-derived calendar): its July availability matrix marks the relevant Arcana as Night on the eight route dates, and its legend maps evening availability to the Shopping District for Evening Hangouts. The page explicitly warns that date data may contain discrepancies; use it as supplementary evidence, not direct North American Switch confirmation.

**Published v0.8.11 calendar coverage aggregate (192 dates × 13 categories = 2,496 records):** 2,003 not researched; 233 indexed/unverified; 79 verified no entry; 24 conditional; 58 source conflicts; 36 save-dependent; 64 source-cross-checked. The eight new cross-checks change only the confidence classification for those eight existing July evening-hangout rows. No arrays are filled for the other dates and no source-conflict category is overwritten.
## July 2011 special day-off invitations (original v0.8.12 audit; expanded v0.8.23 candidate)

The expanded audit classifies all 31 July dates for the `dayOffInvites` category. It keeps actual day-off event dates separate from phone calls and room-entry invitation triggers, study records, ordinary Social Link meetings, evening hangouts and optional outings.

| Event date | Indexed event | Audit state | Evidence and limitations |
|---|---|---|---|
| July 3 | Ayane/Yumi and Daisuke; Strength and Sun invite bonuses | Source conflict | Neoseeker's July walkthrough describes Ayane/Yumi asking the player to hang out and meeting Daisuke on July 3. The Golden calendar marks a July 3 Special Social Link Invite for Strength and Sun (+10 each; Sun bonus is Ayane-only). TenSquare3's XBSX Day Off Invites table lists Ayane and Daisuke as “07/02 Sunday,” but July 2, 2011 was Saturday. Preserve this date/weekday mismatch; retain July 3 as the event date supported by Neoseeker and the Golden calendar. The July 2 phone trigger is a separate record. |
| July 17 | Conditional group event with Kou/Daisuke, Chie and Yukiko | Conditional entry | Neoseeker and TenSquare3 list the July 17 group event; the Golden calendar marks Strength, Priestess and Chariot special-invite bonuses. It is the same group-study event already indexed under Study opportunities, not a second appointment. Accepting the July 15 invitation is required. Published rank conditions differ by Strength club route, so no universal threshold is added. |

### Conditions, category boundaries and limits

- **July 3 date discrepancy:** TenSquare3's Day Off Invites index says “07/02 Sunday” for Ayane and Daisuke, but July 2, 2011 was Saturday. Neoseeker's July 3 walkthrough and the Golden calendar place the event on Sunday, July 3. Keep the source discrepancy visible rather than silently correcting TenSquare3. The July 2 Sun-Arcana phone trigger is a separate category and remains on July 2.
- **Club-dependent identity:** the Sun-Arcana person is Ayane in the Music Club route or Yumi in the Drama Club route. The Strength link is Daisuke in the Soccer Club route or Kou in the Basketball Club route where relevant; the July 3 event sources specifically name Daisuke and Ayane/Yumi.
- **July 17 event identity:** the July 17 day-off invitation and the studyActivities entry describe one group-study event. It must not be rendered or interpreted as two free-time appointments. The event depends on accepting the July 15 room-entry phone invitation and carries the missable Poly-land book choice.
- **Rank conditions:** the published guides disagree about the Strength-rank window across the two club variants. Preserve route-specific uncertainty; do not add a universal rank threshold or infer that the event is guaranteed.
- **Platform limits:** TenSquare3's GameFAQs guide identifies itself as XBSX; the Golden calendar is Japanese complete-guidebook-derived and warns of possible date discrepancies; Neoseeker is a general Persona 4 Golden walkthrough. These are supplementary Golden references, not direct North American Nintendo Switch observations.
- **Expanded 31-date coverage:** July 3 remains `source_conflict`; July 17 remains `conditional_entry`; the other 29 dates are `verified_no_entry` for this category only. The absence is source-scoped: TenSquare3's complete Day Off Invites index lists only the July 3 (mislabelled July 2 Sunday) and July 17 entries, and the Golden calendar's full July schedule marks special invites only on July 3 and July 17. Its July 15 row is the invitation trigger for July 17, not a separate event date. This does not exclude phone invitations, invitation triggers, study events, regular Social Link meetings or optional outings.
- **Published aggregate (192 dates × 13 categories = 2,496 rows):** 2,003 not researched; 233 indexed/unverified; 79 verified no entry; 24 conditional; 59 source conflicts; 36 save-dependent; 64 source-cross-checked. Only the July 3 dayOffInvites row changes from indexed/unverified to source_conflict. PR #46 was squash-merged at `729011b87399a6b012c9eedf18ea9e2fe0681eb4`; GitHub Pages deployment 46498908282 succeeded and post-merge main smoke 46498910657 passed 646/646.

### July day-off invitation source register

- [Neoseeker — Persona 4 Golden July walkthrough](https://www.neoseeker.com/p4golden/July) (accessed 2026-11-30; indexed excerpt, direct page retrieval returned 403): July 3 describes Ayane/Yumi asking the player to hang out with Daisuke; July 15 describes the room-entry call from Kou for the July 17 group study; July 17 describes the conditional group study and Poly-land book choice.
- [TenSquare3 — Social Activities Breakdown, GameFAQs](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) (accessed 2026-11-30; XBSX guide heading): Day Off Invites table lists Ayane and Daisuke as “07/02 Sunday” and Daisuke/Chie/Yukiko on July 17. Retain the July 2 weekday/date discrepancy; do not treat this source as Switch confirmation.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-30; Japanese complete-guidebook-derived calendar): July 3 lists Strength and Sun special invite bonuses, with the Sun bonus tied to Ayane; July 15 records the room-entry invite for July 17; July 17 lists Strength, Priestess and Chariot special-invite bonuses. The page warns that date discrepancies may exist.
- [SAMURAI GAMERS — Persona 4 Golden July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/) (accessed 2026-11-30): supplementary cross-check for July 17 event and Poly-land reward; not a direct North American Switch observation.
- [LUDO.guide — Persona 4 Golden July walkthrough](https://www.ludo.guide/guide/persona-4-golden/story-progression-walkthrough/july) (accessed 2026-12-02; community-verified walkthrough covering July 1–16): records the July 3 Ayane/Yumi day-off invitation and July 15 Kou invitation trigger for the Sunday study event. It supports the trigger/event distinction but does not cover July 17–31, so it is not used alone to infer later-month absences.

## July 2011 phone invitations (v0.8.14 published)

This batch audits the two existing July `phoneInvitations` records (July 2 and July 15) and their corresponding `invitationTriggers` notes. It does not add phone invitations, move accepted activities, or merge phone calls with day-off events, study opportunities, ordinary Social Link availability, evening hangouts or other outings.

| Trigger date | Existing invitation | Accepted activity | Audit result |
|---|---|---|---|
| July 2 | Sun-Arcana phone invitation | July 3 day-off interaction | Source conflict. Zoel's P4G Vita day-by-day walkthrough describes the July 3 Sun activity as available by a phone call from the previous day, supporting July 2. Neoseeker's July walkthrough also supports the prior-day trigger. The Golden calendar places a Phone1 marker on July 3 under a different Arcana column and warns that its Japanese guidebook-derived matrix needs research. TenSquare3's XBSX optional-events tables show two July 3 Phone Call entries: in both Strength club-variant tables, a July 3 Phone Call awards +10 Sun-Arcana CP with the condition "Accept Sun's Invite"; in the Sun (Ayane) table, another July 3 Phone Call awards +10 Strength CP with no listed condition. These are separate route-table entries; neither explicitly identifies whether it is the previous-day invitation call or a separate follow-up. Keep July 2 as the trigger and July 3 as the activity date. |
| July 15 | Strength-Arcana room-entry/phone invitation | July 17 conditional group-study/day-off event | Source conflict. The July 15 room-entry trigger is consistently listed, but the Strength-rank eligibility notes disagree across club variants and guides. Keep the trigger on July 15 and the accepted activity on July 17; do not encode a universal rank prerequisite. |

### July phone-invitation source register

- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (accessed 2026-11-30; Vita guide): the July 3 Sun-Arcana event is described as available via a “Phone Call from Yesterday”, supporting July 2 as the call/trigger date. The July 15 room-entry call is described as the prerequisite for the July 17 event. The guide is a supplementary Vita reference, not direct North American Switch observation.
- [Neoseeker — Persona 4 Golden July walkthrough](https://www.neoseeker.com/p4golden/July) (accessed 2026-11-30; indexed excerpt, direct page retrieval returned 403): supports the July 3 Sun day-off activity and the July 15 room-entry call for July 17. Treat the excerpt as secondary evidence; no direct Switch observation is claimed.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-30; Japanese complete-guidebook-derived calendar): the July 3 availability row contains a Phone1 marker under a different Arcana column from the day-by-day Sun-Arcana evidence. The page defines Phone1 as a call marker and explicitly warns that the matrix needs research and may contain date/data discrepancies. Preserve this unresolved alignment; do not infer that it identifies the Sun invitation.
- [TenSquare3 — Social Links: Optional Events: Base Values and Responses](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) (version 2.8.7, updated 2025-12-18; accessed 2026-11-30; XBSX guide heading): its two Strength club tables separately list a July 3 Phone Call with +10 Sun-Arcana CP conditioned on accepting the Sun invite, while the Sun (Ayane) table lists another July 3 Phone Call with +10 Strength CP and no condition. The guide does not state whether either is the previous-day invitation call or a separate follow-up; retain that relationship as unresolved and do not move the trigger. Its July 15 phone-call rows give different eligibility notes for Football and Basketball variants.
- [KADFC — Persona 4 Golden Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65282) (accessed 2026-11-30; Vita guide): its route notes identify the July 15/17 Strength event as missable and report that the Basketball variant does not trigger at ranks 5 or 6. This is route-specific evidence, not a universal rule.
- [PlayStationTrophies — Persona 4 Golden Trophy Guide](https://www.playstationtrophies.org/game/persona-4-golden-v0/guide/) (accessed 2026-11-30; PS4 guide): supplementary evidence for the Basketball rank 5–6 restriction, no equivalent Soccer restriction, and the maxed-link exclusion. This does not establish North American Switch behavior.
- [GameFAQs — Persona 4 Golden guide listed under Nintendo Switch](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652) (accessed 2026-11-30): the guide page is listed under Switch, but the guide body identifies itself as a 2013 Vita walkthrough. Its July 3 day-off entry supports the event date, not a direct Switch phone-trigger observation; classify it by the guide body's stated platform.

### Reconciliation, category boundaries and limits

- **July 2:** retain the phone invitation on July 2 and the accepted Sun-Arcana activity on July 3. The Golden calendar's July 3 Phone1 marker remains unresolved because it appears under a different Arcana column; TenSquare3's XBSX guide lists two July 3 Phone Call entries: Strength club tables show +10 Sun-Arcana CP conditioned on accepting the Sun invite; the Sun (Ayane) table separately shows +10 Strength CP with no condition. Neither is explicitly identified as the July 2 invitation call. Do not merge these markers or move the trigger.
- **July 15:** the room-entry check belongs on July 15. Zoel's older Vita guide, TenSquare3's two XBSX club-variant tables, KADFC and PlayStationTrophies do not yield one universal Strength-rank threshold. Preserve the variant/source disagreement and leave eligibility conditional.
- **July 17:** the existing `studyActivities` and `dayOffInvites` rows still describe one group-study event, not two appointments. It remains conditional on accepting the July 15 invitation; the missable Poly-land choice remains attached to that event.
- The July 3 special day-off date/weekday discrepancy (TenSquare3 labels “July 2 Sunday”, although July 2, 2011 was Saturday) remains in the separate `dayOffInvites` audit. Do not reuse it as evidence about the phone trigger.
- The July 1 optional movie message remains an `invitationTriggers` / `optionalOutings` matter, not a phone invitation. June 11 → June 12 is outside this batch.
- Only the July 2 phone-invitation and invitation-trigger rows change classification, from indexed/unverified to source conflict. July 15 remains source-conflicted. The other 29 July phone-invitation dates remain not researched; no empty arrays are converted to verified absences.
- **Platform and confidence:** sources are Persona 4 Golden references, but include Vita, XBSX, PS4 and a Japanese guidebook-derived calendar. The Switch-listed GameFAQs page's guide body identifies Vita. Broad Golden equivalence is supplementary only; no direct North American/USA Nintendo Switch observation is claimed. Source verification is separate from in-game encounter confirmation and save-specific availability.
- **Published v0.8.14 correction:** PR #49 corrects the July 2 coverage detail's TenSquare3 attribution. The source table lists a July 3 Phone Call under Sun (Ayane), with +10 Strength CP and no stated condition; it does not identify whether this is the previous-day invitation call or a separate follow-up. The correction does not change the July 2 trigger, July 3 activity, coverage statuses or aggregate. PR #49 merged at `9227e881f7433999ef79dc8b4a4bffa5009b11d9`; GitHub Pages deployment [46507173421](https://github.com/smudge3000/p0gger0n1/actions/runs/46507173421) succeeded and post-merge main smoke [46507176071](https://github.com/smudge3000/p0gger0n1/actions/runs/46507176071) passed 655/655. Published cache: `inaba-web-v0814-july-phone-source-note-1`. No direct North American Switch observation is claimed.
- **v0.8.15 correction candidate:** the published v0.8.14 app note captured the unconditioned Sun-table July 3 Phone Call but omitted the separate Strength-club table entries conditioned on accepting the Sun invite. Candidate v0.8.15 records both entries without treating either as the original July 2 invitation call. No event dates, coverage classifications or aggregate change. Candidate cache: `inaba-web-v0815-july3-call-source-reconcile-1`; PR #51 is pending exact-head Actions.
- **Published v0.8.14 aggregate (192 dates × 13 categories = 2,496 rows):** 2,003 not researched; 229 indexed/unverified; 79 verified no entry; 24 conditional; 61 source conflicts; 36 save-dependent; 64 source-cross-checked. PR #48 was squash-merged at `648bfafd285bb95cc3e4590e8f80cec4ae6d55c9`; GitHub Pages deployment [46505096465](https://github.com/smudge3000/p0gger0n1/actions/runs/46505096465) succeeded and post-merge main smoke [46505098116](https://github.com/smudge3000/p0gger0n1/actions/runs/46505098116) passed 655/655. Published cache: `inaba-web-v0813-july-phone-invitations-1`. No save keys/schema, localStorage, JSON backup/restore, personal defaults or service-worker offline behavior beyond the cache version change. Visual QA has not been performed.

## Persona 4 Golden research — base levels 1–40 (2026-11-29)

### Source register and roles

- [ArcanaFuse — P4 Golden Persona database](https://arcanafuse.com/p4-golden/personas/) (accessed 2026-11-29; high confidence for the listed base-level 1–40 profile fields): canonical roster, Arcana, base levels, five base stats, seven affinities, special-fusion markers and individual natural skill progression. Blank affinity cells are explicitly treated as normal.
- [ArcanaFuse — P4 Golden fusion chart](https://arcanafuse.com/p4-golden/fusion-chart/) (accessed 2026-11-29; high confidence for the 24×24 Arcana chart): formula source for the normal two-Persona matrix. The chart includes no-result combinations and the calculator's special rules.
- [VelvetCalc — P4G compendium](https://velvetcalc.com/p4g/compendium/) and [fusion calculator](https://velvetcalc.com/p4g/) (accessed 2026-11-29; independent cross-check): 205-entry roster, base levels, normal recipe outputs, special recipes and protagonist-level gates. [Fusion rules](https://velvetcalc.com/p4g/guides/how-fusion-works/) are used to cross-check result-level selection and same-Arcana behavior.
- [Megami Tensei Wiki — Personas in Persona 4 Golden](https://megatenwiki.com/wiki/Personas_in_Persona_4_Golden) and [P4G Persona profiles](https://persona.mtwildwood.net/p4g/personas/) (accessed 2026-11-29; high confidence for P4G-specific location/profile fields): Persona locations, acquisition methods, Shuffle Time flags, individual profile notes and special-fusion conditions. The profile pages are used only for their Persona 4 Golden sections.
- [GameFAQs — P4G dungeon tables](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/dungeons) (accessed 2026-11-29; medium confidence, independent dungeon-table cross-check): specific dungeon Shuffle Time pools and enemy/dungeon context. A missing entry in one dungeon table is not proof that no Shuffle Time pool exists.
- [GameRiv — Persona 4 Golden: All Personas and How to Get Them](https://gameriv.com/persona-4-golden-all-personas/) (accessed 2026-11-29; directly reopened 2026-12-04; secondary aggregate profile/acquisition cross-check): the article claims 226 recruitable forms and includes base levels, five stats, weaknesses and acquisition methods, plus the three Fortune evolution forms' stat modifiers. It is not platform-labelled or direct Switch evidence. Preserve the Yatsufusa level 40 claim against level 49 in ArcanaFuse, VelvetCalc and MTWildwood; the Sukuna-Hikona stat discrepancy against the Megami Tensei Wiki P4G section; Hariti's missing Heaven entry; Mother Harlot's Magatsu Mandala versus Magatsu Inaba label; Tzitzimitl's narrower Yomotsu-only claim; and Alilat's Yomotsu-plus-Fusion claim against the roster's Fusion-only classification. GameFAQs Vita dungeon evidence corroborates Heaven + Magatsu Inaba for Hariti and Mother Harlot. The article does not supply complete affinity or natural-skill profiles for the Fortune forms. See sections 27.5 and 46 of PERSONA_DATABASE_RESEARCH.md; preserve conflicts rather than treating omissions as negative evidence.
- [hXcHector — P4G Persona Guide](https://www.hxchector.com/persona-4-golden-walkthrough/persona-guide/) (accessed 2026-11-29; medium confidence, independent aggregate method cross-check): 206-Persona list with Start, Shuffle, Fuse, Shuffle/Fuse and max-Social-Link method labels. It does not provide a reliable dungeon-specific pool for every Persona; conflicting method labels are retained rather than converted into invented dungeon locations.
- [Persona 4 Golden Fusion Simulator](https://persona-fusion.web.app/p4g) (accessed 2026-11-29; secondary cross-check only): independent inheritance-type labels and Persona index comparison. It does not publish the eligible skill-category matrix used by the app, so it cannot resolve category-level disagreements by itself.
- [Megami Tensei Wiki — P4G inheritance reference](https://megatenwiki.com/wiki/Skill_Inheritance) and [ibunroku — P4G database](https://www.ibunroku.com/p4g) (accessed 2026-11-29; medium confidence): inheritance type/category references. The main P4G chart omits an Ailment row; the dedicated P4G chart is used for provisional Ailment category sets. Support category disagreements remain explicit.
- [Megaten Fusion Tool — P4 data repository](https://github.com/aqiu384/megaten-fusion-tool/tree/master/src/app/p4/data) (accessed 2026-11-29; secondary data cross-check): Persona base data, skill rows/effects and special recipe references. Its Golden fusion chart is not used for recipe generation because its 23×23 table differs from the current ArcanaFuse 24×24 chart. No code, guide prose or artwork is copied; licensing/reuse terms must be rechecked before future bulk reuse.
- [Megami Tensei Wiki — Skill Cards in Persona 4 Golden](https://megatenwiki.com/wiki/Skill_Cards_in_Persona_4_Golden) (accessed 2026-11-29; high-confidence candidate catalogue): skill-card names, Velvet Room prices, Shuffle Time ranks and Chagall Persona/levels. The page explicitly omits skills that have no card.
- [GameFAQs — Skill Card List](https://gamefaqs.gamespot.com/boards/641695-persona-4-golden/71090443) (accessed 2026-11-29; community cross-check): card names, Chagall Persona/level and Shuffle Time rank. Treat as secondary community evidence, not the sole authority.
- [Zoel — P4G Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) and RPG Site — Empress Social Link fusion solutions (specific URL omitted from this spoiler-safe index because its canonical slug contains an unconfirmed character name; accessed 2026-11-29; P4G-specific route references): fixed special-fusion recipe chains and advanced-fusion timing. GameFAQs calendar and hXcHector identify July 10 as the general four-to-six-Persona fusion-menu unlock; the GameFAQs Empress request guide and RPG Site identify July 20 for the specific Cross/Star recipes. These are separate milestones, not contradictory dates. Check in-game.

### Current local dataset and acquisition audit

- data/persona-index.js contains 90 full base-level 1–40 profiles, 598 natural skill progression rows, five stats and seven affinities per profile, inheritance metadata, acquisition methods, protagonist-level gates, explicit Social Link/story/unlock status fields and field-level provenance.
- data/persona-skills.js contains 183 natural skill definitions. It does not contain a skill-card catalogue or per-card acquisition locations.
- data/persona-fusion.js contains 6,160 normal two-Persona recipes across 88 normal-fusion-eligible results, two fixed special recipes, and a 205-entry ingredient index. Out-of-range ingredients remain summary-only. Triangle Spread is not included.
- Acquisition counts overlap: 75 profiles have a source-listed candidate pool; 14 have unresolved route-existence disagreements (13 with no candidate pool assigned and one with two GameFAQs candidate locations opposed by a Fusion-only classification in the Megami Tensei Wiki aggregate); two profiles are not applicable (the starting Persona and a fixed-special-fusion Persona). Two additional source-listed profiles have location-only disagreements: an additional earlier-dungeon claim versus later-dungeon-only entries in GameFAQs and GameRiv. Do not invent missing locations.
- Prerequisite status breakdown: all 90 have no Persona-specific Social Link gate identified in consulted sources for this level band; story/route statuses distinguish 75 dungeon-access-dependent profiles, 12 ingredient-access route-dependent profiles, two special-spread unlocks and the starting Persona. All 90 record a minimum protagonist fusion level equal to base level. Eighty-eight have no additional Persona-specific unlock identified; two fixed special-fusion results record separate spread-menu and recipe-availability milestones.
- 88 profiles are normal-fusion eligible; two profiles require fixed special fusion only. The starting Persona is also represented as an initial acquisition route. Normal fusion result level gates are mandatory. Shuffle Time is an optional, route-dependent acquisition method where a pool is listed.
- No max-Social-Link-only result was identified in the consulted sources for the base-level 1–40 set. socialLinkRequirementStatus is no_persona_specific_social_link_gate_found_in_consulted_sources for all 90 profiles; this is scoped to the consulted sources and level band, not a universal claim. No individual Persona-specific story prerequisite was identified for normal-fusion results; dungeon/ingredient access and special-spread unlocks remain separate route conditions.
- The two fixed special-fusion profiles have mandatory Cross Spread / Star Spread requirements. The advanced fusion menu is documented as opening July 10; the specific Cross/Star recipes are documented as available July 20. These are separate milestones, not a source disagreement. Check the Velvet Room in-game.

### Inheritance, skill-name and fusion-count disagreements

- 77 inheritance profiles are cross-checked. Nine Ailment profiles remain provisional at the eligible-category level: the P4G Fusion Simulator independently corroborates the Ailment type label, but does not publish the category matrix; the dedicated ibunroku P4G chart remains the category source while the main P4G chart omits an Ailment row.
- Four Support profiles retain category-level source disagreements: the Megami Tensei Wiki P4G chart treats Support and Almighty as the same broad type, while ibunroku lists a narrower Support set. The P4G Fusion Simulator corroborates the Support type label only; it does not resolve eligible categories.
- One level-32 passive has a terminology disagreement: ArcanaFuse uses “Panic Boost” while other P4G skill references use “Confuse Boost” for the same learned level/effect. The local data retains the current P4G English skill name and records the alternate label.
- One normal-fusion target has a documented recipe-count disagreement: VelvetCalc/ArcanaFuse formula count 241 versus the MTW calculator count 240. The selected 241 recipe list follows the documented ArcanaFuse chart formula; the UI keeps the disagreement visible. The Megaten Fusion Tool 23×23 chart mismatch is separately documented and excluded from recipe generation.

### Outstanding Persona research

- Skill-card locations are not indexed. The natural-skill catalogue contains 183 natural skill definitions and no card-location records; it is not a complete skill-card list. The card catalogue needs its own stable records for canonical skill name/category, card rank, first-acquisition method, source-specific dungeon range, Chagall donor Persona and learn level, Marie purchase price, Tanaka availability, source IDs and discrepancy status.
- Recipe-specific inherited-skill chains are not stored. The normal fusion matrix records ingredient pairs and result eligibility, not a guaranteed skill-transfer path. The current research stage is building a curated, source-backed worked-route layer; it is not a generic chain planner.
- Do not mark either research item complete until the records, provenance, spoiler gates and regression tests are implemented and verified.

### Skill-card acquisition source audit (2026-11-29)
- Public spoiler note: D01–D10 are neutral source labels in progression order. Exact story-location names are intentionally omitted from public documentation and must remain behind the existing in-app confirmation safeguards.

**Source roles**
- [Megami Tensei Wiki — Skill Cards in Persona 4 Golden](https://megatenwiki.com/wiki/Skill_Cards_in_Persona_4_Golden) (accessed 2026-11-29): broad candidate catalogue of card names, Shuffle Time rank, Marie purchase price, Chagall donor Persona/level and first-acquisition exceptions. The page cites the Japanese *Persona 4 The Golden: The Complete Guide* (2012), pp. 376–403. Treat the wiki transcription as a strong candidate source, not as independently verified in-game data.
- [GameFAQs — TenSquare3 Skill Cards](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/skill-cards) (version 2.8.7, updated 2025-12-18; accessed 2026-11-29): rank-by-dungeon ranges, card names and Marie prices.
- [GameFAQs — Raidramon0 Skill Card Guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/82141/card-lists) (updated 2025-09-05; accessed 2026-11-29): card ranks, dungeon availability and Persona/learn-level cross-reference.
- [HayateButler — Acquiring Skill Cards Guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2172991467) (updated 2025-05-31; accessed 2026-11-29): Shuffle Time rank pools, the lower-rank-drop caveat, Chagall donor Persona list, first-acquisition exclusivity and Marie registration/re-purchase behavior.
- [AppMedia — P4G dungeon data pages](https://appmedia.jp/p4g/) (Japanese; accessed 2026-11-29): per-floor Shuffle Time skill-card rank tables for [D01](https://appmedia.jp/p4g/76423171), [D02](https://appmedia.jp/p4g/76423174), [D03](https://appmedia.jp/p4g/76423177), [D04](https://appmedia.jp/p4g/76423180), [D05](https://appmedia.jp/p4g/76423183), [D06](https://appmedia.jp/p4g/76423186), [D07 / D08](https://appmedia.jp/p4g/76423189), [D09](https://appmedia.jp/p4g/76423192) and [D10](https://appmedia.jp/p4g/76423195). Use as an independent Japanese cross-check for floor-specific rank availability, not as a per-card drop guarantee.
- [Koro The Silver Wolf — Persona 4 Golden 100% Skill Cards Checklist](https://steamcommunity.com/sharedfiles/filedetails/?id=3413800264) (updated 2025-03-20; accessed 2026-11-29) and its [linked Google Sheet](https://docs.google.com/spreadsheets/d/19An92OM6JJShcBozTvbhuI_0KR9GumZqlKMezm2fXRw/edit?usp=sharing): compiled card names, Chagall donor Personas/learn levels and per-card Shuffle Time ranks. The author says the checklist compiles several guides and credits Jakkufurosuto for the location list; treat as a useful compilation, not an independent primary source.
- [Bright Rock Media — Persona 4 Golden Skill Cards Full Guide](https://brightrockmedia.com/persona-4-golden-skill-cards/) (2025-10-23; accessed 2026-11-29): independent rank pools, dungeon ranges and selected Chagall-exclusive sources. Its Chagall list is selective, not a complete donor catalogue.
- [Kamigame — P4G Skill Card list and recommendations](https://kamigame.jp/p4g/page/248358894089320601.html) (accessed 2026-11-29; Japanese): broad card list with Shuffle Time rank, Marie price and Chagall donor Persona/level. Cross-check English names against MTWildwood; retain Japanese names only as provenance aliases.
- [Persona MTWildwood — Nervundi (Japanese name シシリディ)](https://persona.mtwildwood.net/ja/p4g/items/nervundi/) and [Matarukaja]
- [Megami Tensei Wiki — Tanaka's Shady Commodities](https://megatenwiki.com/wiki/Tanaka%27s_Shady_Commodities) (accessed 2026-11-29): P4G Growth 2 and Auto-Mataru TV-shopping bundles and dates; distinguish bundle prices from Marie repeat-purchase prices.

**Findings and unresolved differences**
- The card index must remain separate from the 183 natural-skill definitions. Some card skills are not represented in the current natural-skill dataset; absence there does not mean that no card exists.
- First acquisition is not one uniform route. Sources distinguish Shuffle-Time-only cards, Chagall-only cards and cards with additional Tanaka's Amazing Commodities availability. The P4G TV-shopping program airs Sunday, Monday and Tuesday; the two documented card offers occur on Monday/Tuesday, not Sunday. Once a card is registered with Marie, sources report that copies can be purchased; this is a repeat-purchase route, not the first-acquisition location.
- Dungeon rank bands are not safely treated as exclusive. The Steam guide explicitly notes that lower-rank cards can still drop in later dungeons, although its displayed ranges omit low-probability drops.
- **D09 conflict:** TenSquare3 and Bright Rock Media list ranks 4–10; Raidramon0, the Steam guide and Koro's checklist say there are no Shuffle Time skill cards there. AppMedia's D09 page has no skill-card rank table. The majority of consulted sources say none, but retain TenSquare3/Bright Rock as an explicit contrary claim until in-game verification.
- **Rank conflicts:** Assault Dive is rank 3 in the Megami Tensei Wiki, AppMedia, Steam, Bright Rock, Kamigame and Koro's checklist, while TenSquare3 also lists it under rank 2. Rank 3 is majority-supported; retain TenSquare3's rank-2 listing as a source-specific discrepancy. Trafuri is rank 4 in the Megami Tensei Wiki, TenSquare3, Kamigame and AppMedia, rank 3 in the HayateButler Steam guide, and rank 2 in Koro's checklist. Do not collapse these three claims to one canonical rank until in-game verification.
- **Japanese-name alias:** Kamigame lists シシリディ (Sicilidi) at rank 2; MTWildwood's multilingual item page maps that Japanese name to English Nervundi. Treat this as one card/skill, not an additional entry. The Megami Tensei Wiki lists Nervundi at rank 2 and marks it Shuffle-Time-first-acquisition-only.
- **Price conflict:** TenSquare3, Kamigame and individual MTWildwood item pages list Matarukaja, Marakukaja and Masukukaja at ¥35,000; the Megami Tensei Wiki aggregate table lists ¥25,000. ¥35,000 has broader support, but retain the aggregate-table disagreement until in-game verification.
- The Megami Tensei Wiki first-acquisition footnotes identify 15 Shuffle-Time-only cards (Sonic Punch, Single Shot, Assault Dive, Double Fangs, Twin Shot, Patra, Re Patra, Posumudi, Mutudi, Nervundi, Rebellion, Trafuri, Traesto, Absorb Physical and Null Poison), five Chagall-only cards (Debilitate, Heat Riser, Unshaken Will, Victory Cry and Insta-Heal), and two supplementary Tanaka offers (Growth 2 and Auto-Mataru). Treat these as candidate classifications pending row-by-row reconciliation with Kamigame and the Steam guide. The English table contains 220 rows by category count; this is a working source-table count, not a finalized game-wide unique-card total.
- Tanaka TV-shopping bundles: Growth 2 appears July 11 (Monday) in a ¥24,800 bundle with two Hell Magatama; Auto-Mataru appears January 10 (Tuesday) in a ¥49,800 bundle with two Wasabi Jelly. These are not Marie repeat-purchase prices (the card catalogue lists ¥40,000 and ¥80,000 respectively). Record these as skill-card acquisition facts, not as daily-calendar research.
- **AppMedia floor-specific rank matrix:** D01: floors 1–3 rank 1, floors 4–7 ranks 1–2; D02: all floors ranks 1–3; D03: floors 1–2 ranks 1–3, floors 3–10 ranks 1–4; D04: all chapters ranks 2–6; D05: B1–B2 ranks 3–6, B3–B8 ranks 3–7; D06: 1st/2nd D06 ranks 4–7, 4th–9th D06 ranks 4–10 (the table omits 3rd D06, so do not infer it); D07: all floors ranks 5–10; D08: all floors ranks 4–10; D10: 1st–6th and 8th floors ranks 5–10, 7th floor ranks 7–10. AppMedia does not publish a skill-card rank table for D09.
- **Dungeon-range disagreements:** AppMedia's detailed table includes rank 1 in early Marukyu floors and rank 2 in D04, while GameFAQs TenSquare3/Raidramon0 and the HayateButler Steam guide summarize those dungeons as ranks 2–4 and 3–6. AppMedia gives D06 rank 10 on later floors, while the English range lists stop at rank 9. AppMedia separates D07 (5–10) from D08 (4–10), while English guides often report D07 as one combined 4–10 location. Preserve the per-source and per-floor claims; do not turn one broad range into a universal rule.
- The Steam guide says Chagall Cafe in Okina City unlocks after three scooter outings, is visited during the day for ¥5,000, and provides one card extraction per visit from an eligible Persona; it says the first visit yields Dia. It also says the card icon disappears after extraction, but a re-summoned Persona can be used to extract again. Treat the access/timing details as Steam-source claims until checked in-game.
- The Steam guide says a card can be registered with Marie after obtaining it and then repurchased in unlimited copies. TenSquare3's wording says the card must first be farmed from a dungeon, which is too narrow for Chagall-only cards; keep the source wording conflict visible.
- Steam currently flags the HayateButler guide as removed from the community, although its page text remains accessible. Retain it as archived secondary evidence, not independent confirmation.
- Source spellings and labels contain variants/typos (for example Magaru/Tarakaja and Fast Heal/Speedy Recovery). Normalize to canonical P4G skill names from the local skill catalogue, retaining alternate spellings only as provenance aliases. Do not create duplicate skills from guide typos.
- Chagall donor names and learn levels, dungeon locations and late-game card sources are acquisition details. Their rendered display must respect encounter confirmation and the independent seven-day future-detail boundary. Name visibility never confirms an encounter.
- No card dataset or UI has been added. Full row-by-row reconciliation, unique catalogue count, all donor levels and remaining price/rank differences remain outstanding. The 220-row count is only the current English source-table count. The current findings are research checkpoints, not a complete catalogue.

### Recipe-specific inherited-skill chain source audit (2026-11-29)

**Source roles**
- [RPG Site — Persona 4 Golden Empress Social Link fusion solutions](https://www.rpgsite.net/feature/9837-persona-4-golden-fusion-solutions-for-the-empress-social-link-margaret) (accessed 2026-11-29): P4G-specific worked solutions for the Empress requests, including intermediate Personas, required skills, learn levels and special spreads.
- [GameFAQs — Zoel, Persona 4 Golden Guide and Walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (version 0.83, updated 2013-01-14; accessed 2026-11-29): independent Empress request routes and skill-card alternatives. The author explicitly warns that much of the guide is based on the original PS2 guide with Vita revisions and may retain copied errors; use only P4G-specific request material as secondary evidence.
- [GameFAQs — TenSquare3 Persona 4 Golden walkthrough, May](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/may), [June](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/june) and [September](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/september) (version 2.8.7, updated 2025-12-18; accessed 2026-11-29): chronological worked fusion tables with ingredients, skills to pass, skills learned later and route-specific notes. These are one recommended progression/build route, not an exhaustive list of valid recipes or guaranteed transfer outcomes.

**Current cross-check**
- The Empress ranks 2–10 provide a useful first set of worked skill-transfer cases. Ranks 2–7 have been checked against the candidate's 6,160 normal two-Persona matrix, fixed special recipes and receiving-Persona inheritance categories. The app does not yet store these chains.
- Normal recipes for the early requests and the later two-Persona Megido route were checked against the existing candidate normal-fusion matrix. The target skill is present on a source ingredient at the stated or innate level, and the local inheritance metadata permits the requested skill category on the in-range receiving Persona for the checked cases.
- The four-Persona and five-Persona ingredient sets for the in-range special requests match the existing Cross Spread and Star Spread records. The current source-supported Auto-Sukukaja route uses the intermediate Persona that learns the skill at level 20 before the five-Persona result.
- The later three requests target Personas outside the completed level 1–40 full-profile band. Their source-backed routes remain provisional until the result recipes, donor learnsets and special-spread ingredients are cross-checked against additional P4G-specific data.
- Triangle Spread alternatives appearing in the guides are explicitly excluded from this stage. Where a request has a non-Triangle normal-fusion route, prefer that route for the first indexed example.
- A guide's selected route must be represented as a **worked source route**, with each intermediate recipe and the exact ingredient carrying the skill. It must not be described as the only valid route, a guaranteed skill transfer or a universal planner. Verify the receiving Persona's inheritance type/category at every step; a skill being present on an ingredient is not sufficient.
- Preserve card-based alternatives as separate routes, not as hidden assumptions. A card can replace an inheritance step only when the card's first-acquisition source and target skill compatibility are verified.
- Verified in-range worked routes: (2) Ippon-Datara with Sukukaja via Sylph + Archangel (Sylph has Sukukaja innately) or Ghoul Lv.10 + Obariyon; (3) Matador with Mahama via Anzu Lv.19 + Berith; (4) Gdon with Rampage via Matador + Ippon-Datara (Rampage donor Ippon-Datara Lv.21 or Matador Lv.27), Ares Lv.28 + Shiisaa, or Legion Lv.23 + Ares; (5) Neko Shogun with Bufula via King Frost + Hua Po -> Kusi Mitama, then the fixed four-Persona Cross Spread; (6) Black Frost with Auto-Sukukaja via Anzu Lv.20 + Sylph/Apsaras -> Jack Frost, then the fixed five-Persona Star Spread; (7) Yatagarasu with Megido via Taotie + Cu Sith -> Ares, then Ares + Black Frost -> Yatagarasu. Every listed normal pair is present in the candidate matrix; each receiving Persona permits the target skill category. The Neko Shogun and Black Frost special ingredient sets match the fixed recipe records.
- Ranks 8–10 target Yatsufusa (Lv.49), Ganesha (Lv.50) and Trumpeter (Lv.67), outside the completed full-profile level 1–40 band. Keep their guide routes provisional; do not add them as complete profiles or recipes. Triangle Spread alternatives remain excluded.
- No chain dataset or UI has been added. The first implementation should store source IDs, route steps, ingredient/result IDs, skill donor and learn level/card source, fusion type, target inheritance eligibility, story/level gates, alternate routes, confidence and spoiler tier.

### Spoiler and publication status

- In published v0.8.4, all 205 Persona names are searchable in the Persona Index, with detailed fields for 90 full profiles still behind explicit encounter/roster confirmation and 115 entries labelled summary-only. Ten player-known Social Link names appear as name-only directory entries. These exceptions do not unlock character-specific descriptions, schedules, candidate rows, search results, quest details or recommendations; a global name mask alone is not sufficient. Dates, levels, routes and walkthrough listings never count as encounter confirmation. These changes are included in the published v0.8.4 release.
- The seven-day future-detail boundary remains separate from encounter confirmation. Explicit future reveal does not bypass identity confirmation.
- Raw repository files are public and are not encrypted. Spoiler protection is a rendered-UI safeguard, not secrecy of source files.
- Current publication: v0.8.4 is merged on `main` at `348022c3dc8867b267f5d965140085b74c614b8b`; PR #33 is closed/merged. GitHub Pages deployment run 46341206460 and post-merge main smoke run 46341207225 both succeeded. Final PR-head mocked-DOM run 46340453991 passed 565/565 on `9509cf4e7827d365c64745a188b393cabcc62725`. The live URL could not be retrieved during verification, so real-browser/mobile visual QA remains outstanding. PRs #31 and #32 remain separate research proposals; they are not part of this release. The exact CP values added in stages 2 and 3 remain single-source from GameFAQs TenSquare3.


## Daily life (v0.5.1)
- Classroom and exam answers, dates, option numbers, and Knowledge checkpoints: [RPG Site](https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions), cross-checked with [Push Square](https://www.pushsquare.com/guides/persona-4-golden-exam-answers-all-school-and-test-questions-answered). Question topics are paraphrases. Knowledge ranks are advisory; guides can differ on top-rank thresholds.
- Optional summer homework quiz answers (Aug 28–29): [TenSquare3, GameFAQs August guide](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/august). Conditional on participation.
- December 21 answer: RPG Site and Push Square agree on VII; some other guides differ. Confirm in game.
- Cooking dates, dishes and option numbers: [TenSquare3, GameFAQs boxed lunches](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/boxed-lunches-bento-box). Conditional on ingredients and dungeon completion.
- Afternoon and evening weather: [TenSquare3, GameFAQs daily weather forecast](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-weather-forecast). Dates with no forecast or later dates remain unknown. The [Megami Tensei Wiki Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) is an additional reference and notes potential discrepancies and conditional availability.
- Existing quest records: Golden quest guides referenced in the Quest journal; migrated unchanged in v0.5.1, individual conditions need in-game review.
- Existing detailed daily schedule: legacy May 23–June 30 entries; not a verified full-year schedule.

## Remaining data verification
Social link rank-up dialogue, full daily availability, skill data and acquisition, all dungeon affinities, equipment and fusion are separate coverage projects. Verify Golden-specific mechanics and check upstream reuse licenses before importing third-party datasets. Do not treat unknown data as neutral affinity, free time or guaranteed availability. Record sources, version, access date and known discrepancies when adding datasets.

## v0.5.5 expansion source audit
- [Megami Tensei Wiki — Golden calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden): July 2011 schedule; transcribed weather and free-action facts, summarized activities in original short notes. July weather overrides the older entries. Exact daily availability outside July and the legacy May–June notes remains incomplete.
- [GameFAQs — Golden rank-up responses and availability](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses) and [Golden social links](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387/social-links): usual weekly schedules, approximate earliest dates, requirements and locations. Some sources disagree on specific weekdays (e.g. Devil, Magician); the directory uses the former guide's weekly table, not a definitive day-by-day guarantee. School holidays, investigation, quests, rescue status and other exceptions can override availability. The XBSX rank-up guide contains partial answer/CP data for the Devil link; the full answer cross-check remains incomplete.
- Fixed-date and rank-dependent timing for the Jester Arcana: cross-checked against the generic GameFAQs Golden Social Link guide and the Golden calendar. The date/time entries remain route-dependent and are not guaranteed daily appearances.
- [GameFAQs — Golden dungeons](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/dungeons): third dungeon shadow levels, HP, floors and listed affinities, bosses; [Golden Switch June guide](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/81937/june) and [Last Word on Gaming boss levels](https://lastwordongaming.com/2023/02/15/persona-4-golden-recommended-boss-level-guide/) for advisory level. Enemy drops and full affinity matrices not yet indexed. Date gate means earliest potential access, not automatic unlock. Earlier datasets have not been fully re-audited.

## v0.5.6 — Late calendar and rank-up choice cards
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), August 2011 through March 2012 schedule sections (accessed 2026-11-28): checked 199 playable calendar entries from August 1 through February 14, plus March 20. Weather and time-slot conditions are encoded as compact factual flags; selected event reminders use original descriptions. The February 15–March 19 gap is treated as no regular playable day on the standard route, not an assertion about every ending. December availability depends on dungeon completion. Conditional holiday, investigation, homework and dungeon-clear slots are not auto-filled by the planner. April–June exact free-time schedules and day-specific NPC availability remain incomplete.
- [GameFAQs — Persona 4 Golden social links](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links), individual sections for Magician, Priestess, Chariot, Hierophant, Justice, Emperor, Jester and Aeon (accessed 2026-11-28): 68 target-rank choice sequences in option-letter shorthand, including stat gates, branching romance/friendship decisions and source uncertainty. No dialogue transcriptions. Jester ends at rank 6 to avoid story spoilers. Options may disappear when stat requirements are unmet; check the displayed options against the linked source if they differ. The guide has some unverified point values, so these are suggested choices, not guarantees of an immediate rank-up. Other social links and optional hangout choices remain pending.

## v0.6.0 — Book catalog and spoiler boundaries
- [GameFAQs Golden book guide](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books), [RPG Site Golden book guide](https://www.rpgsite.net/feature/9851-persona-4-golden-books-how-to-get-every-book-for-the-compulsive-reader-achievement), and [Megami Tensei Wiki — Golden books](https://megatenwiki.com/wiki/Books#Persona_4_Golden) (consulted 2026-11-28): 32 titles, chapter counts, shop prices, effects and acquisition notes. Original short factual descriptions. Sources disagree on some shop release dates (Off Today, English Made Easy, Easy Origami, Farewell to Man, World Class Bugs); use the existing dates or GameFAQs chronological table for display, flag earlier/later alternatives, and check in-game stock. For The Ramen Way, April 20 is a display anchor only, not a release requirement; eight Aiya meals are the actual acquisition condition. Existing title keys are retained for save compatibility. Invitation and quest eligibility is conditional, not guaranteed by date.
- Spoiler policy: calendar details beyond seven in-game days masked by default, explicit future reveal, warning before moving the tracked date far forward, warning before opening external guides, and warnings for boss tactics and future answer/level browsing. This is a best-effort UI filter, not complete spoiler proofing; near-term planning still shows selected missable hints, and existing combat/Persona reference pages may reveal mechanics or names. No new story data added.


## v0.6.2 — May 23 focus and floor index
- [Megami Tensei Wiki — Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-28): May 23–June 4 date notes, weather, quest/book/fridge/cooking events, dungeon deadline and the guide's day-by-day Social Link availability table. The wiki explicitly warns that its calendar is based on a Japanese guidebook and that part-time jobs and dungeon-clear state can change availability; treat entries as source-specific guidance, not guaranteed NPC spawns.
- [Samurai Gamers — May walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-may-walkthrough/) (accessed 2026-11-28): cross-check for May 23 Quest 18, May 24 boxed lunch answer (potato starch), May 26 classroom answer (attendance logs), May 29 conditional day-off invitation and book, May 31 boxed lunch answer (soy sauce), and the June 4 rescue deadline. It also confirms the May 19 earliest Bathhouse access and the 7F / 11F encounter sequence.
- Persona 4 Golden Wiki — current-dungeon floor index (specific dungeon URL omitted from the spoiler-safe source index; accessed 2026-11-28): added 10 floor records with normal and rainy-day Shadow spawns, regular chest contents and rare chest contents. Existing enemy affinity records remain separate; blank affinity fields are not interpreted as neutral. The boss floor is not part of the ten-floor exploration table.
- [RPG Site — classroom and exam answers](https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions) and [GameFAQs — boxed lunches](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/boxed-lunches-bento-box): answer cross-checks. Existing answer records already cover the May 26 classroom question and May 24 / May 31 cooking prompts; this release makes the Bathhouse floor loot easier to consult rather than duplicating answer records.

- [Megami Tensei Wiki — Calendar in Persona 4](https://megatenwiki.com/wiki/Calendar_in_Persona_4) (accessed 2026-11-28): cross-check for May 23–30 weather, daily availability, May 24 conditional cooking, May 25 evening-job opening, May 26 Devil/Tower Social Link unlocks, May 29 Tanaka broadcast and conditional Chariot/Strength invitation, and May 30 fridge event.
- Fixed-date and rank-dependent Social Link availability is cross-checked against the generic GameFAQs Golden Social Link guide and Golden calendar. This public source note avoids linking to a character-specific page that could expose an identity.
- [Megami Tensei Wiki — Part-Time Jobs](https://megatenwiki.com/wiki/Part-Time_Jobs) (accessed 2026-11-28): job unlock dates, requirements, schedules, rewards and associated Social Links for Hospital Janitor, Tutor and Shiroku Pub Dishwasher.
- [GameFAQs — Boxed Lunches (Bento Box)](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/boxed-lunches-bento-box) (accessed 2026-11-28): confirms May 24 Sweet & Sour Pork recipe (potato starch), conditional on current-dungeon completion, and May 31 Yakiniku Bento recipe (soy sauce).
- [PlayStationTrophies — Persona 4 Golden Key Dates List](https://www.playstationtrophies.org/game/persona-4-golden/guide/persona-4-golden-key-dates-list): cross-check for May 25 evening-job-related Social Links and the May 29 missable Witch Detective book invitation. Verify the precise in-game trigger before presenting it as guaranteed.


## Persona research foundation — approved scope (2026-11-28)
- [VelvetCalc — Persona 4 Golden compendium and fusion calculator](https://velvetcalc.com/p4g/) (consulted 2026-11-28): identifies a 205-Persona Golden catalogue, normal two-Persona recipes and 17 fixed special fusions; its P4G-specific guide documents the base-level and same-Arcana fusion rules. Use as a primary research index, not as sole verification.
- [VelvetCalc — normal fusion mechanics](https://velvetcalc.com/p4g/guides/how-fusion-works/) (consulted 2026-11-28): documents cross-Arcana level calculation, same-Arcana behavior and three-Persona fusion. The latter is outside the approved initial scope.
- [VelvetCalc — special fusions](https://velvetcalc.com/p4g/guides/special-fusions/) (consulted 2026-11-28): lists fixed special-fusion ingredient sets and unlock notes. Cross-check each recipe independently.
- [ArcanaFuse — Persona 4 Golden Persona list](https://arcanafuse.com/p4-golden/personas/) (consulted 2026-11-28): independent 205-Persona index with base levels, five stats and seven affinities; individual profiles link to skills and recipes. Some fields are marked withheld where not confirmed; preserve unknowns rather than infer values.
- [ArcanaFuse — Persona 4 Golden fusion calculator](https://arcanafuse.com/p4-golden/fusion-calculator/) and [fusion chart](https://arcanafuse.com/p4-golden/fusion-chart/) (consulted 2026-11-28): cross-check normal fusion outputs, Arcana chart and level-selection rules.
- [Persona 4 Golden Wiki — fusion overview](https://persona.mtwildwood.net/p4g/fusion/) and [fusion calculator](https://persona.mtwildwood.net/p4g/fusion/calculator/) (consulted 2026-11-28): additional P4G-specific cross-check for normal spread and fixed special recipes; calculator explicitly excludes Triangle Spread.
- [ibunroku — Persona 4 Golden database](https://www.ibunroku.com/p4g) (consulted 2026-11-28): additional candidate cross-reference for Personas, skills, enemies and fusion. Field-level validation remains required.
- Research note: source pages describe P4G specifically. Do not incorporate Persona 4 original, Persona 4 Revival, Persona 5 or other game data. Verify individual fields against multiple independent references where practical, record discrepancies, and check reuse/licensing terms before importing or adapting datasets. This section records candidate research sources; it does not assert that any complete dataset has already been imported or verified.


## Persona index — first level 22–30 slice (2026-11-28)
- [ArcanaFuse — Persona 4 Golden Persona list](https://arcanafuse.com/p4-golden/personas/) (accessed 2026-11-28): source for the 20 records' Arcana, base levels, five base stats and seven affinities. ArcanaFuse documents that blank affinity cells mean normal damage and uses wk/rs/nu/rp/ab for weakness/resist/null/repel/absorb. The local dataset stores only non-normal affinity overrides; omitted elements mean normal according to this source.
- [Megami Tensei Wiki — Personas in Persona 4 Golden](https://megatenwiki.com/wiki/Personas_in_Persona_4_Golden) (accessed 2026-11-28): cross-check for Persona names, dungeon availability and the fact that this level band appears in later-dungeon progression. One entry has differing name variants across sources; retain the discrepancy in internal research notes and do not expose the identity before confirmation.
- Megami Tensei Wiki — later-dungeon encounter and Shuffle Time references (specific dungeon URLs omitted from the spoiler-safe source index; accessed 2026-11-28): cross-check for encounter/Shuffle Time progression and acquisition areas.
- [Megami Tensei Wiki — Skill Cards in Persona 4 Golden](https://megatenwiki.com/wiki/Skill_Cards_in_Persona_4_Golden) (accessed 2026-11-28): candidate reference for transferable skill-card sources. Not used to invent Persona natural-skill progression in this first index slice.
- Verification note: local records are marked future because their acquisition areas occur after the default reference date of May 23; this is not evidence of the player's actual progress. This batch includes stats and affinities only; exact natural skill progression, full recipe sets, ingredient availability and field-level independent checks are still pending. Do not treat the current 20-record slice as the complete 205-Persona database.


## v0.6.5 — May 23–31 day/night activity index (2026-11-28)
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-28): primary calendar cross-reference for morning/afternoon/evening weather, free-action flags, social-link mood, date-specific events, the May 23–31 Social Link availability matrix, May 24 / May 31 conditional cooking, May 29 special invite and fusion forecasts. The page explicitly says its calendar is based on a Japanese guidebook and may contain date discrepancies; part-time jobs and current-dungeon completion also affect availability. Therefore Social Link names are shown as candidates, not guaranteed appearances.
- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (accessed 2026-11-28): cross-check for May 23 Quest 18; the day-by-day Social Link location lists; May 25 job board and job-linked routes; May 26 classroom answer; May 28 possible optional invitation; May 29 Strength-linked event and Witch Detective book; May 30 fridge event; May 31 cooking event. The author notes the guide was adapted from an earlier Persona 4 guide, so Golden-specific details are cross-checked rather than copied as authoritative without qualification.
- [Samurai Gamers — Persona 4 Golden May walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-may-walkthrough/) (accessed 2026-11-28): cross-check for Quest 18, May 24 Persona forecast and Sweet & Sour Pork recipe, May 25 Aeon forecast and new job period, May 26 Attendance logs answer, May 28 Persona forecast, May 29 TV Shopping / conditional invitation, May 31 Persona forecast and Yakiniku Bento recipe. Also documents the June 4 dungeon deadline.
- [TenSquare3 — Social Activities Breakdown, GameFAQs](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) (accessed 2026-11-28): cross-check for dated rank-up opportunities, a day-off invitation, several optional evening hangouts, and selected social-stat thresholds. This guide's listed route is one possible optimized playthrough, not a universal schedule.
- [PlayStationTrophies — Persona 4 Golden Key Dates](https://www.playstationtrophies.org/game/persona-4-golden-ps4/guide/persona-4-golden-key-dates-list) (accessed 2026-11-28): cross-check for May availability dates, May 25 job-related Social Link unlocks, and the Witch Detective missable book.
- Implementation note: the local May 23–31 daybook is an independently summarized activity reference. It separates daytime and nighttime schedule candidates, conditional interactions, one-time opportunities and recommended priorities. It does not claim that all listed Social Links can be completed on one date. The existing seven-day spoiler boundary remains in force; May 31 details are hidden from the May 23 starting point unless the user explicitly reveals future details. The data file does not change the local save schema.


## v0.6.6 — May calendar source-audit layer (2026-11-28)
- The nine May 23–31 daybook records now carry explicit verification metadata: weather and fixed daily events are cross-checked; date-specific Social Link candidate lists remain under review.
- The calendar detail card displays those confidence labels and explains that a published daily matrix has not yet been reconciled against every named candidate. Do not interpret the candidate lists as guaranteed NPC appearances or rank-up availability.
- Corrected the May 24 timeline anchor so it no longer misdates the start of gardening. The May 24 cooking opportunity remains conditional on the relevant rescue prerequisite.
- Clarified the May 29 timeline note so the optional Strength day-off/book opportunity is not conflated with the separate conditional Chariot/Strength special invitation.
- Sources remain the P4G-specific Golden calendar, Zoel's Golden walkthrough, Samurai Gamers' Golden May walkthrough, TenSquare3's Social Activities Breakdown and the PlayStationTrophies key-date list. The Golden calendar itself warns that it is based on a Japanese guidebook and may contain discrepancies; job acceptance, rank and dungeon-clear state can change availability.
- This is a provenance and accuracy-transparency update, not a claim that all May Social Link time slots have been fully verified. The seven-day spoiler boundary and local save format are unchanged.


## v0.6.7 — May day/night schedule reconciliation (2026-11-29)
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-29): rechecked the May 23–31 date matrix and legend. The page explicitly warns that the matrix is based on a Japanese guidebook and that job acceptance / current-dungeon completion can alter availability. Matrix entries are schedule evidence, not guaranteed appearances.
- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (accessed 2026-11-29): rechecked the May 23–31 daily Social Link lists, locations, job gates, evening calls and conditional Strength invitation. The guide notes that parts were adapted from an earlier Persona 4 guide, so Golden-specific claims remain qualified.
- [TenSquare3 — Social Activities Breakdown, GameFAQs](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) (accessed 2026-11-29): independent cross-reference for dated rank-up targets, the May 25 day-off invitation, and the May 23 / 27 / 29 / 31 optional evening hangouts. These are the guide author's route dates, not a complete guarantee of all available NPCs.
- [Samurai Gamers — May walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-may-walkthrough/) (accessed 2026-11-29): cross-check for fixed May events, classroom / cooking answers, the conditional book event and fusion forecasts. Its wording for the May 29 invitation differs from Zoel's, so the daybook preserves the event as conditional and directs the player to follow the in-game prompt.
- Reconciliation: moved optional evening hangouts into a dedicated category; removed duplicated or weakly supported day/night placements; kept one date-specific opportunity as a rank-dependent event rather than implying simultaneous daytime and nighttime availability; documented the May 24 Sun-club schedule disagreement.
- Verification: weather and fixed events remain cross-checked; Social Link schedule candidates are source-supported, not fully cross-checked or in-game verified. The May 29 Strength-linked event and the calendar's separate rescue-gated special invite remain distinct. No save-schema change.


## v0.6.8 — June–July day/night calendar (2026-11-28)
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-28): June and July daily weather, free-action restrictions, dated events, Social Link availability matrix, points/stat events and fusion forecasts. The page states that it is based on the Japanese complete guide book, is in need of research, and may contain discrepancies; job acceptance, rank and dungeon-clear state can change availability.
- [SAMURAI GAMERS — Persona 4 Golden June walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/) (accessed 2026-11-28): daily events, dated Social Link events, classroom answers, cooking, quests, dungeon deadline, fusion forecasts and other June opportunities. Summaries are independently rewritten.
- [SAMURAI GAMERS — Persona 4 Golden July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/) (accessed 2026-11-28): daily events, exam period, classroom answers, cooking, quests, invitations, shopping and fusion forecasts. Summaries are independently rewritten.
- [TenSquare3 — Social Activities Breakdown, GameFAQs](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) (accessed 2026-11-28): cross-reference for regular and optional social activities, day-off invitations, hangouts, movies, bike rides and boxed lunches. Guide-route candidates are not universal guarantees.
- [PlayStationTrophies — Persona 4 Golden key dates list](https://www.playstationtrophies.org/game/persona-4-golden/guide/persona-4-golden-key-dates-list) (accessed 2026-11-28): secondary check for time-sensitive opportunities and date milestones.
- Implementation scope: added 30 June and 31 July daybook records, three-slot weather, day/night free-time restrictions, date-specific event summaries, source metadata, day/night candidate sections, 14 fusion forecasts per month, and identified deadline / missable reminders. Candidate lists are dynamically derived from the existing weekly Social Link directory and date-aware slot checks. They are not a full transcription of every cell in the published daily matrix and are not in-game verified.
- Weather reconciliation: June 25 detailed sources agree on morning rain and afternoon/evening storm; the legacy two-slot storm labels are consistent, so the former discrepancy label was removed. July 12 retains one evening disagreement between the Golden calendar / TenSquare3 two-slot forecast and the SAMURAI GAMERS monthly walkthrough.
- Confidence: fixed calendar events, weather and fusion forecasts are cross-referenced; Social Link candidates are source-supported estimates, not guaranteed appearances. June's per-link Optional Events index lists 16 dates with optional evening hangout candidates, while the separate Social Activities Breakdown lists seven; seven dates overlap and nine per-link-only dates are preserved as source conflicts. Eight July route examples remain separately indexed. Job, rank, invitation, weather, school, dungeon-clear and story state can change availability.
- Spoiler handling: detailed notes remain behind the existing seven-day future-detail boundary. Public source notes intentionally avoid exposing future character identities or plot descriptions.


## v0.6.8 follow-up — June–July optional activities and weather (2026-11-28)
- [TenSquare3 — Social Activities Breakdown, GameFAQs](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) (accessed 2026-11-28; guide version 2.8.7 updated 2025-12-18): source for seven June Social Activities dates and eight July optional evening hangout route entries, July day-off invitation dates, and a July 16 optional movie outing. These are the guide author's route examples, not a complete or guaranteed list of available activities.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-28): rechecked June / July daily availability matrix, free-time flags, special invite notes and weather. The page says it is based on the Japanese complete guidebook and needs further research; treat it as one cross-reference, not definitive in-game data.
- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (accessed 2026-11-28): cross-check for June / July daily Social Link candidates, date-specific phone calls, conditional day-off events, fixed schedule restrictions and July weather. The guide notes that some content was adapted from an earlier Persona 4 guide; do not treat every entry as Golden-specific without cross-checking.
- [SAMURAI GAMERS — Persona 4 Golden June walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/) and [July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/) (accessed 2026-11-28): cross-check for daily events, fixed schedule periods, weather, deadlines, invitations, classroom answers, cooking and fusion forecasts. Summaries are independently rewritten.
- Invitation-date discrepancy: the TenSquare3 day-off invite index labels one date as July 2 Sunday, although July 2, 2011 is Saturday. The Golden calendar and Zoel's day-by-day walkthrough place the special invitation/event on Sunday, July 3. The app records July 3 as the event date and keeps a generic July 2 check note rather than treating the inconsistent index as definitive.
- June 25 weather reconciliation: the Golden calendar and June walkthrough agree on morning rain and afternoon/evening rain-thunder. TenSquare3's two-slot forecast marks the afternoon/evening as storm, consistent with the legacy two-slot `dailyWeather` Thunder/Thunder values. The old discrepancy label was inaccurate and has been removed.
- July 12 weather discrepancy: the Golden calendar gives morning rain, afternoon rain-thunder and evening cloud. TenSquare3's two-slot forecast supports afternoon storm / evening cloud, consistent with the legacy two-slot Thunder/Cloudy values. The SAMURAI GAMERS July walkthrough lists evening rain. The app retains the two-source match and labels evening for in-game verification.
- Candidate matrix status: the date-specific Golden calendar matrix was compared with Zoel's day-by-day availability and TenSquare3's route list. The candidate sets are not identical, and source caveats / job / rank / story / dungeon conditions prevent a single guaranteed schedule. The app continues to label regular candidates as estimates; the full matrix reconciliation remains open.
- Spoiler handling: new activity records use Arcana labels rather than character identities. No unconfirmed identity or story description is added to the public UI.


## v0.6.9 — Spoiler-safe presentation and confirmation controls
- No new game-mechanics claims or external research sources were introduced by the spoiler-protection implementation.
- The UI uses the existing Social Link, Persona, enemy, and calendar datasets as internal reference inputs, but masks unconfirmed identities in rendered text, accessible labels, and identity-bearing external links. Arcana categories remain visible.
- An identity can be confirmed through an explicit entry in the existing local `reveal` object, a manually tracked Social Link rank, a roster entry, or an enemy Seen flag. Boss and later-area details use separate reached-area flags. These are player-entered confirmations, not deductions from date or level.
- The seven-day future-detail boundary remains separate from identity confirmation. Confirming a name does not reveal future story details outside that boundary.
- The public app is static and client-side. This presentation guard is not encryption; raw data remains inspectable in the public repository and downloaded client files.
- Automated smoke tests cover rendered screens and accessible/link surfaces. Real-device, live Pages, and offline verification remain outstanding.

## v0.7.0 — June and July date-specific Social Link meetings

### Primary daily meeting references

- [Neoseeker — Persona 4: Golden FAQ/Walkthrough v1.20 (June sections)](https://www.neoseeker.com/p4golden/faqs/271373-persona-4-golden-c.html), author attribution not verifiable from the accessible page extract; accessed 2026-11-29. Sections used: date-by-date **Daytime Meetings**, **Night Meetings**, and adjacent daily event notes. The June 1–30 meeting lists were mapped to Arcana labels in data/june-calendar.js; no character identities are stored in the rendered candidate labels.
- [Neoseeker — Persona 4: Golden FAQ/Walkthrough v1.20 (July sections)](https://www.neoseeker.com/p4golden/faqs/271373-persona-4-golden-c.html), contributor RagingTasmanian, accessed 2026-11-29. Sections used: date-by-date **Daytime Meetings**, **Night Meetings**, study opportunities, phone-invitation triggers, and special day-off interactions. The July 1–31 meeting lists were mapped to Arcana labels in data/july-calendar.js.
- These are walkthrough-reported meeting candidates, not guarantees that an NPC will rank up or be available on every save. The guide's discussion includes reader reports of missed candidates and rank-up discrepancies; matching Persona, prior relationship points, weather, unlocks, and route prerequisites can change the result. The app therefore labels these as guide-listed candidates and preserves the weekly directory as a separate estimate.

### Cross-checks and source limitations

- [GameFAQs — Persona 4 Golden day-by-day guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145), Zoel, accessed 2026-11-29. Used as a secondary date-by-date cross-check for daily availability, locations, phone invitations, and fixed events. Treat it as corroboration rather than an unquestioned authority. Its special-access entries do not always use the same scope as Neoseeker's Daytime/Night Meetings lists.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), community-maintained, accessed 2026-11-29. The Availability matrix and its notes were reviewed for date-specific day/night status, conditional Varies entries, special rank-dependent availability, study activities, and phone-invitation rules. The matrix appears to contain row/column alignment or data anomalies. In particular, its July 3 Phone1 marker does not align cleanly with the day-by-day walkthroughs: GameFAQs identifies a phone invitation received the previous day for a Sun-Arcana day-off event, while the matrix marker appears under a different column. Other early-July cells also appear in a later-unlocked Arcana column. The app therefore uses the walkthrough-supported trigger date and Arcana, keeps the July 3 day-off event separate, and does not import ambiguous matrix cells as confirmed phone invitations. The underlying matrix discrepancy remains documented and unresolved.
- [Samurai Gamers — Persona 4 Golden walkthrough references](https://samurai-gamers.com/persona-4-golden/), accessed 2026-11-29. Used as a secondary reference for date-specific story events, deadlines, weather, and dungeon conditions, not as the sole source for the full daily Social Link candidate lists.
- [TenSquare3 — Social Activities Breakdown](https://tensquare3.wordpress.com/persona-4-golden-social-activities-breakdown/), accessed 2026-11-29. Retained as a secondary weekly-schedule and optional-activity reference. It does not replace the date-specific walkthrough lists.

### Implementation and verification status

- All 30 June dates and 31 July dates now carry separate daytime and nighttime Arcana candidate arrays sourced from the corresponding Neoseeker daily meeting sections.
- July 12–17 study opportunities are indexed separately from regular Social Link meetings.
- Phone invitations are indexed on the date the call/message is received, while the accepted activity is indexed on its event date: June 11 → June 12 (Priestess Arcana), July 2 → July 3 (Sun Arcana), and July 15 → July 17 (Strength Arcana). The July 3 day-off activity remains separate from its July 2 phone trigger.
- Existing day-off invitations, optional outings, and evening hangout examples remain separate from standard daytime/nighttime candidate lists.
- The Plan, Calendar, and Social Links views display the date-specific candidate lists with source labels and conditional-availability caveats. The Social Links directory continues to show usual weekly estimates separately.
- Automated tests verify the new data shape and rendered labels. In-game verification of every candidate, rank-up, weather exception, and invitation remains outstanding. Do not describe these candidates as guaranteed or in-game verified.


## 2026-11-29 — June/July date-specific activity QA follow-up

### Daily meeting candidate references reviewed

- [Neoseeker — June walkthrough](https://www.neoseeker.com/p4golden/June), Persona 4: Golden (2020) Walkthrough and Guide, accessed 2026-11-29. Re-read all June 1–30 **Daytime Meetings** and **Night Meetings** entries and adjacent date notes. The current data maps candidate entries to Arcana labels only. No Arcana-label transcription correction was identified during this pass.
- [Neoseeker — July walkthrough](https://www.neoseeker.com/p4golden/July), Persona 4: Golden (2020) Walkthrough and Guide, contributor RagingTasmanian, accessed 2026-11-29. Re-read all July 1–31 daily meeting lists, study opportunities, invitation triggers and date-specific event notes. No Arcana-label transcription correction was identified during this pass. The walkthrough's own reader comments document route divergence and prerequisites; candidates are not guarantees.
- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387), accessed 2026-11-29. Cross-check for June 11's home phone trigger and June 12's accepted activity, plus the July 2 → July 3 Sun-Arcana invitation and July 15 room-entry call for the July 17 activity. Use this as a secondary day-by-day reference, not as a replacement for the Neoseeker meeting lists.
- [TenSquare3 — Social Activities Breakdown, GameFAQs](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown), version 2.8.7, updated 2025-12-18, accessed 2026-11-29. The Social Activities Breakdown lists seven June dates: June 1, 5, 6, 7, 10, 12 and 15. The per-link Optional Events index lists 16 June dates: June 1, 5, 6, 7, 10, 12, 13, 15, 16, 20, 24, 26, 27, 28, 29 and 30. The seven shared dates are source-cross-checked; the nine additional per-link dates are source conflicts, not guaranteed appearances. The table also lists the July day-off invitation examples and July 16 movie outing.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), community-maintained, accessed 2026-11-29. Reviewed June/July schedule rows, availability matrix, legend, weather, fixed events, and special invitation notes. The page explicitly says it is based on the Japanese complete guidebook and is in need of research; it warns that job acceptance and dungeon-clear state affect availability.
- [SAMURAI GAMERS — June walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/) and [July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/), accessed 2026-11-29. Used as secondary checks for monthly weather, fixed story periods, dungeon deadlines, quests and study/cooking events.

### Reconciliation findings and remaining uncertainty

- The June 1–30 and July 1–31 daily meeting candidate arrays were re-read against Neoseeker's corresponding daily lists. Their rendered labels remain Arcana categories; do not copy character identities into the interface.
- The candidate lists are walkthrough-reported opportunities, not guaranteed appearances or rank-ups. Rank, matching Persona, prior relationship points, job, weather, fixed story events, invitations, unlock state and dungeon completion can change whether an activity is available or advances.
- The Golden calendar's Availability matrix is not a one-to-one transcription of Neoseeker's Daytime Meetings / Night Meetings lists. Its cells include distinct meanings such as Day, Night, Varies, Study, Phone1/Phone2, Junes and Ride. The page warns that it is guidebook-derived and may contain data errors. Some early-July cells also show apparent column-alignment anomalies. Use the matrix as conditional schedule evidence and document disagreements; do not force its cells into the walkthrough candidate arrays or present either source as an exhaustive guaranteed roster.
- Phone invitations remain indexed on the trigger date, separately from the accepted activity date: June 11 → June 12; July 2 → July 3; July 15 → July 17. Zoel's day-by-day guide explicitly describes the June 11 call for the next day, the July 3 event as a phone call from the previous day, and the July 15 room-entry trigger for the July 17 activity.
- The TenSquare3 Day Off Invites index labels one invitation as July 2 Sunday, but July 2, 2011 was Saturday. Neoseeker and the Golden calendar place the day-off event on Sunday, July 3; the app retains July 3 as the event date and keeps the July 2 trigger/check note separate.
- The seven June and eight July optional evening-hangout examples match TenSquare3's dated route index. They remain non-exhaustive and conditional.
- June 25 weather remains reconciled: morning rain, afternoon/evening rain-thunder. July 12 remains disputed: the Golden calendar and TenSquare3's two-slot forecast support a cloudy evening, while the SAMURAI GAMERS July monthly walkthrough lists evening rain. Keep the disagreement visible until in-game verification or stronger evidence resolves it.
- This pass is source cross-checking only. It does not establish in-game confirmation for every candidate, invitation, prerequisite, or weather entry. Real-device testing also remains outstanding.

### Status and next scope gate

- Source-review status: the date-specific meeting lists, optional-hangout dates, and key phone-invitation triggers have been cross-checked against the named references above.
- In-game verification status: outstanding. Do not label June/July fully confirmed.
- Next planned pair: August + September. Do not start that pair until June/July are accepted as accurate by the user after the remaining prerequisite and in-game checks.
- Subsequent pairs: October + November, December + January, then February + March. Each pair must be reviewed before the next begins.


## 2026-11-29 — July study and invitation prerequisite reconciliation

### Additional references reviewed

- [Neoseeker — July walkthrough](https://www.neoseeker.com/p4golden/July), accessed 2026-11-29. Rechecked the July 11–17 fixed/group-study descriptions, the July 15 room-entry phone trigger, and the July 17 conditional group event and book reward.
- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387), accessed 2026-11-29. Cross-checked the July 11 group study, July 12–16 study options, July 15 phone trigger, July 17 accepted event, and the older guide's stated rank window.
- [TenSquare3 — Social Links: Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses), version 2.8.7, updated 2025-12-18, accessed 2026-11-29. Used to compare the July 15 phone trigger and its different eligibility notes for the two Strength club routes.
- [GameFAQs — Social Links overview](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links), accessed 2026-11-29. Its author cautions that weekly availability schedules are general guidelines and can vary with main-story progress, rank, weather, and dungeon completion; party-member links are often unavailable until the current dungeon is cleared.

### Reconciliation findings

- July 11 includes a fixed group-study event in the daytime, while the normal daytime free-time slot remains story-occupied. It is indexed as a special activity, not as an additional free-time Social Link meeting.
- The July 12–16 study entries match the date-specific walkthrough's reported options: July 12 group study, July 13 one study option, July 14 one study option, July 15 a Knowledge-only study opportunity with no relationship-point gain, and July 16 a four-Arcana group-study candidate set. These are separate from ordinary Social Link meeting lists.
- The July 15 room-entry phone trigger leads to the July 17 conditional group-study/day-off event. The July 17 `studyActivities` and `dayOffInvites` records describe the same event, not two separate opportunities or time slots. The event also carries a missable book opportunity, now called out on the July 17 date.
- The July 15 invitation's rank condition is not safe to encode as one universal threshold. Zoel's older day-by-day guide gives a narrow rank window, while TenSquare3's optional-events tables give different conditions for the two Strength club variants. The Neoseeker walkthrough documents the invitation but does not establish a single universal rule. The app therefore keeps the trigger conditional and explicitly notes route/source disagreement rather than silently choosing one threshold.
- The guidebook-derived calendar matrix has an additional July 16 Study marker under Justice that is not included in Neoseeker's four-option date-specific group-study list. TenSquare3 corroborates only part of the route-specific study evidence. Because the matrix has documented alignment/data anomalies and different scope, the app retains the walkthrough-supported four-Arcana candidate set and records the matrix-only marker as unresolved rather than presenting it as a confirmed extra option.
- General weekly schedules remain estimates. Rank, matching Persona, prior relationship points, accepted jobs, weather, fixed story events, invitations, unlock state, and current-dungeon completion can change whether a listed opportunity appears or advances.
- This is source reconciliation, not in-game confirmation. July 15 rank behavior, the July 12 evening-weather conflict, exact date-specific appearances, and all remaining save-dependent prerequisites still require in-game checks where possible.


## 2026-11-29 — June/July prerequisite and route-condition follow-up

### July 15 invitation eligibility

- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (accessed 2026-11-29): the July 15 room-entry call is described as a prerequisite for the July 17 conditional club event and missable book. This walkthrough reports a narrow rank 3–4 condition for its route. It is an older route-specific walkthrough, not a universal rule.
- [TenSquare3 — Social Links: Optional Events: Base Values and Responses](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) (version 2.8.7, updated 2025-12-18; accessed 2026-11-29): the July 15 phone-call row is listed separately under the two Strength club variants. One table gives a below-rank-10 condition; the other gives below rank 4 or above rank 7. Preserve the two variants separately; do not merge these conditions.
- [KADFC — Persona 4 Golden Walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65282) (version 1.03, updated 2013-02-01; accessed 2026-11-29): the guide's quick notes identify the July 15 call / July 17 event as missable and explicitly report that the Basketball variant does not trigger the book event at Strength ranks 5 or 6. Treat this as route-specific evidence, not a universal threshold for both variants.
- [PlayStationTrophies — Persona 4 Golden Trophy Guide](https://www.playstationtrophies.org/game/persona-4-golden-v0/guide/) (accessed 2026-11-29): independently reports that one club variant does not trigger at ranks 5 or 6, while the other has no equivalent rank restriction, and that a maxed link prevents the event.
- Reconciliation: the older Zoel route note, TenSquare3's two variant-specific table rows, and the KADFC / PlayStationTrophies rank-window notes do not yield one universal threshold. The app correctly retains the July 15 trigger as conditional and does not enforce a rank gate. Keep the July 17 group-study and day-off records as one event, with the book opportunity attached. For the tracked current day and dates within the seven-day window, show source-supported character names and actionable details. Beyond that boundary, retain identity masking. Use generic Arcana labels only when a source does not identify the person; for club-dependent routes, show both alternatives unless the player's choice is known. Never invent an identity or infer a route.

### Availability rules and what matching Personas actually do

- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-29): the legend defines Varies as requiring the current dungeon to be cleared, Ride as a dungeon-clear-dependent scooter activity rather than a normal Social Link meeting, Phone 1 as a call whose refusal prevents that day's Social Link activity, and school-day holiday markers as schedule modifiers. The page also warns that job acceptance and dungeon-clear state can alter the matrix, and that the guidebook-derived data needs research.
- [GameFAQs — Social Links guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links) (accessed 2026-11-29): describes matching-Arcana Personas as a source of bonus relationship points and warns that published weekly schedules are general guidelines affected by main-story progress, current rank, weather, and current-dungeon completion. Party-member links may be unavailable until the current dungeon is cleared.
- [KADFC — Persona 4 Golden Walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65282) (accessed 2026-11-29): says a matching Persona must be in inventory, not necessarily equipped, to receive the guide's expected bonus points. Read this as a point-optimization recommendation, not proof that matching Persona possession is a prerequisite to an NPC appearing.
- Practical data rule: keep appearance/slot eligibility, unlock prerequisites, rank-up point thresholds, and matching-Persona point bonuses as separate fields or notes. Do not imply that a candidate guarantees a rank-up. Do not infer a job or dungeon gate where the source only gives a general caveat.

### Date-specific candidate scope and matrix comparison

- [Neoseeker — June and July daily walkthrough sections](https://www.neoseeker.com/p4golden/faqs/271373-persona-4-golden-c.html) (accessed 2026-11-29): remains the source for the 30 June and 31 July Daytime Meetings / Night Meetings Arcana candidate arrays. The page was re-read during the prior QA pass; no Arcana-label transcription corrections were identified. These are walkthrough-listed route candidates, not a guaranteed exhaustive schedule.
- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) (accessed 2026-11-29): supplies a separate day-by-day list of available Social Links, locations, fixed restrictions, and conditional prerequisites. It does not use the same scope as Neoseeker's Daytime Meetings / Night Meetings sections. Treat it as a cross-check and discrepancy source, not a direct replacement or automatic union.
- The Golden calendar matrix uses distinct meanings (Day, Night, Varies, Study, Phone 1, Phone 2, Junes, Ride, and Special). It is not a one-to-one list of every possible candidate and has documented early-July alignment anomalies. Do not merge ambiguous matrix-only cells into the Neoseeker candidate arrays as confirmed appearances.
- Rain is a broad outdoor-activity restriction, not a blanket rule that every Social Link is unavailable. The Golden calendar legend lists Hermit and Sun as exceptions; location, fixed events, and other prerequisites still matter.
- The app's June/July Arcana candidate arrays remain explicitly conditional. Exact date-specific rank windows, accepted-job state, prior relationship points, matching-Persona bonus, story restrictions, invitation state, unlocks, and dungeon-clear exceptions are not fully mapped for all 61 dates. Keep the remaining per-date prerequisite audit open.

### July 12 weather discrepancy recheck

- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-29): July 12 is morning rain, afternoon rain/thunder, evening cloudy.
- [TenSquare3 — Daily Weather Forecast](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-weather-forecast) (version 2.8.7, updated 2025-12-18; accessed 2026-11-29): July 12 is afternoon storm and evening cloudy.
- [SAMURAI GAMERS — Persona 4 Golden July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/) (accessed 2026-11-29): July 12 is listed as rain / thunderstorm / rain. Its evening-rain value conflicts with the other two references.
- Status: the current app value follows the two-source match but remains provisional. Do not label July 12 fully verified; in-game confirmation is not possible from the current May 23 playthrough checkpoint.


### Additional June/July unlock and weekly-schedule cross-check

- [GameFAQs — Social Links guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links) (accessed 2026-11-29): the Emperor Arcana begins its activation sequence on June 9; it requires an introductory school interaction followed by a second interaction elsewhere in the school. Its usual schedule is Wednesday, Thursday, Saturday, and Sunday, and it is unavailable in rain. Zoel's June 9 daily list includes Emperor, while the Neoseeker June 9 Daytime/Night Meetings candidate array does not. This is another concrete example that the Neoseeker candidate arrays are not exhaustive.
- [Zoel — Persona 4 Golden Guide and Walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387) and [KADFC — Persona 4 Golden Walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65282) (accessed 2026-11-29): the Hanged Man introduction is a multi-contact sequence, not an ordinary one-day unlock. Zoel records an initial encounter on June 7 and later marks the link available; KADFC records an early-June first flag, a second flag on June 9, a later third flag, and Rank 1 on June 29 in its route. The GameFAQs Social Links guide labels the first day as June 10? but its Rank 1 instructions say to make three contacts starting June 8. Other guides place the first encounter on June 8. Keep the exact first-contact date unresolved; do not confuse the first introduction flag, the date the link becomes rankable, and the first Neoseeker candidate date.
- [GameFAQs — Social Links guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links) (accessed 2026-11-29): Death requires Devil Rank 4 and is normally available on Sundays and holidays except rain. The June 5 candidate is therefore conditional on the player's Devil rank, despite the clear Sunday weather.
- [GameFAQs — Social Links guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links) and [QuestCompendium — Part-Time Jobs](https://questcompendium.com/guides/persona-4-golden/part-time-jobs/) (accessed 2026-11-29): Temperance requires two daycare shifts and is listed Monday/Friday/Saturday, not in rain. Devil requires two hospital shifts and Diligence Rank 3; its usual night days are Wednesday/Thursday/Friday and the job is available in rain. Tower requires the tutor job and Understanding Rank 5; its usual night days are Tuesday/Thursday/Saturday and the job is available in rain. These are job/shift gates, not merely weekday gates.
- [GameFAQs — Social Links guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links) (accessed 2026-11-29): Moon requires Strength Rank 4, Courage Rank 3, and accepting the invitation; its usual daytime days are Wednesday through Friday and it is unavailable in rain. Star begins automatically on June 24 and is story progression, not a free-time meeting. Lovers begins automatically on July 23; its usual days are Friday through Sunday and it is unavailable in rain.
- [TenSquare3 — Social Links: Rank Up Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses), [Neoseeker — Persona 4 Golden FAQ/Walkthrough](https://www.neoseeker.com/p4golden/faqs/271373-persona-4-golden-c.html), [Zoel — Persona 4 Golden Guide and Walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387), and [DualShockers — Social Link Unlock Days](https://www.dualshockers.com/persona-4-golden-social-link-unlock-day/) (accessed 2026-11-29): Strength schedule sources do not fully agree. TenSquare3 gives Tuesday/Thursday/Saturday and excludes rainy days and the week before exams. Neoseeker gives Tuesday/Thursday/Saturday with occasional Wednesdays and the same rain/exam caveats. Zoel adds Monday and Sunday on holidays and treats Wednesday as random. Other guides report broader or route-specific weekday patterns. The current directory's Tuesday/Thursday/Saturday estimate is conservative, but it omits holiday and occasional-Wednesday exceptions. Do not promote one source's schedule to a universal route rule; preserve the user's club choice as unknown until explicitly confirmed.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) and [GameFAQs — Social Links guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links) (accessed 2026-11-29): Hierophant availability depends on the current dungeon, and its availability can exclude Justice on the same evening. Keep both as conditional home activities; do not infer that either is personally available from the date alone.

### Implementation audit: static requirements versus save-aware checks

- The current Social Links directory stores unlock requirements and weekly schedule estimates, but those are not all dynamically verified against the personal save. The status helper checks selected stat/rank gates, dates, rain, and usual weekdays. It does not track completed daycare/hospital/tutor shifts, selected Strength/Sun route, Hanged Man's multi-contact flags, Emperor's activation steps, or every current-dungeon prerequisite.
- The current save does not contain structured job-shift or club-route completion state. The directory can show the requirement text, but it cannot safely assert that the user has completed it. Keep candidate lists and weekly estimates advisory.
- Do not add new top-level save fields. If job/route progress tracking is later approved, design it as optional nested progress with legacy-save, backup/restore, offline, and spoiler-gating tests before implementation.

## 2026-11-29 — Final June/July prerequisite and availability reconciliation

### Summer break and public-holiday schedule exceptions

- [Neoseeker — July walkthrough](https://www.neoseeker.com/p4golden/July), accessed 2026-11-29: the July 26 entry explicitly states that the school break suspends progression for the Strength, Sun, Moon, and Hanged Man links until school reopens. The guide's July 26 daily meeting list still includes a Sun-route daytime opportunity, so the break is applied from July 26 for Strength, Moon, and Hanged Man, and from July 27 for Sun; the July 26 Sun event remains separately represented by the date-specific source list.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), accessed 2026-11-29: identifies July 18 as Ocean Day, a public holiday. [Neoseeker — July walkthrough](https://www.neoseeker.com/p4golden/July) lists the Death-Arcana daytime opportunity on July 18. The directory's Sunday/holiday schedule therefore needs a July 18 holiday exception rather than a Sunday-only weekday check.
- Implementation: linkStatus() now marks Strength, Sun, Moon, and Hanged Man as School break from July 26 through August 31 for Strength, Moon, and Hanged Man, and July 27 through August 31 for Sun, allows the July 18 Death holiday exception, and reports Conditional: dungeon-clear state for slots marked conditional in the daybook. The date-specific July 26 event remains a source-listed candidate and is not erased by the weekly estimate.

### Early-June multi-contact activation timing

- [Neoseeker — June walkthrough](https://www.neoseeker.com/p4golden/June), accessed 2026-11-29: describes the first introduction during the June 7 school event, an Understanding threshold, and later separate contacts before the first rank event on June 24 in that guide's route.
- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387), accessed 2026-11-29: records an initial meeting on June 7, describes the link as available on June 9 after the introduction, and says three school-lobby contacts plus Understanding Rank 3 are required. Its dated walkthrough then shows later follow-up contacts.
- [XboxAchievements — Persona 4 Golden Achievement Guide](https://www.xboxachievements.com/game/persona-4-golden/guide/), accessed 2026-11-29: independently describes the June 8 event and two further contacts as the activation sequence.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), accessed 2026-11-29: the guidebook-derived matrix labels a June 20 unlock and contains an earlier June 1 Hanged Man marker. This conflicts with the walkthrough descriptions and should not be treated as a reliable single activation date.
- Reconciliation: distinguish first introduction, subsequent contacts, activation, and first rank-up. The current directory requirement correctly states three contacts and Understanding Rank 3, but no one universal activation/first-rank date is asserted. The June 20 matrix marker remains a documented source discrepancy. Daily candidate arrays remain tied to the Neoseeker route and are not automatically supplemented from the matrix.

### July 12 evening weather

- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), accessed 2026-11-29: morning rain, afternoon rain/thunder, evening cloudy.
- [TenSquare3 — Daily Weather Forecast](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-weather-forecast), version 2.8.7, accessed 2026-11-29: supports the afternoon storm and cloudy evening.
- [SAMURAI GAMERS — July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/), accessed 2026-11-29: lists evening rain for July 12.
- Status: retain the two-source cloudy-evening value as provisional and preserve the conflict. The May 23 playthrough checkpoint makes in-game verification unavailable now.

### General date-specific prerequisite reconciliation

- [GameFAQs — Social Links guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links), [Zoel — day-by-day walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387), [TenSquare3 — Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown), and [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), all accessed 2026-11-29: weekly patterns and date-specific opportunities are affected by story restrictions, exam periods, holidays, weather, rank/stat gates, prior relationship points, invitations, job/club unlocks, and current-dungeon completion. The sources do not provide a complete deterministic schedule for every possible save state.
- Job requirements cross-checked in the earlier 2026-11-29 section remain: Temperance needs two daycare shifts; Devil needs two hospital shifts and Diligence Rank 3; Tower needs the tutor job and Understanding Rank 5. The current personal save does not track those shift completions. The directory shows requirements but cannot assert job acceptance/completion.
- Matching-Arcana Persona possession is a relationship-point bonus, not a date/slot unlock requirement. Rank-up outcomes cannot be guaranteed from a datebook candidate without the save's rank and point history.
- Keep Neoseeker's 61 date-specific daytime/nighttime candidate lists, Zoel's day-by-day route list, TenSquare3's optimized activity dates, and the Golden calendar matrix as distinct evidence sets. Do not merge them into an invented exhaustive schedule.
- This closes the source-review work that can be completed without in-game observations. Remaining uncertainty is explicit rather than silently resolved.

## 2026-11-29 — May 23–31 lightweight two-guide comparison

### Preferred walkthroughs and roles

- [Neoseeker — Persona 4 Golden May walkthrough](https://www.neoseeker.com/p4golden/May): default route-oriented day-by-day reference. Use its date notes and candidate lists as one source-specific route, not a guaranteed schedule.
- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387): second opinion for chronological details, route prerequisites and alternate availability. Keep Zoel's candidates separate from Neoseeker's rather than silently combining them.
- Neither walkthrough is universally authoritative. In-game observation takes precedence over either guide.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) remains supporting evidence for weather, fixed events and its separate availability matrix. It is guidebook-derived and explicitly warns that dates and availability can be discrepant.
- [SAMURAI GAMERS — Persona 4 Golden May walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-may-walkthrough/) remains a compact supplementary cross-check, not a mandatory third reconciliation pass.

### May 23–31 review notes

The May daybook retains its existing activities and candidate lists. These notes clarify evidence status without claiming an exhaustive schedule:

- May 23: the main daytime/nighttime candidates broadly align across the two walkthroughs. Quest 18 and the fridge interaction remain separate fixed activities.
- May 24: the Golden calendar lists a nighttime Sun-Arcana opportunity that Zoel omits. Keep it as an alternate-source candidate.
- May 25: distinguish posting/applying for a night job from completing required shifts and satisfying the associated link prerequisites.
- May 26: retain the classroom answer; night access and job-linked availability remain conditional on the accepted job, shifts and evening permission.
- May 27: daytime/nighttime candidate lists differ, and the fixed-date link's rank affects its time window.
- May 28–29: some sources list an additional daytime Aeon-Arcana opportunity. Do not assume it appears in every save.
- May 29: the Strength-Arcana day-off invitation depends on the previous phone call and route/rank conditions. Guides phrase the dialogue choice differently; follow the actual in-game prompt. Preserve the separate missable-book note.
- May 30: Jester-Arcana availability differs across guides and is rank-dependent; do not promise a time.
- May 31: some nighttime candidate lists differ. Record alternate candidates rather than creating a combined guaranteed schedule.

### Lightweight reconciliation policy

Use only the two preferred walkthroughs as the primary day-by-day comparison. Apply the following neutral labels where supported: **Both guides list it**, **Neoseeker only**, **Zoel only**, **Conditional**, **Guide disagreement**, and **Check in-game**. A source-listed candidate is never a guaranteed appearance. Investigate a disagreement further only when it affects a deadline, missable, unlock, prerequisite or major planning decision. Otherwise record the difference and leave the final check to the player's in-game observation. Do not spend time proving minor schedule differences universally correct.

The May verification metadata and selected-date card now carry concise date-specific comparison notes. The Sources screen exposes the two preferred walkthrough links and their distinct roles. No unconfirmed identities are added to the public source notes.


## 2026-11-29 — August/September 2011 daybook source review

### Primary walkthroughs and evidence roles

- [Neoseeker — August 2011 walkthrough](https://www.neoseeker.com/p4golden/August) and [September 2011 walkthrough](https://www.neoseeker.com/p4golden/September), accessed 2026-11-29: default route-oriented day-by-day source for the indexed daytime and nighttime candidate arrays. The app stores only generic Arcana labels, with each date's daytime and nighttime lists kept separate. These are source-listed route candidates, not guaranteed appearances.
- [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387), accessed 2026-11-29: second opinion for chronological details, route prerequisites, fixed events, weather notes, deadlines, school trips, investigation restrictions and invitation timing. This guide does not provide a directly equivalent exhaustive daily meeting roster; its event notes are not silently merged into Neoseeker candidate arrays.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), accessed 2026-11-29: supporting source for three-period weather, fixed events and a separate guidebook-derived availability matrix. The matrix has a different scope from the walkthrough candidate lists and explicitly warns that dates/availability may be discrepant.
- The same two-guide policy applies: Neoseeker is the default route-oriented day-by-day guide; Zoel is a second opinion; neither is universally authoritative. In-game observation takes precedence.

### August findings and retained uncertainty

- August 1–14: date-specific Neoseeker day/night candidate lists are indexed separately. Zoel supplies distinct chronological event notes, not an exhaustive parallel candidate roster.
- August 3 and 8: phone invitation and follow-up timing is conditional on clearing the current dungeon and accepting the earlier call. These are trigger/follow-up records, not extra guaranteed free-time appointments.
- August 5: the optional daytime invitation depends on prior activation and the selected school-club route. Zoel's weather note differs from the Golden calendar; do not infer a guaranteed appearance.
- August 10: the one-time book reward is tied to a conditional daytime invitation. Follow the actual in-game prompt.
- August 12: both walkthroughs identify the current dungeon deadline; the evening is fixed and should not be treated as a normal night slot.
- August 13–14: the optional post-deadline encounter is separate from the fixed nighttime event and depends on the dungeon-clear state.
- August 15–19: exam results determine a summer-school or temporary-work branch. The branch occupies normal daytime slots; its outcomes must not be merged into one universal route.
- August 20–21: the two festival days are fixed events. The second-day invitation and one-time book opportunity are relationship/route-dependent. Neoseeker describes a solo route for the book while Zoel emphasizes accepting an invitation; preserve the disagreement and follow the in-game event.
- August 23–29: helping with homework changes evening availability. Neoseeker's dated candidate lists on August 24–28 coexist with the Zoel walkthrough and Golden matrix describing evening homework events. Keep the Neoseeker lists conditional on the selected homework route; do not claim all nighttime candidates remain available if homework help is accepted.
- August 25: the Neoseeker walkthrough author later clarified that scooter-trip characters are not guaranteed to appear on that date. Treat the feature as becoming available around this point, not a fixed NPC appearance.
- August 29–31: summer homework completion, fireworks and the fixed group activity are retained as separate date notes. No identity or future plot outcome is exposed.

### September findings and retained uncertainty

- September 1–7: second-semester start, fixed classroom answers, quests, home interactions, scooter activity and trip preparation are indexed separately from the candidate lists.
- September 8–10: both walkthroughs describe the school-trip block; ordinary free-time candidates are not listed for these dates.
- September 11–13: regular candidates resume, with the fixed evening event on September 12 and separate cooking/fridge notes.
- September 14–15: both walkthroughs describe fixed investigation/broadcast restrictions; no ordinary day/night candidate schedule is added.
- September 16–17: both walkthroughs describe a multi-step information sequence. Preserve the ordered steps and do not treat errands as Social Link appointments. The final step can unlock the next dungeon.
- September 17 onward: the Golden calendar marks free-time slots conditional if the date is the current dungeon-clear day. Candidate arrays remain source-specific and cannot guarantee availability on a clear day.
- September 19 and 23 are public holidays. Do not assume a regular school-day schedule.
- September 25: the special invitation depends on dungeon-clear and relationship-route state. The walkthrough and guidebook-derived matrix do not describe identical conditions; no universal threshold is coded.
- September 26: the fridge item and cooking opportunity have opposite before/after-dungeon-clear conditions. Zoel's weather label differs from the Golden calendar.
- September 27–28: Zoel and the Golden calendar differ on weather; retain the difference as an in-game check rather than a lengthy reconciliation project.
- September 30: Quest 46 is conditional on completing an earlier request.

### Weather comparison notes

The daybook stores the Golden calendar's three-period weather as supporting evidence, not as an unquestionable forecast. Zoel's weather is recorded as a separate chronological cross-check. Notable differences retained for in-game checks include August 5, 8, 14 and 22, and September 26, 27 and 28. August 6 and several other dates differ mainly in whether a single rain label or afternoon/evening thunder is specified. Minor weather-granularity differences are documented rather than exhaustively reconciled.

### Implementation and limits

- Added `data/august-september-calendar.js` with 31 August and 30 September records, three-period weather, daytime/nighttime Arcana candidate arrays, slot restrictions, fixed-event notes, conditional invitations, missable reminders and per-date source-comparison labels.
- Integrated both month overviews and selected-date daybooks into the Calendar. The existing seven-day future-detail boundary remains independent of identity confirmation; user-facing records use generic Arcana labels and neutral event descriptions.
- Added the new data file to the service-worker cache and updated the content-coverage audit.
- Candidate arrays remain Neoseeker route examples; Zoel's event notes and the Golden calendar matrix are kept separate. No universal NPC schedule, appearance or rank-up is promised.
- This is source review, not in-game confirmation. The latest confirmed playthrough date remains May 23, 2011.


## October + November 2011 research (2026-11-29)

### Source roles

- **Neoseeker October:** https://www.neoseeker.com/p4golden/October
- **Neoseeker November:** https://www.neoseeker.com/p4golden/November
  - Default route-oriented daily walkthrough. Its daytime and nighttime Arcana candidate lists are preserved as their own source-specific lists. A listed candidate is not a guaranteed appearance.
- **Zoel / GameFAQs chronological guide:** https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387
  - Second opinion for chronology, fixed events, route prerequisites, weather notes and conditional invitations. It is not treated as a matching exhaustive daily candidate roster.
- **Golden calendar matrix:** https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden
  - Supporting three-period weather, fixed-event and guidebook-derived availability matrix. It explicitly warns that calendar dates/availability can contain discrepancies. Its availability grid is not merged with Neoseeker's daily candidates.
- **RPG Site quest reference:** https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards
- **GameFAQs Activities guide:** https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities
- **GameRiv quest cross-check:** https://gameriv.com/persona-4-golden-all-side-quests/
- **Quest 56–58 cross-check:** https://www.hxchector.com/persona-4-golden-walkthrough/quests/
- **Assault Signal item reference:** https://persona.mtwildwood.net/p4g/items/assault-signal/
- **Key-date cross-check:** https://persona4revival.evergamer.com/persona-4-calendar
- **Missables caveat source:** https://arcanafuse.com/p4-golden/guides/missables/

### Persona acquisition and inheritance reconciliation (PR #31 / #32 / #33)

The 1–40 acquisition matrix keeps source claims separate rather than treating an absent dungeon row as proof of fusion-only availability.

- The current candidate has 74 source-listed GameFAQs dungeon pools plus Phoenix's disputed candidate pools, for 75 profiles with at least one listed candidate. Phoenix's two GameFAQs candidate dungeon locations conflict with the Megami Tensei Wiki aggregate's Fusion-only classification; exact location names remain in field-level provenance and are not repeated in this spoiler-sensitive summary.
- Thirteen no-pool profiles remain route-disputed: Black Frost, Queen Mab, Undine, Fortuna, Taotie, Ame-no-Uzume, Narcissus, Sati, Raja Naga, Gurr, Take-Minakata, Pale Rider and Loa. Megami Tensei Wiki P4G aggregate/profile references report fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon for these records. Do not invent one.
- Izanagi is not applicable as the starting Persona; Neko Shogun is not applicable to normal Shuffle Time classification because it is fixed-special-fusion-only. The 88 normal-fusion-eligible results and two fixed-special results are a separate classification.
- Legion and Shiisaa have location-only conflicts: one source adds an earlier-dungeon candidate to the later-dungeon location listed by GameFAQs and GameRiv. Exact dungeon names remain in field-level provenance, not this spoiler-sensitive summary.
- The nine provisional Ailment category profiles use the dedicated ibunroku chart as a provisional matrix; the four Support profiles remain disputed. The P4G Fusion Simulator corroborates inheritance-type labels only and does not publish eligible-category matrices.

## October findings

- October has 31 date records with three-period weather, Neoseeker day/night Arcana candidates, separate free-time status from the existing late-calendar schedule, fixed-event notes, source provenance and conditional/missable reminders.
- October 5 is the current rescue deadline.
- October 14–20 is the midterm period; October 24 is results day. Score-dependent rewards differ between route notes, so no lower-bracket cash amount is hard-coded.
- October 21's new route has Knowledge 5 and Courage 5 requirements. The date alone does not unlock it.
- October 27–30 includes festival preparation and fixed festival days; October 31 has a conditional holiday event and a Justice Arcana final progression checkpoint reported by independent key-date sources.
- Conditional invitation, study, scooter and optional activities are not represented as guaranteed appointments.
- Weather is stored as the Golden calendar's morning/afternoon/evening triplet. Zoel's two-period weather remains separate. Material differences are noted on October 1, 8, 10, 15, 19, 20, 22–25 and other dates where granularity changes the reading.

### November findings

- November has 30 date records with the same source-separated candidate, weather, free-time and conditional-event structure.
- November 1 is the strongest supported earliest estimate for Quest 54 (Zoel, Golden calendar and RPG Site); Neoseeker lists November 3, while GameFAQs Activities labels November 6 with a question mark. The quest tracker uses November 1 and retains the disagreement.
- November 6 begins the next rescue window; November 20 is the deadline.
- November 16 is the final safe day for the documented November 17 cutoff group: Quests 30, 35, 36, 43 and 52. Quest 53 is not directly listed in the quest guides as having its own separate cutoff, although one missables guide speculates it may be affected. The tracker does not assign Quest 53 a false November 16 expiry; Quest 52 must still be completed by November 16 to unlock it.
- November 22–27 optional daytime visit opportunities are separate from regular Social Link candidates. A special invitation trigger on November 22 requires the actual room-entry prompt; the November 23 follow-up is conditional on accepting it.
- November 28–30 is the final-exam period.

### Quest-date and prerequisite corrections from the cumulative audit

- **Quest 46:** remains September 28. Neoseeker's October 12 page repeats it in a quest list, but GameFAQs Activities and RPG Site both date it to September 28. Do not duplicate it on October 12.
- **Quests 48–50:** RPG Site and GameFAQs Activities date them to October 8; the Golden matrix groups them with October 12. The quest tracker uses October 8 and the datebook preserves the matrix disagreement.
- **Quests 51–52:** RPG Site and GameFAQs Activities date them to October 9; Neoseeker and the Golden matrix place related updates on October 13. The tracker uses October 9 while the datebook retains the alternate report. Quest 52's final safe completion date is November 16.
- **Quest 53:** RPG Site, GameFAQs Activities and the Golden calendar list October 31; Neoseeker lists November 7. October 31 is recorded as the earliest supported date. Quest 52 is the prerequisite; an additional Quest 43 gate was removed. A separate expiry was removed because the direct quest references do not document one.
- **Quest 54:** tracker date corrected from November 7 to November 1. Neoseeker lists November 3 and GameFAQs Activities lists an uncertain November 6? date, both retained in notes.
- **Quest 55:** Quest 47 is used as the stronger prerequisite cross-check (RPG Site, GameFAQs Activities and GameRiv); Zoel and one older quest guide list Quest 42. The tracker uses Quest 47 and records the conflict.
- **Quest 56:** Quest 2 is used (Zoel, GameFAQs Activities, GameRiv and the Golden quest reference); RPG Site lists Quest 1. The tracker records the difference.
- **Quest 57:** reward corrected to **3 Assault Signal**, supported by GameFAQs Activities, the item reference and multiple quest references. RPG Site and GameRiv list Fire Signal; this conflict is documented rather than silently ignored.
- **Quest 58:** Quest 33 is used (RPG Site, GameFAQs Activities, GameRiv and the Golden quest reference); Zoel lists Quest 19. The tracker records the difference.
- The quest detail screen now displays source notes when a quest record contains a documented discrepancy.

### Accuracy and spoiler policy

- October/November source review is not in-game confirmation.
- Candidate sets remain Arcana-only in the new month data and are not guaranteed.
- The user must not be asked to inspect the datebook for accuracy because doing so risks spoilers.
- After every pair, re-audit every indexed month from May 23 through the end of the new pair, correcting older entries where the evidence supports a real correction.


## 2026-11-29 — Daily-life Quick Reference source review

### Activity and time-slot distinctions

- [ArcanaFuse — Persona 4 Golden Beginner's Guide](https://arcanafuse.com/p4-golden/guides/beginners-guide/) (updated 2026-08-09; accessed 2026-11-29): used for the general two-free-time-period model, the distinction between no-slot checks and activities that consume a period, and the explicit examples of bug catching and planting/harvesting as no-slot actions. It also describes the home television as the multi-day weather forecast source. The guide is P4G-specific; its strategy recommendations are not treated as factual availability rules.
- [GameFAQs — Persona 4 Golden Activities guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities), Hurricanehaon (version 1.00, updated 2024-09-02; accessed 2026-11-29): used for the activity categories and conditions covering bug catching, gardening, cooking, TV shopping, vending machines, the capsule machine, fishing and other optional systems. Its gardening section distinguishes planting/harvesting from garden maintenance, which consumes time. Its activity guide also notes weather and unlock conditions; these are summarized conservatively rather than copied as a full tracker.
- [Neoseeker — Persona 4 Golden Walkthrough & Guide](https://www.neoseeker.com/p4golden/faqs/264246-persona-4-golden-a.html), KADFC (accessed 2026-11-29): cross-check for common daily routines such as shrine bug activity and purchasing seeds. The guide describes these as actions that do not spend a time period, while noting that gardening supplies and activity availability change as the game progresses. This is a route guide, not a complete universal inventory list.
- [GameFAQs — Persona 4 Golden day-by-day walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/walkthrough) (accessed 2026-11-29): cross-check for the weekly TV-shopping broadcast, shopping errands, weather-sensitive activity notes and the distinction between free exploration checks and afternoon/evening activities. The guide contains character and story spoilers; only neutral activity categories are summarized in the app.

### Quick Reference implementation scope

- The Quick Reference reuses the existing in-app weather lookup, time-slot status, date-specific cooking answers, book catalog/radar, deadline data, and location directory. It does not introduce a second copy of those records.
- No-slot examples are limited to checking the forecast/TV-shopping program, buying/checking supplies, the shrine bug activity when available, planting/harvesting after garden access, and classroom answers during the school-day schedule. The page labels the shrine activity as weather/unlock-dependent and does not imply that the same bug-catching method is available throughout the year.
- Time-consuming examples include social activities, study/reading, jobs, cooking, fishing, the rainy-day diner challenge, and garden maintenance. Planting/harvesting are kept distinct from maintenance so the whole gardening system is not incorrectly described as free.
- Weather guidance is advisory. Rain can restrict outdoor activities but is not presented as a universal ban; the rainy-day diner challenge uses a time slot, and the shrine bug exchange is not available in rain according to the activity walkthrough. Date-specific candidate and slot records remain the source of truth for a selected date.
- The Quick Reference links to existing Books & jobs, Inventory, Quests, Locations, Answers, Calendar and Missables screens. It does not claim complete shop stock, every TV-shopping offer, vending-machine restock, every item price, or a full gardening/fishing/bug database.
- No unconfirmed character identities or associated details are intended to render. Screen-level confirmation gates complement the global output guard; the seven-day future-detail boundary remains separate. External links can still contain spoilers if opened.

### Confidence and limitations

These sources agree on the general distinction between free checks and time-consuming activities, but they do not provide one complete, date-aware inventory of every store, vending machine, garden vendor, weather exception, or optional errand for every save. The Quick Reference therefore provides a concise starting point and links to the existing detailed trackers. Unknown stock and save-dependent access remain explicitly conditional. This source review does not begin the deferred fishing/bug-catching tracker. The separate Persona 1–40 acquisition/prerequisite audit is documented in the current Persona research section at the top of this file.


## 2026-11-29 — Daily Plan redesign (candidate v0.8.1)

The dashboard Plan tab is reorganized into a date-first daily companion using the existing May–November daybook and schedule data. It now presents weekday, weather by indexed time of day, afternoon/evening availability, separate editable plan slots, date-specific events, candidate activities, optional invitations, study opportunities, school/cooking answers, dated books, accepted quest deadlines, missables, fusion forecasts, planning notes and source-confidence details where those records exist.

The redesign distinguishes general guide candidates from the user's personal eligibility and from their own saved task/checklist state. Candidate rows pass through the existing encounter-identity visibility filter; the date itself never confirms an encounter. Character-specific event notes, invitations, locations, quest details and source notes remain filtered. The seven-day future-detail boundary remains unchanged. Missing data is labelled as not indexed rather than interpreted as no activity.

The two existing afternoon/evening plan fields continue to use the same `state.slots[date]` structure. No local-storage key, save schema, stable ID, JSON backup format, roster, inventory or personal progress field is changed. The app label/cache candidate is v0.8.1 / `inaba-web-v081-daily-plan-refresh-1`; main remains v0.7.9 and the candidate is not live. The UI uses existing daybook data; this change does not claim new calendar research or December–January coverage.

### Data sources reused by the Plan view

- May 23–31 uses the existing Golden calendar, Zoel/GameFAQs, Samurai Gamers, TenSquare3 and key-date comparison records documented in the May calendar source-audit sections above.
- June and July reuse the Golden calendar, Samurai Gamers, TenSquare3, Neoseeker daily meeting lists and Zoel/GameFAQs chronological notes documented in their month sections.
- August–November reuse Neoseeker route-specific daily candidates, Zoel chronological notes and the Golden calendar's separate weather/fixed-event matrix. Candidate lists remain source-attributed and are not guaranteed appearances.
- Date-specific school/cooking answers reuse the existing answer catalogue; books and quest deadlines reuse the existing daily-life records and personal quest statuses. The Plan redesign does not create a second copy of those datasets or claim additional source verification.


### Daily Plan data and personal progress presentation (candidate v0.8.1)

The redesigned Plan view reuses existing May–November sources and datasets; it does not add calendar research or a second copy of event, answer, book or quest records. It combines date overview/weather/time-slot status, separate candidate lists with location/timing and guide conditions, datebook events and optional activities, and personal progress. Personal activity/completion state uses the existing `state.slots[date].Afternoon/Evening` fields; date-stamped journal notes and deletion use the existing `state.journal` array. Upcoming reminders and quick errands are presented as personal planning aids.

The UI labels distinct evidence states: date/category not indexed; no entries listed in the current daybook; source information unverified; and incomplete shop-stock/job-shift coverage. These states describe the index, not the absence of an in-game opportunity. Candidate lists remain source-attributed and advisory, subject to personal eligibility, encounter confirmation and the independent seven-day future-detail boundary. May–November data is reused; December–January remains unauthorized.


## 2026-11-30 — Daily Plan and progression-guide research scope

The user requested a more intuitive, date-first Daily Plan and a separate practical progression layer. The research/implementation scope is:

- Social Link priority guide: identify links worth maximizing early, explain actual fixed-date or deadline-based lockouts, distinguish hard time limits from strong recommendations, and keep ordinary weekly availability separate from one-time invitations and rank-up readiness. Do not imply that every link can rank up whenever it appears.
- Social Link answers: recheck existing rank-choice records and answer text against Persona 4 Golden-specific sources; keep next-rank choices collapsed until requested and retain rank/route/stat prerequisites. Do not expose details for unconfirmed identities.
- Protagonist-level pacing: create recommended level ranges/checkpoints for each indexed date or meaningful progression window. Clearly label these as advisory targets based on dungeon/boss readiness and source-backed encounter levels, not mandatory level gates. Do not expose future dungeon/story names before encounter confirmation; use the existing neutral/gated presentation.
- Social-stat pacing: define preferred Knowledge, Courage, Expression, Understanding and Diligence targets by date/month, with exact thresholds tied to known unlocks or rank requirements where verified. Distinguish minimum required, useful buffer and optional target. Never present a generic monthly target as a hard requirement.
- Every recommendation needs source IDs, evidence/confidence, scope and a note on whether the target is a fixed game mechanic, source-supported route recommendation or editorial buffer. Do not infer the user's current progress from the reference date.

No new Social Link priority, level-pacing or stat-target data has been researched or implemented by this checkpoint. The last recorded player checkpoint is May 23, 2011; request the current date and protagonist level before personalizing recommendations. Preserve the existing spoiler rules, seven-day future-detail boundary, and local save schema.


## 2026-11-30 — Daily Plan navigation and scanability polish (candidate v0.8.2)

The Plan view now has its own previous/next date browsing controls and a calendar shortcut. Browsing a date is separate from the tracked save date; it does not advance or overwrite the player's in-game date. A clear return-to-save-date action restores the tracked date. Saved activities and journal notes remain keyed to their original dates. Date previews continue to obey the seven-day future-detail boundary, including weather, time availability, candidate lists, priorities and datebook details.

Activity candidates, study opportunities, invitations and secondary datebook material are grouped into collapsible sections. Date-specific suggested checks are surfaced above the schedule, while source/confidence and missing-information details remain available below. The datebook is reorganized into a selected-date view with events, optional opportunities, answers/books/quests, deadlines, fusion forecast, missables and source/coverage details. Candidate counts are computed only from visible entries so hidden encounter details do not leak through counts.

The candidate app label is v0.8.2 and the service-worker cache key is inaba-web-v082-daily-plan-navigation-1. Existing save compatibility is unchanged: inaba-log-v01, state.slots[date].Afternoon/Evening, state.journal, stable IDs and JSON backup/restore remain intact. No new player-progress fields or migration were introduced. The first post-change run 46329403539 identified two stale test expectations (489 passed, two failed); those assertions were updated without relaxing coverage. GitHub Actions run 46329524703 then passed **491/491** on exact commit f79f67c79f1619c883e305720160fc11922aba4d. The suite is mocked-DOM, not real-device visual QA. This does not add new calendar data or authorize December–January research. No merge or deployment is authorized.


## Social Link progression and stat pacing research (2026-11-29)

See [SOCIAL_LINK_PROGRESSION_RESEARCH.md](SOCIAL_LINK_PROGRESSION_RESEARCH.md) for the research matrix, exact rank-answer choices and source notes. Key sources added: TenSquare3's GameFAQs rank-up response guide (updated 2025-12-18), RPG Site's Dojima guide, Evergamer's Basketball branch/Music branch branch and deadline guides, Vi.ki's social-stat gate cross-check, and boss-level recommendation guides. The research file records disagreements for Marie's December cutoff, Nanako/Dojima November lockout nuance, Hanged Man's Understanding requirement, and boss-level ranges. Recommendations are not hard game gates unless explicitly classified as such.


## Social Link progression answer integration (2026-11-29)

- GameFAQs, TenSquare3, *Social Links — Rank Up Events: Base Values and Responses*, version 2.8.7 (updated 2025-12-18): source for base CP values and dialogue prompt wording. Its mechanics section states the matching-Arcana Persona multiplier is 1.51×; the UI therefore displays base CP and the multiplier separately.
- RPG Site, *Persona 4 Golden: Dojima (Hierophant) Social Link Choices & Unlock Guide*: independent check for the Expression 3 gate and dialogue wording/point-choice cross-checks.
- Megami Tensei Wiki, *Gameplay: Music-club Sun link*: secondary cross-check for the rank 3→4 stat-gated answer choices and stat gains.
- The branch comparison source is retained as a research reference, but its canonical URL is omitted from the public handoff because its slug contains unconfirmed character names. Basketball and Music answer records are keyed separately and are shown only when the corresponding club is selected and the Arcana rank is tracked.
- Source-specific point scales must not be silently combined. GameFAQs CP values are base values; compact point scales from other guides are recorded with their own provenance if added later.

- ArcanaFuse, *Nanako Dojima Social Link Guide*: rank-by-rank answer cross-check, the November 3 temporary lockout and January 23 return, Expression gates and max-rank reward. https://arcanafuse.com/p4-golden/social-links/nanako-dojima/

## Social Link and daily progression source audit (2026-11-30)

### Social Link deadlines and party-link value
- [Megami Tensei Wiki — Adachi gameplay](https://www.megatenwiki.com/wiki/Gameplay%3ATohru_Adachi) (accessed 2026-11-30): P4G Jester Rank 6 by November 1 continuation cutoff; max-rank key item enables Magatsu-Izanagi fusion.
- [PlayStation Trophies — P4G key dates](https://www.playstationtrophies.org/game/persona-4-golden-ps4/guide/persona-4-golden-key-dates-list) (accessed 2026-11-30): independent date cross-check for Adachi, Marie and the broad February 5 Social Link window. This is a secondary key-date list, not proof that every link can be completed on the final date.
- [Evergamer — Marie Social Link](https://persona4revival.evergamer.com/marie-social-link) and [GameFAQs — Social Link guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links) (accessed 2026-11-30): December 22 is retained as a conservative Marie completion target; guides disagree on the final deadline. Max rank provides the Old Bamboo Comb for Kaguya fusion and unlocks the Golden bonus route. Do not classify December 22 as a universal hard cutoff.
- [ArcanaFuse — Nanako / Justice](https://arcanafuse.com/p4-golden/social-links/nanako-dojima/) and [Quest Compendium — Dojima / Hierophant](https://questcompendium.com/guides/persona-4-golden/ryotaro-dojima/) (accessed 2026-11-30): Nanako's temporary story interruption after November 3 and Golden return January 23; Dojima interruption after November 2 and Golden return January 24. These are temporary lockouts, not permanent October 31 missables.
- [GameFAQs — Social Link abilities](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/gameplay-mechanics)  (accessed 2026-11-30): follow-up attacks, recovery and survival assists, and party-member Persona evolution. Ultimate Persona fusion rewards are documented in the Social Link reward references; explain the general value without exposing unconfirmed identities.

### Social-stat gates and protagonist level ranges
- [Evergamer — Social Links and stat requirements](https://persona4revival.evergamer.com/persona-4-social-links), [Evergamer — Social Stats](https://persona4revival.evergamer.com/social-stats), and [Megami Tensei Wiki — Social Stats](https://megatenwiki.com/wiki/Social_Stats) (accessed 2026-11-30): Knowledge 3 / Empress, Knowledge 5 + Courage 5 / Fortune, Courage 3 / Moon, Diligence 3 / hospital job, Expression 3 and 5 / family-link rank gates, Understanding 5 / Tutor job. Understanding 3 for Hanged Man remains disputed because consulted guides differ.
- [LastWord on Gaming — Recommended boss levels](https://lastwordongaming.com/2023/02/15/persona-4-golden-recommended-boss-level-guide/) and [Evergamer — Golden boss level table](https://persona4revival.evergamer.com/persona-4-bosses) (accessed 2026-11-30): independent recommended-level comparisons across early, mid- and late-game encounters. The UI retains broad advisory ranges rather than treating one guide's values as mandatory.
- Level bands in data/social-progression.js are intentionally generic and ordered. The UI requires explicit reached-encounter flags, displays only the current confirmed band and the next broad range, and never infers a boss/dungeon from date or player level.

Source policy: use P4G-specific references where possible; retain date and requirement disagreements; do not promote one source's conservative target into a hard mechanic. The app's identity confirmation and seven-day future-detail safeguards apply to all associated names, rewards and future explanations.


## 2026-11-29 — Next-rank answer source verification follow-up

A focused source audit against the GameFAQs TenSquare3 “Social Links - Rank Up Events: Base Values and Responses” section identified two omissions in the existing Jester Rank 2→3 answer record: the prompt ending “Isn't that weird?” had been truncated, and the third zero-point alternative “I was a big...kelp?” was absent. Both have been restored from the source. This is a correction to an existing next-rank record, not an expansion into later ranks.

The answer renderer was also corrected so a stat-locked response is called the highest-point option only when its base CP exceeds the best currently selectable response. Equal-point locked choices are labelled as ties; lower or zero-point locked choices remain ordinary locked options. Base CP remains distinct from the 1.51× matching-Arcana Persona multiplier.

The existing story, quest, disputed-gate and story-locked records remain separate from dialogue optimization. Basketball branch and Music branch remain separate club branches. No unsupported answers, new ranks, save fields, migrations, defaults, calendar data or spoiler exceptions were added. Regression tests now cover the complete Jester prompt, all source-listed alternatives and the locked-answer labels.

Primary answer source: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses


## 2026-11-29 — Expanded Social Link rank-up answer source audit

Primary CP source for the eight new rank-up dialogue records:
- GameFAQs, TenSquare3, *Social Links - Rank Up Events: Base Values and Responses*, Persona 4 Golden, version 2.8.7, updated 2025-12-18: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses

Records added: Magician 4→5, Priestess 4→5, Hierophant 4→5, Justice 3→4, Strength 4→5 (Basketball branch only), Temperance 3→4, Sun 4→5 (Music branch only), and Jester 3→4.

**Confidence:** single-source for exact CP values and prompt/answer wording. RPG Site independently corroborates the Hierophant 4→5 Expression 4 gate and the relative best choices, but its compact score scale does not verify the exact GameFAQs base CP values. Keep the explicit single-source CP confidence label; do not imply exact-value cross-checking or in-game verification. The matching-Arcana Persona 1.51× modifier remains separate from base CP.

The new records preserve source-listed zero-point alternatives and stat requirements. Rank-level requirements are stored separately from choice-level requirements. UI labels for best and tied-best answers are calculated against choices the player can currently select, so a higher stat-locked answer is not represented as currently selectable.

Scope exclusions:
- Chariot 3→4 is deferred because its source section includes a relationship-sensitive scene choice requiring a separate classification review.
- The Music branch's non-point “Talk to her” / “Leave her alone” scene branch is not indexed as dialogue CP. Only its subsequent CP-bearing answer prompt is included.
- No romance/friendship outcomes, relationship flags, optional hangouts, day-off invitations, story decisions, automatic progression, quest progression or other non-point choices are mixed into the answer dataset.
- Basketball branch and Music branch remain branch-specific. Soccer and Drama answers are not substituted or inferred.

The app displays the new records only when their rank is next according to the player's saved Social Link rank and the existing encounter/branch gates. Reference data remains separate from personal save state.

 
## 2026-11-29 — Social Link rank-up dialogue expansion, stage 3

Primary source: GameFAQs TenSquare3, *Social Links - Rank Up Events: Base Values and Responses*, P4G guide version 2.8.7, updated 2025-12-18: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses

Added three records: Magician 5→6, Justice 4→5 and Jester 4→5. Exact prompt/answer wording and CP values remain single-source. Justice 4→5 includes an automatic +5 CP scene beat that is documented but excluded from selectable answers; its rank-level Expression 5 gate is separate from the individual Understanding 3 option requirement. Chariot 3→4 remains deferred for relationship-sensitive classification. No romance, optional hangout, day-off, story-decision, quest or non-point category was added. Matching-Arcana 1.51× remains a separate modifier.

 
Validation for stage 3: GitHub Actions run 46340223785 passed **565/565** smoke checks with zero failures on application/test checkpoint `c1193ce49e7b5e4d9163078b88f4b7b51af46d46`. Exact CP values remain single-source; automated tests do not constitute in-game verification.

## Current release and verification status — v0.8.22 live; PR #84 pending (2026-12-02)

PR #77 completed June classification; PR #78 refreshed the documentation; PR #79 published July books and shop stock; PR #80 refreshed documentation; PR #81 published named July NPC candidates; PR #82 published July job shifts as v0.8.21. PR #83 squash-merged as `ab4adab569514428be1c3168d6f197ed42999fe3`, publishing v0.8.22 with cache `inaba-web-v0822-july-optional-outings-1`. Its exact-head smoke #1357 passed 768/768; post-merge main smoke #1358 passed 768/768, and GitHub Pages deployment #130 succeeded. No manual browser visual QA or direct North American Switch observation is claimed.

PR #84 is the current candidate on `audit/july-day-off-invitations`, proposed v0.8.23 with cache `inaba-web-v0823-july-day-off-invitations-1`. It classifies all 31 July `dayOffInvites` dates: July 3 remains a source conflict, July 17 remains conditional, and the other 29 dates are source-scoped verified no-entry. July 15 remains the separate room-entry/phone trigger for the July 17 event.

The May 23–31 audit (117 rows) and June 1–30 audit (390 rows) remain fully classified across all 13 categories. June has 0 not-researched rows; 30 job-shift source conflicts and 27 indexed / 3 conflicted walkthrough references remain explicitly classified. The May–June matrix has 507 rows and 0 not-researched rows. Live main after PR #83 (v0.8.22): 403 July rows with 172 not researched, 56 indexed/unverified, 72 verified no entry, 42 source conflicts, 45 source cross-checked, 15 conditional and 1 save-dependent. The wider 2,496-row matrix has 1,564 not researched, 233 indexed/unverified, 409 verified no entry, 155 source conflicts, 87 source cross-checked, 37 conditional and 11 save-dependent. PR #84 candidate: 143 not researched, 56 indexed/unverified, 101 verified no entry, 42 source conflicts, 45 source cross-checked, 15 conditional and 1 save-dependent; wider candidate totals are 1,535 not researched, 233 indexed/unverified, 438 verified no entry, 155 source conflicts, 87 source cross-checked, 37 conditional and 11 save-dependent. No unrelated feature work until July is complete.
### Historical v0.8.4 release record

PR #33 merged to `main` at `348022c3dc8867b267f5d965140085b74c614b8b`; GitHub Pages deployment run 46341206460 completed successfully, and post-merge smoke run 46341207225 completed successfully. The final PR-head suite passed 565/565 on `9509cf4e7827d365c64745a188b393cabcc62725` using a mocked DOM. The actual live URL could not be loaded during that verification session, so visual desktop/mobile QA was not claimed. This is a historical release record; v0.8.22 is the current published release.


## Calendar completeness research — June 2011 (2026-11-30)

### Source roles and limits

- **Neoseeker — June walkthrough:** https://www.neoseeker.com/p4golden/June  
  Intended route-oriented daily candidate source for daytime/nighttime meetings and optional route choices. Direct retrieval returned HTTP 403 during this session; the search-indexed excerpt is available. Do not describe the page as fully inspected or treat a search snippet as exhaustive.
- **SAMURAI GAMERS — June walkthrough:** https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/  
  Directly inspected. Its dated summary includes weather, selected fixed events, fusion forecasts, classroom answers, cooking prompts, TV-shopping offers and quest/shop milestones. The page itself describes a month guide and a suggested completion route; its actions are not universal availability guarantees. See its June Summary and June Strategy Summary.
- **Megami Tensei Wiki — Calendar in Persona 4 Golden:** https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden  
  Directly inspected. June schedule and availability matrix, Points and Stats, and Fusion Forecast sections were reviewed. The page explicitly warns that it is based on the Japanese Complete Guide and may contain date discrepancies; availability also depends on picked-up part-time jobs and current-dungeon completion. Its matrix markers are a different evidence type from route walkthrough candidate lists.

### June discrepancy: phone invitation date

The current datebook records a phone invitation at home on June 11 for a conditional June 12 outing. The Megami Tensei Wiki availability matrix marks Phone 1 on June 12. These claims are not reconciled. Keep June 11 and June 12 visibly marked as a source conflict, retain the June 12 outing as conditional on accepting the invitation, and do not shift the call date or present it as guaranteed. Further investigation should check the original guide source and independent walkthrough descriptions without assuming the matrix marker is error-free.

### Category-level findings and remaining work

- **Fusion forecasts:** the June module has 14 dated forecasts. Thirteen dates (2, 3, 4, 7, 9, 10, 12, 13, 14, 21, 24, 28 and 30) are supported by both SAMURAI GAMERS and the Golden calendar. June 27 remains a condition conflict, but the evidence is now better characterized: the Golden calendar and Zoel's GameFAQs Vita walkthrough both list a Jester-Arcana material, while SAMURAI GAMERS lists Hunger-Arcana (two-to-one guide split). Keep Jester as the better-supported candidate, not a confirmed North American Switch condition; the Vita guide is supplementary.
- **Classroom and cooking:** eight dated June answer/cooking records (June 8, 12, 13, 15, 20, 27, 29 and 30) are present in both SAMURAI GAMERS and the Golden calendar's Points and Stats section. June 12 and June 29 cooking wording varies slightly; the in-game prompt remains authoritative.
- **Shop stock:** June TV Shopping dates are June 5, 12, 19 and 26. June 5, 12 and 19 bundles are cross-listed; June 26's second bundle price is disputed (¥3,980 in GameFAQs Activities vs ¥3,900 in SAMURAI GAMERS, with Purified/Purifying Salt wording); the Golden calendar confirms the date but does not list the price. June 5 Shiroku Store items are itemized. June 6 Shiroku Pub's itemized stock remains indexed/unverified because its dated list is single-source; June 10's restock date is cross-checked, but its exact item-level changes remain unresolved. June 11 and 28 bookstore stock is itemized. Croco Fur dates and prices are listed separately; the Agent Set, Tsukesage and Cleaning Uniform dates are disputed between June 11 and June 19. Cleaning Uniform is job-gated; the separate GameFAQs Item List says the player must work as Janitor once.
- **Optional hangouts and invitations:** the June datebook now includes 29 per-link optional evening-hangout candidate records across 16 dates. Seven dates overlap the Social Activities Breakdown; nine per-link-only dates remain source conflicts. Keep these separate from ordinary evening Social Link candidates. The June 11/12 phone timing conflict remains open; the June 12 outing depends on accepting the invitation.
- **Study opportunities:** June is source-reviewed as having no separate Study marker in the Golden calendar availability matrix and no dated study/group-study opportunity in the monthly walkthrough summaries consulted. This is a June/source-scoped absence only; ordinary at-home studying and other activities are separate. Do not generalize to other months.
- **Special day-off invitations:** all 30 June dates are verified-no-entry after checking the June event schedule, monthly walkthrough sources and TenSquare3 invitation index. The Golden calendar matrix's “Special” marker means Jester-only availability: Adachi's day/night slot changes with his Social Link rank, and his hangouts are daytime. This is not a Special Invite/day-off invitation. The June 12 regular invitation is a separate category.
- **Job shifts:** June potential off-site shifts are now mapped from the weekly timetable: Daycare Assistant on Monday/Friday/Saturday in non-rainy afternoon weather; Hospital Janitor on Wednesday/Thursday/Friday evenings (Diligence Rank Strong); Tutor on Tuesday/Thursday/Saturday evenings (Understanding Rank Saintly). These are conditional candidates only: accepted-job state, stat gates and story-occupied slots still matter. Daily worktable jobs and Pub dishwashing are separate recurring options.
- **Missables:** June reminders are recorded for the June 4 deadline, the June 11 phone trigger, the conditional June 12 outing and the June 17 campout's two stat-gated choices: “Eat it” (Courage Rank 4 / Daring) and “Don't do this” (Expression Rank 3 / Persuasive). June 8's optional boss availability is not categorized as a missable deadline.
- **Books:** June 1 English Made Easy and Easy Origami, June 11 Forever Macho/100 Ghost Stories/Catching Bugs, and June 28 Short on Cash/Expert Fishing are now source-attributed. The Golden-specific Forever Macho item page explicitly distinguishes original Persona 4 (June 1) from Persona 4 Golden (June 11), resolving the apparent date conflict.

### Audit policy

The new per-date audit distinguishes: Not researched / not indexed; Indexed but unverified; Verified no entry; Conditional entry; Source conflict / alternate candidate; Save-dependent information; and Cross-checked in multiple sources. The audit is reference data only. It does not change personal progress or quest status. An empty array never counts as verified absence.


### June cross-source classifications

The June category audit now classifies all dates for books, optional evening hangouts, fusion forecasts, classroom/cooking, shop stock, phone invitations, invitation triggers, optional outings and missables. Books: 26 verified no-entry dates, three cross-checked bookstore restocks (June 1, 11 and 28), and one conditional June 3 Quest 20 book reward. Evening hangouts: 14 verified no-entry dates, seven cross-checked dates and nine per-link-only source conflicts; the datebook carries 29 candidates across 16 dates. Fusion forecasts: 16 verified no-entry dates, 13 cross-checked forecasts and the June 27 Jester-versus-Hunger conflict. Classroom/cooking: 22 verified no-entry dates and eight cross-checked dates, retaining wording variations on June 12 and June 29. Shop stock: 16 verified no-entry dates, six conditional Monday/Tuesday Tanaka continuation days, one indexed Shiroku Pub marker (June 6), three source-conflict dates and four cross-checked dates (including June 10's date marker; its item-level stock remains unresolved). Phone invitations: 28 verified no-entry dates and the June 11/12 trigger-date conflict. Invitation triggers: 28 no-entry, one conflict and one save-dependent accepted-call condition. Optional outings: 29 no-entry and one save-dependent June 12 outing. Missables: 26 no-entry, one indexed phone-trigger reminder, two conditional reminders (June 4 Kanji deadline and June 17 campout choice pair: Courage Rank 4 / Daring for “Eat it,” Expression Rank 3 / Persuasive for “Don't do this”) and one save-dependent June 12 outing. The June 8 optional boss remains an event note, not a missable deadline. June 26's second-bundle price/name remains disputed. The Tanaka page's Golden-specific schedule says the program airs Sunday, Monday and Tuesday; the same June 5/12/19/26 offers remain on the home TV through Tuesday if no set has already been ordered. Only one set can be purchased; these are conditional continuations, not new bundles or repeat orders. June 14 and 21 have story-restricted evenings, so TV access is not guaranteed on those final days. The June 1, 11 and 28 bookstore entries are reconciled against TenSquare3, RPG Site and Golden-specific item references; Forever Macho is June 1 in original Persona 4 but June 11 in Persona 4 Golden.

The audit's source_cross_checked state means multiple consulted sources support the dated entry. It does not mean the event was observed in the user's save or that every route prerequisite has been verified. The June day-off invitation category is verified_no_entry for all 30 dates based on the June event schedule, monthly walkthroughs and TenSquare3 Social Activities Breakdown. The Golden calendar's “Special” matrix marker is Jester-only availability: Adachi's day/night slot changes with his Social Link rank, and his hangouts are daytime. This is not a Special Invite/day-off invitation. The June 12 regular invite remains separate. This is absence from the consulted source set, not a universal claim about every save or route.


## June category research batch — published in v0.8.6 (2026-11-30)

### Aggregate audit totals at this release

Across 192 dates × 13 categories (2,496 rows): 2,022 not researched/not indexed; 263 indexed but unverified; 60 verified no entry; 32 conditional; 56 source conflicts; 36 save-dependent; 27 cross-checked in multiple sources. These are audit classifications, not a claim that the underlying game content is complete. June is published; July 2011 is next.

### Additional sources consulted

- **TenSquare3 — Social Activities Breakdown:** https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown. The seven June Social Activities dates are cross-checked against the per-link Optional Events index; nine additional per-link dates are retained as source conflicts. The same guide separately indexes special day-off invitations; no June special invite is listed.
- **GameFAQs — RagingTasmanian walkthrough (listed under Switch; guide body identifies VITA):** https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652. The June 17 campout section says “Eat it” earns relationship points and requires Courage, but does not state the exact rank or cover the later “Don't do this” choice in that entry. The game-page platform label is Switch, but the guide body identifies the Vita version; treat as a Vita guide, not direct Switch observation. SAMURAI GAMERS supplies the exact Daring/Persuasive rank labels and both choice effects.
- **Zoel — Persona 4 Golden walkthrough (PS4-listed; guide body identifies Vita):** https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387. Its June 17 campout text calls the Courage-gated first choice “Let's eat.” Preserve this as wording variation; the Switch-listed RagingTasmanian guide, SAMURAI GAMERS and Neoseeker use “Eat it.”
- **TenSquare3 — Books:** https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books. June 1 stock includes English Made Easy and Easy Origami; June 11 includes Forever Macho, 100 Ghost Stories and Catching Bugs; June 28 includes Short on Cash and Expert Fishing.
- **June 3 book reward — Quest 20, Please Feed the Cat:** the [GameFAQs Switch Quest guide](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/67176), [RPG Site Quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards), [Megami Tensei Wiki](https://www.megatenwiki.com/wiki/Please_Feed_the_Cat) and [Neoseeker Quest Guide](https://www.neoseeker.com/p4golden/Quest_Guide) agree that Quest 20 unlocks June 3 after Quest 18 and rewards The Punk's Way for feeding a fish to the Samegawa Flood Plain cat and reporting back to the Avid Reader. The [hXcHector Quest guide](https://www.hxchector.com/persona-4-golden-walkthrough/quests/) and Switch guide additionally flag rain as a restriction; RPG Site, Megaten Wiki and Neoseeker do not state that restriction. Preserve this as a source caveat, not an unconditional weather rule. The book reward is available from the quest unlock onward; June 11 is a walkthrough completion choice, not its only date.
- **Megami Tensei Wiki — Forever Macho:** https://megatenwiki.com/wiki/Forever_Macho. Its Obtaining table explicitly separates original Persona 4 (June 1) from Persona 4 Golden (June 11). This resolves the apparent Forever Macho date conflict rather than leaving it as an unresolved Golden discrepancy.
- **GameFAQs — Activities (Vita):** https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities. Used for Shiroku Store stock, weekly job days, TV Shopping bundles, books and the older costume/item schedule. Its part-time job table labels Dishwashing as starting April 23, available every day, with no stat requirement; Golden-specific job sources place Pub Dishwasher from May 25 and disagree on the Understanding gate. Keep this as a Vita-guide source discrepancy, not proof of the Golden-only job's start date or gate. Its Forever Macho June 1 line is superseded for P4G by the Golden-specific item page and TenSquare3 Books.
- **GameFAQs — Item List:** https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list. Used for item and costume date cross-checks.
- **TenSquare3 — Costumes:** https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/costumes. Used for Croco Fur prices and dates. It lists Cleaning Uniform on June 11 and Agent Set/Tsukesage on June 19; GameFAQs Activities and the separate GameFAQs Item List instead list Agent Suit Set/Tsukesage on June 11 and Cleaning Uniform on June 19. The item list specifies working as Janitor once.
- **Megami Tensei Wiki — Part-Time Jobs:** https://megatenwiki.com/wiki/Part-Time_Jobs. This confirms the P4G weekly timetable, job gates and daily Shiroku Pub Dishwasher. Datebook shifts remain candidates, not guaranteed work sessions.

### June batch decisions

- June study opportunities and special day-off invitations are now source-scoped verified-no-entry categories for June only. The former is not a claim that at-home studying is unavailable. The latter is not a claim that ordinary invitations do not exist.
- The seven optional evening hangout dates remain route-specific candidates, attributed to TenSquare3 rather than generic monthly walkthrough labels.
- The June 11/12 phone call timing remains a source conflict. The invitation trigger, acceptance condition and June 12 outing are separate audit rows.
- The June 4 deadline, June 11 phone trigger, June 12 conditional outing and June 17 campout choice pair (“Eat it” / “Don't do this”) are the June missable reminders. “Eat it” requires Courage Rank 4 / Daring; “Don't do this” requires Expression Rank 3 / Persuasive. The Switch-listed GameFAQs guide's body identifies Vita; Zoel's guide uses the alternate “Let's eat” wording. The June 8 optional boss availability remains an event note, not a deadline.
- June 1/11/28 books are cross-referenced. Forever Macho is June 11 in P4G; the June 1 date belongs to original Persona 4. June 1 English Made Easy/Easy Origami stock is also cross-listed.
- June 27 fusion condition remains disputed (Jester vs Hunger Arcana). June 26 TV Shopping price/name remains disputed (¥3,980 vs ¥3,900; Purified vs Purifying Salt).
- June shop entries now itemize the June 5 Shiroku Store additions and TV Shopping bundles, June 11/28 bookstore stock, and Croco Fur availability/prices. June 6/10 Shiroku Pub restock dates remain indexed but lack a verified item-by-item change list. Agent Set, Tsukesage and Cleaning Uniform availability dates are disputed between June 11 and June 19; Cleaning Uniform is job-gated, and the separate item list says to work as Janitor once. June 13's summer outfit change is an automatic unlock, not a shop purchase.
- June part-time work options are mapped from the P4G job tables. Daycare Assistant is Monday/Friday/Saturday afternoons in good weather; Hospital Janitor is Wednesday/Thursday/Friday evenings with Diligence Rank 3; Tutoring is Tuesday/Thursday/Saturday evenings with Understanding Rank 5. Golden-specific sources place Shiroku Pub Dishwasher on any night from May 25, but its Understanding gate conflicts (Rank 2 in Megami Tensei Wiki; Reliable / Rank 3 in Neoseeker; RPG Site does not specify a gate). The Vita GameFAQs Activities table instead lists Dishwashing from April 23, every day, with no stat requirement. Quest Compendium's current part-time-jobs page now lists Pub Dishwasher but does not specify its stat requirement. Daily worktable options are Envelope Constructor, Translator (Knowledge Rank 2) and Origami Crane Folder (Diligence Rank 2). Job acceptance, stat gates and free time remain save-/event-dependent; the app does not store the user's accepted jobs.

### Source and safety limits

Neoseeker's June page still returns HTTP 403 to direct retrieval; only its indexed excerpts were used. The Golden calendar is guidebook-derived and warns of possible date discrepancies. The audit remains reference-only. No personal progress, accepted job, quest state, save schema or localStorage field was added. The seven-day future-detail boundary, encounter confirmation, quest-state personalization and spoiler filtering remain unchanged.

## Permanent platform and future-date QA source policy (2026-11-30)

### Target release

The target is **Persona 4 Golden, North American/USA release, Nintendo Switch**. Source selection and adjudication must answer for that version. Prefer direct Switch-specific evidence when available. North American PS Vita sources may be used as supporting evidence only when the specific fact is shown to be equivalent between Vita and Switch. A guide being labelled Persona 4 Golden is not, by itself, proof of platform equivalence. Record the source's stated platform, region, date/access method and relevant section. Where platform-specific evidence is unavailable, label the claim as indirect evidence and retain uncertainty; do not silently promote it to Switch-verified.

Check platform/version sensitivity where relevant, especially calendar and event timing, Social Link availability and invitation conditions, classroom/dialogue answers, shop inventory and prices, fusion forecasts, special outings and mechanics. Do not substitute original Persona 4 data. Do not assume Japanese-release dates, localization or content apply unchanged to the North American Switch release. If independent evidence establishes equivalence for a category or mechanic, document the basis and scope of that equivalence rather than making a blanket claim for the entire game.

### Future-date verification

The user cannot inspect future dates on the live site until their playthrough reaches them. The assistant is responsible for verifying those dates; user confirmation must not be requested for inaccessible dates. For each future-date data change, verify source provenance, exact calendar mapping, prerequisites, route/save conditions, the data-to-rendering path (including relevant datebook builders and `dailyPlanDatebookContent()`), coverage-audit classification, automated regression tests, spoiler safety, and missing/duplicate/misdated records. If a route-specific outcome cannot be independently reproduced, retain its conditional or save-dependent status. Do not turn an empty field into evidence of absence.

Report four evidence types separately: (1) source verification, (2) code/data-path verification, (3) automated test verification, and (4) visual QA. A mocked-DOM test or successful GitHub Pages deployment is not visual QA. Claim visual QA only after an actual browser/device inspection, and state the environment checked. Future-date QA responsibility and the North American Switch target must be repeated in all future continuation prompts and kept consistent across README.md, ROADMAP.md, SOURCES.md and AI_WORKING_README.md.

## July 2011 — fusion forecast category audit (2026-11-30)

### Sources and platform assessment

- [SAMURAI GAMERS — Persona 4 Golden July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/) (accessed 2026-11-30): directly inspected. Its July summary lists the dated fusion forecasts, conditions and effects, alongside the monthly calendar. It is a general English P4G walkthrough, not a Switch-only guide.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-30): July schedule and Fusion Forecast table reviewed. It is Golden-specific but guidebook-derived; its own caveat about possible date discrepancies remains applicable.
- [TenSquare3 — Daily Fusion Forecast, GameFAQs](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-fusion-forecast) (guide version 2.8.7, updated 2025-12-18; accessed 2026-11-30): dated July forecast conditions/effects. The guide is also listed from the [North American Switch GameFAQs game page](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/81937), but the guide page itself labels its platform XBSX. Treat it as a shared P4G English reference with an explicit platform-metadata caveat, not as unambiguous Switch-only evidence.
- [SlashGear — Persona 4 Golden Switch Review](https://www.slashgear.com/1179687/persona-4-golden-switch-review-as-good-as-ever/) (Rob Rich, 2023-01-26; accessed 2026-11-30): describes the Switch release as a port of the Golden/Vita version with no significant content differences and identifies the suspend-save option as the notable Switch addition. This supports broad content parity but is not a mechanical test of each forecast; it does not erase the GameFAQs guide's platform-label caveat.
- [Persona 4 Golden Persona name reference — Pyro Jack](https://persona.mtwildwood.net/personas/pyro-jack/) (accessed 2026-11-30): the language table identifies Pyro Jack as the English name and ジャックランタン as Japanese; Jack-o'-Lantern is an alternate French/Italian name. Used only to reconcile the July 24 naming alias, not as a date source.

### July daytime/nighttime NPC candidate audit — named labels published v0.8.20

The July 1–31 daytime and nighttime candidate arrays now display named people and location/condition notes instead of generic Arcana labels. The underlying date-by-date candidate lists are preserved. The [Neoseeker July walkthrough](https://www.neoseeker.com/p4golden/July) supplies the full-month date-specific lists; the [LUDO.guide July walkthrough](https://www.ludo.guide/guide/persona-4-golden/story-progression-walkthrough/july) independently cross-checks the July 1–16 segment. July 17–31 remains indexed from Neoseeker rather than being presented as independently corroborated by LUDO.

Locations and prerequisites are cross-referenced against the existing Social Link references in this file. The [Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) remains supplementary because its availability matrix has known date/phone-marker disagreements; it is not treated as an override for the date-specific walkthrough candidates. Adachi's date-specific July availability and Rise's regular Friday/Saturday/Sunday schedule are kept separate from the generic date-by-date candidate arrays; the July 25 Rise entry remains an explicit source conflict rather than being silently normalized. Zoel's GameFAQs Social Links guide is a Vita guide and is not direct Switch evidence. The candidate lists are not guarantees, and no direct North American Switch observation is claimed.

Important distinctions retained in the data:
- Kou/Daisuke and Ayane/Yumi remain alternate Basketball/Soccer and Music/Drama club routes, not simultaneous options.
- Nanako and Dojima compete for the same family evening; their availability depends on story/dungeon state.
- Adachi's date-specific July availability (July 2, 4, 5, 12, 14, 24 and 25) and rank-dependent day/night events remain separate from generic candidate listings.
- Rise's July 25 Neoseeker nighttime/evening-hangout candidate conflicts with independent weekly schedules that list Friday/Saturday/Sunday only. The candidate remains visible with an explicit conflict note, not a guarantee.
- Party-member nighttime candidates are labelled as optional evening hangouts, not automatic Social Link rank-ups. Job-linked candidates remain separate from job acceptance, completed shifts and Social Link activation.
- The July 1–16 LUDO cross-check is not direct Switch observation. The sources are general Persona 4 Golden references, not Switch-specific proof.

The app/cache version is v0.8.20 / inaba-web-v0820-july-npc-names-1.

### Category findings

The 14 indexed July forecast dates are July 1, 4, 5, 8, 9, 12, 14, 15, 16, 18, 24, 26, 29 and 30.

- **12 dates are source-cross-checked:** July 4, 5, 8, 9, 12, 14, 15, 16, 24, 26, 29 and 30. SAMURAI GAMERS and TenSquare3 agree on these dates/effects; the Golden calendar is supplementary corroboration. Conditions include Unicorn on July 12, a Sun-Arcana material on July 29, and the other date-specific skill/stat changes.
- **July 1 remains indexed/unverified:** SAMURAI GAMERS lists a stats-increase forecast, and the Japanese guidebook-derived Golden calendar also lists it. TenSquare3 does not list July 1, and no second North American/English P4G source in this batch independently confirms it. Keep the entry indexed/unverified rather than promoting Japanese guidebook-derived information to North American confirmation.
- **July 18 remains a source conflict:** the Golden calendar and TenSquare3 list Flauros and Power Charge; SAMURAI GAMERS lists the same Persona condition but calls the added skill “Charge.” The app retains the North American English wording “Power Charge” while keeping the terminology disagreement visible. No in-game observation is claimed.
- **July 24 naming difference is reconciled:** the Golden calendar and TenSquare3 use “Pyro Jack”; SAMURAI GAMERS uses “Jack-o'-Lantern.” The English-name reference identifies Pyro Jack as the English name for ジャックランタン, so this is treated as a naming alias, not a different fusion condition.
- July 1 is not listed in TenSquare3's forecast table, but both SAMURAI GAMERS and the Golden calendar list the stats-increase forecast. Absence from the third table is not contrary evidence.

The app's July forecast details now name the material and effect where supported. The coverage audit records 12 source-cross-checked rows, one indexed/unverified row (July 1), and one source-conflict row (July 18) for this category. These are source classifications, not player-save confirmation. Other July categories remain under-researched or indexed/unverified until their own batches are completed.

### Scope and limitations

This batch changes only July fusion forecast descriptions, source provenance and audit classifications. It does not verify classroom answers, shop stock, books, jobs, invitations, optional outings or daily meeting availability. The Switch port comparison supports broad P4G content parity, but the GameFAQs guide's XBSX heading remains explicitly documented. No save data, accepted jobs, personal progress, schema, localStorage key, JSON backup format or spoiler boundary changed. No visual QA or in-game observation is claimed.


## July 2011 — classroom, exam and cooking answer category audit (2026-11-30)

### Source register and platform assessment

- [RPG Site — Persona 4 Golden school and exam answers](https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions) (accessed 2026-11-30): complete English Golden answer index for classroom questions and exams. It lists the July classroom dates and the July 19–23 final-exam sequence, including no selectable question on the fifth exam day. It is not a Switch-only in-game test.
- [Push Square — Persona 4 Golden exam answers](https://www.pushsquare.com/guides/persona-4-golden-exam-answers-all-school-and-test-questions-answered) (accessed 2026-11-30): independent Golden school/exam answer index. It agrees with the classroom answers July 4, 7 and 13–16 and the four exam question days July 19–22. Platform is not treated as Switch-specific evidence.
- [PC Gamer — Persona 4 Golden classroom quiz answers](https://www.pcgamer.com/persona-4-golden-classroom-quiz-answers/) (accessed 2026-11-30): independent English classroom/exam answer cross-check for the six July classroom dates and July 19–22 exam answers.
- [SAMURAI GAMERS — Persona 4 Golden July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/) (accessed 2026-11-30): directly inspected month summary. It lists the July 4, 7 and 13–16 classroom answers; boxed-lunch preparations July 6, 12 and 14; and the four exam question days July 19–22. It is a general English Golden walkthrough, not a Switch-only guide.
- [GameFAQs — Persona 4 Golden School Questions guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/68731) (accessed 2026-11-30): direct dated classroom and exam cross-check. Vita-specific source; supplementary only. A separate [GameFAQs game page listed under Nintendo Switch](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652) surfaced under a Switch URL, but its guide heading explicitly says “VITA” and the author describes playing the Vita version. Do not treat the page's Switch game listing as proof that the guide itself is Switch-specific.
- [GameFAQs — Persona 4 Golden Activities guide, Cooking](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities) (accessed 2026-11-30): complete dated cooking list. It agrees on July 6 Daigaku-imo / Deep fry them, July 12 Pudding / Vanilla extract and July 14 Fried Chicken / Potato starch. Vita-specific supplementary source.
- [TenSquare3 — Boxed Lunches (Bento Box), GameFAQs](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/boxed-lunches-bento-box) (accessed 2026-11-30): independent cooking answer cross-check for the same three dates. The guide heading says XBSX; it is a shared English Golden reference with a platform caveat, not Switch-confirmed evidence.
- [Megami Tensei Wiki — Cooking](https://megatenwiki.com/wiki/Cooking) (accessed 2026-11-30): Golden cooking table independently lists the July 6 and July 12 meals and methods; the July 14 date is cross-checked by GameFAQs Activities, TenSquare3 and SAMURAI GAMERS.
- [GameRiv — Persona 4 Golden classroom answers](https://gameriv.com/persona-4-golden-all-classroom-answers/) (accessed 2026-11-30): secondary spelling comparison for July 13. It renders the medical term as “Sphenopalatine ganglion neuralgia”; RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs school guide use “Sphenopalatine ganglioneuralgia.” Retain the consistently sourced answer wording; the variant is not established as a separate in-game option.
- [RPG Site — Persona 4 Golden Switch impressions](https://www.rpgsite.net/feature/13687-persona-4-golden-has-finally-come-out-on-a-portable-system-switch-impressions) and [SlashGear — Persona 4 Golden Switch review](https://www.slashgear.com/1179687/persona-4-golden-switch-review-as-good-as-ever/) (accessed 2026-11-30): broad Switch-port parity context. These reviews describe the Switch release as a port of Golden's existing content, but neither tests each classroom answer or cooking choice. They do not convert Vita/XBSX guides into direct Switch observations.

### Date mapping and findings

The current `schoolAnswers` data contains **17 records across 12 dates**:

| Date | Category | Indexed answer | Choice |
| --- | --- | --- | --- |
| July 4 | Classroom | Pascal | 1 |
| July 6 | Cooking preparation | Daigaku-imo — Deep fry them | 2 |
| July 7 | Classroom | The U.S. Declaration of Independence | 3 |
| July 12 | Cooking preparation | Pudding — Vanilla extract | 3 |
| July 13 | Classroom | Sphenopalatine ganglioneuralgia | 3 |
| July 14 | Classroom | Kuukai | 1 |
| July 14 | Cooking preparation | Fried Chicken — Potato starch | 3 |
| July 15 | Classroom | The equator | 1 |
| July 16 | Classroom | He has no mustache | 1 |
| July 19 | Exam Q1 / Q2 | Cheerfulness in a group / Balance Beam | 3 / 1 |
| July 20 | Exam Q1 / Q2 | First option (top) / Meiji | 1 / 2 |
| July 21 | Exam Q1 / Q2 | King of Hearts / Pascal | 3 / 1 |
| July 22 | Exam Q1 / Q2 | Pis Pis River / The U.S. Declaration of Independence | 3 / 3 |

Cooking dates are the evening when the player prepares the lunch, not the following date when it is eaten: July 6 prepares lunch for July 7, July 12 for July 13, and July 14 for July 15. July 14 legitimately has both a classroom question and a cooking-preparation record. Do not collapse the two entries or shift the cooking record to the lunch-consumption date.

The audit source-cross-checks the 12 dates with records and records source-scoped verified no-entry status on the other 19 July dates: July 1–3, 5, 8–11, 17–18 and 23–31. These are absences only for the classroom/exam/cooking-answer category, not claims that nothing else happens on those dates. The complete RPG Site and Push Square school/exam answer indexes, the GameFAQs School Questions and Activities guides, and SAMURAI GAMERS' day-by-day July summary were reviewed together. July 23 is the fifth/final exam day, but no selectable test-question row is listed; post-exam dialogue options in walkthroughs are story/dialogue content and are intentionally not added to `schoolAnswers`.

### Exact question / prompt verification

The source guides preserve the full classroom and exam questions; the app intentionally keeps short topic labels rather than transcribing every prompt. The verified July prompts are:

| Date | Question / cooking prompt | Verified answer |
| --- | --- | --- |
| July 4 | Who said, “Man is but a reed, the most feeble thing in nature; but he is a thinking reed”? | Pascal |
| July 6 | Daigaku-imo: choose the preparation method for a great-success lunch | Deep fry them |
| July 7 | What is the beginning of “Gakumon no Susume” a reference to? | The U.S. Declaration of Independence |
| July 12 | Pudding: choose the preparation method for a great-success lunch | Vanilla extract |
| July 13 | What is the medical term for brainfreeze? | Sphenopalatine ganglioneuralgia |
| July 14 | Which famous Heian-ero monk famously used a wrong version of the kanji? | Kuukai |
| July 14 | Fried Chicken: choose the preparation method for a great-success lunch | Potato starch |
| July 15 | Which line can a typhoon never cross? | The equator |
| July 16 | What makes the king of hearts look different from the other kings in a standard deck of cards? | He has no mustache |
| July 19, Q1 | What is morale? | Cheerfulness in a group |
| July 19, Q2 | What sport is “heikin-dai”? | Balance Beam |
| July 20, Q1 | “Even Kobo made mistakes in writing.” Which kanji did he make a mistake on? | First option (top); SAMURAI GAMERS transcribes 応 |
| July 20, Q2 | In which period did Japan first implement bonus pay? | Meiji |
| July 21, Q1 | Which king in a deck of cards is missing a mustache? | King of Hearts |
| July 21, Q2 | Who said, “Man is but a reed, the most feeble thing in nature; but he is a thinking reed”? | Pascal |
| July 22, Q1 | Which one of these is the name of a real river? | Pis Pis River |
| July 22, Q2 | What is the beginning of “Gakumon no Susume” a reference to? | The U.S. Declaration of Independence |

The three cooking entries are fridge prompts to prepare the following day's lunch, not classroom questions. The app's existing topic labels remain concise summaries, not full question transcriptions.

### Terminology and unresolved details

- July 13: retain “Sphenopalatine ganglioneuralgia.” GameRiv uses “Sphenopalatine ganglion neuralgia”; the majority of independently consulted answer references agree on the former. Do not create an alternate answer option without in-game evidence.
- July 20: SAMURAI GAMERS transcribes the top answer choice as 応, while RPG Site and GameFAQs identify it only as the first/top option. Keep the data as “First option (top)” until the glyph is independently confirmed for the North American Switch release; do not silently promote a single-guide transcription to Switch-confirmed wording.
- Cooking answer records list the successful method only. Favorite Social Link recipients differ among guides and are not part of this answer category; do not add favorite-recipient claims to the answer data from this batch.

### Switch applicability and confidence

The answers are cross-checked as Persona 4 Golden English game data. Direct North American Switch in-game observation was not available for these exact prompts. The GameFAQs school and Activities references identify themselves as Vita; the TenSquare3 lunch guide identifies itself as XBSX; SAMURAI GAMERS and the other answer pages are general Golden guides. Switch-port reviews support broad content parity, not answer-by-answer equivalence testing. Therefore “source-cross-checked” means independent Golden answer references agree, while Switch applicability is supported by broad port-parity evidence and remains not directly tested for each item. Do not describe these as Switch-observed answers.

PR #41 was squash-merged to main at `2089e14c1b88161d512f5f5c7bd6a8fd841ec3b6`. Its PR smoke run 46453334693 passed 617/617. The main-branch audit totals are 2,003 not researched, 238 indexed/unverified, 79 verified no entry, 32 conditional, 57 source conflicts, 36 save-dependent and 51 source-cross-checked (2,496 total). The v0.8.8 app/cache is published on GitHub Pages: deployment 46453752265 succeeded and post-merge main smoke 46453753212 passed.

This batch updates only July classroom/exam/cooking answer provenance and coverage classifications. It does not modify personal progress, accepted jobs, save keys/schema, localStorage compatibility, JSON backup/restore, encounter confirmation or the seven-day future-detail boundary. No visual QA or in-game observation is claimed.

## June 1–30 named meeting candidates and location cross-check (2026-11-30)

The June daily candidate arrays now translate the Neoseeker daily walkthrough's Arcana labels into named people and location guidance. This is a data-labeling improvement, not a claim that all Social Links are guaranteed to appear or that all 13 calendar categories are complete.

- [Neoseeker — Persona 4 Golden June walkthrough](https://www.neoseeker.com/p4golden/June) (indexed search excerpts accessed 2026-11-30; direct page retrieval returned 403). Its daily "Daytime Meetings" and "Night Meetings" lists supply the date-by-date candidate names/Arcana. These are route candidates, not proof of guaranteed availability.
- [hXcHector — Persona 4 Golden Social Links](https://www.hxchector.com/persona-4-golden-walkthrough/social-links/) (accessed 2026-11-30). Supplies character identities and location alternatives, including school floors, Shopping District locations, the Dojima residence, job bus stop and Samegawa Flood Plain.
- [Steam Community — True Ending Guide (Social Links)](https://steamcommunity.com/sharedfiles/filedetails/?id=2512372178) (accessed 2026-11-30). Supplementary schedule/location cross-check. Its Sun club location says Practice Building 2F, while hXcHector lists Practice Building 1F; the data preserves the floor disagreement rather than choosing one.
- [Megami Tensei Wiki — Golden Calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-30). Supports date/time availability markers and explains that party-member/school-friend night availability represents Shopping District evening hangouts. The page itself warns that its matrix is Japanese guidebook-derived and can contain date discrepancies.
- [GameFAQs — TenSquare3 June walkthrough](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/81937/june) (accessed 2026-11-30). Useful chronological examples and cross-checks, but its guide heading explicitly says XBSX. Do not call it direct North American Switch observation.

### Mapping and limitations

The daily candidate rows now use names such as Yukiko, Ai, Kou/Daisuke, Marie, Sayoko, Chie, Nanako, Shu, Dojima, Hisano, Eri, Kanji, Naoki and Adachi, with location text and prerequisites. The Strength route remains Kou (Basketball) versus Daisuke (Soccer); the Sun route remains Ayane (Music) versus Yumi (Drama). Only the character matching the player's club is available. The two club branches are not merged into one guaranteed character.

Night listings for party members and school friends are described as optional evening hangouts where appropriate, not automatically as Social Link rank-up events. Job-linked entries identify the Bus Stop and the relevant Daycare, Hospital Janitor or Tutor job; appearing in a guide list does not prove the player's job was accepted or the shift is personally available. Adachi's day/night locations remain distinct and rank-dependent. Dojima/Nanako share the family evening and availability depends on who is home. Hisano requires Devil Rank 4 and a Sunday/holiday. Ai requires Strength Rank 4 and Courage Rank 3. Naoki requires the post-June-8 introduction and repeated conversations; the link itself requires Understanding Rank 3.

The June candidate lists remain source-attributed and conditional. Neoseeker's direct page is blocked, and the location sources are general English Golden guides/community references, not direct North American/USA Switch observations. This batch does not complete June's other 12 audit categories, nor does it verify every rank-specific location or save-dependent appearance.


## June 1–30 — Zoel/Vita daily candidate comparison (2026-11-30)

This is a separate transcription of Zoel's date-by-date **Available Social Link** lists, not a replacement for the Neoseeker June candidate lists already used by the June datebook. Zoel's guide identifies itself as a PlayStation Vita guide (version 0.83, updated 2013-01-14) and says much of its content was copied from the PS2 guide with Vita revisions. Treat it as a supplementary source, not direct North American/USA Switch confirmation. A name appearing in one guide and not the other is a source-list difference, not proof that the person is unavailable.

Source: [Zoel — Persona 4 Golden Guide and Walkthrough, GameFAQs](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387), June 1–30 daily walkthrough section (guide body identifies Vita). The datebook's Neoseeker lists remain separately attributable to [Neoseeker — June walkthrough](https://www.neoseeker.com/p4golden/June) (indexed search excerpts; direct page retrieval returned 403).

| Date | Zoel daytime Social Link list | Zoel nighttime Social Link list | Separate hangouts / fixed-slot notes |
|---|---|---|---|
| June 1 | Yukiko (school lobby); Strength club; Eri (day-care bus stop); Margaret (Velvet Room); Fox (shrine) | Sayoko (hospital job route) | Chie at Shopping District at night is a separate hangout. |
| June 2 | Sun club; Margaret; Fox | Sayoko; Nanako (home); Shu (tutor job route) | Fridge interaction. |
| June 3 | Margaret; Fox | Sayoko; Dojima (home) | Quest 20 unlocks after Quest 18; feeding the Samegawa Flood Plain cat and reporting to Avid Reader can award The Punk's Way, subject to the weather/source caveat. |
| June 4 | Margaret; Fox | None listed; evening restricted by story | Final day to rescue Kanji; Midnight Channel. |
| June 5 | Yosuke (Junes); Chie (Shopping District South); Margaret; Fox; Hisano (riverbank; Devil Rank 4 prerequisite) | Nanako (home) | Chie and Yukiko at Shopping District at night are separate hangouts. |
| June 6 | Day occupied by story event | Dojima (home) | Daisuke (Soccer Club) and Kou (Basketball Club) are Strength-route optional evening-hangout alternatives; Kou has a rank gate. |
| June 7 | Sun club; Margaret; Fox | Nanako (home); Shu (tutor job route) | Yosuke and Ai (Moon) are separate optional evening-hangout candidates; only Ai appears in the Social Activities index. |
| June 8 | Daytime restricted by story | Dojima (home); Sayoko (hospital job route) | Naoki introduction and bike/quest events are separate story interactions. |
| June 9 | Yosuke (school 2F); Chie (school roof); Yukiko (school lobby); Kanji (Practice Building 1F); Strength club; Sun club; Ai (school lobby); Naoki (school lobby); Margaret; Fox | Dojima (home); Sayoko; Shu | Bike access, Okina City unlock and job-linked prerequisites are separate conditions. |
| June 10 | Adachi (Junes / Shopping District South; rank-dependent) | Nanako (home); Shu | Yosuke, Yukiko and the Sun club routes (Ayane/Music or Yumi/Drama) are separate optional evening-hangout candidates; Yosuke/Yukiko follow-ups require the previous hangout. |
| June 11 | Yosuke (school 2F); Chie (school roof); Kanji (Practice Building 1F); Strength club; Eri (bus stop); Margaret; Fox | Dojima (home) | Yukiko's phone invitation for June 12 is a separate trigger; Zoel lists the call June 11 while the Golden calendar marks Phone 1 on June 12. |
| June 12 | Yosuke (Junes); Yukiko (if June 11 call accepted); Kanji (Shopping District North); Hisano (riverbank); Margaret; Fox | Dojima (home) | Yukiko and Chie optional evening hangouts are separate from the conditional phone-invitation outing and Potato Salad cooking; Chie's per-link entry is absent from the Social Activities index. |
| June 13 | Yosuke (school 2F); Chie (school roof); Yukiko (school lobby); Sun club; Naoki (school lobby); Eri (bus stop); Margaret; Fox | None listed | Kanji and the Daisuke/Kou Strength-route alternatives are per-link optional evening-hangout candidates; the Social Activities index has no June 13 entry. |
| June 14 | Sun club; Margaret; Fox | None listed; night restricted | Quest 32 and Nanako story event. |
| June 15 | Margaret; Fox | Nanako (home); Sayoko (hospital job route) | Chie's optional evening hangout is a separate follow-up requiring the previous hangout. Operation Babe Hunt 2.0 is a separate Okina City event. |
| June 16 | None listed; daytime occupied by fixed event | Dojima (home); Sayoko; Shu | Kanji's per-link optional evening hangout is a follow-up requiring the previous hangout; the Social Activities index has no June 16 entry. |
| June 17 | None listed; school campout occupies the day | None listed; school campout occupies the night | Outdoor school event; “Eat it” requires Courage Rank 4 / Daring for Chie/Yukiko points; later “Don't do this” requires Expression Rank 3 / Persuasive. Zoel's PS4-listed/Vita-body guide uses “Let's eat” for the first choice. |
| June 18 | None listed; school campout continues | None listed; evening restricted | Campout/bikini event. |
| June 19 | Yosuke (Junes); Kanji (Shopping District North); Hisano (riverbank); Margaret; Fox | None listed; night restricted | Croco Fur / TV Shopping dates are separate shop-stock categories. |
| June 20 | Yosuke (school 2F); Chie (school roof); Yukiko (school lobby); Strength club; Sun club; Naoki (school lobby); Eri (bus stop); Margaret; Fox | Dojima (home) | Kanji's per-link optional evening hangout is separate from the regular meeting list. Classroom answer and fridge leftovers are separate interactions. |
| June 21 | Sun club; Margaret; Fox | None listed; home-only Midnight Channel evening | Leftovers interaction is tied to the fixed evening sequence. |
| June 22 | None listed; story event | None listed; story event | Rise story event and Midnight Channel. |
| June 23 | None listed; story event | None listed; story event | Rise story event and Midnight Channel. |
| June 24 | None listed; story event | None listed; story event | Sun-route optional evening hangout (Ayane/Music or Yumi/Drama) is listed in the per-link index only. Star link unlock and Rise-dungeon information sequence remain separate. |
| June 25 | Margaret; Fox | Nanako (home) | Rise dungeon becomes accessible if prerequisites are met. |
| June 26 | Yosuke (Junes); Kanji (Shopping District North); Hisano (riverbank); Margaret; Fox | Nanako (home) | Chie, Yukiko and Naoki are per-link optional evening-hangout candidates; the Social Activities index has no June 26 entry. |
| June 27 | Yosuke (school 2F); Chie (school roof); Yukiko (school lobby); Sun club; Naoki (school lobby); Eri (bus stop); Margaret; Fox | Dojima (home) | Kanji and Daisuke/Kou Strength-route optional hangouts are per-link candidates; the Strength follow-up has route/rank/dungeon conditions. Classroom answer and fridge interaction are separate. |
| June 28 | Chie (school roof); Yukiko (school lobby); Strength club; Sun club; Naoki (school lobby); Margaret; Fox | Nanako (home); Shu (tutor job route) | Yosuke and Ai (Moon) are per-link optional evening-hangout candidates; Ai's entry has a rank gate. Bookstore restock is a separate category. |
| June 29 | Yukiko (school lobby); Kanji (Practice Building); Strength club; Ai (school lobby); Naoki (school lobby); Margaret; Fox | Dojima (home); Sayoko (hospital job route) | Two distinct Chie per-link optional evening-hangout entries are listed: the follow-up sequence and a separate Chariot-table entry. Hamburger cooking is a separate event. |
| June 30 | Yosuke (school 2F); Chie (school roof); Yukiko (school lobby); Kanji (Practice Building); Strength club; Sun club; Ai (school lobby); Naoki (school lobby); Margaret; Fox | Dojima (home); Sayoko (hospital job route); Shu (tutor job route) | Kanji's per-link optional evening hangout is separate from regular evening meeting candidates. Classroom answer and Quest 33 are separate. |

### Reconciliation rules and immediate findings

- Keep the Zoel list above independent from the Neoseeker day/night lists. Do not union the two sources into one supposedly complete roster, and do not interpret a candidate missing from one guide as a verified absence.
- Keep Zoel's separate night-hangout notes out of the Social Link night list. Examples include Chie on June 1; Chie/Yukiko on June 5; Sports Club on June 6; Yosuke on June 7; Yosuke/Yukiko/Sun club on June 10; and Kanji/Sports Club on June 13.
- Zoel's own June 1–30 list confirms several source differences already visible in the Neoseeker-derived datebook. Examples include June 1 Strength/Eri/Margaret/Fox vs Neoseeker's Yukiko/Ai/Strength/Marie; June 5 Hisano and the daytime roster vs Neoseeker's larger set; June 6 Dojima night; June 8 Dojima/Sayoko night; June 10 Adachi daytime; June 11 Yukiko phone trigger; and the campout / story-occupied slots June 17–24.
- Some Zoel dates include candidates that are unlocked only by story progress or a job: Kanji from June 9, Naoki after the June 8 introduction and repeated conversations (Understanding Rank 3 to start the link), Sayoko after Hospital Janitor shifts, Shu through Tutor, Eri through Daycare Assistant, and Hisano after Devil Rank 4. These remain prerequisites, not guaranteed availability. Zoel lists Eri on June 1 and June 9, although the independently indexed Daycare Assistant shift timetable is Monday/Friday/Saturday; retain those as a source/schedule discrepancy rather than treating either date as a confirmed Eri work shift.
- Zoel records June 11 as the Yukiko phone-call trigger and June 12 as the conditional outing. The Golden calendar matrix marks Phone 1 on June 12. Preserve this timing conflict; do not shift or collapse the trigger and outing.
- This comparison is a source-reconciliation checkpoint only. It does not complete the remaining June categories, prove every route-specific appearance, or constitute direct North American Switch observation. The existing June datebook remains Neoseeker-derived for its primary day/night list until a deliberate UI/data change adds a separate alternate-source presentation.



## May 28–29 Strength phone call, Witch Detective outing and Golden Calendar special invite (2026-11-30)

These are separate datebook records. Do not collapse the phone call, the accepted day-off activity, the Golden Calendar's Phone1 marker, or its Kanji-rescue special invite into one generic "Strength event."

### May 28 — phone invitation and its trigger conditions

- **Phone invitation:** Zoel's GameFAQs Vita walkthrough describes a conditional/random call from Daisuke inviting the player to spend May 29 with the Strength club. The call is the trigger; it is not the May 29 activity.
- **Route-specific call evidence:** GameFAQs Vita/XBSX walkthrough material describes a call from Strength as Daisuke or Kou depending on the joined club. It says the Basketball/Kou call does not occur at Strength Rank 4 or higher; the Soccer/Daisuke route has no corresponding Rank 4 gate, but neither route calls if the link is maxed.
- **Conflict:** Zoel's Vita guide says Daisuke's call does not occur above Strength Rank 4. Preserve this against the Vita/XBSX route-specific account rather than selecting one rule.
- **Dungeon prerequisite:** The GameFAQs Vita/XBSX Books guide says the Steamy Bathhouse must be cleared before the May 29 outing. Keep this as an outing prerequisite, not a phone-call time or a Kanji-rescue condition.

### May 29 — accepted day-off activity and missable book

- If the May 28 Strength call was received and accepted, the May 29 Strength-club outing can occur. The guides vary in whether they label the invitation by Kou, Daisuke or the Strength club; the player's joined club determines the route.
- The Witch Detective book is the missable reward. The Golden Calendar points table gives the response sequence "Sure" then "Thanks" for the book. Follow the actual in-game prompt if a guide's wording differs.
- Do not leave the Witch Detective book's acquisition condition as simply "rescue Kanji first." hXcHector's Books guide says Kanji must be rescued before May 29; the GameFAQs Vita/XBSX book guides instead list the accepted Strength call, Steamy Bathhouse clear and route-specific rank gates without stating Kanji rescue as a book prerequisite. The Golden Calendar explicitly attaches Kanji rescue to its separate Chariot/Strength special invite. Preserve this as an unresolved book-gate conflict rather than treating the special-invite condition as proof of the book condition.

### May 29 — separate Golden Calendar source markers

- **Strength Phone1 date conflict:** The Golden Calendar legend defines Phone1 as a call from that Social Link, and its availability matrix marks Strength Phone1 on May 29. Zoel's Vita guide places Daisuke's call on May 28 evening. The sources do not establish whether this is the same trigger recorded on different dates or a separate route event. Preserve it as a source/date conflict, not as a second confirmed call; do not invent a target date.
- **Special Chariot / Strength invite:** The Golden Calendar separately lists a special invite awarding +10 points each to Chariot and Strength, only if Kanji has been rescued. Keep this as its own conditional outing/event record, separate from the May 28 phone trigger and the Witch Detective day-off activity. The consulted sources do not establish whether it occupies the same time slot as the Strength-club outing; do not double-count it as a second guaranteed appointment or merge its Kanji gate into the book event.
- The Neoseeker May walkthrough's indexed daily action list says the player spends time with Kou on May 29 and receives Witch Detective, while its daily candidate list does not show the same event as a regular Social Link candidate. This is another reason to keep the accepted day-off event separate from ordinary daytime availability.

### Source limitations

- [Zoel — GameFAQs Vita walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387): Daisuke phone call and rank-gate description; supplementary Vita evidence, not direct Switch observation.
- [RagingTasmanian — GameFAQs guide (page listed under Switch; guide text identifies itself as VITA)](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652): route-specific Kou/Daisuke call and May 29 sequence.
- [TenSquare3 — GameFAQs XBSX Books guide](https://gamefaqs.gamespot.com/xbox-series-x/371758-persona-4-golden/faqs/81937): Witch Detective date, Steamy Bathhouse prerequisite and club-route call restrictions; XBSX guide, not direct Switch evidence.
- [Megami Tensei Wiki — Golden Calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden): May 29 Strength Phone1 marker; separate Kanji-rescue Chariot/Strength Special Invite; "Sure" / "Thanks" Witch Detective reward. This calendar is Japanese guidebook-derived and warns that its date and availability matrix may differ.
- [hXcHector — Persona 4 Golden Books guide](https://www.hxchector.com/persona-4-golden-walkthrough/books/): says Witch Detective requires Kanji rescued before May 29. This conflicts with the GameFAQs Vita/XBSX book guides, which identify the accepted Strength call, Steamy Bathhouse clear and route-specific call gates without stating Kanji rescue as a book requirement.
- [Neoseeker — May walkthrough](https://www.neoseeker.com/p4golden/May): indexed daily action excerpt reports the May 29 Kou outing/book; direct monthly page retrieval returned 403.
- [GameFAQs forum discussion — May 29 Ichijo's Invite](https://gamefaqs.gamespot.com/boards/641695-persona-4-golden/70697033): supplementary player discussion corroborating the May 29 invite and book response; not authoritative schedule evidence.

The app now stores the May 28 phone call and its trigger conditions on May 28, the accepted Strength outing and missable book on May 29, the Golden Calendar Phone1 marker separately, and the Kanji-rescue Chariot/Strength special invite in optional outings. The relationship between the Golden Calendar's May 29 Strength Phone1 marker and Zoel's May 28 call remains explicitly unresolved; it is not treated as a second confirmed call. The Witch Detective Kanji-rescue requirement also remains conflicted between hXcHector and the GameFAQs Vita/XBSX book guides.

### Platform-label correction — RagingTasmanian GameFAQs guide

The GameFAQs page is filed under the Nintendo Switch platform, but the embedded guide itself is headed **“Guide and Walkthrough (VITA)”** and its version history describes the author's Vita playthrough. Treat it as Vita evidence, not direct Switch evidence. The XBSX books guide is also a separate platform. No direct North American Switch verification is claimed for the May 28–29 invitation details.


## May 23–31 optional outings and missables audit (2026-11-30)

This pass covers only **Other optional outings** and **Missable reminders** in the 507-row matrix. It does not complete the remaining May categories or any of June.

### Other optional outings

- The Golden Calendar's May date-by-date schedule marks the separate Chariot/Strength Special Social Link Invite on May 29 only. SAMURAI's May daily walkthrough, Neoseeker's indexed May date entries and Zoel's chronological Vita walkthrough show no additional non-Social-Link optional outing on May 23–28 or May 30–31. Those eight dates are now source-scoped `verified_no_entry` for **Other optional outings**.
- This category deliberately excludes ordinary evening hangouts and special day-off invitations; those have their own rows. In particular, Zoel's May 28 phone call is a trigger, not an outing.
- May 29 remains a **source conflict**: the Golden Calendar's special Chariot/Strength invite is conditional on Kanji being rescued, but the sources do not establish whether it overlaps the accepted Strength-club outing and Witch Detective reward in the same time slot. Keep all three records distinct and do not double-count two guaranteed appointments.

### Missable reminders

- May 23 is not a missable-book deadline. Quest 18 becomes available from May 23 onward; The Gentle Way is the reward for completing it, and the consulted quest guides state no May 23 expiry. The fridge Ham is not edible in the GameFAQs Activities table.
- May 24's conditional Sweet & Sour Pork lunch, May 25's Ai day-off invitation, May 26's classroom answer, May 28's phone trigger, and May 31's Yakiniku Bento remain in their own categories. They are not duplicated as separate permanent missable rewards.
- May 29's Witch Detective book remains the May missable. The accepted May 28 Strength call and clearing Steamy Bathhouse are prerequisites in the consulted GameFAQs guides. The Golden Calendar gives the choices “Sure” then “Thanks”; SAMURAI's walkthrough uses different first-choice wording, so follow the actual in-game prompt. Basketball/Kou rank wording conflicts: Steam says Kou does not call at Rank 4 or higher, while PlayStationTrophies says above Rank 4; both say the Daisuke/Soccer route has no corresponding gate. hXcHector additionally says Kanji must be rescued for the book, while the consulted GameFAQs Vita/XBSX book guides do not state Kanji rescue as a book prerequisite. The Golden Calendar attaches its Kanji-rescue condition to the separate Chariot/Strength special invite. Preserve the conflict.
- May 30 now carries a visible time-limited fridge reminder for expired milk. GameFAQs Activities (Vita) lists it on May 30, edible for Courage with time passing; the Megami Tensei Wiki (Fandom) Refrigerator page lists May 30–June 1. Keep the availability window disputed. It is a temporary fridge opportunity, not the Witch Detective book missable.
- The May missables audit is now source-scoped: May 23–28 and May 31 are `verified_no_entry`; May 29 remains `save_dependent`; May 30 is `source_conflict` because of the fridge-item date window.

### Source/platform limits

- [Megami Tensei Wiki — Golden Calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden): Japanese guidebook-derived calendar; its own page warns that dates and availability may differ.
- [SAMURAI GAMERS — May walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-may-walkthrough/): date-by-date May schedule, including May 29 holiday event and May 23 Quest 18.
- [Neoseeker — May walkthrough](https://www.neoseeker.com/p4golden/May): indexed daily excerpts; direct monthly page retrieval may return 403.
- [Zoel — GameFAQs chronological walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387): Vita daybook and May 28 phone-call chronology; supplementary only.
- [GameFAQs — Activities guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities): explicitly identifies itself as a Vita guide; lists the May 23 ham as inedible and expired milk on May 30 as edible, Courage-increasing and time-consuming.
- [RPG Site — Quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthrough-and-rewards): Quest 18 is available from May 23 onward and rewards The Gentle Way.
- [Steam Community — All Equipment + Books](https://steamcommunity.com/sharedfiles/filedetails/?id=2135350537): supplementary book list; says Witch Detective requires clearing Steamy Bathhouse and describes the Basketball/Kou Rank 4 gate.
- [PlayStationTrophies — Persona 4 Golden trophy guide](https://www.playstationtrophies.org/game/persona-4-golden-v0/guide/): indexed trophy-guide excerpt calls Witch Detective a May 29-only missable and phrases the Kou gate as above Rank 4; direct page retrieval may be blocked.
- [TenSquare3 — GameFAQs XBSX Books guide](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books): XBSX source; supplementary Witch Detective book and Strength-rank details.
- [hXcHector — Books guide](https://www.hxchector.com/persona-4-golden-walkthrough/books/): adds the disputed Kanji-rescue condition for Witch Detective.
- [Megami Tensei Wiki (Fandom) — Refrigerator](https://megamitensei.fandom.com/wiki/Refrigerator): lists the Golden expired-milk window as May 30–June 1, conflicting with the GameFAQs Activities date of May 30.

These are guide-based classifications and source conflicts, not direct North American Nintendo Switch observations.


## May 23–31 daily calendar completeness follow-up (2026-11-30)

This follow-up expands the May audit beyond bookstore acquisitions. It cross-checks classroom answers, boxed lunches, fusion forecasts, TV Shopping, evening hangouts, job shifts and source-specific daytime/nighttime candidate lists. Candidate lists are not guarantees of availability; the player’s Social Link rank, joined club, accepted job, stat requirements, current dungeon state and event choices can change the actual schedule.

### Primary date-by-date references

- [SAMURAI GAMERS — Persona 4 Golden May Walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-may-walkthrough/) (accessed 2026-11-30): May 23–31 daily events, May 24 Sweet & Sour Pork, May 24–28 fusion forecasts, May 26 classroom answer, May 29 holiday event and TV Shopping offers, May 31 Yakiniku Bento and Shiisaa forecast.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-11-30; Japanese guidebook-derived): daily weather/free-time/availability, May 29 special Chariot/Strength invite and Phone 1 marker, May 24/26/29/31 answer/cooking markers and fusion forecasts. The page explicitly warns that guidebook dates and availability can differ and may depend on jobs and dungeon completion. Treat as a cross-check, not a definitive Switch observation.
- [Megami Tensei Wiki — Tanaka’s Amazing Commodities](https://www.megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities) (accessed 2026-11-30): Golden-specific May 29 offers: Adios Shoes ×1 + Slimming Food ×2 (¥5,980), or Medical Kit ×1 + Medicine ×4 (¥2,980). Only one set can be purchased.
- [TenSquare3 — Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) (XBSX guide, accessed 2026-11-30): Chie May 25, Yukiko May 29 and Ai May 31 evening hangouts; May 28 Hierophant Rank 3, May 30 Magician Rank 3 and May 31 Priestess Rank 4 schedule milestones. This is an XBSX guide, not direct North American Switch testing.
- [Neoseeker — Persona 4 Golden May walkthrough](https://www.neoseeker.com/p4golden/May) (accessed 2026-11-30; indexed excerpts because direct page retrieval returns 403): alternate daytime/nighttime candidate lists for May 23–31, routine May 30 Knowledge gain, and job/availability notes. Preserve these as guide-specific candidates when they differ from the other datebook; do not merge rank-dependent day/night slots into guaranteed simultaneous availability.
- [Megami Tensei Wiki — Part-Time Jobs](https://megatenwiki.com/wiki/Part-Time_Jobs), [RPG Site — Part-Time Jobs](https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards), and [Quest Compendium — Part-Time Jobs](https://questcompendium.com/guides/persona-4-golden/part-time-jobs/) (accessed 2026-11-30): job opening dates, work schedules, stat gates and job-linked Social Links. Day Care Assistant runs Monday/Friday/Saturday afternoons when the weather is not rainy; May 23, 27, 28 and 30 have weather-eligible afternoons (May 28 clears after a rainy morning). Pub Dishwasher is a potential nightly shift from May 25 in Golden-specific sources; Hospital Janitor runs Wednesday–Friday nights; Tutor runs Tuesday/Thursday/Saturday nights. Quest Compendium's current page now lists Pub Dishwasher as well as the other job-linked activities, but does not specify a stat requirement. Dishwasher stat gates and pay differ by source; retain the conflict and check the in-game job board.
- [GameFAQs — Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) and [GameFAQs — Boxed Lunches](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/boxed-lunches) (XBSX guide, accessed 2026-11-30): optional hangout and lunch references; platform caveat applies.

### May answer and forecast classifications

- May 24 Sweet & Sour Pork: potato starch; conditional on Kanji having been rescued and the cooking event being available.
- May 26 classroom answer: “Attendance logs”; Expression and Yosuke relationship boost.
- May 31 Yakiniku Bento: use soy sauce; conditional on Kanji having been rescued and the cooking event being available.
- May 24 Andras fusion: SAMURAI GAMERS says a Wind skill; the Golden Calendar specifies Resist Wind. Preserve the effect wording conflict.
- May 25 Aeon fusion: Agilao.
- May 28 King Frost fusion: Growth 1.
- May 31 Shiisaa fusion: stat increases and bonus EXP.
- May 23, 26, 27, 29 and 30 have no separate fusion forecast in the two reviewed Golden-specific forecast indexes. May 23, 25, 27–30 have no selectable classroom/cooking answer in the reviewed daily references; May 30 still has a routine Knowledge increase, which is not an answer choice.

### Calendar candidate and timing cautions

- Neoseeker’s date-specific candidate lists are retained as alternate source evidence for May 23–31. Notable omissions from the prior visible datebook included Chie and Sayoko at night on May 25; Adachi by day on May 27; Ayane/Yumi, Yukiko and Yosuke at night on May 27; Marie and Kou/Daisuke by day on May 28; Marie by day and Yukiko/Chie at night on May 29; Adachi by day and Adachi/Kou-Daisuke at night on May 30; and Ai/Yosuke at night on May 31. These are candidates from a walkthrough, not guaranteed appearances.
- TenSquare3 separately lists Chie’s May 25 evening hangout, Yukiko’s May 29 evening hangout and Ai’s May 31 evening hangout. Keep these separate from ordinary daytime Social Link availability and from other guide-specific night candidate lists.
- Adachi’s daytime/nighttime slot is rank-dependent. Do not present both Neoseeker candidate slots as guaranteed simultaneously.
- The May 28–31 datebook now calls out potential night-job shifts only as conditional: job acceptance, stat gate, weekday schedule, permission to leave home and actual work are separate states. No job acceptance or completed shift is inferred.
- Social Link rank milestones are calendar candidates, not promises: Hierophant Rank 3 (May 28), Magician Rank 3 (May 30) and Priestess Rank 4 (May 31) depend on the player’s existing progress and matching Arcana.

All additions remain research references, not direct in-game confirmation on the North American Nintendo Switch release. Preserve the seven-day future-detail boundary and do not ask the player to inspect inaccessible future dates.


### May 23–31 optional evening hangouts and dated shop-stock audit (2026-11-30)

- [GameFAQs — Social Links: Optional Events: Base Values and Responses](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) (TenSquare3, XBSX guide, updated 2025-12-18): the per-Social-Link tables list additional May evening-hangout candidates beyond the shorter Social Activities index. Relevant dates include Yosuke (May 24, 27, 31), Ai/Moon (May 24 and 31), Yukiko (May 27, 29), Chie (May 29), Strength route variants (May 23 and 30), and the Sun club routes (May 27). Several entries include follow-up events requiring a previous hangout; Yumi's May 27 event has a route/rank condition; Kou's Strength event has a rank condition while Daisuke's entry does not state the same gate. These are optional events, not the regular daytime/nighttime Social Link candidate list.
- [GameFAQs — Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) (TenSquare3, XBSX guide): separately lists Daisuke (May 23), Chie (May 25), Ayane (May 27), Yukiko (May 29) and Ai (May 31). Its shorter list does not include every candidate in the per-link Optional Events index. Preserve the differing candidate coverage as source conflicts rather than silently treating either list as exhaustive. For club-linked entries, only the character matching the player's joined club applies.
- [Megami Tensei Wiki — Golden Calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (Japanese guidebook-derived; source page explicitly warns of date discrepancies): the legend says party members and school friends with evening availability can be found in the Shopping District. Use this only for general location context; its availability matrix is not itself proof of a named optional evening-hangout event or direct North American Switch behavior. Do not invent a sub-area.
- May 23, 24, 25, 27, 29, 30 and 31 now retain the optional evening-hangout candidates found across the two XBSX indexes. May 26 and May 28 have no separate optional evening-hangout entry in either reviewed index; this is a source-scoped absence only. Keep all named optional hangouts separate from regular Social Link availability, Neoseeker's nighttime candidates, phone triggers, day-off invitations and job shifts.
- [SAMURAI GAMERS — May Walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-may-walkthrough/) and [Megami Tensei Wiki — Golden Calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) list no new dated shop restock on May 23–31. The Golden calendar separately dates the prior Shiroku Store restock to May 18 and the Yomenaido restock to May 20. May 23–28 have no Tanaka TV Shopping offer.
- [Megami Tensei Wiki — Tanaka's Amazing Commodities](https://megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities) lists the Persona 4 Golden May 29 offers: Adios Shoes ×1 + Slimming Food ×2 (¥5,980), or Medical Kit ×1 + Medicine ×4 (¥2,980). Only one set can be ordered. SAMURAI GAMERS independently lists the same offers. The Tanaka page states that in Golden the program airs Sunday through Tuesday, so the May 29 offer window remains available on May 30 and May 31 if no order has already been placed. These are conditional continuation days for the same offer, not new daily stock updates or repeat orders. The May 23–28 no-entry classifications apply only to dated stock changes/TV Shopping; they do not mean ordinary shops are closed or that no purchases are possible.

The optional-event and calendar sources are not direct North American Nintendo Switch observations. Preserve the XBSX/Japanese-guidebook caveats, route variants, rank/follow-up conditions and source-list disagreements. Never convert these guide candidates into guaranteed availability or player progress.


## July 2011 books and shop-stock audit — 2026-12-01

The existing July datebook already contains the three July book dates. This batch classifies all 31 July rows for **Books** and **Shop stock / TV Shopping** without restarting the existing study, hangout, invitation, classroom or fusion research.

### Books — all 31 dates classified

- **July 3 — Guide to Pests (conditional):** Quest 34: Acquire Hard Boots becomes available from July 3 after Quest 20 is cleared. The reward requires trading five Thick Hides for Hard Boots with the Avid Reader. The book can be claimed later if Quest 34 remains incomplete; the date is the unlock/availability date, not an expiry.
- **July 15 — bookstore stock (source-cross-checked):** Yomenaido adds *Man of History* (¥1,200; Courage) and *Home Gardening* (¥3,600; crops mature one day sooner).
- **July 17 — Poly-land (conditional and missable):** the book is tied to the Strength invitation triggered by entering the bedroom on July 15 and accepting the July 17 group-study invitation. The allergy-response wording differs: TenSquare3 Books uses “You're allergic to math”; Neoseeker/SAMURAI and the daily walkthrough use “I'm allergic to math”. The July 15 Strength rank thresholds also differ by club route/source; use the invitation-trigger audit and do not present one universal gate.
- **July 2 selected-route purchase:** LUDO records buying *Short on Cash* and *Expert Fishing* on July 2. The closed June audit and book acquisition index date these books to June 28 stock. Treat July 2 as that route’s purchase date, not a new July stock addition; do not infer that the player bought or read either book.
- The other 28 dates are verified_no_entry for **new date-specific book stock or book-unlock events** according to the complete 32-book acquisition indexes and July walkthrough references. This is category-scoped only: it does not mean no other activity occurs, and the Guide to Pests reward remains claimable after July 3 if Quest 34 is still open.
- July 4 in the XBSX daily walkthrough is a route-specific Guide to Pests completion date, not a separate July 4 unlock. Neoseeker, the book indexes and quest references date availability from July 3.

### Shop stock and TV Shopping — all 31 dates classified

- **July 3:** Armada Bustier ×1 + Giant Candy ×2 (¥20,800), or Peach Seed ×30 + Soul Drop ×10 (¥2,980).
- **July 11:** Blessed Hands ×1 + Giant Candy ×2 (¥39,800), or Growth 2 ×1 + Hell Magatama ×2 (¥24,800). The Golden Tanaka reference notes that TV cannot be used on Sunday July 10, so July 11 is the first accessible date; the same offer's remaining accessible continuation is July 12.
- **July 17:** Purple Suit ×1 + Giant Candy ×2 (¥20,800), or Diamond Shield ×2 + Heavy Soup ×6 (¥8,800). July 18's XBSX daily-walkthrough entry is the same offer's continuation within the three-day window, not a second bundle.
- **July 24:** Kitchen Knife ×1 + Giant Candy ×2 (¥11,800), or Second Maid ×24 + Dr Salt NEO ×24 (¥7,800).
- **July 31:** Maneki Neko ×1 + Giant Candy ×2 (¥7,980), or Smart Bomb ×2 + Super Sonic ×2 (¥6,980). The three-day window continues through August 2, outside this audit month.
- Tanaka's program is available for three days, normally Sunday through Tuesday. **Only one of the two sets can be ordered per offer**; Monday/Tuesday entries are continuations of the same offer, not new bundles or repeat orders. July 19 and July 26 are story-restricted evenings, so scheduled Tuesday continuation does not guarantee the TV can be accessed.
- Other dated stock/access notes: Daidara Metalworks is listed as open late on July 1 (access-hours note, not a stock change); vending machines are refilled July 4, July 12 and July 24; the Housewife's seed rotation adds Eggplant Seedling on July 24 (¥3,000; one harvest; nine days to mature).
- **Coverage state:** six dates are source_cross_checked (July 3, 11, 15, 17, 24 and 31); seven are conditional_entry continuation dates (July 4, 5, 12, 18, 19, 25 and 26); the remaining 18 are indexed_unverified. The latter are not marked verified no-entry because the consulted daily sources do not exhaustively itemize every shop's stock.

### Sources and platform limitations

- [GameFAQs — TenSquare3 Books guide (XBSX)](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books): all 32 book acquisitions, July 3 / 15 / 17 dates, Quest 34 prerequisite and Poly-land invitation/response/rank claims.
- [GameFAQs — TenSquare3 Tanaka's Amazing Commodities (XBSX)](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities): July 3, 11, 17, 24 and 31 bundles, prices, one-of-two choice and three-day Sunday–Tuesday program rule.
- [GameFAQs — TenSquare3 July walkthrough (XBSX)](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/july): daily stock notes, vending-machine refills, July 24 Eggplant Seedling and the July 18 continuation listing.
- [Megami Tensei Wiki — Tanaka's Amazing Commodities](https://megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities): supplementary Golden schedule and access notes.
- [Neoseeker — July walkthrough](https://www.neoseeker.com/p4golden/July) and [SAMURAI GAMERS — July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/): daily event and book cross-checks; Neoseeker monthly pages are used from indexed excerpts where direct retrieval is blocked.
- [Twinfinite — How to Get All Books](https://twinfinite.net/guides/persona-4-golden-how-to-get-all-books/): independent 32-book list and July availability dates.
- [RPG Site — Quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthrough-and-rewards), [hXcHector — Books guide](https://www.hxchector.com/persona-4-golden-walkthrough/books/) and [PlayStationTrophies — Persona 4 Golden trophy guide (PS4)](https://www.playstationtrophies.org/game/persona-4-golden-v0/guide/): supplementary Quest 34 and missable-book cross-checks.
- [Ludo.guide — July walkthrough](https://origin.ludo.guide/guide/persona-4-golden/story-progression-walkthrough/july): community-verified July event and bookstore cross-check.
- TenSquare3 explicitly labels its guides XBSX; PlayStationTrophies is PS4; Ludo/Neoseeker/SAMURAI/Twinfinite are general Golden references. None is a direct North American Nintendo Switch observation. Keep these limitations visible; broad port parity is not date-specific Switch verification.



### July 2011 part-time job shifts — 31-date audit

The July job-shift category now contains potential candidates for all 31 dates. The datebook's weekday, afternoon/evening availability, weather and story-slot restrictions are applied; a listed job is not treated as a completed shift. The [Quest Compendium job guide](https://questcompendium.com/guides/persona-4-golden/part-time-jobs/), [RPG Site job guide](https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards), [hXcHector job guide](https://www.hxchector.com/persona-4-golden-walkthrough/part-time-jobs/), [Megami Tensei Wiki job table](https://megatenwiki.com/wiki/Part-Time_Jobs), and [Final Weapon job guide](https://finalweapon.net/2023/01/20/persona-4-golden-p4g-part-time-jobs-guide/) provide job requirements and weekday schedules. Neoseeker's July walkthrough is used for date-specific story/time restrictions, not as the authority for job rules.

- **At-home work:** Envelope Constructor is a daily paid activity with no stat gate; Translator is daily and raises Expression (Knowledge Rank 2 is stated by the stronger-ranked sources, while some guides only say Knowledge); Origami Crane Folder is daily volunteer work with no salary and requires Diligence Rank 2. At-home work remains possible during a Home-only slot, but not when both day and night are story-blocked.
- **Daycare Assistant:** Monday, Friday and Saturday afternoons in good weather; rainy afternoons block the shift. Sources differ on whether an Understanding requirement is needed to apply, and do not consistently give a rank. Eri's Temperance Social Link starts on the second accepted-job shift. The job-board availability date (April 23 in job guides) is distinct from the May 2 Social Link start date in some guides.
- **Pub Dishwasher:** Any night from May 25 in Persona 4 Golden. This remains the source conflict affecting all 31 July job rows: Megami Tensei Wiki lists Understanding Rank 2; hXcHector says Understanding without a rank; an indexed Neoseeker excerpt says Reliable / Rank 3; RPG Site, Quest Compendium and Final Weapon do not specify a stat gate. The Vita GameFAQs Activities guide says April 23 with no gate, but that is a platform/source discrepancy and not the Golden-specific May 25 date. Pay ranges also differ. Do not silently choose one gate or pay value.
- **Hospital Janitor:** Wednesday, Thursday and Friday nights from May 25; requires Diligence Rank 3 / Strong and raises Courage. Sayoko's Devil Social Link begins on the second shift. Some Social Link references restrict starting Sayoko's link on rainy days; that is not proof that the hospital job shift itself is unavailable in rain.
- **Tutor:** Tuesday, Thursday and Saturday nights from May 25; requires Understanding Rank 5 / Saintly and raises Expression and Knowledge. Neoseeker says the Tower Social Link starts after the first tutoring session. Rainy-night availability is disputed: RPG Site says not rainy days, while Megami Tensei Wiki's Golden table marks the eligible rainy-night slots available. Keep the weekday candidate but do not silently resolve the rain disagreement. See the [Neoseeker Shu guide](https://www.neoseeker.com/p4golden/Shu_-_Tower), [RPG Site Shu guide](https://www.rpgsite.net/feature/9836-persona-4-golden-shu-nakajima-tower-social-link-choices-unlock-guide) and [Megami Tensei Wiki Shu page](https://megatenwiki.com/wiki/Gameplay:Shu_Nakajima).
- **State separation:** job-board availability, applying, acceptance, meeting the stat gate, permission to leave home at night, working a shift, and Social Link activation are separate. No acceptance, shift completion, or Social Link rank is inferred or saved as player progress.

All 31 July job-shift rows are classified `conditional_entry`, because each is a potential schedule candidate whose weekday, weather, stat, accepted-job and story-slot conditions must be met. The Pub Dishwasher requirement/pay disagreement is retained as a localized source conflict inside that job’s detail; it does not turn all 31 dates or other jobs into conflicts. The data is general Persona 4 Golden research, not direct North American Switch observation.

## June–July playthrough readiness reconciliation — 2026-12-01

This research batch makes the existing daily planner more actionable without changing the save schema, localStorage, calendar category count or spoiler window.

### June date-specific walkthrough-reference audit

The previous 27 indexed/unverified and 3 source-conflict walkthrough-reference rows were initially being populated from the same shared monthly verification.sources registry on every date. Those rows did not, by themselves, prove that 30 independently cited daily references existed.

The audit now uses each date's availabilitySource, availabilityNotes, named dayLinks and nightLinks to identify the corresponding **June N daily section** of the Neoseeker walkthrough. It displays the actual daytime/nighttime candidate names and locations when present, and explicitly says when the guide lists no regular candidates for a slot. Empty candidate lists are not proof that nothing else can be done.

- **27 dates:** indexed/unverified date-specific sections. Neoseeker's June page is searchable/indexed, but direct page retrieval returned HTTP 403; the extracted candidate lists are not direct North American Switch observations.
- **June 11 and June 12:** source-conflict rows because the Yukiko phone-trigger date is disputed (Zoel places the call June 11; the Golden calendar marks Phone 1 on June 12). Keep the June 12 outing conditional on accepting the call.
- **June 27:** source-conflict row because the fusion forecast differs (Golden calendar: Jester; SAMURAI GAMERS: Hunger).
- The independently accessible GameFAQs TenSquare3 XBSX June walkthrough was checked as a route-level comparator. It supports selected practical entries including June 1 Yukiko/Chie locations, June 2 Ayane, June 3 Quest 20/Aiya, June 5 Quests 23–25 and the Inaba Trout purchase, June 6 Daisuke, June 7 Ai, June 11 bookstore stock and a conditional Daycare shift, June 12's accepted Yukiko outing, June 29's Saki Konishi brother interaction, and June 30's Daisuke/classroom answer. These are selected route actions, not an exhaustive NPC availability roster. Keep the 27 Neoseeker rows indexed/unverified and preserve the XBSX platform caveat.
- SAMURAI GAMERS' June walkthrough and the Japanese-guidebook-derived Golden calendar are used to cross-check fixed events, dates and schedule restrictions; they are not treated as proof that every Neoseeker meeting candidate is guaranteed.
- Named alternatives remain explicit: Kou/Basketball versus Daisuke/Soccer, and Ayane/Music versus Yumi/Drama. A daily candidate is not a guaranteed appearance or rank-up.
- **June 8 time-slot clarification:** the Golden calendar marks the afternoon free and the evening unavailable; Neoseeker lists no ordinary daytime Social Link meetings and says the night is taken by story events. The accessible Nintendo Switch walkthrough also places Yosuke's scooter-license discussion and the Dojima/Adachi scene on this date. The Daily Plan now distinguishes an available afternoon with no named daytime Social Link candidates from the story-occupied evening; it no longer says the whole day has no regular free time. This leaves room for the optional TV entry/Intolerant Officer and Quests 26/28. Sources: [Golden calendar, June 8 schedule](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden); [Neoseeker June walkthrough](https://www.neoseeker.com/p4golden/June) (indexed excerpts); [GameFAQs Switch June walkthrough](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652) (platform-matched route comparator).

Sources: [Neoseeker June walkthrough](https://www.neoseeker.com/p4golden/June) (indexed excerpts; direct retrieval blocked); [SAMURAI GAMERS June walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/); [Megami Tensei Wiki Golden calendar](https://megatenwiki.com/wiki/Calendar_(Persona_4_Golden)).

### July date-specific walkthrough-reference audit — 2026-12-02

All 31 July `walkthroughReferences` rows now identify the corresponding Neoseeker July daily section rather than relying on a shared monthly-source placeholder. Each date's audit detail includes the actual daytime and nighttime candidate names/locations from the existing July datebook arrays, the date-specific availability note, and an explicit reminder that an empty slot is not proof of universal absence.

- **July 1–16 (16 rows):** `source_cross_checked`. The Neoseeker July daily sections are independently cross-checked by LUDO.guide's July walkthrough, which explicitly covers July 1st through July 16th and provides daily daytime/nighttime candidate lists. The Golden calendar and SAMURAI GAMERS are retained as fixed-event/time-slot context, not as exhaustive candidate-list sources. SlashGear's Switch-port comparison is included only as broad platform-parity context; it does not independently confirm any July date-specific NPC candidate.
- **July 17–31 (15 rows):** `indexed_unverified`. Neoseeker's date-specific daily sections remain indexed, but the LUDO guide's July page ends at July 16. Do not extend the LUDO cross-check to the second half of the month or imply direct Switch confirmation.
- The Neoseeker July page was not directly retrievable in this audit; indexed daily sections remain usable as guide references, not direct in-game evidence. The candidate lists remain conditional on Social Link rank, club route, weather, job acceptance, dungeon and fixed-story restrictions.
- The separate July evening-hangout audit, phone invitations, day-off invitations, invitation triggers, optional outings, job shifts, books, shop stock and missable research retain their own classifications. A conflict in one category must not automatically turn the date's walkthrough-reference row into a source conflict.

Sources: [Neoseeker July walkthrough](https://www.neoseeker.com/p4golden/July) (indexed daily sections; direct retrieval unavailable in this audit); [LUDO.guide July walkthrough](https://www.ludo.guide/guide/persona-4-golden/story-progression-walkthrough/july) (community-verified daily guide, July 1–16); [Megami Tensei Wiki Golden calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden); [SAMURAI GAMERS July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/).

### June job-shift reconciliation

June's 30 job-shift rows should no longer all be marked source-conflict merely because Pub Dishwasher has a disputed gate. The overall category is now **conditional_entry**; the Pub Dishwasher disagreement stays localized inside that job's own description. This reconciliation supersedes the older 30-row source-conflict classification in the historical v0.8.6 June batch notes later in this file.

| Job | Schedule | Gate / condition |
| --- | --- | --- |
| Envelope Constructor | Daily, at home | Diligence; no stat gate listed |
| Translator | Daily, at home | Knowledge Rank 2 in stronger-ranked sources; some sources omit the rank |
| Origami Crane Folder | Daily, at home | Diligence Rank 2; raises Understanding; unpaid |
| Daycare Assistant | Monday/Friday/Saturday afternoons | Good weather; rain blocks the shift; Eri's Temperance link begins after the second shift |
| Hospital Janitor | Wednesday/Thursday/Friday nights | Diligence Rank 3 / Strong; Sayoko's Devil link begins after the second shift |
| Tutor | Tuesday/Thursday/Saturday nights | Understanding Rank 5 / Saintly; Shu's Tower link begins after the first tutoring session |
| Pub Dishwasher | Any night from May 25 in Golden | Stat gate disputed: Understanding Rank 2 (Megami Tensei Wiki), Understanding with no rank (hXcHector), Reliable / Rank 3 (Neoseeker indexed excerpt), or no stated gate (RPG Site, Quest Compendium, Final Weapon). Vita GameFAQs' April 23 entry is not the Golden-specific May 25 unlock date. |

June datebook candidate shifts:
- Daycare: June 11, 13, 20, 24 and 27.
- Hospital: June 1–3, 9–10, 15–16, 24 and 29–30.
- Tutor: June 7, 9, 11, 16, 28 and 30; June 2 and 25 remain rainy-night caveats.
- At-home jobs remain flexible where the story permits. Applying, accepting, meeting a stat gate, receiving permission to leave home, completing a shift and activating the linked Social Link are separate states.
- June 25: the baseline Golden calendar marks both afternoon and evening free, but completionist walkthrough routes commonly clear Marukyu Striptease on its June 25 opening day. If Rise is rescued that day, the follow-up story sequence occupies the evening; if the player defers the rescue, the ordinary evening may remain available. The Daily Plan therefore labels the evening **Conditional**, not universally Available or universally blocked. The Tutor shift remains only a candidate when the rescue is deferred, and its rainy-night availability disagreement still applies. Sources: [Megami Tensei Wiki Golden calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (baseline free-time matrix); [GameFAQs Switch June walkthrough](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/81937/june); [GameFAQs Vita max Social Link guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64630) (route recommendation to clear that day; platform caveat).

The localized job disagreement does not make the Daycare, Hospital Janitor or Tutor weekday schedules disputed. These remain schedule candidates, not accepted jobs or completed work.

### June date-specific corrections and preserved conflicts

- **June 1:** Yosuke's Junes Apron costume is obtained from the seedling seller. Dojima's optional Junes shopping/conversation depends on clearing the current dungeon.
- **June 3:** Quest 20, Please Feed the Cat, opens after Quest 18 and rewards The Punk's Way. The cat can be fed after the unlock date; June 11 is not the only completion opportunity. Sources: [Megami Tensei Wiki — Please Feed the Cat](https://megatenwiki.com/wiki/Please_Feed_the_Cat), [RPG Site quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards).
- **June 5:** Bug-net chain begins; Neoseeker, the Golden calendar, GameFAQs Activities (Vita), hXcHector and SAMURAI GAMERS list Quests 23–25 as available. RPG Site instead dates Quest 25 to June 7 and states that Gardening must have been started. The quest tracker uses June 5 as the current candidate because the larger reviewed source set supports it; retain June 7 as an alternative and check the Junes quest giver. Tanaka's Inaba Trout bundle is useful preparation for Quest 32. Sources: [Neoseeker June walkthrough](https://www.neoseeker.com/p4golden/June), [Megami Tensei Wiki Golden calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), [GameFAQs Activities (Vita)](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities), [hXcHector June walkthrough](https://www.hxchector.com/persona-4-golden-walkthrough/finding-rise/), [SAMURAI GAMERS June walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/), [RPG Site quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards).
- **June 7–8:** RPG Site lists Quest 25's alternative opening date as June 7; the tracker uses June 5 based on the larger reviewed source set. Naoki's Health Association introduction occurs June 7; the Hanged Man link still requires follow-up conversations and Understanding Rank 3. The Intolerant Officer spawns June 7 and can be fought after the next TV entry, with Iron Plate and Courage +1 as the listed reward. Quest 26's start date differs (GameFAQs PS4 quest list: June 7; Neoseeker June daily walkthrough: June 8). Do not collapse the spawn date, fight opportunity and quest date into one event. Sources: [Neoseeker June walkthrough](https://www.neoseeker.com/p4golden/June), [GameFAQs PS4 quest guide](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/68730), [Megami Tensei Wiki TV World](https://megatenwiki.com/wiki/TV_World).
- **June 8–9:** Scooter-license story precedes practical use. Three rides are needed; the third ride unlocks Okina City and Shichiri Beach without consuming a time slot. Kanji's Emperor link and bug catching become practical after their introduction steps. Quests 29 and 30 open June 9.
- **June 9 / Quest 30:** Please Find My Younger Twin opens and begins a branching quest chain. Complete it early; see the chain reconciliation below.
- **June 11:** Quest 19 and Quest 31 open; Golden bookstore additions are Forever Macho, 100 Ghost Stories and Catching Bugs. The Yukiko phone-trigger date remains disputed with June 12.
- **June 14:** Quest 32, Acquire Inaba Trout, opens at Daidara; the fish can be caught or bought from the June 5 Tanaka offer.
- **June 17–18:** Campout occupies normal free time. The June 17 Courage Rank 4 / Daring and Expression Rank 3 / Persuasive responses are separate choices; June 18 has a separate Chie-or-Yukiko relationship response.
- **June 13 classroom answer:** Anaerobics (choice 1) is supported by Neoseeker, RPG Site, Push Square, PC Gamer, Steam, GameFAQs and GameRiv. SAMURAI GAMERS' June page places the July 13 brain-freeze answer on June 13; its July guide and the other answer guides place Sphenopalatine ganglioneuralgia on July 13. Use Anaerobics on June 13. Sources: [Neoseeker June](https://www.neoseeker.com/p4golden/June), [RPG Site answers](https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions), [Push Square answers](https://www.pushsquare.com/guides/persona-4-golden-exam-answers-all-school-questions-answered), [PC Gamer answers](https://www.pcgamer.com/persona-4-golden-classroom-quiz-answers/), [GameFAQs Vita school answers](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/68731), [SAMURAI GAMERS June](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/).
- **June 28:** Bookstore additions are Short on Cash and Expert Fishing.
- **June 29:** Hamburger lunch's good preparation is “Cut a hole and look for juice.” Neoseeker's June 29 entry says Quest 32 is available, but Quest 32 is already listed from June 14 by RPG Site and other quest references; do not treat June 29 as a second unlock.
- **June 30:** Quest 33, Acquire a Silver Lump, opens after Quest 6 and rewards two Uplifting Radios. Quest 34, Acquire Hard Boots, is listed for July 3 by RPG Site and the Golden quest page, while the SAMURAI June walkthrough appears to place it in the June 30 entry. The tracker retains July 3, but the discrepancy remains documented. Sources: [RPG Site quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards), [Megami Tensei Wiki — Acquire Hard Boots](https://megatenwiki.com/wiki/Acquire_Hard_Boots), [SAMURAI GAMERS June](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/).

### Quest 30 twin-chain reconciliation

The chain is a **branching graph**, not a single linear sequence:

- Quest 30 — Please Find My Younger Twin (June 9) branches to:
  - Quest 35 — Carbon Copy (July 13) → Quest 36 — Carbon Copy Part 2 (August 22) → Quest 52 — A Twin's Independence (October date disputed).
  - Quest 43 — Experiments in Telepathy (September 5).
- Quest 53 — Experiments in Telepathy Part 2 (October 31) follows the Quest 43 and Quest 52 branches according to the Golden quest pages. RPG Site lists Quest 52 only as its prerequisite.

Disagreements retained:
- Quest 30, 35, 36 and 43: RPG Site lists completion before November 17; the Golden quest pages list availability through November 23.
- Quest 52: RPG Site lists October 9, Quest 28 as prerequisite and a November 17 cutoff; Zoel lists October 12; the Golden quest page lists October 13 and Carbon Copy Part 2 (Quest 36) as its previous quest.
- Quest 53: Golden quest page lists both Quest 43 and Quest 52 as previous quests and availability through November 23; RPG Site lists Quest 52 only and no separate November 17 cutoff.
- The tracker keeps Quest 52 as Quest 36-dependent and Quest 53 as Quest 52-dependent so it does not hide a potentially available request. For a completionist route, finish **both branches** and target November 16 for the whole chain. This is a conservative safety target, not a claim that every source agrees on the exact expiry.

Sources: [RPG Site quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards); [Quest 30](https://megatenwiki.com/wiki/Please_Find_My_Younger_Twin); [Quest 35](https://megatenwiki.com/wiki/Carbon_Copy); [Quest 36](https://megatenwiki.com/wiki/Carbon_Copy,_Part_2); [Quest 43](https://megatenwiki.com/wiki/Experiments_in_Telepathy); [Quest 52](https://megatenwiki.com/wiki/A_Twin%27s_Independence); [Quest 53](https://megatenwiki.com/wiki/Experiments_in_Telepathy_Part_2).

### July missable, preparation and conditional-time audit

The July missables field now separates actual missables from optional encounters and schedule restrictions:

- **July 9 — critical rescue deadline:** retain prominently.
- **July 12 — Momentary Child:** optional Marukyu Striptease boss; Bear Claw and Courage +1. This is an optional encounter, not a one-day missable.
- **July 12 — Quest 27:** Acquire a Charmed Veil opens after Quest 26; the reward is five Chest Keys.
- **July 15 — invitation trigger:** check the protagonist's bedroom and accept the conditional July 17 Strength invitation.
- **July 17 — Poly-land:** genuine conditional/missable book reward. Keep the “You're allergic to math” versus “I'm allergic to math” wording disagreement and route-specific Strength thresholds.
- **July 18 — exam preparation target:** reach Knowledge Rank 4 (Professor) by the end of the day to qualify for first place if the answers are correct. Exams run July 19–23; results are posted July 25.
- **July 25 — exam rewards:** first place is listed with ¥40,000 from Dojima, Paper Armband from Nanako, three Magic Mirrors from the history teacher and +3 relationship points for every Social Link. The Top 10 tier is disputed: RPG Site lists ¥20,000 and +2 points for every Social Link; Neoseeker lists ¥30,000 and three Magic Mirrors. Keep the source-specific claims separate and check the in-game result.
- July 19/23 exam restrictions and July 29–31 conditional dungeon-clear evenings are schedule/preparation notes, not missable rewards.

The eight previously audited optional July evening-hangout dates remain intact. July 29–31 retain conditional evening slots: the evening is unavailable if that is the dungeon-clear day, not automatically blocked on all three dates.

Sources: [Megami Tensei Wiki TV World / optional bosses](https://megatenwiki.com/wiki/TV_World); [GameFAQs PS4 quest guide](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/68730); [RPG Site exam answers](https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions); [Push Square exam answers](https://www.pushsquare.com/guides/persona-4-golden-exam-answers-all-school-questions-answered); [SAMURAI GAMERS July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/); [Neoseeker July walkthrough](https://www.neoseeker.com/p4golden/July).

**Platform/confidence note:** North American Nintendo Switch remains the target. Neoseeker, Vita GameFAQs and XBSX-labelled TenSquare3 material are supplementary Golden references, not direct Switch observations. Keep route/save-dependent conditions and unresolved source disagreements visible. No save schema, localStorage, or personal-progress state was changed.


## July 17–31 walkthrough-reference evidence cross-check — 2026-12-02

**Scope and decision:** reviewed the fifteen remaining July 17–31 date-specific Neoseeker walkthrough-reference rows against independently accessible date-by-date material from SAMURAI GAMERS, the GameFAQs TenSquare3 July guide (XBSX-labelled), the Steam Community achievement walkthrough (PC community guide), and the Japanese guidebook-derived Golden calendar. Neoseeker's July page remains indexed but direct retrieval was unavailable. This is a limited corroboration of specific dated events, not a reconstruction or independent confirmation of the full Neoseeker daytime/nighttime NPC candidate lists. Therefore **all fifteen walkthrough-reference rows remain indexed/unverified**; do not add LUDO coverage after July 16 or infer that candidate lists are exhaustive. No North American Switch observation is claimed.

| Date(s) | Independently corroborated date-specific material | Remaining boundary |
| --- | --- | --- |
| July 17 | SAMURAI GAMERS records Kou's invitation and the Poly-land book; the Steam walkthrough records the conditional group study and the “I'm allergic to math” reward; the Neoseeker indexed section reports the same event. The Golden calendar independently marks the special-invite day. | The accepted July 15 invitation remains the gate. This is a conditional day-off event, not a regular free-time candidate. Keep the existing conditional classification. |
| July 18 | The Golden calendar identifies Ocean Day and the fridge interaction; the Steam XBSX walkthrough independently lists the dated Hermit/Priestess activities and evening work-table option. SAMURAI GAMERS lists the Flauros forecast. | SAMURAI labels the date “Sa” although July 18, 2011 is Monday/Ocean Day in the calendar and other references. Do not copy that weekday label. SAMURAI calls the added skill “Charge”; other P4G references use “Power Charge”. Keep the terminology note and source/platform caveat. |
| July 19–22 | SAMURAI GAMERS and the Steam walkthrough independently list the exam sequence and answer material; the Golden calendar confirms exams occupy the ordinary free-time slots. | Preserve the Japanese kanji question's transcription limitation and the existing answer-source caveats. Exam answer corroboration does not validate the full NPC candidate list for these dates. |
| July 23 | SAMURAI GAMERS and the Steam walkthrough both record the final exam-day dialogue and automatic Lovers link introduction; the Golden calendar independently marks the final exam day and Lovers unlock. | Keep fixed story/dialogue content separate from optional activities. The evening remains home-only in the datebook. |
| July 24–25 | SAMURAI GAMERS independently lists Quest 38, the July 24 TV-shopping bundles and fusion forecast; the Golden calendar confirms Quest 38 and TV Shopping. The GameFAQs XBSX walkthrough independently documents the exam-result rewards and that Quest 38 can be completed later if the corn has not yet been harvested. | TV bundle continuation and actual TV access remain subject to the one-set purchase and story schedule. Keep top-rank reward details and Top 10 differences source-scoped. |
| July 26 | TenSquare3 XBSX Movies & Dolls lists the Jack Frost Doll through July 26, and its XBSX NG+ route calls July 26 the last day. A separate PC GameFAQs walkthrough says missing a doll is not an issue because later dolls remain locked until the previous doll is obtained. | Source conflict: the listed rotation window is supported, but whether it is a permanent deadline is not. Do not label the doll a confirmed permanent missable or claim Switch verification. |
| July 27–29 | The GameFAQs XBSX walkthrough supplies a dated Mitsuo-investigation clue sequence (Yosuke, Kanji and Dojima on July 27; Adachi and Souzai Daigaku on July 28; the South Shopping District student on July 29), plus route-specific scooter and job examples. The Golden calendar independently marks July 27 as the investigation information-gathering day and July 29 as the earliest Void Quest start. | These are route examples and fixed story anchors, not an exhaustive NPC roster or proof that every listed optional job/outing is available on every save. Preserve the existing July 29–31 clear-day-only evening restriction. |
| July 30–31 | The GameFAQs XBSX walkthrough records dated job/work-table/Death-link examples and the July 31 Tanaka bundles; SAMURAI GAMERS independently marks July 31 TV Shopping and its fusion forecast; the Golden calendar confirms TV Shopping on July 31. | The exact product bundles and NPC candidates are not independently confirmed by the sources compared here. Retain existing source limits and do not infer missing entries from guide silence. |

**Sources consulted:** [SAMURAI GAMERS July walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-july-walkthrough/); [GameFAQs TenSquare3 July guide (XBSX-labelled)](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/july); [Steam Community achievement walkthrough](https://steamcommunity.com/sharedfiles/filedetails/?id=2671023876); [Megami Tensei Wiki Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden). The Steam guide is a PC community route; TenSquare3 is XBSX-labelled; the Golden calendar is Japanese guidebook-derived and warns of date/availability discrepancies. The Neoseeker source remains indexed-only in this audit.

This evidence improves confidence in several dated event anchors and identifies a weekday transcription error in one secondary source. It does **not** resolve the Neoseeker candidate-list retrieval gap, change any of the fifteen row classifications, change the 403-row July state counts, or authorize repeating the completed July evening-hangout audit.


## June 26 Kingpin Duster prerequisite wording — 2026-12-02

The June 26 date note now states the practical sequence explicitly: **obtain the Kung Fu Costume first, then make three additional good-mood Fox visits** for the Kingpin Duster. This is a wording clarification to prevent the earlier shorthand (“requires the Kung Fu Costume and three good-mood Fox visits”) from being read as an unordered or simultaneous requirement. The Kingpin Duster remains a Fox reward, not Croco Fur stock. Earliest-date and route/timing claims remain source-dependent (the consulted references list different earliest dates); the clarification does not claim a universal reward date or direct North American Switch observation. The June 26 smoke assertion protects the ordered wording, but the suite has not been run on the current PR head.



## Full-game research scope update — 2026-12-02

The research scope now covers the entire playable Persona 4 Golden calendar and reusable reference systems, including dates before May 23 and relevant later/epilogue dates. This supersedes the former May 23 calendar start restriction and separate December–January research gate. This scope update adds no new game-mechanics claim and does not change any source verification classification. Continue to record platform, exact claim supported, independent corroboration, access limitations, confidence and unresolved conflicts for each research claim. See `FULL_GAME_RESEARCH_DATABASE.md` for the full research and provenance workflow.


## December–January date applicability evidence — 2026-12-02

| Claim | Evidence consulted | Treatment |
|---|---|---|
| December 3–7 story occupation; ordinary activities resume Dec 8 | [GameFAQs TenSquare3 December guide](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/december); [Neoseeker December guide](https://www.neoseeker.com/p4golden/December) | XBSX-labelled guide is shared Golden reference, not direct Switch observation. Keep story dates separate from activity days. |
| Magatsu Inaba early-clear time jump | [Neoseeker December guide](https://www.neoseeker.com/p4golden/December); [Zoel/GameFAQs Golden walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387); [Evergamer key-date summary](https://persona4revival.evergamer.com/persona-4-calendar); [GameFAQs discussion](https://gamefaqs.gamespot.com/boards/641695-persona-4-golden/74226150) | Destination is reported as Dec 23 or Dec 24. Preserve the conflict. Dec 22 is a common conservative Christmas-event cutoff; Dec 24 is the absolute dungeon deadline. |
| Dec 26 advances to Dec 31; Dec 27–30 skipped | [GameFAQs RagingTasmanian Golden walkthrough](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652); [Zoel/GameFAQs walkthrough](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/79084) | The RagingTasmanian guide is listed under Switch but identifies itself as Vita in the guide body. Use as supplementary Golden chronology, not direct Switch observation. |
| Jan 4 and Jan 6 are reached story dates; Jan 5 and Jan 7–8 skipped; Jan 9 return date | [RagingTasmanian walkthrough, Jan 3–10 passage](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652); [TenSquare3 January guide](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/january); [Japanese-guidebook-derived Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) | RagingTasmanian explicitly records visits on Jan 4 and Jan 6 and transitions between them; the GameFAQs Switch listing's body identifies the guide as Vita. The guidebook calendar's broad no-activity flags do not establish that Jan 4/6 are skipped. |
| Jan 1–2 special restricted dates; ordinary activities resume Jan 10 | [TenSquare3 January guide](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/january); [RagingTasmanian walkthrough](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652) | New Year invitations/greetings and story progression are not normal free-time slots. Jan 10 is the first full ordinary schedule day in the consulted walkthroughs. |

The date applicability model is now 345 calendar labels, 39 fixed skipped labels, and 306 route-inclusive reachable labels. The 306 × 13 = 3,978 figure is a cross-product audit grid only; category-specific activity applicability remains a separate field and must not be conflated with the existing evidence classifications. No existing date/category classification was rewritten.


## Early calendar sources — April 11 to May 22, 2011 (2026-12-02)

| Source ID | Reference | Use and limitations |
|---|---|---|
| `goldenCalendar` | [Megami Tensei Wiki — Persona 4 Golden Calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) | Date-by-date weather, activity-slot/Arcana availability, holidays, quest/shop markers, fusion forecast and dated events. Japanese guidebook-derived; the page itself warns that dates and availability may be wrong or route/job/dungeon dependent. Treat as a structured candidate matrix, not direct Switch observation. |
| `privespaOctober` | [Privespa — Persona 4 Golden October chronology](https://privespa.org/p4g/story/10061120.html) | Supplementary Japanese Golden chronology used for date and free-time-slot corroboration only; not direct North American Switch capture. |
| `samuraiApril` | [SAMURAI GAMERS — April walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-april-walkthrough/) | English Golden April 11–30 day-by-day summary covering weather, story anchors, selected Social Links, classroom answers, fusion forecasts, quests, lunch preparation and dungeon deadline. Supplementary guide evidence, not direct Switch capture. |
| `samuraiMay` | [SAMURAI GAMERS — May walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-may-walkthrough/) | May date summaries, exams, selected Social Link and quest events, cooking and forecast. Does not provide an exhaustive date-by-date NPC schedule. |
| `samuraiAugust` | [SAMURAI GAMERS — August walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-august-walkthrough/) | English Golden-specific August walkthrough with selected daily events and the optional homework decision. It is a supplementary date/event cross-check, not an exhaustive day/night candidate schedule or direct Switch capture. |
| `neoseekerApril` | [Neoseeker — April walkthrough](https://www.neoseeker.com/p4golden/April) | Search-indexed daily sections, date-specific daytime/nighttime candidate lists and selected-route actions. Direct page retrieval returned 403 in this research pass; omissions are not exhaustive availability evidence. |
| `neoseekerMay` | [Neoseeker — May walkthrough](https://www.neoseeker.com/p4golden/May) | Search-indexed May 1–31 daily daytime/nighttime meeting candidates and activity notes; direct page retrieval returned 403. Candidate names are not guaranteed and are not direct Switch observations. The early hangout date audit preserves its selected-route candidate pools separately from optional evening hangouts. |
| `neoseekerAugust` | [Neoseeker — August walkthrough](https://www.neoseeker.com/p4golden/August) | Search-indexed day-by-day Golden walkthrough with separate daytime and nighttime meeting candidates and daily actions. Direct page retrieval was blocked during this pass; retain as indexed, unverified candidate evidence. |
| `neoseekerSeptember` | [Neoseeker — September walkthrough](https://www.neoseeker.com/p4golden/September) | Search-indexed day-by-day Golden walkthrough with separate daytime and nighttime meeting candidates and daily actions. Direct page retrieval was blocked during this pass; retain as indexed, unverified candidate evidence. |
| `neoseekerOctober` | [Neoseeker — October walkthrough](https://www.neoseeker.com/p4golden/October) | Search-indexed day-by-day Golden walkthrough with separate daytime and nighttime meeting candidates and daily actions. Direct page retrieval was blocked during this pass; retain as indexed, unverified candidate evidence. |
| `neoseekerNovember` | [Neoseeker — November walkthrough](https://www.neoseeker.com/p4golden/November) | Search-indexed day-by-day Golden walkthrough with separate daytime and nighttime meeting candidates and daily actions. Direct page retrieval was blocked during this pass; retain as indexed, unverified candidate evidence. |
| `gamefaqsApril` | [TenSquare3 — GameFAQs April walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/81937/april) | Detailed chronological guide page currently labelled XBSX despite its Vita URL; shared Golden reference only. Used for opening sequence and detailed April events. Record the page's platform-label inconsistency. |
| `answers` | [RPG Site school answers](https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions), [Push Square answers](https://www.pushsquare.com/guides/persona-4-golden-exam-answers-all-school-and-test-questions-answered), [GameFAQs Vita school guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/68731), [PC Gamer answers](https://www.pcgamer.com/persona-4-golden-classroom-quiz-answers/) | Independent classroom and exam answer references for April and early May. GameFAQs explicitly identifies Vita; other sources are supplementary Golden guides. |
| `switchParity` | [SlashGear Switch review](https://www.slashgear.com/1179687/persona-4-golden-switch-review-as-good-as-ever/) | Broad platform parity context only. It does not verify any specific date, NPC, slot, shop or event on North American Switch. |

**Known early-calendar evidence boundaries:** the Golden Calendar's own research warning remains in force; Neoseeker April/May pages were accessible only through indexed excerpts; TenSquare3's April GameFAQs page has an XBSX heading on a Vita URL; the school-answer GameFAQs source identifies Vita. No direct North American Switch date-by-date capture is claimed. The May 4 Phone2/Special Invite marker, May 8 Chariot trigger/activity date, and May 18 versus May 20 Quest 16 date are retained as unresolved distinctions or conflicts.


## Late-game calendar evidence sources — 2026-12-02

| Research source ID | Reference | Use and limitation |
|---|---|---|
| `tenSquareDecemberXbsx` | [GameFAQs: December walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/december) | Date-by-date December guide. XBSX-labelled shared Golden reference; not a direct Switch capture. |
| `tenSquareJanuaryXbsx` | [GameFAQs: January walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/january) | January daily route, school events, jobs, Tanaka, optional events and special outings. XBSX-labelled shared Golden reference. |
| `tenSquareFebruaryXbsx` | [GameFAQs: February walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/february) | February exams, study/hangout events, jobs, ski trip, Hollow Forest and Valentine's sequence. XBSX-labelled shared Golden reference. |
| `tenSquareMarchXbsx` | [GameFAQs: March walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/march) | Final-day/farewell route context. XBSX-labelled shared Golden reference. |
| `tenSquareFusionForecast` | [GameFAQs: Daily Fusion Forecast](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-fusion-forecast) | Date-indexed forecast list cross-checked against the Golden Calendar. |
| `tenSquareBooks` | [GameFAQs: Books](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books) and [Twinfinite: All Books](https://twinfinite.net/guides/persona-4-golden-all-books/) | Complete acquisition list used to scope late-game book no-entry; reading owned books remains possible. |
| `tenSquareTanaka` | [GameFAQs: Tanaka's Amazing Commodities](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities) | Dated offer table. Its January 8 date conflicts with the fixed skipped interval and the main January walkthrough's January 10 accessible broadcast. |
| `tenSquareAprilXbsx` | [GameFAQs: TenSquare3 April walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/april) | XBSX-labelled shared Golden day-by-day route example. It records Teddie's April 17 item grants (3 Revival Beads, 5 Peach Seeds, 5 Soul Drops) and acceptance of Kou's April 24 day-off invitation; selected-route/source evidence only, not proof of universal availability. |
| `tenSquareOptionalEvents` | [GameFAQs: Social Links — Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) | Per-link optional hangout, Study, boxed-lunch and phone-call index. Candidate events retain rank/romance/prior-event conditions. |
| `tenSquareMonthlyWalkthroughXbsx` | [GameFAQs: TenSquare3 monthly walkthroughs — August](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/august), [September](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/september), [October](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/october), [November](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/november) | Date-by-date walkthrough chronology used as a separate cross-reference for August–November. The guide identifies as XBSX; retain as shared Golden reference, not direct Switch-only capture or an exhaustive alternative candidate list. |
| `tenSquareSocialActivities` | [GameFAQs: Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) | Date index for Day Off Invites, evening hangouts, movies, rides and boxed lunches. Seasonal date invitations are tracked separately. |
| `neoseekerJune` | [Neoseeker: Persona 4 Golden FAQ/Walkthrough v1.20](https://www.neoseeker.com/p4golden/faqs/271373-persona-4-golden-c.html) and [Neoseeker: June walkthrough](https://www.neoseeker.com/p4golden/June) | Scooter-license / first-ride date context. The monthly June page is indexed but direct retrieval can return 403; guide-derived, not direct Switch capture. |
| `questCompendiumBikeRides` | [Quest Compendium: Bike Rides](https://questcompendium.com/guides/persona-4-golden/bike-rides/) | Party-member scooter skill progression: five trips per teammate for the full skill set; a ride consumes daytime and does not advance the Social Link rank. |
| `megatenWikiScooters` | [Megami Tensei Wiki: Scooters](https://megatenwiki.com/wiki/Scooters) | Scooter area unlock requirements and the June 9 unlock-date interpretation; retain the June 8/9 timing discrepancy against Quest Compendium / Neoseeker. |
| `gamefaqsActivities` | [GameFAQs: Activities guide (Vita)](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities) | Supplementary activity and job reference. The guide is Vita-labelled, not direct North American Switch evidence; do not use its original-Persona 4 job dates to override Golden-specific job availability. |
| `ibunrokuCalendar` | [ibunroku: P4G Game Calendar](https://www.ibunroku.com/p4g/calendar) | 732-day date-indexed weather, event and daytime/evening availability reference. Useful as a cross-check; community reference, not direct Switch capture. |
| `neoseekerJanuary` | Neoseeker Persona 4 Golden January walkthrough (indexed search excerpts; direct page retrieval blocked during this pass) | Secondary date/event candidate reference only. Do not treat snippets as complete coverage. |
| `neoseekerDecember` | Neoseeker December walkthrough (indexed excerpt; stable page URL not verified) | Secondary date/event candidate reference only; direct page retrieval unavailable. Do not treat snippets as complete coverage. |
| `neoseekerFebruary` | [Neoseeker February walkthrough](https://www.neoseeker.com/p4golden/February) | Search-indexed Golden walkthrough excerpt identifies the February 15 story transition and jump to March 19; direct page retrieval unavailable. |
| `neoseekerMarch` | [Neoseeker March walkthrough](https://www.neoseeker.com/p4golden/March) | Search-indexed Golden walkthrough excerpt identifies March 19 packing and March 20 final farewell day; direct page retrieval unavailable. |
| `zoelWalkthrough` | [Zoel's GameFAQs Golden guide](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387) | Page is listed under PS4, but the guide body identifies itself as a VITA guide (version 0.83, updated 2013). Use as supplementary chronology only, not Switch capture. |
| `questCompendiumDecember` | [Quest Compendium: December — Magatsu Mandala](https://questcompendium.com/guides/persona-4-golden/december-magatsu-mandala/) | Christmas event cutoff and absolute dungeon deadline; its Marie prerequisite wording is kept distinct from other sources. The page reports that some facts remain unchecked. |
| `questCompendiumMarie` | [Quest Compendium: Marie — Location & Missions](https://questcompendium.com/guides/persona-4-golden/marie/) | Guide-reported daytime availability Dec8–23, outside the Velvet Room entrance in Central Shopping District, and Aeon Rank 10 before dungeon clear. Page reports 38/40 facts supported; AI-assisted compiled cross-platform reference, not direct Switch capture. |
| `questCompendiumJanuary` | [Quest Compendium: January — Ski Trip](https://questcompendium.com/guides/persona-4-golden/january-ski-trip/) | January daytime progression and Hollow Forest prerequisites; the page reports that its facts remain unchecked. |
| `questCompendiumFebruary` | [Quest Compendium: February — Hollow Forest](https://questcompendium.com/guides/persona-4-golden/february-hollow-forest/) | One-day Hollow Forest access and prerequisite reminders; partially checked, not treated as sole authority. |
| `questCompendiumMarch` | [Quest Compendium: March — True Ending](https://questcompendium.com/guides/persona-4-golden/march-true-ending/) | Final playable day, farewell visits and single-day ending route; keep all details internal to spoiler-protected research. |
| `questCompendiumJobs` | [Quest Compendium: Part-Time Jobs](https://questcompendium.com/guides/persona-4-golden/part-time-jobs/) | Current page snapshot reports 13/21 facts checked (8 still being checked; rechecked 2026-12-03). It lists recurring weekday schedules and selected stat gates; compiled secondary evidence, not direct Switch capture. |
| `rpgSitePartTimeJobs` | [RPG Site: Persona 4 Golden Part Time Jobs](https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards) | English Golden-specific guide with job opening dates, weekday schedules, weather conditions and stat requirements. It lists Pub Dishwasher for any night but does not state a stat gate; preserve competing registered guide claims. Platform-unspecified, not direct Switch capture. |

**Late-game provenance correction (2026-12-02):** date-specific records now attach month-matched walkthrough references rather than mixing December–March references on every row. December 3 is story-occupied and is not a job-shift example; December 8 Tutor and December 21 Hospital Janitor examples are retained from the December walkthrough. These remain examples/candidates, not guarantees that a player's job application, time slot or requirements are satisfied.

**Late-game evidence boundaries:** the date-indexed schedule is a candidate reference, not a promise that a named person will appear on every save. Job shifts require the correct weekday, free slot, weather and application/stat gates. At-home desk work is excluded from the external job-shift category. Book no-entry means no new acquisition date, not no reading. Shop-stock no-entry means no dated stock-change event, not empty or closed shops. Phone-call and ordinary Day Off Invite no-entry are separate from seasonal text/date invitations. Preserve the January 8/10 Tanaka and February 13/14 Valentine's trigger conflicts, and keep December 22 and 24 deadlines distinct.

**Late-game evidence reconciliation — 2026-12-02:** the GameFAQs TenSquare3 daily walkthroughs and resource indexes are XBSX-labelled shared Golden references, not direct Switch captures. The optional-event index separates evening hangouts, Study events, phone calls and date/day-off invitations; the Social Activities Breakdown's ordinary Day Off Invite index ends on October 31. The Books index describes all 32 books and its final dated acquisitions are November 1; this supports only “no new acquisition date,” not “cannot read.” Tanaka's resource table dates one offer set January 8, while the January daily walkthrough says the programme resumes January 10; January 8 remains a fixed skipped label, so retain the discrepancy instead of moving the calendar. Quest Compendium's December page reports 7/17 facts checked and its job page 0/9; these are supplementary, not sole verification. Neoseeker monthly pages remain indexed-only where direct retrieval is blocked. The Golden Calendar is Japanese guidebook-derived and carries its own research warning. No direct North American Switch date-by-date capture is claimed.


## August 2011 fusion forecast audit — 2026-12-02

- `samuraiAugust`: [SAMURAI GAMERS — Persona 4 Golden August Walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-august-walkthrough/) (accessed 2026-12-02). The dated August summary lists the forecast days, material conditions and effects. It is a general English P4G guide, not a North American Switch capture. Preserve its August 2 extra-stat-effect claim and August 6 “Null Exhaust” wording as source conflicts against the Golden Calendar and TenSquare3.
- `goldenCalendar`: [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) (accessed 2026-12-02). Its August Fusion Forecast table was directly inspected. The page is Japanese guidebook-derived, explicitly marked as needing research, and warns that date/availability discrepancies may occur.
- `tenSquareFusionForecast`: [GameFAQs — TenSquare3 Daily Fusion Forecast](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-fusion-forecast) (version 2.8.7, updated 2025-12-18; accessed 2026-12-02). Its XBSX-labelled index corroborates most August dates and effects. Treat it as a shared English Golden reference with platform metadata caveat, not direct Switch-only evidence.

August 2011 classification: 31/31 fusion-forecast cells reviewed. Sixteen dates are source-cross-checked, two retain source conflicts (August 2 effect scope; August 6 Null Exhaust versus Null Enervate), and thirteen are source-scoped no-entry findings. August 29 appears in SAMURAI GAMERS and the Golden Calendar but is omitted from the TenSquare3 index; retain the two-source positive claim and do not treat the omission as proof of absence. The two conflict rows are not silently resolved. No in-game Switch observation is claimed.


## September 2011 fusion forecast audit — 2026-12-02

The September Fusion Forecast table in the [Megami Tensei Wiki Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) was directly inspected and compared with [GameFAQs TenSquare3 Daily Fusion Forecast](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-fusion-forecast), version 2.8.7. Both are already registered under `goldenCalendar` and `tenSquareFusionForecast`; no duplicate source IDs were added. Both tables list the same 18 forecast dates and agree on the conditions/effects. September 21 has a truncated “Stats increas” typo in the Golden Calendar; TenSquare3 supplies the complete stats-increase effect. The remaining 12 dates are absent from both complete forecast tables and are classified as source-scoped no-entry, not universal unavailability. TenSquare3 is XBSX-labelled shared Golden evidence; the Golden Calendar is Japanese guidebook-derived and explicitly marked as needing research. No direct North American Switch observation is claimed.


## September 2011 classroom and cooking audit — 2026-12-02

The canonical September classroom-answer records were compared with the [Megami Tensei Wiki Golden Calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden), [RPG Site classroom answers](https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions), [Push Square answers](https://www.pushsquare.com/guides/persona-4-golden-exam-answers-all-school-test-questions-answered), [PC Gamer answers](https://www.pcgamer.com/persona-4-golden-classroom-quiz-answers/), and the supplementary GameFAQs Vita school-question reference. The five September classroom dates (1, 5, 17, 20 and 28) agree across the consulted answer references.

The five dated lunch records (September 4, 11, 21, 26 and 29) were compared with the Golden Calendar, the TenSquare3 boxed-lunch guide, its optional-events guide and the supplementary GameFAQs Activities guide. Correct preparation steps agree. Preserve the Secret Laboratory / Naoto-rescue gate on September 21, 26 and 29; the date-specific lunch is conditional until the dungeon-clear prerequisite is met. The consulted sources also support a source-scoped no-entry finding on the other 20 dates for selectable classroom/exam answers and boxed-lunch preparation. Neoseeker's September walkthrough is indexed but its direct page was not retrievable; it is not treated as a full independent verification source for every candidate. TenSquare3 is XBSX-labelled shared Golden evidence, and the Golden Calendar is Japanese guidebook-derived. No direct North American Switch observation is claimed.


## October–November 2011 fusion forecast audit — 2026-12-02

The October and November Fusion Forecast tables in the [Megami Tensei Wiki Golden calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) were compared row-by-row with [GameFAQs TenSquare3 Daily Fusion Forecast](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-fusion-forecast), version 2.8.7. The two registered sources agree on all 29 positive date/effect rows (14 October, 15 November) and omit the same 32 dates from their complete tables (17 October, 15 November). These are source-scoped no-entry findings, not proof of universal unavailability. Both references contain shared weekday-label errors: October 16 and October 23 are labelled Monday although they are Sundays; November 13 and November 20 are likewise labelled Monday although they are Sundays. Preserve the date/effect entries and note the weekday metadata issue; do not manufacture source conflicts for matching date/effect data. The TenSquare guide is XBSX-labelled shared Golden evidence; the Golden Calendar is Japanese guidebook-derived. No direct North American Switch observation is claimed.


## 2026-12-02 — August–November walkthrough references and study activities

- The date-specific walkthrough-reference audit now indexes all 122 August–November date sections. The existing daytime and nighttime candidate lists remain separate and are not guarantees. The Neoseeker monthly lists are indexed-only where direct retrieval is blocked; TenSquare3 is XBSX-labelled shared Golden material; the Japanese guidebook-derived Golden Calendar is supplementary rather than a complete candidate list. All 122 cells remain `indexed_unverified` pending an exhaustive independent candidate-by-candidate reconciliation.
- The August–November study-activity audit classifies all 122 dates: 12 conditional special study/school activities, two cross-checked Social Link Study dates, and 108 source-scoped no-special-study entries. The no-entry classification never means ordinary solo studying is unavailable.
- August 15–19 summer school is conditional on exam results; August 23–29 is the optional Nanako homework sequence gated by accepting the August 23 invitation. October 12 and 13 have separately indexed Social Link Study sessions cross-checked against the optional-events index and Golden Calendar availability matrix.
- The audit uses the existing month datebooks, `goldenCalendar`, `tenSquareOptionalEvents`, and the newly registered `tenSquareMonthlyWalkthroughXbsx` source. No duplicate Social Link progression, rank-dialogue, or school-answer catalogue was created.

## Additional date-specific study, Adachi and outing references — 2026-12-02

| Source ID | Reference | Use and limitations |
|---|---|---|
| `rpgSiteAdachi` | [RPG Site: Persona 4 Golden Adachi Social Link guide](https://www.rpgsite.net/feature/9830-persona-4-golden-adachi-social-link-choices-unlock-guide) | Adachi availability locations and day/night rank-up rules. Use only to cross-check the named Adachi candidate; it does not validate every character in a monthly walkthrough list. |
| `megatenAdachi` | [Megami Tensei Wiki: Tohru Adachi](https://megatenwiki.com/wiki/Gameplay%3ATohru_Adachi) | Date-specific Adachi availability and rank-dependent daytime/evening restrictions. Wiki/community reference, not direct North American Switch capture. |
| `neoseekerJuly` | [Neoseeker: Persona 4 Golden July walkthrough](https://www.neoseeker.com/p4golden/July) | Date-specific July walkthrough excerpts used for special-study absence checks. Indexed page content is useful, but a selected route is not an exhaustive schedule. |
| `tenSquareJulyXbsx` | [GameFAQs: TenSquare3 July walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/july) | XBSX-labelled shared Golden reference used with the per-link optional-event index; not direct Switch-only capture. |
| `tenSquareMoviesAndDollsXbsx` | [GameFAQs: TenSquare3 Movies & Dolls](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/movies-and-dolls) | XBSX-labelled shared Golden reference for movie and scooter-ride catalogues. A date in the catalogue is an outing candidate, not proof of an invitation trigger or accepted outing. |
| `tenSquareNgPlusJulyXbsx` | [GameFAQs: TenSquare3 July New Game Plus walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/july-ng-plus-) | XBSX-labelled route-specific supplementary walkthrough; its July 26 entry calls that the last day to obtain the Jack Frost Doll. This is not direct Switch confirmation. |
| `gamefaqsPcDollGuide` | [GameFAQs: Lukaight Persona 4 Golden walkthrough (PC)](https://gamefaqs.gamespot.com/pc/293013-persona-4-golden/faqs/79084/guide-1st-half) | PC walkthrough; supplementary crane-doll mechanics reference. It says a doll is not permanently missed because the next doll remains locked until the previous one is obtained. Not direct Switch confirmation. |
| `ragingTasmanianSwitch` | [GameFAQs: RagingTasmanian Persona 4 Golden walkthrough (Nintendo Switch listing)](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652) | Legacy source ID retained for older research. The GameFAQs page is indexed under Switch, but the guide body explicitly identifies itself as a Vita walkthrough. Do not describe it as direct Switch capture. It lists the Jan 14/21 Yukiko and Jan 31 Rise ride dates. |
| `gamefaqsSwitchListedVitaGuide` | [GameFAQs: RagingTasmanian Persona 4 Golden walkthrough (Nintendo Switch listing)](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652) | Canonical source ID for current research. The page is indexed under Switch, but its guide body identifies itself as a Vita walkthrough. It lists Yukiko scooter-ride availability on January 14/21 and Rise on January 31; this is guide date evidence, not direct North American Switch verification, and does not establish invitation trigger, receipt, acceptance or completed ride. |
| `vitaSpeedrunGuide` | [GameFAQs: Persona 4 Golden Speedrun Guide (PS Vita)](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/69431) | Independent older PS Vita route reference. Lists Movie: Naoto on January 30 and Hot Spring: Rise on January 31. Supports outing date/character cross-checks, not direct North American Switch capture or invitation receipt/acceptance mechanics. |


## 2026-12-02 — New source-use notes for optional activities

The source registry already contains the TenSquare3 Social Activities Breakdown, TenSquare3 Optional Events tables and Neoseeker's August–November monthly walkthroughs. This checkpoint records how those sources are now used:

- TenSquare3 Optional Events is indexed per Social Link, not only as a single-route daily schedule. It supplies date/sequence candidates, prior-event requirements, route and rank conditions. The 12 Social Links and both Strength/Sun club branches are kept separate.
- Neoseeker's August–November pages supply date-specific daytime and nighttime candidate pools and party-member scooter ride availability. Search-indexed excerpts were available; direct page retrieval can be blocked. These remain guide-derived candidates, not Switch-captured guaranteed appearances.
- TenSquare3's five-date scooter and movie schedule entries remain one-route examples. They are compared with, not substituted for, the broader Neoseeker availability lists.
- Quest Compendium Bike Rides and Megami Tensei Wiki Scooters are used for progression rules. The June 8/9 license timing difference is explicitly retained rather than silently resolved.
- Incoming phone calls, direct invitations, text/movie prompts, accepted-invite phone follow-ups, Day Off Invites, movie outing dates, scooter ride candidates and Nanako-visit follow-ups are separate evidence types. A trigger never proves that an invitation was accepted.


## 2026-12-02 — Source use and scope for the optional-activity expansion

- The Neoseeker August–November date pages now contribute **46 party-member scooter ride date/character candidates**. Five candidates also appear in TenSquare3's five-date one-route scooter schedule. The other Neoseeker dates are not negative evidence against TenSquare3; the schedule is a selected route, not an exhaustive availability table.
- Scooter progression is cross-referenced against Quest Compendium Bike Rides and Megami Tensei Wiki Scooters. The June 8/9 license timing discrepancy remains unresolved; area-unlock progression and party-member skill trips are kept separate from daily ride availability.
- Movie invitation triggers from Neoseeker (Chie, Yukiko, Kanji and Rise) are stored separately from movie outing route-date examples. The current route-date index contains seven source-specific dates across Neoseeker and TenSquare3; none proves that an invitation was accepted.
- Incoming phone invitations, direct invitations, text/movie prompts and accepted-invite phone follow-ups are distinct. The six incoming phone-invitation dates are not interchangeable with the six accepted-invite follow-up conditions.
- November 22–24 outing/visit records preserve the Yosuke/Daisuke follow-up and the Nanako-visit choices. The November 23 route requires accepting Yosuke's November 22 invitation; other visit choices remain alternatives.
- Thirty-four sample walkthrough comparisons retain separate daytime and nighttime candidate pools. They compare specific selected-route actions against candidate lists but do not certify an entire date's candidate set. The sixteen Adachi checks remain a separate targeted audit.

The July 17–31 independent event-anchor audit does not change any of the fifteen row classifications.


## Early-calendar optional evening hangout candidates — 2026-12-02

- `tenSquareOptionalEvents`: [GameFAQs — TenSquare3, Social Links - Optional Events: Base Values and Responses](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) (version 2.8.7, updated 2025-12-18; accessed 2026-12-02). The per-Social-Link tables explicitly distinguish Evening Hangout rows from Phone Call, Day, Study, Story Event, Class and Boxed Lunch rows, and mark follow-up sequences with “See Previous Hangout.” The source lists separate Football/Basketball Strength routes and Music/Drama Sun routes. It is XBSX-labelled shared Golden evidence, not direct North American Switch capture.

The first early-calendar extraction is recorded in `data/early-calendar-evening-hangouts.js`: 18 unique positive candidate dates across eight character/route records. It preserves sequence and known rank/relationship gates. This is positive-candidate indexing only; absence from the extracted set is not a negative finding, and the records are not guaranteed appearances. Keep these events separate from ordinary evening rank-up candidates and from phone/day-off/movie/scooter invitation systems.



## December–February optional evening-hangout extraction — 2026-12-02

The research-only `data/late-calendar-evening-hangouts.js` transcribes positive candidate rows from the existing [TenSquare3 Social Links — Optional Events index](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses), version 2.8.7 (updated 2025-12-18; guide heading explicitly XBSX). The per-link tables distinguish evening hangouts from Phone Call, Day, Study, Story Event, Class and Boxed Lunch records and provide follow-up, rank and romance conditions. The extraction covers 12 route records in December 2011–February 2012. It is a positive-candidate index only; do not infer no-entry from absent rows, nor assume the guide's chosen route is exhaustive. The source's Strength section prints `03/01` among February candidates; this remains an unresolved raw-date anomaly because March 1 is outside the reachable calendar after the February 15 transition. No direct North American Switch observation is claimed.


## Cross-reference caution for late-calendar evening hangouts — 2026-12-03

Neoseeker's December and February walkthrough excerpts list ordinary daytime/nighttime Social Link candidates and selected route actions. They are useful for datebook and free-time context, but a matching “Night Meetings” row does not independently prove that a separate TenSquare3 Optional Events evening-hangout scene is available. Preserve that distinction; do not upgrade the new 41-date candidate index to cross-checked on this basis. The February Neoseeker excerpt also records movie/scooter activities and a Teddie movie text, but the accessible excerpt does not provide a complete invitation-trigger and accepted-outing matrix. Direct page retrieval was unavailable for the Neoseeker February page. Sources: [Neoseeker December](https://www.neoseeker.com/p4golden/December), [Neoseeker February](https://www.neoseeker.com/p4golden/February), [TenSquare3 February](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/february). These are cross-platform Golden references, not direct North American Switch observation.


## Late hangout source-condition reconciliation — 2026-12-03

The December–February candidate index was rechecked against the exact condition column in TenSquare3's per-Social-Link Optional Events table. Set `requiresPreviousEvent` only where the source explicitly says “See Previous Hangout”; do not infer a sequence merely because a separate row has a rank or romance gate. In particular, retain Yumi's December 16 platonic and romance variants separately; retain Chie's January 25/29 candidate; do not invent previous-event requirements for Ai's December 20 rank variants, Naoto's December 17/21 relationship variant, or the February romance-gated variants. Kou's December 19 condition is specifically to skip the December 12 hangout, not to require completion of it. The Strength `03/01` source entry remains a raw-date anomaly because the reachable calendar skips from February 15 to March 19; do not normalize it. This is still one XBSX-labelled shared Golden reference, not direct Switch verification.


## Consolidated social-activities breakdown cross-check — 2026-12-03

Added `data/social-activities-breakdown-audit.js` from TenSquare3's consolidated Social Activities Breakdown (same XBSX-labelled shared Golden guide as the per-link Optional Events index). Eight early evening-hangout dates (April 24, April 25, May 4, May 23, May 25, May 27, May 29 and May 31) name a character/date also present in the per-link candidate index. This is same-guide cross-section corroboration, not an independent-source confirmation or an exhaustive route list.

The same section adds selected-route outing dates: Yukiko bike rides January 14 and 21, Naoto's movie outing January 30 (`Obatar`), and Rise's bike ride January 31. The consolidated list does not specify invitation trigger, invitation receipt, acceptance state or universal platform availability. All 12 rows remain `indexed_unverified`, with acceptance unspecified and route exhaustiveness false. Source ID: `tenSquareSocialActivities`.


## Early hangout date comparison and January outing cross-check — 2026-12-03

The research-only `data/early-hangout-and-january-outing-date-audit.js` compares 18 early April/May candidate dates from `tenSquareOptionalEvents` against the Golden Calendar evening-availability matrix, the selected daily summaries in `samuraiApril` / `samuraiMay`, and the search-indexed Neoseeker day/night candidate rosters in `neoseekerApril` / `neoseekerMay`. The Neoseeker roster includes the candidate character(s) in the evening/night pool on 14 dates; April 22 is daytime-only for Yosuke, May 24's selected route lists only Dojima at night, April 29 is story-restricted, and May 1's selected route enters the TV and consumes the evening. These are selected-route roster comparisons, not universal availability or proof of the optional scene. Keep regular Night Meetings distinct from the optional Evening Hangout category.

The same dataset records January outing invitation states separately from outing dates. `gamefaqsSwitchListedVitaGuide` (a GameFAQs page indexed under Switch whose guide body identifies itself as Vita) lists Yukiko scooter-ride availability on January 14 and 21 and Rise on January 31. The January 30 Naoto / Obatar movie outing is explicitly performed in TenSquare3's detailed January daily walkthrough and is listed in its consolidated Social Activities Breakdown and movie catalogue; the independent PS Vita speedrun guide also lists Movie: Naoto on January 30. The January 31 Rise Hot Spring activity is offered in TenSquare3's detailed route and listed as Hot Spring: Rise in the independent PS Vita speedrun guide. These sources cross-check date/character evidence, not inbound invitation trigger, receipt or acceptance mechanics. The January 14/21 rides remain availability candidates; actual acceptance/completion is not shown.
## February final evening hangout split — 2026-12-03

The TenSquare3 February daily walkthrough (`tenSquareFebruaryXbsx`) says the final evening choices are split across February 1 and 2, listing Naoto/Yukiko/Ai on the first night and Ayane/Rise/Chie on the second. Its consolidated Social Activities Breakdown (`tenSquareSocialActivities`) repeats the same two groups. This is same-guide route/index corroboration, not independent source confirmation or direct Switch observation. The walkthrough describes relationship-dependent scenes and recommends save/reload to view alternates; its maxed-Social-Link note is scoped to its selected route. Keep this final group distinct from ordinary per-link Optional Events rows on those dates. The selected walkthrough does not establish the user's chosen character or a separate invitation chain. The Strength `03/01` anomaly in the per-link table remains unresolved.


## Early hangout scope reconciliation and January outing state model — 2026-12-02

Direct retrieval of TenSquare3's GameFAQs XBSX-labelled Optional Events page confirms the April 22 and April 29 Yosuke Sequence A rows and the May 20/27 optional-event rows. The same source identifies Yosuke's B sequence on May 20/24/27/31 as requiring the previous hangout; it separately lists Yukiko's May 20/27 A/B rows, with B explicitly marked "See Previous Hangout". The Sun tables list Ayane (Music) and Yumi (Drama) on May 20 and 27; Yumi's row has its explicit Below Rank 4 or Rank 10 (Romance) condition. Do not infer a previous-event requirement for A rows or for conditions not labelled that way. Source: [TenSquare3 — Social Links: Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses).

The Golden Calendar's Day/Night matrix is an ordinary Social Link availability schedule; its legend describes which links can be found for regular evening hangouts. It does not override the separate per-link optional-event table. In particular, the Sun Day markers on May 20 and 27 describe ordinary daytime Sun-link availability and are not negative evidence against Ayane/Yumi's optional evening scenes. The selected Neoseeker rosters list the chosen Sun-route character at night on both dates. Keep Music and Drama mutually exclusive, and keep ordinary rank-up meetings separate from the optional scene. Source: [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden).

April 22 remains a genuine evidence conflict: TenSquare3 indexes Yosuke's optional evening scene, while the calendar marks Magician Day and the selected Neoseeker route lists Yosuke by day and spends the evening reading. April 29 is more strongly route/story-restricted: TenSquare3 still indexes the optional Yosuke row, but the Golden Calendar shows the Yukiko's Castle deadline/story context and the selected Neoseeker route has no meetings and spends the evening on the Midnight Channel sequence. May 1 retains Chie's per-link candidate, while the selected Neoseeker route enters the TV and consumes the evening. None of these selected-route omissions proves universal unavailability.

May 24 remains a selected-route omission rather than a universal negative: the optional-event index lists Yosuke A/B and Ai A, the Golden Calendar lists Magician and Moon at Night, but the selected Neoseeker night roster lists only Dojima. Ordinary nighttime Social Link candidates and optional evening-hangout sequences must remain separate evidence classes.

The January outing dataset now records activity availability / route action separately from invitation trigger, invitation receipt, player acceptance and source-route completion. January 14 and 21 are Switch-walkthrough availability-only Yukiko scooter candidates; completion is not established. January 30 Naoto / Obatar and January 31 Rise Hot Springs are selected-route actions performed in the TenSquare3 walkthrough, cross-checked against a Vita speedrun guide; that source-route action is not evidence of an inbound invitation or message. No phone/text trigger is invented. These additions do not change any 3,978-cell status.


## Strength 03/01 anomaly: route-specific source transcription — 2026-12-02

A direct read of the TenSquare3 per-link Optional Events page shows the raw `03/01` token in both Strength tables: Daisuke (Football), with the condition “Below Rank 7, or Rank 10”, and Kou (Basketball), with “Below Rank 4, or Above Rank 9”. Both rows also list 02/02 and 02/04. Neither prints “See Previous Hangout”. This confirms the anomaly is present in both mutually exclusive club routes, with different rank gates; it does not reveal the intended corrected date. Keep the raw token and `normalizedDate: null`. Do not convert it to February 1 or March 1 without independent evidence. Source: [TenSquare3 — Social Links: Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses).

## January 14/21 Yukiko Hot Springs gameplay corroboration — 2026-12-02

- A separate PS4 gameplay recording visibly performs the Yukiko Hot Springs outing on January 14 at 00:37:33 and again on January 21 at 01:53:49. This is independent gameplay evidence that the dated outing can be completed in a PS4 playthrough; it does not establish North American Switch-specific behavior or the inbound invitation trigger, message receipt or acceptance mechanism.
- The existing GameFAQs page indexed under Nintendo Switch but identifying its guide body as Vita remains availability-guide evidence only. Keep its platform caveat. Do not overwrite `completedOuting` for the selected walkthrough record; the new `independentGameplayEvidence` field records a distinct observed playthrough.
- Source: [SegaJAM, Persona 4 Golden — January 10 to January 22 (PS4 gameplay)](https://www.youtube.com/watch?v=EhEDew96pXU), January 14 00:37:33 and January 21 01:53:49.


## Early optional evening hangout discrepancy follow-up — 2026-12-02

**New research-only dataset:** `data/early-hangout-discrepancy-followup.js`. This supplements, and does not replace, the existing 18-date / 39-candidate early hangout audit. It keeps ordinary Social Link schedule markers, optional evening scenes, route selection and invitation stages separate.

- **April 22 — Yosuke:** TenSquare3's per-link index lists Sequence A. Privespa's April date schedule lists Yosuke as a daytime Social Link candidate; GameWith's Japanese April schedule lists the evening as free. These support the ordinary daytime activity and a potentially free evening slot, but neither independently demonstrates the optional scene. Retain as a candidate, not a verified scene.
- **April 29 — Yosuke:** TenSquare3 lists Sequence A, but Neoseeker's April walkthrough and GameWith's Japanese April schedule independently describe the rescue deadline and a story-restricted evening (Midnight Channel / living-room-only). Privespa's schedule does not list a Yosuke event that day. This remains an unresolved source conflict; early-clear route effects are not established.
- **May 1 — Chie:** Independent gameplay footage directly shows the Chie evening hangout (Pharoz, Remastered recording 00:57; separate PC recording 01:29). Neoseeker's selected route instead enters the TV during the day and sleeps that evening because dungeon exploration consumes the evening. The TV trip and optional evening hangout are distinct competing uses of the day; the event is not disproved by the selected dungeon route.
- **May 20 and May 27 — Sun:** Megami Tensei Wiki's Ayane and Yumi gameplay pages, explicitly compiled from the Japanese Complete Guide, list evening hangouts for both dates. The routes are mutually exclusive (Music/Ayane versus Drama/Yumi). The wiki lists Yumi's May event condition as None, while TenSquare3 lists Below Rank 4 or Rank 10 (Romance); preserve this condition conflict. The ordinary Sun Day marker does not disprove the evening scene.
- **May 24 — Yosuke and Ai:** TenSquare3 lists Yosuke Sequence A and Sequence B, with B explicitly requiring "See Previous Hangout"; Ai has a separate Sequence A. Privespa lists a free evening, while other selected walkthrough routes spend it with Dojima or reading. Those route choices are not exhaustive optional-event rosters. No invitation trigger/receipt/acceptance chain is established.

**New references:** [Privespa April schedule](https://privespa.org/p4g/story/04180429.html); [Privespa April 30–June 4 schedule](https://privespa.org/p4g/story/04300604.html); [GameWith April schedule](https://gamewith.jp/persona4/538211); [Neoseeker May walkthrough](https://www.neoseeker.com/p4golden/May); [Pharoz Chie evening hangout Remastered recording](https://www.youtube.com/watch?v=sqFbLyuIcSc); [Pharoz Chie evening hangout PC recording](https://www.youtube.com/watch?v=mZnN10CRXTs); [Megami Tensei Wiki Ayane](https://megatenwiki.com/wiki/Gameplay:Ayane_Matsunaga); [Megami Tensei Wiki Yumi](https://megatenwiki.com/wiki/Gameplay:Yumi_Ozawa).

All six discrepancy records preserve invitation trigger, receipt and acceptance as not established. No full-grid aggregate classifications were changed.

**January evidence bookkeeping correction:** the PS4 recording timestamps are now assigned to their corresponding outing dates in `data/early-hangout-and-january-outing-date-audit.js`: January 14 = 00:37:33; January 21 = 01:53:49. This corrects a duplicate object-property overwrite in the research record only. It does not establish any invitation trigger, message receipt or acceptance action, and the PS4 evidence is not Switch-specific.


## January 30–31 outing date reconciliation and April 22 video follow-up (December 2, 2026)

The research-only `data/january-outing-evidence-followup.js` preserves the January activity dates and competing selected-route claims. Naoto / Obatar on January 30 is supported by the TenSquare3 January route, its Social Activities Breakdown and an independent Vita speedrun checklist. A separate Steam completionist route places Yukiko's movie on January 30 and Naoto's on January 31; retain this as a route/date conflict, not a universal schedule. Rise's January 31 Hot Springs ride is separately supported by the TenSquare3 activity index and route option plus a Vita guide checklist. Do not conflate the movie and ride categories.

**January sources:** [TenSquare3 January walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/january); [TenSquare3 Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown); [TenSquare3 Movies & Dolls](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/movies-and-dolls); [independent PS Vita speedrun guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387); [Steam 100% Achievements Guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2314361996).

April 22 Yosuke's optional evening candidate remains unverified: [6HourGaming's April 22 recording](https://www.youtube.com/watch?v=ahbPvD87OS0) documents the daytime Magician Rank 3 scene and evening study, not the optional evening scene. This strengthens the selected-route evidence only. The earlier cutscene compilation also shows the daytime Rank 3 event, not an evening hangout. April 29 remains unresolved; no evidence in this pass establishes that clearing Yukiko's Castle early makes the Yosuke optional scene available.

May 27's Yumi action remains documented in the selected TenSquare3 NG+ route, but it is not direct gameplay footage. May 20/27 Yumi's Below Rank 4 / Rank 10 (Romance) requirement remains conflicted with the Japanese-guide-derived character page's None condition. May 24 Yosuke A/B and Ai A still lack direct scene footage. No invitation trigger, message receipt or acceptance stage is inferred. No full-grid aggregate classification changed.


## August invitation and homework cross-reference (December 2, 2026)

Added `data/august-invitation-crosscheck.js` to compare the date-specific Persona 4 Wiki August calendar with TenSquare3's per-link Optional Events table. The comparison records August 5 Naoki, August 8 Ai, August 10 Kou/Strength and Nanako's separate same-day call row, August 21's separate romance-dependent phone-call rows versus the Ai/Sun day-off invite and book reward, and the August 23–29 Nanako homework sequence. The independent month page helps distinguish the August 23 initial homework invitation decision from the later dated homework nights. It does not prove message receipt, acceptance or completion for every player route.

**August source:** [Persona 4 Wiki — August 2011](https://persona4.fandom.com/wiki/August_2011); compared with [TenSquare3 Social Links — Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses). Platform scope for the month calendar is unspecified; TenSquare is XBSX-labelled. This is a source cross-reference, not a direct Switch observation and not an aggregate status reclassification.

## September–October 2011 outing and invitation follow-up — 2026-12-02

The research-only `data/september-october-evidence-followup.js` records five date-level findings without changing the full-grid statuses:

- September 23 Kanji and September 24 Yukiko scooter-ride candidates appear in both the Neoseeker September indexed excerpt and the GameFAQs RagingTasmanian guide page. Important platform correction: although that GameFAQs URL is filed under Nintendo Switch, the embedded guide heading explicitly says VITA. Treat the repeated schedule text as guide evidence, not Switch-specific gameplay or two independent Switch observations.
- September 25 Ai's phone invitation is listed by Neoseeker and the GameFAQs Zoel guide; the latter adds a Secret Laboratory clear prerequisite and a Yukiko relationship alternative. TenSquare3's per-link Optional Events table separately records an Ai phone-call row on September 25. The Zoel URL is PS4-listed, but the guide body says VITA and describes PS2-derived material; preserve that platform caveat.
- October 1 Chie calls about hanging out the next day, with Naoto's rescue as a prerequisite in the Neoseeker excerpt and Zoel guide.
- October 2 is the conditional daytime follow-up if the October 1 invitation was accepted. TenSquare3 separately records an October 2 Chie phone-call/point-award row conditioned on accepting her invite; do not misread this as the original call trigger date. The selected Zoel route also cooks Kakuni that evening, which is a separate activity.

**Sources:** [Neoseeker September](https://www.neoseeker.com/p4golden/September); [GameFAQs RagingTasmanian guide, Switch-listed URL with Vita guide body](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/65652); [Neoseeker October](https://www.neoseeker.com/p4golden/October); [GameFAQs Zoel guide, PS4-listed URL with Vita/PS2-derived guide body](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387); [TenSquare3 Social Links — Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses). No direct North American Switch capture is claimed.

**Additional October 1 conflict:** Neoseeker's October daily excerpt says Kanji texts about watching a movie with him “today” on October 1. TenSquare3's Social Activities Breakdown instead dates Kanji / Dachiko Story to October 12; its Movies & Dolls catalogue confirms Dachiko Story is October's film but does not resolve the outing date. The new follow-up dataset preserves this as an unresolved trigger/outing-date conflict. Do not infer acceptance or completion.


## October 2011 full-calendar evidence follow-up — 2026-12-02

Added research-only `data/october-full-calendar-evidence-followup.js`. This supplement cross-references the October daily walkthrough, Japanese-guidebook-derived Golden calendar, Zoel's Vita guide body and TenSquare3's XBSX-labelled shared Golden optional-event index. It records the October 2 special invitation and separate accepted-call follow-up; October 8–13 quest-date disagreements; October 12/13 study rows; the October 15 trigger / October 16 conditional follow-up; October 16's distinct invitation systems; October 23 relationship-dependent alternatives; October 24 result-tier rewards; October 27–31 fixed festival/holiday restrictions; and October 31 Quest 53 / progression reminders.

The TenSquare3 per-link optional-event index was reviewed for October date coverage, but this supplement deliberately stores only candidate dates, sequence/condition metadata and source references. It does not reproduce hangout dialogue, scene summaries or narrative outcomes. Candidate dates are not guaranteed availability. The October datebook's Arcana-only daytime/nighttime arrays remain route candidates, not exhaustive rosters.

**Important limitations:** Neoseeker October was available through indexed excerpts but direct page retrieval was inaccessible in this pass. The Golden calendar itself says it is based on the Japanese guidebook and needs research because dates and availability can be wrong or conditional. Zoel's GameFAQs URL is PS4-listed, but its guide body identifies Vita and says much content derives from the PS2 guide. TenSquare3 is XBSX-labelled shared Golden material. No direct North American Switch capture is claimed.

The October 1 Kanji movie text versus October 12 activity-index date remains unresolved. Quest 46's October 12 repeat mention versus September 28 quest-guide availability, Quests 48–50 October 8 versus October 12, and Quests 51–52 October 9 versus October 13 remain date disagreements. October study rows on October 12 and 13 are retained separately pending per-link reconciliation. Books, job shifts, shop stock, full scooter/outing coverage and complete Social Link rank progression are not declared complete by this supplement. No 3,978-cell status was promoted or changed.


## October 2011 category cross-check: books, TV stock, jobs and rides — 2026-12-02

Added `data/october-category-crosscheck.js` as a second research-only supplement. TenSquare3's Tanaka table and the Megami Tensei Wiki agree on October 2, 9, 16 and 23 broadcast offers. TenSquare3 additionally lists October 30, which is not present in the wiki's currently indexed list, so October 30 remains single-source. The October 2 second-item label differs: TenSquare3's Tanaka resource table and daily route, plus Neoseeker's indexed excerpt, say Bread Crumbs; Megami Tensei Wiki's Tanaka table says Bait. Preserve the discrepancy rather than normalizing the item name.

The GameFAQs Vita item list dates the new bookstore acquisition Farewell to Man to October 9; this does not imply that reading an owned book is a new acquisition or establish universal no-entry for other book-related activity. Job shift candidates were derived from the independently listed weekday schedules and filtered conceptually by weather/story-slot conditions; they are not confirmed individual shifts. Day Care remains rain-restricted; stat gates, job acceptance and story restrictions remain separate. Neoseeker's indexed October sections list ride candidates on October 2, 3 and 26; retain these as candidates, not guaranteed outings or proof of invitation/acceptance/completion.

The existing October fusion forecast records are reused rather than duplicated. The Golden calendar lists forecast dates October 1, 3, 4, 5, 8, 11, 12, 16, 21, 22, 23, 25, 26 and 31; forecast effects remain conditional on their Persona/material requirements. No date/category aggregate classification changed.


## October 2011 quest and school-answer evidence audit — December 2, 2026

Added `data/october-quest-and-school-evidence-audit.js`. The October quest comparison now records individual date, prerequisite, reward and source claims for Quests 46–53. Quest 46 is explicitly available September 28 in RPG Site; Neoseeker's October 12 repeat mention is not treated as a second quest. Quests 48–50 retain October 8 versus October 12+ date claims; Quests 51–52 retain October 9 versus October 13+ claims. Quest 47 also retains an October 12/13 date difference and reward-name mismatch. Quest 52's Quest 28 versus Quest 36 prerequisite conflict remains unresolved. Quest 53 is dated October 31, while its additional Quest 43 prerequisite is source-specific.

RPG Site and VGKAMI cross-list the October 4–13 classroom answers and October 14–19 midterm answers. The GameFAQs item list identifies Farewell to Man as a 1,200-yen bookstore acquisition on October 9; that guide explicitly identifies itself as Vita, not direct Switch capture. This audit does not close October or change any of the 3,978 date/category statuses. Hangout content remains excluded.


## October Social Link, books and job evidence follow-up — 2026-12-02

| Source ID | Reference | Use and limitation |
|---|---|---|
| `hurricanehaon-vita-social-links` | [GameFAQs 100% Guide (Vita), Social Links](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links) | Adachi October candidate dates, Naoto first-day/prerequisites and selected Social Link schedule context. Explicitly Vita-labelled, not Switch capture. |
| `hurricanehaon-vita-walkthrough` | [GameFAQs 100% Guide (Vita), Walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/walkthrough) | Selected-route October rank progression, book-reading sessions and date-specific checklist references. Not an exhaustive candidate roster; explicitly Vita-labelled. |
| `megaten-part-time-jobs` | [Megami Tensei Wiki, Part-Time Jobs](https://megatenwiki.com/wiki/Part-Time_Jobs) | General Golden job weekday schedules, stat prerequisites, weather effects, Social Link associations and Pub stat-bonus mechanics. Not evidence that a specific shift was available in a save. |
| `questcompendium-part-time-jobs` | [Quest Compendium, Part-Time Jobs](https://questcompendium.com/guides/persona-4-golden/part-time-jobs/) | Secondary job overview; page reports 0/9 facts confirmed at access time, so use only as a low-confidence pointer. |

The detailed date-level classifications and unresolved issues are recorded in `data/october-social-link-books-jobs-evidence-audit.js`. Adachi candidate dates agree between the Vita Social Links guide and RPG Site. The Fortune activation remains Oct 21 (Vita guide) versus Oct 22 (Golden calendar). Farewell to Man remains Oct 9 acquisition versus an ambiguous Oct 12 walkthrough book entry. Job dates are weekday/weather candidates only, not confirmed shifts. No coverage status changed.



## October date-level reconciliation follow-up — December 2, 2026

| Source ID | Reference | Use and limitation |
|---|---|---|
| `tenSquare3-october-xbsx` | [TenSquare3 October walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/october) | Date-specific October route, rank markers, shop broadcasts, book purchase/checklist and quest references. XBSX-labelled shared Golden guide; selected route, not exhaustive or direct Switch capture. |
| `tenSquare3-books-xbsx` | [TenSquare3 Books](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books) | Book chapter counts, acquisition dates and prerequisites. XBSX-labelled shared Golden guide. |
| `megaten-farewell-to-man` | [Farewell to Man item page](https://www.megatenwiki.com/wiki/Farewell_to_Man) | Golden item page lists two chapters, ¥1,200 and Yomenaido availability from October 10; distinct from the Persona 4 October 9 row. |

The detailed transcription and reconciliation are in `data/october-date-level-reconciliation-followup.js`. Farewell to Man now has three competing sale dates: Oct 9 (Vita Item List), Oct 10 (Golden item page), and Oct 12 (TenSquare3 Books / October guide). The Golden calendar's Oct 12 bookstore stock update is not proof of first sale. Catching Bugs' selected-route completion marker on Oct 7 lacks the earlier reading session needed to account for all three chapters under the two-chapters-per-session limit. The October Social Link matrix is a candidate index only; empty cells are not proof of absence. Job dates remain conditional candidates. No coverage status changed.


## October daily walkthrough and quest/reward follow-up (Dec 2)

`data/october-walkthrough-date-audit-followup.js` adds source section references and limitations for:

- Zoel's GameFAQs Golden guide, PM7 October daily chronology (lines 4677–5049). Although its page is PS4-listed, its body identifies it as a Vita guide and says much content derives from a PS2 guide.
- Hurricanehaon's GameFAQs 100% Guide (Vita), October route (lines 5740–6393). This is explicitly Vita-labelled and records a selected route, not an exhaustive event roster.
- Megami Tensei Wiki Golden calendar, October schedule, availability, points/stats and fusion forecast tables (lines 746–872); the page warns that its Japanese guidebook-derived dates and availability can be wrong or conditional.
- RPG Site Quest guide, Quests 46–53 (lines 235–283); TenSquare3 XBSX-labelled costume table; Vita costume checklist; RPG Site costume guide.

The added quest date conflicts are Q48–50: RPG Site Oct 8 versus Zoel/Hurricanehaon route and Golden calendar Oct 12; Q51–52: RPG Site Oct 9 versus Zoel/Hurricanehaon route and Golden calendar Oct 13. Quest 46's Part 2/Part 3 label/date chain remains unresolved. Q53 is listed for Oct 31, requires Q52 and rewards 3 Super Sonic. RPG Site also identifies a mutually exclusive Power Castle item-drop condition between Q47 (Power Rocks) and Q51 (Fine Coal). Preserve this as an acquisition-state constraint.

Additional conflicts: Fortune's Oct 21 flag/prerequisites versus Oct 22 Golden-calendar unlock and selected-route Rank 1; male Gekkou Uniform Oct 20 (TenSquare3) versus Oct 24 (Zoel/Vita checklist). Exam rewards are conditional on actual placement and NPC interaction. No direct North American Switch capture is established by these sources.


## October Tanaka, books and optional-activity metadata (Dec 2)

Added `data/october-shop-book-optional-metadata-followup.js` with source sections:

- TenSquare3 Tanaka's Amazing Commodities: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities — October offers lines 298–327; mechanics lines 184–188. XBSX-labelled shared Golden guide.
- Megami Tensei Wiki Tanaka's Amazing Commodities: https://megatenwiki.com/wiki/Tanaka%27s_Shady_Commodities — Golden table lines 70–82. Lists Oct 2/9/16/23, omits Oct 30.
- TenSquare3 Books: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books — Catching Bugs and Home Gardening date-order rows lines 214–221; Who Am I? and Farewell to Man lines 249–260. XBSX-labelled shared Golden guide.
- Megami Tensei Wiki Catching Bugs: https://www.megatenwiki.com/wiki/Catching_Bugs — confirms 3 chapters, ¥1,800 and June 11 bookstore start.
- TenSquare3 Optional Events: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses — Magician October rows lines 318–340; Priestess October rows lines 512–538. Activity rows are recorded as metadata only.
- TenSquare3 October: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/october — Oct 2 lines 211–227; Oct 12 lines 442–465; Oct 13 lines 476–515.

Preserve Oct 2 Tanaka bundle label discrepancy (Bread Crumbs in both TenSquare3 tables versus Bait in the Megami Tensei Wiki table). Oct 30 Tanaka offers remain single-source. Farewell to Man's Oct 12 date is repeated in both TenSquare3 Books table orderings but does not resolve Oct 9 Vita or Oct 10 Golden item-page claims. The Oct 12 versus Oct 13 study date/roster conflict is preserved. No ordinary shop inventory snapshot or direct North American Switch observation was found in this batch.


## October Social Link matrix and ordinary-shop follow-up (Dec 3)

Added `data/october-social-shop-matrix-followup.js`.

- Megami Tensei Wiki, Calendar in Persona 4 Golden: https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden — October schedule lines 746–796; availability matrix lines 797–830; points/stats lines 831–851. The page warns that its Japanese guidebook-derived dates may be inaccurate and availability depends on accepted jobs and dungeon clear.
- Hurricanehaon, Persona 4 Golden 100% Guide (Vita), Social Links: https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links — Fortune activation and schedule lines 1791–1829; first day Oct 21, Courage Heroic and Knowledge Sage prerequisites.
- Hurricanehaon, Persona 4 Golden 100% Guide (Vita), Activities: https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities — Books lines 461–500; Tanaka lines 655–677; Daidara catalogue lines 678–922; Shiroku Store/Pub lines 922–975; jobs lines 1055–1100. The listed Shiroku Store unlock dates end Aug 13. Daidara stock is material-sale-dependent; Pub trades are gem-dependent.
- TenSquare3, October walkthrough: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/october — Oct 8–13 daily evidence lines 358–515; XBSX-labelled shared Golden guide.
- TenSquare3, Social Links Rank Up Events: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses — weekday, weather and story restrictions; shared Golden reference.

Preserve Oct 21/22 Fortune activation discrepancy, Oct 12/13 study marker/roster differences, and conditional phone/ride footnotes. No direct North American Switch capture is established by these sources.


## October per-Social-Link optional-event candidate follow-up (Dec 2)

Added `data/october-optional-event-candidate-followup.js` as a research-only positive-candidate index from TenSquare3's XBSX-labelled shared Golden reference. Source: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses. October table ranges: Magician 318–340; Priestess 512–538; Emperor 680–698; Lovers 851–876; Chariot 1049–1069; Fortune 1187–1192; Strength/Football 1330–1340; Strength/Basketball 1447–1457; Hanged Man 1543–1555; Moon 1646–1655; Sun/Music 1758–1770; Sun/Drama 1870–1880.

The file records date candidates, sequence A/B dependencies, route alternatives and explicit rank/relationship conditions only. It does not reproduce response text, scenes or character actions. The optional-event index is positive-only and non-exhaustive; missing rows are unknown, not negative evidence. These evening events are not ordinary daytime rank-up candidates. Phone-call bonus rows conditioned on accepting an invitation are not the original trigger, receipt, acceptance itself or proof of completion. Preserve the separate October calendar markers and the October 12/13 study discrepancy. No coverage-ledger status or aggregate total changed; October remains open. No direct North American Switch capture is established.


## October Social Link weekly availability rule cross-check (Dec 2)

Added `data/october-rank-up-schedule-rules-followup.js` from TenSquare3's XBSX-labelled shared Golden guide, Social Links: Rank Up Events, Social Link Availability table (https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses, lines 249–291). The table gives general weekday, rain, investigation and exam-week rules for Magician, Priestess, Emperor, Lovers, Chariot, Fortune, Strength, Hanged Man, Moon and Sun; Hierophant and Justice have no fixed weekly schedule; Jester's time slot depends on rank and its dates vary by month. The source notes that some links can appear outside usual schedules at particular story/year points.

The new file records only these general rules and the distinction from the Japanese-guidebook-derived Golden calendar matrix. It does not generate guaranteed daily appointments, resolve the exact boundary of the Strength/Sun pre-exam restriction, or treat calendar blanks as negative evidence. No coverage classification or aggregate total changed; October remains open. No direct North American Switch capture is established.


## October ordinary Social Link date overlay (Dec 3)

Added `data/october-ordinary-rankup-date-overlay.js`.

- TenSquare3, Social Links: Rank Up Events: Base Values and Responses: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses — Social Link Availability table, lines 249–291. XBSX-labelled shared Golden reference, not direct Switch capture. Provides weekday, rain, investigation and exam-week rules; notes story/year exceptions.
- Megami Tensei Wiki, Calendar in Persona 4 Golden: https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden — October schedule lines 746–796 and availability matrix lines 797–830. Japanese complete-guidebook-derived; page warns of date discrepancies and conditional availability. Existing `data/october-november-calendar.js` supplies the date weather triplets used here; the overlay uses the middle/daytime weather period for daytime Social Link checks.
- Neoseeker, October walkthrough: https://www.neoseeker.com/p4golden/October — the existing October/November calendar's day/night Arcana arrays are retained as a separate selected-route comparison, not an exhaustive roster.

The overlay intersects weekday and weather rules with the October investigation window and midterm block. The investigation exclusion is applied only to the six Social Links explicitly named by the TenSquare3 table. Fortune remains rain-available; Sun has no separate rain restriction in that table. Strength/Sun's "week before exams" restriction has no defined boundary in the source; Oct 7–13 is a provisional working interpretation. Oct 20's selected-route daytime candidates conflict with the exam-block filter and remain recorded. No coverage cell or aggregate total changed; October remains open.


## October exam-date correction and phone invitation state chains (Dec 3)

Added `data/october-phone-invitation-state-crosscheck.js` and corrected `data/october-ordinary-rankup-date-overlay.js`.

- Privespa, Persona 4 Golden Chapter 8 calendar: https://privespa.org/p4g/story/10061120.html — Oct 6–31 daily chronology. Oct 16 phone invitation at lines 164–184; Oct 23 phone invitation at lines 241–257; Oct 31 phone invitation at lines 375–391. Oct 14–15 and Oct 17–20 are the midterm dates; Oct 16 is not an exam day. Oct 20 has an after-school free-action slot and a separate occupied evening.
- Megami Tensei Wiki, Calendar in Persona 4 Golden: https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden — October matrix and Oct 23 Phone/Ride footnotes. The conditional caller depends on Chie's rank; the Rise phone type remains unresolved between Phone1 and Phone2.
- TenSquare3, Social Links Optional Events: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses — Oct 2/16 conditional phone-call bonus rows and Oct 23 Phone Call (Social Link Event). XBSX-labelled shared Golden reference, not direct Switch capture.

The phone-state dataset keeps trigger, receipt, acceptance, activity availability and completion separate. Oct 2's phone-call bonus row is conditioned on accepting an earlier Chie invitation and does not identify that invitation's trigger. Oct 16's Yosuke call and Oct 23's Chie/Rise branches are not ordinary rank-up or optional evening-event candidates. Oct 31 is a conditional costume invitation, not a rank-up. No coverage status changed.


## October Tanaka broadcast-date conflict update (Dec 3)

Added `data/october-tanaka-date-conflict-followup.js`.

- TenSquare3, Tanaka's Amazing Commodities: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities — lists the matching bundles on Oct 30; XBSX-labelled shared Golden guide.
- Megami Tensei Wiki Fandom, Tanaka's Amazing Commodities: https://megamitensei.fandom.com/wiki/Tanaka%27s_Amazing_Commodities — search-indexed result lists the bundles on Oct 30; direct page retrieval unavailable.
- Guias y Juegos, Tanaka schedule: https://guiasyjuegos.com/complete-el-calendario-de-productos-de-amazing-commodities-de-tanaka-para-persona-4-golden/ — indexed Spanish-language result lists the bundles on Oct 30; source relationship not established.
- Game8, Tanaka item list: https://game8.jp/p4/787642 — lists the same bundles as starting Oct 31, while its mechanics section says the broadcast is normally available on Sundays.
- Game8, October schedule: https://game8.jp/p4/784988 — lists Tanaka TV Shopping on Oct 31, the compensatory holiday.
- AppMedia, October schedule: https://appmedia.jp/p4g/76402300 — indexed result lists the same bundles on Oct 31; direct page retrieval unavailable.
- TenSquare3, Loot/Materials: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/loot-materials — independently lists Ryugu Stone with the Oct 31 price/date inside the same guide; not independent from TenSquare3's Tanaka table.

The two bundles and prices agree; the broadcast/offer date does not. Preserve Oct 30 and Oct 31 as competing claims. This supersedes the prior statement that Oct 30 was single-source. Do not duplicate the bundle pair as two separate broadcasts and do not select a Switch date. No coverage status changed.


## October movie invitation and book-session follow-up (Dec 3)

Added `data/october-movie-book-session-followup.js`.

- Neoseeker October walkthrough: https://www.neoseeker.com/p4golden/October — indexed October 1 excerpt lists a Kanji movie-text invitation candidate. Direct page retrieval remains unavailable; platform is unspecified.
- TenSquare3 Movies & Dolls: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/movies-and-dolls — directly accessible XBSX-labelled shared Golden reference. Lists the October movie and Kanji as its favourite, but only gives monthly availability, not the October 1 trigger date.
- TenSquare3 Social Links Optional Events: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses — the October 12 row in the inspected index is Study, not a movie outing. Do not reinterpret it as the movie activity.
- Privespa October chronology: https://privespa.org/p4g/story/10061120.html — October 12 new-release chronology supports a Farewell to Man bookstore date.
- GameFAQs Vita Item List: https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list — October 9 Farewell to Man acquisition claim; supplementary Vita evidence.
- Megami Tensei Wiki Farewell to Man: https://www.megatenwiki.com/wiki/Farewell_to_Man — Golden bookstore availability begins October 10.
- TenSquare3 Books: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books — both Date Order and Sofa Order list Farewell to Man on October 12; shared Golden guide, not direct Switch capture.
- TenSquare3 Books and Megami Tensei Wiki Catching Bugs: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books and https://www.megatenwiki.com/wiki/Catching_Bugs — Catching Bugs has three chapters. The October 7 Vita selected-route completion marker does not establish its full chapter-session chronology; with Hyperspeed Reading, at least two sessions are needed.

The movie trigger remains an October 1 single-route candidate; receipt, acceptance and completion are not established. The apparent October 1 versus October 12 discrepancy is not a conflict between two established movie dates: the inspected October 12 activity-index row is Study, while the movie catalogue is monthly-only. Preserve the distinction and do not invent an October 12 movie outing. Farewell to Man remains disputed Oct 9/10/12; Catching Bugs session chronology remains incomplete. No direct North American Switch capture, coverage-cell reclassification or aggregate change.


## October 13-category month closure audit — 2026-12-03

Added `data/october-13-category-month-closure-audit.js`. It records a date-by-date review of all 31 October dates across all 13 established calendar-coverage categories (403 reviewed date/category cells). This closes the October month-level reconciliation pass; it does not mean every conditional candidate is guaranteed, every source conflict is resolved, or direct North American Switch capture exists. No coverage-ledger classifications or aggregate totals changed.

Additional evidence used:
- Privespa, October 6–November 20 chronology: https://privespa.org/p4g/story/10061120.html — Japanese Golden chronology. Relevant October 1–2, 16, 23 and 31 invitation timing; Oct 12/13 book/quest/costume/stock markers; midterm dates; Oct 20 after-school slot; Oct 24–29 fridge window; Oct 29–30 festival restrictions and Oct 31 costume branch. Supplementary guide, not direct Switch capture.
- Quest Compendium, Part-Time Jobs: https://questcompendium.com/guides/persona-4-golden/part-time-jobs/ — weekday and slot summaries; page states its facts are not yet source-confirmed, so use only as secondary schedule context.
- RPG Site, Part-Time Jobs: https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards — weekday patterns, weather restrictions and job stat gates; cross-checks existing schedule candidates.
- RPG Site, Books: https://www.rpgsite.net/feature/9851-persona-4-golden-books-how-to-get-every-book-for-the-compulsive-reader-achievement — Farewell to Man Golden availability is listed October 12; reinforces one side of the preserved Oct 9/10/12 conflict.
- GameFAQs Costume Guide (Vita): https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65828/month-by-month-checklist — costume checklist dates including Junes Coveralls/Neo Featherman Oct 12, Male Gekkou Uniform Oct 24–Nov 7 (or Dec 8–24), festival costume/towel Oct 30 and Halloween costume Oct 31. Earliest-date checklist is supplementary Vita evidence, not direct Switch capture.
- Game8 Tanaka list: https://game8.jp/p4/787642 and October schedule: https://game8.jp/p4/784988 — Japanese Golden sources list the same Tanaka bundle pair on Oct 31.
- AppMedia October schedule: https://appmedia.jp/p4g/76402300 — indexed Oct 31 Tanaka bundle listing; direct retrieval was unavailable in the reviewed session.

Correction/clarification to the earlier movie discrepancy summary: TenSquare3's **per-Social-Link Optional Events** index labels an Oct 12 Study row; its separate **Social Activities Breakdown / Movies** index lists a Kanji movie outing candidate on Oct 12. Neoseeker's indexed Oct 1 section lists a Kanji movie-text trigger candidate. These are separate source tables and potentially separate trigger/activity states; retain both dates and source claims without asserting a confirmed chain or deleting the Oct 12 movie candidate.

Correction to the earlier Tanaka confidence note: Oct 30 is not merely single-source. TenSquare3 and other indexed Tanaka tables list Oct 30; Game8 and AppMedia list the matching pair on Oct 31. Preserve Oct 30/31 as competing broadcast/offer dates for one bundle pair; never duplicate the bundles.


## November–December 2011 month closure audits — 2026-12-03

Added:
- `data/november-13-category-month-closure-audit.js` — 30 dates × 13 categories = 390 reviewed date/category cells.
- `data/december-13-category-month-closure-audit.js` — 31 calendar labels × 13 categories = 403 reviewed cells. December 27–30 are explicit fixed skips (52 cells not applicable); the route-inclusive December subset is 27 dates / 351 cells.

Evidence used and limits:
- [Megami Tensei Wiki — Golden Calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden): November/December date schedule, weather, activity slots, Nanako visit series, quest/shop markers, exams and December route restrictions. It is Japanese guidebook-derived; the page itself warns that date/availability entries may be wrong or conditional.
- [TenSquare3 — November walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/november) and [December walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/december): detailed selected-route chronology. XBSX-labelled shared Golden references, not direct Switch capture.
- [TenSquare3 — Social Links Optional Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses): per-link evening-hangout, Day invite, Study and phone-call candidate dates and sequence/rank conditions. All optional hangout material remains metadata-only.
- [TenSquare3 — Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown): separate Day Off Invite and optional outing index; seasonal December invitations are kept separate.
- [TenSquare3 — Tanaka's Amazing Commodities](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities) and [Megami Tensei Wiki — Tanaka](https://www.megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities): dated November offer bundles; the complete consulted tables contain no December offer row. This is not a daily ordinary-stock inventory.
- [TenSquare3 — Books](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books): complete 32-book acquisition chronology; final dated acquisition is November 1. No new December acquisition is listed, but reading books already owned remains possible.
- [TenSquare3 — Costumes](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/costumes) and [GameFAQs Vita month-by-month checklist](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65828/month-by-month-checklist): costume dates. The checklist is Vita evidence and remains supplementary, not direct Switch capture.
- [PlayStationTrophies — Key Dates](https://www.playstationtrophies.org/game/persona-4-golden-ps4/guide/persona-4-golden-key-dates-list.html): Adachi Nov1 checkpoint, Nanako rescue window, Nov22–24 visit start dates, exam period and December rank/deadline summary. PS4 guide, supplementary Golden evidence.
- [Megami Tensei Wiki — Adachi gameplay reference](https://www.megatenwiki.com/wiki/Gameplay%3ATohru_Adachi): Adachi Jester availability and Nov1 Rank 6 checkpoint.
- [ibunroku — P4G Game Calendar](https://www.ibunroku.com/p4g/calendar): 732-day community date/calendar reference; used as a secondary cross-check, not direct Switch capture.
- [Neoseeker — November](https://www.neoseeker.com/p4golden/November) and [December](https://www.neoseeker.com/p4golden/December): indexed day-by-day excerpts; direct page retrieval was blocked, so candidate rosters remain indexed/unverified.
- [Quest Compendium — December Magatsu Mandala](https://questcompendium.com/guides/persona-4-golden/december-magatsu-mandala/): conservative Dec22 Christmas-event cutoff versus Dec24 hard deadline; partially checked supplementary reference.
- [ArcanaFuse — P4G Missables](https://arcanafuse.com/p4-golden/guides/missables/): supplementary deadline checklist; the possible Quest53 mid-November cutoff is explicitly treated as speculation, not a confirmed cutoff.

### November reconciliation findings

- Adachi's Jester Rank 6 checkpoint is listed for November 1; finish earlier rather than relying on the final date.
- Quest 54 first availability remains Nov1 (Golden Calendar/Zoel/RPG Site) versus Nov3 (Neoseeker), with GameFAQs Activities marking Nov6? uncertain. Quest53's Nov7 Neoseeker mention remains distinct from the Oct31 first-availability claim.
- Quests 30, 35, 36, 43 and 52 should be completed by the end of Nov16; Nov17 is the cutoff boundary in some sources. Quest53's inclusion is speculative.
- Quest55 prerequisite Q42 versus Q47; Quest56 Q1 versus Q2; Quest58 Q19 versus Q33; Quest57 Assault Signal versus Fire Signal.
- November 22 has separate records for a room-entry trigger, a Strength phone call and a Yosuke Day invite. November 23 and 24 have separate Chie and Rise Day invite rows. The Nanako visit series has further candidates Nov25–27.
- The optional-events index has evening-hangout candidates on Nov1,2,3,7,8,9,10,12,13,14,15,16,17,21,22,23,24,25,26,27. Previous-event, rank and romance conditions remain source-attached; no scene content is recorded.
- November's 15 fusion forecast rows match between the Golden Calendar and TenSquare3; the same 15 other dates are omitted from both tables. Nov13 and Nov20 have shared weekday-label errors in those tables (both are Sundays).

### December reconciliation findings

- Dec1–3 are the fourth-term exam sequence; Dec3 is also a consequential save/route checkpoint. Dec5–7 are investigation/story-occupied; Dec8 is the results day and earliest Magatsu Inaba access.
- Dec9–23 ordinary free-time slots are conditional on not having cleared Magatsu Inaba. Clearing early skips a variable remainder of those dates.
- Keep the Dec22 conservative Christmas-event cutoff, Dec23 optional-route requirement deadline, and Dec24 absolute dungeon deadline distinct. The early-clear destination is source-disputed Dec23 versus Dec24.
- The optional-events index has per-link evening-hangout candidates on Dec8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23. Previous-event and rank/relationship gates remain metadata-only.
- Dec23 seasonal date invitations are not phone calls or ordinary Day Off Invites. Dec24/25 seasonal events, Dec26 story transition, Dec27–30 fixed skip and Dec31 New Year's event are not ordinary free-time slots.
- December has 11 shared positive fusion forecast dates. The remaining route-inclusive December dates are source-scoped no-entry rows.
- The 32-book index has no December acquisition; no Tanaka offer is listed for December in the complete consulted table. This does not mean ordinary shop inventory is empty.
- Costume checklist evidence includes Girls' Yaso Outfit Dec24, Christmas outfit Dec25, Midwinter outfit Dec31 and Male Gekkou Uniform Dec8–24 window; the checklist is Vita-labelled supplementary evidence.

No direct North American Switch date-by-date capture is claimed. No central coverage classifications or aggregate totals changed.


## January 2012 month closure — 2026-12-03

Added `data/january-13-category-month-closure-audit.js`, reusing the existing late-calendar date/category index and the January optional-event and outing supplements. All 31 labels are reviewed across 13 categories (403 cells): 28 route-inclusive dates (364 cells) plus 3 fixed skipped labels (39 cells). January 5, 7 and 8 are not treated as ordinary no-entry dates. The audit reuses existing source IDs; no duplicate source registry entries were introduced.

Key January source distinctions:
- The [Megami Tensei Wiki Golden Calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) says January 2 allows movement during New Year greetings but restricts actions; January 9 is the last winter-break day; ordinary schedule and dated markers resume January 10. Its page explicitly warns that its Japanese guidebook-derived dates/availability may be inaccurate or conditional.
- [TenSquare3's January walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/january) is XBSX-labelled shared Golden evidence. It places the accessible Tanaka programme on January 10; the separate [Tanaka resource table](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities) lists the same pair on January 8, a fixed skipped label. Keep one bundle pair and two competing date claims.
- The [TenSquare3 optional-event table](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses) preserves per-link January evening sequences, rank/relationship conditions and the January 28–29 Nanako homework states. It is not an exhaustive Switch roster.
- January 14/21 Yukiko outing completion is separately timestamped in PS4 gameplay; January 30 Naoto/Obatar and January 31 Rise outing records retain selected-route/Vita corroboration and unresolved invitation stages. A separate Steam route disagrees on the January 30 movie character/date.
- Quest Compendium job data remains unchecked. Dated job shifts are conditional candidates, not confirmed availability.

The complete 32-book index lists no new January book acquisition; this does not mean reading owned books is unavailable. January selected-route reading sessions are not treated as an exhaustive Switch schedule. Ordinary daily shop inventory is not established by Tanaka-only data. No central coverage status or aggregate total changed.

The TenSquare3 per-link Optional Events table's January positive evening-hangout union contains 21 dates: January 10–21 except January 22, and January 23–31. The per-character/route rows, previous-event sequencing, rank gates and relationship variants remain in `data/late-calendar-evening-hangouts.js`. This union is not an exhaustive availability roster and is distinct from the Japanese-guidebook-derived Golden Calendar's Arcana night-availability matrix.


## February and March month-level closure evidence — 2026-12-03

The February 1–15 / March 19–20 closure reuses the month-scoped sources above and preserves these additional references and limitations:

- [Neoseeker February](https://www.neoseeker.com/p4golden/February): indexed Golden walkthrough. Places the Valentine's relationship text on February 13, describes the February 11–12 ski trip, February 13 conditional Hollow Forest access and February 15 transition to March 19. Direct Switch capture is not established.
- [TenSquare3 February](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/february): XBSX-labelled shared Golden walkthrough. Places Valentine's date invitations in the early morning of February 14, with exam results the same day; includes dated optional-event and job examples. Not direct Switch capture.
- [Zoel / GameFAQs Golden guide](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387): page is listed under PS4, but the guide body identifies itself as Vita-authored. It places Valentine's invitations on February 14 and records the January 2 Velvet Room prerequisite for the optional Hollow Forest route.
- [Quest Compendium — Marie](https://questcompendium.com/guides/persona-4-golden/marie/): cross-platform reference for Aeon Rank 10 and the January 2 Margaret interaction. Its wording says Rank 10 before the December dungeon/boss; retain that source-specific wording rather than translating it into a new February deadline.
- [ArcanaFuse — Missables](https://arcanafuse.com/p4-golden/guides/missables/): cross-platform summary of Marie's Aeon prerequisite and Valentine's eligibility/selection rules; not Switch capture.
- [Neoseeker March](https://www.neoseeker.com/p4golden/March): indexed Golden walkthrough identifying March 19 packing and March 20 farewell day.
- [ibunroku Game Calendar](https://www.ibunroku.com/p4g/calendar): cross-platform date schedule, including the February 11–15 and March 19–20 date sequence.

The February 13/14 Valentine's invitation timing remains a source conflict. Do not conflate trigger, receipt, relationship eligibility, acceptance, event availability or completion. The Japanese-guidebook-derived Golden Calendar warns that dates/availability may be incorrect or conditional; TenSquare3 is XBSX-labelled; Zoel is Vita-authored despite the PS4 listing; Neoseeker entries are indexed excerpts. No direct North American Switch date-by-date capture is claimed.


## April 2011 first-pass date/category reconciliation — 2026-12-03

| Source ID | Reference | Use and limitation |
|---|---|---|
| Existing `megaten-golden-calendar` | [Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) | April schedule, weather, activity slots, Social Link availability matrix and dated shop/event anchors. The page explicitly warns that the Japanese-guidebook-derived dates may be wrong and availability conditional. |
| Supplementary April chronology | [Privespa April 18–29 schedule](https://privespa.org/p4g/story/04180429.html); [GameWith April schedule](https://gamewith.jp/persona4/538211) | Used only to compare date/slot availability and selected-route activity; neither is treated as a complete optional-event roster or direct Switch observation. |


## April 2011 candidate and acquisition follow-up — 2026-12-03

- **Neoseeker — Persona 4 Golden April walkthrough:** https://www.neoseeker.com/p4golden/April  
  Search-indexed daily sections were available for April 18–29, including daytime/nighttime candidate pools and the April 24 Strength invitation. Direct page retrieval remains blocked in this research session. Treat candidate lists as that guide's route-specific roster, not exhaustive Switch availability.
- **SAMURAI GAMERS — Persona 4 Golden April walkthrough:** https://samurai-gamers.com/persona-4-golden/p4g-april-walkthrough/  
  Directly inspected. Cross-checks date/weather summaries, daily story and Social Link anchors, classroom answers, cooking, forecasts and the April 29 deadline. It is a selected monthly summary, not an exhaustive candidate roster.
- **TenSquare3 — Daily Fusion Forecast:** https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-fusion-forecast  
  XBSX-labelled shared Golden reference. Its April 18–29 forecast dates/effects agree with the Japanese-guide-derived Golden Calendar and SAMURAI GAMERS. Not direct North American Switch capture.
- **TenSquare3 — Social Links Optional Events:** https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses  
  XBSX-labelled shared Golden per-link event index. Used only for optional-event date, route, sequence and rank/relationship metadata; no event narrative is recorded.
- **GameFAQs — Activities (Vita):** https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities  
  Explicitly Vita-labelled. Supplementary item/job/forecast evidence only. Its April forecast wording ("Ghoul or Orobas" and "Cu Sith or Orobas") and April 23 Pub Dishwasher date conflict with Golden-specific references; do not silently transfer these claims to Switch.
- **Megami Tensei Wiki — Shiroku Store / Pub:** https://megatenwiki.com/wiki/Shiroku_Pub  
  Golden-specific stock and jewel-exchange availability tables. Stock availability is not evidence of purchase or sufficient exchange materials.
- **Megami Tensei Wiki — Central Shopping District / Yomenaido Bookstore:** https://megatenwiki.com/wiki/Yomenaido_Bookstore  
  Golden-specific bookstore additions from April 20: Expert Study Methods, Beginner Fishing and The Lovely Man. Availability does not imply purchase.
- **Quest Compendium — Part-Time Jobs:** https://questcompendium.com/guides/persona-4-golden/part-time-jobs/  
  Current guide page states that job applications open April 23 and describes at-home jobs and Daycare Assistant weekday/weather rules. The page itself reports 0/9 facts confirmed against sources and says the rest are being checked; use only as supplementary cross-check, not sole authority.

April 25 correction: the Golden Calendar's availability matrix marks Strength at Night; Neoseeker lists Kou/Daisuke as night candidates. The prior early-hangout date audit has been corrected from a matrix discrepancy to time-slot support. The exact optional event remains metadata-only and unverified.


## June 2011 monthly closure — 2026-12-03

June 1–30 is now closed for current month-level research purposes under `MONTHLY_RESEARCH_WORKFLOW.md`. The month audit is `data/june-13-category-month-closure-audit.js`: 30 route-inclusive dates × 13 categories = **390 reviewed cells**, zero applicable `not_researched` cells. The existing June candidate-matrix totals remain unchanged: 0 not researched, 29 indexed/unverified, 265 verified no-entry, 19 source conflicts, 35 source-cross-checked, 39 conditional and 3 save-dependent. This is not a claim that every fact is verified or that every candidate appears on every Switch save.

### Category closure and limitations

- **Study opportunities:** no character-specific Study marker appears in the June Golden Calendar availability matrix. This does not rule out ordinary solo study on otherwise available evenings.
- **Optional evening hangouts:** the per-link index and Social Activities Breakdown have seven shared candidate dates, nine additional per-link dates omitted by the breakdown, and fourteen dates absent from both. Metadata only; XBSX-labelled supplementary evidence.
- **Phone invitations:** June 11 (Zoel Vita) versus June 12 (Golden Calendar Phone 1) remains a trigger-date conflict. The June 12 outing is a separate conditional event.
- **Special Day Off Invites:** no June row appears in the consulted Social Activities Breakdown; source-scoped no-entry.
- **Invitation conditions:** trigger, receipt, acceptance and next-day availability remain separate for the Yukiko invitation.
- **Other optional outings:** June 12 only, save-dependent on the accepted invitation; not a Day Off Invite.
- **Missables:** June 4 Kanji rescue deadline; June 11/12 invitation timing and acceptance; June 17 stat-gated campout options. No hangout scene content is included.
- **Classroom/cooking:** June 8, 12, 13, 15, 20, 27, 29 and 30 are positive dates; canonical answer/cooking payloads remain in their existing owners.
- **Books:** June 11 (Forever Macho, 100 Ghost Stories, Catching Bugs) and June 28 (Short on Cash, Expert Fishing) are the dated bookstore restocks. Reading and conditional book rewards are separate.
- **Fusion forecasts:** positive forecast dates are retained; June 27 Jester versus Hunger remains an irreducible source conflict pending in-game Switch confirmation.
- **Date-specific walkthrough references:** all 30 date sections investigated; 27 remain indexed/unverified because Neoseeker direct retrieval is blocked, and June 11/12/27 remain source-conflicted.
- **Shop stock:** June 6/10 Shiroku Pub item-level uncertainty, June 11/19 Croco Fur dates and gates, and June 26 Tanaka price/label conflict remain explicit. Weekly TV continuation is not a new offer.
- **Job shifts:** all 30 date rows are conditional on weekday, weather, stat, story slot, job acceptance and save state. Pub Dishwasher gate/pay disagreement remains localized.

Ordinary Social Link candidate lists were compared with the selected-route GameFAQs XBSX guide, Zoel Vita walkthrough, SAMURAI GAMERS and the guidebook-derived Golden Calendar. Kou/Basketball versus Daisuke/Soccer and Ayane/Music versus Yumi/Drama remain alternatives. The candidate roster is not direct Switch observation or an exhaustive guarantee.

### Source references and platform labels

- [GameFAQs TenSquare3 June walkthrough](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/81937/june) — page is Switch-listed but the guide heading identifies XBSX; treat as supplementary selected-route evidence.
- [GameFAQs TenSquare3 Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown) — XBSX-labelled supplementary index for optional hangouts and Day Off Invites.
- [Megami Tensei Wiki Golden Calendar](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) — Japanese guidebook-derived; its own page warns of date discrepancies and job/dungeon-state conditions.
- [Neoseeker June walkthrough](https://www.neoseeker.com/p4golden/June) — indexed date excerpts available; direct page retrieval blocked.
- [SAMURAI GAMERS June walkthrough](https://samurai-gamers.com/persona-4-golden/p4g-june-walkthrough/) — supplementary date/forecast reference.
- [Quest Compendium Part-Time Jobs](https://questcompendium.com/guides/persona-4-golden/part-time-jobs/) and [RPG Site Part-Time Jobs](https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards) — cross-check weekday, weather and stat gates; not date-specific proof of a shift on every June day.

The June closure is evidence-limited, not universally verified. No aggregate totals were changed by this closure record. July is the next eligible month; no July research is included in this closure.


### June item acquisitions and non-shop rewards — correction

The item-state audit distinguishes availability, acquisition, purchase, receipt and use. The optional Steamy Bathhouse boss Intolerant Officer is available after June 7; defeating it and examining the stage yields Kanji's Iron Plate, but this is not a one-day missable. June 11 and June 28 bookstore additions remain dated stock, not purchase records. June 13 summer clothing is kept separate from Croco Fur. June 19 Croco Fur item dates/gates remain disputed against the June 11 Vita checklist claims. Kingpin Duster is a Fox reward available from June 21 after the Kung Fu Costume has been obtained; later good-mood Fox dates remain usable if it is not collected immediately. June 25 Wall Paprika and Barrier Corn stock distinguishes seed purchase from planting and harvest. June 26 Tanaka's offer retains the ¥3,980 / ¥3,900 conflict and the Vita "Purified Salt" versus other-source "Purifying Salt" label difference. Existing quest and item catalogues remain canonical; no purchase or receipt is inferred.

Sources: [Megami Tensei Wiki TV World](https://megatenwiki.com/wiki/TV_World), [Quest Compendium — June Bathhouse](https://questcompendium.com/guides/persona-4-golden/june-bathhouse/), [GameFAQs TenSquare3 June walkthrough](https://gamefaqs.gamespot.com/switch/371758-persona-4-golden/faqs/81937/june) (XBSX-labelled guide), [GameFAQs Zoel Item List](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list) (Vita), [GameFAQs TenSquare3 Costumes](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/costumes) (XBSX-labelled).


## 2026-12-03 — July 2011 full-month closure

July's canonical closure record is `data/july-13-category-month-closure-audit.js`. The complete date universe is 31 dates × 13 categories = **403 applicable cells**. All 403 cells now have explicit classifications; **0 applicable `not_researched` cells remain**.

| Status | July cells |
|---|---:|
| Not researched | **0** |
| Indexed/unverified | 35 |
| Verified source-scoped no-entry | 235 |
| Source conflict | 18 |
| Source cross-checked | 69 |
| Conditional | 45 |
| Save-dependent | 1 |
| **Total** | **403** |

### Thirteen-category closure

- **Study opportunities:** 24 source-scoped no-special-study dates, five cross-checked candidates, July 16 conflict and July 17 conditional group study. Ordinary solo study remains separate.
- **Optional evening hangouts:** 15 cross-checked, five conflicts (July 11, 12, 16, 28, 29), 11 source-scoped no-entry dates. Scene content is not recorded.
- **Phone invitations:** July 2 and July 15 conflicts; 29 source-scoped no-entry dates. Trigger, receipt, acceptance and availability remain separate.
- **Day-off invitations:** July 3 conflict, July 17 conditional invitation event, 29 source-scoped no-entry dates.
- **Invitation triggers:** July 1 conditional; July 2, 3 and 15 conflicts; 27 source-scoped no-entry dates.
- **Optional outings:** July 9 cross-checked, July 16 indexed, July 12/26/27/28 conflicts, 25 source-scoped no-entry dates.
- **Missables:** July 9 rescue deadline cross-checked; July 15 trigger and July 17 Poly-land conditional; July 18 exam preparation save-dependent; July 26 doll window conflict. The doll is not called a confirmed permanent missable.
- **Classroom/cooking:** 12 cross-checked dates and 19 source-scoped no-entry dates, including the July 19–23 exam sequence and July 25 results/reward conditions.
- **Books:** July 3 Guide to Pests conditional quest reward, July 15 bookstore restock cross-checked, July 17 Poly-land conditional, 28 no-new-stock dates. July 2 purchases of June 28 stock are not a July restock.
- **Fusion forecasts:** 12 cross-checked, July 1 indexed/unverified, July 18 terminology conflict and 17 source-scoped no-forecast dates.
- **Date-specific walkthrough references:** all 31 sections investigated; July 1–16 cross-checked against LUDO, July 17–31 remain indexed/unverified due source access and non-exhaustive selected-route corroboration.
- **Shop stock:** six cross-checked dates, seven conditional Tanaka continuations and 18 indexed/unverified dates. Daily guides do not itemize every shop's inventory; omissions are not promoted to no-entry.
- **Job shifts:** all 31 dates are conditional candidates with weekday, weather, stat, job acceptance and story-slot conditions. Pub Dishwasher gate/pay conflict is localized within that job, not propagated to every date.

### Additional item and source reconciliations

Quest 27 (July 12), Quest 34 (July 3), Quest 35 (July 13), Quest 37 (July 16) and Quest 38 (July 24/25 conflict) have separate unlock, prerequisite, item/drop, hand-in and reward states. July 15 bookstore stock, July 24 Scapegoat Eggplant/Eggplant Seedling, July 25 exam rewards, July 26 Jack Frost Doll rotation and all five Tanaka offer windows are recorded without inferring player purchase or receipt. The Quest 38 unlock date and July 25 Top 10 exam reward details remain source conflicts.

Neoseeker's direct July page remains blocked; its indexed daily sections are not direct Switch evidence. LUDO covers July 1–16. XBSX, PC, Vita, PS4 and Japanese-guidebook sources remain supplementary. No direct North American Switch capture is claimed.

April and May were not touched or marked complete; June was not reopened. August research has not started. PR #87 remains separate and unmodified; no merge, deployment, application implementation or save-schema change was made.


## August 2011 monthly research closure — 2026-12-03

Added `data/august-13-category-month-closure-audit.js` and completed the August 1–31 review across all 13 canonical categories: 31 dates × 13 categories = **403 reviewed cells**, with **0 applicable not-researched cells**. The 13-category research closure is complete with evidence limitations; the separate player-facing readiness gate remains open. Do not start September until the August readiness blockers (complete date-specific story/Social Link answers and the Void Quest preparation card) are resolved.

- Category status totals: 225 source-scoped no-entry, 73 indexed/unverified, 63 conditional, 35 source-cross-checked, 5 source-conflict and 2 save-dependent.
- The August 2 and August 6 Fusion Forecast disagreements remain visible. The August 9 vending-machine refill date conflicts with the Golden-specific Monday restock rule. The August 21 The Divine Way route remains disputed in both the Books and Missables categories. Quest 40's QuestCompendium drop-location claim is excluded as inconsistent with Golden-specific sources; Quest 36's exact Void Quest floor range remains disputed.
- The Tanaka offers are recorded for August 7–9, 14–16, 22–23 and 28–30. August 24 is not a Tanaka continuation date. The August 21 Sunday offer first becomes accessible on Monday August 22 because the TV cannot be used on Sunday.
- Yomenaido, Shiroku Store and Croco Fur additions are itemized separately from Tanaka offers and from player purchase/ownership state.
- Job shifts remain conditional on weekday, weather, job acceptance, stat gates and the actual free-time slot. Optional hangouts and outings remain metadata-only. Marie's poem is a first-Velvet-Room-entry monthly trigger, not two fixed poems on August 1 and August 8; Marie's outdoor availability is August 3, 7, 10, 13, 14, 24 and 28. Quests 36, 39 and 40 have acquisition-to-hand-in steps; Quest 36's exact Void Quest floor range remains disputed.
- All 31 date-specific Neoseeker walkthrough references remain indexed/unverified at the candidate-roster level; direct Switch capture is not claimed. TenSquare3 remains XBSX-labelled and selected-route evidence; the Golden Calendar is Japanese-guidebook-derived.
- April and May remain skipped; June and July remain closed and unchanged. September is blocked until the August player-facing readiness gate passes.


## August player-facing readiness follow-up — Void Quest, story answers and active quests (2026-12-03)

The August monthly 403-cell research closure is unchanged. This follow-up adds encounter preparation and reconciles already-active quest lifecycles; it does not reopen the 13-category audit.

| Source ID | Reference | Use and limitation |
|---|---|---|
| `neoseekerVoidQuest` | [Neoseeker — Void Quest walkthrough](https://www.neoseeker.com/p4golden/Void_Quest) | Golden dungeon and boss mechanics: shell break/rebuild, elemental Wall telegraphs, Fear and party roles. Platform is not specified; supplementary, not direct Switch capture. |
| `mtwildwoodShadowMitsuo` | [Persona 4 Golden Wiki — Shadow Mitsuo](https://persona.mtwildwood.net/p4g/shadows/shadow-mitsuo/) | Boss shell, two-actions-per-turn pattern, Fear → Ghastly Wail danger, rebuilding stages and a Black Frost / Power Charge strategy. Community wiki summarizing older guide evidence; cross-check mechanics with Neoseeker. |
| `tenSquareAugustBoss` | [GameFAQs — TenSquare3 August walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/august) | Dated August story choices, level/party recommendations, quest references and a detailed boss route. Explicitly XBSX-labelled; not direct North American Switch capture. |
| `arcanafuseBlackFrost` | [ArcanaFuse — Black Frost profile and fusion](https://arcanafuse.com/p4-golden/personas/black-frost) | Black Frost base level, special-fusion ingredients, affinities and learnset; cross-check with existing canonical Persona data. |
| `mtwildwoodBraveryVessel` | [Persona 4 Golden Wiki — Bravery Vessel](https://persona.mtwildwood.net/p4g/items/bravery-vessel/) | Fear-reduction accessory, price, Brave Lumber crafting requirement and Void Quest rare-chest floors. |
| `mtwildwoodMePatra` | [Persona 4 Golden Wiki — Me Patra](https://persona.mtwildwood.net/p4g/skills/me-patra/) | Party-wide Fear/Panic/Rage cure, 6 SP; cross-checked with Yukiko's skill list. |
| `rpgsiteQuestGuideGolden` | [RPG Site — Persona 4 Golden quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards) | Quest giver, requested item, source location, reward and deadline cross-checks. Guide platform is not stated. |
| `steamCommunityQuestGuide` | [Steam Community — Volmer quest guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2132194286) | English-language Golden quest table used in the November Quest 55 prerequisite and Quest 57 reward-name follow-up; platform/build not established, not direct North American Switch evidence. |
| `megatenQuest31` | [Megami Tensei Wiki — The Cleaning Club's Passion](https://www.megatenwiki.com/wiki/The_Cleaning_Club%27s_Passion) | Quest 31 Cleaning Mop / Cleaning Uniform lifecycle and hand-in. Community reference; compare with RPG Site and GameFAQs. |
| `megatenQuest38` | [Megami Tensei Wiki — Harvest Two Types of Corn](https://www.megatenwiki.com/wiki/Harvest_Two_Types_of_Corn) | Quest 38 prerequisite, seed source, garden process and Daidara hand-in. Community reference. |
| `hxcQuest5` | [hXcHector — Persona 4 Golden quests](https://www.hxchector.com/persona-4-golden-walkthrough/quests/) | Quest 5's before-August-31 deadline and Quest 34 item-quantity route. Preserve disagreements with other Golden quest sources. |
| `twinfiniteShadowMitsuo` | [Twinfinite — How to Beat Shadow Mitsuo](https://twinfinite.net/guides/persona-4-golden-shadow-mitsuo-how-beat/) | Shell break/rebuild, two actions per turn, Fear → Ghastly Wail and elemental-wall telegraph mechanics. PC-era article; supplementary. |
| `megatenShadowMitsuo` | [Megami Tensei Wiki — Shadow Mitsuo](https://megatenwiki.com/wiki/Shadow_Mitsuo) | Level/HP, skill list and affinity table; physical/Almighty resistance entries conflict with the MTWildwood summary table. |
| `gamefaqsPcBoss` | [GameFAQs — Persona 4 Golden PC walkthrough](https://gamefaqs.gamespot.com/pc/293013-persona-4-golden/faqs/79084/guide-1st-half) | Phase details, elemental Wall colour mapping, Fear threshold, Null Fear and Power Charge suggestions. Explicitly PC-labelled; supplementary. |
| `mtwildwoodBlackFrost` | [Persona 4 Golden Wiki — Black Frost](https://persona.mtwildwood.net/p4g/personas/black-frost/) | Level 38, five-Persona special fusion, Fire/Ice drain, Dark repel, Bufula/Ice Boost and Mind Charge at 40. |

### Encounter preparation findings

- Void Quest has ten chapters; Chapter 7's Killing Hand can summon Almighty Hand, which may heal it. Defeat Killing Hand first; use Ice against Almighty Hand when it appears.
- Shadow Mitsuo's outer shell must be broken before the core can be damaged. Breaking it grants an All-Out Attack. Whisper, Chant and Prayer rebuild it; sufficient damage during the rebuild can interrupt progress.
- Red / White / Blue / Green Wall signals Fire / Ice / Electricity / Wind respectively. Guard party members weak to the signalled element. The boss has no established exploitable weakness; sources differ on some Physical and Almighty affinity details.
- Fear is the highest-priority status: Stagnant Air raises ailment susceptibility; Evil Touch/Evil Smile inflict Fear; Ghastly Wail instantly kills Feared targets. Shadow Mitsuo can act twice per turn and use Megidola; the Hero shell's Bomb can inflict Exhaustion. Yukiko's Me Patra removes party Fear for 6 SP. Carry additional cures. Bravery Vessel reduces Fear and can be found in Void Quest rare chests (1F/6F) or crafted/unlocked at Daidara after selling 5 Brave Lumber (listed ¥18,000).
- Black Frost is an optional level-38 special fusion of Jack Frost, Pyro Jack, King Frost, Pixie and Ghoul. Its Fire/Ice drain and Dark repel profile, innate Bufula/Ice Boost and level-40 Mind Charge make it a possible protagonist option. It does not null Fear and is not mandatory.
- Level guidance varies: one source recommends entering around 38–40 and reaching about 45 for the boss; the XBSX route recommends a party around 47–50. Keep this advisory and difficulty-dependent. Party suggestions also differ (Kanji/Yukiko/Yosuke versus the XBSX route's Teddie/Chie/Yukiko).

### Active quest lifecycle reconciliation

The canonical `quests` owner now records the following August-active chains and conditions without creating a second quest catalogue:

- Q5: Demon Statue, Magical Magus in Yukiko's Castle; expiry source disagreement (July 26 availability vs before August 31 completion).
- Q27: Charmed Veil, after Q26; Liberating Idol in Marukyu Striptease; 5 Chest Keys.
- Q29: Grand Horn from Grave Beetle in Steamy Bathhouse 9–10F; Housewife hand-in; ¥18,000; no source-listed deadline.
- Q32: Inaba Trout from fishing or dated Tanaka offers (June 5 / September 11); Daidara hand-in; Inaba Trout weapon; prerequisite for Q38.
- Q30: find the younger twin at the Samegawa gazebo, return to the older twin; conservative November 16 target.
- Q31: Iai Katana → artisan apprentice / Cleaning Mop; Hospital Janitor job and Okina access for Cleaning Uniform; return both to the original student for Bamboo Broom.
- Q33: Silver Lump from Silver Dice in Marukyu Striptease; Q6 prerequisite; floor range disagreement retained.
- Q34: Hard Boots from 5 Thick Hides via Daidara; 5-versus-10 hide disagreement retained.
- Q35: Flower Brooch from Soul Dancer; Q30 prerequisite; November cutoff disagreement retained.
- Q36: Leaf Pochette from Blind Cupid; Q35 prerequisite; 2F–4F versus 3F–4F disagreement retained.
- Q37: Gentleman's Tux from a rare Yukiko's Castle chest; show it in Okina for 3 Royal Jelly.
- Q38: Q32 prerequisite; grow Barrier Corn and deliver Tetracorn + Makaracorn to Daidara for Grilled Corn.
- Q39 and Q40: existing August lifecycle records preserved.

The daily-plan datebook now surfaces the Void Quest preparation checklist, the August 12 deadline and the fixed-story answer note for August 20. August 21 festival-date, August 23 beach-date and August 30 phone-invitation opportunities remain metadata-only; no dialogue, choices or outcomes from those optional outings/invitations are surfaced. These are still source-scoped candidate records, not direct Switch observations.

### Remaining answer-coverage limitations

The canonical Social Link answer owner still contains only a selected subset of character/rank/branch records. August's dated candidates do not establish that a particular rank-up will occur, and the XBSX walkthrough does not provide exact prompt/options/effects for every August rank-up. August 21 festival-date and August 23 beach-date dialogue remains metadata-only by design and must not be surfaced as player-facing answer content. Story-answer coverage for other fixed story prompts still needs full date-by-date reconciliation. The August 30 phone-invitation dialogue remains metadata-only by design. The post-Void Quest omelette choice remains trigger-based rather than a fixed date; its research answer is not yet surfaced as a save-aware daily-plan prompt. Do not mark the August player-facing gate passed on the basis of the additions above.


## August readiness follow-up — post-Void Quest answer integration (2026-12-03)

The post-clear omelette prompt is now represented as a trigger-based answer record in `data/social-progression.js` and surfaced in the Daily Plan only within the August 1–12 Void Quest rescue window. The trigger is clearing Void Quest, not a fixed calendar-date event; the card explicitly tells the player to use it only when the game presents the prompt. Neoseeker's Golden walkthrough supplies the four option labels and relative outcomes (average / most / average / least). Zoel's GameFAQs walkthrough and the Nanako Social Link reference support the best option's +2 base / +3 with a matching Justice Persona. Exact values for the other three options are not asserted. These are supplementary guide/community references, not direct North American Switch capture. Sources: [Neoseeker Void Quest](https://www.neoseeker.com/p4golden/Void_Quest), [Zoel GameFAQs walkthrough](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387), [Nanako Social Link reference](https://megamitensei.fandom.com/wiki/Social_Link/Nanako_Dojima).

The Daily Plan also now has a save-aware, expandable checklist for accepted/collected August-active quests Q5, Q27 and Q29–Q40. It shows giver/return location, acquisition/action, prerequisites, reward, listed deadline and the existing source note. It does not infer acceptance from unlock dates, and it leaves Q29/Q32 carryover status to the player's saved quest state. This is a presentation/integration change only; no save fields, localStorage keys or progress defaults were added.


## August Social Link candidate-roster reconciliation — 2026-12-03

A first-pass comparison was made against TenSquare3's GameFAQs *Social Activities Breakdown* (Persona 4 Golden XBSX guide, updated 2025-12-18), which publishes a route-specific sample progression calendar. Its August rank-up schedule includes: Temperance 6→7 (Aug 1), Star 3→4 (Aug 2), Magician 4→5 (Aug 4), Lovers 1→2 (Aug 7), Lovers 2→3 (Aug 9), Justice 6→7 (Aug 11), Lovers 3→4 (Aug 13), Death 1→2 (Aug 14), Magician 5→6 (Aug 22), Emperor 3→4 (Aug 24), Lovers 4→5 (Aug 26), and Lovers 5→6 (Aug 28). These are candidate dates from a single XBSX walkthrough route, not guarantees or direct North American Switch verification. Source: [GameFAQs Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown).

The current `socialProgressionAnswers` owner contains matching records for Magician 4→5 and 5→6, but does not contain corresponding rank-up answer records for the other listed August transitions. Some are story- or quest-gated, and route / stat / rank prerequisites must be checked before deciding whether a selectable-answer record is applicable. Do not infer that every scheduled rank-up has dialogue-answer optimization: story-only, quest-based and automatic progression must remain classified separately.

**Answer coverage conclusion: NOT COMPLETE.** The roster is now concrete enough to drive targeted research, but missing answer sets must be sourced individually. No guessed dialogue has been added. This is a readiness audit only; the 403-cell August closure remains unchanged.


## August Social Link rank-up answer expansion — 2026-12-03

The canonical `socialProgressionAnswers` owner now includes the missing route-schedule candidate transitions: Rise/Lovers 1→2, 2→3, 3→4, 4→5 and 5→6; Kanji/Emperor 3→4; Nanako/Justice 6→7; Hisano/Death 1→2; and Eri/Temperance 6→7. Teddie/Star 3→4 is separately classified as automatic progression on clearing dungeon 4, with no selectable CP-answer sequence. The entries preserve complete prompts/options and source base CP values; matching-Arcana Persona is recorded as the guide's 1.51x multiplier rather than pre-rounded answer points.

The candidate dates are from TenSquare3's XBSX Social Activities Breakdown, while answer values are from its XBSX rank-up answer guide. They are supplementary platform evidence, not direct North American Switch capture. One internal source inconsistency is explicitly preserved: the breakdown assigns Lovers 2→3 to August 9, while its own weekly availability table says Lovers is normally available Friday/Saturday/Sunday. That date remains a conditional candidate, not a guaranteed appointment.

The 12-date sample route roster now has matching canonical answer/story records for all listed transitions (the two Magician records were already present). This does **not** certify every possible August daily candidate or both alternate club routes; the wider candidate-roster and route audit remains open.


## August Social Link answer and player-facing reconciliation — 2026-12-03

The full August datebook candidate-to-rank-up reconciliation is recorded in `data/august-social-link-readiness-audit.js`. The candidate index uses Neoseeker's [August daily walkthrough](https://www.neoseeker.com/p4golden/August); the selected route's dated rank-up schedule uses TenSquare3's XBSX-labelled [Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown); exact prompts, options and base CP values use the same guide's XBSX-labelled [Social Links Rank Up Events](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses).

The audit intersects all 31 daily candidate records with the route schedule. It accounts for 12 dated August progression transitions: 11 selectable rank-up dialogues and Teddie's automatic Star 3→4 progression on clearing Void Quest. Every selectable transition has a canonical answer record. Other Arcana that appear as ordinary datebook candidates are classified as candidate-only for this sample route, not assigned guessed rank-up dialogue. Strength's Football/Basketball and Sun's Drama/Music routes remain distinct answer scripts; no August rank-up date for either pair is listed in the sample route. The XBSX weekly-availability statement and August 9 Lovers 2→3 candidate-date conflict is preserved. Matching-Arcana 1.51x is kept separate from base CP. This is supplementary evidence, not direct North American Switch capture.

The August Daily Plan now surfaces date-specific Fusion Forecast detail and source status from `calendar-coverage-audit.js`. August 2's Samael condition/effect disagreement and August 6's Null Enervate versus Null Exhaust wording conflict remain visible; source-scoped no-forecast dates are labelled as such. The quest owner adds explicit Q5, Q39 and Q40 hand-in/retention notes while retaining the existing Q27 and Q29–Q38 prerequisites and source disagreements. The Daily Plan UI uses its existing native disclosure pattern; no save schema or localStorage changes are required.


## September 2011 monthly closure source additions — 2026-12-03

| Source ID | Reference | Use and limitation |
|---|---|---|
| `gameRivQuests` | [GameRiv — Persona 4 Golden All Side Quests](https://gameriv.com/persona-4-golden-all-side-quests/) | Supplementary quest giver, prerequisite, reward, item-drop and deadline cross-check for Quests 41–46; community guide, not direct Switch capture. |
| `megatenQuest43` | [Megami Tensei Wiki — Experiments in Telepathy](https://megatenwiki.com/wiki/Experiments_in_Telepathy) | Quest 43 availability through November 23, giver, prerequisite, hand-in and reward; community reference. |
| `megatenQuest46` | [Megami Tensei Wiki — Desk Refurbishing Part 3](https://megatenwiki.com/wiki/Desk_Refurbishing_Part_3) | Quest 46 date (September 29), prerequisite, three Proof of Passion and Bead reward; retained as the September 28/29 date conflict. |
| `megatenPyroJackDoll` | [Megami Tensei Wiki — Pyro Jack Doll](https://megatenwiki.com/wiki/Pyro_Jack_Doll) | Confirms the crane-machine collectible is available July 27–September 11 and is non-repeatable. |
| `rpgSiteCostumes` | [RPG Site — Persona 4 Golden Costumes](https://www.rpgsite.net/feature/9870-persona-4-golden-costumes-every-outfit-and-how-to-get-them) | Confirms Cheer Squad Set availability from September 12 at Croco Fur and the ¥59,800 price. |
| `gamefaqsCostumeSetsVita` | [GameFAQs — Costume Sets (Vita guide)](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65828/costume-sets) | Supplementary costume date/price and character-variant cross-check; Vita-labelled, not direct North American Switch evidence. |

## September 1–30, 2011 — 13-category closure and player-facing integration (2026-12-03)

September was reconciled against the existing 30-day datebook and its separate category owners rather than rebuilt. The new `data/september-13-category-month-closure-audit.js` records 30 × 13 = **390 classified cells** with zero applicable not-researched cells. The central `calendarCoverageForDate` grid now consumes the same September classifications.

The closure preserves the existing evidence policy: Neoseeker's daily page remains indexed/unverified where direct retrieval is blocked; TenSquare3 is XBSX-labelled and route-specific; Zoel is Vita-authored despite a PS4-listed URL; and the Golden Calendar is Japanese guidebook-derived. None is represented as direct North American Switch capture.

Key additions/reconciliations:
- September 11 is the last date for the non-repeatable Pyro Jack Doll; Neko Shogun replaces it from September 12.
- September 12 Croco Fur Cheer Squad Set (¥59,800); September 20 Yomenaido Sensei's Friends (¥1,500).
- Tanaka offers are classified on September 4, 11, 18 and 25, with one set per broadcast.
- Quest 41–46 lifecycle steps, prerequisites, item sources, hand-ins, rewards and source/date/floor disagreements are consolidated in the canonical quest owner and monthly audit.
- Quest 45's September 26 versus 27 date and Quest 46's September 28 versus 29 date remain explicit conflicts. Quest 43's November cutoff disagreement remains attached to its save-aware quest lifecycle, not exposed as a far-future September missable reminder.
- Classroom/cooking coverage has ten dated prompts; three cooking opportunities depend on clearing Secret Laboratory first. Eighteen Fusion Forecast dates are cross-checked and twelve are source-scoped no-forecast dates.
- Twenty-two date-indexed optional evening hangout candidate dates and nineteen outing candidate dates remain metadata-only. No scene, dialogue, choice, action, reaction or outcome content is recorded.
- All 30 job-shift dates remain conditional on job acceptance, stat gates, weather, weekday and available time slot. Pub Dishwasher's Understanding requirement differs across references.
- September Daily Plan integration reuses the existing renderer. The Pyro Jack Doll deadline is surfaced in the existing critical-reminder area; no v0.8.25 UI redesign or save/localStorage schema change was made.

**Protected boundaries:** August's 403-cell closure and separate PASS readiness audit remain untouched; April/May remain skipped; June/July remain closed; October has not been started; PR #87 remains untouched; no merge or deployment was performed.

| `rpgSiteAnswers` | [RPG Site — Persona 4 Golden classroom answers](https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions) | Primary cross-check for dated classroom answers and quiz wording. |
| `pushSquareAnswers` | [Push Square — Persona 4 Golden exam answers](https://www.pushsquare.com/guides/persona-4-golden-exam-answers-all-school-test-questions-answered) | Independent classroom/exam answer cross-check. |
| `pcGamerAnswers` | [PC Gamer — Persona 4 Golden classroom quiz answers](https://www.pcgamer.com/persona-4-golden-classroom-quiz-answers/) | Independent classroom answer cross-check. |
| `gamefaqsVitaAnswers` | [GameFAQs — Persona 4 Golden Activities guide (Vita)](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145) | Supplementary school/cooking answer reference; Vita-labelled, not direct Switch evidence. |
| `gameRivAnswers` | [GameRiv — Persona 4 Golden classroom quiz answers](https://gameriv.com/persona-4-golden-classroom-quiz-answers/) | Independent classroom answer cross-check. |
| `tenSquare3LunchXbsx` | [TenSquare3 — Boxed Lunches (Bento Box)](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/boxed-lunches-bento-box) | Dated lunch schedule, correct preparation choices and dungeon-clear conditions; XBSX-labelled shared Golden guide. |


### September closure gate status — 2026-12-03

Historical September closure checkpoint: the September matrix was complete at 390/390. This has been superseded by the October formal closure below; November is now active. The earlier 30-date source-scope review is not formal closure; date-level classification, central tracker reconciliation and player-facing readiness remain open. The source conflicts and platform limitations listed above remain open as documented evidence differences, not unresolved research cells.


## October 2011 quest lifecycle follow-up — 2026-12-03

Quest 47–53 lifecycle notes in `data/daily-life.js` now distinguish request availability, prerequisite, enemy/item acquisition, material-sale unlock, giver/hand-in and reward. This is a targeted quest-data update, not October month closure.

- [RPG Site — Persona 4 Golden Quest Guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards): Quest 47 requires 8 Power Rocks sold to Daidara to unlock Invincible Mini; Quest 48–50 item drops and locations; Quest 51 requires Quest 24 and Fine Coal; Quest 52 lists Quest 28 and a before-November-17 cutoff; Quest 53 lists Quest 52 and 3 Super Sonic.
- [SteamSolo — Complete Quest Guide](https://steamsolo.com/guide/complete-quest-guide-persona-4-golden/): supplementary quest table agrees on Quest 47–53 dates and most item/reward details but calls Quest 47's reward Juli Fan rather than RPG Site's Disco Fan. Preserve the label conflict.
- RPG Site states Quest 47's Power Rocks and Quest 51's Fine Coal are mutually exclusive drops from Power Castle while Quest 51 is accepted. Finish the Quest 47 collection and hand-in before accepting Quest 51. Floor bands also differ across guides; retain source-specific ranges.
- Quest 52's date and prerequisite differ across RPG Site, Zoel and the Golden calendar/Quest page. November 16 remains a conservative target for its before-November-17 cutoff. Quest 53's Quest 43 prerequisite and November 23 availability come from the Golden quest page; do not transfer Quest 52's November 16 cutoff to Quest 53.

**Closure remains blocked:** the existing October audit's 403 cells are review notes, not yet a complete explicit row-level classification reconciled to the canonical 3,978-cell coverage grid. Daily Plan readiness and exact-head verification also remain open. Do not begin November.


## October 2011 formal closure — December 3, 2026

The October audit now classifies all 31 dates × 13 categories (403/403) and reconciles those rows with the central coverage grid. October's status split is 243 indexed/unverified, 79 verified no-entry, 13 source conflicts, 32 source-cross-checked and 36 conditional; zero October cells remain not researched.

The separate player-facing readiness review is PASS with documented evidence limits. The October source register preserves the remaining date/prerequisite disagreements, non-exhaustive candidate indexes, guidebook-derived source limitations and the absence of direct North American Switch capture. Optional activities remain metadata-only. The free-time slot reconciliation keeps daytime and evening availability distinct from weekday/weather candidate rules.

Current full-grid totals are 702 / 607 / 1,870 / 310 / 87 / 14 / 388 across 3,978 cells. Exact-head smoke #2056 passed **1,039/1,039** on closure commit `9b595fd3fcabf773c104475ceb33e86da94956f3` ([run #2056](https://github.com/smudge3000/p0gger0n1/actions/runs/47205757087)). November is next eligible and remains unstarted.


## November 2011 formal-closure clarification — 2026-12-03

The existing `data/november-13-category-month-closure-audit.js` is retained as a 30-date, 13-category source-scope review. It records category-level findings, candidate dates, source limitations and unresolved conflicts. Its own scope explicitly says `coverageLedgerChanged:false` and that aggregate coverage is unchanged. Therefore its historical `closed_for_month_level_13_category_reconciliation` label must not be interpreted as completion of the current formal monthly closure workflow.

**Current status: November OPEN.** The remaining work is to assign defensible date-specific classifications across all 390 potential rows, keep applicability separate, reconcile only supported changes into `data/calendar-coverage-audit.js`, preserve all protected months and the 3,978-row denominator, and complete the separate player-facing readiness review against the existing Daily Plan renderer. Do not begin December until both gates pass.

The existing evidence review must be reused rather than repeated. Preserve its documented limitations: Neoseeker date rosters are indexed-only where direct retrieval is blocked; TenSquare3 is an XBSX-labelled selected-route source; the Golden Calendar is Japanese-guidebook-derived; no direct North American Switch capture is established; some invitation and job states depend on the save; ordinary shop inventory is not fully itemized; and one listed TV offer lacks an item-level bundle in the consulted offer table. Missing entries are not proof of absence. Optional activities remain metadata-only.

No new source claims are introduced by this clarification. It corrects the interpretation of the existing review status and establishes the active research gate.


## November source follow-up — quest references and late-month TV listing (2026-12-03)

The November review was extended by directly opening the RPG Site quest guide and SteamSolo's complete quest guide. These are Golden-specific / platform-unspecified and community-guide sources respectively; neither is direct North American Switch capture. The directly accessed pages corroborate several lifecycle details, but their disagreements with older sources remain visible in `data/november-13-category-month-closure-audit.js`.

- RPG Site's guide lists the earliest dated availability claim for the first November quest on November 1; the Neoseeker November 3 excerpt says it is available on November 3, while SteamSolo leaves the date unspecified. This remains a date conflict.
- RPG Site and SteamSolo both list Quest 47 as the prerequisite for the next riddle request. The previously reviewed Vita-labelled GameFAQs Activities source says Quest 42. Quest 47 is better supported by the two directly accessed references, but the Vita-source conflict is retained.
- The prerequisite for the November 22 rooftop request remains disputed: RPG Site lists Quest 1 and SteamSolo lists Quest 2.
- RPG Site and SteamSolo both label the November 22 reward as Fire Signal; the earlier Neoseeker reference uses Assault Signal. Keep the reward-label discrepancy.
- RPG Site and SteamSolo both list Quest 33 as the prerequisite for the November 22 old-ore request; the previously reviewed Vita-labelled Activities source says Quest 19. Quest 33 is better supported, but retain the platform/source conflict.
- For November 27 TV Shopping, the XBSX-labelled TenSquare3 daily walkthrough records a selected-route programme visit but does not identify the offer pair in the retrieved excerpt. The Japanese-guidebook-derived Golden Calendar says there is no shopping programme that day. Keep the conflict; do not invent the offer items.

**Access limitations:** RPG Site and SteamSolo were directly opened for this follow-up. Neoseeker's November walkthrough remains search-indexed with direct retrieval blocked. TenSquare3's November daily page was available as a search-indexed excerpt for the cited late-month entry; the XBSX label remains explicit. The Golden Calendar page was available as a search-indexed excerpt but direct retrieval was unavailable. These findings improve source reconciliation only; they do not create date/category classifications or close November.


## November research follow-up — classroom, books, quest lifecycle, jobs and source conflicts (2026-12-03)

This is a research-only source supplement. It does not assign formal date/category coverage statuses, change the central coverage ledger, or complete the player-facing readiness gate. Optional activities remain metadata-only; no scenes, dialogue, actions or outcomes are recorded.

### Classroom and cooking

- The November classroom-answer set is corroborated by the Golden-specific RPG Site answer guide and SuperCheats' Persona 4 Golden classroom guide. The nine dated November classroom answers are November 1, 4, 7, 11, 17, 22, 24, 25 and 26. The three November exam days in the current month are November 28–30; RPG Site and SuperCheats list both questions and answer choices for those dates. The canonical answer records are already in `data/daily-life.js`; this follow-up does not duplicate them.
- November 1 answer discrepancy: RPG Site, SuperCheats, GameRiv, Neoseeker's indexed Golden walkthrough and TenSquare3's XBSX-labelled Golden walkthrough give **Geometric Shapes**. Zoel's GameFAQs chronology and the Fandom November calendar instead show a different muscle-related answer for November 1. Treat the Golden-specific answer-guide consensus as stronger for Golden, but retain the older/variant chronology discrepancy; do not blend the answers.
- November 1 boxed lunch: the canonical record and XBSX-labelled TenSquare3 guide support the simultaneous mixing/cooking choice for California Rolls. The Vita-labelled GameFAQs Activities index and Neoseeker excerpt use “mix and cool simultaneously”; TenSquare3 uses “mix and cool simultaneously” in the daybook, while the XBSX boxed-lunch table labels the method “simultaneously.” Keep the wording variation attached to the same first-choice method, not as competing recipes. Neoseeker identifies the resulting bento as Noble California Roll Bento and notes Naoto as a favourite recipient; GameFAQs' XBSX boxed-lunch table independently identifies Naoto as a favourite.

### Books and reading

- GameFAQs' TenSquare3 guide is explicitly labelled XBSX. Its Books page lists **The Final Lesson** (2 chapters, ¥1,500) and **World-Class Bugs** (3 chapters, ¥4,800) as Yomenaido Bookstore additions dated November 1. Neoseeker's November 1 indexed day entry records a selected-route purchase of both books for ¥6,300 total. The Japanese-guidebook-derived Golden Calendar independently marks new bookstore products on November 1.
- Separate the November 1 stock/addition date from a route's purchase date and from reading sessions or completion. The XBSX daily walkthrough contains selected-route reading-session examples later in November, but those do not establish a universal reading schedule or the user's ownership. No later November bookstore addition is established by the reviewed complete book list; previously acquired books can still be read. No new North American Switch capture is available.

### Quest lifecycle and disagreements

- **Quest 54:** RPG Site directly accessed, GameRiv and the Golden Calendar list November 1 as the availability date. Neoseeker's indexed November 3 entry says it is available that day; the Vita-labelled GameFAQs Activities table leaves its date uncertain. TenSquare3's XBSX selected route first records accepting the request on November 4, then later dated progress entries. This is a useful distinction between earliest availability and a selected-route acceptance/progress date. November 1 remains the strongest earliest-date estimate, not direct Switch confirmation.
- **Quest 55:** RPG Site and SteamSolo directly accessed guides, plus the older GameFAQs/other quest references, support Quest 47 as the prerequisite. The earlier Vita-labelled Activities summary recorded Quest 42. Quest 47 is now better supported; preserve the Vita-source conflict.
- **Quest 56:** RPG Site directly accessed guide lists Quest 1 as prerequisite. SteamSolo, a Steam Community quest guide, GameFAQs Vita quest guide, hXcHector, GameRiv and the XBSX guide's quest data support Quest 2. Quest 2 is substantially better supported by the wider comparison, but retain the RPG Site Quest 1 claim as an unresolved source discrepancy rather than silently deleting it.
- **Quest 57:** RPG Site, SteamSolo, GameFAQs XBSX and GameRiv list the reward as **Fire Signal x3**. Neoseeker's quest guide uses **Assault Signal x3**. Keep the reward-name conflict; do not normalize the names without direct item evidence.
- **Quest 58:** RPG Site and SteamSolo list Quest 33 as prerequisite; the previously reviewed Vita-labelled Activities index records Quest 19. Quest 33 is better supported by the directly accessed Golden/community guides, but retain the Vita-source conflict.
- **Quest 59:** RPG Site and SteamSolo list Quest 39 as prerequisite. The existing record remains consistent with the reviewed sources.
- Quest 55–59 availability is clustered on November 12 and November 22 as recorded in the current quest guide. Do not infer that all requests are available to a save without their prerequisite quests. Existing cutoff disagreements for Quests 30, 35, 36, 43 and 52 remain: RPG Site says complete before November 17, while the Golden quest page describes availability through November 23. November 16 remains the conservative safe target. Quest 53 is not confirmed as part of that cutoff group.

### Job shifts and datebook examples

- TenSquare3's XBSX-labelled November daily walkthrough records selected-route examples of Daycare Assistant shifts on November 7 and 25; Hospital Janitor shifts on November 9, 11, 18 and 23; and Tutor shifts on November 12, 17, 20, 24 and 26. These are examples from one selected route, not proof of universal availability or job acceptance.
- Keep the general schedule gates already recorded in the November audit: Daycare Monday/Friday/Saturday afternoons in good weather; Hospital Janitor Wednesday/Thursday/Friday evenings; Tutor Tuesday/Thursday/Saturday evenings. Actual free-slot occupancy, weather, stat thresholds, job-board acceptance and story restrictions remain save-dependent. No shift completion should be inferred for the player.

### Optional activities and ordinary candidate schedules

- The TenSquare3 XBSX Optional Events index separately records November 22 phone-call branches, November 22–24 day-invite candidates, and evening-hangout candidates on its per-link dates. These are source-indexed and gated by rank, route, previous-event and acceptance conditions. They remain metadata-only and are not merged with the Neoseeker day/night Social Link candidate lists or the Golden Calendar room-entry special-invitation marker.
- The November 22 room-entry trigger for a possible November 23 follow-up remains distinct from the November 22 phone-call rows and the November 22–24 Day invite candidates. Receipt, acceptance, next-stage availability and completion remain separate save-dependent states.
- TenSquare3's selected-route daybook is useful for cross-checking date order and route examples, but it is not an exhaustive candidate roster. Neoseeker's November day-by-day page remains indexed-only because direct retrieval is blocked. The Golden Calendar is Japanese-guidebook-derived and not direct Switch capture.

### Fusion Forecast and shopping

- TenSquare3's XBSX-labelled Daily Fusion Forecast page and the Japanese-guidebook-derived Golden Calendar agree on 15 November forecast dates: November 2, 3, 4, 7, 8, 9, 11, 12, 13, 15, 18, 19, 20, 24 and 26. Conditions and effects remain conditional on the required Persona/fusion action. Preserve the weekday-label issue already recorded for November 13 and 20 in the source calendar; the date itself remains the date key.
- TenSquare3's XBSX Tanaka table itemizes November 6, 13 and 20 offers. It has no November 27 offer row. However, its selected-route November 27 day entry says the programme was watched, while the Japanese-guidebook-derived Golden Calendar says there is no programme that day. Keep the November 27 date conflict unresolved and do not invent an offer pair.
- No dated item-level snapshots were found for ordinary Daidara, Shiroku Store or Shiroku Pub stock. Generic catalogues are not evidence of a date-specific shop update.

### Source access and platform limits

- RPG Site's Golden quest guide and school-answer guide were directly opened in this research pass; they are Golden-specific but do not identify a particular console platform.
- GameFAQs TenSquare3 pages for November, Books, Optional Events, Daily Fusion Forecast and Tanaka Shopping were directly opened. GameFAQs labels this guide **XBSX**; it is supplementary shared-Golden evidence, not North American Switch capture.
- SuperCheats' classroom-answer guide was directly opened; it is labelled Persona 4 Golden but not a specific platform.
- SteamSolo's complete quest guide and the Steam Community quest guide were directly accessed; platform is unspecified/community-authored.
- GameRiv and hXcHector quest references were search-indexed in this pass. Neoseeker's November daily page and quest guide were search-indexed; the November daily page's direct retrieval remains blocked.
- The GameFAQs Activities source remains Vita-labelled. Zoel's chronological guide is a separate older platform-labelled chronology. The Fandom calendar is not treated as Golden-specific Switch evidence.
- No direct North American Nintendo Switch capture or player-save observation was made.

These findings improve the research evidence base only. The 390 formal date/category classifications, central coverage reconciliation and separate player-facing readiness review remain pending for the later technical/closure phase.


## November source-access follow-up — Neoseeker datebook index (2026-12-03)

A further search-index check was made against the [Neoseeker Persona 4 Golden November walkthrough](https://www.neoseeker.com/p4golden/November). Search results returned a substantial indexed extract containing date-level daytime and evening candidate-roster sections across November 1–27, including explicit empty/none labels on some dates, plus selected-route activity examples. The page remains inaccessible to direct opening in this research environment, so this is **indexed-only evidence**, not a full-page inspection. The returned extract does not establish that every date/category is represented or that the roster is exhaustive; do not infer absence from dates or categories not returned by search.

The indexed November 1 excerpt independently agrees with the Golden-specific answer-guide consensus of **Geometric shapes** and repeats the November 1 bookstore/lunch metadata already documented above. This adds corroboration to the Golden-specific chronology without resolving the older Vita-labelled Zoel and Fandom chronology disagreement; preserve that discrepancy and do not change canonical answers during the research phase.

The date-level day/night rosters are a useful new evidence stream for the remaining ordinary Social Link candidate comparison. Reconcile them against the existing November candidate data and the XBSX-labelled TenSquare3 selected-route daybook without merging unlike evidence types. A Neoseeker datebook candidate is not a guaranteed available activity or a confirmed rank-up; selected-route actions are not exhaustive candidate lists. Record only metadata needed for the research: date, daytime/evening grouping, candidate availability labels, route/condition caveats, source scope and access limitation. Do not copy or summarize optional hangout scenes, dialogue, choices, actions, reactions or outcomes.

Keep this source separate from TenSquare3's XBSX selected-route examples, the per-link Optional Events index, and the Japanese-guidebook-derived Golden Calendar. None is direct North American Switch capture.

**Access result:** direct open attempted again on December 3 and failed; substantial search-index excerpts remain available. This improves the available indexed evidence for the candidate-roster comparison but does not promote the source to directly reviewed or change any formal date/category classification.

## November source follow-up — Neoseeker platform clarification and November 27 TV-shopping conflict (2026-12-03)

This is a research/documentation supplement only. It does not assign formal date/category classifications, alter canonical data or coverage totals, or complete either November closure gate. Optional activity information remains metadata-only.

### Ordinary datebook candidate references

A further search-index pass returned Neoseeker's November datebook roster excerpts for the previously thin middle-of-month range as well as the already indexed early- and late-month sections. The returned excerpts include date-level daytime/evening candidate lists and some explicit source-page “N/A” labels. The page still cannot be opened directly in this environment. Its parent walkthrough describes itself as a **PC walkthrough** and says it was adapted from an earlier guide; therefore label this source as a PC-guide/indexed-only reference rather than platform-unspecified or Switch evidence. These excerpts may support positive candidate records for the dates actually returned, but they are not a complete, exhaustive roster and do not support universal no-entry findings for omitted dates or categories.

The Neoseeker candidate lists remain distinct from TenSquare3's XBSX-labelled selected-route actions and the Japanese-guidebook-derived Golden Calendar's availability matrix. Do not merge candidate availability with selected-route activity or guaranteed rank-ups. The search result's date-level content is useful for further ordinary Social Link candidate reconciliation only; no optional-event scene content is used.

Source: [Neoseeker Persona 4 Golden November walkthrough](https://www.neoseeker.com/p4golden/November) (PC walkthrough; search-indexed excerpts; direct page open attempted and unavailable on December 3).

### November 27 TV-shopping discrepancy

The full [TenSquare3 November daily walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/november) was directly opened. GameFAQs labels it **Persona 4 Golden — Guide and Walkthrough (XBSX)**, version 2.8.7, updated December 18, 2025. Its selected-route November 27 entry says the TV-shopping programme was watched.

The same guide's separately linked [Tanaka's Amazing Commodities item table](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities) was also directly opened. Its November offer table itemizes November 6, 13 and 20, but has no November 27 row. This does not establish what items, if any, were offered on November 27.

The [Japanese-guidebook-derived Golden Calendar](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden) was directly opened and its November 27 schedule row contains no TV-shopping marker. Its page warns that it is based on the Japanese Persona 4 Golden complete guidebook and that date/availability discrepancies may occur. The evidence therefore remains a genuine source conflict:
- XBSX-labelled TenSquare3 selected-route daily entry: programme watched on November 27.
- The same guide's itemized offer table: no November 27 offer row.
- Japanese-guidebook-derived Golden Calendar: no November 27 shopping-programme marker.

Do not infer an offer pair, change the date, or treat the calendar omission as universal proof that the programme cannot occur. Keep the date unresolved and source-scoped. None of these references is direct North American Nintendo Switch capture.

### Research impact and limitations

- The Neoseeker index provides more middle-of-month candidate-roster evidence, but remains indexed-only and non-exhaustive.
- The November 27 TV-shopping conflict is now based on direct access to both TenSquare3 pages and the Golden Calendar, rather than only the earlier indexed excerpt.
- No formal November date/category status, central coverage total, canonical data, player save state or player-facing readiness result changed.
- No North American Switch observation was made.


## November source follow-up — independent Japanese Golden quest lifecycle comparison (2026-12-03)

A new Japanese-language Persona 4 Golden quest reference, [Privespa — Persona4 the Golden: Quests](https://privespa.org/p4g/quest.html), was directly opened and inspected at the numbered quest entries. The page is Japanese-language, Golden-specific, and does not identify a console/platform build. It is an independent supplementary reference, not direct North American Nintendo Switch capture. The findings below are source claims; translations are working translations and should not silently replace English-source wording.

- **Quest 51:** Privespa lists availability from October 13 onward, conditional on Quest 24 completion, and a ¥40,000 reward. This adds a third dated-source claim beside RPG Site's October 9 date and the previously reviewed Vita Activities listing. The same Power Castle is named as the source of the requested coal material. The already documented shared-enemy restriction with Quest 47 remains supported by RPG Site; Privespa does not discuss the simultaneous-drop restriction in its entry.
- **Quest 52:** Privespa lists availability from October 13 onward, requires Quest 36, and gives a final deadline of November 23 for the linked twin-quest series. This independently supports the Vita Activities prerequisite claim (Quest 36) over RPG Site's Quest 28 claim. RPG Site's November 17 cutoff remains a conflicting earlier deadline; do not collapse November 17 and November 23 into one date. Privespa's reward is translated as a bead-orb item, which differs from RPG Site's Chain Bead label and needs item-name reconciliation before player-facing use.
- **Quest 53:** Privespa lists availability from November 1 onward, requires Quest 52, and gives the same November 23 final deadline for the linked quest series. This supports the existing Quest 52 prerequisite, while adding a different earliest-availability statement from RPG Site's October 31 date. Treat October 31 versus November 1 as an unresolved source/date-boundary conflict, not proof that either source is wrong.
- **Quest 55:** Privespa lists availability from November 12 onward and requires Quest 42. This conflicts with RPG Site and SteamSolo, which list Quest 47. The new Japanese source therefore does not resolve the prerequisite dispute; it expands it. Keep the requirement unconfirmed pending another independent Golden source or direct platform evidence.
- **Quest 56:** Privespa lists availability from November 22 onward and requires Quest 2, agreeing with SteamSolo and conflicting with RPG Site's Quest 1 prerequisite. This shifts the balance toward Quest 2 but does not eliminate the RPG Site discrepancy.
- **Quests 57–59:** Privespa's quest numbering/names differ from the English sources for Quest 57, while its Quest 58 and 59 prerequisites broadly align with the already better-supported Quest 33 and Quest 39 claims. The Japanese page lists Quest 57 as a continuation of a different-named request than the English guides' Desk Refurbishing Part 4. Do not assume the reward-label/quest-name mapping is identical until translated item and quest identity are checked more carefully.

**Directly inspected sections:** Privespa quest page, entries 35–36, 42–53 and 54–59 (page lines 508–860). The relevant October/November claims are at lines 726–768; the Quest 55–59 claims are at lines 785–851. RPG Site's Golden quest guide was also directly opened and its Quest 47–59 section inspected (lines 240–320). SteamSolo's complete quest guide was directly opened (lines 14–29 and quest entries through the November group). Existing source comparisons remain in this register and the November month audit; no formal coverage classification is assigned here.

**Research impact:** Quest 52's Quest 36 prerequisite now has stronger independent support than the Quest 28 alternative, but its deadline and reward label remain disputed. Quest 55 remains unresolved (Quest 42 versus Quest 47). Quest 56 now favours Quest 2 (Privespa + SteamSolo versus RPG Site). Quest 53's October 31/November 1 first-availability disagreement remains open. No canonical data, coverage status, aggregate, UI, test or save state was changed.

## November source follow-up — independent quest prerequisite and reward-label cross-check (2026-12-03)

Research/documentation only. No formal date/category classifications, canonical gameplay records, coverage aggregates, UI, tests or save data were changed.

### Quest 55 prerequisite

A direct inspection of [hXcHector's Persona 4 Golden quest guide](https://www.hxchector.com/persona-4-golden-walkthrough/quests/) (Quest 55 section, directly opened December 3) lists Quest 42 as the prerequisite. This agrees with the Vita-labelled GameFAQs Activities and Zoel chronology, the Vita-labelled Uruhara quest guide, the Japanese Golden Privespa reference, and additional indexed community-guide references. It conflicts with RPG Site and SteamSolo, both of which list Quest 47.

The evidence balance now favours **Quest 42**, rather than Quest 47, but the disagreement remains source-specific and should not be silently erased. hXcHector is a Golden-specific guide with no explicit console/platform label; it is supplementary evidence, not North American Switch capture. The other source labels and access methods remain as recorded in the earlier November follow-ups.

### Quest 56 prerequisite

The same directly opened hXcHector guide lists Quest 2. This independently agrees with Steam Community's All Quests Guide, SteamSolo, the Vita-labelled Activities/quest references, and the Japanese Golden Privespa reference. RPG Site remains the contrary source listing Quest 1.

The current evidence strongly favours **Quest 2**. Keep RPG Site's Quest 1 claim visible as a residual conflict until direct target-platform evidence is available.

### Quest 57 reward label

hXcHector directly lists the reward as **3 Fire Signals**. This agrees with RPG Site, SteamSolo, and the XBSX-labelled TenSquare3 Golden walkthrough. Neoseeker and some community/Vita-derived references use **Assault Signal** wording. The evidence balance favours **Fire Signal**, but preserve the alternate label and do not assume item-name equivalence without an item-level check.

### Access and platform limits

- hXcHector quest guide: directly opened December 3; Golden-specific; platform not stated. Relevant sections: Quest 55 (lines 580–594), Quest 56 (595–603), Quest 57 (604–611).
- RPG Site quest guide: directly accessed in the prior follow-up; Golden-specific, platform unspecified.
- SteamSolo complete quest guide: directly accessed in the prior follow-up; platform unspecified community guide.
- Steam Community guide: search-indexed in this follow-up; community guide, platform/version not established by the excerpt.
- GameFAQs Uruhara and Activities references: Vita-labelled supplementary sources.
- TenSquare3: XBSX-labelled shared Golden reference.
- Neoseeker and Fandom-derived listings: search-indexed/retrieval-limited or direct page access unavailable as recorded above.
- No direct North American Nintendo Switch capture or player-save observation was made.

### Research impact

This follow-up strengthens the Quest 42 interpretation for Quest 55, Quest 2 for Quest 56, and Fire Signal for Quest 57. It does not resolve all conflicts, prove player-specific quest acceptance/completion, or complete November's 390 formal date/category classifications, central coverage reconciliation or separate player-facing readiness review. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.

## November source follow-up — quest-chain cutoff and date comparison (2026-12-03)

Research/documentation only. These checks do not assign formal November date/category statuses or alter canonical data and coverage totals.

### Quest 52 cutoff

The directly opened [GameRiv Persona 4 Golden side-quest guide](https://gameriv.com/persona-4-golden-all-side-quests/) explicitly lists the Quest 52 chain's cutoff as before November 17. Its Quest 30, 35, 36, 43 and 52 rows consistently use the same cutoff. This agrees with RPG Site, the Vita-labelled GameFAQs Activities reference, the PS4-labelled Zoel quest guide, and the Steam Community All Quests Guide. The Japanese Golden Privespa page instead gives November 23 as the linked series' final deadline.

The November 17 cutoff is now supported by several English Golden/community references and is the stronger conservative deadline. Preserve Privespa's November 23 claim as a genuine discrepancy; do not reinterpret it as a confirmed grace period. ArcanaFuse's missables guide (directly opened December 3) independently warns that the chain is time-limited in mid-November but explicitly says the exact day is reported by only one source, so it is broad corroboration, not an independent exact-date confirmation.

### Quest 53 first-availability date

The directly opened GameRiv quest table lists October 31 and Quest 52 completion as the prerequisite. This agrees with RPG Site, the Vita-labelled GameFAQs Activities reference, the Japanese-guidebook-derived Golden Calendar, and the Fandom-derived request table. Privespa and the PS4-labelled Zoel quest guide list November 1; Neoseeker's indexed November 7 day entry is a later selected-route mention, not evidence of first availability.

Assessment: **October 31 remains the best-supported first-availability date**, with November 1 retained as a platform/source disagreement and November 7 retained as a selected-route/indexed chronology observation. ArcanaFuse speculates that Quest 53 may share the mid-November cutoff, but its own wording is uncertain and the reviewed quest tables do not consistently establish a separate Quest 53 expiry. Do not classify Quest 53 as confirmed to expire on November 17.

### Quest 55–57 comparison update

GameRiv's directly opened quest table independently supports the Quest 47 prerequisite for Quest 55, the Quest 2 prerequisite for Quest 56, and Fire Signal x3 for Quest 57. This reinforces the already recorded split on Quest 55 (Quest 42 versus Quest 47), strongly reinforces Quest 2 for Quest 56 against RPG Site's Quest 1 and the Fandom-derived Quest 3 listing, and adds another direct Golden-specific reference for Fire Signal against the Assault Signal label used by Neoseeker/Fandom-derived references. The hXcHector follow-up above continues to support Quest 42, Quest 2 and Fire Signal. Keep the Quest 55 prerequisite unresolved because source counts alone do not establish independence; Quest 56 and Quest 57 currently favour Quest 2 and Fire Signal respectively.

### Access and platform

- GameRiv: [Persona 4 Golden: All Side Quests](https://gameriv.com/persona-4-golden-all-side-quests/), directly opened December 3; published January 26, 2023, updated November 23, 2023; Golden-specific, console/platform unspecified. Relevant rows are Quest 30–59 (page lines 189–270).
- ArcanaFuse: [Persona 4 Golden Missables](https://arcanafuse.com/p4-golden/guides/missables/), directly opened December 3; updated August 9, 2026; platform unspecified. Relevant November notes are lines 125–143.
- Existing RPG Site, Privespa, GameFAQs Vita/PS4, Steam Community, SteamSolo, TenSquare3 and Neoseeker platform/access labels remain unchanged.
- No direct North American Nintendo Switch capture or player-save observation was made.

### Research impact

The November 17 cutoff is better corroborated, while the November 23 Privespa claim remains unresolved. October 31 is strengthened as Quest 53's first-availability date; November 1 remains a competing source claim, and November 7 is not promoted to first availability. Quest 55 remains conflicted; Quest 56 and Quest 57 have stronger leading candidates. November remains OPEN pending formal date/category classifications, central coverage reconciliation and player-facing readiness.


## November source follow-up — Tanaka late-November broadcast and purchase-state distinction (2026-12-03)

Research/documentation only. This adds a source comparison; it does not assign formal date/category classifications, change canonical data or central coverage totals, or complete November's readiness review.

### November 27 Tanaka discrepancy

A direct inspection of [Megami Tensei Wiki — Tanaka's Amazing Commodities](https://megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities) adds a useful distinction between **watching a programme** and **being able to place an order**. Its Persona 4 Golden item table lists November 6, 13 and 20 offers, then resumes January 10; it contains no November 27 item pair (directly opened December 3, lines 68–102). The same page's shared Persona 4 / Persona 4 Golden mechanics summary says that during the November fog period the programme changes to emergency-supply sets priced at ¥29,800 that sell out immediately, leaving the player unable to purchase from the programme (lines 40–42 and the linked Golden schedule context at lines 68–70). The wording is not sufficiently version-specific to treat it as direct Golden or Switch proof, and it does not establish whether the television broadcast itself remains viewable on November 27.

This gives a plausible, but unconfirmed, explanation for the existing disagreement:
- TenSquare3's XBSX-labelled November daily walkthrough records watching Tanaka's programme on November 27 (selected-route example; no offer pair stated).
- The Japanese-guidebook-derived Golden Calendar's November 27 row has no shopping-programme marker.
- The itemized Golden offer table has no November 27 set and stops after November 20 before resuming January 10.
- The general P4/P4G mechanics summary distinguishes programme availability from purchase availability during the November fog period.

**Assessment:** retain November 27 as a source conflict. Do not add an offer, infer an item pair, or convert the item-table omission into proof that the programme cannot be viewed. Record the distinction as a research lead only; direct North American Switch capture remains unavailable.

### Source access and platform

- Megami Tensei Wiki, [Tanaka's Amazing Commodities](https://megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities): directly opened December 3; Golden item table and shared P4/P4G mechanics text inspected. Japanese-guidebook/community-wiki-derived secondary reference; no console build specified and not direct Switch capture.
- TenSquare3, [November daily walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/november): XBSX-labelled shared Golden guide; its November 27 entry is a selected-route example.
- Megami Tensei Wiki, [Calendar in Persona 4 Golden](https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden): Japanese-guidebook-derived Golden calendar; its November 27 row omits a shopping marker. The page's own date/availability caveat remains applicable.

No item-level offer, order or delivery on November 27 is verified. No direct North American Switch observation or player-save state was used. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


## November source follow-up — November 1 school-answer correction, Quest 54 date reconciliation and November 27 programme evidence (2026-12-03)

Research/documentation only. This adds source comparisons; it does not assign formal November date/category classifications, change canonical data or central coverage totals, or complete the player-facing readiness review. No direct North American Nintendo Switch capture was made.

### November 1 school-answer discrepancy

Four directly inspected Golden/Vita answer references agree on the November 1 classroom answer:
- [RPG Site — Persona 4 Golden school answers](https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions), directly opened December 3; November/December section, lines 207–210.
- [PC Gamer — Persona 4 Golden classroom answers](https://www.pcgamer.com/persona-4-golden-classroom-quiz-answers/), directly opened December 3; November section, lines 676–699.
- [VGKAMI — Complete Classroom Answers Guide](https://vgkami.com/persona-4-golden-complete-classroom-answers-guide/), directly opened December 3; November section, lines 121–138.
- [GameFAQs — School Questions Guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/68731), directly opened December 3; explicitly Vita-labelled, November table, lines 230–247.

A conflicting November 1 lesson appears in [Zoel's GameFAQs walkthrough](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387), at lines 5059–5061. Although the GameFAQs page is listed under PS4, the guide body identifies itself as a Vita walkthrough (lines 121–124) and explicitly says most of its content is based on the PS2 guide, with new content revised from Vita (lines 174–198). The conflicting November 1 entry therefore appears to be a carried-over legacy entry rather than an equally supported Golden answer. The same walkthrough also lists the correct November 1 datebook context elsewhere, so do not use that one copied lesson line to override the four agreeing Golden/Vita answer references.

**Assessment:** the Golden-specific November 1 answer is strongly cross-supported. Retain the Zoel line as a source-quality caveat, not as an unresolved equal-weight answer conflict. This is still guide evidence, not direct Switch observation.

### Quest 54 earliest availability versus selected-route appearance

The directly inspected quest references give competing date presentations:
- [RPG Site — Persona 4 Golden Quests Guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards): directly opened December 3; Quest 54 entry lists November 1 and places the request-giver in Okina City (lines 283–286).
- [GameFAQs — Uruhara Quest Guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/67176): directly opened December 3; explicitly Vita-labelled; Quest 54 says “Starting 11/1,” no quest prerequisite, and describes the Okina request and later follow-up steps (lines 632–644).
- [GameFAQs — Zoel chronological walkthrough](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387): directly opened December 3; the page is listed under PS4 but the guide body identifies itself as Vita and notes substantial PS2-derived material. Its November 1 entry lists Quest 54 as available (lines 5051–5076).
- [GameFAQs — RagingTasmanian walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65652): directly opened December 3; explicitly Vita-labelled; its November 3 daily entry says Quest 54 is available that day (lines 8728–8745).
- [Neoseeker — November walkthrough](https://www.neoseeker.com/p4golden/November): search-indexed excerpt says Quest 54 is available on November 3; direct page retrieval remains unavailable.
- [GameFAQs — Activities 100% Guide](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities): directly opened December 3; explicitly Vita-labelled; its Quest 54 row gives “November 6th?” with a question mark and lists unlocking Okina City as a requirement (lines 343–357).

**Assessment:** November 1 is the best-supported earliest listed availability date because the Golden-specific RPG Site quest guide and the Vita quest catalogue both explicitly date the quest to November 1, with a further chronological guide also listing it that day. November 3 is a later daybook/selected-route availability mention, not proof of first availability. The November 6? Activities entry is explicitly uncertain and ties access to unlocking Okina City. Keep first eligibility, Okina access, actual request acceptance and subsequent daily progress distinct. The evidence does not establish that every save can accept the request on November 1; scooter-route access remains a condition. Do not erase the November 3 and November 6? source claims.

### November 27 shopping-programme viewing versus item availability

A further direct source now supports the distinction between programme viewing and useful purchase availability:
- [GameFAQs — RagingTasmanian Vita walkthrough](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/65652): directly opened December 3; explicitly Vita-labelled; its November 27 entry says the shopping programme can be watched but has nothing useful for sale (lines 9642–9646).
- [TenSquare3 — November daily walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/november): XBSX-labelled shared Golden guide; its selected-route November 27 entry records watching the programme.
- [Megami Tensei Wiki — Calendar in Persona 4 Golden](https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden): Japanese-guidebook-derived calendar; its November 27 row has no shopping-programme marker. The page itself warns that date and availability discrepancies can occur.
- [Megami Tensei Wiki — Tanaka's Amazing Commodities](https://megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities): directly opened December 3; the itemized Golden offer table lists November 6, 13 and 20, then resumes January 10, with no November 27 item pair. Its shared P4/P4G mechanics text is not sufficiently version-specific to prove the Golden or Switch broadcast state.

**Assessment:** the additional Vita walkthrough corroborates that a November 27 programme-viewing entry exists in another selected route, while also saying it offers nothing useful. This makes programme viewing more plausible than the calendar omission alone suggested, but it does not establish the actual broadcast state on every route or identify any November 27 item pair. Retain the calendar/source discrepancy and the item-level gap. Do not invent an offer or classify an empty offer-table row as proof that no broadcast occurred.

### Research impact and limits

- November 1 classroom-answer evidence is now strongly reconciled; the contrary Zoel line is downgraded because the guide itself discloses substantial PS2-derived carryover.
- Quest 54's earliest listed availability now favours November 1, conditional on Okina access; later November 3 and uncertain November 6? route records remain visible.
- November 27 programme viewing has an additional Vita walkthrough reference, but the exact offer remains unverified and the Golden Calendar still disagrees.
- No formal November date/category status, central coverage total, canonical data, UI, test, player-save state or readiness result changed.
- No North American Switch capture was made. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


## November source follow-up — independent quest-table comparison (2026-12-03)

Research/documentation only. This follow-up adds a directly opened supplementary Golden quest reference and an indexed bilingual item-name cross-check. It does not assign formal November date/category classifications, change canonical data or coverage aggregates, complete player-facing readiness, or establish direct North American Nintendo Switch behaviour.

### Sharbit Guide comparison

- Source: [Sharbit Guide — P4G Quest #51–#60 Guide](https://jusgameguide.wordpress.com/2018/04/25/quest-51-60-guide/), directly opened December 3, 2026; page shows original publication April 25, 2018 and an update marker December 7, 2024. Golden-specific; console/platform not stated. Relevant sections: Quest 51–59, page lines 16–170.
- Its date/prerequisite table gives Quest 51 as October 12 with Quest 24 complete; Quest 52 as October 12 with Quest 36 complete; Quest 53 as October 31 with Quest 52 complete; Quest 54 as November 1; Quest 55 as November 12 with Quest 42 complete; Quest 56 with Quest 2 complete; Quest 57 with Quest 46 complete and the reward label Assault Signal x3; Quest 58 with Quest 33 complete; and Quest 59 with Quest 39 complete.
- The November 1 Quest 54 date independently agrees with the RPG Site and Vita Uruhara earliest-date claims. It does not remove the Okina access and actual acceptance conditions recorded in the earlier follow-up.
- Quest 55 adds another directly accessed Golden-specific reference for Quest 42, agreeing with hXcHector, the Vita-labelled chronological/Activities material and the Japanese Golden Privespa page. RPG Site, GameRiv and SteamSolo instead list Quest 47. The prerequisite remains a genuine conflict; do not decide by raw source count because some guides may share source ancestry.
- Quest 57 adds a directly accessed Golden-specific source for the Assault Signal x3 label. RPG Site, GameRiv, hXcHector and SteamSolo use Fire Signal x3. Preserve the item-name disagreement; the current evidence does not establish whether the names are equivalent localizations, an older label, or an error.
- Quest 51's October 12 date is an additional conflict against existing October 9 and October 13 claims. This is a cross-month source note only; do not reopen October. Keep the date claim visible for later targeted reconciliation if it affects November lifecycle assumptions.

### Quest 52 reward-name cross-check

Privespa's Japanese Quest 52 entry gives 宝玉輪. The bilingual Bead Chain item reference returned by search maps 宝玉輪 to the English item name **Bead Chain**; Sharbit independently labels the Quest 52 reward Bead Chain. This supports the English reward identity and removes the need to treat the Japanese string itself as an unresolved different reward. The item-reference page was search-indexed rather than directly opened, so retain that access limitation. Privespa remains directly opened Japanese Golden evidence; Sharbit is directly opened Golden-specific evidence with platform unspecified. No Switch capture was made.

### Research impact

The added source strengthens the Quest 42 side of the Quest 55 prerequisite disagreement, while leaving the Quest 47 side intact. It adds an Assault Signal label reference against the better-supported Fire Signal wording in other English sources. It supports Quest 52's Bead Chain reward translation and adds an October 12 date claim for Quest 51. No formal November classifications, central coverage totals, canonical gameplay data, UI, tests or save structures changed. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


## November source follow-up — Japanese item register and Steam quest guide comparison (2026-12-03)

Research/documentation only. This follow-up directly checks the remaining English/Japanese reward-name disagreement and adds another community quest-table comparison. It does not change canonical data, formal November classifications, central coverage totals, UI, tests or save structures.

### Quest 57 reward identity

- [Omoteura — Persona 4 Golden consumable item data](https://omoteura.com/persona4/p4g/item01.html), directly opened December 3; the page identifies itself as Persona 4 Golden-specific and separates its Golden guide from its PS2 Persona 4 guide. The item entry for **強襲の狼煙** lists Quest No. 57 as a quest-reward source (directly inspected lines 651–663). This independently ties the Japanese item identity to the same quest.
- [Privespa — Persona4 the Golden: Quests](https://privespa.org/p4g/quest.html), directly opened December 3; its Quest 57 entry lists three **強襲の狼煙** (lines 815–825).
- [Steam Community — Volmer, Quests Guide: A list of all quests and how to complete them](https://steamcommunity.com/sharedfiles/filedetails/?id=2132194286), directly opened December 3; posted June 16, 2020, platform/build unspecified. Its Quest 57 entry lists **Assault Signal x3** (lines 613–620). Its Quest 55 entry also lists Quest 42 as the prerequisite (lines 597–603).
- The search-indexed bilingual Persona 4 Golden item reference maps **強襲の狼煙** to English **Assault Signal** (search result only; direct open was unavailable). This is consistent with the Steam Community English quest table and the Japanese Golden item/quest records. Do not describe the bilingual item page as directly opened.

**Assessment:** the item-name mapping is now strongly supported as **Assault Signal x3** for Quest 57. The Japanese Golden item register explicitly connects the Japanese item to Quest 57, and the English Steam Community quest table gives the English item name. The RPG Site, GameRiv, hXcHector, SteamSolo and XBSX-labelled TenSquare3 entries that say Fire Signal remain recorded as contrary source wording, but should no longer be treated as equally supported item identity. Possible shared guide ancestry has not been ruled out, and no direct North American Switch capture was made.

### Quest 55 prerequisite

The same directly opened Steam Community guide lists Quest 42 as the prerequisite for Quest 55. This agrees with the directly inspected Privespa Japanese Golden quest entry, Sharbit's Golden-specific table, hXcHector's Golden guide and the previously registered Vita-labelled references. RPG Site, GameRiv and SteamSolo list Quest 47. The new source strengthens the Quest 42 side but does not settle guide independence or establish direct Switch behaviour. Preserve the Quest 42 / Quest 47 disagreement; do not decide by source count alone.

### Source limitations and impact

- Omoteura and Privespa are Japanese-language Golden-specific references with no console build stated; neither is direct Switch capture.
- The Steam Community guide is community-authored and platform-unspecified. Its presence on Steam does not establish that it was captured from the PC build or from a Switch build.
- The bilingual item crosswalk was search-indexed only. The directly opened Japanese item register plus English quest table provide a second route to the same mapping, but keep the retrieval limitation visible.
- No direct North American Switch observation, player-save state, formal date/category classification, central aggregate, canonical gameplay record, UI or test was changed. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


## November 2011 — US-English source-only follow-up (2026-12-03)

**Scope correction:** the current November research pass is restricted to English-language sources that can be tied to the United States or the North American English release. Do not use Japanese guidebook-derived calendars, Japanese-language playthroughs, or guides/playthroughs published by organizations based outside the United States to establish or resolve November claims. Older citations remain in the historical record for provenance, but they are not eligible evidence for this US-only pass unless the source is independently shown to be US-based. Do not infer a creator's nationality from an English video, US-hosted website, or platform label.

### Directly checked US source

- **PC Gamer — “Persona 4 Golden classroom answers”**: https://www.pcgamer.com/persona-4-golden-classroom-quiz-answers/
  - Access: directly opened 2026-12-03; English article.
  - Author: Tyler Wilde; the article's author profile identifies him as PC Gamer Editor-in-Chief, US.
  - Platform/build: the article does not specify a console build or direct Switch capture. Treat it as US editorial reference for the English-language Golden answer set, not as Switch gameplay evidence.
  - Exact November coverage: classroom questions on 11/1, 11/4, 11/7, 11/11, 11/17, 11/22, 11/24, 11/25 and 11/26; the November 28–30 final-exam answer sequence.
  - Research use: independently corroborates the existing November classroom-answer dates and answer set. It does not establish availability of activities, route-specific schedules, job acceptance, quest completion or optional invitation state.
  - Limitations: static answer reference; no daily playthrough, save state or capture provenance.

### US creator playthrough lead — not yet date-verified

- **JohneAwesome — Persona 4 Golden full commentated playthrough**: https://www.youtube.com/channel/UCeZodk5zRQFCR5zj5T1MO4Q
  - Country: Let's Play Index identifies the creator as United States / American; checked 2026-12-03.
  - Language/format: English, commentated multi-part playthrough.
  - Platform: creator's video descriptions identify the series as PlayStation Vita. This is not a Switch recording.
  - Research use: eligible US creator lead for date-level visual/audio verification where a November episode can be identified.
  - Current access limitation: the channel's November in-game-date-to-episode mapping has not yet been established from directly reviewed episode content. Do not classify any November date from this series until the relevant episode and in-game date are directly confirmed.
  - Supporting index: https://www.letsplayindex.com/channels/14915-johneawesome/videos/persona-4-golden-2012 (identifies the creator's country and lists the series); platform description example: https://www.youtube.com/watch?v=OBGqTRe68gk (Part 1, Vita, commentated walkthrough).

### Excluded from this US-only pass

- **RPG Site quest guide**: https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards — English, but RPG Site's own About page states its parent/operator companies are based in the United Kingdom. Exclude it from US-only adjudication; do not use it to resolve quest dates or prerequisites in this pass.
- **hXcHector walkthrough**: https://www.hxchector.com/persona-4-golden-walkthrough/case-reopened/ — English and directly accessible, but the author's/site country was not verified in this check. Exclude pending proof of US origin.
- **GameFAQs contributor guides**: GameFAQs is a US-hosted platform, but the individual guide authors' country is not established by the guide listing. A US host alone does not prove US authorship. Keep any such guide as an unqualified English reference only; do not count it as a confirmed US creator playthrough.
- **Japanese guidebook-derived calendars and Japanese-language sources**: not used in this pass. Existing historical source notes are retained rather than silently erased, but they cannot settle November classifications under the narrowed scope.

### Current conclusion

The US-authored PC Gamer reference verifies the November classroom-answer set, but it is not a playthrough. A US creator's full Vita playthrough has been identified, but its November episode/date mapping remains unverified. Therefore this pass has **not** completed the November date-level playthrough audit and does not close November. No source has been treated as direct North American Switch capture.


### Exact answer claims checked in the US-authored PC Gamer reference

The directly opened article lists the following November classroom answers:

| Date | Answer |
|---|---|
| 11/1 | Geometric shapes |
| 11/4 | A cuckoo |
| 11/7 | No country |
| 11/11 | Namib |
| 11/17 | Bride ale |
| 11/22 | A book of maps |
| 11/24 | Fibonacci sequence |
| 11/25 | Khufu |
| 11/26 | Mochi |

It also lists the November 28–30 final-exam sequence: 11/28 **Italian Food / Geometric shapes**; 11/29 **Khufu / Atlas**; 11/30 **Bridal / A cuckoo**. These are reference answers, not observations from a playthrough or a direct capture. The PC Gamer byline and author profile identify Tyler Wilde as Editor-in-Chief, US.


## User-used reference register — IGN Persona 4 Golden day pages (2026-12-03)

The user identified the following page as a reference they personally use:

- **IGN — Persona 4 Golden, June 9th**: https://www.ign.com/wikis/shin-megami-tensei-persona-4-golden/June_9th
  - Role: user-used practical reference. Record this because it is part of the user's established research workflow.
  - Access on 2026-12-03: direct page retrieval was blocked by the web access layer (robots restriction). The page contents were therefore **not** independently inspected in this check.
  - Page contributor/byline: not verified.
  - Platform/build: not verified.
  - Claim-level evidence: none newly extracted or adjudicated from this page in this update.
  - Geographic/source-origin status: not established for this individual wiki page or its contributor. Do not infer US authorship or US-only eligibility solely from the IGN brand, the URL, or the user's personal use of the page.
  - Research handling: retain it as a user-used reference and a candidate source to consult when relevant date pages are accessible. Before using a specific claim, inspect the page, record its contributor/source provenance where available, identify platform/build limitations, and corroborate important claims. During the current November US-only pass, do not use it to resolve a claim unless its relevant evidence and eligibility under that pass are independently established.
  - Scope: this note does not assert that the June 9th page is part of November research, does not alter any June closure record, and does not change November's open status.

This distinction is intentional: a source can be useful in the user's personal workflow without automatically becoming independently verified or eligible evidence for every research question.


## November US-creator playthrough metadata follow-up — 2026-12-03

**Scope:** source discovery and access/provenance checking only. This does not classify any November date or close the month.

- Re-opened the [Let's Play Index JohneAwesome channel record](https://www.letsplayindex.com/channels/14915-johneawesome/videos/persona-4-golden-2012). The page identifies the creator as **United States / American** and indexes the Persona 4 Golden series. This verifies the creator-origin lead for the current US-only pass; it does not verify the location of every recording or the date shown in a particular episode.
- Checked the indexed YouTube metadata for series episodes **71–75**: [Part 71](https://www.youtube.com/watch?v=m6varT0PTjQ), [Part 72](https://www.youtube.com/watch?v=tS42NIpcJtI), [Part 73](https://www.youtube.com/watch?v=uzkBLFwZX80), [Part 74](https://www.youtube.com/watch?v=6mgtLYgsfdk), and [Part 75](https://www.youtube.com/watch?v=vRHFNeLmWlQ). The descriptions identify the series as an English, commentated PlayStation Vita walkthrough. The search/index metadata was inspected; the videos themselves were not played or frame-reviewed in this pass.
- These episode records do **not** expose a verified November in-game date in the inspected metadata. Do not infer a date from upload order, episode number, title, or chronology. No November date-level claim is promoted from this source yet.
- Platform limitation: Vita, not North American Nintendo Switch. Use only as supplementary US-creator playthrough evidence if a relevant episode can later be tied directly to an on-screen in-game date and the relevant claim can be inspected.
- The [IGN June 9th page](https://www.ign.com/wikis/shin-megami-tensei-persona-4-golden/June_9th) remains registered as the user's personally used reference. Direct page access remains blocked in this environment; contributor attribution, page contents and platform/build are still unverified. It is not eligible to settle a November claim under the US-only filter until those details are independently established.
- No new date-level November fact was confirmed in this pass. The US-authored PC Gamer answer reference remains the only currently verified US-authored editorial source in the November register; it is not a playthrough and does not establish daily activity availability.
- No formal classifications, canonical data, coverage totals, application code, UI, tests or save structures changed. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


## Active November source-policy correction — 2026-12-03 (supersedes earlier US-only/video lead)

The user's latest direction narrows the workflow to **reuse, not source discovery**. This section is the active rule for the November research pass and supersedes the earlier US-only origin filter and the creator-playthrough lead recorded below for historical provenance.

### Accepted active evidence pool

- Use the existing English-language guide websites and references already registered in this file. Do not search for or add new websites, creators, guides or sources.
- **IGN is an accepted practical reference.** The user personally uses IGN's Persona 4 Golden day pages, including the registered June 9 page. Do not reopen whether IGN belongs in the source pool. When a relevant page is accessible, inspect the claim being used and record what the page actually establishes. User use of IGN establishes its practical relevance, not a platform/build claim for every page.
- Use the existing Switch-specific references where applicable. Preserve the source's actual platform label and limitations. Keep Vita, Xbox/XBSX, PC, platform-unspecified, shared Golden and Switch evidence distinguishable. A source is not direct Switch capture unless the source itself establishes that.
- The previous US-only publisher/creator-origin filter is withdrawn. Do not apply it to the active November research. Existing English-language sources from the registered pool may be used with their documented provenance and platform caveats.

### Explicit exclusions

- No video guides, YouTube walkthroughs, creator playthroughs, episode metadata, descriptions, transcripts or video-derived evidence.
- Stop all JohneAwesome research. The earlier creator-origin and episode-metadata notes are retained solely as historical provenance and are not an active research lead or admissible evidence for the current pass.
- Japanese-language/Japanese-guidebook material is not part of the active English-language source pass. Existing historical notes remain in the record but must not be used to expand the active source pool.

### November progress and remaining evidence boundaries

The existing source register and dated follow-ups already contain the November source comparisons. Reuse those findings rather than repeating settled checks. The current research task is date-level reconciliation across the existing 30-date review, not bibliography growth. In particular:

- Preserve the currently documented Quest 53 earliest-date disagreement (October 31 versus November 1) and distinguish first availability from a later walkthrough mention.
- Preserve Quest 54's November 1 earliest listed date alongside later route/daybook mentions and its Okina access condition; do not conflate availability, access, acceptance and progress.
- Keep Quest 55's Quest 42 versus Quest 47 prerequisite conflict unresolved. Existing English references support both sides and guide ancestry is not fully established.
- Keep Quest 56's Quest 1 versus Quest 2 conflict visible.
- Quest 57's English references disagree between **Assault Signal x3** and **Fire Signal x3**. The earlier historical cross-language comparison favoured Assault Signal, but Japanese-language evidence is outside the active English-language pass; therefore keep the English reward label unresolved here and do not use that Japanese comparison to settle it.
- Keep Quest 58's Quest 33 versus Quest 19 prerequisite discrepancy visible.
- Keep November 27 Tanaka programme viewing separate from purchase availability. Existing sources do not establish a November 27 item pair; do not invent one or treat a missing item-table row as proof that no programme could be viewed.
- Daily candidate rosters, selected-route job examples, shop inventory, and invitation receipt/acceptance/completion remain subject to their documented indexing, route, platform and save-state limitations. Do not promote a selected route to universal availability.

No new source was added by this policy correction. No formal date/category classifications, central coverage totals, canonical gameplay data, application code, UI, tests or save structures were changed. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.


## November English-source recheck and date-level reconciliation — 2026-12-03

**Scope:** re-opened only the already-registered [RPG Site Persona 4 Golden quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards) and [Steam Community Volmer quest guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2132194286). No source discovery or additions. RPG Site identifies itself as a Persona 4 Golden quest guide but does not state a console/build. SteamSolo is a community-authored English guide hosted on Steam; its host does not establish PC capture or platform. Neither is direct North American Switch evidence.

### Directly rechecked claims

- RPG Site's directly inspected Quest 53 entry lists **October 31**, with Quest 52 completed as prerequisite. SteamSolo lists **November 1**, with Quests 43 and 52 completed. Existing GameRiv independently supports October 31. Keep October 31 as the better-supported earliest listed date while retaining November 1 as a real source discrepancy. Neoseeker's November 7 daily mention is a later selected-route/indexed observation, not proof of first availability. No reliable English-source evidence in this pass establishes a separate Quest 53 expiry.
- Both RPG Site and SteamSolo list Quest 54 as available **November 1**. RPG Site identifies the Okina City woman and says to buy three Steak Skewers, feed the dog on successive days and wait for it to return. SteamSolo also begins November 1 and describes repeated daily interaction/feeding before returning to Okina. Existing Vita-labelled sources include November 1 listings, a November 3 daybook appearance and an uncertain November 6? Activities entry. Assessment: November 1 is the strongest earliest listed date; the later daybook entries do not supersede it. Keep scooter/Okina access, eligibility, actual request appearance, acceptance, each follow-up interaction and final return as distinct stages.
- Quest 55: RPG Site lists **Quest 47**; SteamSolo lists **Quest 42**. Existing English checks split further: GameRiv supports Quest 47; hXcHector supports Quest 42. The older Vita-labelled Activities/Zoel references also support Quest 42. Preserve the disagreement; do not decide by simple source count or assume guide independence.
- Quest 56: RPG Site lists **Quest 1**; SteamSolo lists **Quest 2**. Existing GameRiv, hXcHector and Vita-labelled references support Quest 2. Current evidence substantially favours Quest 2, but retain RPG Site's Quest 1 claim as a source-specific outlier.
- Quest 57: RPG Site lists **Fire Signal x3**; SteamSolo lists **Assault Signal x3**. Existing GameRiv, hXcHector and XBSX-labelled TenSquare3 support Fire Signal; Neoseeker and SteamSolo use Assault Signal. Preserve both English labels. Do not normalize them or claim they are equivalent without admissible item-level English evidence.
- Quest 58: RPG Site and SteamSolo both list **Quest 33** as prerequisite. Existing GameRiv also supports Quest 33; Vita-labelled Activities/Zoel references list Quest 19. Quest 33 is the stronger Golden-guide reading, but retain the supplementary Vita-source discrepancy and do not claim Switch verification.

### Deadline and activity reconciliation

- The existing English quest guides support a cutoff **before November 17** for Quests 30, 35, 36, 43 and 52. November 16 is the conservative last-safe completion date. Do not include Quest 53 in that cutoff: the suggestion that it may also expire is speculative, not established by the checked quest tables.
- The November 27 TenSquare3 entry is XBSX-labelled and selected-route evidence. It records watching Tanaka's programme but does not provide an item pair. The previously noted contrary no-programme statement is from the Japanese-guidebook-derived Golden Calendar, excluded from the active English-language evidence pass. Current active English evidence therefore supports only the selected-route programme-viewing note; it does not establish itemized offer contents, universal purchase availability or a confirmed no-programme result.
- The November datebook's daily roster provenance remains mixed and must be represented as such: Neoseeker is PC-labelled and its November page is indexed/retrieval-limited; TenSquare3 is XBSX-labelled and route-specific; Zoel is Vita-labelled; RPG Site/SteamSolo do not state a console build. None is direct Switch capture.
- The three-period weather values in `data/october-november-calendar.js` are sourced from the Japanese-guidebook-derived Golden Calendar. Because Japanese-language/guidebook-derived material is excluded from this active English-source pass, those values are historical/source provenance only for this task. Do not describe them as independently English-cross-checked or as North American Switch facts. This does not authorize editing the canonical calendar file during Phase 1.
- Existing candidate lists remain conditional, route-specific and non-exhaustive. Invitation receipt/acceptance/completion and job acceptance/completion remain save-dependent. No blank roster or missing inventory row proves universal absence.

### Impact and remaining limits

This recheck sharpens the English-source evidence hierarchy for Quest 53–58 and clarifies which November 27 and weather claims are outside the active source policy. It does not complete the formal 390 date/category classifications, central coverage reconciliation or player-facing readiness gate. No canonical data, classifications, aggregates, application code, UI, tests or save structures changed. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.
## November date-level activity reconciliation — English-source pass (2026-12-03)

**Scope:** a 30-date pass over the already-indexed November daybook, existing English quest/answer/book/job/TV/Fusion Forecast references, and the existing per-link Optional Events index. No new source was discovered. This section supersedes older source-follow-up wording where it conflicts with the active English-only policy. It is a research note, not a formal 390-cell classification.

### 1. Date-by-date candidate and activity reconciliation

The Arcana lists below reproduce the existing Neoseeker November day/night candidate index. Neoseeker identifies its walkthrough as PC-oriented; direct page retrieval remains blocked and the lists are search-indexed. They are route/source candidates, not guaranteed availability or exhaustive North American Switch rosters. An em dash means that no candidate was listed in that source's relevant slot, not that no activity exists in-game.

| Date | Neoseeker daytime candidates | Neoseeker evening candidates | Date-specific English-source notes |
|---|---|---|---|
| Nov 1 | Chariot, Priestess, Fortune, Sun, Strength, Hanged Man | Justice, Tower, Jester, Moon, Magician | Quest 54 earliest listing; Adachi Jester Rank 6 checkpoint; classroom answer; California Rolls lunch method; Yomenaido additions The Final Lesson and World Class Bugs. |
| Nov 2 | Emperor, Fortune, Strength, Moon, Hanged Man | Hierophant, Devil, Fortune, Chariot | Fridge interaction; possible room-entry message/invitation prompt is conditional and not a guaranteed appointment. |
| Nov 3 | — | Justice, Devil, Tower, Lovers, Emperor | Public holiday; Neoseeker's later Quest 54 mention is not its earliest availability date. |
| Nov 4 | — | — | Investigation/fixed evening restriction; no normal evening candidate in the indexed list. Classroom answer. |
| Nov 5 | — | — | Fixed all-day restriction; no normal free-time candidate in the indexed list. |
| Nov 6 | Aeon, Death | — | Next rescue window opens; new dungeon access is route/story dependent. Tanaka offer itemized in the existing XBSX table. |
| Nov 7 | Magician, Chariot, Priestess, Fortune, Sun, Hanged Man, Temperance | Lovers, Strength, Emperor | Classroom answer; Neoseeker's Quest 53 mention is a later route observation, not first availability; Croco Fur/costume checklist note. |
| Nov 8 | Chariot, Priestess, Fortune, Sun, Strength, Hanged Man | Tower, Moon, Magician | Regular candidate schedule; conditional on rank, route, weather and story state. |
| Nov 9 | Priestess, Emperor, Fortune, Moon, Hanged Man, Aeon | Devil, Fortune, Chariot | Regular candidate schedule; selected-route Hospital Janitor example. |
| Nov 10 | Magician, Chariot, Priestess, Emperor, Strength, Sun, Moon, Hanged Man | Devil, Tower, Lovers, Emperor | Regular candidate schedule; candidate lists are not guarantees. |
| Nov 11 | — | Devil | Classroom answer; rainy-day source notes differ in weather detail; selected-route Hospital Janitor example. No English-source 30-day weather cross-check is complete. |
| Nov 12 | Magician, Chariot, Emperor, Lovers, Fortune, Strength, Temperance, Aeon | Tower, Fortune, Hanged Man | Quest 55 availability; prerequisite conflict Quest 42 vs Quest 47; selected-route Tutor example. |
| Nov 13 | Magician, Chariot, Priestess, Emperor, Lovers, Aeon, Death | Priestess, Chariot | Sunday; TV Shopping offer listed in TenSquare3; Fusion Forecast date. The TenSquare3 forecast page mislabels this Sunday as Monday. |
| Nov 14 | Magician, Chariot, Priestess, Fortune, Sun, Hanged Man, Temperance | Lovers, Strength, Emperor | Regular candidate schedule. |
| Nov 15 | Chariot, Priestess, Fortune, Sun, Strength, Hanged Man | Tower, Moon, Magician | Regular candidate schedule; do not turn a selected-route job example into a guaranteed shift. |
| Nov 16 | Priestess, Emperor, Fortune, Strength, Moon, Hanged Man, Aeon | Devil, Fortune, Chariot | Conservative last-safe day for the documented time-limited quest group: Q30, Q35, Q36, Q43 and Q52. |
| Nov 17 | Magician, Chariot, Priestess, Emperor, Fortune, Sun, Strength, Moon, Hanged Man | Devil, Tower, Lovers, Emperor | Cutoff boundary, not a safe completion day; classroom answer. Complete the documented group by Nov 16. |
| Nov 18 | — | Devil | Rainy-day schedule; selected-route Hospital Janitor example; source-specific evening candidate only. |
| Nov 19 | — | Tower | Rainy-day schedule; candidate lists remain source-specific; no universal absence inference. |
| Nov 20 | — | — | Rescue deadline; evening fixed/restricted. Tanaka offer itemized in TenSquare3. Do not treat it as an ordinary free-time day. |
| Nov 21 | — | Lovers, Strength, Emperor | Restricted school/club day ahead of exams; weather and candidate-source limitations remain. Selected-route reading example. |
| Nov 22 | Chariot, Priestess, Fortune | Tower, Moon | Q56–Q59 availability cluster; classroom answer; separate phone-call branches, room-entry trigger and day-invite candidates; optional visit candidate. |
| Nov 23 | Priestess, Emperor, Aeon, Death | Devil, Fortune | Public holiday; conditional follow-up only if prior prompt accepted; separate daytime invite and optional visit candidates. |
| Nov 24 | Magician, Chariot, Priestess, Fortune | Devil, Tower, Lovers, Emperor | Classroom answer; optional visit candidate; Fusion Forecast date; selected-route Tutor example. |
| Nov 25 | Lovers, Fortune, Temperance | Devil, Sun, Priestess, Magician | Classroom answer; optional visit candidate; selected-route reading and Daycare examples. |
| Nov 26 | Magician, Chariot, Emperor, Lovers, Temperance, Aeon | Tower, Fortune, Hanged Man | Classroom answer; optional visit candidate; Fusion Forecast date; selected-route Tutor example. |
| Nov 27 | Magician, Emperor, Lovers, Aeon, Death | Priestess, Chariot | Last regular free-time day before exams; optional visit candidate; one XBSX selected route records Tanaka programme viewing, but no Nov27 offer pair is itemized. |
| Nov 28 | — | — | Final exams occupy normal daytime/evening slots; two exam answer records. |
| Nov 29 | — | — | Final exams continue; two exam answer records. |
| Nov 30 | — | — | Final exams continue; two exam answer records. |

This table makes the 30 datebook headings traceable, but it does not convert the PC/indexed candidate lists into complete availability or negative findings. The source's explicit blank candidate lists on fixed-event/exam days remain scoped to that source and datebook representation.

### 2. Category reconciliation across the month

- **Classroom/exams/cooking:** the canonical answer owner already has November 1 classroom and cooking entries; classroom answers on Nov4, 7, 11, 17, 22, 24, 25 and 26; and two exam answers each on Nov28–30. The Nov1 classroom answer is **Geometric shapes**: RPG Site, SuperCheats, GameRiv, indexed Neoseeker and XBSX TenSquare3 agree. Zoel's conflicting line is in a guide that discloses substantial PS2-derived carryover; retain it as a source-quality caveat, not an equal-weight Golden answer. The Nov1 California Rolls lunch method is simultaneous mixing/cooking; “mix and cool simultaneously” is wording variation for the same method, not a separate recipe.
- **Quests:** Q54's best-supported earliest listed date is Nov1, with Okina/scooter access, request appearance, acceptance and repeated dog-feeding progress kept separate. Q55 is dated Nov12, but Quest42 vs Quest47 remains unresolved. Q56–Q59 are dated Nov22; Q56 favours Quest2 over RPG Site's Quest1, Q57 retains Assault Signal x3 based on the latest English Steam Community quest table while contrary Fire Signal wording remains in provenance, Q58 favours Quest33 while Vita sources say Quest19, and Q59's Quest39 prerequisite is consistent. Q53 is listed Oct31 by RPG Site/GameRiv and Nov1 by SteamSolo; Neoseeker's Nov7 is a later route mention. Do not assign Q53 the Nov16 cutoff without evidence.
- **Deadline chain:** the English-source set supports the before-Nov17 cutoff for Q30, Q35, Q36, Q43 and Q52. Use Nov16 as the conservative last-safe date. The Japanese-guidebook-derived Nov23 alternative remains historical provenance only and is excluded from the active English-source adjudication. Q52's prerequisite/date history is not fully uniform; keep the existing Q28 vs Q36 and date differences visible rather than silently simplifying the chain.
- **Books:** TenSquare3's complete 32-book list dates the final two Yomenaido additions, The Final Lesson and World Class Bugs, to Nov1. Neoseeker's indexed Nov1 entry records a selected-route purchase. Reading examples on Nov2, 21 and 25 are route examples; no new acquisition after Nov1 does not mean books already owned cannot be read.
- **Fusion Forecast:** TenSquare3's XBSX-labelled table lists positive forecast entries on Nov2, 3, 4, 7, 8, 9, 11, 12, 13, 15, 18, 19, 20, 24 and 26. Its table omits the other 15 dates, which is a source-scoped no-entry observation from this one English reference, not independent corroboration or direct Switch verification. The Japanese-guidebook-derived Golden Calendar comparison is excluded from the active pass. TenSquare3 mislabels Nov13 and Nov20 as Monday although both are Sundays; retain the date key and flag the weekday metadata error.
- **TV/shopping:** TenSquare3 itemizes Tanaka offers on Nov6, 13 and 20. Its selected-route Nov27 entry records watching the programme, but its offer table has no Nov27 item pair. The contrary no-programme statement is from the excluded Japanese-guidebook-derived calendar. Therefore there is no active English-source basis to assert a Nov27 bundle or a universal no-programme result. No dated full item-level inventory snapshots exist for Daidara, Shiroku Store or Shiroku Pub. The Nov1 bookstore additions and Nov7 Croco Fur note remain separate from Tanaka stock.
- **Jobs:** TenSquare3's XBSX selected route gives examples, not a universal schedule: Daycare Assistant on Nov7/25; Hospital Janitor on Nov9/11/18/23; Tutor on Nov12/17/20/24/26. The broader audit also records a Nov15 route example without a securely itemized job title/slot. The Daily Plan now surfaces named examples and that unitemized entry as conditional schedule candidates; Nov20 Tutor is explicitly noted as a Sunday example that conflicts with the general Tuesday/Thursday/Saturday schedule. Do not infer universal availability or job acceptance. Weekly job rules, free-slot occupancy, weather, stat gates, job-board acceptance and completion remain separate conditions.
- **Study:** the consulted per-link Optional Events index has no November special Social Link Study row. This is not a claim that ordinary desk/library studying is unavailable.
- **Evening hangouts, calls, day-off invites and outings:** the XBSX per-link Optional Events index records metadata-only candidates. Keep evening hangouts separate from ordinary evening Social Link candidates. On Nov22, Strength/Yosuke phone-call branches, room-entry trigger for a possible Nov23 special invite, Yosuke Day invite and other daytime visit candidates are distinct records. Nov23/24 Day invite candidates and Nov22–27 optional daytime visit candidates remain conditional. Receipt, acceptance, next-stage availability and completion are save-dependent. No scene content is recorded.
- **Weather:** the existing three-period November weather triplets derive from the Japanese-guidebook-derived Golden Calendar and are excluded from active English-source verification. The datebook's two-period weather values are not independently cross-checked across all 30 dates by the current English source set. Keep them labelled as existing reference data, not confirmed Switch weather.

### 3. Research result and remaining blockers

The English-source date-level reconciliation remains the evidence foundation. Phase 2 has added an explicit 390-row date/category classification matrix and connected it to the central runtime coverage view. Matrix-derived November status totals are **271 indexed/unverified, 48 verified-no-entry, 8 source-conflict, 13 source-cross-checked, 37 conditional-entry and 13 save-dependent**, with zero not-researched cells. These totals sum to 390 and match the date-level matrix. The 390-cell live-grid equality regression passes, and the full 3,978-cell aggregate has been updated. The Daily Plan surfaces selected-route job examples as conditional candidates with schedule/save caveats. The separate player-facing readiness review now PASSes with documented evidence limits; exact-head passing Actions verification remains pending, so November remains OPEN. The source pool cannot establish direct North American Switch availability; Neoseeker remains PC-labelled/indexed-only, TenSquare3 XBSX-selected-route, Zoel Vita, and RPG Site/SteamSolo platform-unspecified. These are documented evidence limits, not open-ended invitations to discover more sources.

No new sources were added during the Phase 2 implementation pass. The formal classifications and central coverage reconciliation are complete; the Daily Plan integration and regression checks are in place. The separate player-facing readiness gate and exact-head passing Actions verification remain pending. Historical status superseded: November is CLOSED; December Phase 2 is active and remains OPEN.

## December 2011 Phase 1 kickoff and initial English-source check — 2026-12-03

**Status:** December Phase 1 is active following November's formal closure. This is a source-reconciliation checkpoint, not a month closure. Reuse only the English-language guide websites and references already registered in this file. No source was added to the bibliography, and no video, creator playthrough, episode metadata or video-derived evidence was used.

### Existing baseline and boundaries

- The pre-existing `data/december-13-category-month-closure-audit.js` reviews 31 calendar labels × 13 categories (403 rows), including 52 fixed-skip/not-applicable cells for Dec 27–30 and 351 route-inclusive rows. It explicitly leaves the central coverage ledger and aggregate unchanged. Treat it as a month-level source-scope baseline, not formal 351-cell central-grid closure or a passed player-facing readiness gate.
- Reuse the existing late-calendar date index, December audit, optional-event index and prior source comparisons. Do not rebuild completed work or infer that the 403 review rows equal verified gameplay facts.
- Active English-language source pool already recorded above includes TenSquare3's XBSX-labelled December walkthrough and resource indexes, Neoseeker's indexed PC-labelled December walkthrough, Quest Compendium's December page, the PS4 PlayStationTrophies key-date guide, and the existing platform-unspecified English references. Preserve each source's real platform, version, access and route limitations. No direct North American Switch capture is established.
- The Japanese-guidebook-derived Golden Calendar remains in historical provenance but is excluded from the active English-language Phase 1 evidence pass. Its older claims must not be used to settle active conflicts.

### Directly inspected existing pages in this kickoff

- **TenSquare3 — December walkthrough:** https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/december. The directly opened page identifies itself as *Persona 4 Golden — Guide and Walkthrough (XBSX)*, by TenSquare3, version 2.8.7, updated 2025-12-18. Its December section begins with dated daily entries and school-answer records. This remains XBSX-labelled selected-route evidence, not Switch capture or an exhaustive availability roster. The page's first entries confirm that the guide is organized by dated daily records; do not copy guide-route omissions as universal no-entry.
- **Quest Compendium — December: Magatsu Mandala:** https://questcompendium.com/guides/persona-4-golden/december-magatsu-mandala/. The directly opened page reports **7 of 17 facts confirmed** at retrieval, so treat it as partially checked. It states a Dec 22 recommended clear date for preserving the Christmas Eve event, a Dec 24 absolute hard deadline, and claims a clear on Dec 23 or 24 skips directly to Dec 25. That is a source-specific claim, not settled consensus. Retain the competing Dec 23/24 destination and skip claims from the existing English sources; do not collapse the Dec 22 recommendation, Dec 23 route requirement and Dec 24 hard deadline into one date.
- **Neoseeker — December:** https://www.neoseeker.com/p4golden/December. Direct page retrieval was unavailable in this check. Existing search-index excerpts remain indexed-only evidence; the parent guide is PC-labelled. Do not upgrade its datebook candidates to directly inspected or Switch-verified facts.
- **PlayStationTrophies — Key Dates:** https://www.playstationtrophies.org/game/persona-4-golden-ps4/guide/persona-4-golden-key-dates-list.html. Direct retrieval was unavailable in this check. Retain its existing PS4-labelled supplementary status; do not infer content beyond the already registered excerpts.

### Consolidated December Phase 1 priorities

1. Reconcile the early Magatsu clear destination and calendar-skip claims, especially Dec 23 versus Dec 24, using only the already registered English sources. Record exact source wording and platform/version; leave unresolved if the existing pool does not settle it.
2. Keep three different timing concepts separate: Dec 22 conservative recommended cutoff for the Christmas Eve event, Dec 23 optional-route prerequisite deadline, and Dec 24 absolute rescue deadline. Verify which existing source supports each and whether its statement is route-specific or universal.
3. Reconcile the Dec 23 seasonal invitation trigger with the Dec 24 event. Track relationship eligibility, trigger, receipt, acceptance, event availability and completion as separate states. Do not reveal optional scene content.
4. Review the Dec 1–3 exam/route checkpoint and Dec 8 transition against the existing English daily guides and canonical answer owner. Preserve save checkpoints as metadata without exposing plot details in handoffs.
5. Cross-check the 11 already indexed positive December Fusion Forecast dates against the existing English forecast table; do not treat omissions as universal absence without complete source scope.
6. Keep selected-route job shifts conditional on job acceptance, stat gates, weekday/weather rules, actual free slots and whether the dungeon has already been cleared.
7. Preserve the source-scoped absence of new December book acquisitions and Tanaka offer rows. This does not establish that ordinary shops are closed or have no stock.
8. Keep costume checklist claims labelled as Vita supplementary evidence. Do not promote them to Switch facts.

No December canonical data, formal coverage classifications, central aggregates, application code, UI, tests or save structures changed in this Phase 1 kickoff. December remains OPEN. Optional hangouts/invitations/outings remain metadata-only, and the seven-day spoiler boundary remains in force.


## December 2011 Phase 1 follow-up — source refresh and deadline reconciliation (2026-12-03)

This follow-up reuses only references already registered in this file. No new guide/site was discovered or added. No videos, creator playthroughs, episode metadata or video-derived evidence was used. This is evidence/documentation only; no canonical data, formal date/category classifications, central coverage aggregates, UI, tests or save structures changed.

### Quest Compendium December page: refreshed state and exact deadline wording

- Directly opened the already-registered [Quest Compendium — December: Magatsu Mandala](https://questcompendium.com/guides/persona-4-golden/december-magatsu-mandala/) page on this check. Its footer now reports **23 of 30 facts checked, 7 still being checked** (last checked Nov 2026). This supersedes the older kickoff note's 7/17 count; that earlier count was a prior page snapshot and should not be repeated as current.
- The page gives **December 22** as the recommended latest clear date to retain the Christmas Eve event with a romantic partner. It says clearing on December 23 or 24 skips to December 25.
- The same page gives **December 24** as the absolute hard clear deadline, with failure to clear by then causing a game over. These are two distinct consequences and must not be collapsed into a single deadline.
- The page's own December section does **not** establish a separate December 23 hard prerequisite deadline for an optional route. Its Dec23 statement is part of the claim about the calendar skip after clearing. Keep the existing Dec23 optional-route deadline claim provisional until another already-registered English source directly supports that exact scope.
- The page still marks its World 6 barrier claim as not yet confirmed. Do not promote that fact to verified.
- The page identifies its upstream source pool in the footer as gamespot.com, gamefaqs.gamespot.com, megatenwiki.com, persona4revival.vi.ki and arcanafuse.com. This is a compilation, not independent primary capture; do not count its citations as five independent confirmations.

### Quest Compendium Marie page: prerequisite and availability wording

- Directly opened the already-registered [Quest Compendium — Marie](https://questcompendium.com/guides/persona-4-golden/marie/) page. Its footer reports **38/40 facts supported** (last checked Nov 2026).
- It states that Marie is available on every playable day from **December 8 through December 23**. Treat this as the page's general availability statement, not proof of a specific rank-up, event trigger or guaranteed free slot on every save/route.
- It states that Rank 10 must be reached before clearing the December dungeon. Its Missables section says other guides give **December 22 or 23** as the practical deadline. This is a source-attributed practical deadline range, not a distinct universal Dec23 hard deadline. The exact last usable day remains conditional on when the player clears the dungeon and on the competing source wording.
- This helps separate three concepts: the Dec22 recommended cutoff for preserving the Christmas Eve event; the Rank 10-before-clear prerequisite with a practical Dec22/23 window; and the Dec24 absolute dungeon deadline. Do not convert the practical Dec23 reference into a guaranteed extra free-time day or a hard deadline independent of dungeon clear.
- No optional-event scene content is recorded. The page contains broader narrative material; only the date, rank prerequisite and availability metadata above are retained for this project.

### Existing-source access checks

- The already-registered IGN day-page pattern was tested for December 8, 22, 23 and 24. All four exact page URLs were inaccessible to direct retrieval in this check. IGN remains an accepted practical reference, but these attempts establish no claim about page contents, contributor, platform/build or the disputed December facts. Do not treat access failure as source silence or as a negative finding.
- TenSquare3's already-registered December walkthrough page was also inaccessible to direct retrieval in this check. Its XBSX-labelled shared-Golden provenance remains as previously recorded; no new date claim is inferred from the failed retrieval.
- The existing TenSquare3 Daily Fusion Forecast and Social Activities Breakdown pages exposed their GameFAQs guide headers identifying the guide as XBSX, authored by TenSquare3, but subsequent body retrieval failed. This confirms the source label only, not the December forecast date list or invitation-trigger details. Keep the existing 11 positive December forecast dates and seasonal-invitation candidates as prior indexed/source-register evidence, not newly reverified in this pass.

### Current December conflict register and next evidence priorities

1. **Dungeon clear / calendar skip:** Quest Compendium currently says Dec23 or Dec24 clears skip to Dec25; the earlier repository note records a Dec23-versus-Dec24 destination dispute from other existing English references. Preserve the disagreement. The accessible Quest Compendium page alone cannot resolve whether the destination is identical for both clear dates or whether the competing guide is describing a different transition context.
2. **Marie prerequisite:** Rank 10 before dungeon clear is the page's requirement. Its practical Dec22/23 range is not equivalent to a guaranteed Dec23 opportunity. Keep source wording and route/save dependency visible.
3. **Seasonal invitation:** the existing TenSquare3 index remains XBSX-labelled and body-inaccessible in this check. Preserve the Dec23 candidate trigger separately from Dec24 event availability and from invitation eligibility, receipt, acceptance and completion. No event content.
4. **Fusion Forecast:** do not promote the 11 positive dates to newly rechecked. The XBSX guide header was visible, but the forecast table body was inaccessible. Japanese-guidebook-derived calendar data remains excluded from the active English-source pass.
5. **IGN:** the four exact December page retrieval attempts failed. Keep IGN in the accepted source pool; record access limits and revisit only if the existing pages become accessible, without searching for replacement guides.

At the Phase 1 handoff, no December formal classifications or central coverage totals had changed. Phase 2 has since integrated the formal matrix; December remains OPEN. Optional hangouts, invitations and outings remain metadata-only, and the seven-day future-detail boundary remains in force.


## December 2011 Phase 1 exit review — existing-source pool exhausted (2026-12-04)

**Phase 1 outcome:** the existing registered English-language source pool has been rechecked to the extent the current retrieval environment permits. This completes the present research/documentation pass and provides a bounded handoff for a separately authorized implementation phase. It does **not** close December's monthly research gate, create formal date/category classifications, or pass the player-facing readiness gate. December remains OPEN; November remains CLOSED.

### Final registered-reference access pass

- Re-attempted the exact already-registered IGN December day pages for Dec 8, 22, 23 and 24. All four remain inaccessible to direct retrieval. IGN remains an accepted practical reference, but this pass yields no claim-level evidence from those pages. An access failure is not source silence.
- Re-attempted the already-registered TenSquare3 XBSX Daily Fusion Forecast and Social Activities Breakdown pages. Both remain inaccessible to direct retrieval. Their XBSX guide-header provenance was visible in the prior pass, but no table/body claims were newly verified. The 11 positive December Fusion Forecast dates and the seasonal-invitation candidate remain prior indexed/source-register evidence only.
- The already-registered Quest Compendium December and Marie pages remain the only directly inspected, current date-specific pages from the prior refresh. Their reported completeness counters, Dec22 recommended Christmas-event cutoff, Dec24 absolute clear deadline, Dec23/24 calendar-skip statement, Marie Dec8–23 general availability and Rank 10-before-clear prerequisite are recorded above. Do not promote the Dec23 practical Marie window to a universal extra free-time day or a distinct hard optional-route deadline.
- No additional guide, website, creator, video, playthrough or source was discovered or used.

### December Phase 1 reconciled position

1. **Dungeon clear and calendar transition:** the current Quest Compendium wording supports a Dec22 recommended clear cutoff for retaining the Christmas Eve event, says Dec23/24 clears skip to Dec25, and gives Dec24 as the absolute clear deadline. The repository's prior English-source notes retain a Dec23-versus-Dec24 destination/transition disagreement. The accessible source does not settle whether the competing claim describes a different transition context. Preserve the conflict.
2. **Marie:** Rank 10 before dungeon clear is the supported prerequisite. Dec8–23 is the page's general availability range; Dec22/23 is a reported practical deadline range. Exact last usable time remains dependent on clear timing, free slots and route/save state.
3. **Seasonal invitation:** the Dec23 candidate trigger remains indexed XBSX evidence only. Eligibility, trigger, receipt, acceptance, Dec24 event availability and completion remain distinct states. No scene content is retained.
4. **Fusion Forecast:** 11 positive December dates remain previously indexed, not freshly body-verified. Missing rows are not universal no-entry evidence.
5. **Dec1–3 exams/route checkpoint and Dec8 transition:** prior registered daily-guide/index material remains subject to platform and retrieval limits. No new IGN day-page claim was available to cross-check in this pass.
6. **Jobs, books, Tanaka and shops:** selected-route job examples remain conditional. The source-scoped absence of December book additions or Tanaka offer rows does not prove ordinary shops are closed or have no stock.
7. **Costume checklist:** Vita-labelled supplementary evidence only; not Switch fact.
8. **Platform ceiling:** no direct North American Switch capture has been established by the registered sources reviewed here. Preserve PC, Vita, PS4, XBSX and platform-unspecified labels.

### Phase 1 boundary and handoff

- The December 403-row source-scope baseline remains only a source-scope review: 31 calendar labels × 13 categories, including 52 fixed-skip/not-applicable cells and 351 route-inclusive rows. It is not the formal central 351-cell classification matrix.
- No December canonical data, formal date/category classifications, central coverage aggregates, application/UI code, tests or save structures changed.
- No smoke tests were rerun. The latest exact-head Actions run at the prior head, **#2168**, checked commit `322c72a2295f7e93d79bcdc003aef8737300ac24` and failed **1,054/1,055**. Its only failure is the stale assertion “README and ROADMAP identify November as the active Phase 2 month and December as blocked.” This is a documentation-state expectation, not evidence that November reopened. Do not repair or rerun it during Phase 1; carry the assertion update into a separately authorized implementation/verification phase.
- PR #87 remains untouched; no merge or deployment occurred.
- **Phase 1 research handoff:** READY for a separately authorized Phase 2 planning/implementation decision, with the above conflicts and evidence ceilings carried forward. **December monthly closure:** NOT CLAIMED. The formal classification, central coverage reconciliation and separate player-facing readiness requirements remain future gates.
- Optional hangouts, invitations and outings remain metadata-only. Preserve the seven-day future-detail spoiler boundary.


## December 2011 Phase 2 implementation and verification checkpoint — 2026-12-04

- November 2011 is CLOSED. December Phase 1 remains READY FOR HANDOFF; December monthly closure remains OPEN. Phase 2 is authorized and active.
- The formal December matrix contains 351 route-inclusive date/category rows. Status totals: 115 not researched, 38 indexed/unverified, 128 verified no-entry, 33 conditional, 1 source conflict, 2 save-dependent and 34 source-cross-checked. The 52 fixed-skip cells for Dec27–30 remain separately not applicable. The 115 not-researched rows are intentionally not promoted to no-entry.
- Central coverage is integrated and regression-verified at 3,978 cells / 306 reachable dates: 586 not researched, 836 indexed/unverified, 1,750 verified no-entry, 325 conditional, 89 source conflicts, 20 save-dependent and 372 source-cross-checked.
- Actions #2198 passed 1,067/1,067 on exact branch head `d26887c87f2780245986543fb1e629406b5b2582`. A subsequent documentation checkpoint commit requires its own exact-head run.
- The separate December player-facing readiness review is NOT PASSED. The Daily Plan did not have December datebook records; a partial fallback is now implemented to surface canonical answer rows, distinct Dec22/23/24 reminders, source confidence, conditional job/forecast metadata and metadata-only optional activities. No full story/quest walkthrough is invented. Mobile/accessibility visual QA remains pending.
- No new sources were discovered. The active source pool remains existing English-language websites; Japanese guidebook-derived material is not active evidence. TenSquare3/XBSX, Zoel/Vita, Neoseeker/PC retrieval limits and Quest Compendium partial coverage remain explicit. No direct North American Switch date-by-date capture is claimed.
- Optional hangouts, invitations and outings remain metadata-only. Preserve the seven-day spoiler boundary. PR #87 remains untouched; no merge or deployment.


## December 2011 Phase 2 follow-up — Marie window, remaining gaps and player-facing QA (2026-12-04)

This update reuses only the existing registered English-language source pool. The Quest Compendium Marie page was already linked in the December source notes; it is now given the explicit source ID questCompendiumMarie so the date/category matrix and central coverage can preserve claim-level attribution. No new website, guide, video or creator source was discovered.

### Marie availability evidence and classification effect

- Directly opened the registered Quest Compendium — Marie page. It reports **38/40 facts supported** (last checked Nov 2026), says Marie is generally available during the day on playable dates **Dec8–23**, gives her location as outside the Velvet Room entrance in the Central Shopping District, and states Aeon Rank 10 must be reached before clearing the December dungeon.
- This is compiled, AI-assisted, cross-platform secondary evidence with a broad upstream source list. It is not direct North American Switch capture and does not guarantee a free slot, a rank-up or a particular save outcome.
- The 13 previously not-researched missables cells for Dec9–21 are now **conditional_entry**. The Marie source ID is attached only to the date-specific missables rows it supports (Dec8–24), not as a blanket citation for every December missables row. Dec8 and Dec22 were already conditional; Dec23 remains a source conflict; Dec24 remains the absolute rescue deadline. The Marie window is not converted into a universal Dec23 hard deadline or an extra guaranteed free-time day.
- The Daily Plan now surfaces Marie's location and Rank 10-before-clear prerequisite. The Dec23 window endpoint is withheld until it enters the seven-day future-detail window.

### December dungeon preparation evidence

- The registered Quest Compendium — December: Magatsu Mandala page reports **23/30 facts checked**. It recommends restoring party HP/SP before the final stretch and being around level 75 before the main boss; level 75 is a guide recommendation, not a hard game gate.
- Its quest checklist names 1 Orichalcum, 3 Golden Chains and 8 Magatsu Xandrites to collect before leaving the dungeon. The Daily Plan labels this conditional and tells the player to verify the related accepted quest and exact acquisition route in their own journal; the page does not establish every acquisition route.
- The page's Dec22 recommended Christmas-event cutoff and Dec24 absolute dungeon deadline remain distinct. Its Dec23/24 calendar-skip wording does not settle the existing Dec23-versus-Dec24 destination conflict.

### Reconciled December matrix and central grid

- December route-inclusive matrix: **351 cells** — 102 not_researched, 38 indexed_unverified, 128 verified_no_entry, 46 conditional_entry, 1 source_conflict, 2 save_dependent and 34 source_cross_checked.
- Fixed skips: **52** Dec27–30 cells remain separately not_applicable.
- Remaining 102 not-researched cells: 11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast and 21 jobShifts.
- Central coverage: **3,978 cells / 306 reachable dates** — 573 not_researched, 836 indexed_unverified, 1,750 verified_no_entry, 338 conditional_entry, 89 source_conflict, 20 save_dependent and 372 source_cross_checked.
- The remaining cells are not converted to no-entry. Positive candidate indexes, inaccessible guide bodies and selected-route examples do not establish universal absence.

### Remaining source-access limits

- The existing IGN December 8, 22, 23 and 24 pages remain inaccessible to direct retrieval in this pass. IGN remains an accepted practical reference; access failure establishes no page-content claim.
- TenSquare3's December walkthrough, Daily Fusion Forecast and Social Activities Breakdown bodies remain inaccessible after their XBSX guide headers were visible. The 11 positive forecast dates and seasonal invitation candidate remain prior indexed evidence, not newly body-verified.
- Neoseeker December remains indexed/retrieval-limited. Its omitted dates are not treated as no-entry.
- No video, YouTube guide, creator playthrough or new guide was used. No Japanese-guidebook-derived calendar values were promoted into the active English-source pass.

### Player-facing and accessibility QA status

- The Daily Plan now surfaces the Marie prerequisite/location, guide-labelled dungeon preparation, the conditional material checklist, canonical answer rows, separate deadlines, evidence confidence and conditional candidates.
- Daily Plan accordion summaries and buttons now have 44px minimum targets; keyboard focus styling includes summaries and textareas; long datebook rows and status pills wrap.
- Automated smoke assertions cover these changes and the existing responsive breakpoints. Manual browser testing at mobile/tablet/desktop viewport sizes and screen-reader testing remain outstanding because no live browser/device session was available.
- Every reachable December date still uses a **Partial datebook**, not a full daybook. Complete story choices, full NPC/activity rosters, December quest lifecycle and item-acquisition routes, shop stock, exact forecast effects and verified weather/time slots remain incomplete.
- **December remains OPEN.** Both the research/evidence gate (102 not-researched cells) and the player-facing readiness gate (NOT PASSED) remain unsatisfied. PR #87 remains untouched; no merge or deployment.



## December 2011 Phase 2 follow-up — Marie window, remaining gaps and player-facing QA (2026-12-04)

This update reuses only the existing registered English-language source pool. The Quest Compendium Marie page was already linked in the December source notes; it is now given the explicit source ID questCompendiumMarie so the date/category matrix and central coverage can preserve claim-level attribution. No new website, guide, video or creator source was discovered.

### Marie availability evidence and classification effect

- Directly opened the registered Quest Compendium — Marie page. It reports **38/40 facts supported** (last checked Nov 2026), says Marie is generally available during the day on playable dates **Dec8–23**, gives her location as outside the Velvet Room entrance in the Central Shopping District, and states Aeon Rank 10 must be reached before clearing the December dungeon.
- This is compiled, AI-assisted, cross-platform secondary evidence with a broad upstream source list. It is not direct North American Switch capture and does not guarantee a free slot, a rank-up or a particular save outcome.
- The 13 previously not-researched missables cells for Dec9–21 are now **conditional_entry**. Dec8 and Dec22 were already conditional; Dec23 remains a source conflict; Dec24 remains the absolute rescue deadline. The Marie window is not converted into a universal Dec23 hard deadline or an extra guaranteed free-time day.
- The Daily Plan now surfaces Marie's location and Rank 10-before-clear prerequisite. The Dec23 window endpoint is withheld until it enters the seven-day future-detail window.

### December dungeon preparation evidence

- The registered Quest Compendium — December: Magatsu Mandala page reports **23/30 facts checked**. It recommends restoring party HP/SP before the final stretch and being around level 75 before the main boss; level 75 is a guide recommendation, not a hard game gate.
- Its quest checklist names 1 Orichalcum, 3 Golden Chains and 8 Magatsu Xandrites to collect before leaving the dungeon. The Daily Plan labels this conditional and tells the player to verify the related accepted quest and exact acquisition route in their own journal; the page does not establish every acquisition route.
- The page's Dec22 recommended Christmas-event cutoff and Dec24 absolute dungeon deadline remain distinct. Its Dec23/24 calendar-skip wording does not settle the existing Dec23-versus-Dec24 destination conflict.

### Reconciled December matrix and central grid

- December route-inclusive matrix: **351 cells** — 102 not_researched, 38 indexed_unverified, 128 verified_no_entry, 46 conditional_entry, 1 source_conflict, 2 save_dependent and 34 source_cross_checked.
- Fixed skips: **52** Dec27–30 cells remain separately not_applicable.
- Remaining 102 not-researched cells: 11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast and 21 jobShifts.
- Central coverage: **3,978 cells / 306 reachable dates** — 573 not_researched, 836 indexed_unverified, 1,750 verified_no_entry, 338 conditional_entry, 89 source_conflict, 20 save_dependent and 372 source_cross_checked.
- The remaining cells are not converted to no-entry. Positive candidate indexes, inaccessible guide bodies and selected-route examples do not establish universal absence.

### Remaining source-access limits

- The existing IGN December 8, 22, 23 and 24 pages remain inaccessible to direct retrieval in this pass. IGN remains an accepted practical reference; access failure establishes no page-content claim.
- TenSquare3's December walkthrough, Daily Fusion Forecast and Social Activities Breakdown bodies remain inaccessible after their XBSX guide headers were visible. The 11 positive forecast dates and seasonal invitation candidate remain prior indexed evidence, not newly body-verified.
- Neoseeker December remains indexed/retrieval-limited. Its omitted dates are not treated as no-entry.
- No video, YouTube guide, creator playthrough or new guide was used. No Japanese-guidebook-derived calendar values were promoted into the active English-source pass.

### Player-facing and accessibility QA status

- The Daily Plan now surfaces the Marie prerequisite/location, guide-labelled dungeon preparation, the conditional material checklist, canonical answer rows, separate deadlines, evidence confidence and conditional candidates.
- Daily Plan accordion summaries and buttons now have 44px minimum targets; keyboard focus styling includes summaries and textareas; long datebook rows and status pills wrap.
- Automated smoke assertions cover these changes and the existing responsive breakpoints. Manual browser testing at mobile/tablet/desktop viewport sizes and screen-reader testing remain outstanding because no live browser/device session was available.
- Every reachable December date still uses a **Partial datebook**, not a full daybook. Complete story choices, full NPC/activity rosters, December quest lifecycle and item-acquisition routes, shop stock, exact forecast effects and verified weather/time slots remain incomplete.
- **December remains OPEN.** Both the research/evidence gate (102 not-researched cells) and the player-facing readiness gate (NOT PASSED) remain unsatisfied. PR #87 remains untouched; no merge or deployment.



## December 2011 Phase 2 source recheck — existing references only (2026-12-03)

The already-registered Quest Compendium December and Marie pages were reopened directly. The December page currently reports 23/30 facts checked (seven remain unchecked). It supports the existing full-HP/SP and level-75 preparation note, the conditional Orichalcum / Golden Chains / Magatsu Xandrites checklist, and additional final-encounter tactics: a Debilitate option, guarding against a charged attack, and prioritizing buffs, healing and defense during the attack-obscuring phase. These are guide recommendations, not hard gates or a required party composition. The page also explicitly distinguishes the Dec22 recommended Christmas-event cutoff from the Dec24 absolute rescue deadline and says Dec23/24 clears skip to Dec25. Preserve the existing destination/transition conflict rather than normalizing it.

The Marie page still reports 38/40 facts supported, daytime availability on playable dates Dec8–23, no rainy-day availability, the Central Shopping District location outside the Velvet Room entrance, and Rank 10 before dungeon clear. It remains compiled cross-platform secondary evidence, not direct North American Switch capture.

The already-registered Quest Compendium Part-Time Jobs page was also reopened. It reports 0/9 facts checked; its listed weekday and stat-gate examples therefore remain unverified guide candidates and do not justify additional date-level job-shift classifications. The registered XBSX-labelled GameFAQs December walkthrough, Daily Fusion Forecast and Social Activities Breakdown pages remained inaccessible. No new sources were discovered or added.

No December date/category classifications or central coverage totals change from this source recheck. In particular, the existing 102 not-researched rows remain open; inaccessible source bodies, incomplete indexes and unverified candidate schedules are not converted to verified no-entry. Optional activities remain metadata-only and the seven-day spoiler boundary remains mandatory.


## December 2011 Phase 2 source reconciliation — recurring job schedules (2026-12-03)

The existing registered Quest Compendium Part-Time Jobs page was reopened. Its current footer reports **13/21 facts checked, 8 still being checked** (last checked Nov 2026), superseding the older 0/9 page snapshot retained in historical notes. The page lists Day Care Assistant on Monday/Friday/Saturday in good weather; Hospital Janitor on Wednesday/Thursday/Friday nights with Diligence Rank 3; Tutor on Tuesday/Thursday/Saturday nights with Understanding Rank 5; and Pub Dishwasher on any night. It also describes the at-home worktable jobs, which remain outside the external `jobShifts` category.

The already-registered RPG Site Golden-specific job guide was directly reopened and independently supports the recurring weekday schedules: Day Care Assistant Monday/Friday/Saturday and not on rainy days; Hospital Janitor Wednesday–Friday nights with Diligence Rank 3; Tutor Tuesday/Thursday/Saturday nights with Understanding Rank 5; Pub Dishwasher any nighttime from May 25. RPG Site does not specify a Pub Dishwasher stat gate. Existing Megami Tensei Wiki and Neoseeker claims about a Pub Dishwasher Understanding/Reliable gate remain in conflict; this pass does not resolve that disagreement. The exact Day Care stat threshold also remains less specific in RPG Site's wording.

The registered ibunroku calendar supplies the December weekday labels and remains a community cross-check, not direct Switch capture. Matching the recurring schedules to the Gregorian weekdays yields conditional external-job candidates on Dec8–23. Dec8 is Thursday; Dec9 Friday; Dec10 Saturday; Dec11 Sunday; Dec12 Monday; Dec13 Tuesday; Dec14 Wednesday; Dec15 Thursday; Dec16 Friday; Dec17 Saturday; Dec18 Sunday; Dec19 Monday; Dec20 Tuesday; Dec21 Wednesday; Dec22 Thursday; Dec23 Friday. The candidate rows list only scheduled external jobs for those weekdays. Each remains conditional on the player's actual free slot, job-board application/acceptance, stat gates and weather for Day Care. The six pre-existing XBSX selected-route job examples remain noted as route examples, not universal evidence. At-home work is not counted as an external shift.

This supports changing ten additional December jobShifts rows (Dec9, Dec11, Dec12, Dec16–20 and Dec22–23) from `not_researched` to `conditional_entry`; the six previously indexed route examples (Dec8, Dec10, Dec13–15 and Dec21) remain conditional. No row is classified as verified no-entry. The remaining 11 jobShifts gaps are Dec1–7, Dec24–26 and Dec31, where the existing calendar marks story/event restrictions or the date is outside the recurring December free-time window. This is a date-specific conditional candidate schedule, not proof that every job was actually available in every save.

The updated formal December matrix therefore has 92 not-researched, 38 indexed-unverified, 128 verified-no-entry, 56 conditional-entry, 1 source-conflict, 2 save-dependent and 34 source-cross-checked cells. The 52 fixed-skip cells remain separately not applicable. Central coverage is expected to recalculate to 3,978 cells: 563 not-researched, 836 indexed-unverified, 1,750 verified-no-entry, 348 conditional-entry, 89 source-conflict, 20 save-dependent and 372 source-cross-checked. Regression tests verify row-level status, candidate names, source attribution and central reconciliation. No optional activity content is added; the seven-day spoiler boundary is unchanged.


## December 2011 Phase 2 source recheck — 2026-12-04 (registered references only)

This pass reopened only source IDs already present in this register. No new website, guide, video, creator playthrough or source ID was discovered or added.

- `questCompendiumDecember`: [December: Magatsu Mandala](https://questcompendium.com/guides/persona-4-golden/december-magatsu-mandala/) opened directly. Its current footer reports 30 facts, 23 checked and 7 still being checked (last checked Nov 2026). It supports the existing full-SP / level-75 recommendation, conditional quest-material checklist, and guide-recommended final-encounter preparation. It states Dec22 as the Christmas-event cutoff, Dec24 as the absolute rescue deadline, and says Dec23/24 clears skip to Dec25. This wording does not erase the already-recorded Dec23/24 transition disagreement; keep the conflict and the Dec22/Dec24 distinction intact. The page's own “not yet confirmed” dungeon-barrier note also remains source-scoped.
- `questCompendiumMarie`: [Marie](https://questcompendium.com/guides/persona-4-golden/marie/) opened directly. Its footer remains 40 facts, 38 supported. It explicitly reports daytime availability on every playable date Dec8–23, not on rainy days, outside the Velvet Room entrance in Central Shopping District, and Rank 10 before clearing the December dungeon. It gives Dec22/23 as a practical missable deadline range. This is compiled cross-platform secondary evidence, not direct North American Switch capture; the date window does not guarantee an available free slot or rank-up in a particular save.
- `questCompendiumJobs`: [Part-Time Jobs](https://questcompendium.com/guides/persona-4-golden/part-time-jobs/) opened directly. Its footer remains 21 facts, 13 checked and 8 still being checked. It describes Day Care Assistant on Monday/Friday/Saturday in good weather, Hospital Janitor Wednesday–Friday nights with Diligence Rank 3, Tutor Tuesday/Thursday/Saturday nights with Understanding Rank 5, and night Dishwasher work. The page does not provide a complete December date-by-date roster and does not resolve the Pub Dishwasher gate conflict.
- `rpgSitePartTimeJobs`: [RPG Site's Golden-specific job guide](https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards) opened directly and retains the recurring weekday schedules, weather condition and stat gates already recorded. It lists Pub Dishwasher on any nighttime from May 25 but does not state an Understanding gate.
- `megaten-part-time-jobs`: [Megami Tensei Wiki Part-Time Jobs](https://megatenwiki.com/wiki/Part-Time_Jobs) opened directly. Its Golden table lists the Pub Dishwasher Understanding Rank 2 gate and the weekly schedules. This remains in conflict with the other registered job-guide wording; do not choose one gate or infer eligibility.
- `ibunrokuCalendar`: [P4G Game Calendar](https://www.ibunroku.com/p4g/calendar) opened directly; it exposes its 732-day calendar and December rows. Retain it as a community cross-check, not direct Switch capture or an independent substitute for an exhaustive December candidate roster.
- Registered access failures were reconfirmed for [TenSquare3's XBSX December walkthrough](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/december), [Daily Fusion Forecast](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-fusion-forecast), [Social Activities Breakdown](https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown), and [Neoseeker December](https://www.neoseeker.com/p4golden/December). Their bodies remain unavailable in this retrieval pass. Do not infer a negative finding or exhaustive coverage from these failures.
- [Zoel's GameFAQs Golden guide](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387) was already registered and remains labelled Vita in its body despite its PS4 listing; use only as supplementary chronology, not Switch-specific proof.

**Classification effect: none.** The 351-cell December matrix remains 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent` and 34 `source_cross_checked`; 52 fixed skips remain separately not applicable. The 3,978-cell central totals remain unchanged. The accessible pages corroborate existing guide-level facts but do not establish the missing date-by-date invitation, outing, hangout, missable, forecast or job rosters. Optional activities remain metadata-only and the seven-day spoiler boundary remains mandatory.


## December 2011 Phase 2 — exact-URL retrieval retry (2026-12-04)

A further retrieval attempt used the exact URLs already registered above; this was not source discovery. The following pages remained inaccessible through this additional route: IGN December 8, 22, 23 and 24; TenSquare3/GameFAQs December walkthrough, Daily Fusion Forecast and Social Activities Breakdown; and Neoseeker December. No page body or claim-level evidence was recovered. An access failure is not evidence of source silence, absence or a negative result.

No research classification or aggregate changed. The canonical data/december-13-category-month-closure-audit.js remains authoritative for the formal December matrix: 351 applicable cells, comprising 92 not_researched, 38 indexed_unverified, 128 verified_no_entry, 56 conditional_entry, 1 source_conflict, 2 save_dependent and 34 source_cross_checked; 52 fixed-skip cells remain separately not_applicable. The 92 gaps are 11 evening hangouts, 26 invitation triggers, 23 optional outings, 5 missables, 16 Fusion Forecast dates and 11 job shifts. Central coverage remains 3,978 cells across 306 reachable dates: 563 not researched, 836 indexed/unverified, 1,750 verified no-entry, 348 conditional, 89 source conflicts, 20 save-dependent and 372 source-cross-checked.

The registered English-language source pool has reached its current practical retrieval limit for the unresolved December claims. Do not repeat these URL checks without a materially different access route. Do not convert unresolved rows to no-entry. December remains OPEN, and the separate player-facing readiness gate remains NOT PASSED; every reachable December datebook remains partial and manual browser/device/keyboard/screen-reader QA remains outstanding.


## December matrix reconciliation correction — 2026-12-04

The current December snapshot supersedes the earlier same-day interim 102-gap / 46-conditional / 21-job-shift snapshot recorded above. The recurring job-schedule integration is already reflected in the canonical `data/december-13-category-month-closure-audit.js`: the current 351-cell matrix has **92 not_researched**, **56 conditional_entry**, 38 indexed_unverified, 128 verified_no_entry, 1 source_conflict, 2 save_dependent and 34 source_cross_checked. The 92 remaining gaps are 11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast and 11 jobShifts. The 52 fixed skips remain separately not_applicable.

The current central coverage snapshot is **3,978 cells / 306 reachable dates**: 563 not_researched, 836 indexed_unverified, 1,750 verified_no_entry, **348 conditional_entry**, 89 source_conflict, 20 save_dependent and 372 source_cross_checked. The earlier 338 conditional_entry figure in the interim Marie-window summary is superseded; this is a documentation reconciliation only, not a new aggregate calculation or classification change. The exact current totals are also recorded in ROADMAP.md and the canonical audit's closure decision.

No new source or claim was added by this correction. The accessible registered source pool remains at its practical retrieval limit for the unresolved claims. December remains OPEN, and the separate player-facing readiness gate remains NOT PASSED.

## Neoseeker December indexed roster recovery — 2026-12-04

A materially different retrieval route was used for the already-registered `neoseekerDecember` source: a search-engine indexed extract of the existing [Neoseeker December walkthrough](https://www.neoseeker.com/p4golden/December). This is not a new source or source ID. The direct page-open attempt still failed, but the indexed extract exposed date-specific daytime and nighttime meeting-candidate lists for **December 8–22**, alongside selected-route activity examples. It also exposed broad seasonal invitation/event metadata for Dec23–24. The extract includes other narrative walkthrough material; only spoiler-safe date/slot/candidate metadata was considered here. No scene, dialogue, character action, emotional outcome or narrative revelation was copied.

**Evidence scope and limits:** Neoseeker's parent walkthrough is labelled a **PC walkthrough**, not North American Nintendo Switch capture. Search-indexed snippets are not equivalent to a complete directly inspected page. Treat the returned names as positive date-specific meeting candidates only; they do not establish guaranteed availability, rank-up eligibility, save-specific state, a complete/exhaustive daily roster, or the separate per-link optional evening-hangout events. Omitted dates and categories are not negative evidence. Keep this source distinct from TenSquare3's XBSX selected-route examples and the Japanese-guidebook-derived Golden Calendar. Optional outing/hangout material remains metadata-only and the seven-day spoiler boundary remains mandatory.

**Classification effect: none.** This recovery can inform the documentation of partial date-specific candidate coverage, but it does not justify changing the formal December matrix, central aggregates, canonical gameplay data or player-facing readiness decision. The 92 `not_researched` rows remain unresolved; December remains OPEN and player-facing readiness remains NOT PASSED.

## December 2011 Phase 2 — registered GameFAQs index recovery (2026-12-04)

A materially different retrieval route exposed search-engine indexed extracts from the **already-registered TenSquare3 / GameFAQs XBSX guide family**. This is not source discovery and does not create new source IDs. Direct opening of the same page URLs remains unavailable through the current web route. All findings below are therefore **indexed-only**, not a claim that the complete page bodies were directly inspected. Preserve the source's XBSX label; it is supplementary evidence, not direct North American Nintendo Switch capture.

### Daily walkthrough — `tenSquareDecemberXbsx`

The indexed extract of the existing December chapter exposes dated entries across Dec1–26 and Dec31. The visible structure includes date-specific classroom-answer records, selected-route daytime/nighttime activities, job examples, book-reading progress, quest steps and item-acquisition guidance. Dec22's visible preparation section gives enemy/drop locations for several quest materials and optional equipment-farming examples. The Dec23–26 extract includes seasonal invitation metadata and story-occupied date/time slots. No story-choice answers, route outcomes, scene details, dialogue or narrative sequence have been copied into this research note.

The walkthrough is a selected route. Its listed activity/job is a positive route example only; omissions do not prove that an activity, job, NPC or event was unavailable in another save. Keep date, time slot, job/stat/weather gates, accepted-job state, story lock and platform as separate evidence dimensions. The index can help locate exact page sections, but it does not replace direct source inspection or direct Switch capture.

### Per-link optional events — `tenSquareOptionalEvents`

The indexed extract exposes positive December evening-hangout candidate dates across the existing Dec8–23 window. Visible candidate dates include Dec8, Dec9, Dec11–16, Dec17–23; several links show multi-date sequences with explicit previous-event, rank and/or relationship conditions. The extract is not a complete directly inspected page, and the snippets do not reliably preserve every character-section boundary. Do not reconstruct uncertain character/date pairings from detached snippets. Record only positive date/candidate metadata where the association is unambiguous; keep the event content, dialogue, actions and outcomes out of the database and player-facing output.

The separate `tenSquareSocialActivities` overview index visibly includes Dec9 and Dec16 evening-hangout entries. Do not conflate that overview's shorter list with the per-link optional-events index. Ordinary Day Off Invite listings remain distinct from seasonal Dec23 date-invitation triggers. No absence is inferred from omitted December dates.

### Daily Fusion Forecast — `tenSquareFusionForecast`

The indexed extract now exposes the effects for the same 11 already-indexed December forecast dates:

| Date | Indexed condition / effect |
|---|---|
| Dec8 | Fuse Hell Biker; learn Evade Ice; stats increase |
| Dec11 | Use a Judgement Persona as fusion material; learn Fire and Elec skills; increased Social Link bonus EXP |
| Dec12 | Increased Social Link bonus EXP |
| Dec13 | Skill change |
| Dec15 | Fuse Alice; learn Angelic Grace |
| Dec16 | Stats increase |
| Dec17 | Increased Social Link bonus EXP |
| Dec19 | Fuse Yoshitsune; learn Arms Master |
| Dec21 | Fuse Ishtar; learn Insta-Heal and a Fire skill |
| Dec23 | Stats increase; increased Social Link bonus EXP |
| Dec24 | Fuse Yoshitsune; learn Debilitate |

These remain **XBSX indexed-only** effects. The page body could not be directly opened, so preserve the existing `indexed_unverified` status and do not present the forecast as freshly body-verified or Switch-confirmed. Dates not present in the extract are not classified as no-forecast.

### Evidence and classification effect

This retrieval materially improves the source inventory for date-specific walkthrough references, optional-event candidate metadata and forecast effects. It does not provide exhaustive candidate rosters, guarantee a save-specific event, resolve every invitation stage, or establish direct North American Switch behavior. The Dec23 invitation trigger remains separate from receipt, acceptance, eligibility and event completion. Optional events remain metadata-only; the seven-day spoiler boundary remains mandatory.

**No formal classification, canonical gameplay data or central aggregate changed.** The December 351-cell matrix remains at 92 `not_researched` rows (11 eveningHangouts, 26 invitationTriggers, 23 optionalOutings, 5 missables, 16 fusionForecast and 11 jobShifts); 52 fixed skips remain separately not applicable. Central coverage remains 3,978 cells across 306 dates. December monthly closure remains OPEN and player-facing readiness remains NOT PASSED.


## IGN primary-reference rule and December evidence adjudication — 2026-12-04

The user has reaffirmed that the already-registered IGN Persona 4 Golden day-by-day guide is the primary practical reference. Consult the relevant IGN day page first when accessible, and use it as the default choice for a directly comparable claim when registered sources disagree. Preserve the competing evidence and platform/version caveats. The user-used reference page is [IGN June 9th](https://www.ign.com/wikis/shin-megami-tensei-persona-4-golden/June_9th). This does not authorize new source discovery.

The relevant registered IGN pages could not be retrieved in this pass, including the June 9 reference and the previously attempted December day pages. Therefore, no claim has been attributed to IGN and no disagreement has been resolved by guessing what IGN says. When IGN is inaccessible or does not directly address a claim, retain the uncertainty.

The December evidence-backed classification review is complete for the newly recovered indexed extracts. **No formal status change was justified:** the 11 indexed Fusion Forecast dates already have `indexed_unverified` status; the optional-event index only adds or affirms positive candidate metadata within the already-classified Dec8–23 window; the daily walkthrough index is not exhaustive enough to prove missing-category absence or fill the remaining date-specific missable, invitation, outing or job rows; and the recurring job evidence already supports the Dec8–23 conditional window. No omission from an incomplete index is treated as verified no-entry.

The formal December matrix therefore remains 351 applicable rows: 92 `not_researched`, 38 `indexed_unverified`, 128 `verified_no_entry`, 56 `conditional_entry`, 1 `source_conflict`, 2 `save_dependent` and 34 `source_cross_checked`; 52 fixed skips remain separately not applicable. Central coverage remains 3,978 cells across 306 reachable dates: 563 `not_researched`, 836 `indexed_unverified`, 1,750 `verified_no_entry`, 348 `conditional_entry`, 89 `source_conflict`, 20 `save_dependent` and 372 `source_cross_checked`. December remains OPEN; player-facing readiness remains NOT PASSED. No UI, app code, tests, save structures, PRs or deployments were changed.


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


## June–July playthrough readiness reconciliation — preserved source context

This source register preserves the June–July playthrough readiness reconciliation across **27 dates**. The **June 11 and June 12** evidence split, **November 16** note and **Quest 25** cross-check remain recorded. The **July missable, preparation and conditional-time audit** supersedes the older 30-row source-conflict classification. These historical notes remain separate from December's current evidence pass.


## Superseding December research-gate and wiki-detail update — 2026-12-04

**Formal research gate: PASS. Player-facing readiness: NOT PASSED. December monthly closure: OPEN.** All 351 applicable December date/category cells now have a formal evidence classification, with zero `not_researched` rows. The remaining 27 `indexed_unverified`, 2 `save_dependent`, and 1 `source_conflict` classifications are intentionally retained; they are not silently promoted to verified facts. The 52 fixed skipped dates remain separately not applicable.

The successful exact data/test checkpoint is `2d023b08c021a9dfdc4eefcd23b164dfa624509a`; automatic GitHub Actions #2307 (run `47407971242`) passed **1,079/1,079**. The current audit/test update is `139ff85ace2b8513e1a143e28938cebcf402fe4d`; its automatic Actions #2308 (run `47408331534`) was still in progress at the time of this note. No manual smoke test or rerun was performed.

The Golden Calendar source detail has also been reconciled: its December 23 schedule marks the last day to fulfil a separate optional-dungeon unlock prerequisite; retain that as a spoiler-safe missable reminder, separate from the Christmas invitation prompt, December 22 recommended clear cutoff and December 24 absolute deadline. Its Fusion Forecast table labels December 11 as Monday even though the date is Sunday; the audit uses the date key and records this weekday error. The Points and Stats table independently lists December 1/2 exam answers and December 9/10/17/21 classroom answers; the Schedule marks December 3 as the final exam day.

The page's explicit caveat remains in force: it is based on the Japanese Persona 4 Golden complete guidebook, is marked as needing research, and warns about date/availability discrepancies. It is supplementary evidence, not direct North American Switch capture. IGN remains the primary practical reference and tie-breaker whenever its relevant day page is accessible; no IGN claim is invented where the page is inaccessible.



### Golden Calendar detail corrections

The December 23 Events row includes the last date to fulfil a separate optional-dungeon unlock prerequisite. Keep this separate from the December 23 invitation prompt, the December 22 recommended dungeon-clear cutoff, the December 24 absolute deadline and the existing early-clear source conflict. The Fusion Forecast table's December 11 row incorrectly labels the weekday as Monday; the actual calendar date is Sunday, so the date key is authoritative. The Points and Stats table lists exam answers for December 1/2 and classroom answers for December 9/10/17/21; December 3 is the final exam day, not an additional answer prompt.


## December 2011 Phase 2 — Quest Compendium route-detail follow-up (2026-12-04)

A fresh direct inspection of the already-registered Quest Compendium December and Marie pages added useful practical detail but does not close the player-facing walkthrough gaps. No new website or source family was added.

- The December chapter currently reports **23/30 facts checked**. It provides a broad dungeon route outline, a recommended preparation level/full-SP reminder, a warning about a hazard on one floor, and a checklist of **one Orichalcum, three Golden Chains and eight Magatsu Xandrites** to collect before leaving. It also identifies an optional extra-material farm. This is useful as a preparation checklist, but the page does **not** give a complete source-backed acquisition route for each listed material (specific enemy/drop/floor), nor a complete quest-by-quest activation → prerequisite → item source → turn-in → reward chain. Do not present the checklist as a complete item route.
- The same page distinguishes a **December 22 recommended cutoff** for preserving the seasonal event from a **December 24 absolute dungeon deadline**. Its wording about the calendar jump after clearing on December 23/24 is not fully consistent with the separate Magatsu Inaba/Mandala reference page, which describes a different calendar jump. Keep the date/transition disagreement explicit; do not flatten it into one guaranteed sequence or reinterpret the separate December 23 optional-dungeon prerequisite.
- The registered Marie page currently reports **38/40 facts supported**. It states daytime availability on playable dates December 8–23, outside the Velvet Room entrance in the Central Shopping District, with rainy-day and Rank 10-before-clear conditions. These are guide-reported conditions, not direct Switch capture or a guarantee that the player's save has a free slot. The page also contains narrative material; none of that material is carried into player-facing notes.
- The Quest Compendium pages disclose that they are AI-assisted compilations and show their own checked/unchecked fact counters. Treat those counters as the publisher's evidence-status metadata, not independent verification. They are supplementary cross-platform evidence, not direct North American Switch capture.

**Readiness effect:** the broad preparation checklist and deadline distinctions are now better documented, but the complete item-acquisition routes and quest lifecycle remain **partial**. The registered page does not establish ordinary shop inventory. The formal December 351-cell research classification and central aggregate are unchanged by this follow-up. Optional activities remain metadata-only and the seven-day spoiler boundary remains in force.


## December 2011 shop-stock follow-up — registered store references (2026-12-04)

The existing registered Megami Tensei Wiki store references were re-opened. This adds a usable baseline for some ordinary daily purchases, but not a complete North American Switch stock snapshot.

- **Shiroku Store:** the Golden table lists default stock (including Medicine and Value Medicine) and item additions through August 13, with prices. The page does not give a separate December stock snapshot or explicitly document later stock removals. Treat the listed default/dated inventory as the source's standing-stock model, not direct Switch observation.
- **Shiroku Pub:** the Golden jewel-exchange table lists default exchanges and dated additions through October 6. No December-specific exchange addition is listed. The page does not establish that the shop is closed or that unlisted items are unavailable.
- **Yomenaido:** the Golden bookstore list's last dated addition is World Class Bugs on November 11. The same page says Golden books remain available after later additions; this supports no new December bookstore acquisition in that table, not a claim that the bookstore is closed.
- **Souzai Daigaku:** the Central Shopping District page lists daily stock: Super Croquette (5; rainy weather only), Steak Croquette (1; always), and Steak Skewer (1; always), with their listed prices.
- **Vending machines:** the same page lists the South machine's TaP Soda and Orange Smash, and the North machine's Dr. Salt NEO, Second Maid and The Natural, with Monday restocks.
- **Aiya:** the page lists its weekday menu and rainy-afternoon Mega Beef Bowl. These are recurring schedule details, not December-specific stock changes.
- **Daidara Metalworks (historical Dec 4 status):** the already-registered itemized page was offline during that December checkpoint. It re-opened successfully on December 5; the Golden material thresholds and prices are now reconciled in ITEM_ACQUISITION_RESEARCH_AUDIT.md section 10.

The Golden Calendar and shop pages belong to the Japanese-guidebook-derived Megami Tensei Wiki reference family. Keep this supplementary provenance and do not label the stock as Switch-captured. Tanaka's complete Golden table still has no December offer row; its next listed winter-semester offer is January 10. A missing December Tanaka offer is not a statement about ordinary shops.

**Readiness effect:** ordinary-shop coverage improves from wholly undocumented to **partial baseline coverage** for Shiroku Store/Pub, Yomenaido, Souzai Daigaku, vending machines and Aiya. A complete date-aware ordinary-shop stock snapshot remains unavailable. Daidara's itemized equipment table became accessible on December 5 and is tracked in the separate item acquisition audit. No formal December classification or central aggregate changed.

## Persona Database scope expansion — 2026-12-04

The Persona research target now covers **all 205 Persona 4 Golden Personas at every base level**. The original level-1–40 profile set remains the historical foundation; it is not the final research boundary. The previous 11-profile text-only batch at levels 41–44 is carried forward as complete. The active research log is [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md).

No sources were added in this update. Profile-specific pages and gameplay subpages consulted for the level-45 research are pages within the already-registered MTWildwood Persona Wiki, Megami Tensei Wiki, VelvetCalc, ArcanaFuse and GameFAQs sources. Continue to use only the existing English-language source register. Preserve the source's platform label and the distinction between P4G/shared Golden references and direct North American Switch evidence. Do not use videos or creator playthroughs.

The level-45 research found seven natural-skill definitions absent from the current 183-skill catalogue and source-dependent Chagall donor-level notation. These findings are recorded in PERSONA_DATABASE_RESEARCH.md; they do not change the canonical skill or card data. Full recipe extraction, skill-card normalization, inheritance edge cases, worked chains and the separate fusion-mechanics workstream remain open.

## Persona research checkpoint — 2026-12-04 (level 46 complete)

The current research log now covers 106 of 205 profiles when the 11 previously completed text-only profiles are included: 90 existing canonical profiles, 11 carried-forward profiles from levels 41–44, two newly researched profiles at level 45 and three at level 46. The canonical profile module still contains 90 records; no data integration has occurred.

The level-45 and level-46 research adds 35 natural progression rows and identifies seven natural-skill definitions absent from the existing catalogue. The five newly researched profiles have 653 source-reported normal recipe pairs in total. Full pair extraction and formula validation remain open. Skill-card normalization, inheritance edge cases, worked inherited-skill chains and the separate fusion-mechanics workstream remain open.

The next research batch is the four unresearched profiles at base level 47. See PERSONA_DATABASE_RESEARCH.md for the detailed notes and source caveats. Do not repeat the completed level-41–46 profiles.



### Persona research source additions and Social Link crosswalk — 2026-12-04

The level-47 batch used only the already-registered Megami Tensei Wiki, MTWildwood, VelvetCalc and Skill Card catalogue sources. Page-level references added to the research log are:

- [Megami Tensei Wiki — Personas in Persona 4 Golden](https://megatenwiki.com/wiki/Personas_in_Persona_4_Golden)
- [MTWildwood — Rangda](https://persona.mtwildwood.net/personas/rangda/), [Seiryuu](https://persona.mtwildwood.net/personas/seiryuu/), [Narasimha](https://persona.mtwildwood.net/personas/narasimha/) and [Baphomet](https://persona.mtwildwood.net/personas/baphomet/)
- [VelvetCalc — Rangda](https://velvetcalc.com/p4g/persona/rangda/), [Seiryuu](https://velvetcalc.com/p4g/persona/seiryu/), [Narasimha](https://velvetcalc.com/p4g/persona/narasimha/), [Baphomet](https://velvetcalc.com/p4g/persona/baphomet/) and [P4G fusion calculator](https://velvetcalc.com/p4g/)
- [Megami Tensei Wiki — Skill Cards in Persona 4 Golden](https://megatenwiki.com/wiki/Skill_Cards_in_Persona_4_Golden)

The 205-Persona scope explicitly includes 23 Arcana Rank-10 Social Link reward Personas and seven party-member Persona evolution chains. See PERSONA_DATABASE_RESEARCH.md for the complete spoiler-sensitive crosswalk. Preserve the World/New Game Plus result as a separate acquisition gate. No new source site was added, and no direct North American Switch verification is claimed.


## Persona database research source use — level 48 batch (2026-12-04)

The level-48 profile batch reused only source sites already registered in this document. No new source site or source class was added.

- [Megami Tensei Wiki — Personas in Persona 4 Golden](https://megatenwiki.com/wiki/Personas_in_Persona_4_Golden): roster identity, Arcana, base level, listed Shuffle Time locations, Social Link reward and party-form crosswalk.
- [MTWildwood — Kikuri-Hime](https://persona.mtwildwood.net/personas/kikuri-hime/), [Kurama Tengu](https://persona.mtwildwood.net/personas/kurama-tengu/) and [Girimehkala](https://persona.mtwildwood.net/personas/girimehkala/): P4G-specific profile, stats, affinities and natural skill progression. MTWildwood explicitly identifies its P4G data as Steam-based; this is not direct Switch evidence.
- [VelvetCalc — Kikuri-Hime](https://velvetcalc.com/p4g/persona/kikuri-hime/), [Kurama Tengu](https://velvetcalc.com/p4g/persona/kurama-tengu/) and [Girimehkala](https://velvetcalc.com/p4g/persona/girimehkala/): P4G inheritance type, fusion-result recipe count, visible easiest pairs, stats, affinities and skill effects. Static profile pages expose only the easiest 25 recipes, not the full pair sets.
- [Megami Tensei Wiki — Skill Cards in Persona 4 Golden](https://megatenwiki.com/wiki/Skill_Cards_in_Persona_4_Golden): skill-card price, Shuffle Time rank, Chagall donor and card-list coverage. The page explicitly omits skills without cards; no-entry findings are scoped to this registered list.

The batch preserves a Power Charge effect disagreement between MTWildwood and VelvetCalc rather than silently selecting a multiplier. Chagall donor-level notation is retained as published and is not assumed to equal the donor Persona's base level. The full findings and per-profile citations are in [PERSONA_DATABASE_RESEARCH.md](PERSONA_DATABASE_RESEARCH.md). No direct North American Nintendo Switch verification is claimed.


## Persona 49–70 direct profile-page follow-up — 2026-12-04

The grouped Persona 49–70 continuation directly opened 38 standalone base-level 56–70 pages on the already-registered VelvetCalc P4G calculator. These are page-level references within an existing registered source, not new source discovery. The full page list, source-reported base levels, Arcana, inheritance labels, normal recipe counts/fixed method, easiest displayed pairs and remaining evidence limitations are recorded in section 22 of `PERSONA_DATABASE_RESEARCH.md`.

The 38 directly opened pages are: Shiki-Ouji, Taowu, Garuda, Sui-Ki, Uriel, Ananta, White Rider, Kingu, Hariti, Anubis, Mother Harlot, Daisoujou, Belphegor, Jatayu, Jinn, Mara, Byakko, Chernobog, Nebiros, Siegfried, Cybele, Barong, Atropos, Lakshmi, Melchizedek, Hell Biker, Kartikeya, Trumpeter, Belial, Horus, Seiten Taisei, Seth, Surt, Masakado, Yurlungur, Tzitzimitl, Alilat and Hachiman. Their individual VelvetCalc URLs are listed in the research log.

**Denominator caveat:** the registered Golden roster yields 38 distinct standalone profile identities at base levels 56–70 in the rows checked, while the established handoff says 39 remaining roster rows. Keep the existing 57-row / 59-form denominator unchanged until the extra row is reconciled. Do not infer a missing Persona or silently change counts.

The pages are P4G-labelled and report fusion and combat summary data, but they do not establish a Switch build or direct North American Switch capture. For high-count normal results, static pages generally display only the easiest 25 recipes; source-reported counts are not independently regenerated complete recipe matrices. Preserve all incomplete/inaccessible profile pages, platform limits and unknowns. Tam Lin's previously recorded VelvetCalc page remains inaccessible; its ArcanaFuse individual profile page was subsequently accessed and now supplies stats, affinities and natural skills as single-source evidence. No video or creator-playthrough evidence was used.


## Persona special-fusion and cross-check pages — 2026-12-04

The existing VelvetCalc P4G source was reused for its [special-fusion guide](https://velvetcalc.com/p4g/guides/special-fusions/), which directly lists the ingredient sets for Yatsufusa, Tam Lin and Trumpeter. The fixed special-fusion ingredient sets are recorded in section 23 of PERSONA_DATABASE_RESEARCH.md. The guide distinguishes special fusion from normal two-Persona fusion and says all ingredients must be held at once. Absence of a listed Social Link gate for these three is not proof that all other progression conditions are absent.

Six existing MTWildwood Persona Wiki profile pages were inspected at their explicit Persona 4 Golden sections: [Shiki-Ouji](https://persona.mtwildwood.net/personas/shiki-ouji/), [Taowu](https://persona.mtwildwood.net/personas/taowu/), [Jinn](https://persona.mtwildwood.net/personas/jinn/), [Surt](https://persona.mtwildwood.net/personas/surt/), [Hariti](https://persona.mtwildwood.net/personas/hariti/) and [Tzitzimitl](https://persona.mtwildwood.net/personas/tzitzimitl/). Their P4G base levels, Arcana, stats, affinities and visible natural-skill progression align with VelvetCalc for these six profiles. Some pages contain multiple game sections; only the explicit P4G section was used. MTWildwood's P4G dataset is Steam-based, not direct North American Switch evidence. This is limited corroboration and does not establish agreement across the other profiles.


## MTWildwood cross-check coverage and retrieval caveats — 2026-12-04

Within the already-registered MTWildwood Persona Wiki, 37 of the 38 standalone base-level 56–70 identities have an accessible explicit Persona 4 Golden section. Their base level, Arcana, five base stats and seven affinities were compared against VelvetCalc P4G pages and align for all 37. The only inaccessible page in this interval is Lakshmi; no independent MTWildwood cross-check is claimed for it. The full identity list and the comparison scope are in section 24 of PERSONA_DATABASE_RESEARCH.md.

MTWildwood P4G data is Steam-based, not direct North American Switch capture. For pages with multiple game sections, only the explicit P4G section was compared.

Fusion recipe limitation: VelvetCalc static pages commonly display only the easiest 25 pairs for high-count results, while the full pair list is exposed by a JavaScript calculator. MTWildwood's pair links likewise lead to a JavaScript-driven selection interface that does not render the list in the available text extraction. Do not treat sample pairs or source-reported totals as a complete recipe matrix. Small-count static lists may be recorded only where all pairs are visibly enumerated.


## Thor — corrected 39th level-56–70 roster entry (2026-12-04)

The registered Megami Tensei Wiki P4G roster lists Thor at base level 65 under Chariot. The profile is now included in the 39 standalone identities in the 56–70 interval. The registered VelvetCalc P4G profile reports Electric inheritance, 223 normal recipes and Pale Rider + Kin-Ki as the easiest displayed pair; the MTWildwood explicit P4G section corroborates base level, Arcana, five stats and seven affinities. See section 25 of PERSONA_DATABASE_RESEARCH.md. This corrects the earlier 38-page count; no source or denominator was silently dropped.


## Level-55 profile cross-check — Abaddon, Niddhoggr and Kumbhanda (2026-12-04)

The existing MTWildwood Persona Wiki was reused to compare explicit P4G sections for [Abaddon](https://persona.mtwildwood.net/personas/abaddon/), [Niddhoggr](https://persona.mtwildwood.net/personas/niddhoggr/) and [Kumbhanda](https://persona.mtwildwood.net/personas/kumbhanda/) against their registered VelvetCalc P4G profile pages. Base level, Arcana, five stats, seven affinities and visible natural-skill progression align for all three. For Abaddon and Kumbhanda, select the P4G section after the page's Persona 3 Portable material; for Niddhoggr, use the explicit P4G section rather than the separate original Persona 4 section. MTWildwood's P4G dataset is Steam-based, not direct North American Switch evidence. Their profile data and remaining checklist gaps are recorded in section 26 of PERSONA_DATABASE_RESEARCH.md.


## Grouped Fortune party-evolution profiles — 2026-12-04

The existing registered Megami Tensei Wiki was reused for three separate Persona 4 Golden profile pages: [Sukuna-Hikona](https://megatenwiki.com/wiki/Sukuna-Hikona_(Persona)), [Yamato Takeru](https://megatenwiki.com/wiki/Yamato_Takeru_(Persona)) and [Yamato Sumeragi](https://megatenwiki.com/wiki/Yamato_Sumeragi). Each is a separate level-55 Fortune form with its own affinity profile. The pages provide initial skills, natural learn levels, Social Link reward skills, Bike skills and progression labels. MTWildwood page URLs attempted for these three forms were inaccessible, so no independent MTWildwood corroboration is claimed. See section 27 of PERSONA_DATABASE_RESEARCH.md. Keep progression details metadata-only and spoiler-gated.


## Level-56–70 natural-skill progression index — 2026-12-04

All 39 registered VelvetCalc P4G profile pages in the 56–70 band were opened at their natural-skill sections. The innate skill lists and learned-skill names/levels are transcribed in section 28 of PERSONA_DATABASE_RESEARCH.md. This is single-source profile progression extraction; it is not a complete skill-definition/effect crosswalk and is not an independent MTWildwood skill audit. Do not promote profiles until each referenced skill's definition and the remaining acquisition, inheritance, card and recipe requirements are reconciled.


## High-level Persona skill catalogue gap — 2026-12-04

The section-28 progression index was compared against the existing `data/persona-skills.js` catalogue (183 definitions, file header describes Persona base levels 1–40). The 39 level-56–70 profile progressions contain 121 unique skill names: 58 are present and 63 are absent. The exact missing-name list and checklist requirements are recorded in section 29 of PERSONA_DATABASE_RESEARCH.md. This was a read-only audit; no canonical skill data was changed. Do not treat a name-only progression index as a completed skill-definition or inheritance audit.


## High-level skill definition pages — first batch of 18 (2026-12-04)

The already-registered MTWildwood P4G source was reused for dedicated skill pages covering Revolution, Null Physical, Aeon Rain, Evade Physical, Absorb Fire, Bufudyne, Mediarahan, Arrow Rain, Virus Wave, Mustard Bomb, Regenerate 3, Maziodyne, Repel Elec, Deathbound, High Counter, Maragidyne, Ragnarok and Null Ice. Their P4G definitions, costs/targets/power/accuracy where applicable, upgrade paths and skill-card field status are recorded in section 30 of PERSONA_DATABASE_RESEARCH.md.

**Preserved conflict:** MTWildwood describes Evade Physical as tripling Physical evasion, while VelvetCalc describes it as ×1.4. An IGN tie-breaker lookup was blocked by robots.txt; do not resolve the conflict by assumption. A blank skill-card field is not proof that a card does not exist.


## MTWildwood Persona 4 Golden Skills index — full missing-name crosswalk (2026-12-04)

The already-registered [P4G Skills index](https://persona.mtwildwood.net/p4g/skills/) was checked against all 63 skill names absent from `data/persona-skills.js`. Every one of the 63 names appears in the index with a category/type, concise effect and listed cost where applicable. Dedicated individual skill pages have been transcribed for 17 of the 63 missing names (plus Null Ice, already in the catalogue) are transcribed in section 30 of PERSONA_DATABASE_RESEARCH.md; 34 additional dedicated pages are opened but pending transcription, and 12 names are index-only. The index and dedicated pages agree that Evade Physical triples Physical evasion, while VelvetCalc says ×1.4; preserve this unresolved conflict because IGN access was blocked. No canonical data changed.


## Dedicated skill-page availability map — 2026-12-04

Of the 63 high-level skill names absent from the canonical catalogue, 51 have dedicated individual MTWildwood P4G skill-page links; 18 have been transcribed in detail and 33 are opened but pending detailed transcription. Twelve have only the index entry and no dedicated link: Arms Master, Auto-Masuku, Auto-Mataru, Elec Amp, Endure Dark, Endure Light, Enduring Soul, Growth 3, Ice Amp, Invigorate 3, Spell Master and Wind Amp. All 63 have baseline entries in the registered index. See section 32 of PERSONA_DATABASE_RESEARCH.md.


## High-level skill detail batch 2 — eight additional pages (2026-12-04)

Dedicated MTWildwood P4G skill pages have now been transcribed for Absorb Physical, Absorb Wind, Akasha Arts, Blight, Brave Blade, Debilitate, Garudyne, God's Hand, Heat Riser, Mabufudyne, Magarudyne, Mahamaon, Makarakarn, Mamudoon, Marakunda and Megidola (in addition to the first-batch entries in section 30). Each has a Skill Card field listed. Learned-by levels, mechanics and the “Laksmi” spelling discrepancy on the Mabufudyne page are recorded in section 33 of PERSONA_DATABASE_RESEARCH.md. This verifies card presence, not first acquisition route or vendor timing.


## High-level skill detail batch 3 — eight additional pages (2026-12-04)

Dedicated MTWildwood P4G skill pages have also been transcribed for Megidolaon, Myriad Arrows, Null Exhaust, Null Light, Poison Arrow, Primal Force, Rainy Death and Rebellion. See section 34 of PERSONA_DATABASE_RESEARCH.md for exact mechanics, learned-by levels and Skill Card fields. This brings detailed coverage to 41/63 missing catalogue skills (plus Null Ice, already catalogued); 10 dedicated pages remain pending transcription and 12 names are index-only.


## High-level skill definition closure — dedicated pages and index-only skills (2026-12-04)

The final ten dedicated MTWildwood P4G skill pages have been transcribed in section 35: Repel Light, Repel Wind, Samarecarm, Samsara, Tempest Slash, Thunder Reign, Vicious Strike, Vorpal Blade, Wind Break and Amrita. This completes all 51 dedicated individual pages linked for the 63 missing catalogue names. The remaining 12 are index-only; their baseline effects are recorded in section 36. All 63 names have source-index definitions. Preserve P4G/original-P4 differences and the Evade Physical ×3 versus ×1.4 conflict. The canonical skill file remains untouched.


## Skill Card acquisition crosswalk — 63 high-level skills (2026-12-04)

The existing [Skill Cards in Persona 4 Golden](https://megatenwiki.com/wiki/Skill_Cards_in_Persona_4_Golden) source was cross-checked against all 63 skill names missing from the canonical catalogue. It lists cards for 55 and explicitly omits skills without cards; eight are therefore no-card in this source: Null Exhaust, Null Light, Null Physical, Ragnarok, Repel Elec, Repel Wind, Samsara and Thunder Reign. The 55 card entries provide price, Shuffle Time rank and/or Chagall Persona level. Special first-acquisition notes: Absorb Physical and Rebellion are Shuffle-Time-only; Debilitate and Heat Riser are Chagall-only; Auto-Mataru is also available from Tanaka Sunday TV shopping. Full crosswalk in section 37 of PERSONA_DATABASE_RESEARCH.md. Source is P4G-wide, based on the 2012 Japanese guide, not direct Switch capture.


## P4G inheritance matrix application to level-56–70 profiles — 2026-12-04

The registered English Megami Tensei Wiki P4G inheritance matrix was applied to the 39 profiles' inheritance types in section 38 of PERSONA_DATABASE_RESEARCH.md. It maps category eligibility for 37 profiles. Almighty and Support Persona inheritance types share one row in Golden. The English matrix has no Ailment inheritance-type row, leaving Nebiros and Yurlungur unresolved. The Japanese ibunroku chart was not used in this continuation due the English-only source rule. Category eligibility does not rule out individual skill exceptions.


## Persona availability crosswalk — level-56–70 profiles (2026-12-04)

The registered English [Personas in Persona 4 Golden](https://megatenwiki.com/wiki/Personas_in_Persona_4_Golden) roster was checked for all 39 profiles in the 56–70 band. It lists 26 as dungeon-available and 13 as Fusion; the source does not give floor-level encounter detail. Section 39 of PERSONA_DATABASE_RESEARCH.md records each location. Section 22 retains normal recipe counts/easiest pairs and Trumpeter's fixed special recipe. Cybele's roster row has no Social Link Rank 10 note; the Lovers Rank 10 note belongs to Ishtar (level 71), outside this batch.


## Full fusion recipe derivation for level-56–70 profiles — 2026-12-04

`PERSONA_FUSION_RECIPE_RESEARCH_56_70.md` contains the 5,847 derived normal-fusion pairs for 38 profiles, plus Trumpeter's fixed special fusion. Derived counts match VelvetCalc for all38. The formula uses the registered ArcanaFuse chart and VelvetCalc's strongest-available fallback rule. ArcanaFuse's own calculator text conflicts on that edge case; alternate no-fallback counts are preserved for White Rider, Belial and Hachiman. IGN was blocked. See the new research file for full methodology.


## Persona availability crosswalk extension — 49–55 profiles (2026-12-04)

The registered English P4G Persona roster now supplies location/progression classifications for the 17 standalone level-49–55 profiles and the grouped Fortune forms, complementing section 39's 56–70 list. Combined coverage: all 56 standalone profiles and all three Fortune forms. The roster supplies dungeon names but not exact floors or encounter conditions. See section 41.


## Full fusion recipe derivation for level-49–55 profiles — 2026-12-04

`PERSONA_FUSION_RECIPE_RESEARCH_49_55.md` contains 2,331 derived normal-fusion pairs for 15 profiles. All counts match VelvetCalc; the four low-count full lists displayed by VelvetCalc also match after ingredient-order normalization. Yatsufusa and Tam Lin fixed special recipes and the Fortune evolution forms' non-normal-fusion status are recorded. See the new file for methodology.


## ArcanaFuse individual profile cross-check — 49–70 (2026-12-04)

The registered ArcanaFuse P4G Persona Database / Persona List links to individual profile pages. All 17 level-49–55 pages and all 39 level-56–70 pages were opened. Across the 56 standalone profiles, 55 match VelvetCalc on base stats, listed affinities and visible natural-skill progression; Tam Lin is ArcanaFuse-only because its VelvetCalc profile page remains inaccessible. This is the ArcanaFuse-versus-VelvetCalc comparison. The separate MTWildwood-versus-VelvetCalc check covers base stats/affinities for 38/39 level-56–70 profiles, with natural-skill tables compared only for a subset. The 38 normal targets in the 56–70 band and all 15 normal targets in the 49–55 band also have their first-listed ArcanaFuse recipe pair present in the derived full recipe lists. Individual page links are reached from the registered ArcanaFuse Persona List.


## Persona 49–70 GameFAQs dungeon-pool cross-check — 2026-12-04

The already-registered [GameFAQs Persona 4 Golden 100% Guide (Vita), Dungeons page](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/dungeons) was directly opened on 2026-12-04. It is explicitly Vita-labelled (version 1.00, updated 2024-09-02), not direct North American Switch evidence. Its Heaven and Magatsu Inaba sections list dungeon-wide Shuffle Time Persona pools, but do not assign Persona appearances to individual floors.

The Heaven list corroborates all ten roster-listed dungeon profiles in the 49–55 band. Across the 56–70 interval, the GameFAQs lists name 23 profiles that agree with the roster's dungeon-location classification, plus Seth, which the GameFAQs page lists in Magatsu Inaba while the Megami Tensei Wiki Golden roster classifies as Fusion. The roster-listed dungeon profiles Byakko, Chernobog, Yurlungur and Tzitzimitl are absent from the GameFAQs lists; omission is not treated as proof of no Shuffle Time availability. Preserve the Seth conflict and all platform limits. The existing registered IGN page was not accessible in this retrieval pass, so no tie-breaker is claimed. See section 45 of PERSONA_DATABASE_RESEARCH.md. No new source site or source class was added.


## GameRiv Persona profile and acquisition cross-check — 2026-12-04

The already-registered GameRiv all-Personas article was directly reopened for the 49–70 batch and the grouped Fortune forms. Its P4G table includes 226 recruitable forms and exposes base stats, weaknesses and acquisition-method claims. Preserve its specific conflicts with the registered Golden roster and other English sources: Yatsufusa level 40 versus level 49; Hariti's omitted Heaven pool; Mother Harlot's Magatsu Mandala versus Magatsu Inaba label; Tzitzimitl's Yomotsu-only claim versus the roster's three locations; Alilat's Yomotsu-plus-Fusion claim versus Fusion-only; and Sukuna-Hikona's base stats versus the Megami Tensei Wiki P4G profile. The article also supplies stat modifiers for Yamato-Takeru and Yamato Sumeragi, but not their complete skill/affinity profiles. Do not change the 205 roster denominator based on the article's 226-form claim. The source is not platform-labelled and does not establish direct North American Switch behaviour. No IGN Persona compendium page is registered for these profile claims; the registered IGN day pages cannot be assumed to settle them. See sections 27.5 and 46 of PERSONA_DATABASE_RESEARCH.md.


### Golden inheritance selection-count clarification — 2026-12-05

The already-registered [Megami Tensei Wiki — P4G inheritance reference](https://megatenwiki.com/wiki/Skill_Inheritance) was reopened at its Persona 4 Golden section. It states that the player can manually select inherited skills and gives these caps based on distinct skills across the fusion ingredients: 0–5 = 1; 6–8 = 2; 9–11 = 3; 12–23 = 4; 24+ = 5. It also confirms that Almighty and Support Persona inheritance types functionally share one row in Golden. The English category matrix has no Ailment Persona-inheritance row and does not publish a P4G per-skill exception list. The page's general examples of exclusive skills are not identified as P4G-specific. MTWildwood's registered P4G skill index lists skill categories/effects but not individual Persona transfer exceptions. See section 48 of PERSONA_DATABASE_RESEARCH.md. This is a mechanics-source clarification, not direct North American Nintendo Switch verification.


## Persona 49–70 Rank-10 roster cross-check — 2026-12-05

The already-registered Megami Tensei Wiki Golden Persona roster and the existing 23-entry Rank-10 reward crosswalk were compared against the 49–70 research table. The roster identifies Loki as the Fool Rank-10 reward at base level 64; the earlier level-56–70 39-profile table omitted it. The registered VelvetCalc and ArcanaFuse Loki pages independently agree on its profile-level stats, affinities and natural-skill progression, and the registered Skill Cards catalogue supplies card entries for six of its eight natural skills. The full correction, evidence limits and revised denominator are recorded in section 49 of PERSONA_DATABASE_RESEARCH.md. No new source site or source class was added, and no direct North American Switch verification is claimed.


## 2026-12-04 — Persona 49–70 individual-skill inheritance exception audit

The already-registered [Megami Tensei Wiki — Skill Inheritance](https://megatenwiki.com/wiki/Skill_Inheritance) page was reopened at its general overview and explicit Persona 4 Golden section (direct page lines 4–12 and 389–425). The general introduction gives Die For Me! and Hassou Tobi as examples of exclusive skills, but does not identify those examples as P4G-specific. The P4G section documents manual inherited-skill selection, distinct-skill-count caps and category eligibility, but does not enumerate individual P4G skill exceptions or receiver-specific exclusions. The page labels itself a stub needing more game-specific detail. The registered MTWildwood P4G skill index and skill pages provide category/effect/learned-by data, not a per-skill inheritance-exception matrix. Therefore category compatibility remains a screening rule only; individual-skill transfer cannot be asserted from these sources. The Ailment inheritance-type row remains absent from the English P4G matrix. No new source site or source class was added. See sections 50–51 of PERSONA_DATABASE_RESEARCH.md.


## Persona 49–70 structured bulk cross-check — 2026-12-04

The already-registered [Megaten Fusion Tool — P4 data repository](https://github.com/aqiu384/megaten-fusion-tool/tree/master/src/app/p4/data) was reopened for a bulk structured comparison. The inspected upstream `master` head was `0b207612f6cdcff092e62af16f5c355271a1d892`. Files inspected: `golden-demon-data.json`, `golden-party-data.json`, `golden-demon-unlocks.json`, `golden-skill-data.json`, `skill-data.json`, `special-recipes.json` and `golden-fusion-chart.json`; `comp-config.json` and the skill importer were also inspected to interpret field ordering and skill parameters.

**Scope and findings:** all 57 standalone level-49–70 Personas are present. The records provide identity, level, Arcana, five stats, eight raw resistance positions (Physical, Fire, Ice, Electric, Wind, Light, Dark, Almighty), inheritance label, starting skills and natural learn levels. The batch contains 145 distinct natural skill names, all present in the 467-row base skill database; 17 of those names have Golden override rows. The 12 previously index-only skill definitions have structured effect/parameter rows. Evade Physical is listed as ×1.4, matching VelvetCalc and conflicting with MTWildwood's ×3; VelvetCalc identifies this project as the basis of its fusion data, so the two are not independent witnesses.

The registered full P4G Skill Cards catalogue was cross-checked against those 145 natural skill names: 124 have card rows and 21 have no row in the catalogue. The structured skill data contains Chagall donor names for 121 of the 124 card-bearing skills; Null Poison, Absorb Physical and Rebellion are the three Shuffle-Time-only first-acquisition cases. The complete price/rank/donor transcription is now complete in section 52.4 of PERSONA_DATABASE_RESEARCH.md. Section 53 maps all 383 natural-skill occurrences across the 57 standalone profiles to that 145-skill crosswalk: 354 card-listed occurrences and 29 no-card occurrences.

The structured special-recipe data matches the existing Yatsufusa, Tam Lin and Trumpeter ingredient lists. Loki's Fool Rank 10 gate is present, but the exact triple-fusion ingredient combinations are not. The Golden fusion chart is 23×23, unlike the 24-Arcana chart used by the existing recipe derivation, so it was not substituted. The party data contains one grouped Sukuna-Hikona record with evolution-related fields, not complete independent Yamato Takeru and Yamato Sumeragi records. No dungeon/floor acquisition fields are present.

This is a secondary structured comparison, not direct North American Nintendo Switch evidence. VelvetCalc's Loki page explicitly states that its fusion data is based on the public-domain Megaten Fusion Tool project, so matching Fusion Tool/VelvetCalc values are not automatically independent corroboration. No new source site or source class was added; no code or artwork was copied. See section 52 of PERSONA_DATABASE_RESEARCH.md.

### Loki triple-fusion implementation cross-check — 2026-12-04

The registered Fusion Tool's P4G configuration enables triple fusion and routes it through `P3_TRIPLE_FUSION_CALCULATOR`. The configured algorithm is implemented in `src/app/compendium/fusions/per-triple-fusions.ts`; `src/app/pq2/models/per-fusion-chart.ts` builds the separate triangular Golden chart with a 4.25 level modifier. This is a distinct triple-fusion algorithm, not the normal two-Persona formula.

Reverse-searching that exact implementation against the 205 Golden standalone Persona records produced **22,838 unique Loki ingredient triples** after excluding Loki itself, party-evolution forms and element Personas. The lowest combined-level candidate is **Decarabia (46) + Izanagi (1) + Shiki-Ouji (56)**. The 25 lowest combined-base-level candidates are recorded in section 52.5 of PERSONA_DATABASE_RESEARCH.md.

Use the 23×23 Golden chart for this source-defined triple-fusion calculation only; do not replace the existing 24-Arcana normal-fusion chart or use this result to settle White Rider, Belial or Hachiman fallback disputes. The result remains fan-tool algorithm evidence, not direct Switch verification.


### P4G Skill Card price/rank/donor transcription — 2026-12-04

The full registered Megami Tensei Wiki Skill Cards catalogue was transcribed against the 145 distinct natural skill names found across the 57 standalone level-49–70 Personas. All **124 matching card rows** now have their Velvet Room price, Shuffle Time rank where available, Chagall donor and donor level recorded in the normalized crosswalk in section 52.4 of PERSONA_DATABASE_RESEARCH.md. The remaining 21 natural skills have no row in that catalogue (which explicitly omits skills without cards). Three card-bearing skills are Shuffle-Time-only; Debilitate and Heat Riser are Chagall-only; Growth 2 and Auto-Mataru have the additional Tanaka TV route. No new source was added.


### Natural skill P4-versus-Golden comparison — 2026-12-04

The base `skill-data.json` (467 rows) and `golden-skill-data.json` (53 override rows) were compared by ID. Of the 145 distinct natural skills in the 49–70 standalone batch, 17 have Golden override rows. Section 52.3.1 of PERSONA_DATABASE_RESEARCH.md records every changed field: Megidola and Megidolaon SP costs; Light/Dark instant-kill chances; ailment infliction chances; and Vile Assault accuracy. The other 128 natural skills have no Golden override row in this dataset; this is not proof of no version difference. The 12 index-only definitions have structured base rows and no Golden override rows.


### Persona 49–70 profile-level Skill Card mapping — 2026-12-05

The 124-row Skill Card price/rank/donor crosswalk is complete (section 52.4 of PERSONA_DATABASE_RESEARCH.md). A profile-by-profile join now maps all 383 natural-skill occurrences across the 57 standalone level-49–70 profiles: 354 occurrences have a card row and 29 do not, with zero unmapped natural-skill names. The three Fortune party-evolution forms remain separately source-described with blank/— Skill Card fields; this is not interpreted as proof of impossibility. See section 53. This is source-data reconciliation, not direct North American Switch verification.


### Persona 49–70 natural-skill inheritance screening — 2026-12-05

The existing English P4G inheritance matrix was applied to the 383 natural-skill occurrences across the 57 standalone profiles, using the already-pinned structured skill categories and Persona inheritance labels. It maps 54 profiles: 345 skill occurrences pass category eligibility and 18 are excluded by their recipient's matrix row. Abaddon, Nebiros and Yurlungur account for 20 occurrences with unresolved category eligibility because the English matrix has no Ailment Persona-inheritance row. No individual-skill exception list is supplied by the registered English sources, so category-compatible is not a transfer guarantee. See section 54 of PERSONA_DATABASE_RESEARCH.md.


### Persona 49–70 full 60-form evidence and gap map — 2026-12-05

Section 55 of PERSONA_DATABASE_RESEARCH.md now consolidates the existing evidence against all 60 individual forms: 57 standalone profiles plus the three Fortune evolution forms. It joins the 57 standalone natural-skill lists to card-presence and inheritance-category screening, records roster-level acquisition classifications, and lists profile-specific source conflicts and shared evidence limits. This is a triage/coverage map only; no profile is marked complete and the registered source pool still cannot establish exact dungeon floors, all individual-skill inheritance exceptions or direct North American Switch verification.


## Final standalone Persona profile source checks — levels 86–93 (2026-12-05)

The already-registered MTWildwood Persona Wiki and VelvetCalc P4G compendium were reused for the final six standalone profiles. These are page-level checks within existing approved sources, not new source discovery. VelvetCalc pages expose P4G base level, inheritance, stats, affinities, natural progression, fusion counts/easiest displayed pairs and special-fusion recipes. MTWildwood explicit P4G sections supply a second profile check for stats, affinities and visible progression. MTWildwood's P4G dataset is Steam-based, not direct North American Switch capture.

- MTWildwood: [Asura](https://persona.mtwildwood.net/personas/asura/), [Helel](https://persona.mtwildwood.net/personas/helel/), [Ardha](https://persona.mtwildwood.net/personas/ardha/), [Zaou-Gongen](https://persona.mtwildwood.net/personas/zaou-gongen/), [Izanagi-no-Okami](https://persona.mtwildwood.net/personas/izanagi-no-okami/), [Lucifer](https://persona.mtwildwood.net/personas/lucifer/).
- VelvetCalc: [Asura](https://velvetcalc.com/p4g/persona/asura/), [Helel](https://velvetcalc.com/p4g/persona/helel/), [Ardha](https://velvetcalc.com/p4g/persona/ardha/), [Zaou-Gongen](https://velvetcalc.com/p4g/persona/zaou-gongen/), [Izanagi-no-Okami](https://velvetcalc.com/p4g/persona/izanagi-no-okami/), [Lucifer](https://velvetcalc.com/p4g/persona/lucifer/).

The pinned Golden JSON is the structured extraction authority for the exact growth vectors and raw resistance strings. Preserve Ardha and Zaou-Gongen Light/Dark affinity disagreements between MTWildwood and VelvetCalc/Fusion Tool, and preserve the Evade Physical ×3 versus ×1.4 disagreement. VelvetCalc identifies the Fusion Tool project as its fusion-data basis, so those matching values are not independent witnesses.


## Party Persona form crosswalk — 2026-12-05

The existing approved Megami Tensei Wiki P4G profile source was used for the six remaining party chains. These are subpages of the already-approved profile source, not new source discovery:

- Yosuke: [Jiraiya](https://megatenwiki.com/wiki/Jiraiya_%28Persona%29), [Susano-O](https://megatenwiki.com/wiki/Susano-O_%28Persona_4%29), [Takehaya Susano-o](https://megatenwiki.com/wiki/Takehaya_Susano-o).
- Chie: [Tomoe](https://megatenwiki.com/wiki/Tomoe), [Suzuka Gongen](https://megatenwiki.com/wiki/Suzuka_Gongen), [Haraedo-no-Okami](https://megatenwiki.com/wiki/Haraedo-no-Okami).
- Yukiko: [Konohana Sakuya](https://megatenwiki.com/wiki/Konohana_Sakuya_%28Persona%29), [Amaterasu](https://megatenwiki.com/wiki/Amaterasu_%28Persona%29), [Sumeo-Okami](https://megatenwiki.com/wiki/Sumeo-Okami).
- Kanji: [Take-Mikazuchi](https://megatenwiki.com/wiki/Take-Mikazuchi_%28Persona%29), [Rokuten Maoh](https://megatenwiki.com/wiki/Rokuten_Maoh), [Takeji Zaiten](https://megatenwiki.com/wiki/Takeji_Zaiten).
- Rise: [Himiko](https://megatenwiki.com/wiki/Himiko), [Kanzeon](https://megatenwiki.com/wiki/Kanzeon), [Kouzeon](https://megatenwiki.com/wiki/Kouzeon).
- Teddie: [Kintoki-Douji](https://megatenwiki.com/wiki/Kintoki-Douji), [Kamui](https://megatenwiki.com/wiki/Kamui), [Kamui-Moshiri](https://megatenwiki.com/wiki/Kamui-Moshiri).

The already-approved [GameRiv all-Personas table](https://gameriv.com/persona-4-golden-all-personas/) was also compared for the initial party forms. Its Jiraiya and Tomoe level/stat rows reflect the older Persona 4 base values rather than the P4G-specific values in the pinned Golden JSON and P4G-specific profile sections. Preserve that version-scope discrepancy; do not use the GameRiv values to overwrite Golden records.


## Roster denominator reconciliation — 2026-12-05

The pinned Golden demon dataset contains 205 standalone records. The separate party dataset contains seven chain records, each representing three individual forms (21 total). The full research target is therefore 226 individual forms. This agrees with the already-approved [GameRiv P4G compendium count](https://gameriv.com/persona-4-golden-all-personas/), which reports 226 recruitable Personas. Keep the 205 standalone-record denominator separate from the 21 party-form denominator; never count a three-form chain as one individual form or add the seven JSON rows as though each were one form.


## Final Persona shared-gap source audit — 2026-12-04

This is a claim-level recheck of sources already registered above. No source site, language or source class was added.

- **Party importer / statsm:** section 77's pinned Aqiu384 model path confirms that the importer does not consume statsm, sesists or sfsists. The already-approved GameRiv P4G compendium supplies some relative evolved-form stat modifiers but does not define or map the raw vector. Keep statsm uninterpreted.
- **Kamui Ice:** the [Megami Tensei Wiki Kamui page](https://megatenwiki.com/wiki/Kamui) has an explicit Persona 4 Golden section and lists Ice drain. The pinned Golden party-field crosswalk in section 78 reads Kamui Ice as null. GameRiv lists Electricity as weak but does not state Kamui's Ice affinity. This does not resolve the null/drain conflict; the GameRiv omission is not corroboration.
- **Inheritance:** the [Megami Tensei Wiki Skill Inheritance page](https://megatenwiki.com/wiki/Skill_Inheritance) shows separate Persona 4 and Persona 4 Golden matrices. The Persona 4 table has an Ailment row; the Golden table does not. The Golden section documents manual selection, skill-count thresholds and category eligibility, but not a P4G individual-skill/receiver exception list. Keep the 20 Ailment-type occurrences on Abaddon, Nebiros and Yurlungur unresolved at category level.
- **Dungeon floors:** the [GameFAQs Vita Dungeons page](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/dungeons) contains floor-band Shuffle Time Persona pools for Yukiko's Castle (1–2F and 3–7F). Its higher-level Heaven, Magatsu Inaba, Hollow Forest and Yomotsu Hirasaka Persona pools are dungeon-level lists without individual Persona floor bands. Do not confuse the page's enemy-floor table with its Shuffle Time Persona lists. The guide is Vita-labelled, not direct North American Switch evidence.
- **Fusion formula:** the existing ArcanaFuse-versus-VelvetCalc fallback disagreement remains as recorded in the two recipe research files. White Rider: 296 versus 526; Belial: 94 versus 163; Hachiman: 124 versus 187. IGN access remains blocked; no count or pair set was changed.
- **Skill effects:** the existing MTWildwood-versus-VelvetCalc conflicts remain: Evade Physical ×3 versus ×1.4, Evade Fire ×3 versus ×1.4, and Power Charge ×2 versus ×2.5. The Megami Tensei Wiki Kamui P4G page also describes Evade Physical as tripling evasion, supporting the ×3 source side but not providing direct Switch capture.

All claims retain their source-platform limitations. No direct North American Nintendo Switch capture was established.


## Full quest-list research audit — 2026-12-05

The existing approved English-language quest references have now been reviewed against all 69 Golden quest records in `data/daily-life.js`. The complete scope, source roles, reusable findings and remaining disagreements are documented in [QUEST_RESEARCH_AUDIT.md](QUEST_RESEARCH_AUDIT.md).

Key practical finding: complete Quest 47's Power Rock collection, shop unlock/purchase and hand-in **before accepting Quest 51**. RPG Site explicitly says the two Power Castle drops cannot be farmed at the same time and accepting Quest 51 blocks the Quest 47 drop.

The audit also records the under-documented Q7–15 Fox quest steps; new discrepancies involving Q21's reward, Q22's feeding count, Q35/Q40/Q41 reward labels, Q54's repeated feeding count, Q60 fishing conditions, Q67 intermediate-item/reward semantics and Q68's date; and the already-known Q47/Q52/Q53/Q55–58 disagreements.

No new source was discovered or added. No direct North American Switch capture was established. Remaining conflicts require direct reproducible Switch evidence or explicit authorization to change the source policy. Do not change canonical quest data/UI during this research-only checkpoint.


## Expanded quest-audit source register and claim log — 2026-12-05

The user-authorized quest-only source expansion permits new English-language written evidence. These sources were directly inspected where noted; none establishes direct North American Nintendo Switch capture.

| Source ID | Reference | Platform, access and use |
|---|---|---|
| `megatenQuest47` | [Megami Tensei Wiki — Find Me Something to Wear](https://megatenwiki.com/wiki/Find_Me_Something_to_Wear) | English community-wiki quest page; Golden-specific. Directly accessible. Gives Q47 giver/location, Oct 13 availability, Q37/Okina trigger, Power Rock-to-Daidara-to-Invincible Mini route and Q51 drop lock. Platform/build not stated. |
| `megatenPowerCastleGolden` | [Megami Tensei Wiki — Power Castle](https://megatenwiki.com/wiki/Power_Castle) | English community-wiki enemy page with separate Persona 4 Golden section. Directly accessible. Lists Secret Laboratory B3, B4, B6 and B7, and says Fine Coal drops after accepting Q51 until hand-in. Platform/build not stated. |
| `megatenQuest21` | [Megami Tensei Wiki — Feed the Cat](https://megatenwiki.com/wiki/Feed_the_Cat) | English community-wiki Golden quest page. Directly accessible. Lists Antibiotic Gel and Q20 as predecessor; the detailed quest section is a stub. Platform/build not stated. |
| `megatenQuest22` | [Megami Tensei Wiki — Cat Needs Food Badly](https://megatenwiki.com/wiki/Cat_Needs_Food_Badly) | English community-wiki Golden quest page. Directly accessible. Says first fish starts the quest, then 19 more fish are required; Guardian counts as five. Platform/build not stated. |
| `megatenQuest52` | [Megami Tensei Wiki — A Twin's Independence](https://megatenwiki.com/wiki/A_Twin%27s_Independence) | English community-wiki Golden quest page. Directly accessible. Lists Oct 13, younger twin at Samegawa Riverbank, Q36 predecessor, Branch Headband from Elegant Mothers and Bead Chain reward. Platform/build not stated. |
| `megatenQuest55` | [Megami Tensei Wiki — Revenge of Riddle Senpai!](https://megatenwiki.com/wiki/Revenge_of_Riddle_Senpai%21) | English community-wiki Golden quest page. Directly accessible. Lists Nov 12, Funky Student at Classroom Building 3F, Q42 predecessor and Chewing Soul reward. Platform/build not stated. |
| `megatenQuest57` | [Megami Tensei Wiki — Desk Refurbishing Part 4](https://www.megatenwiki.com/wiki/Desk_Refurbishing_Part_4) | English community-wiki Golden quest page. Directly accessible. Lists Nov 22, Practice Building 2F, Q46 predecessor, Classy Lumber and Assault Signal x3. Platform/build not stated. |
| `megatenQuest60` | [Megami Tensei Wiki — Acquire Samegawa's Guardian](https://www.megatenwiki.com/wiki/Acquire_Samegawa%27s_Guardian) | English community-wiki Golden quest page. Directly accessible. Lists Jan 10, Daidara Metalworks, Inaba Jewel Beetle bait at Samegawa and Guardian weapon reward. No weather requirement is stated; silence is not evidence that weather is unrestricted. Platform/build not stated. |
| `gamefaqs-uruhara-questguide-vita` | [Uruhara, Persona 4 Golden Quest Guide v1.3](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/67176) | GameFAQs catalogue is under PS4, but the guide body explicitly labels itself “Quest Guide (VITA)”; updated 2013-06-11. Treat as Vita evidence. Adds Antibiotic Gel for Q21, Q36/Oct 13/Bead Chain for Q52, and detailed quest steps including Q47's eight Power Rocks from Secret Lab B6 and Disco Fan reward. |
| `gamefaqs-returnal-questguide-vita` | [returnal/seihantai, Persona 4 Golden Quest Guide](https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/68730) | GameFAQs catalogue is under PS4, but the guide body explicitly labels itself “Quest Guide (VITA)”; updated 2014-02-19. Adds Q36/Oct 13/Bead Chain for Q52 and Q47 as a prerequisite for Q55. |
| `gameplaytips-p4g-questguide` | [Gameplay.tips — Persona 4 Golden Complete Quest Guide](https://gameplay.tips/guides/7863-persona-4-golden.html) | English written walkthrough dated 2020-06-14; platform/build not stated. Adds Q37 completion context for the Q47 formalwear chain, Q47 Oct 12/Secret Lab B3–7/8 Power Rocks/Juli Fan claims, and other quest route detail. |
| `steam-wildcloud-all-quests` | [Steam Community — All Quests Guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2131536579) | English user-contributed guide by Wild Cloud and one collaborator; posted 2020-06-15, updated 2020-07-30. Steam hosting does not prove PC capture or a specific build. Adds Q21 Heal Jelly, Q22 19-fish wording, Q47-before-Q51 practical warning, Q55 Q47 prerequisite, Q60 rainy-day/Inaba Jewel Beetle claim and Q61 five-day feeding sequence. |

| `megatenQuestIndex` | [Megami Tensei Wiki — Quests in Persona 4](https://www.megatenwiki.com/wiki/Quests_in_Persona_4) | English community-wiki quest index. Its References section cites the Japanese Dengeki Persona 4 Golden complete guidebook, including quest walkthrough pages. Used only to disclose possible shared lineage for the individual English quest pages, not as an independent claim source. |

### Source-lineage clarification

The Megami Tensei Wiki's general [Quests in Persona 4 index](https://www.megatenwiki.com/wiki/Quests_in_Persona_4) cites the Japanese Dengeki Persona 4 Golden complete guidebook, including its quest walkthrough pages. The individual English quest pages inspected here do not consistently identify their own exact source lineage. Therefore, treat the inspected Megami Tensei Wiki quest pages as a **single community-wiki source family with possible shared Japanese-guidebook lineage**, not as independent corroboration from multiple pages. The English-language page text is eligible under the revised policy, but its derivative status and lack of direct Switch capture must remain visible. No raw Japanese-language guidebook text was used.

### New-source claim reconciliation

- **Q21:** Antibiotic Gel is supported by the Megami Tensei Wiki and Uruhara's Vita-labelled guide; Heal Jelly is supported by RPG Site, GameRiv and the Steam guide. Keep the reward disputed.
- **Q22:** Megami Tensei Wiki says one initial trigger feed plus 19 additional fish, with a Guardian counting as five. Steam says 19 fish and four or five Guardian feeds; RPG Site says seven feedings. Preserve exact source wording and unresolved total-count semantics.
- **Q47/Q51:** Megami Tensei Wiki says Q47's eight Power Rocks are sold to Daidara to unlock the Invincible Mini and that accepting Q51 before entering the TV changes Power Castle drops to Fine Coal. Its Golden enemy page lists B3/B4/B6/B7. GameFAQs Vita gives B6; Gameplay.tips gives B3–7. Q47 date Oct 12 versus Oct 13 and reward Juli Fan versus Disco Fan remain disputed.
- **Q52:** Megami Tensei Wiki and both inspected GameFAQs Vita guides support Q36, Oct 13 and Bead Chain. RPG Site's Q28/Oct 9/Chain Bead claim remains a recorded outlier.
- **Q55:** Megami Tensei Wiki adds Q42 as a prerequisite; Steam and the inspected GameFAQs Vita guide say Q47. Do not settle the conflict by source count alone.
- **Q57:** Megami Tensei Wiki supports Assault Signal x3; GameRiv's Fire Signal label remains an unresolved outlier.
- **Q60:** Megami Tensei Wiki confirms the giver, fish, bait and hand-in route. It does not state a weather condition, so the existing rain-condition conflict remains open.

Search-result-only Fandom content and the inaccessible Fandom quest index were not used as evidence. No video or Japanese-language claim was used.


### Additional Megami Tensei Wiki quest pages inspected — 2026-12-05

These are additional English-language page-level references from the same community-wiki source family. They are not independent sources from one another and do not establish direct Switch capture.

| Source ID | Reference | Claim scope |
|---|---|---|
| `megatenQuest35` | [Carbon Copy](https://www.megatenwiki.com/wiki/Carbon_Copy) | Q35 giver/riverbank location, Q30 prerequisite, Flower Brooch from Soul Dancers, Value Medicine x3 reward; page states availability July 13 through November 23 (its page has a visible “November 23nd” typo). |
| `megatenQuest37` | [Pining For Stylish Formalwear](https://www.megatenwiki.com/wiki/Pining_For_Stylish_Formalwear) | Q37 giver in front of Croco Fur, July 16 availability, Gentleman's Tux from the TV World, Royal Jelly x3; identifies Q47 as next quest. |
| `megatenQuest41` | [What Was That in the Movie?](https://megatenwiki.com/wiki/What_Was_That_in_the_Movie%3F) | Q41 September 2 availability, Film Buff Girl near 30 frame in Okina, Ms. Sofue in Classroom Building 2F, Mystical Scarab reward. |
| `megatenQuest51` | [Acquire Fine Coal](https://www.megatenwiki.com/wiki/Acquire_Fine_Coal) | Q51 October 13 availability, Loud Old Man in front of Tatsuhime Shrine, Q24 prerequisite, Power Castle drop, ¥40,000 reward. |
| `megatenQuest54` | [Find My Pet](https://megatenwiki.com/wiki/Find_My_Pet) | Q54 November 1 availability, giver outside Okina police station, dog outside Souzai Daigaku, Rank 5 Understanding requirement for the wait interaction, Steak Skewer from Souzai Daigaku, three feeding visits, final report and Haikara Shirt reward. |

The already-registered `megatenQuest40` page was also directly opened in this pass: it states Q34 prerequisite, Avid Reader outside Yomenaido, three Fashionable Dishes from Sky Balances, and Picross Rules! plus ¥10,000. This reinforces the existing working route; it is not a newly discovered source site.

### Second targeted claim reconciliation

- **Q35:** the new page gives Q30 prerequisite, Flower Brooch from Soul Dancers and Value Medicine x3, supporting one side of the Value Medicine/Emergency Kit reward conflict. Its stated availability through November 23 conflicts with the conservative before-November-17 target used for the twin chain. Preserve both as source-specific claims; do not move the practical planning target without corroboration.
- **Q37/Q47:** Q37 requires the Gentleman's Tux, obtainable in the TV World, and is the preceding formalwear request. The Q47 page says Q37 completion plus leaving and re-entering Okina triggers Q47. This adds a more precise chain/activation explanation, not proof of a universal date on every platform.
- **Q40:** direct page text supports three Fashionable Dishes from Sky Balances and Picross Rules! plus ¥10,000 after Q34. The competing Riddlemania / alternate-item outlier remains recorded.
- **Q41:** the new page explicitly lists Mystical Scarab as reward and gives the Film Buff Girl → Ms. Sofue → Film Buff Girl route. This strengthens the current Mystical Scarab entry against RPG Site's omitted reward and GameRiv's N/A.
- **Q51:** the new page gives the giver's location in front of Tatsuhime Shrine, October 13 availability, Q24 prerequisite and Power Castle acquisition. Keep the shared Q47/Q51 drop lock distinct from the separate question of which quest was first accepted.
- **Q54:** the new page adds Rank 5 Understanding for the wait interaction, the dog location outside Souzai Daigaku, Steak Skewer as the feeding item, three total feeding visits on separate days, and the final Okina report. Preserve the exact multi-day sequence and do not reduce it to a generic “feed the dog” objective.



## New structured quest reference — AstraVoy — 2026-12-05

**[AstraVoy — Persona 4 Golden Quests](https://astravoy.net/persona-4-golden/quests)**

- English-language, web-based reference page covering all 69 Golden quests, including Fox requests and town quests.
- Page explicitly separates “first available” from other requirements and provides quest giver/location, prerequisites, item acquisition route, floor bands, dates and rewards.
- Accessed 2026-12-05. Page footer identifies AstraVoy as an unofficial fan site; no author, primary-source bibliography, game build or platform is stated on the quest page. Treat as a structured secondary reference, not direct Switch evidence.
- No video or raw Japanese-language content was used. The page's own sourcing/methodology is not documented, so claims must be checked against existing source conflicts and not accepted merely because the table is structured.

### Claim-level findings and source limits

- **Q21/Q22:** Q21 lists Antibiotic Gel and fish once daily for seven days. Q22 lists 20 different days, or four different days if feeding a Guardian each time. This supports the “one initial fish plus 19 more” interpretation recorded from the Megami Tensei Wiki. Antibiotic Gel gains another English-language source claim, but Heal Jelly remains in RPG Site, GameRiv and Steam guide claims.
- **Q35:** Value Medicine x3; first available July 13. This supports the Value Medicine side of the reward disagreement. The page does not state a last-available date, so it neither confirms nor disproves the separate Megami Tensei Wiki claim of availability through November 23.
- **Q37:** Gentleman's Tux can be obtained from a locked chest in Yukiko's Castle (3F–4F, 7F); reward Royal Jelly x3. Adds a concrete acquisition route for the prerequisite to Q47.
- **Q40:** Q34 prerequisite; three Fashionable Dishes from Sky Balance in Marukyu Striptease (9F–10F); reward Picross Rules! and ¥10,000. Reinforces the Picross Rules side of the reward conflict.
- **Q41:** Lists August 9 and Q34 prerequisite, with Mystical Scarab reward and the Ms. Sofue route. This conflicts with the Megami Tensei Wiki page's September 2 date and other existing date records. Preserve the date disagreement; do not promote August 9 as verified.
- **Q47:** Lists October 12, Disco Fan reward and Power Rocks from Power Castle (B3–4, B6–7), eight sold to Daidara to obtain the Invincible Mini. Its target/completion field also begins with “Juli Fan,” so distinguish the row's reward label from the ambiguous detail field; do not use it to settle the Disco Fan/Juli Fan dispute.
- **Q51:** Lists October 9, prerequisite “Complete #11,” and Power Castle on B3–4/B6–7. This conflicts with other Golden guides listing October 13 and Quest 24. Because #11 is the original Persona 4 quest number for Acquire Coal, flag possible cross-version numbering rather than silently mapping it to Golden #24.
- **Q52:** Lists October 9, Q36 prerequisite, Bead Chain, and Elegant Mother in Secret Laboratory B7–8. Supports Q36 and Bead Chain; its date conflicts with October 13 sources.
- **Q54:** Three separate feeding visits using Steak Skewers from the shop outside which the dog is found; consistent with the newly inspected Megami Tensei Wiki route. It does not state the Rank 5 Understanding gate, so retain that as a separate single-source claim.
- **Q55:** Lists November 12 and Q42 prerequisite, adding another claim for Q42 against the Q47 prerequisite sources.
- **Q57:** Lists November 22, Q46 prerequisite, Classy Lumber from Angry Table (Heaven 5F–7F), and Assault Signal x3. Supports the Assault Signal side of the Fire Signal disagreement.
- **Q60:** Lists January 10, Master Daidara and catching the Guardian from the river. No weather condition is stated; this is not evidence that rain is unnecessary.
- **Q61–Q69:** Adds January 10–23 availability/prerequisite details and routes: Q61 after Q54 with five fish over five days; Q62 after Q44 with Solemn Machine (Magatsu Mandala 5F–6F); Q63 after Q48 with Minotaur II (Magatsu Mandala 3F–6F); Q64 after Q55; Q65 January 16; Q66 January 17 after Q65 with Vidar's Boots → Animal Slippers; Q67 January 18 after Q66 with eight Magatsu Xandrite plus a Mondo Stone traded through the Shrine/Shiroku Pub route; Q68 January 18 after Q67; Q69 January 23. Treat these as new secondary claims to reconcile with the existing item, date and deadline evidence, not as verified Switch facts.

AstraVoy's structured coverage is valuable for gap-finding, but its unexplained Q41/Q51 numbering/date claims demonstrate why the page cannot be treated as a sole authority. Preserve every source-specific discrepancy.


## Fourth targeted quest-source supplement — 2026-12-05

### Newly inspected English written source

**Final Weapon — Payne Grist, “Persona 4 Golden: P4G Quests Guide”**  
https://finalweapon.net/2023/01/18/persona-4-golden-p4g-quests-guide/  
Published 2023-01-18. English written guide. The page does not state a platform/build or identify primary source material. Treat as platform-unspecified secondary evidence, not direct North American Switch verification. The guide covers the full 69-quest list. It is a separate publisher page from AstraVoy, but neither page supplies enough source-method detail to prove independent primary capture or exclude shared source lineage.

The relevant inspected page sections are Q35–Q69. IGN's relevant day pages were not retrievable in this pass (robots/access restriction); no IGN claim or tie-breaker has been inferred.

### Claim-level reconciliation

| Quest | Final Weapon claim | Comparison and disposition |
|---|---|---|
| Q41 | August 9; prerequisite Q34; reward Mystical Scarab; giver is the movie buff in Okina. | AstraVoy also says August 9/Q34. GameRiv, RPG Site, GameFAQs Vita guide, SteamSolo and Megami Tensei Wiki say September 2; the Vita guide and RPG Site omit a prerequisite, while the GameFAQs Activities table says Okina access. Keep date and prerequisite conflicted. The two August 9 pages may share an unreported lineage; do not count them as direct Switch confirmation. Mystical Scarab has positive support from Final Weapon, AstraVoy and Megami Tensei Wiki, while some full quest tables omit a reward. |
| Q47 | October 12; eight Power Rocks from Power Castle; Secret Laboratory floors 3–4 and 6–8; reward Disco Fan. | October 12 is supported by Final Weapon, AstraVoy, Steam/SteamSolo, GameFAQs Vita and other full quest guides; Megami Tensei Wiki says October 13. Keep Oct 12 as the stronger working earliest date while retaining Oct 13 as a source-specific conflict. Floor bands vary: Final Weapon B3–4/B6–8, AstraVoy B3–4/B6–7, Megami Tensei Wiki B3/B4/B6/B7, Steam B3–4/B6–8, and the Uruhara Vita guide specifies B6. Do not collapse these into one guaranteed band. Disco Fan is the quest reward label in Final Weapon, AstraVoy and Steam; “Juli Fan” is the recipient/weapon name in some descriptions and a conflicting reward label in other guides. Keep the field distinction explicit. |
| Q51 | October 9; prerequisite “Complete Quest 11”; Power Castle, Secret Laboratory B7–8; ¥40,000. | AstraVoy repeats Oct 9 and #11. This prerequisite is suspect: Golden quest #11 is a Fox request, whereas “Acquire Coal” is Golden Q24. Golden-specific sources including Megami Tensei Wiki and GameRiv identify Q24; other sources also identify Q24. Treat #11 as a likely cross-version/numbering error, not a Golden prerequisite. Dates remain Oct 9 versus Oct 13. Floor bands remain source-specific: Final Weapon B7–8, AstraVoy B3–4/B6–7, and other sources report broader B3–8 or B4–8. The practical Q47-before-Q51 drop-lock warning remains strongly supported. |
| Q52 | Date shown as “0/9” (apparent formatting/typing error); prerequisite Q36; Bead Chain; Elegant Mother in Secret Laboratory B7–8. | AstraVoy says Oct 9/Q36; Final Weapon's displayed date is malformed and cannot be normalized to Oct 9 without marking it as an inference. Megami Tensei Wiki and two Vita-labelled GameFAQs guides say Oct 13/Q36. GameRiv and SteamSolo say Oct 9 but list Q28. Q36 is the strongest prerequisite across the Golden-specific evidence, but retain the Q28 outlier. Preserve Oct 9 versus Oct 13 and the conservative before-Nov-17 deadline separately. Bead Chain/Chain Bead wording remains source-specific. |
| Q55 | November 12; prerequisite Q42; reward Chewing Soul. | Supports the Q42 side with AstraVoy and Megami Tensei Wiki. RPG Site, GameRiv, SteamSolo and some Vita-labelled guides say Q47. Keep the prerequisite unresolved; do not infer it from quest numbering or narrative sequence. |
| Q57 | November 22; prerequisite Q46; reward Assault Signal x3; Angry Table in Heaven 6–7F. | Supports Assault Signal with AstraVoy, Neoseeker's indexed guide and other references. RPG Site, GameRiv and hXcHector say Fire Signal x3. Both labels remain a real reward-name conflict; no equivalence is assumed. Enemy-floor descriptions range from 5–7F to 6–7F. |
| Q60 | January 10; Master Daidara; catch the Guardian from the river; reward Guardian weapon. | Final Weapon and AstraVoy do not specify weather. Other English guides (including GameFAQs Vita, Neoseeker and Gameplay.tips) explicitly say rainy day; RPG Site records broader seasonal/weather fishing conditions. Silence in Final Weapon/AstraVoy is not evidence that weather is irrelevant. Keep rain as the strongly repeated practical condition, with the broader seasonal alternatives visible and no direct Switch verification claim. |
| Q61 | January 10 after Q54; five different fish over five days; reward Haikara Shirt. | Agrees with AstraVoy. Other written guides support the five-day/five-distinct-fish sequence. Preserve each feed as a separate day and do not treat five fish in one visit as equivalent. |
| Q62 | January 10 after Q44; Solemn Machine in Magatsu Mandala 6F; Silver Tray weapon. | AstraVoy says floors 5–6; Final Weapon says 6F. Retain 6F as the overlap, with 5F as an additional AstraVoy-listed floor rather than silently expanding the confirmed range. |
| Q63 | January 10 after Q48; three Golden Chains from Minotaur II in Magatsu Mandala 6F; ¥65,000. | AstraVoy says Magatsu Mandala 3–6F; Final Weapon specifies 6F. Keep 6F as the overlap and retain the wider AstraVoy range as a separate claim. |
| Q64 | January 10 after Q55; Funky Student, Classroom Building 3F; answer “Uruguay”; reward Soul Food x3. | Agrees with AstraVoy and the existing quest guides. The intermediate/acceptance step is separate from the final reward. |
| Q65 | January 16; Mrs. Kashiwagi, Classroom Building 1F; answers “Deoxyribonucleic Acid” and “Rabbit”; Coronet Armor. | Agrees with AstraVoy. No material disagreement found in the newly compared written guides. |
| Q66 | January 17 after Q65; sell eight Bloody Hides from Jotun of Blood (Heaven 8–9F) to Daidara for Vidar's Boots; trade boots to Practice Building 2F student for Animal Slippers; give slippers to Kashiwagi; Fighter Armor reward. | Agrees with AstraVoy's complete intermediate-item chain. Keep Vidar's Boots and Animal Slippers as intermediate items, not quest rewards. |
| Q67 | January 18 after Q66; eight Magatsu Xandrite from golden Shadows; Samegawa Guardian traded to Lady in White near Tatsuhime Shrine at night for Mondo Stone; take Mondo Stone + 8 Magatsu Xandrite to Shiroku Pub at night for Animal Paw. RPG Site lists Animal Paw alongside Magical Armor in its reward summary; GameRiv/Final Weapon list Magical Armor only. | Preserve both night-only exchange stages and the reward-field disagreement; Animal Paw is the exchange output shown to Kashiwagi, while Magical Armor is the uncontested quest reward. |
| Q68 | January 18 after Q67; answers Raster / Latin / Rome; School Swimsuit. | Agrees with AstraVoy. GameRiv's January 19 date remains a conflicting listing; retain Jan 18 as the stronger working date, not a verified Switch date. |
| Q69 | January 23; Principal, Classroom Building 3F; answers Wind / Upper, Middle, and Lower / 7 / Mameluke; Victory Fan. | Agrees with AstraVoy. Other sources shorten the second answer to “Upper”; preserve exact wording variants and do not silently normalize the prompt. |

### Practical conclusions, without canonical-data promotion

- Q41: September 2 remains the stronger working date across the larger set of Golden quest guides; August 9/Q34 is a credible competing claim from Final Weapon and AstraVoy. The prerequisite may be a duplicated Q40 condition; leave it unresolved.
- Q47: October 12 is the stronger working earliest date. Collect and hand in Q47's Power Rocks/Invincible Mini before accepting Q51, because the Q51 drop lock can force another dungeon trip. Preserve floor and reward-name variants.
- Q51: use Golden Q24 as the working prerequisite, not #11; record #11 as a likely numbering error. Keep the date and floor claims conflicted.
- Q52: Q36 is the stronger prerequisite. Oct 9 versus Oct 13 remains unresolved; do not interpret Final Weapon's malformed “0/9” as a clean date.
- Q55: Q42 is now a strong working prerequisite, but Q47 remains in multiple full quest guides. Keep the disagreement visible.
- Q57: Assault Signal x3 now has additional support, but Fire Signal x3 remains a substantial competing claim. Do not silently pick one as verified.
- Q60: plan to fish in rain as the most consistently explicit condition; keep seasonal alternatives and source silence distinct.
- Q61–Q69: the item routes and progression are now substantially cross-checked between two English structured/full-list references. Remaining differences are mainly floor bands, Q68's date and Q69's answer wording.

No direct North American Switch capture was obtained. No raw Japanese source, video, stream or video-derived claim was used. No canonical quest data, UI, tests, save structures, PRs, merges or deployments were changed.


## 2026-12-05 — December reuse of the registered Neoseeker FAQ

The already-registered [Neoseeker — Persona 4: Golden FAQ/Walkthrough v1.20](https://www.neoseeker.com/p4golden/faqs/271373-persona-4-golden-c.html) was reused for its December date sections. This is not new source discovery. The page was previously registered for June/July date-specific meeting candidates; its December sections were surfaced through search-indexed excerpts on 2026-12-05.

- **Access and provenance:** direct page retrieval remains unavailable in this environment; the December claims below are indexed excerpts, not a newly opened page. The excerpt does not establish platform/build or contributor attribution. Treat it as platform-unspecified secondary guide evidence, not direct observation. Independence from the separately registered Neoseeker December monthly page is not established.
- **Day/night candidate comparison:** the excerpt provides “People you can talk to” and “Night Encounters” lists for December 8–22. Compared with the existing December Arcana candidate arrays in `data/late-calendar-research.js`, this is 30 date/slot sets: **7 exact set matches**, **28 sets with at least one shared Arcana**, and two sets with no overlap (December 17 night and December 21 night). The exact matches are December 8 night, December 10 night, December 11 day and night, December 12 night, December 13 night, and December 14 night. The excerpt contains 26 Arcana candidates not present in the corresponding existing lists; the existing lists contain 60 candidates not present in the excerpt. These differences are source-specific candidate differences, not proof that either list is exhaustive or that omitted candidates are unavailable.
- **Scope:** the excerpt does not supply a regular day/night candidate list for December 23–24. Keep the seasonal invitation and outing records separate from ordinary meetings. Optional hangout and invitation details remain metadata-only.
- **Quest-date mentions:** the excerpt says Quest 56 is available on December 8 and Quests 60–64 are available on December 12. These are positive date mentions, not explicit statements of first availability. They differ from existing source-route notes that place Q56–59 in the November 22 cluster and Q60–64 on January 10. Preserve them as source-specific date claims; do not silently convert them into earliest-start dates or alter quest records without further evidence.

No source IDs, formal December classifications, central aggregates, canonical datebook data, UI, tests or save structures were changed by this comparison. Reuse the evidence only for the named December candidate and quest-date claims.


## 2026-12-05 — targeted reconciliation of December quest-date mentions

The already-registered Neoseeker FAQ/Walkthrough v1.20 contains a December 8 statement that Quest 56 is “available today” and a December 12 statement that Quests 60–64 are “available today.” The FAQ page remains inaccessible to direct inspection; these are search-indexed excerpts only, with no established platform/build or contributor attribution.

Those positive date mentions conflict with the directly inspected, already-registered English guides:
- **Q56:** RPG Site lists November 22 (Quest 1 prerequisite); Final Weapon lists November 22 (Quest 3 prerequisite); the Vita-labelled GameFAQs walkthrough also schedules Q56 on November 22. The FAQ's December 8 statement is therefore an outlier, not a supported first-availability date.
- **Q60–64:** RPG Site and Final Weapon both list January 10 for all five quests. The FAQ's December 12 statement is an outlier against those two directly inspected guides.

**Disposition:** preserve the Neoseeker statements as source-specific positive date claims, but do not treat them as first availability or move any canonical dates. The date agreement among RPG Site and Final Weapon is stronger for Q60–64; Q56 additionally has the Vita-labelled GameFAQs walkthrough. This is secondary written-source reconciliation, not direct North American Switch verification. No source IDs or canonical data were changed.


## 2026-12-05 — targeted cross-check of December 17 and 21 night candidates

The already-registered `megaten-golden-calendar` page is directly accessible and its Golden availability matrix can be compared with the indexed-only Neoseeker FAQ/Walkthrough v1.20 excerpt. The calendar's legend defines the table as Social Link day/night availability, while its page-level warning says the schedule is based on the Japanese Persona 4 Golden complete guidebook and may contain date discrepancies or conditional availability.

- **December 17 night:** Neoseeker lists Tower and Fortune. The calendar marks Fortune, Hanged Man and Tower as available at night. This independently supports both positive Neoseeker candidates and adds Hanged Man in the calendar's source-specific list.
- **December 21 night:** Neoseeker lists Devil, Fortune and Chariot. The calendar marks the same three Arcana at night. This is an exact positive-candidate match between the two references.

This narrows the earlier “no overlap” result against the existing `data/late-calendar-research.js` candidate arrays: the two source lists that previously had no shared candidate are not isolated Neoseeker claims. The registered calendar supplies partial support for December 17 and full positive-list support for December 21. It does **not** reconcile either list against the existing arrays, establish that either guide's candidate list is exhaustive, or prove that omitted candidates are unavailable. Keep the existing datebook candidates and all source-specific differences unchanged.

**Access and provenance:** Neoseeker remains search-indexed only; direct page retrieval is unavailable. The Megami Tensei Wiki calendar was directly inspected, but is explicitly Japanese-guidebook-derived and cautions about date and conditional-availability discrepancies. Both are secondary Golden references, not direct North American Switch evidence. This is positive-availability corroboration only, not proof of a guaranteed appearance or a universal route.


## RC4 Batch 4 — Golden version and quest reconciliation (2026-12-09)

See `BATCH4_GOLDEN_RESEARCH_PRIVATE.md` sections 1–2 for claim-specific URLs, competing evidence and current working decisions. Older source entries remain historical; no new redistribution permission or direct NA Switch verification.

## RC4 Batch 6 bounded reconciliation — 2026-12-09 (PRIVATE; spoilers)

- Basis: `RC4_BATCH5_RESEARCH_CROSSCHECK_PRIVATE.md` in the preserved recovery archive, especially C1–C4 and D. Its directly reopened book sources support competing first-stock listings for English Made Easy and Easy Origami (May 20 wiki/Yomenaido/Golden Calendar versus June 1 RPG Site and archived TenSquare3 XBSX/Vita evidence). The wiki schedule and shop table are a shared evidence family, not independent primary confirmations. Prices and catalogue identities unchanged. Both calendar cells are source conflicts; actual stock remains player-confirmed. Forever Macho's original Persona 4 June 1 listing remains distinct from Golden June 11. No new Switch capture and no new restock event.
- Reopened the already-registered [AstraVoy Golden quest list](https://astravoy.net/persona-4-golden/quests) on 2026-12-09: Q25 section lists June 5 and Gardening prerequisite; Q32 section lists June 14; Q38 section lists July 25. Platform/build unstated; possible shared guide lineage. This is supplementary written evidence for existing working dates, not independent Switch confirmation. Preserve the Q25 June 7, Q32 June 19 and Q38 July 24 competing claims in the existing audits. The active quest guidance now records these observations. No acceptance, item, deadline, stock, or prerequisite rules changed. IGN remained inaccessible; no forced tie-break. Q22's feeding-count disagreement is already documented and was not re-researched.
- Multiplier: archived TenSquare3 XBSX attribution 1.51× vs archived wiki attribution 1.5×; no newly recovered direct numeric evidence or rounding verification. Both generic and per-record UI explanations now use provisional source attribution. Do not derive a universal multiplier or rank-up guarantee.
- Private rights evidence only: [pinned upstream Megaten Fusion Tool LICENSE.md](https://github.com/aqiu384/megaten-fusion-tool/blob/0b207612f6cdcff092e62af16f5c355271a1d892/LICENSE.md), accessed 2026-12-09, contains the Unlicense at the exact previously recorded revision. This narrows author-owned upstream software rights only; it does not clear underlying game data, guide expression, official assets, other sources, or this candidate for public redistribution. No new research source or public permission inferred.
