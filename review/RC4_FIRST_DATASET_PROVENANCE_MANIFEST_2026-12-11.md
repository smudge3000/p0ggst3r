# RC4 first dataset — calendar spine provenance and proposed record manifest (2026-12-11)

**PRIVATE REVIEW ONLY. Proposal, not clearance. No dataset or runtime implementation created. RC4 remains PRIVATE HOLD.**

## Executive decision

The smallest defensible Inaba Log data candidate is a **date-only calendar spine**, not an activity calendar:

- 345 ISO date labels, inclusive, from 2011-04-11 through 2012-03-20.
- A weekday value computed mechanically from the ISO date by the Gregorian calendar algorithm.
- No built-in activity, weather, event, availability, skipped-date, route, deadline, quest, Social Link, answer, Persona or story fields.
- User-created notes and progress remain private save data, not part of the shipped dataset.

This is a candidate for a blank date/planning surface only. It is not a useful pre-populated gameplay calendar. It must not imply that every date is playable or that an empty date means no activity exists.

**Clearance disposition: HOLD pending a documented independent factual basis or permission/rights review for the calendar envelope compilation.** Individual Gregorian date strings and computed weekdays are factual/mechanical values, but the selected game-calendar envelope comes from a third-party-source compilation. The current source register does not pin every source revision or establish redistribution permission for the compiled selection. Do not represent this as already cleared.

No activity record can presently be cleared from the reviewed source set.

## 1. Source files inspected and immutable inputs

| Path | Blob SHA | Use | Proposed treatment |
|---|---|---|---|
| `data/calendar-date-universe.js` | `c3791c0d54470d073e09f7333ffb2bd7772411be` | Defines 345-label envelope, skipped intervals, route conditions, transition notes, coverage model and provenance. | **Do not ship.** Research-only source; contains story/route notes and mixed-source compilation. |
| `data/late-calendar.js` | `0b13908d1d2fb0e8e3362c76e697618362ad1926` | Date weather, slot codes and event notes for Aug 2011–Mar 2012. | **Exclude.** Activity/weather records are not rights-cleared; includes expressive event labels. |
| `data/may-calendar.js` | `983a960718ffd657fb90878a0652226e40de6f17` | May 23–31 date-indexed candidate/activity data and source mapping. | **Exclude.** Mixed source-backed activity candidates and explanatory prose. |
| `data/june-calendar.js` | `27e40b0c93712f50714cd820005af849fdc32f36` | June date/weather/slot/event data. | **Exclude.** Mixed factual and expressive fields; source/revision and rights not established per record. |
| `data/july-calendar.js` | `2b750f13e9c5070e7ecf542363f551808c2d581b` | July date/weather/slot/event data. | **Exclude.** Same. |
| `data/august-september-calendar.js` | `79202834618b85d19e3b609daac56ceda17879c6` | August/September date/weather/candidate data. | **Exclude.** Same. |
| `data/october-november-calendar.js` | `d4a182546fb963551cc92fee23c7e45115b1c5b5` | October/November date/weather/candidate data and source references. | **Exclude.** Same; preserve the November fusion source-owner/classification mismatch in private research. |
| `data/late-calendar-research.js` | `f3404af8a4765cbd7a60bb1be7c3e2ffc8b0f021` | Late-game source-scoped research, date classifications, conditional story reminders and comparisons. | **Exclude.** Private research; not runtime/public material. |
| `SOURCES.md` | `6c514f75cadc54b51c5d8a88d0a97d4ac0c3ad80` | Registered sources, platform/access caveats and claim-specific reconciliation. | **Do not ship.** Private research/registry; source links do not grant reuse rights. |
| `RELEASE_QA.md` | `b0810c205c2fd4d02eb585d6c56531be394aadf1` | RC4 release state and historical test dispositions. | **Do not ship.** Private QA and release history. |

The source register is the authority for existing research lineage. This proposal does not add, reopen, or reinterpret a research source.

## 2. Proposed exact data manifest — not yet created

**Proposed path:** `preview-data/calendar-spine.json`

**Proposed record count:** 345.

**Deterministic record identity:** one record for each Gregorian date from `2011-04-11` through `2012-03-20`, inclusive, in ascending ISO-8601 order.

**Only proposed fields:**

| Field | Value rule | Provenance / rights disposition |
|---|---|---|
| `date` | ISO `YYYY-MM-DD`; all 345 consecutive labels in the inclusive envelope. | Factual date labels. The game-specific envelope is cross-source supported but not directly captured on North American Switch; compiled selection remains HOLD pending independent verification/rights review. |
| `weekday` | Gregorian weekday calculated from `date`; no copied source value. | Algorithmically derived calendar fact; no external source record required. |

