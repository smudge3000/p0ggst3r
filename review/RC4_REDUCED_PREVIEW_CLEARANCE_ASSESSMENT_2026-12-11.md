# RC4 reduced public preview — clearance assessment (2026-12-11)

**PRIVATE REVIEW ONLY — RC4 remains PRIVATE HOLD. No public payload was built, hashed, approved, uploaded, merged, or deployed.**

## Decision and scope

The owner has confirmed ownership of original Inaba Log application code, selected MIT for owner-controlled original code, and approved a reduced beta in principle. Those decisions do not clear individual files, embedded records, third-party contributions, assets, dependencies, or source-derived expression.

This pass deliberately did not copy the populated RC4 application into a new folder. The current runtime is too entangled to identify a rights-cleared, useful subset from static inspection alone. A smaller payload assembled by deleting obvious prose would still inherit unverified code, data, and dependency provenance.

## Minimum useful runtime shape

A useful mobile preview needs, at minimum:

1. A mobile application shell and navigation.
2. A date/calendar and a small player-facing planning surface.
3. Manual progress tracking with import/export and persistence.
4. The existing storage key and compatible save schema.
5. The seven-day spoiler boundary, identity/encounter confirmation safeguards, and metadata-only optional activities.
6. An offline asset list and service worker rebuilt to contain only the exact preview payload.

The current code does not expose these as clean independent modules. The 1.3 MB `index.html` includes approximately 1.23 MB of inline application/data content; it references 24 local scripts. The app modules use global state and data objects supplied by the inline shell and data scripts. The current worker caches all 24 scripts plus the shell, legacy page, manifest and icons. Therefore removing the 20 data scripts or extracting the four app modules without redesigning their interfaces would not produce a working preview.

A clean, newly authored shell could avoid copying mixed inline code, but it would still need independently cleared calendar/activity/gameplay records to be a useful Inaba Log preview. No such exact record set is cleared by the current evidence.

## Per-file and dependency disposition

Statuses below describe this review, not a legal conclusion:

- **HELD**: not cleared for redistribution; do not include in a public payload.
- **EXCLUDE**: expressly outside the approved reduced payload.
- **REBUILD**: create a new minimal replacement rather than reuse the current file.

### Entry point and application modules

| Path | Status | Finding / reason |
|---|---|---|
| `index.html` | EXCLUDE | Mixed inline code and data; approximately 1.3 MB; 289 external URL occurrences; not separable by copying. |
| `app/strategist.js` | HELD | Application logic, but consumes global quest/skill/state objects and renders game-specific labels and summaries. Owner declaration is not a file-level contribution or embedded-expression audit. |
| `app/coverage.js` | HELD | Application logic, but consumes numerous calendar/data globals and renders source-derived coverage descriptions and factual claims. |
| `app/social-progression.js` | HELD | Application logic is coupled to source-backed prompt/choice records and renders answer/condition wording. Cannot be included while answer and option wording remains uncleared. |
| `app/social-plan.js` | HELD | Application logic is coupled to Social Link, stat, level and source-reference data; renders progression labels and descriptions. |
| `lite.html` | EXCLUDE | Legacy page with outbound references to Megami Tensei Wiki, the fusion tool and RPG Site; not an approved fallback. |

The four `app/*.js` files had no literal external URLs or ES-module imports in the previously recorded static scan. That is not proof that they contain no adapted third-party code or embedded expressive material, nor does it clear their runtime data dependencies.

### All 24 local script references in the current shell

Every entry below is **HELD** from public use in its current form. The shell references these exact paths:

