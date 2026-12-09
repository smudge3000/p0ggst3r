# Inaba Log — Persona Research Specification

## Full Persona Database scope and current research handoff override — 2026-12-05

The Persona research scope covers every applicable individual form through base level 100, including normal fusion, fixed special fusion, Social Link reward unlocks and party-member alternate/evolution forms. The pinned Golden standalone dataset contains 205 records; seven party-data records represent 21 additional individual forms. The full target is therefore 226 individual forms. The highest standalone base level is 93 and all party forms are below level 100; do not invent records for levels 94–100 or expand beyond level 100 without explicit approval.

The profile-level structured reconciliation covers all 205 standalone records (sections 57–76) and all 21 party forms across seven evolution chains (sections 69 and 78). Section 79 records the final shared-gap audit. This is not final full-profile acceptance: statsm, Kamui Ice, individual-skill inheritance, higher-level encounter/floor evidence, fusion/skill conflicts and direct Switch verification remain unresolved where the approved sources cannot establish them. No canonical data, application/UI, tests, save structures, PRs or deployments are authorized by this research-only scope.



**Status:** Approved research and implementation brief  
**Game scope:** Persona 4 Golden only  
**Existing detailed datebook coverage starts:** May 23, 2011 (historical partial slice; full-game retrospective research is now in scope)  
**First complete Persona indexing milestone:** Base levels 1–40 inclusive  
**Database ambition:** All 226 individual Persona 4 Golden forms (205 standalone +21 party forms)  
**Fusion scope:** Normal two-Persona fusion and fixed special fusion  
**Spoiler policy:** Generic Persona combat/fusion reference fields visible; acquisition, route, provenance and major story details remain encounter-gated

This document defines the agreed scope and data requirements. Section 11 records the current implementation and verification status; the full 226-form Persona compendium remains the longer-term target.

**Current display-policy override (2026-11-30):** This supersedes older broad instructions below that required all Persona details to remain hidden until encounter confirmation. Generic Persona combat and fusion data is reference information and should be visible for every full profile. Keep acquisition, story/route prerequisites, Shuffle Time locations and provenance protected. Do not change the 90 full-profile / 115 summary-only data boundary, save schema or personal-progress safeguards.


**Full-game research scope override (2026-12-02):** This newer user-approved scope supersedes the May 23 progression-guide starting restriction and all statements below that prohibit retrospective May 1–22 calendar research or require separate authorization for December–January. Research the entire playable Persona 4 Golden calendar, including early dates, later dates and relevant epilogue/postgame dates, plus the full reusable game reference systems. The May 23–November 30 daybook remains an existing partial dataset and must be preserved. Research future content internally without revealing it in chat or bypassing encounter confirmation and the seven-day Daily Plan boundary. Keep player save information separate. The canonical research plan and repository inventory are in [FULL_GAME_RESEARCH_DATABASE.md](FULL_GAME_RESEARCH_DATABASE.md).

## 1. Product goals

Inaba Log's Persona area has two connected purposes:

1. **Reference database:** searchable catalogue of every Persona in Persona 4 Golden, with detailed profiles.
2. **Progression companion:** practical, balanced recommendations that connect Persona profiles, skills, affinities, fusion recipes and the player's current story progress.

The full catalogue ambition is all 226 individual Golden forms: 205 standalone records plus 21 party-member evolution forms. The existing 90 full-profile records and 115 summary-only ingredient records are a measured starting state, not the final coverage denominator for every other Persona-related domain. See [REPOSITORY_COVERAGE_AUDIT.md](REPOSITORY_COVERAGE_AUDIT.md) for the current repository inventory. The first complete Persona indexing milestone is every Persona with a compendium/fusion **base level from 1 through 40 inclusive**. This supersedes the earlier 22–30 starter slice. The full-game calendar now includes retrospective dates before May 23; the former May 23 starting boundary is superseded by the 2026-12-02 full-game research scope override.

### Persona Index search behavior

The published v0.8.9 Persona Index supports responsive lookup across all 205 standalone Persona names (the 21 party forms are separately tracked) with browser-native suggestions, relevance-ranked partial/prefix matching and conservative tolerance for small spelling errors. The v0.8.10 candidate retains this search behavior and exposes generic reference fields for the 90 full profiles without encounter confirmation: base stats, affinities, natural skills, inheritance rules and fusion ingredients. Acquisition methods, story/route prerequisites, Shuffle Time locations, source disagreements and provenance remain encounter-gated. The other 115 ingredient records remain summary-only. Suggestions do not count as encounter confirmation. Keep story-specific and future narrative content protected.

## 2. Player-specific progress and privacy

Do not store the user's current date, player level, difficulty, party composition, rescue status, inventory, roster, or encountered identities in this committed research specification. Personal progress belongs in the user's local save and should be consulted only when the user explicitly provides or tracks it. Do not infer a player's current state from the default reference date, expected route, level recommendations, or public walkthroughs.

Owned-only fusion and availability recommendations require the actual local roster/compendium and explicitly tracked progress. Until that information is available, present general research separately from personal eligibility and do not invent owned entries.

## 3. Scope boundaries

### Included
- Persona 4 Golden data only; do not mix in original Persona 4, Persona 4 Revival, Persona 5 or other games.
- All 226 individual forms in the Golden compendium, including the 21 party-member evolution forms.
- Complete profile coverage for every Persona whose base level is 1–40 inclusive as the first Persona indexing milestone.
- Base level, Arcana, five base stats and seven affinity categories (Physical, Fire, Ice, Electric, Wind, Light, Dark).
- Initial skills and natural level-up skills.
- Skill descriptions, elements/categories, costs and inheritance eligibility where verifiable.
- Normal two-Persona fusion, including same-Arcana behavior and invalid pairings.
- Fixed special fusion recipes and their ingredient/unlock requirements.
- Availability, level gates, Social Link gates and spoiler classification.
- Balanced, contextual progression recommendations.
- Searchable catalogue plus individual detailed profiles.

### Deferred
- Triangle Spread / three-Persona fusion.
- Other advanced or New Game+ fusion systems.
- Full skill-card acquisition catalogue and per-card Shuffle Time/Chagall/Tanaka locations (now the next research priority; not yet indexed).
- Curated recipe-specific inherited-skill chains and, later, a generic chain planner (worked-route research has begun; no chain data is yet indexed).
- Complete eight-slot optimization.
- Personal owned-only fusion routing until a current roster/compendium is supplied.

Do not describe the first release as covering all fusion mechanics. It covers normal and fixed special fusion; Triangle Spread is explicitly deferred.

## 4. Persona profile schema

Each Persona record should support:

### Identity
- Stable internal ID
- Canonical English name
- Arcana
- Base level
- Normal-fusion eligibility / special-fusion-only status
- Spoiler tier

### Stats and affinities
- Strength, Magic, Endurance, Agility, Luck
- Physical, Fire, Ice, Electric, Wind, Light and Dark affinity
- Use explicit values such as weak, normal, resist, null, repel and drain, according to the source's terminology.
- Unknown or unverified values must remain unknown; never silently treat missing values as normal.

