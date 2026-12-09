# Player-Facing Walkthrough Completeness Standard

**Status:** Permanent product and research requirement, adopted 2026-12-03  
**Applies to:** June 2011 onward, including already-closed months as a display/readiness target and every future monthly research batch  
**Reference benchmark:** The practical usefulness and day-by-day specificity of established Persona 4 Golden walkthroughs (including the linked IGN June 9 page), used as a usability benchmark rather than copied prose or unquestioned factual authority  
**Target game:** North American Nintendo Switch Persona 4 Golden; other platforms remain labelled supplementary evidence

## 1. Purpose

Inaba Log must be useful as a player-facing walkthrough, not merely a calendar database or a collection of classified research rows. A player should be able to answer: what is happening today, what can I do, what should I choose, what do I need, where do I get it, what should I prepare, and what could I permanently miss?

Research completeness and presentation completeness are separate gates:

1. **Research/data readiness:** the underlying fact, exact answer, condition, location, reward, source and confidence are recorded to the extent evidence permits.
2. **Player-facing presentation:** the UI surfaces the most time-sensitive and consequential information first, in context, without forcing the player to search across unrelated reference sections.

Do not assume the UI is the only remaining work until a data-readiness audit confirms it. Do not hide an information gap by redesigning its presentation.

## 2. Required player-facing information

### A. Daily story and dialogue choices
- Identify relevant story conversations and selectable responses on the applicable date.
- Where sources support it, record the exact prompt, every answer choice, the best/optimal answer, point or stat effects, item/reward effects, prerequisites and any meaningful consequence.
- Distinguish mandatory story responses from optional conversations and Social Link rank-up answers.
- Do not invent missing choices or effects. Label single-source, platform-specific or disputed wording.

### B. Social Link rank-up answers
- Build coverage across characters and ranks rather than implying the existing selected records are exhaustive.
- Record prompt, answer choices, base points, matching-Arcana Persona multiplier assumptions, stat gates, route/club branches and rank prerequisites.
- Make the optimal response easy to identify while retaining alternatives and their known effects.
- Separate ordinary availability candidates from guaranteed rank-up events.

### C. Marie poems and other small dated events
- Record each known poem/mini-event's earliest date or date window, trigger, location, prerequisites, whether it is tied to first monthly Velvet Room entry or a fixed calendar date, and whether it can be recovered later.
- Keep the poem event distinct from Marie's outdoor meeting candidates and Aeon Social Link progression.
- Verify trigger semantics independently; a guide's date listing alone does not prove the trigger.

### D. Quest lifecycle and walkthrough steps
For every quest, record as evidence allows:
- unlock/activation date and prerequisite quest(s);
- quest-giver/NPC and exact location;
- requested item, answer or action;
- where/how to obtain required items, including enemy drops, shops, gathering, fishing, bugs, crafting or other dependencies;
- intermediate steps and branch conditions;
- turn-in NPC/location and completion action;
- reward, deadline/last safe completion date, and whether completion can occur later than unlock.
Keep quest activation, acceptance, progress, hand-in and reward receipt as distinct states. Preserve conflicting dates or prerequisites rather than flattening them.

### E. Preparation and Persona recommendations
- Connect upcoming mandatory encounters and story-gated challenges to useful preparation.
- Recommend Personas only when supported by encounter mechanics, enemy weaknesses/resistances, skills, fusion availability and protagonist level constraints.
- Explain the practical reason for a recommendation (e.g. coverage, resistance, healing, support or a required skill); distinguish a strong option from a requirement.
- Give useful skills/items to carry and acquisition/fusion routes when known.
- Never imply the player's roster or inventory contains something unless the user's save data confirms it.

### F. Daily activities and practical logistics
Where applicable, show exact classroom answers, cooking choices, study opportunities, job shifts, invitation stages, outings, books, bookstore additions, shop stock, TV Shopping, vending restocks, fishing/bug opportunities, weather-dependent actions and relevant Fusion Forecast conditions.
- Distinguish unlock/stock date from purchase, acceptance, use, reading, planting, harvest, hand-in and reward receipt.
- Show locations, prices, quantities, stat requirements, weather and time-slot restrictions where supported.
- Keep route-specific alternatives separate.

## 3. Daily UI priority order

The daily view should prioritize, in roughly this order, based on the tracked date and applicable state:

1. **Critical / do not miss:** rescue deadlines, expiring opportunities, permanent or potentially permanent rewards, last safe dates, required prerequisites.
2. **Today's exact answers and actions:** story choices, classroom answers, cooking answers, quest steps and turn-ins.
3. **Prepare now:** items to obtain/save, Persona/skill recommendations, upcoming encounter preparation, stat targets and time-sensitive shopping.
4. **Best use of today's time:** available Social Link candidates, jobs, study, invitations, outings and other activities with conditions and locations.
5. **Useful extras:** bookstore/shop additions, TV Shopping, forecasts, restocks and optional opportunities.
6. **Reference detail:** expanded quest, Persona, enemy, item and source information, available on demand.

This is a priority model, not permission to suppress useful information. Users should be able to expand lower-priority details. The UI must distinguish actionable today, conditional, save-dependent, preparation, missable and already completed states. Do not turn a candidate into a guarantee.

## 4. Spoiler, evidence and save-state rules

- Preserve the existing seven-day future spoiler boundary for player-facing daily details.
- Optional hangouts and outings remain **metadata-only**: dates, candidate availability, location, prerequisites, rank/route conditions, invitation stages, provenance and conflicts only. Never reveal their scene content, dialogue, actions, character reactions or narrative outcomes.
- Generic Persona/enemy mechanics (names, stats, affinities, weaknesses, skills, fusion ingredients) may be shown under existing progression rules; keep major unencountered story revelations and acquisition/provenance spoilers protected.
- Keep spoiler safety, evidence confidence, player encounter confirmation and date-specific availability as separate dimensions.
- The player save is authoritative for personal completion, current roster, inventory, rescue state, accepted jobs, invitations and current date. Static research must never claim those personal states.
- Target North American Switch. Label Vita, XBSX, PS4, PC, Japanese guidebook and community-guide evidence by platform/source scope. Do not call supplementary evidence direct Switch capture.

## 5. June onward adoption and closed-month handling

- June and July 2011 are closed for their existing monthly research gates. Do not reopen their 13-category audits merely to satisfy this standard, and do not rewrite their closure records or aggregate classifications as a side effect.
- Treat June/July as the first **retrospective player-facing readiness audit**: inspect existing canonical data and current UI consumers, report what is already display-ready, what is present but buried/unconnected, and what is genuinely missing or insufficiently evidenced. Keep this audit separate from the closed research closure status.
- Any proposed June/July factual additions must be a narrowly scoped, evidence-backed follow-up with explicit rationale; preserve the original closure record and source history. Do not silently relabel a closed month or inflate central coverage totals.
- Apply the full standard during August research and every subsequent monthly batch. New month closure requires both the established evidence-based research gate and a player-facing readiness review.
- Do not restart April or May; they remain strictly deferred by user request.

## 6. Readiness audit and implementation sequence

For each month from June onward, classify each required walkthrough feature as:
- **Ready:** canonical data exists, sufficiently sourced and can be surfaced without new research.
- **Present but buried:** data exists, but the current UI does not surface it clearly or at the right time.
- **Partial:** some details exist, but key steps/conditions/answers/rewards are missing or source-limited.
- **Missing:** no adequate canonical record exists.
- **Not applicable / source-scoped no-entry:** only when supported by explicit evidence and clearly scoped.

Required sequence:
1. Inventory canonical data owners and existing UI consumers; do not create duplicate fact catalogues.
2. Audit June onward for walkthrough readiness, preserving June/July closure status.
3. For ready and present-but-buried information, implement a focused UI hierarchy and clear links into detailed reference records.
4. For partial/missing information, create a prioritized research backlog. Resolve it in the appropriate research batch; do not fill gaps by guessing.
5. Test date changes, seven-day reveal boundaries, conditional/save-dependent states, completed-state suppression, mobile layout, accessibility and regression behavior.
6. Document exactly which facts are newly researched versus merely surfaced differently.

## 7. Completion criteria

The guide is not considered walkthrough-ready merely because a month has 13-category research closure. A player-facing readiness review must show:
- critical deadlines and missables are prominent and correctly conditional;
- exact answers and quest steps are available where researched;
- preparation recommendations are evidence-backed and do not assume player inventory;
- daily opportunities have clear time, location and prerequisites;
- detailed references remain accessible without crowding the daily view;
- spoiler boundaries and source-confidence labels remain intact;
- data gaps are explicitly listed rather than hidden by the UI.

The standard improves usefulness; it does not replace the monthly research closure workflow, source ledger, coverage audit, test requirements or user authorization boundaries.
