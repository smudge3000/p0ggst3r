# RC4 owner/device follow-up — 2026-12-11

**Private review only. RC4 remains HOLD.**

## Owner confirmation: no existing save

The owner confirms they currently have no Inaba Log save. Therefore there is no existing personal save to export or back up at this time. Gate 4 is **not applicable to the current empty-save state**, rather than failed. Do not create, inspect, request, or upload a personal save for this QA. If the owner begins a new playthrough or creates progress before any future production change, export and safely retain that save before the change. Synthetic QA fixtures remain separate.

## iPhone availability and candidate access

The owner has a physical iPhone available for Safari validation. The current RC4 QA workflow does not provide a device-accessible private candidate preview: its actual-origin browser tests create a disposable HTTPS server bound to loopback on a short-lived GitHub Actions runner, then test Chromium and WebKit there. That loopback origin cannot be opened from the owner's iPhone.

Do not substitute the public production Pages URL: it serves the older public production commit, not this private RC4 candidate. Do not create a public staging URL, publish a preview, or deploy to Netlify. No physical-device test is claimed yet.

**Next prerequisite:** establish an owner-approved, temporary, authenticated/private way for the iPhone to reach the exact private candidate without changing either main branch or making the candidate public. Once such access exists, record device model, iOS version and Safari version, then test:
- initial load, refresh, back/forward navigation and responsive layout;
- Daily Plan/datebook, current-day details and seven-day/eight-day spoiler boundary;
- optional homework/evening/day-off content remains metadata-only;
- Social Links and Persona navigation/tabs;
- synthetic-only save create/export/import/reload/rollback; never use a personal save;
- service-worker install/update, offline reload and recovery;
- touch targets, sticky/fixed controls, text clipping, scroll behavior and any Safari-specific errors.

A failed or unavailable check must be recorded as such, not silently marked passed.

## Unchanged boundaries

- No application files or tests changed.
- No public payload was created or approved.
- November fusion source-owner/classification mismatch remains unresolved and documented in `review/RC4_RELEASE_READINESS_GATES_2026-12-11.md`.
- Do not alter historical assertions/expected values, manufacture provenance, or reopen April/May or December.
- Private working branch only. No merge, deployment, publication, Netlify or release authorization.