### Skills
- Initial skills
- Natural level-up skills and exact learn levels
- Skill category and element
- Effect, target, cost and other mechanical fields where sourced
- Unique-skill status, if applicable
- Skill-card availability/source, only when verified

### Skill-card acquisition records
A card record must be separate from natural Persona skill progression and should include:
- Stable card ID and canonical P4G skill ID/name/category.
- Shuffle Time rank and source-specific dungeon availability claims, preserving non-exclusive/low-probability notes.
- First-acquisition method flags: Shuffle Time, Chagall Cafe, Tanaka's Amazing Commodities TV shopping, or source-specific alternatives.
- Chagall donor Persona ID and exact learn level, where applicable.
- Marie registration/re-purchase price, kept distinct from first-acquisition location.
- Source IDs, access date, confidence, alternate claims, unresolved rank/price/location disagreements and spoiler tier.
- Exact dungeon/location names in card acquisition records must use the existing spoiler identity confirmation safeguards. Hide unconfirmed locations from visible labels, filters, accessible names, search results and source-link text. Public documentation must use neutral D01–D10 references; do not weaken the public-documentation leak test.
- A missing card record must not be inferred from the natural-skill catalogue; not every game skill has a card, and not every card skill appears in the current 183 natural-skill definitions.

### Recipe-specific inherited-skill chain records
A worked chain must be stored as a source-specific route, not as a universal recipe guarantee. Each route should include:
- Requested result Persona and target skill.
- Ordered intermediate steps, each with fusion type, ingredient IDs, result ID and any special-spread requirement.
- The exact ingredient carrying the target skill, whether it is innate, naturally learned at a stated level or obtained from a skill card.
- A per-step check that the receiving Persona's inheritance type permits the skill category; ingredient possession alone is insufficient.
- Player-level/result-level requirements, special-spread unlock timing and any known route prerequisites.
- Alternate valid routes, source-specific disagreements, confidence and verification status.
- A clear distinction between a worked guide route, a possible inherited skill, a manually selectable skill and a guaranteed outcome. Do not claim guaranteed inheritance unless the game's transfer rules and every step are verified.

### Current source-research checkpoint — 2026-11-29

Skill-card source comparisons include the Megami Tensei Wiki catalogue, GameFAQs TenSquare3 and Raidramon0, the archived HayateButler Steam guide, Bright Rock Media, Kamigame's Japanese P4G catalogue, individual MTWildwood item pages, AppMedia's Japanese per-floor dungeon tables, and Koro The Silver Wolf's compiled 100% checklist/Google Sheet. AppMedia's per-floor evidence distinguishes D07 and D08 and identifies lower-rank pools not shown in the broad English ranges. The Koro checklist adds a third Trafuri rank claim (rank 2), alongside rank 3 in the Steam guide and rank 4 in Megatenwiki/AppMedia/TenSquare3/Kamigame. Assault Dive remains rank 3 in most sources, with TenSquare3 also listing rank 2. Other dungeon disagreements include Marukyu and D04 lower-rank pools, D06 rank 10 on later floors, and D09 availability. Japanese シシリディ maps to English Nervundi and is an alias, not a separate card. The English Megami Tensei Wiki table has 220 rows by category count, but unique catalogue count, row-by-row donor levels and in-game verification remain outstanding. First-acquisition exceptions and Tanaka alternatives are recorded in SOURCES.md. No skill-card data/UI is indexed.

The RPG Site Empress worked routes for ranks 2–7 have been checked against the current normal fusion matrix and target inheritance categories. Confirmed route pairs include Archangel + Sylph and Ghoul + Obariyon -> Ippon-Datara; Anzu + Berith -> Matador; Matador + Ippon-Datara, Ares + Shiisaa and Ares + Legion -> Gdon; King Frost + Hua Po -> Kusi Mitama followed by the fixed Neko Shogun Cross Spread; Anzu + Sylph/Apsaras -> Jack Frost followed by the fixed Black Frost Star Spread; and Cu Sith + Taotie -> Ares followed by Ares + Black Frost -> Yatagarasu. These are source-backed worked examples, not guaranteed transfers or the only possible routes. Ranks 8–10 are out-of-range and remain provisional; Triangle Spread alternatives are excluded. No chain data/UI is indexed.


### Inheritance
- Persona inheritance type
- Eligible skill categories
- Explicit exclusions and unique-skill restrictions
- Source and verification notes

Do not infer inheritance eligibility from an ingredient merely possessing a skill. A fusion recommendation must validate the receiving Persona's inheritance rules.

## 5. Fusion recipe schema

Each recipe should include:
- Result Persona ID
- Fusion type (normal or special)
- Ingredient Persona IDs
- Ingredient base levels
- Result base level and Arcana
- Level calculation / player-level restriction
- Social Link or other unlock requirements
- Whether the recipe is valid in Persona 4 Golden
- Whether ingredients are obtainable at the current story stage
- Candidate inherited skills, clearly distinguished from guaranteed inheritance (future chain-planner enhancement; not populated in the current pair matrix)
- Source IDs, verification status and discrepancy notes

For normal fusion, retain the Arcana chart and level-selection rule as separate mechanics. Same-Arcana fusion uses its own level-selection behavior. Fixed special fusions bypass the normal Arcana chart and require their named ingredient set. Validate all recipe results against a P4G-specific calculator and an independent source where possible.

The Fusion Lab should show every valid recipe in the full reference view. It may highlight currently accessible/practical options, but must not silently omit other valid recipes.

## 6. Availability and spoiler metadata

Story availability and fusion eligibility are separate concepts. Each Persona/recipe should be able to record:
- Earliest known in-game date or story phase
- Dungeon / rescue / story prerequisite
- Protagonist level requirement
- Social Link Arcana and rank requirement
- Special unlock condition
- Spoiler tier
- Confidence / verification status

Suggested spoiler tiers:
- current: safe for the current progression window
- future: later-game acquisition or mechanics; hidden by default
- major: reveals a major story-related Persona, unlock or plot association; strongly gated

Do not use base level as a proxy for spoiler severity. A low-level Persona can still have a story-specific unlock. Future acquisition and story details must not leak into default search results, progression recommendations or previews. Persona names themselves may be searchable across the 205-entry ingredient index; this is identity lookup only, not encounter confirmation. The 90 full profiles in the current 1–40 scope require encounter confirmation or roster presence before detailed fields are shown. The remaining 115 ingredient records stay summary-only.

The existing app uses a seven-in-game-day spoiler boundary for calendar details. Preserve existing behavior and treat Persona spoiler controls as an additional data-level gate, not a replacement.

## 7. Recommendation methodology

Recommendations are editorial assessments, not official game rankings. Use five dimensions:
1. Offense: useful physical and elemental damage.
2. Defense: weaknesses, resistances and survivability.
3. Utility: healing, buffs, debuffs and status support.
4. Flexibility: usefulness across varied encounters.
5. Investment: player level, fusion availability, ingredient effort and cost.

Possible editorial roles: generalist, specialist, defensive, support, fusion material and situational.

