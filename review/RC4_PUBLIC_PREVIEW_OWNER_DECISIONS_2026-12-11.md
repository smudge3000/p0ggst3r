# RC4 public preview owner decisions and rights follow-up — 2026-12-11

**PRIVATE REVIEW ONLY — RC4 remains PRIVATE HOLD. No payload is approved for publication by this record.**

## Owner decisions received

The owner explicitly approved the following decisions in chat on 2026-12-11:

1. **Project-code ownership declaration:** owner confirms they own the original Inaba Log application code.
2. **Intended public license:** MIT License.
3. **Reduced-content beta scope:** approved in principle, including deliberate omissions from the full RC4 experience.
4. **Additional instructions:** none.
5. **Publication condition:** do not publish until the exact proposed payload passes the rights/provenance and other required safety checks.

This records the owner's declaration and intent. It is not independent verification of authorship, a legal opinion, or proof that every file or contribution in the candidate is owned by the owner.

## License scope and limits

The intended MIT license applies **only to original Inaba Log application code and other original project material that the owner has the right to license**. It must not be applied indiscriminately to the entire repository, mixed data modules, third-party contributions, game-derived material, assets, guide text, dialogue, or research.

Before a public package includes any code:
- map included files to authorship and contribution provenance;
- check for copied or adapted third-party code and its applicable license/notice obligations;
- separate original application code from embedded data/expression;
- include an MIT LICENSE and copyright notice only for the verified owner-controlled scope;
- retain all required third-party notices and exclude anything whose redistribution conditions cannot be met.

The owner's ownership declaration resolves the **owner-confirmation request** in the prior rights decision, but does not independently resolve file-level provenance or third-party rights.

## Approved reduced-beta direction

The owner approves the proposed reduced-content public beta, subject to exact file/record clearance. The approved direction is:

- retain independently authored application functionality where ownership and dependencies are cleared;
- retain neutral calendar/date/activity metadata where its provenance and public use are cleared;
- retain independently verified factual/mechanical fields only where the exact source, license and permitted use are documented;
- retain progress tracking and synthetic-save functionality without changing the save key or schema;
- preserve the existing seven-day spoiler boundary, identity/encounter safeguards, optional-activity metadata-only treatment, source/platform caveats, and visible incompleteness warnings;
- exclude exact dialogue, expressive guide prose, quoted questions/options/answers, scene descriptions, prompts, uncleared boss wording, private research, source archives, handoff material, raw QA, logs, personal notes, and historical preview files;
- do not infer or invent uncertain facts to fill omissions; label unavailable or unverified information as incomplete;
- do not modify the private research/history merely to make a reduced public package.

The approval is for this **scope direction**, not for any particular file, record, data collection, asset, dependency, build artifact, ZIP, commit or URL.

## Existing inventory findings and remaining rights work

The Batch 12 inventory remains a triage inventory, not a permission grant. It covers 379 paths:
- 37 paths held for exact-content and public-need review;
- 39 private research/QA/history paths excluded from a new public payload;
- 30 runtime paths held because no blanket clearance exists;
- 273 frozen historical preview files excluded from a new upload; no deletion from private or existing public history is authorized.

The recorded runtime dependency count is 30. Runtime paths requiring review include four application modules, mixed data/runtime files, `index.html`, `lite.html`, `manifest.webmanifest`, `sw.js`, and icon assets. The large HTML and mixed data modules must not be copied as a shortcut: embedded inline code and data need to be separated and reviewed.

The targeted expression queue has 376 records across five collections (119 school-answer, 160 Social Link progression-answer, 51 wording, 7 prompt-cue and 39 boss-data records). It is expressly non-exhaustive; the rest of the candidate data also requires review.

Outstanding third-party/source issues:
- Megami Tensei Wiki material: map actual use to exact page/revision/author and comply with applicable CC BY-NC-SA 4.0 conditions; official publisher assets are not covered by that license.
- Fusion-tool upstream Unlicense: applies to that upstream software only, not automatically to game data or other sources.
- MTWildwood and other source URL literals: URLs do not prove permission; verify terms, actual use, compilation/expression and provenance.
- GameFAQs, Steam and other written guides: no blanket permission established for guide prose, dialogue, option wording or expressive compilations.
- Publisher dialogue, artwork, icons and other official assets: no blanket permission established.
- Dependencies: inspect exact versions, license texts, notices, bundling and whether they are actually required by the proposed package.
- Source attribution: required where applicable but does not substitute for permission.

## Exact-payload gate — still blocked

No exact public payload has been selected, built, hashed or audited. Therefore:
- no file or record is cleared merely by this owner approval;
- no public ZIP, public branch commit, preview path or deployment is approved yet;
- no MIT LICENSE should be added to a broad mixed repository snapshot;
- no attribution notice should imply rights that have not been established.