| Path | Status | Main reason |
|---|---|---|
| `data/daily-life.js` | HELD | Mixed quest names, instructions, descriptions, rewards, dates and source URLs; includes wording requiring record-level review. |
| `data/late-calendar.js` | HELD | Calendar/activity data with source provenance and mixed factual/expressive descriptions. |
| `data/calendar-date-universe.js` | HELD | Date/index data requires provenance and exact field review before reuse. |
| `data/early-calendar-research.js` | EXCLUDE | Research-oriented source material; not part of a reduced public runtime. |
| `data/late-calendar-research.js` | EXCLUDE | Research-oriented source material; not part of a reduced public runtime. |
| `data/social-progression.js` | HELD | Source-backed prompts, answer/option wording, branch conditions and third-party source references. |
| `data/expansion.js` | HELD | Mixed game-derived records; no exact record-level rights map completed. |
| `data/bathhouse.js` | HELD | Game-derived activity/record content not individually reviewed for public use. |
| `data/persona-index.js` | HELD | Persona records and source references; source URLs do not grant reuse rights. |
| `data/persona-skills.js` | HELD | Game-mechanics records and source provenance not cleared record by record. |
| `data/persona-fusion.js` | HELD | Fusion records and references to third-party tools; upstream software licensing does not clear game data. |
| `data/may-calendar.js` | HELD | Date/activity records require exact source, expression and field-level review. |
| `data/june-calendar.js` | HELD | Date/activity records require exact source, expression and field-level review. |
| `data/july-calendar.js` | HELD | Date/activity records require exact source, expression and field-level review. |
| `data/august-september-calendar.js` | HELD | Date/activity records require exact source, expression and field-level review. |
| `data/october-november-calendar.js` | HELD | Date/activity records require exact source, expression and field-level review; preserve the November fusion classification mismatch. |
| `data/october-13-category-month-closure-audit.js` | EXCLUDE | Research/audit material, not public runtime content. |
| `data/november-13-category-month-closure-audit.js` | EXCLUDE | Research/audit material, not public runtime content. |
| `data/december-13-category-month-closure-audit.js` | EXCLUDE | Research/audit material, not public runtime content; December remains closed. |
| `data/calendar-coverage-audit.js` | EXCLUDE | Research/coverage audit data, not needed in a reduced public runtime. |

This table is a path-level disposition only. No data record is declared cleared. In particular, the 376-record targeted wording queue is expressly non-exhaustive; completing that queue alone would not clear the other data modules.

### Offline shell, icons and external software

| Path / dependency | Status | Finding / required action |
|---|---|---|
| `sw.js` | REBUILD | Current cache includes the full 30-asset set, including held/excluded files and `lite.html`. A replacement worker must precache only the exact approved payload and use a fresh cache identifier. |
| `manifest.webmanifest` | HELD | Reusable only after its icon references and final public app identity/scope are checked against the reduced payload. |
| `icon-192.png`, `icon-512.png` | HELD | Asset authorship and third-party/publisher-asset provenance not verified in this pass. |
| Third-party runtime/development dependencies (30-entry inventory) | HELD | The existing inventory count is known, but exact package names, versions, bundled copies, licenses, notices and necessity were not reconciled to a new minimal build. No dependency is cleared by assumption. |
| External URL literals | EXCLUDE unless separately re-approved | A URL is a citation target, not a redistribution license. External-link presence must not be confused with permission to reproduce the linked site's text or compilation. |

## Rights and provenance blockers

1. **File-level authorship/contribution map:** owner confirmation is received, but no verified path-by-path contribution history or copied/adapted-code review has been completed for the four app modules or inline shell.
2. **Mixed factual/game-derived datasets:** no exact record/field map establishes source, license, allowed reuse and attribution for the calendar, quest, Persona, skill, fusion and progression records.
3. **Third-party guide and wiki expression:** no blanket permission exists for guide prose, exact dialogue, questions, options, answer wording, prompts, scene descriptions or expressive compilations. These are excluded, not paraphrased into replacement facts.
4. **Megami Tensei Wiki:** applicable CC BY-NC-SA 4.0 terms require exact contribution/source lineage and compliance analysis; this license does not cover official publisher assets.
5. **Fusion-tool upstream:** the Unlicense finding applies to that upstream software only, not automatically to its game data or other datasets.
6. **MTWildwood and other sources:** source URL literals do not establish terms, provenance, permission or the extent of copied expression.
7. **Assets and dependencies:** icon provenance and the complete 30-entry dependency/license/notice inventory remain unresolved.

## License treatment

Do not add an MIT license to the mixed repository or to any of the held files. Once a discrete set of original owner-controlled application files is verified, a scoped MIT license and copyright notice may accompany only that cleared code. Any compatible third-party software must retain its own required notices and license terms. No attribution statement should imply permission that has not been obtained.