Optimize for a balanced, practical roster and explain complementary roles without assuming a particular party composition, skill build, inventory, or player progress. Explain why a Persona is worth keeping, upgrading, fusing or using situationally. Never recommend a replacement based on level alone.

## 8. First complete indexing milestone: base levels 1–40

The first complete Persona indexing milestone covers **every Persona whose canonical Persona 4 Golden base level is 1–40 inclusive**. Base level means the compendium/fusion base level, not the trained level of a Persona in the player's roster. Fusion calculations use base levels. Keep this distinction visible in the UI and documentation.

Every in-range Persona must have a complete, source-traceable profile:
- Canonical English name, stable ID, Arcana, base level and normal/special fusion status.
- All five base stats and all seven affinities.
- Initial skills and the complete natural level-up skill progression, with exact learn levels.
- Skill definitions and mechanics (category/element, effect, target, cost and relevant restrictions) wherever verifiable.
- Inheritance type, eligible categories and explicit restrictions.
- Acquisition and availability details: fusion/access method, location or source where applicable, protagonist-level gates, Social Link/unlock requirements, story prerequisites and spoiler tier.
- Practical editorial role/recommendation, clearly separated from hard game facts and without assuming the user's current save.
- Field-level source provenance, verification status, last-checked information and explicit notes for unknowns or conflicts.

### Acquisition status interpretation for the 1–40 slice

- All 90 profiles use the scoped Social Link status `no_persona_specific_social_link_gate_found_in_consulted_sources`. This means no Persona-specific Social Link gate was identified in the consulted sources for this base-level band; it is not a universal claim that Social Links never affect availability.
- Story/route status is intentionally more granular: 75 profiles have story-dependent dungeon access, 12 have route-dependent ingredient access without an identified Persona-specific story gate, two record a special-spread unlock separately, and one is the starting Persona. Dungeon access is not itself a Persona-specific story prerequisite, and none of these statuses confirms that the player has encountered a character.
- Each of the 90 profiles records `acquisition.fusionMinimumProtagonistLevel`, which currently equals that Persona's compendium base level. Keep this distinct from the player's current level and from encounter confirmation.
- Eighty-eight profiles have no additional Persona-specific unlock identified in consulted sources. The two fixed special-fusion results record the spread-menu opening and specific recipe-availability dates as separate milestones; do not collapse them into one disputed date.

Fusion coverage is part of this milestone, not an optional claim: record normal-fusion eligibility and fixed special-fusion status for every in-range Persona, and build the complete valid normal/special recipe matrix for in-range results. Include any out-of-range ingredient records needed to explain those recipes, but do not imply those ingredient Personas have full profiles unless they independently meet the 1–40 range. Clearly distinguish all valid recipes from currently practical recipes. Triangle Spread remains deferred.

Work in auditable subphases: (A) establish the canonical in-range roster and expected count from independent P4G sources; (B) complete and verify Persona profiles, skills, affinities and inheritance; (C) complete acquisition/availability and spoiler metadata; (D) complete and validate the normal/special fusion recipe matrix; (E) integrate searchable profiles and recipe links into the app and add regression tests. Do not call the milestone complete until all subphases and acceptance criteria are met.

Recommendations must distinguish generally obtainable options from player-specific eligibility. Never infer current availability from a date, level, or expected story route; use only explicitly tracked progress.

## 9. Data architecture proposal

Keep data normalized and split by subject:
- personas: identity, Arcana, base level, stats and affinities
- skills: canonical skill definitions
- persona-skills: initial skills and natural level-up progression
- inheritance: inheritance categories and eligibility rules
- fusion-recipes: normal and fixed special recipes
- availability: story, level, Social Link and spoiler metadata
- recommendations: editorial roles, reasoning and progression windows
- sources: references and field-level provenance

Use stable IDs and references rather than duplicating skill or Persona names across datasets. Preserve the existing browser save key and roster schema. Do not migrate or overwrite visitor saves as part of adding reference data.

Every factual record should support:
- source_ids
- verification_status (unverified, single_source, cross_checked, in_game_checked, or equivalent)
- last_checked
- notes for conflicts, missing values and caveats

## 10. Source and verification standards

Prioritize P4G-specific sources:
- VelvetCalc P4G compendium and fusion calculator for broad catalogue/recipe coverage and documented mechanics.
- ArcanaFuse P4G Persona list, fusion chart and calculator for independent cross-checking of stats, affinities and normal fusion.
- Persona 4 Golden Wiki (mtwildwood) P4G Persona index and individual profiles for roster, profile, acquisition-method and fixed-special-fusion ingredient cross-checks; do not use its unrelated Persona 3 material as P4G evidence.
- hXcHector's P4G Persona guide for aggregate acquisition methods and the general advanced-fusion menu timing.
- GameFAQs P4G dungeon tables and GameRiv's aggregate Persona acquisition guide for independent dungeon-pool cross-checks; a missing entry in one guide is not proof of ineligibility.
- GameFAQs and RPG Site P4G guides for specific special-fusion recipe availability and worked Empress Social Link chains.
- The Megami Tensei Wiki Skill Inheritance page, dedicated ibunroku P4G database and P4G Fusion Simulator as inheritance-type/category cross-checks; the simulator does not resolve eligible-category matrices.
- Megami Tensei Wiki's P4G Skill Cards list for future card names, Shuffle Time ranks, Chagall sources/levels and prices; this is not yet integrated.

Use at least two independent sources for high-impact mechanics or disputed data where feasible. Preserve disagreements instead of averaging or guessing. Record which fields each source supports. Check reuse/licensing terms before importing or adapting third-party datasets; prefer independently transcribed factual records and original descriptions. Do not copy guide prose or artwork.

## 11. Current repository baseline

Historical pre-merge snapshot: at the time this note was written, main was v0.7.9 and the v0.8.4 feature branch had not yet been merged. Superseded by the current v0.8.4 publication status at the end of this specification.

- personaData still contains 9 curated Persona recommendations used by existing build guidance; do not overwrite the user's roster or these editorial picks.
- data/persona-index.js contains all 90 Golden Personas with base levels 1–40 inclusive. Each profile includes five stats, seven affinities, starting/natural skills and learn levels, inheritance type/categories, acquisition methods, protagonist fusion-level gate, explicit Shuffle Time status, Social Link requirement status, story-prerequisite status, unlock-condition status, spoiler metadata, editorial guidance and field-level provenance.
- data/persona-skills.js contains 183 distinct natural skill definitions and 598 natural progression entries across the profiles. It does not contain a skill-card catalogue or per-card acquisition locations.
- data/persona-fusion.js contains 6,160 normal two-Persona recipes across 88 normal-fusion-eligible results, two fixed special recipes, and a 205-entry ingredient catalog. Out-of-range ingredient records are summary-only. Triangle Spread remains deferred.
### Reconciliation notes for PR #31 and PR #32

PR #31 and PR #32 are both open research branches, not accepted data. The v0.8.1 candidate is the conservative reconciliation:

- The 90-profile normal-fusion mode and acquisition-method fields are consistent across all three branches. Do not conflate normal-fusion eligibility with Shuffle Time availability.
- PR #31 classified all 14 no-pool profiles as fusion-only; PR #32 refined that to 12 normal-fusion-only and two fixed-special-only. The candidate leaves 13 no-pool profiles unresolved because the P4G wiki/profile references and hXcHector aggregate route labels conflict, while GameFAQs supplies no exact dungeon pool. The affected profiles are Black Frost, Queen Mab, Undine, Fortuna, Taotie, Ame-no-Uzume, Narcissus, Sati, Raja Naga, Gurr, Take-Minakata, Pale Rider and Loa.
- Phoenix is a separate route-existence disagreement: GameFAQs lists two candidate dungeon pools, while the Megami Tensei Wiki aggregate lists Fusion-only. Keep the location names in field-level provenance, not spoiler-sensitive public summaries. Two additional location-only disagreements affect Legion and Shiisaa: the Wiki adds an earlier-dungeon candidate, while GameFAQs and GameRiv list only the later-dungeon location. Exact dungeon names remain in field-level provenance, not this spoiler-sensitive summary.
- Izanagi is the starting-Persona exception; Neko Shogun is fixed-special-fusion-only. The remaining candidate pool classifications must not be presented as confirmed in-game availability.
- Keep nine Ailment inheritance profiles provisional from the dedicated ibunroku chart and four Support profiles disputed. The P4G Fusion Simulator supports inheritance-type labels but does not supply the category matrix. Do not use it to claim matrix consensus.

- Acquisition audit: 75 profiles have at least one source-listed Shuffle Time candidate pool; 14 have unresolved route-existence disagreements (13 with no candidate pool assigned and one with candidate locations opposed by a Fusion-only aggregate); two profiles are not applicable. Two additional source-listed profiles have location-only disagreements. Preserve each source claim and do not invent missing dungeon locations.
- No max-Social-Link-only result was identified in the consulted sources for the base-level 1–40 set: socialLinkRequirementStatus is no_persona_specific_social_link_gate_found_in_consulted_sources for all 90. This is scoped to the consulted sources and level band, not a universal claim. No individual Persona-specific story prerequisite was identified for normal-fusion results; dungeon/ingredient access and special-spread unlocks remain separate route conditions. The two fixed special recipes require their respective Cross/Star Spread options. The general advanced-fusion menu is listed as opening July 10; the specific Cross/Star recipes are listed as available July 20. These are separate milestones, not a date disagreement.
- Inheritance status: 77 profiles cross-checked, nine Ailment eligible-category sets provisional, four Support eligible-category sets disputed. A secondary P4G fusion dataset corroborates inheritance-type labels only; it does not resolve category eligibility.
- One skill-name terminology disagreement and one normal-fusion recipe-count disagreement (241 versus 240) remain explicit. The selected matrix follows the documented formula-derived count and does not hide the source discrepancy.
- Skill-card locations and recipe-specific inherited-skill chains remain unindexed. The skill definitions are natural-skill data only; the pair matrix does not promise a specific inherited-skill chain. These are deferred enhancements, not silently marked complete.
- All 205 Persona names are searchable in the Persona Index. Detailed fields for the 90 full profiles remain behind explicit encounter/roster confirmation; the other 115 ingredient records are summary-only. Ten user-known Social Link names may appear as name-only directory rows, but their schedules and associated details remain encounter-gated. Character-specific descriptions, schedules, candidate rows, quest details, search results, combat stats and recommendations are filtered at the screen/data level as well as through the global name guard. Dates, levels, routes and walkthroughs never establish that a character has been met. The seven-day future-detail boundary remains separate.
- Published main: v0.7.9 at 3739880e9645c2cbcaec81e757d013f4bbcf3143. PR #28 merged as c7ecb57c6ae07b2bb795a66068d30d25c6ada0ad. Main smoke run 46297433734 passed 386/386; GitHub Pages deployment run 46297433487 succeeded.
- Historical pre-merge checkpoint: PR #33 was open and the v0.8.1 candidate was not live. Earlier run 46324443661 passed 476/476 on its exact tested commit; this is a mocked-DOM suite, not real-browser visual QA.
- The user's save key, roster, inventory, calendar progress and saved plans are not migrated or overwritten. Optional generic encounter-confirmation booleans are written only inside the existing state.done object after explicit user action; no top-level save schema or migration is added. Public repository files are not encrypted.

Do not overwrite the working curated recommendations or personal roster. Keep reference profiles, fusion ingredients and personal progress separate. Do not claim the all-205 compendium is complete.

## 12. Phased work plan

1. **Audit and schema:** reconcile current arrays, stable IDs, save fields and existing recipes; finalize a normalized, provenance-aware format without changing the local save schema.
2. **Canonical 205-standalone roster plus 21 party forms:** identify all 205 standalone P4G Personas plus all 21 individual party forms at every applicable base level, cross-check the expected roster/count and record omissions or source conflicts.
3. **Complete profiles:** verify all five stats, seven affinities, starting skills, every natural level-up skill and learn level, skill mechanics, inheritance categories/restrictions and source confidence for every one of the 226 individual forms.
4. **Acquisition and spoiler metadata:** record fusion/access method, locations where relevant, level/Social Link/story gates, availability confidence and conservative spoiler tiers.
5. **Normal/special fusion matrix:** calculate and cross-check every valid normal recipe and fixed special recipe producing an in-range result; validate ingredients, restrictions, unlocks and inheritance. Triangle Spread remains deferred.
6. **Editorial recommendations:** explain practical roles and trade-offs without assuming the user's roster, inventory, route or progress.
7. **UI integration:** searchable index, full profiles, recipe links and practical/accessibility filters, preserving identity masking and all existing save behavior.
8. **Validation:** dataset integrity, exact skill-level checks, affinity/stat schema checks, fusion-rule tests, source/provenance completeness, spoiler-gating across every surface, existing smoke suite and offline asset/cache checks.
9. **Post-index research sequence:** the earlier Persona-only sequence (next-rank answers, skill-card acquisition, inherited-skill chains, provisional/disputed inheritance profiles, terminology/count disagreements and Triangle Spread) remains a backlog, but it is not the current priority. The 2026-12-02 full-game scope supersedes that sequencing gate. The remaining 66 study-activity cells have now been classified; continue walkthrough candidate reconciliation, hangout/outing evidence and category-status reconciliation before broad integration. The previously reported 1,786 not-researched total is provisional because the current runtime audit summary does not reconcile with the stored snapshot. Fishing and bug-catching remain in the full-game activity inventory after the calendar evidence work.

## 13. Acceptance criteria for the first release

### Current candidate verification snapshot (2026-11-29)

