# Batch 13 historical-strict triage — private

**Scope:** diagnostic only. This report does not change the application, the historical test, or any assertion.

## Result reproduced

Original private exact-candidate QA run #1:
- Run: https://github.com/smudge3000/inaba-log-private-review/actions/runs/48405196562
- Workflow run ID: `48405196562`
- Checked-out commit: `558f3ceeb3031d7d97f749870d57881f1d674ff3` (protected private `main`)
- Job: `historical-strict` (job ID `148665451547`)
- Command: `node tests/smoke.cjs`
- Outcome: **1,028 / 1,189 assertions passed; 161 failed.**
- The workflow preserves the failing exit code; this was not a swallowed or allowed failure.
- The staging verifier passed before the test ran.
- Test file at the checked-out commit: `tests/smoke.cjs`, blob SHA `241974eed1a3a09b7cf1010dcb503bf23491f2ec`.

## Classification

**This is a reproduced inherited baseline, not a new Batch 13 regression.**

The Batch 12 spoiler-free status records that the historical suite had the exact same 161 failing assertion names as its parent, with no new or fixed historical failures in that batch. The Batch 12 release decision explicitly expected `node tests/smoke.cjs` to return 1,028/1,189 with 161 failures, and said to preserve the test and raw output. The original strict test was among the unchanged candidate files carried into this staging snapshot.

The original 124-case inherited review queue had 85 current replacement contracts verified, 37 superseded premises, and two original assertions now passing, with no open dispositions in that *specific queue*. This must not be misread as all 1,189 historical assertions passing. Batch 12 also explicitly leaves later mixed predicates with unverified components open. Those mixed predicates require separate evidence-based triage; this run alone does not resolve them.

## Separation from the worker-cache failure

The `historical-strict` job ran `tests/smoke.cjs` and failed independently of the `worker-transition` job. The latter's initial failure was traced to Chromium rejecting the untrusted self-signed test certificate. Corrected worker diagnostic run #10 (Actions run `48418505834`) passed with a trusted disposable CA and strict TLS. That worker-harness finding does not explain or change the 161 historical smoke assertions.

## What is and is not established

Established:
1. The historical-strict failure reproduces on the exact protected candidate commit.
2. Its count matches the documented Batch 12 baseline.
3. The failure is independent of the worker-cache certificate issue.
4. The candidate and historical test were not changed by the Batch 13 worker diagnostic work.

Not established:
1. That all 161 historical failures are harmless or obsolete.
2. That every mixed historical predicate has been replaced by a current equivalent.
3. That the historical suite should be weakened, deleted, or made green by changing expected values.
4. That RC4 is approved for release. The private release gates remain on HOLD for independent browser, rights, and exact-public-payload review.

## Next diagnostic step

If further work is authorized, enumerate the 161 historical failures against the preserved Batch 11/12 adjudication records and identify only mixed predicates whose current behavior remains unverified. For each, record the original assertion, current replacement evidence (if any), and unresolved component. Do not alter `tests/smoke.cjs`, application code, expected values, or release scope as part of that triage.

## Protected boundaries

- Private staging `main` remains `558f3ceeb3031d7d97f749870d57881f1d674ff3`.
- Public production `main` remains `e9ffc645a2354d8e371a97c70135b649068906a5`.
- Diagnostic branch only: `diagnostics/batch13-worker-cache-mismatch`.
- No application files, production files, merges, deployments, publication, Pages changes, live saves, or personal saves were touched.