No other fields are authorized in this proposal. In particular, do not include:
- segment names, story-transition descriptions, skipped-date intervals or route conditions;
- date availability, day/night slots, Arcana candidates or weather;
- event titles, event summaries, deadlines or missable reminders;
- quest, item, shop, book, job, fusion or rescue facts;
- character identities, optional hangout details or Social Link metadata.

**No activity records are proposed.** Absence of an activity record must be rendered as “Activity data not included in this preview,” never “No activity” or “Nothing available.”

### Exact range definition

`startDate = 2011-04-11`
`endDate = 2012-03-20`
`inclusiveCalendarDays = 345`

The 345 labels are a calendar envelope, not 345 independently playable days. The existing research separately records 39 fixed skipped labels and 306 route-inclusive labels, plus a variable December early-clear branch. None of those applicability classifications is included in the proposed spine.

The manifest is exact as a generation rule, but its records are **not cleared**. No JSON file has been created and no SHA-256 is claimed.

## 3. Provenance map for the proposed date envelope

The existing `calendar-date-universe.js` provenance block identifies these source IDs for the calendar envelope and transition model:

| Registered source ID | Source family / use | Platform and access caveat | Rights status for redistribution |
|---|---|---|---|
| `megaten-golden-calendar` | Megami Tensei Wiki Golden calendar; broad date schedule and calendar matrix. | Japanese-guidebook-derived; page warns dates and availability may be inaccurate or conditional. | Wiki contributions are recorded elsewhere in the release audit as CC BY-NC-SA 4.0. Exact page revision, contributor lineage and field-level extraction are not pinned here. Not cleared for an MIT dataset. |
| `samurai-gamers-april` | English Golden April chronology and early story anchors. | Supplementary guide, not direct Switch capture. | No redistribution license/permission recorded. |
| `neoseeker-february` | February story transition. | Indexed/guide evidence; direct retrieval limitations recorded in SOURCES.md. | No redistribution license/permission recorded. |
| `neoseeker-march` | March packing/final-day chronology. | Indexed/guide evidence; direct retrieval limitations recorded. | No redistribution license/permission recorded. |
| `zoel-gamefaqs-ps4` | Golden chronology and time-skip cross-check. | Guide body identifies itself as Vita despite PS4 listing. | No redistribution license/permission recorded. |
| `rpgsite-switch-port` | Broad Switch-port parity context. | Review-level parity only; not date-by-date Switch capture. | No redistribution license/permission recorded for extracting or redistributing the review's compilation. |
| `slashgear-switch-port` | Broad Switch-port parity context. | Review-level parity only; not date-by-date Switch capture. | No redistribution license/permission recorded. |
| `gamefaqsDecemberXbsx` | December route/date chronology. | XBSX-labelled shared Golden guide, not direct Switch capture. | No redistribution license/permission recorded. |
| `gamefaqsJanuaryXbsx` | January route/date chronology. | XBSX-labelled shared Golden guide, not direct Switch capture. | No redistribution license/permission recorded. |
| `gamefaqsSwitchListedVitaGuide` | Switch-listed guide used for transition corroboration. | Guide body identifies Vita; supplementary only. | No redistribution license/permission recorded. |
| `neoseekerDecember` | December date and route claims. | Indexed-only evidence; stable page URL/revision not verified. | No redistribution license/permission recorded. |

Claim-level date transition evidence is also recorded in `SOURCES.md`; the table above does not collapse conflicting claims into one authoritative route. The source registry has no complete immutable revision IDs or redistribution grants for these source snapshots. Access date and a URL are provenance, not a license.

### Rights conclusion

- The weekday values can be independently calculated and do not require copying source expression.
- The calendar labels are factual date strings, but the game-specific selection/range is currently supported by a multi-source compilation.
- The source register does not document direct North American Switch observation for the exact calendar envelope.
- The wiki's CC BY-NC-SA 4.0 status is not an MIT grant and may impose attribution, noncommercial and share-alike conditions on material derived from that source.
- GameFAQs, Neoseeker, Samurai Gamers and review references have no redistribution permission recorded in this project.
- Do not include source prose, notes, tables, candidate lists or copied data arrays.

**Result: no date-envelope record is marked CLEARED yet.** The proposed two-field date spine remains HELD as a dataset pending either (a) an independently documented factual basis that does not reuse protected source expression/compilation, or (b) a documented rights determination and any necessary permissions/attribution for the exact extracted factual dataset.

## 4. Activity dataset disposition

No activity dataset is selected for the first preview.