- Historical checkpoint only: published main was v0.7.9 at `3739880e9645c2cbcaec81e757d013f4bbcf3143` before the v0.8.4 merge.
- Historical pre-merge checkpoint: branch `audit/persona-acquisition-spoiler-guard-2026-11-29` carried candidate v0.8.4 / `inaba-web-v084-social-answer-expansion-1`; PR #33 was later merged and the published cache is `inaba-web-v084-social-answer-expansion-2`. Earlier run 46339196533 passed 556/556 on its exact tested checkpoint.
- Earlier v0.8.1 application and documentation checkpoints passed 487/487 in runs 46325351644 and 46326605588. Those historical counts are superseded by the v0.8.4 regression suite; verify the latest Actions run on the current PR head before further edits.
- Manual desktop/mobile browser visual QA remains outstanding. v0.8.4 is now merged and Pages deployment succeeded; the live URL could not be retrieved during verification.
- The source audit for skill-card acquisition and worked inheritance routes is a research checkpoint only. No card or chain dataset has been added. Preserve the nine provisional Ailment profiles, four disputed Support profiles, skill-name disagreement, 241-versus-240 count disagreement and Triangle Spread as outstanding priorities.


- No non-Golden game data.
- All included names, levels, stats, affinities and skills have traceable provenance.
- Every one of the 205 P4G Personas is present, with the expected full-roster count independently cross-checked.
- Every in-range profile has complete, traceable stats, affinities, initial and natural skills/learn levels, inheritance metadata, acquisition methods and spoiler metadata.
- Acquisition status is explicit rather than inferred from an empty field: Shuffle Time pools are either listed, source-disputed, or not applicable; Social Link requirements use the scoped no_persona_specific_social_link_gate_found_in_consulted_sources status; story prerequisites distinguish route access from individual Persona-specific unlocks; special unlock conditions and mandatory fusion gates are represented separately.
- Normal fusion result-level gates are mandatory; Shuffle Time is an optional route where a pool is confirmed; fixed special-fusion spreads and their ingredient sets are mandatory. General advanced-fusion menu availability and specific recipe availability are recorded as separate milestones.
- Source disagreements and provisional data remain visible and are never silently promoted to confirmed.
- Every valid normal recipe and fixed special recipe producing an in-range result is indexed and validated, including required out-of-range ingredient records where applicable.
- All recipes are discoverable; practical options are highlighted rather than substituted for completeness.
- Unknown values are explicit and never defaulted to neutral.
- Future and major-spoiler records remain hidden by default. Encounter confirmation is explicit and cannot be inferred from date, level, route or guide; the seven-day future-detail boundary remains independent.
- Profile pages and searchable index use the same canonical records.
- Existing roster/save data and current app functions remain compatible.
- Existing smoke tests pass, with regression tests for screen-level spoiler gates and data integrity.
- Skill-card acquisition and recipe-specific chain research are explicitly tracked as the next Persona priorities; neither is represented as indexed or complete in v0.8.0.

## 14. Explicit non-goals for this planning phase

The 205-Persona compendium is not complete. The published v0.7.9 release contains the 90-profile base-level 1–40 foundation, natural skill data, normal fusion matrix, fixed special recipes and ingredient index. This feature branch proposes the focused acquisition/prerequisite audit and stronger screen-level spoiler gates for v0.8.0; it remains a candidate until explicitly merged and deployment-verified.

The current audit explicitly distinguishes:
- 75 profiles with at least one source-listed Shuffle Time candidate pool (one candidate remains route-disputed);
- 14 unresolved route-existence disagreements (13 with no candidate pool assigned and one with disputed candidate locations);
- two additional source-listed profiles with location-only disagreements;
- one starting Persona and one fixed-special-fusion Persona with no Shuffle Time pool by design/not-applicable;
- no max-Social-Link-only unlock among the 90 profiles;
- no individually identified story prerequisite for normal fusion results;
- two mandatory fixed special-fusion spreads, with the general menu unlock and specific recipe availability documented as separate milestones;
- 77 cross-checked inheritance profiles, nine provisional Ailment category sets and four disputed Support category sets;
- one skill-name terminology disagreement and one 241-versus-240 recipe-count disagreement.

Skill-card acquisition and recipe-specific inherited-skill chains remain unimplemented and are now the next research priorities. The current skill dataset contains natural skill definitions and progression only; the normal fusion matrix stores ingredient pairs and result eligibility, not a guaranteed transfer path. Initial chain research is limited to curated source-backed routes; it does not authorize a generic planner. Triangle Spread is not included. Do not imply these features are complete.

This specification does not authorize changes to the user's save data, local-storage key, schema, roster, inventory, calendar progress or saved plans. Full-game calendar research, including December–March and relevant epilogue dates, is authorized under the 2026-12-02 scope override. The current calendar priority is the 2,030 remaining `not_researched` date/category cells in April 11–May 22 and May 23–November 30; the 72-date late-game batch is already classified. After that, resume the Persona-specific backlog above and the broader activity reference work, including fishing and bug-catching. This does not authorize save changes, merging or deployment.


## 2026-11-29 — Daily Plan redesign (candidate v0.8.1)

The dashboard Plan tab is reorganized into a date-first daily companion using the existing May–November daybook and schedule data. It now presents weekday, weather by indexed time of day, afternoon/evening availability, separate editable plan slots, date-specific events, candidate activities, optional invitations, study opportunities, school/cooking answers, dated books, accepted quest deadlines, missables, fusion forecasts, planning notes and source-confidence details where those records exist.

The redesign distinguishes general guide candidates from the user's personal eligibility and from their own saved task/checklist state. Candidate rows include locations/timing and guide conditions where indexed, and pass through the existing encounter-identity visibility filter; the date itself never confirms an encounter. Character-specific event notes, invitations, locations, quest details and source notes remain filtered. The seven-day future-detail boundary remains unchanged. Personal progress reuses the existing afternoon/evening plan fields, completion checkboxes and date-stamped `state.journal` entries, including note deletion, upcoming reminders and quick errands. Missing-data states distinguish unindexed date/category information, no entries listed in the current daybook, unverified sources and partial shop-stock/job-shift coverage. Missing data is not proof that no activity exists.

The two existing afternoon/evening plan fields continue to use the same `state.slots[date]` structure; the existing `state.journal` is reused for dated notes. No local-storage key, save schema, stable ID, JSON backup format, roster, inventory or new personal progress field is changed. The app label/cache candidate is v0.8.1 / `inaba-web-v081-daily-plan-refresh-1`; main remains v0.7.9 and the candidate is not live. The UI uses existing daybook data; this change does not claim new calendar research or December–January coverage.

This UI-only Daily Plan redesign does not change Persona datasets, inheritance classifications, skill-card research status, fusion recipes or the outstanding Persona research sequence.


The Daily Plan changes are presentation and usability work only. They do not change Persona datasets, skill definitions, acquisition classifications, inheritance matrices, fusion recipes or the research sequence. They do not represent new May–November source research or complete day-by-day coverage. That December–January research gate is superseded by the 2026-12-02 full-game scope override; the research scope now includes the complete playable calendar.


## 2026-11-30 — Social Link and daily progression recommendation layer (approved scope)

The user requested an actionable progression companion alongside the Daily Plan. This is a new research layer, not a claim that the recommendations already exist in the app.

### Social Link priority and time-limit records

