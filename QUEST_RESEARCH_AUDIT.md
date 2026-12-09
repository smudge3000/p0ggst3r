# Persona 4 Golden quest research audit

**Checkpoint:** 2026-12-05  
**Branch:** `research/full-game-database-foundation`  
**Baseline HEAD reviewed:** `7721674e720d763c520280bda34a707098bf421b`

## TL;DR

All **69 Golden quest IDs (1–69)** are already present in `data/daily-life.js`. This audit reuses the approved English-language sources already listed in `SOURCES.md` and identifies which quest details are well supported, which are incomplete in the current records, and which remain genuinely disputed.

The existing-source review improves the practical quest evidence, but it does **not** justify claiming that every field is verified. Several important disagreements cannot be settled without new admissible evidence or direct North American Switch observation. No new source was discovered or added.

## Scope and boundaries

This is a research/documentation audit of all 69 quest records. It does not change canonical quest data, application code, UI, tests, save structures, PRs, merges or deployments. Do not treat this document as personal quest-progress state.

For each quest, the evidence standard separates:

1. Earliest reported availability from actual eligibility, location access, request appearance and acceptance.
2. Prerequisites from route recommendations or selected-guide order.
3. Required-item acquisition from the quest's hand-in step.
4. Materials needed to unlock a shop item from the item ultimately handed to the quest giver.
5. The quest reward from any intermediate item, weapon or equipment obtained while completing the request.
6. A documented deadline from a conservative planning target or a speculative missables warning.
7. Source-reviewed claims from direct North American Nintendo Switch confirmation.

A blank optional note in `data/daily-life.js` is not, by itself, evidence of a missing fact. Conversely, a short objective or an indexed quest title is not proof that the full lifecycle is documented.

## Existing source pool reviewed

Only already-registered English-language sources were used:

