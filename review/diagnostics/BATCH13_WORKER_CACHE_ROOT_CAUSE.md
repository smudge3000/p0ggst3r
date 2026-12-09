# Batch 13 worker-cache root-cause finding

**Status: root cause confirmed as private QA harness TLS trust configuration, not an application worker/cache defect.**

## Executive finding

The original private QA workflow generated a self-signed certificate directly for `127.0.0.1` and passed it to Playwright with `ignore_https_errors=True`. Chromium allowed the page to load, but did not treat the Service Worker script response as secure. The browser returned HTTP 200 for `sw.js` while reporting CDP `securityState: "insecure"`; Service Worker registration rejected with `SecurityError: An unknown error occurred when fetching the script.`

The same exact parent/candidate worker transition completed successfully once the diagnostic runner trusted a disposable local CA in Chromium's NSS certificate database and Playwright TLS verification was left enabled. CDP then reported `securityState: "secure"`, registration resolved, and the full upgrade/rollback test passed.

This isolates the Batch 13 worker-cache failure to the test harness's certificate trust setup. It does not identify an application worker or cache defect.

## Evidence chronology

- **Run #7 — 48417031819** (diagnostic commit `d7b604f`): registration rejected. `sw.js` returned 200 / JavaScript MIME type, TLS 1.3, but CDP reported `securityState: "insecure"`. No worker activated; cache assertion was not reached.
- **Run #8 — 48417991626** (commit `e8287d6`): initial trusted-CA setup attempt failed because the workflow shell line continuations were double-escaped. Browser test did not run.
- **Run #9 — 48418255714** (commit `952de32`): certificate creation and installation into the runner's OS trust store succeeded, but Chromium still rejected navigation with `net::ERR_CERT_AUTHORITY_INVALID`. This demonstrated that updating the OS trust store alone was insufficient for this Playwright Chromium environment.
- **Run #10 — 48418505834** (commit `e8fe35d`): imported the disposable CA into Chromium's NSS trust database using `certutil`, removed `ignore_https_errors=True`, and kept normal TLS verification enabled. **The full diagnostic passed.**

## Run #10 verified results

- Chromium accepted the TLS certificate. CDP response metadata reported issuer `Inaba Log Disposable QA Root CA`, TLS 1.3, and `securityState: "secure"`.
- `navigator.serviceWorker.register("./sw.js")` resolved; the worker reached `activated` and controlled the page.
- Parent release cache: exactly 30 expected assets, all hashes matched.
- Candidate release cache: exactly 30 expected assets, all hashes matched.
- Upgrade worker waited while the old client remained open; the existing client and synthetic save remained unchanged.
- After the old client closed naturally, the candidate worker activated and served the exact candidate assets.
- Synthetic save edits, an unknown future field, offline reload/navigation/reconnection, and an unrelated cache were preserved.
- Rollback to the parent release activated naturally and passed the same exact asset/cache checks.
- Final completed checks: 7; job conclusion: success.

Run link: https://github.com/smudge3000/inaba-log-private-review/actions/runs/48418505834

## Scope and limitations

The diagnostic used the immutable private candidate at `558f3ceeb3031d7d97f749870d57881f1d674ff3`, archived parent fixture, isolated loopback HTTPS origin, and synthetic localStorage only. No live site, real user save, production repository, deployment, or publication was accessed.

This closes the **Batch 13 worker-cache root-cause investigation**. It does not change the separate historical-strict failure from original QA run #1, and it is not an overall RC4 release approval.

## Protected references

- Private staging `main`: `558f3ceeb3031d7d97f749870d57881f1d674ff3` (unchanged)
- Public production `main`: `e9ffc645a2354d8e371a97c70135b649068906a5` (unchanged)
- Diagnostic branch at report creation: `e8fe35d017dea21c6bec0b1e76527b4a9efc66fb`

The diagnostic branch contains only diagnostic workflow/script material plus this findings report. No application files were changed.