For each confirmed/visible Social Link, research and distinguish:
- Actual max-rank or final-availability deadline, if one exists.
- Fixed-date, invitation, school-calendar or story-route lockouts.
- Rank-up prerequisites, including social-stat gates and any rank-specific schedule changes.
- Typical weekly availability versus date-specific candidates and one-time opportunities.
- Priority classification (time-critical, high-value, flexible) with a plain-language reason.
- Whether the priority is a hard mechanic, a source-supported optimization recommendation, or editorial advice.

Do not label a link must-max without a verified consequence or a clearly explained optional completion goal. Do not conflate a Social Link's character/story deadline with the availability of a Persona fusion bonus. Do not reveal identities or details before encounter confirmation; the ten name-only directory exceptions do not unlock schedules or deadline information.

### Recommended protagonist level and social-stat pacing

For each date or meaningful progression window, store:
- Recommended protagonist level as a range, with a stated confidence/source basis.
- Relevant dungeon/boss readiness context behind the recommendation, shown only when safe under encounter and future-detail gates.
- Five social-stat targets (Knowledge, Courage, Expression, Understanding, Diligence), separated into minimum requirement, preferred buffer and optional surplus.
- Date/month applicability, source IDs, verification status and notes explaining whether a target is a game requirement or an editorial optimization.

Do not infer player eligibility or current progress from these recommendations. Keep level pacing and social-stat pacing separate from mandatory game gates. Use date-specific records only where sources support them; otherwise use clearly labelled monthly/progression-window estimates. No new player-specific progress field or save migration is authorized.

### Daily Plan presentation requirements

The Plan should prioritize the selected date, weather/time availability, urgent or expiring opportunities, recommended priority, and the user's saved afternoon/evening plan. Group supporting information (optional hangouts, invitations, answer details, books, quests, fusion forecast, source notes and coverage gaps) into clear collapsible sections or equivalent mobile-friendly navigation. Preserve the existing state.slots[date].Afternoon/Evening, state.journal, local-storage key inaba-log-v01, stable IDs, JSON backup/restore and spoiler safeguards. Do not duplicate datasets or imply missing index entries mean no activity exists.

Social Link priority, social-stat milestone and protagonist-level reference datasets are now implemented for the v0.8.4 candidate in data/social-progression.js and app/social-plan.js. They remain separate from Persona profile/fusion/acquisition data and are covered by mocked-DOM regression tests. Source disagreements and spoiler gates remain explicit.


## 2026-11-30 — Daily Plan navigation and scanability polish (candidate v0.8.2)

The Plan view now has its own previous/next date browsing controls and a calendar shortcut. Browsing a date is separate from the tracked save date; it does not advance or overwrite the player's in-game date. A clear return-to-save-date action restores the tracked date. Saved activities and journal notes remain keyed to their original dates. Date previews continue to obey the seven-day future-detail boundary, including weather, time availability, candidate lists, priorities and datebook details.

Activity candidates, study opportunities, invitations and secondary datebook material are grouped into collapsible sections. Date-specific suggested checks are surfaced above the schedule, while source/confidence and missing-information details remain available below. The datebook is reorganized into a selected-date view with events, optional opportunities, answers/books/quests, deadlines, fusion forecast, missables and source/coverage details. Candidate counts are computed only from visible entries so hidden encounter details do not leak through counts.

The candidate app label is v0.8.2 and the service-worker cache key is inaba-web-v082-daily-plan-navigation-1. Existing save compatibility is unchanged: inaba-log-v01, state.slots[date].Afternoon/Evening, state.journal, stable IDs and JSON backup/restore remain intact. No new player-progress fields or migration were introduced. The first post-change run 46329403539 identified two stale test expectations (489 passed, two failed); those assertions were updated without relaxing coverage. GitHub Actions run 46329524703 then passed **491/491** on exact commit f79f67c79f1619c883e305720160fc11922aba4d. The suite is mocked-DOM, not real-device visual QA. This does not add new calendar data or authorize December–January research. No merge or deployment is authorized.


## Social Link progression companion integration (research checkpoint 2026-11-29)

The new `SOCIAL_LINK_PROGRESSION_RESEARCH.md` is a companion research scope, not an expansion of the Persona acquisition dataset. It specifies normalized deadline, rank-answer, stat-milestone and level-pacing records for future Daily Plan/Social Links integration. Keep player progress separate from static reference data. Club-specific branches must distinguish Basketball from soccer and Music from drama. Do not mix branch-specific answer records. All rank answer choices, deadlines, requirements and level bands require provenance/confidence fields. Preserve encounter confirmation, seven-day spoiler boundary, existing localStorage key/schema, and JSON backup/restore. No implementation or save migration is authorized by this research file alone.


## Social Link progression companion integration (2026-11-29)

The first answer-finder stage is implemented in `data/social-progression.js` and `app/social-progression.js`. Reference records remain separate from personal progress. The finder defaults to the next rank derived from `state.links`, supports Arcana/rank/search filtering, and displays base CP, matching-Persona multiplier notes, stat gates, alternatives, and provenance. Basketball and Music branch data are selected from the existing `state.club` and `state.culture` fields; branch-specific identity visibility also requires the corresponding tracked Arcana rank. No save migration or new state fields are introduced.

The deadline, stat-target and protagonist-level Plan panels were completed and published in v0.8.4 using the reference arrays in `data/social-progression.js`. Preserve hard/advisory/disputed classifications, the independent seven-day future-detail boundary and explicit encounter confirmation when extending them.

## 12. Daily Plan progression references

The Daily Plan may reuse the separately maintained Social Link progression reference arrays for deadline classifications, social-stat milestones and broad protagonist-level readiness bands. These are not Persona profile, fusion, skill or acquisition records. Keep them in data/social-progression.js and render through the dedicated app/social-plan.js module.

- Deadline records distinguish hard continuation cutoffs, temporary story lockouts/returns, conservative completion targets and general availability windows.
- Social-stat milestones calculate progress from the existing state.stats ranks. Required gates, recommended targets, optional goals and disputed requirements remain distinct. No daily stat yield or guaranteed rank-up date may be inferred.
- Level bands are advisory ranges. Reveal only the current explicitly confirmed encounter and the next broad range. Use explicit encounter flags in the existing state.done object; never infer access from date, player level, dungeon/area or another encounter.
- Keep character-specific names, rewards, future rank details and story associations behind identityIsConfirmed() and the independent seven-day future-detail boundary.
- Do not add a new top-level save field, migration, default personal progress, or replacement save key. The existing inaba-log-v01, saved plans, journal and JSON backup/restore remain authoritative.


## 2026-11-29 — Next-rank answer source verification follow-up

A focused source audit against the GameFAQs TenSquare3 “Social Links - Rank Up Events: Base Values and Responses” section identified two omissions in the existing Jester Rank 2→3 answer record: the prompt ending “Isn't that weird?” had been truncated, and the third zero-point alternative “I was a big...kelp?” was absent. Both have been restored from the source. This is a correction to an existing next-rank record, not an expansion into later ranks.

