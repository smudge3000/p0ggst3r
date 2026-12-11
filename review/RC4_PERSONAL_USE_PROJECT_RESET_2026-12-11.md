# Inaba Log — personal-use project reset and acceptance plan
**Date:** 2026-12-11  
**Scope:** private engineering and QA only.

## Owner decision

Inaba Log is a personal Persona 4 Golden companion for the owner alone. There is no intention to launch a public product, commercial release, public beta or redistribution. Public-preview rights clearance, a proposed MIT license and a reduced public payload are not acceptance gates for this project.

This decision does not claim that private use removes copyright restrictions or grants redistribution rights. Preserve source credits and provenance, retain uncertainty and platform labels, and do not publish or redistribute the private candidate.

## Calendar decision

The 345-date P4G calendar envelope remains part of the private application:

- Start: 2011-04-11
- End: 2012-03-20
- Inclusive calendar labels: 345
- Segment sizes: 310 main-envelope dates, 1 story-transition date, 32 fixed time-skip dates, 1 packing date, 1 final playable date.

These labels must not be presented as 345 ordinary free-time days. The separate 306-date research/coverage universe, fixed and route-dependent skips, slot restrictions, story-occupied dates and source disagreements remain distinct. The app's date input and save validation already use the 2011-04-11 to 2012-03-20 bounds. A new research-integrity regression asserts the exact envelope and segment arithmetic; the browser runner checks it in both Chromium and WebKit.

The earlier date-spine rights hold remains in the historical public-preview assessment only. It does not justify replacing the P4G calendar with a generic date planner in this private app.

## Verified application checkpoint

- Private repository: `smudge3000/inaba-log-private-review`
- Working branch: `work/rc4-approved-targeted-fixes`
- Starting HEAD for this reset: `11c47beb40725a07877d709e36956c80bdfc9128`
- Application checkpoint: `c5da30e9858a21c9dabf78c8e82e9c176a3b3796`
- Exact successful QA: [Actions run #86](https://github.com/smudge3000/inaba-log-private-review/actions/runs/48810478423).

The application code was unchanged between the initial application checkpoint and the reset starting HEAD; intervening commits only added private review documents. The reset added an explicit 345-date calendar regression and updated the browser runner. Exact-head Actions run [#87](https://github.com/smudge3000/inaba-log-private-review/actions/runs/48832871276) passed focused regression checks and actual-origin Chromium/WebKit QA using synthetic fixtures. Both engines passed the 90 release contracts, 15 reconciliation checks, 35 exact reconciliation checks, 29 research-integrity checks (including the 345-date envelope and five segment arithmetic), and Batch 6–12 checks. Browser coverage included all 25 pages, five Persona tabs, 390px responsive layout, save upgrade/reload/rollback, import/export, malformed-save protection and spoiler safeguards. Chromium also passed HTTPS service-worker install/control and offline reload.

The Batch 13 worker-cache issue was a test-certificate trust problem, not an app defect. Corrected run [#10](https://github.com/smudge3000/inaba-log-private-review/actions/runs/48418505834) passed all seven worker-transition checks, exact 30/30 cache hashes, natural activation, offline behavior, synthetic-save preservation and rollback.

## Remaining genuine acceptance work

1. **DONE:** the explicit 345-date envelope regression passed in Chromium and WebKit on exact HEAD `c0be656002184ee37fb087cf46b499b6e06111c8` (Actions #87).
2. Arrange a private, authenticated way for the owner's iPhone to reach this exact private candidate, then complete physical Safari testing. Until then, iPhone Safari is **not verified**. Do not expose a public staging URL or use Netlify.
3. Keep the original historical smoke suite unchanged. The latest differential QA compared 1,028/1,189 baseline with 1,039/1,199 candidate; 160 historical assertions remain red. Four approved historical failures were fixed, ten focused assertions passed, and no unexpected new historical failures appeared. The historical suite is not green.
4. Address only actionable current gameplay/usability defects and specific unverified predicates. Do not reopen closed research months or repeat rights work for hypothetical public distribution.

## Save safety

The storage key remains `inaba-log-v01`. Synthetic tests preserve unknown fields and exercise reload, rollback, import/export and invalid-save handling. The owner has reported no current personal save, so there is no existing-save backup requirement now. Never create or request a personal save for QA.

## Repository boundaries

- Work only on `work/rc4-approved-targeted-fixes` in the private review repository.
- Private `main` and production `smudge3000/p0gger0n1` remain read-only.
- No public PR, merge, deployment, publication or release declaration.
- PR #87 remains untouched.
- GitHub Pages only if the owner later explicitly authorizes hosting; never Netlify.