| Data family | Exact current source files | Disposition | Reason |
|---|---|---|---|
| Weather and day/night slot codes | `data/late-calendar.js`, month calendar files | EXCLUDE | Source-backed calendar matrix; no complete per-record source revision/permission schedule. |
| Daily event notes | Month calendar files | EXCLUDE | Original summaries can still be derivative of guide sequencing/compilation; mixed with copied facts and conditional descriptions. |
| Social Link candidates | Month calendar files and research index | EXCLUDE | Guide candidate arrays, platform caveats and conditional availability; no redistribution permission. |
| Fixed skip/story windows | `data/calendar-date-universe.js` | EXCLUDE | Game-derived route facts with conflicting source claims and explanatory notes. |
| Optional outings/hangouts/phone events | `data/late-calendar-research.js` and related files | EXCLUDE | Optional-activity metadata is private research; approved policy is metadata-only, but that does not grant redistribution rights. |
| Quests, school answers and cooking | `data/daily-life.js` and other existing data | EXCLUDE | Exact answer/option wording and mixed guide-derived records are expressly outside preview scope. |
| Persona/fusion/skills | Persona datasets | EXCLUDE | Separate provenance and licensing review required; not needed for a date-only spine. |

No records have been silently paraphrased, regenerated or reclassified. No research status, historical source owner, source classification, aggregate or audit count is changed.

## 5. Proposed shell/data interface

This interface is a design contract only; no implementation is included in this commit.

- The shell receives a read-only array of date-spine records.
- It derives date navigation from the `date` key and displays the computed weekday.
- It must not infer activity availability, story progression or route reachability from a date's presence.
- It displays a persistent notice that pre-populated game activity data is not included.
- User-authored notes and manual progress are stored only in the existing local save object.
- No network fetch, remote dataset, external asset or additional runtime dependency is required by the date spine.
- The future service worker must cache only the exact cleared payload and its independently cleared shell assets; it must not precache held research files.

### Existing save contract to preserve

Direct inspection of the current entry point confirms:

- Storage key: `inaba-log-v01`.
- The save is a JSON object merged with the initial defaults and validated before replacing persisted state.
- Existing top-level fields include: `date`, `level`, `floor`, `dungeon`, `rescued`, `club`, `culture`, `style`, `dark`, `stats`, `links`, `quest`, `done`, `roster`, `books`, `notes`, `inventory`, `goals`, `slots`, `dailyActivities`, `rescueProgress`, `seen`, `reveal`, `questUnlocks`, `prep`, and `journal`.
- Existing nested validation, unknown extension-field preservation, protected-save behavior, import/export and rollback semantics must be retained; no new schema version or key is proposed.
- Future test fixtures must be synthetic. No personal save is to be requested or used.

The date-only spine does not need to alter this save object. A blank planning shell may use the existing manual notes/progress fields, but it must not repurpose a legacy field with a different meaning.

## 6. MIT and notices

No MIT license file is prepared by this proposal. There is no newly cleared application code or data payload to license.

When a clean shell is authored and its file-level provenance is verified, apply MIT only to those original owner-controlled code files. Keep the date dataset separately licensed/attributed only if its exact factual scope and source obligations are resolved. Do not imply the MIT license covers game facts, source compilations, assets, third-party code or private research.

## 7. Gates and next smallest permission

| Gate | Status |
|---|---|
| Exact date-spine generation rule | DEFINED |
| Exact record count and fields | DEFINED (345 records; date + derived weekday) |
| Source lineage for game-specific date envelope | IDENTIFIED at source-family level |
| Immutable source revisions for every claim | INCOMPLETE |
| Direct North American Switch verification | NOT ESTABLISHED |
| Rights/redistribution basis for date-envelope compilation | BLOCKED |
| Activity records cleared | NONE |
| Runtime shell/data implementation | NOT STARTED |
| Save key/schema compatibility | Contract documented; no code tested |
| Exact payload manifest/hash | NOT APPLICABLE; no payload built |
| Functional/mobile/spoiler/identity/offline tests | NOT RUN |

The smallest useful next input is **one of**:
1. A permission/rights record covering the exact source-derived date-envelope dataset and its redistribution conditions; or
2. An independently documented owner-created factual date record set, with a provenance statement explaining that the facts were independently observed/recorded rather than copied or adapted from guide tables.

No further owner-level MIT or reduced-beta approval is needed. Without one of these factual/rights bases, the only fully independent option is a generic user-selected-date planner with no preloaded Persona 4 Golden date or activity facts; that is not being represented as the requested Inaba Log preview.

## 8. Release boundaries

- Private working branch only: `work/rc4-approved-targeted-fixes`.
- Private main remains `558f3ceeb3031d7d97f749870d57881f1d674ff3`.
- Production `smudge3000/p0gger0n1` main remains `e9ffc645a2354d8e371a97c70135b649068906a5`.
- Production GitHub Pages remains untouched; no deployment was requested or performed.
- No public upload, PR, merge, release declaration or public payload was created.
- PR #87 remains untouched.
- No Netlify, no second repository.
- December and April/May research were not reopened.
- November fusion source-owner/classification mismatch remains preserved.
- Historical tests and expected values were not modified.