The answer renderer was also corrected so a stat-locked response is called the highest-point option only when its base CP exceeds the best currently selectable response. Equal-point locked choices are labelled as ties; lower or zero-point locked choices remain ordinary locked options. Base CP remains distinct from the 1.51× matching-Arcana Persona multiplier.

The existing story, quest, disputed-gate and story-locked records remain separate from dialogue optimization. Basketball branch and Music branch remain separate club branches. No unsupported answers, new ranks, save fields, migrations, defaults, calendar data or spoiler exceptions were added. Regression tests now cover the complete Jester prompt, all source-listed alternatives and the locked-answer labels.

Primary answer source: https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses


## 2026-11-29 — Social Link answer dataset expansion

The answer finder now has a second source-audited batch of eight subsequent rank-up dialogue records. Coverage and record IDs are documented in `SOCIAL_LINK_PROGRESSION_RESEARCH.md`; provenance and confidence are documented in `SOURCES.md`.

Requirements for continued expansion:
- Index only the CP-bearing dialogue prompts and every source-listed answer alternative for the corresponding rank event.
- Preserve exact rank mapping, prompt wording, base CP, individual choice requirements, rank-level gates and source provenance.
- Keep matching-Arcana Persona 1.51× as a separate modifier.
- Use explicit confidence values. A GameFAQs-only CP record remains single-source even when the game-specific guide is detailed.
- Derive best/tied-best labels from currently selectable options. Never call a higher stat-locked answer selectable.
- Keep Basketball separate from soccer and Music separate from Drama.
- Do not mix automatic progression, story decisions, romance/friendship outcomes, optional hangouts, day-off invitations, quests or non-point choices into this answer dataset.
- Defer any event whose relationship or story classification is uncertain rather than forcing it into the dialogue category.
- Keep later-rank records hidden until they are the player's next eligible rank and all existing identity/branch gates pass.

The second batch does not alter the local save schema, player progress, daily plan, journal, backup/restore behavior or publication state.

## Current release status — v0.8.4 (2026-11-29)

The focused acquisition/prerequisite audit, screen-level spoiler gates, Social Link answer finder and Daily Plan progression panels are published in v0.8.4. PR #33 merged to `main` at `348022c3dc8867b267f5d965140085b74c614b8b`. GitHub Pages deployment run 46341206460 and post-merge main smoke run 46341207225 completed successfully. Final PR-head mocked-DOM run 46340453991 passed 565/565 on `9509cf4e7827d365c64745a188b393cabcc62725`. Real-browser/mobile visual QA remains outstanding because the live URL could not be retrieved in the verification session. Earlier candidate/unmerged statements below are historical snapshots; do not treat them as current release status.


## Full-game calendar date-universe linkage — 2026-12-02

The research-only calendar-label envelope is now defined in `data/calendar-date-universe.js`: April 11, 2011–March 20, 2012 inclusive (345 labels). It distinguishes ordinary calendar-date records, the February 15 story transition, the February 16–March 18 fixed time skip, March 19 packing/departure, March 20 final playable day, and a March 21 source outlier. It also records route-dependent/fixed time jumps in December and January. This file is not loaded by the application. The 13-category matrix denominator remains open until per-date applicability is modeled; do not infer it from the existing 311-date application projection.


## Full-game date applicability rules — 2026-12-02

The canonical research-only date model is `data/calendar-date-universe.js`. Its 345 calendar labels contain 39 fixed skipped labels and 306 route-inclusive reachable labels. January 4 and January 6 are story-occupied reached dates; January 5 and January 7–8 are skipped. January 9 is a reached return/story date; ordinary schedules resume January 10. December 9–23 is route-conditional and the early-clear destination remains disputed (Dec 23 vs Dec 24). The full date/category cross-product is 3,978 potential cells (306 × 13), but this is not the number of activity-eligible opportunities.

Keep category applicability separate from evidence status. Do not classify fixed skips, story-occupied slots, restricted movement or unavailable time periods as `verified_no_entry` unless the specific category/source scope independently supports that claim. Preserve all 2,496 existing classifications. The applicability model is research-only and must not be loaded into the app until integration is separately planned.


## Early calendar research reuse note — 2026-12-02

April 11–30 and May 1–22 are now indexed in the research-only `data/early-calendar-research.js` datebook. This does not change Persona, fusion, skill or Social Link progression schemas. Datebook candidates link conceptually to existing domain owners; quest, school-answer, Persona and other catalogue facts must remain in their canonical datasets. The early datebook is not app-loaded and must not be used to infer player-save progress or encounter confirmation. Preserve the seven-day spoiler boundary and the distinction between a candidate appearance and a guaranteed available meeting.


## Late-game date/category evidence audit — 2026-12-02

The research-only `data/late-calendar-research.js` now classifies all 72 reachable late-game dates × 13 categories = 936 cells. It reuses the canonical date universe, late-calendar slot/weather flags, school answers, Social Link progression, jobs, books, quests, fusion and shop references. It does not create replacement canonical domain catalogues and is not loaded by the app.

Date-specific Social Link availability is stored as Arcana day/night candidates and separate Study/Ride/Junes markers. These are candidate appearances, not guaranteed meetings or rank-up promises. Job candidates are external Day Care Assistant, Tutor and Hospital Janitor shifts computed from weekday, time slot, weather and the published requirements; at-home desk work remains separate. Books means new acquisitions, not reading already-owned books. No-entry statuses are source-scoped and must not be broadened into claims that generic study, normal shopping, reading, at-home work or ordinary rank-ups are unavailable.