## Exact payload and verification

- Public preview payload: **NOT BUILT**.
- Exact payload file manifest: **NOT DEFINED**.
- Exact payload SHA-256: **NOT APPLICABLE**.
- Candidate code commit: **NONE**.
- This assessment is documentation only; it does not change application code, data, tests, save key/schema, service worker, historical assertions or research records.
- Functional/mobile/spoiler/identity/save-format/offline/service-worker tests against a reduced payload: **NOT RUN**, because there is no cleared candidate to test.
- Existing historical QA is not a substitute. The current release record still reports 1,064/1,189 strict historical assertions with 125 failures; do not waive or rewrite these.
- Physical iPhone Safari: **NOT RUN**.
- No personal save was used; future candidate tests must use synthetic fixtures only.

## Required next clearance input

The smallest useful next step is not another broad scan or another owner-level license approval. It is a **recorded provenance/permission schedule for a narrowly selected factual dataset**: identify the exact calendar/date/activity fields and records intended for the preview, each source/revision and source family, the applicable license/terms, whether the field is independently factual or contains protected expression, and the attribution/redistribution conditions. Until that schedule exists, there is no useful Inaba Log content set to pair with a clean shell.

If the owner has original independent notes or direct game observations supporting a small factual starter dataset, those records can be identified as such and reviewed separately; do not upload personal saves or private research archives to public paths.

## Repository and release boundaries

- Working branch for this review: `work/rc4-approved-targeted-fixes`.
- Private main must remain `558f3ceeb3031d7d97f749870d57881f1d674ff3`.
- Production `smudge3000/p0gger0n1` main must remain `e9ffc645a2354d8e371a97c70135b649068906a5`.
- GitHub Pages only; no Netlify; no second repository.
- No production upload, deployment, merge, release declaration or PR was created.
- PR #87 remains untouched.
- April/May was not reopened; December was not reopened.
- November fusion source-owner/classification mismatch remains unresolved and unchanged.


## Targeted date-spine rights investigation update — 2026-12-11

The narrow investigation is recorded in full in [RC4_FIRST_DATASET_PROVENANCE_MANIFEST_2026-12-11.md](RC4_FIRST_DATASET_PROVENANCE_MANIFEST_2026-12-11.md), section 9.

**Decision: the 345-date calendar spine remains HELD.** The inspected Megami Tensei Wiki calendar revision (oldid=424605) is explicitly Japanese-guidebook-derived and warns about discrepancies/conditional availability. Its broad chronology and the existing English guide references corroborate the endpoints as secondary evidence, but do not provide an independent primary basis for the exact North American Switch calendar envelope. The other guide publishers' redistribution permissions remain undocumented; no permission request or grant was obtained.

The legal/provenance distinction is now explicit: Gregorian weekdays are mechanically derivable; ISO date labels are factual; the game-specific choice of endpoints/range is a factual selection currently traceable to a multi-source compilation; compilation selection/arrangement may be protected depending on applicable law and originality; guidebook annotations, expressive descriptions, schedule layout and availability matrices remain excluded. CC BY-NC-SA 4.0 is not MIT and is not a blanket permission for material the wiki contributors may not own. Creative Commons guidance distinguishes facts from protected compilation/database structure and describes attribution, noncommercial, share-alike and applicable database-right conditions. Canadian research-data guidance similarly distinguishes raw facts from potentially protected compilations. This is a practical clearance assessment, not legal advice or a jurisdiction-specific legal determination.

**Record disposition:** zero of 345 date records cleared; zero records partially cleared for shipment. Weekday mechanics are independently generable but do not create a useful Inaba Log date spine without a cleared game-specific envelope. No data file or runtime was implemented.

A generic user-selected-date planner remains a separate possible alternative only: no preloaded P4G date range, dates, events or game-specific labels. It must not be presented as an Inaba Log calendar. No implementation is authorized by this documentation update.

No gameplay research was reopened, no personal save was used, and no source disagreement or historical assertion was altered. RC4 remains PRIVATE HOLD. Production and private main remain outside the working branch; no PR, merge, deployment or publication occurred.