Next work must define the smallest runtime needed for the approved reduced-beta functions, create a candidate in the private working branch only, inspect every included file and transitive dependency, map each included data field/record to provenance and permission, exclude uncleared content, prepare accurate scoped license/attribution notices, hash the exact payload, then repeat functional, spoiler, identity, save-format and service-worker checks against that exact payload. Any uncertainty means exclude or hold, not assume permission.

## Preserved release and research boundaries

- Keep the November fusion source-owner/classification mismatch unresolved exactly as documented in the RC4 readiness report. Do not align historical totals, rewrite assertions or invent provenance.
- April/May remains deferred; December remains closed.
- Do not alter historical tests or expected values.
- Preserve private research, historical files and existing public history; no deletion is authorized.
- No personal save is available or required now. Use synthetic saves only. If the owner later creates a personal save before a future production change, a private backup must be made before that change.
- The owner has authorized a public preview **only after** the exact payload passes clearance. This does not authorize production replacement, merging into production main, release declaration, or publication of uncleared material.
- GitHub Pages on the existing public repository only. Never Netlify; do not create another repository.

## Current gate disposition

| Gate | Status after owner decision |
|---|---|
| Owner project-code confirmation | Owner declaration received; file/contributor provenance still to verify |
| Intended project-code license | MIT selected for verified owner-controlled original code only; exact scope/notices pending |
| Reduced-beta scope approval | Approved in principle; exact payload and field-level omissions pending |
| Third-party rights/provenance | **BLOCKED** |
| Exact public payload and hashes | **NOT DEFINED** |
| Spoiler/identity/save/service-worker checks on exact reduced payload | **NOT RUN** |
| Physical iPhone Safari | **NOT RUN**; can occur only after an approved preview exists |
| Existing personal save backup | Not applicable to current no-save state; synthetic fixtures only |
| Production deployment/release | Not authorized |

**Decision:** continue private payload-scope engineering and rights review. Keep RC4 **PRIVATE HOLD**. Do not publish until every included item in the exact hashed payload is cleared and the required checks pass.


## Targeted static payload inspection — 2026-12-11

A read-only static scan was performed against the working-branch runtime files after recording the owner decisions. This was a triage scan, not a complete legal or expression audit.

- `index.html` is 1,300,264 bytes. It contains a single large inline application script of approximately 1.23 MB, a separate inline service-worker registration snippet, and 24 local script references under `data/` and `app/`. It is not a clean, separable shell: the inline script begins with embedded application state/data and includes source/provenance fields. It cannot be copied as a whole into a reduced public payload without full expression/data review.
- `index.html` contains 289 literal external URL occurrences, including 243 references to `persona.mtwildwood.net`, 45 to `megatenwiki.com`, and links to Neoseeker, GameFAQs, RPG Site, Gameriv, ArcanaFuse, Steam Community, Samurai Gamers, VelvetCalc, Push Square, PC Gamer and SlashGear. These are evidence of source dependence/citation targets, not proof of permission or proof that each cited page's expression is reproduced. They must be mapped to actual use before inclusion.
- `lite.html` is a separate legacy entry page with outbound links to Megami Tensei Wiki, the Aqiu384 fusion tool and RPG Site. It is not an approved fallback payload.
- The inspected data modules also contain source URLs: `data/persona-index.js` has 180 MTWildwood references; `data/daily-life.js` has references to RPG Site, GitHub, Gameriv, Astravoy, Megami Tensei Wiki and Final Weapon; `data/social-progression.js` has GameFAQs, RPG Site, ArcanaFuse, Megami Tensei Wiki, Neoseeker, Fandom, PlayStationTrophies, Persona4Revival, QuestCompendium and Last Word on Gaming references; calendar modules contain Neoseeker, GameFAQs, Megami Tensei Wiki and other source links; `data/persona-fusion.js` points to the pinned fusion tool and ArcanaFuse.
- The four inspected `app/*.js` modules contain no literal external URLs or ES module imports in the scanned source. That does not by itself establish authorship, license compatibility, or absence of embedded third-party expression.
- `manifest.webmanifest` and `sw.js` are local runtime files and need review as part of any exact payload. The service worker's cache list must be rebuilt for the reduced package rather than inherited blindly.
- The 30-entry dependency inventory and every actual runtime reference still need reconciliation against the proposed minimal build. The 24 local script references in the current shell are not a substitute for that complete dependency/cache audit.

### Static-scan conclusion

No current populated RC4 file is approved for direct copying into a public preview. The smallest viable path is a new, deliberately minimal public-preview package built privately from verified original application code, with independently reviewed/rewritten data and replacement or exclusion of uncleared assets. The exact package must then be hashed and audited. The static scan does not clear any of the above files or source-derived records.