The 936 late cells contain 676 verified no-entry, 135 source-cross-checked, 81 conditional, 38 indexed/unverified, 3 source conflicts and 3 save-dependent. Preserve platform caveats and conflicts (Dec 23/24 early-clear destination; Dec 22/24 Christmas deadline; Jan 8/10 Tanaka; Feb 13/14 Valentine's invitation). The full 3,978-cell matrix retains the original 2,496 baseline and 546-cell early batch.


### Calendar study-event research boundary — 2026-12-02

Date-specific Social Link Study markers and special school/homework events are indexed in data/calendar-coverage-audit.js. Keep these distinct from ordinary solo studying, which may remain available whenever the schedule provides a free slot. No-special-study source classifications are deliberately narrow and do not assert that the player cannot study. Date-specific Social Link availability remains candidate-only and does not duplicate rank dialogue, progression prerequisites or route logic in this document.


## Calendar evidence category boundaries — 2026-12-02

- `studyActivities`: special Social Link/group Study events and conditional school/homework study sequences. Do not include routine solo desk study as a special event, and do not infer it is unavailable from a no-special-study finding.
- `eveningHangouts`: optional non-rank-up Social Link hangout sequences, separate from ordinary evening Social Link rank-up candidates. Record the evening slot and previous-event/rank/romance gates.
- `dayOffInvites`: invitation-index entries only. Do not infer a phone trigger, acceptance or completed outing from the date index.
- `optionalOutings`: accepted or date-indexed movie/scooter/day-off activities, with invitation trigger and accepted state stored separately when evidence exists.
- `walkthroughReferences`: a date-specific walkthrough reference must be evidenced as such; a generic datebook source list alone must not automatically count as a walkthrough reference.
- Keep candidate, conditional, source-conflict and verified-absence states distinct. Preserve platform labels and selected-route limitations.

## 2026-12-02 — Evidence semantics clarification

1. **Walkthrough reference vs provenance:** a generic datebook `sources` list or `verification.sources` list documents provenance for the date record. It does not prove a date-specific walkthrough section or candidate list is indexed. Use explicit `availabilitySource` or a dedicated date-level audit before classifying a walkthrough reference as indexed.
2. **Candidate vs appearance:** daily daytime and nighttime lists are candidate pools. A selected-route walkthrough can confirm one candidate/action but cannot disprove candidates it does not choose.
3. **Optional hangouts vs rank-ups:** per-Social-Link evening hangout sequences occupy the evening slot only when their previous-event, route, rank and relationship conditions are met and the player chooses the event. They are not ordinary nighttime rank-up candidates.
4. **Invitation chain:** keep incoming phone calls, direct invitations, text/movie prompts, Day Off Invite index dates, accepted-invite follow-ups and actual outing dates distinct. An invitation trigger is not proof of acceptance.
5. **Outing completion:** movie dates and scooter ride availability are candidate evidence; do not mark an outing completed without player-state evidence. Scooter ride progression and slot consumption are separate from Social Link progression.
6. **Source scope:** TenSquare3's one-route schedules are useful positive examples, not exhaustive negative evidence. Neoseeker monthly guide candidate pools are guide-derived and may be platform/version-specific; record platform limitations and source conflicts explicitly.

## 14. Full compendium completion scope — 2026-12-04

**This section supersedes any earlier active wording that treats base levels 1–40 as the final Persona research target.** The level-1–40 profile set is a completed historical foundation. The current completion target is all **226 individual forms** (205 standalone records plus 21 party evolution forms) through base level 100.

The existing foundation must be preserved: 90 detailed profiles, 115 summary-only Persona index entries, 183 natural-skill definitions, 598 natural progression rows, 6,160 normal recipes for 88 in-range results, and two fixed special recipes. These counts describe the current canonical data, not the expanded research completion state.

The prior text-only batch of 11 profiles at base levels 41–44 is carried forward as complete and must not be repeated. The new research log, PERSONA_DATABASE_RESEARCH.md, records that batch and the next five profiles across levels 45–46. One additional natural skill definition absent from the current skill catalogue has been identified.

### Required all-205 research sequence

1. Establish and cross-check the complete 205-Persona P4G roster.
2. Complete detailed profiles for every Persona: Arcana, base level, all five stats, all seven affinities, initial skills, every natural skill and learned level, inheritance type/categories/restrictions, acquisition routes, prerequisites and provenance.
3. Complete the natural-skill catalogue and definitions, including skill costs, target, effect, accuracy/power/hit details where supported, passive effects and inheritance eligibility.
4. Research acquisition comprehensively: Shuffle Time/dungeon pools, normal fusion, fixed special fusion, level gates, Social Link gates, story/route prerequisites and source/platform limitations. An unlisted pool is not automatically proof of no acquisition route.
5. Complete all valid normal two-Persona recipes and all fixed special recipes for every eligible result across the full 205-Persona roster. Distinguish source-reported recipe totals, formula-derived candidates and individually verified recipes.
6. Build a separate skill-card catalogue with card identity, skill, Shuffle Time rank, Chagall donor and relevant level semantics, price, Tanaka/other acquisition routes, and explicit uncertainty for unlisted cards.
7. Complete inheritance-category eligibility, restrictions and edge cases. Preserve the existing provisional Ailment and disputed Support findings until resolved by registered evidence.
8. Build worked, source-backed inherited-skill chains showing every ingredient, intermediate result, legal inherited skill, category compatibility and recipe-specific restrictions.
9. Research remaining fusion mechanics as a separately scoped workstream: normal fusion formula and rounding, same-Arcana behavior, complete Arcana chart, result-level selection, special spreads and ingredient sets, Social Link locks, Triangle Spread and larger spreads, forecast interactions, and inheritance behavior.

### Research boundaries

- Keep the 90-profile foundation intact. Do not replace or downgrade existing profiles.
- Do not repeat the 11 completed profiles at levels 41–44. Continue from the next unresearched Persona in ascending base-level order.
- Use only existing registered English-language sources. No source discovery, videos or creator playthroughs.
- Preserve source conflicts, source-specific level semantics and platform/version limitations. Never claim direct North American Nintendo Switch verification without evidence.
- Keep Persona spoilers and detailed game facts out of ordinary chat updates. Chat updates should use plain language and report progress, gaps, next batch and the research-log location.
- Documentation/research updates are permitted. Canonical data, application/UI, tests, save structures, PRs and deployments remain off-limits until the user explicitly authorizes implementation.

### Current research checkpoint

- Existing detailed profiles in canonical data: 90.
- Additional profiles carried forward from the previous text-only batch: 11.
- New profiles researched in the current log: 2.
- Profile research covered to date: 106 of 205, counting the prior text-only batch.
- Remaining profiles not yet researched: 102.
- New natural progression rows in the current level-45 batch: 14.
- New natural-skill definition identified: 1.
- Source-reported normal recipe counts for the two new level-45 results: 248 and 108; full recipe-pair extraction and formula validation remain open.
- Skill-card normalization, inheritance edge cases, worked chains and the separate fusion-mechanics workstream remain incomplete.
- Canonical data remains unchanged; the research log is documentation, not application data.

## Persona research checkpoint — 2026-12-04 (level 46 complete)

The current research log now covers 106 of 205 profiles when the 11 previously completed text-only profiles are included: 90 existing canonical profiles, 11 carried-forward profiles from levels 41–44, two newly researched profiles at level 45 and three at level 46. The canonical profile module still contains 90 records; no data integration has occurred.

The level-45 and level-46 research adds 35 natural progression rows and identifies seven natural-skill definitions absent from the existing catalogue. The five newly researched profiles have 653 source-reported normal recipe pairs in total. Full pair extraction and formula validation remain open. Skill-card normalization, inheritance edge cases, worked inherited-skill chains and the separate fusion-mechanics workstream remain open.

Historical checkpoint from the earlier level-47 phase; superseded by the current level-100 scope and the next task recorded at the top of this document and in PERSONA_DATABASE_RESEARCH.md section 76.



## All-205 Social Link Persona coverage override — 2026-12-04

The all-205 research target explicitly includes every Persona unlocked by maxing a Social Link, plus the party-member Persona evolution forms associated with Social Link/story progression. Maintain the 23-entry Arcana Rank-10 reward crosswalk and seven party-member evolution chains in PERSONA_DATABASE_RESEARCH.md. Each must receive the same profile, skill progression, card, inheritance, acquisition, recipe and prerequisite treatment as other Personas. Record max-rank and story gates as explicit acquisition prerequisites; do not classify them as unrestricted ordinary fusion results. Keep the World/New Game Plus Persona separate from Social Link Rank-10 rewards. This is a research requirement only and does not authorize canonical data or UI integration.