- [RPG Site — Persona 4 Golden Quests guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards). Directly accessible; Golden-specific; console/build not stated.
- [GameRiv — Persona 4 Golden: All Side Quests](https://gameriv.com/persona-4-golden-all-side-quests/). Directly accessible; Golden-specific; platform/build not stated.
- [hXcHector — Quests](https://www.hxchector.com/persona-4-golden-walkthrough/quests/). Registered Golden quest reference. Some sections were accessible in this retrieval; later direct page navigation was blocked. Do not describe inaccessible sections as newly verified.
- [GameFAQs — 100% Guide, Activities](https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities). Explicitly Vita-labelled; supplementary, not direct Switch evidence.
- [Steam Community — Persona 4 Golden achievement walkthrough](https://steamcommunity.com/sharedfiles/filedetails/?id=2671023876). English community guide; Steam hosting does not prove the platform/build used for every claim.
- Existing Neoseeker quest and monthly walkthrough references, with indexed-only/access limitations already recorded in `SOURCES.md`.
- Existing SteamSolo quest reference and other source comparisons already recorded in `SOURCES.md`.

The active policy remains unchanged: no new websites, guides, creators, videos or Japanese-language/Japanese-guidebook-derived evidence. Preserve each reference's real platform and access limitations. There is no direct North American Switch capture in this audit.

## Coverage review

The current quest data contains all IDs 1–69. The full scope was reviewed in groups:

- **Q1–6:** initial school, shopping-district and dungeon-item requests.
- **Q7–15:** nine sequential Fox/Hermit requests.
- **Q16–18:** school requests and the book exchange.
- **Q19–22:** Okina distribution and the three-stage cat sequence.
- **Q23–29:** Bathhouse and early item requests, plus the gardening/cross-request chain.
- **Q30–46:** twin requests, item exchanges, dungeon drops, book rewards and prerequisites.
- **Q47–53:** the Secret Laboratory Power Castle conflict and the later twin chain.
- **Q54–59:** Okina pet request, late school requests and Heaven-dungeon drops.
- **Q60–69:** winter fishing, item exchanges, late equipment requests and school quizzes.

RPG Site and GameRiv each present a full 69-quest guide. Their coverage supports the roster count, but their disagreements show why the list cannot be treated as a single fully verified answer key.

## Findings that can be reused

### Fox quest chain: Q7–15

GameRiv describes nine consecutive Fox requests, Q7 through Q15, as the Hermit progression route. The current quest data identifies these entries only with the short note `Fox`; their objectives do not preserve the full step-by-step lifecycle. This is a real documentation gap.

The registered GameRiv guide provides these source-specific steps:

- **Q7:** accept the ema, speak to the student in the Classroom Building 1F lobby, return the next day to Classroom Building 2F and report that the letter was read, then complete the final report to the Fox.
- **Q8:** obtain Meat Gum from Chie and deliver it to the woman in the South Shopping District.
- **Q9:** interact with the dog at Samegawa, return on a later day to Shopping District North, use the gentle interaction, and continue the later dog interactions with a Beef Skewer. The guide notes a rainy-day restriction.
- **Q10:** speak with the boy at Samegawa, choose the response declining payment, then provide the Prize Sticker and Tankiriman Sticker from their respective sources.
- **Q11:** complete the man's unfinished model at home across the required evenings.
- **Q12:** speak to the rooftop girl, choose the two listed teaching responses, then return on the next day for the follow-up response.
- **Q13:** speak to the man about cats, bring the cat from Dojima Residence, return the next day, then provide a Red Goldfish and complete the later conversation.
- **Q14:** find the Round Wallet by the riverbank stairs, return it to the woman, then find the Square Wallet by the shrine entrance lamp post and return it.
- **Q15:** requires the preceding Fox request and access to Shichiri Beach. Catch a River Guardian with night-caught Inaba Jewel Beetle bait, exchange it with the old man for the Sea Rod, then catch the Sea Guardian at the beach with night-caught Genji Beetle bait.

These are guide-reported steps, not direct Switch observations. The Fox reports consume a time slot; do not describe all nine requests as entirely time-free. Preserve the user's metadata-only boundary for optional Social Link hangouts: this quest documentation contains practical task steps only, not optional scene/dialogue content.

Source: GameRiv, quest table and Fox chain, especially https://gameriv.com/persona-4-golden-all-side-quests/ (accessed 2026-12-05).

### High-impact shared dependencies

- **Q47 before Q51:** RPG Site explicitly says Power Rocks for Q47 and Fine Coal for Q51 come from Power Castle, and the two requested drops cannot be farmed simultaneously. Accepting Q51 blocks the Q47 Power Rock drop. The practical safe order is to finish Q47's Power Rock collection, shop purchase and hand-in before accepting Q51. This is a high-priority missable-prevention instruction.
- **Twin chain:** the documented working chain is Q30 → Q35 → Q36 → Q52 → Q53, with Q43 as a separate Q30 branch. Quests 30, 35, 36, 43 and 52 have a conservative November 16 completion target based on sources that say before November 17. Do not apply that cutoff to Q53 without direct evidence.
- **Q53 sequence:** RPG Site describes the message being carried between the South Shopping District twin and the Samegawa twin, then returning to the other twin for the final step. Keep the exact giver/recipient and return sequence distinct.
- **Q60 and Q67:** Q60 is not just a generic fish hand-in. RPG Site describes the Samegawa Guardian, Inaba Jewel Beetle bait and weather/time conditions. Q67's route includes obtaining a Mondo Stone by trading a Samegawa Guardian and exchanging that with Magatsu Xandrite at Shiroku Pub. Separate these intermediate acquisitions from the final quest reward.
- **Q61:** the registered sources describe five separate days of cat-feeding with five different fish after Q54. Do not compress this into a one-time fish delivery.
- **Q66:** the equipment chain is eight Bloody Hides → Vidar's Boots unlocked at Daidara → trade with the Practice Building apprentice for Animal Slippers → return to Kashiwagi. Keep the material count, shop unlock, trade and hand-in separate.

Sources: RPG Site quest guide; GameRiv full quest table; source-specific claims and limitations remain recorded in `SOURCES.md`.

## Disagreement and gap register

| Quest(s) | Issue | Current evidence position |
|---|---|---|
| Q2 | Rainy-day availability | GameRiv says the rooftop girl is absent on rainy days. Preserve as a guide-reported condition, not Switch-confirmed. |
| Q5 | Expiry | hXcHector says complete before Aug 31; the registered Golden quest page reports an earlier July 26 availability limit. Keep acceptance window and post-acceptance completion deadline separate; unresolved. |
| Q21 | Reward label | Current data says **Antibiotic Gel**; RPG Site and GameRiv say **Heal Jelly**. This is a newly surfaced material mismatch requiring item-level evidence. |
| Q22 | Cat-feeding count | RPG Site says feed the cat seven times; GameRiv says nineteen fish, with fewer feeds when Guardian fish are used. Do not merge these into a single settled count. |
| Q25 | First availability | Existing sources split June 5 versus June 7; the current record uses June 5 and preserves June 7 as the RPG Site alternative. |
| Q32 | First availability | Current record/RPG Site use June 14; hXcHector lists June 19. Fishing and Tanaka acquisition are separate item routes. |
| Q33 | Silver Lump floor | Existing sources disagree between Marukyu Striptease 6–8F and 8–10F. Keep the floor band disputed. |
| Q34 | Thick Hide quantity/floors | RPG Site and GameRiv use five; hXcHector uses ten. Floor descriptions also differ. Do not promote one quantity to verified Switch fact. |
| Q35 | Reward label | RPG Site lists Value Medicines x3; GameRiv lists Emergency Kit x3. Current data follows RPG Site. Preserve the conflict. |
| Q40 | Reward/item route | RPG Site and the stronger Golden-specific references support Fashionable Dishes → Picross Rules!/¥10,000. GameRiv calls the reward Riddlemania; QuestCompendium's registered entry lists a different item set and is already excluded from the canonical route. Keep those outliers visible. |
| Q41 | Reward | Current data says Mystical Scarab; RPG Site lists no reward and GameRiv says N/A. Needs item-level evidence. |
| Q44 | Culurium floor | Sources vary around Void Quest 8–9F, 9–10F or 10F. Keep the range unresolved. |
| Q45 | First availability | RPG Site and book catalogue references support September 26; the Golden calendar/selected route lists September 27. |
| Q46 | Proof of Passion floor | RPG Site identifies B4; other sources give nearby or broader Secret Laboratory bands. The material is required in a quantity of three and can be sold. |
| Q47 | Date, floor and reward | October 12 versus October 13 reports; Power Castle floor bands differ; RPG Site says Disco Fan while GameRiv/SteamSolo say Juli Fan. Reward remains unresolved. |
| Q48–50 | First availability | RPG Site/GameFAQs Activities support October 8; the Golden calendar groups them on October 12. Preserve the separate source dates. |
| Q51 | Fine Coal floor | RPG Site says Secret Laboratory 4–8F; other registered quest references say 3–7F. The Q47/Q51 drop lock is independently explicit in RPG Site. |
| Q52 | Prerequisite/date/reward/deadline | RPG Site says Q28, October 9, Chain Bead and before Nov 17; other English Golden references support Q36 and dates Oct 12/13, with Bead Chain wording. Q36 is the current working prerequisite, not settled fact. |
| Q53 | First availability/extra prerequisite | RPG Site and GameRiv list October 31; SteamSolo lists November 1; Neoseeker's November 7 mention is later route evidence. RPG Site requires Q52; the Golden quest page adds Q43. No separate expiry is established by the checked English quest guides. |
| Q54 | Multi-day progress | RPG Site says feed the dog on successive days until it returns; GameRiv describes three consecutive days. Keep the repeated visits and final report distinct. November 1 is the strongest earliest listing; later Nov 3/Nov 6 route mentions do not supersede it. |
| Q55 | Prerequisite | RPG Site/GameRiv say Q47; SteamSolo/hXcHector and some Vita-labelled references say Q42. Unresolved. |
| Q56 | Prerequisite | RPG Site says Q1; GameRiv and other registered references support Q2. Q2 is the stronger working value, but retain the outlier. |
| Q57 | Reward label | English sources disagree between Assault Signal x3 and Fire Signal x3. Do not assume the names are equivalent. The current working label remains provisional. |
| Q58 | Prerequisite/floor | Golden guides support Q33; Vita-labelled references say Q19. Floor ranges also differ. Q33 is the stronger working value, not direct Switch confirmation. |
| Q59 | Phantom Lord floor | RPG Site says Heaven 3–6F; GameRiv lists 5–6F. Preserve the overlap and source-specific bands. |
| Q60 | Fishing conditions | RPG Site gives rainy/December/snow/January-night conditions and Inaba Jewel Beetle bait; GameRiv reduces this to rainy day. Keep source-specific conditions visible. |
| Q67 | Intermediate item versus reward | Animal Paw is obtained through the Shiroku Pub exchange and shown to Kashiwagi; Magical Armor is the quest reward in GameRiv. Do not list the intermediate weapon as a second quest reward without clarifying the field semantics. |
| Q68 | First availability | RPG Site lists January 18; GameRiv lists January 19. |
| Q69 | Quiz wording | RPG Site gives “Upper, middle and lower”; GameRiv shortens the second answer to “Upper”. Preserve the wording difference pending direct prompt capture. |

This table is a gap register, not a new authoritative answer key. Existing historical claim-by-claim notes in `SOURCES.md` remain in force and take precedence where they contain more detailed provenance.

## What is resolved enough for practical guidance

- The full 69-quest roster exists and the two full Golden guides agree on the overall count.
- The Q47-before-Q51 ordering is strongly supported and should be surfaced as a practical warning.
- The Q30/Q35/Q36/Q43/Q52 conservative November 16 target is supported as a planning precaution; it is not proof of a universal Switch expiry date.
- Q53 has a documented return sequence and should not inherit Q52's cutoff by assumption.
- Q7–15 now have source-reported step-by-step routes recorded here rather than the current one-word `Fox` note being mistaken for complete lifecycle research.
- The late-game Q60/Q61/Q66/Q67 chains have important item, time and intermediate-exchange stages that must remain separate from final rewards.

## What remains impossible to close under the current evidence rules

The existing approved sources do not settle the named reward/prerequisite/date conflicts above, and none establishes direct North American Nintendo Switch capture. Exact drop rates, guaranteed drop conditions and some floor-band disagreements also remain unsupported.

To close those claims, the project would need either:
- direct, reproducible North American Switch observations/captures of the relevant request, item, floor, hand-in or reward; or
- an explicit user change to the source policy allowing additional evidence sources.

Until then, keep the affected claims source-conflicted or provisional. Do not fill the gaps with guesses, infer no-entry from source silence, or mark the entire quest database fully verified.

## Research outcome

**The existing-source quest review is complete for this pass; full evidence acceptance is not.** All 69 IDs have been reviewed against the repository records and the already-approved quest references. The remaining gaps are now named and actionable. No new sources were added, and no canonical data or application files were changed.


## New-source supplement — 2026-12-05

The user explicitly changed the quest-audit source policy after the original approved-source pass. This supplement reopens only claims addressed by newly eligible English-language written sources. It does not replace the original claim table or silently settle remaining disagreements. New source details and links are registered in `SOURCES.md`.

### Newly eligible written sources inspected

- **Megami Tensei Wiki (megatenwiki.com):** individual Golden quest pages and enemy/item reference pages. This site was already present elsewhere in the repository's source register, but these quest-specific pages are newly inspected for the quest audit. Pages identify Golden quest numbers separately from original Persona 4 numbers. Community-maintained, English page content; some underlying material is guidebook-derived, so no direct Switch capture is implied.
- **GameFAQs — Uruhara, Persona 4 Golden Quest Guide v1.3:** the GameFAQs game catalogue labels the page PS4, but the guide body explicitly calls itself a **VITA** guide. Updated 2013-06-11. Treat it as Vita-labelled, not PS4 or Switch evidence.
- **GameFAQs — returnal/seihantai, Persona 4 Golden Quest Guide:** guide body explicitly labels itself **VITA**, updated 2014-02-19. Treat it as Vita-labelled.
- **Gameplay.tips — Persona 4 Golden Complete Quest Guide:** dated 2020-06-14; English written walkthrough; no platform/build is stated.
- **Steam Community — Wild Cloud, All Quests Guide:** English user-contributed guide, posted 2020-06-15 and updated 2020-07-30. Steam hosting does not establish the game platform/build used for the claims.
- **Megami Tensei Wiki Fandom quest index:** search result was found but direct page access failed. Do not promote its inaccessible content as inspected evidence.

### Claim-level findings added

| Quest | New evidence | Effect on prior finding |
|---|---|---|
| Q21 | Megami Tensei Wiki identifies the Golden reward as **Antibiotic Gel**; the Uruhara GameFAQs guide body (Vita) independently lists Antibiotic Gel. Steam's all-quests guide, RPG Site and GameRiv list Heal Jelly. | Antibiotic Gel now has two inspected written-source claims, including a Vita-labelled guide, against the two full Golden guides and Steam guide saying Heal Jelly. The disagreement remains; no reward field is changed. |
| Q22 | Megami Tensei Wiki says the first fish starts the quest, then the cat needs **19 more fish**, and a Guardian counts as five. Steam's guide says 19 fish and estimates four or five Guardian feeds; RPG Site says seven feedings. | The new wording distinguishes an initial trigger feed from subsequent progress and documents Guardian equivalence, but total-count phrasing still differs. Do not collapse “19 more after the first” into “19 total.” |
| Q47 | The individual Megami Tensei Wiki page names the Quiet Housewife near Croco Fur, October 13 availability, a Q37 completion/Okina leave-and-return trigger, eight Power Rocks, Daidara sale and Invincible Mini purchase, then hand-in. It warns that accepting Q51 before the TV trip changes the Power Castle drop to Fine Coal and forces another trip. Its Power Castle page lists Golden floors B3, B4, B6 and B7 and says Fine Coal drops after accepting Q51 until hand-in. GameFAQs Vita gives October 12 and B6; Gameplay.tips gives October 12 and B3–7. Reward labels also remain Disco Fan versus Juli Fan across sources. | Strongly reinforces the practical Q47-before-Q51 collection order and adds an exact Q37/Okina trigger claim. October 12/13, floor bands and reward labels remain source-specific conflicts. The new source does not prove Switch behaviour. |
| Q52 | Megami Tensei Wiki says October 13, younger twin at Samegawa Riverbank, prerequisite Carbon Copy Part 2 (Q36), Branch Headband from Elegant Mothers, reward Bead Chain. The GameFAQs Vita guide also lists Q36, October 13 and Bead Chain. | Adds a second written-source claim for Q36/October 13/Bead Chain against RPG Site's Q28/October 9/Chain Bead claims. Keep the prior disagreement and November 17 planning cutoff separate. |
| Q55 | Megami Tensei Wiki identifies the Funky Student on Classroom Building 3F, November 12, prerequisite Riddle Senpai Returns! (Q42), and Chewing Soul reward. The Steam guide and GameFAQs Vita guide list Q47 as prerequisite. | Q42 gains another source claim, but Q47 remains the majority claim in the inspected quest guides. Keep the prerequisite unresolved. |
| Q57 | Megami Tensei Wiki's Golden quest page identifies November 22, Practice Building 2F, prerequisite Desk Refurbishing Part 3, Classy Lumber, and Assault Signal x3. | Adds support for Assault Signal x3 against the Fire Signal wording in GameRiv. Keep the reward label provisional until the source-family and item-name evidence is reconciled. |
| Q60 | Megami Tensei Wiki identifies Daidara as giver, January 10 availability, Samegawa Guardian as the requested fish, Inaba Jewel Beetle bait, and Daidara's Guardian weapon as reward. It does not state a weather restriction. | Adds a clear item/bait/giver/hand-in route. Its silence on weather is not evidence that rain is unnecessary; preserve the existing weather-condition disagreement. |

### Reusable item and location notes

- **Power Rock (Q47):** Power Castle in Secret Laboratory; the new Golden enemy page lists B3, B4, B6 and B7. Eight are sold to Daidara to unlock the Invincible Mini. The individual quest page says an active Q51 changes the relevant drop to Fine Coal until Q51 is handed in.
- **Branch Headband (Q52):** Elegant Mother in Secret Laboratory, as stated by the new individual quest page and the existing guides.
- **Q60 Guardian fish:** use an Inaba Jewel Beetle as bait at Samegawa River; show the fish to Daidara. Do not add a weather requirement from this page alone.
- **Q22 cat progress:** a Guardian counts as five fish according to the new page; retain the exact “19 more after the first feed” wording.

### Research disposition

The expanded source policy has produced material evidence for Q21, Q22, Q47, Q52, Q55, Q57 and Q60. This is a targeted supplement, not a new complete 69-quest comparison. The remaining quest claims must be researched only where the new written-source pool can add genuinely distinct evidence. Preserve source-family dependence, platform labels and unresolved fields. No canonical quest data, UI, tests or save structures were changed.


### Second targeted page retrieval — 2026-12-05

Additional Megami Tensei Wiki Golden quest pages were inspected after the first supplement. The source is one community-wiki family, so these pages add claim detail but do not count as independent corroboration from separate publishers.

| Quest | New claim-level detail | Disposition |
|---|---|---|
| Q35 | Q30 prerequisite; giver is younger twin at Samegawa Riverbank; Flower Brooch from Soul Dancers; reward Value Medicine x3. Page says available July 13 through November 23 (with a visible date typo “November 23nd”). | Adds support for Value Medicine x3 against Emergency Kit x3. The stated Nov 23 availability end conflicts with the conservative before-Nov17 planning target; retain both claims. |
| Q37/Q47 | Q37 is given by a woman near Croco Fur from July 16; show her a Gentleman's Tux from the TV World. Q47 is the next quest; its page says Q37 completion plus leaving and re-entering Okina triggers Q47. | Adds a concrete formalwear chain and Q47 activation condition. |
| Q40 | Q34 prerequisite; Avid Reader outside Yomenaido; three Fashionable Dishes from Sky Balances; reward Picross Rules! plus ¥10,000. | Reinforces the existing Picross Rules route; Riddlemania/alternate-item outlier remains unresolved. |
| Q41 | September 2; Film Buff Girl near 30 frame in Okina; consult Ms. Sofue on Classroom Building 2F, then report back; reward Mystical Scarab. | Adds direct support for Mystical Scarab against source omissions/N/A. |
| Q51 | October 13; Loud Old Man in front of Tatsuhime Shrine; Q24 prerequisite; Power Castle drop; ¥40,000. | Adds giver-location and prerequisite detail. |
| Q54 | November 1; woman outside Okina police station; dog outside Souzai Daigaku; Rank 5 Understanding for the wait interaction; Steak Skewer from Souzai Daigaku; three feeding visits, then report to the woman; Haikara Shirt reward. | Adds the previously missing social-stat gate, exact item source and multi-day lifecycle. |

This second retrieval materially improves Q35, Q37/Q47, Q40, Q41, Q51 and Q54. It does not settle the Q35 deadline conflict or justify changing any canonical quest record. No UI, canonical data, tests or save structures were changed.


### Source-lineage caveat

The Megami Tensei Wiki's general [Quests in Persona 4 index](https://www.megatenwiki.com/wiki/Quests_in_Persona_4) cites the Japanese Dengeki Persona 4 Golden complete guidebook for quest walkthrough material. The individual English quest pages inspected here do not consistently identify their own exact source lineage. Treat those pages as one community-wiki source family with possible shared guidebook lineage, not as independent corroboration from multiple pages. Their English-language text is eligible under the revised policy, but the derivative status and lack of direct Switch capture remain visible. No raw Japanese-language guidebook text was used.


## Third targeted source pass — AstraVoy 69-quest reference — 2026-12-05

A new English-language structured reference, [AstraVoy's Persona 4 Golden Quests page](https://astravoy.net/persona-4-golden/quests), was inspected across all 69 entries. It distinguishes first availability from additional requirements and provides quest giver/location, prerequisite, item route, floor and reward fields. It does not identify a platform/build, author or primary-source bibliography, so it is secondary evidence only.

### Material new findings

- **Q21/Q22:** AstraVoy lists Antibiotic Gel and seven daily feeds for Q21; for Q22 it lists 20 different days, or four if using a Guardian each time. Together with the Megami Tensei Wiki's “one initial fish, then 19 more” wording, this gives a coherent 20-fish total interpretation. Antibiotic Gel now has additional support from AstraVoy, GameFAQs Vita, Neoseeker's indexed quest guide and Megami Tensei Wiki; Heal Jelly remains in RPG Site, GameRiv, Steam and Gameplay.tips. Keep the reward disputed pending direct Switch evidence.
- **Q35:** AstraVoy lists Value Medicine x3, supporting the same reward claim as Megami Tensei Wiki. It states only first availability (July 13), not the deadline; the separate November 23 end-date claim remains uncorroborated.
- **Q37:** adds exact Gentleman's Tux acquisition floors in Yukiko's Castle (3F–4F and 7F), improving the Q37-to-Q47 prerequisite route.
- **Q40:** supports three Fashionable Dishes from Sky Balance (Marukyu Striptease 9F–10F), Q34 prerequisite and Picross Rules! plus ¥10,000 reward.
- **Q41:** AstraVoy says August 9 and Q34 prerequisite; Megami Tensei Wiki says September 2 and other existing sources support September 2. Its Mystical Scarab reward agrees with Megami Tensei Wiki. The date/prerequisite conflict is unresolved and likely requires a claim-level source audit.
- **Q47:** AstraVoy says October 12, Disco Fan reward, and Power Castle B3–4/B6–7 for eight Power Rocks. Its details field also says “Juli Fan,” so it does not settle the reward-name dispute. Its floor bands agree with the broader B3–7 guides, while the Uruhara Vita guide specifies B6.
- **Q51:** AstraVoy says October 9 and “Complete #11,” unlike Golden-specific sources saying October 13 and Q24. Since #11 is the original Persona 4 numbering for Acquire Coal, this may be a cross-version ID mistake. Preserve it as a possible version/numbering error, not a Golden prerequisite.
- **Q52:** AstraVoy says October 9, Q36 prerequisite, Bead Chain and Elegant Mother on Secret Lab B7–8. It adds support for Q36 and Bead Chain, while the date remains October 9 versus October 13.
- **Q54:** AstraVoy independently describes three separate daily Steak Skewer feeds at the shop where the dog is found. The Rank 5 Understanding gate remains only on the Megami Tensei Wiki page.
- **Q55:** AstraVoy adds Q42 as a prerequisite claim, supporting the Q42 side alongside Megami Tensei Wiki; Q47 remains in other guides.
- **Q57:** AstraVoy supports Assault Signal x3, Q46 prerequisite and Angry Table on Heaven 5F–7F; Fire Signal remains in GameFAQs Zoel and GameRiv.
- **Q60:** AstraVoy confirms Daidara and the Samegawa Guardian but is silent on weather. Do not treat omission as proof that rain is unnecessary.
- **Q61–Q69:** AstraVoy supplies new date/prerequisite and acquisition claims for the January quest group, including Q61's five-day fish sequence; Q66's Vidar's Boots-to-Animal-Slippers exchange; Q67's eight Magatsu Xandrite plus Mondo Stone/Guardian/Shiroku Pub route; Q68 on January 18 after Q67; and Q69 on January 23. Record these as secondary claims for targeted reconciliation, not verified Switch data.

### Important source-quality warning

AstraVoy has no visible author, platform/build label or primary-source bibliography on this page. Its Q41 August 9/Q34 and Q51 October 9/Q11 claims conflict with better-labelled Golden guides and may reflect indexing or version-numbering errors. The site is useful for identifying missing fields and candidate routes, but its claims are not accepted automatically. No canonical data, UI, tests or save structures were changed.


## Fourth targeted reconciliation — Final Weapon guide (2026-12-05)

The English-language Final Weapon guide by Payne Grist (published 2023-01-18; platform/build unstated) was directly inspected. It provides a second publisher-page comparison against AstraVoy for Q41 and Q61–Q69, and new evidence for Q47/Q51/Q52/Q55/Q57/Q60. It does not provide a primary-source bibliography or platform/build label; treat it as secondary, platform-unspecified evidence. Do not assume independent primary capture or direct Switch verification.

### Disposition of the priority conflicts

- **Q41:** Final Weapon and AstraVoy say Aug 9 + Q34; GameRiv, RPG Site, GameFAQs Vita, SteamSolo and Megami Tensei Wiki say Sep 2. Sep 2 remains the stronger working earliest date across the larger Golden guide set. The Q34 prerequisite may be copied from Q40; it is not established by the Sep 2 guides. Preserve both date/prerequisite claims. Mystical Scarab is positively supported by Final Weapon, AstraVoy and Megami Tensei Wiki.
- **Q47/Q51:** Oct 12 is the stronger Q47 date; Oct 13 remains the Megami Tensei Wiki outlier. Q47 reward should distinguish the requested Invincible Mini from the quest reward Disco Fan; Juli Fan is a recipient/name appearing in some descriptions. The Power Castle floor bands differ. Q51's “Complete Quest 11” on Final Weapon and AstraVoy is likely a numbering error because Golden Q11 is not Acquire Coal; Golden Q24 is supported by the other Golden-specific sources. Q51 date and floor remain conflicted. Preserve the Q47-before-Q51 drop-lock warning.
- **Q52:** Q36 is the stronger prerequisite. Date remains Oct 9 vs Oct 13; Final Weapon's printed “0/9” is malformed and is not silently corrected. Preserve Q28 as an outlier and keep the before-Nov-17 planning cutoff distinct from first availability.
- **Q55:** Q42 is supported by Final Weapon, AstraVoy and Megami Tensei Wiki; Q47 remains in RPG Site, GameRiv, SteamSolo and Vita-labelled guides. Keep unresolved.
- **Q57:** Assault Signal x3 has support from Final Weapon, AstraVoy and Neoseeker; Fire Signal x3 remains in RPG Site, GameRiv and hXcHector. Keep unresolved.
- **Q60:** Rain is explicit in GameFAQs Vita, Neoseeker and Gameplay.tips; RPG Site lists broader seasonal/weather conditions. Final Weapon, AstraVoy and Megami Tensei Wiki do not specify weather. Their silence does not negate the explicit rain reports.

### January Q61–Q69 reconciliation

Final Weapon agrees with AstraVoy on Q61's five different fish over five days; Q62 after Q44 and Solemn Machine; Q63 after Q48 and three Golden Chains; Q64 after Q55 with Uruguay/Soul Food x3; Q65's Jan 16 quiz and Coronet Armor; Q66's Jan 17 Vidar's Boots → Animal Slippers exchange and Fighter Armor; Q67's Jan 18 Magatsu Xandrite + Guardian/Mondo Stone → Animal Paw route and Magical Armor reward; Q68's Jan 18/after Q67 quiz; and Q69's Jan 23 quiz and Victory Fan.

Do not flatten the Q62/Q63 floor discrepancies: Final Weapon specifies 6F while AstraVoy gives 5–6F and 3–6F respectively. Q68's Jan 18 listing conflicts with GameRiv's Jan 19. Q69's second answer appears as “Upper, Middle, and Lower” in Final Weapon/AstraVoy and is shortened to “Upper” in some guides.

### IGN limitation

The relevant IGN pages could not be retrieved in this pass because access was blocked. No claim has been attributed to IGN and no tie-breaker has been invented. If the page remains inaccessible, retain the conflict rather than using a remembered or inferred IGN answer.

### Research status

The 69-quest roster has been audited and the priority unresolved claims now have targeted comparison notes. The research can be considered **evidence-reconciled for this source pass**, but not fully verified: there is no direct North American Switch capture, and the named disagreements remain source conflicts. Do not change canonical quest records or mark disputed fields as verified. Any future closure should mean that all 69 entries have complete practical lifecycle documentation with uncertainty clearly represented, not that every source conflict has disappeared.


## Fifth targeted source reuse — 2026-12-05

This is a targeted reuse of the already-registered [Neoseeker Persona 4: Golden FAQ/Walkthrough v1.20](https://www.neoseeker.com/p4golden/faqs/271373-persona-4-golden-c.html), not a new source discovery or a restart of the 69-quest audit. Its December sections were recovered through indexed excerpts; direct page retrieval remains unavailable. Platform/build and December contributor attribution are not established. Treat the evidence as platform-unspecified, guide-reported claims, not direct Switch verification.

### December quest-date mentions

- **Q56:** the FAQ says Quest 56 is available on December 8. Existing source notes place Q56–59 in a November 22 availability cluster. The FAQ does not explicitly say December 8 is the first day the request can be accepted. Preserve the date mention as a source-specific route/availability claim, not a settled earliest-start date.
- **Q60–64:** the FAQ says these five quests are available on December 12. Final Weapon and AstraVoy report January 10 for the corresponding late quest group. The FAQ wording is a positive availability mention, not an explicit earliest-availability statement. Keep the December 12 and January 10 claims distinct; do not infer that one is a typo or silently change the current working dates.
- These claims reopen only the named date questions. The previously completed prerequisite, reward and item-route comparisons are not repeated here.

### December date-specific candidate lists

The same FAQ provides day and night Arcana candidate lists for December 8–22. Comparison with the existing December arrays in `data/late-calendar-research.js` covered 30 date/slot sets. Seven sets match exactly; 28 have at least one shared Arcana; December 17 night and December 21 night have no shared candidate. The exact matches are December 8 night, December 10 night, December 11 day/night, December 12 night, December 13 night and December 14 night.

The differences are material, but the FAQ's route-specific “People you can talk to” and “Night Encounters” lists do not establish an exhaustive roster. They cannot be used to turn omissions into verified no-entry or to replace the existing candidate lists wholesale. The excerpt provides no ordinary day/night roster for December 23–24. Keep seasonal events separate and preserve the metadata-only boundary.

**Disposition:** add the source-specific candidate and quest-date claims to the evidence record; retain all uncertainty. No canonical quest data, formal December classifications, central aggregates, UI, tests or save structures changed. The 69-quest audit remains evidence-reconciled with these newly surfaced Q56/Q60–64 date questions unresolved.


### December date-claim reconciliation — Neoseeker FAQ excerpts (2026-12-05)

A targeted follow-up compared the FAQ's indexed-only positive date mentions against the already-inspected quest guides:
- **Q56:** Neoseeker FAQ says “available today” on December 8. RPG Site and Final Weapon both date Q56 to November 22; the Vita-labelled GameFAQs walkthrough also places it on November 22. Treat the FAQ date as an outlier, not a first-availability correction.
- **Q60–64:** Neoseeker FAQ says all five are “available today” on December 12. RPG Site and Final Weapon both list all five as available January 10. Retain the FAQ wording as a conflicting source claim, but do not move the canonical start dates.

The Neoseeker FAQ itself remains inaccessible directly, and its excerpt does not establish platform/build or contributor attribution. RPG Site and Final Weapon are directly inspected secondary English guides with platform/build unstated; the additional GameFAQs corroboration for Q56 is explicitly Vita-labelled. None is direct North American Switch evidence.

**Disposition:** this resolves how to weight the date claims for practical research notes, not a formal Switch verification. Preserve the conflicting Neoseeker excerpt in provenance; do not modify canonical quest records, formal December classifications or closure status.


### December 17 / December 21 night-candidate cross-check — 2026-12-05

A targeted comparison against the already-registered `megaten-golden-calendar` availability matrix adds a second source for the two Neoseeker night lists that had no overlap with the existing candidate arrays:

- **December 17:** Neoseeker's indexed-only FAQ excerpt lists Tower and Fortune at night. The directly inspected calendar marks Tower, Fortune and Hanged Man at night. Both Neoseeker candidates are supported; the calendar includes one additional candidate.
- **December 21:** Neoseeker's indexed-only FAQ excerpt lists Devil, Fortune and Chariot at night. The calendar marks the same three at night, an exact match.

The calendar legend defines these as Social Link day/night availability entries. Its page warns that it is based on the Japanese P4G complete guidebook and that dates/availability can be inaccurate or conditional. Neoseeker remains inaccessible directly, and its December excerpt is indexed-only with platform/build and contributor attribution unestablished.

**Disposition:** the two no-overlap cases against the pre-existing arrays now have positive corroboration from another registered reference: partial for December 17 and exact for December 21. This does not prove either list exhaustive, resolve the existing arrays' differences, establish universal availability, or justify changing canonical candidates or formal classifications. Preserve source-specific lists and do not treat omitted candidates as verified no-entry. No canonical data, central aggregates, UI, tests or save structures changed.

## 6. Mandatory availability, prerequisite and deadline coverage audit — 2026-12-05

This section reuses the completed 69-quest source review and inspects the existing quest owner and player-facing rendering. It is a coverage assessment, not a restart of the quest comparison and not a second quest database.

### 6.1 Existing record coverage

The existing `data/daily-life.js` `quests` array contains 69 records. Each record currently has:
- a populated date slot (`q[2]`);
- a populated giver/location slot (`q[3]`);
- a prerequisite array (`q[6]), empty or populated);
- a legacy deadline slot (`q[8]), populated for six quests;
- a free-text note slot (`q[9]), populated for selected quests.

Current field inventory:
| Field | Existing coverage | What it establishes |
|---|---:|---|
| Dated entry | 69/69 | A working first-listed date exists; it is not automatically a verified earliest acceptance date |
| Giver/location | 69/69 | A location/giver label exists; some entries still need more exact person/location wording |
| Prerequisite array | 69/69 | A slot exists; 39 quests have at least one explicit quest-ID prerequisite |
| Structured deadline date | 6/69 (Q5, Q30, Q35, Q36, Q43, Q52) | These records have a date value; each must retain its hard/recommended/disputed meaning |
| Supplemental practical guidance | 43/69 | Step/caveat/source objects exist for these IDs; the other 26 still have core records and are not empty |

The six deadline dates are not six confirmed hard expiries. Existing deadline guidance distinguishes recommended targets and disputed acceptance/completion windows. The remaining 63 blank deadline slots must not be interpreted as proof that no deadline exists.

### 6.2 Existing site presentation

Inspection of `index.html` confirms that the Quest Journal already renders the date, giver/location, objective, reward, explicit quest-ID prerequisites, deadline label when available, and practical steps/caveat/source link when a supplemental guidance object exists. Future quest details remain hidden until their date, and character-specific details remain gated by the existing encounter-confirmation/spoiler rules.

The Daily Plan can show:
- potential request-board checks within the next seven days, labelled as earliest listed dates rather than guaranteed appearances;
- separate disputed acceptance-window checks when a structured `acceptanceDate` exists;
- active accepted/collected request steps, prerequisites, rewards and timing notes.

This is useful existing support, but it is not yet complete coverage of the new requirement. The site does not currently have a consistently populated, dedicated structured field for every quest's full availability conditions (story/dungeon/location access, time, weather, stat/job requirements), nor a complete explicit status for deadline unknown / no deadline found / disputed. Many such details remain in prose notes or are absent. A quest-ID prerequisite array does not represent every non-quest access gate. Supplemental step-by-step/source coverage is 43/69 rather than 69/69.

### 6.3 Date, prerequisite and deadline claims that must remain distinct

The current source audit already records material unresolved claims. Reuse these findings; do not repeat the full source comparison:
- Q25: June 5 is the stronger working date, while RPG Site gives June 7 and a Gardening-start condition.
- Q35: first availability is July 13; the stated availability-through-November-23 claim conflicts with the before-November-17 completion warning used for a conservative November 16 target.
- Q41: September 2 is the stronger working date; AstraVoy/Final Weapon claim August 9 with Q34, which may be a copied prerequisite.
- Q45: September 26 versus September 27.
- Q46: September 28 versus September 29.
- Q47: October 12 versus October 13; preserve its Power Castle drop lock with Q51.
- Q48–50: October 8 versus October 12 date claims.
- Q51: October 9 versus October 12/13; Q24 is the stronger Golden prerequisite, while “Quest 11” appears to be a numbering/version error in some sources.
- Q52: October 9/12/13 and Q36-versus-Q28 prerequisite conflict; November 16 is a conservative completion target, not a universal hard expiry.
- Q53: October 31 versus November 1; Q52 is supported as prerequisite, with Q43 added by one source family; do not inherit Q52's deadline.
- Q54: November 1 is the strongest earliest-date claim; November 3 and uncertain November 6 mentions remain. Okina access is a separate gate; Rank 5 Understanding is reported for the multi-day interaction, not as a proven acceptance gate.
- Q55: Q42 versus Q47 prerequisite conflict remains unresolved.
- Q56: November 22 is supported by RPG Site/Final Weapon and a Vita-labelled guide; Neoseeker's December 8 “available today” mention is not proof of first availability.
- Q57: preserve Assault Signal versus Fire Signal wording disagreement.
- Q58: Q33 is the stronger Golden prerequisite; Vita-labelled sources list Q19.
- Q60–64: January 10 is supported by RPG Site/Final Weapon; Neoseeker's December 12 “available today” claim remains an outlier. Q60 weather/time conditions remain disputed.
- Q68: January 18 versus January 19.
- Q5 and Q30/Q35/Q36/Q43/Q52: distinguish last date to accept from completion target and from an actual hard expiry. In particular, November 16 is a conservative target where the before-November-17 warning applies, not a Switch-confirmed universal expiry.

These are source-specific evidence states, not canonical corrections. Existing records should retain the current working value plus the conflict note until an admissible source directly settles the exact claim. No new source is introduced by this section.

### 6.4 Remaining research gaps

1. Confirm which of the 69 existing dates are explicitly supported as earliest acceptance dates, rather than merely first-listed dates or later route mentions. Focus on the named conflict/outlier claims above and any rows whose source wording does not establish “first available.”
2. Check all 69 giver/location labels for sufficient exactness. Expand only where the registered source identifies a specific NPC/place not captured by the existing label.
3. Reconcile all non-quest access gates separately from quest-ID prerequisites. Do not infer that an empty `q[6]` means unrestricted availability.
4. Classify each quest's deadline state explicitly: hard deadline, conservative target, disputed window, no deadline found in consulted sources, or not established. Do not turn blank `q[8]` into a no-deadline claim.
5. Ensure completion requirements and acquisition chains are available for every quest, including the 26 without supplemental practical guidance, reusing their core objectives and the item-acquisition crosswalk.
6. Record time-of-day, weather, calendar, location, stat/job and story/dungeon conditions where sources support them. Preserve unknowns and platform limitations.

### 6.5 Required site-facing relationships

The research should define, without implementing them in this phase, relationships between:
- quest ID and first-supported availability date / availability window;
- quest ID and giver plus exact acceptance location;
- quest ID and prerequisite quest IDs;
- quest ID and non-quest access conditions;
- quest ID and required item/quantity;
- required item and acquisition source, location/floor/enemy/shop/exchange;
- quest ID and hand-in/reward lifecycle;
- quest ID and deadline type/date, including acceptance cutoff versus completion target;
- every claim and its source/platform/confidence/disagreement.

The existing Quest Journal and Daily Plan should expose these facts in the existing product rather than creating a duplicate catalogue. Player-facing unknowns and disputes must be labelled, and future spoilers must continue to obey the existing reveal boundary.

**Disposition:** the data and UI already expose a meaningful subset, but the mandatory availability/prerequisite/deadline research and site-visibility requirements are **not yet complete**. Continue from these gaps only. No canonical quest data, application code, UI, tests or save structures were changed.


## Targeted early-quest availability follow-up — 2026-12-05

This is a claim-specific extension of the completed 69-quest review, using only the already-registered RPG Site and GameRiv guides. It does not restart the roster audit or establish direct North American Switch verification.

### Q1–6: first request-board group

| Quest | Earliest listed date | Giver / location | Item or access requirement | Evidence and caveat |
|---|---|---|---|---|
| Q1 | April 18 | Funky Student, Classroom Building 3F | Quiz answers; no acquisition item | RPG Site and GameRiv agree on date, giver and reward. |
| Q2 | April 25 | Male Student, Classroom 2-2 | Speak to the rooftop girl on three separate days; she is absent on rainy days | Both guides report the rain restriction. Treat each conversation day as a separate progression step. |
| Q3 | May 1 | Man, Samegawa Flood Plain | Retrieve Mori Ranmaru Shochu from the table in Twisted Shopping District inside the TV World | Both guides support the location and table interaction. This is a fixed world pickup, not a shop-stock date. |
| Q4 | May 2 | Timid Female Student, Classroom 2-2 | Angel Statue from Avenger Knight in Yukiko's Castle | GameRiv lists 6–7F; RPG Site says around 7F; the existing core note says 5–7F. Preserve the narrower guide claims and existing broader note as a floor disagreement. |
| Q5 | May 2 | Shady Student, Classroom Building 2F | Demon Statue from Magical Magus in Yukiko's Castle | GameRiv lists 6–7F; RPG Site says around 7F; the existing core note says 5–7F. Keep the separate Q5 acceptance/expiry dispute already recorded. |
| Q6 | May 2 | Male Student, Practice Building 1F | Ritz Wire from Heat Balance in Yukiko's Castle | GameRiv lists 6–7F; RPG Site says around 7F; the existing core note says 5–7F. Q6 is also a prerequisite for Q33. |

### Q7–15: availability is sequential, not a fixed daily date list

- Q7 begins May 6 at the Shrine with the Fox. Its lifecycle spans separate days and includes the student interaction and later report.
- Q8–15 become available in sequence after the preceding Fox request is completed. The May 6 date is the start of the chain, not a claim that every later request can be accepted on May 6.
- The current records already encode Q7–15 prerequisites as Q7 → Q8 → Q9 → Q10 → Q11 → Q12 → Q13 → Q14 → Q15. Reuse that structure; do not duplicate it as a second prerequisite catalogue.
- Q15 additionally requires scooter access to Shichiri Beach. The River Guardian route uses night-caught Inaba Jewel Beetle bait at Samegawa; showing the River Guardian to the old man yields the Sea Rod. The Sea Guardian is then caught at Shichiri Beach using a night-caught Genji Beetle. GameRiv says Guardians appear more often on rainy days; this is a frequency claim, not an exclusive weather gate.
- Q8, Q9 and Q13 include separate item-acquisition stages. Q10 needs two stickers from different sources. These are recorded in the item crosswalk section 13.

### Availability interpretation

The two full guides support the dates and locations above, but they are English-language secondary walkthroughs with no direct North American Switch capture. The fixed May 6 start of the Fox chain must not be copied as the individual earliest acceptance date for Q8–15. Preserve the sequential prerequisite state and any separate location/time/weather gate.

Sources rechecked: RPG Site, https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards (published 2020-06-17); GameRiv, https://gameriv.com/persona-4-golden-all-side-quests/ (published 2023-01-26, updated 2023-11-23). Both were already registered in SOURCES.md and directly accessible on 2026-12-05.


## Targeted availability follow-up — Q16–22 (2026-12-05)

Using only the already-registered RPG Site and GameRiv guides, the following dates and gates are supported as source-reported working values:

| Quest | Listed date | Giver / location | Prerequisite or access gate | Availability interpretation |
|---|---|---|---|---|
| Q16 | May 18 onward | Homely Student, Practice Building 2F | No quest-ID prerequisite stated in the two guides | “Onward” is retained from RPG Site; not a one-day-only claim. |
| Q17 | May 18 | Ms. Sofue, Classroom Building 2F | No quest-ID prerequisite stated | GameRiv describes the staircase location; RPG Site says Classroom Building 2F. |
| Q18 | May 23 onward | Avid Reader, South Shopping District | No quest-ID prerequisite stated | “Onward” is retained from RPG Site. |
| Q19 | June 11 | Man in front of the Theatre, Okina City | Scooter access to Okina | The access condition is explicit in RPG Site and GameRiv. |
| Q20 | June 3 | Avid Reader, South Shopping District | Complete Q18 | Date precedes Q19 despite its later quest number; do not sort availability by quest ID. |
| Q21 | June 3 | Cat, Samegawa Flood Plain | Complete Q20 | Unlocks after Q20; cat-feeding count and reward label remain disputed. |
| Q22 | June 3 | Cat, Samegawa Flood Plain | Complete Q21 | Unlocks after Q21; preserve the competing feeding-count claims. |

The Q20–22 chain is sequential even though all three guides place the requests on June 3. This is not evidence that all three can be accepted simultaneously or that the player can complete the chain in one visit. Q19's Okina access is a separate area gate, not a quest-ID prerequisite.

**Open claim issues:** Q21's reward remains Antibiotic Gel in the core record and some registered evidence versus Heal Jelly in RPG Site/GameRiv; Q22's fish/feeding count differs between the full guides. Keep these conflicts visible. The sources do not establish direct North American Switch behavior.

Sources rechecked: RPG Site (2020-06-17) and GameRiv (published 2023-01-26, updated 2023-11-23), both already registered in SOURCES.md and directly accessible 2026-12-05.


## 8. Full-list availability, access and deadline handoff — Q23–69 (2026-12-05)

This pass fills the remaining player-facing availability summary by reusing the two already-registered full-quest guides. It is a source-normalized handoff, not direct Switch verification and not a claim that every source establishes the first possible acceptance moment. “Listed date” below means the earliest date stated by the consulted full guides unless an existing conflict is called out. A guide's failure to list a cutoff is recorded as **no cutoff stated in these guides**, not proof that the game has no deadline.

| Quest | Listed date / working date | Giver and acceptance location | Prerequisite / separate access condition | Deadline state in consulted guides |
|---|---|---|---|---|
| Q23 | Jun 5 | Old Woman, Samegawa Flood Plain | None stated | No cutoff stated |
| Q24 | Jun 5 | Loud Old Man, North Shopping District | None stated | No cutoff stated |
| Q25 | Jun 5 (GameRiv) / Jun 7 (RPG Site) | Fussy Housewife, Junes | Gardening must have started; garden seedling and harvest cycle | Date conflict; no cutoff stated |
| Q26 | Jun 7 | Timid Female Student, Classroom 2-2 | Complete Q4 | No cutoff stated |
| Q27 | Jul 12 | Timid Female Student, Classroom 2-2 | Complete Q26 | No cutoff stated |
| Q28 | Jun 8 | Homely Student, Practice Building 2F | Complete Q16 | No cutoff stated |
| Q29 | Jun 9 onward | Housewife, South Shopping District | No quest prerequisite stated | No cutoff stated |
| Q30 | Jun 9 | Young Girl, South Shopping District | Find/visit the twin at Samegawa Riverbank | Complete before Nov 17; sources state a completion cutoff, not a separate last-acceptance date |
| Q31 | Jun 11 | Male Student, Classroom Building 3F | Hospital Janitor job; Okina scooter access and Cleaning Uniform purchase; Mop obtained through apprentice exchange | No cutoff stated |
| Q32 | Jun 14 | Daidara, weapon shop | Inaba Trout by fishing or the dated Tanaka offer | No cutoff stated |
| Q33 | Jun 30 | Male Student, Practice Building 1F | Complete Q6 | No cutoff stated |
| Q34 | Jul 3 | Avid Reader, South Shopping District | Complete Q20 | No cutoff stated |
| Q35 | Jul 13 | Young Girl, Samegawa Riverbank | Q30 prerequisite is supported by GameRiv; RPG Site does not list it in its short entry | Complete before Nov 17; acceptance cutoff not separately established |
| Q36 | Aug 22 | Same Young Girl, Samegawa Riverbank | Complete Q35 | Complete before Nov 17; acceptance cutoff not separately established |
| Q37 | Jul 16 | Woman, Okina City | Scooter access to Okina; Gentleman's Tux from a locked golden chest | No cutoff stated |
| Q38 | Jul 25 | Daidara, weapon shop | Gardening access; Barrier Corn seedling, planting and harvest | No cutoff stated |
| Q39 | Aug 22 | Old Man, Samegawa Flood Plain | Obtain Eternal Lamp from Void Quest | No cutoff stated |
| Q40 | Aug 9 | Avid Reader, South Shopping District | Complete Q34 | No cutoff stated |
| Q41 | Sep 2 (RPG Site/GameRiv) | Girl in front of Theatre, Okina City | Return to school and ask Ms. Sofue, Classroom Building 2F, then report back; AstraVoy/Final Weapon's Aug 9 + Q34 claim remains a conflicting outlier | No cutoff stated |
| Q42 | Sep 2 | Funky Student, Classroom Building 3F | Complete Q1 | No cutoff stated |
| Q43 | Sep 5 | Girl, South Shopping District | Complete Q30; follow-up interaction with twin at Samegawa Riverbank | Complete before Nov 17; acceptance cutoff not separately established |
| Q44 | Sep 20 | Ms. Sofue, Classroom Building 2F staircase | Complete Q17 | No cutoff stated |
| Q45 | Sep 26 | Avid Reader, South Shopping District | Complete Q40 | No cutoff stated |
| Q46 | Sep 28 | Homely Student, Practice Building 2F | Complete Q28 | No cutoff stated |
| Q47 | Oct 12 (RPG Site/GameRiv) / Oct 13 in other registered listings | Woman, Okina City | Okina access; finish the Power Castle / Daidara material-to-equipment chain before Q51 | No cutoff stated; Q51 acceptance can block the required Power Rock drops |
| Q48 | Oct 8 (RPG Site/GameRiv) / Oct 12 in other registered listings | Ms. Nakayama, Classroom Building 3F | No quest prerequisite stated | No cutoff stated |
| Q49 | Oct 8 / Oct 12 conflict | Principal, Classroom Building 3F | No quest prerequisite stated | No cutoff stated |
| Q50 | Oct 8 / Oct 12 conflict | Female Student, Classroom Building 1F | No quest prerequisite stated | No cutoff stated |
| Q51 | Oct 9 (RPG Site/GameRiv) / Oct 12–13 in other registered listings | Loud Old Man, North Shopping District | Complete Q24; accepting Q51 blocks Q47's Power Rock drops while active | No cutoff stated; Q47 must be completed first |
| Q52 | Oct 9 (RPG Site/GameRiv) / Oct 12–13 in other registered listings | Twins, Samegawa Riverbank | Q36 versus Q28 prerequisite conflict remains unresolved | Complete before Nov 17; acceptance cutoff not separately established |
| Q53 | Oct 31 (RPG Site/GameRiv) / Nov 1 in other registered listings | Twin at Samegawa Riverbank | Complete Q52; multi-location conversation sequence | No cutoff stated; do not inherit Q52's cutoff |
| Q54 | Nov 1 strongest working date | Woman near Police Station, Okina City | Scooter access; dog interaction/feeding sequence at Souzai Daigaku and North Shopping District; Rank 5 Understanding is reported for the multi-day interaction, not established as acceptance gate | No cutoff stated |
| Q55 | Nov 12 | Funky Student, Classroom Building 3F | Q42 versus Q47 prerequisite conflict; retain both claims | No cutoff stated |
| Q56 | Nov 22 (RPG Site/Final Weapon and Vita-labelled guide); Neoseeker Dec 8 mention is later, not first-date proof | Male Student, Classroom 2-2 | Q2 supported by RPG Site/GameRiv; Q1 appears in another registered source | No cutoff stated |
| Q57 | Nov 22 | Homely Student, Practice Building 2F | Complete Q46 | No cutoff stated; reward/item wording conflict remains |
| Q58 | Nov 22 | Male Student, Practice Building 1F | Q33 is the stronger Golden prerequisite; Q19 appears in Vita-labelled references | No cutoff stated |
| Q59 | Nov 22 | Old Man, Samegawa Flood Plain | Complete Q39 | No cutoff stated |
| Q60 | Jan 10 (RPG Site/GameRiv); Neoseeker Dec 12 mention is not first-date proof | Daidara, weapon shop | Guardian fish; weather/time/date conditions conflict across registered sources | No cutoff stated |
| Q61 | Jan 10 (RPG Site/GameRiv); Neoseeker Dec 12 mention is not first-date proof | Woman from Q54, Okina City | Complete Q54; feed five different fish on five separate days | No cutoff stated |
| Q62 | Jan 10 (RPG Site/GameRiv); Neoseeker Dec 12 mention is not first-date proof | Ms. Sofue, Classroom Building 2F staircase | Complete Q44 | No cutoff stated |
| Q63 | Jan 10 (RPG Site/GameRiv); Neoseeker Dec 12 mention is not first-date proof | Ms. Nakayama, Classroom Building 3F | Complete Q48 | No cutoff stated |
| Q64 | Jan 10 (RPG Site/GameRiv); Neoseeker Dec 12 mention is not first-date proof | Funky Student, Classroom Building 3F | Complete Q55 | No cutoff stated |
| Q65 | Jan 16 | Ms. Kashiwagi, Classroom Building 1F | Quiz task; no item acquisition prerequisite stated | No cutoff stated |
| Q66 | Jan 17 | Ms. Kashiwagi, Classroom Building 1F | Complete Q65; Daidara / apprentice exchange chain | No cutoff stated |
| Q67 | Jan 18 | Ms. Kashiwagi, Classroom Building 1F | Complete Q66; Guardian → Mondo Stone → Animal Paw exchange chain | No cutoff stated |
| Q68 | Jan 18 (RPG Site) / Jan 19 (GameRiv) | Ms. Kashiwagi, Classroom Building 1F | Complete Q67 | No cutoff stated |
| Q69 | Jan 23 | Principal, Classroom Building 3F | Quiz task; no item acquisition prerequisite stated | No cutoff stated |

### Interpretation and closure rules

- Q23–69 now have a source-backed date/giver/location/prerequisite/deadline summary. This is sufficient to begin designing the site presentation and data relationships, but disputed values must remain visible and must not be promoted to Switch-confirmed facts.
- The full guides explicitly state a before-November-17 **completion** cutoff for Q30, Q35, Q36 and Q43, and Q52 has a matching cutoff in the guides. The existing conservative November 16 target remains a planning recommendation. Do not invent a last acceptance date or claim that every quest in the chain expires at the same stage.
- Q5's previously recorded acceptance/expiry ambiguity remains separate. The guide sources do not establish a general deadline for the other quests. Use a structured state such as “no cutoff stated in consulted guides” rather than a blank field or “no deadline.”
- Q25's June 5/June 7 discrepancy, Q41's August/September claim, Q47–52 date/prerequisite conflicts, Q54's access and Understanding conditions, Q55/Q56/Q58 prerequisites, Q57 wording, Q60–64 later-date outliers and Q68's one-day difference remain open as source limitations. The existing conflict register above remains authoritative.
- The two full guides are Golden-specific written references with platform/build unstated. Their agreement is secondary-source corroboration, not direct North American Switch evidence. Neoseeker's December date mentions remain indexed/later mentions and do not replace the stronger January working dates.
- No new source was discovered or added. No canonical quest field, app, UI, test or save structure was changed.

Sources reused: [RPG Site's full 69-quest guide](https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards) and [GameRiv's full 69-quest guide](https://gameriv.com/persona-4-golden-all-side-quests/), both already listed in SOURCES.md. Rechecked 2026-12-05.
