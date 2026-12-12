# Private cross-device companion-save sync — design checkpoint

Requested by owner 2026-12-12. Proposed provider: Supabase Auth + PostgreSQL. GitHub Pages remains the frontend, current URL unchanged. This is a design and migration draft, not a configured backend or an active sync implementation.

## Provisioning prerequisite

The owner must explicitly connect or create a Supabase project. Use a free project if available; do not select a paid plan without consent. Free projects can pause after inactivity. Use the project URL and browser publishable key only; never ship service-role/secret keys, passwords, refresh tokens, database credentials, owner email/UUID or actual save content in this repository. Configure a single owner account, disable open registration after provisioning, and restrict auth redirects to the exact production origin/path. Prefer an established auth client, pinned and locally hosted for offline compatibility, rather than custom token handling. Determine supported login method after project setup. The application must not contact a backend until explicitly enabled and authenticated by the owner.

## Persistence contract

- The existing local JSON object at inaba-log-v01 is the canonical offline working copy. Preserve unknown extension fields. Sync only companion progress, not the console game's actual save files.
- Store one owner-authorized cloud snapshot plus monotonic integer revision. The draft migration uses authenticated per-user RLS, column-scoped updates and atomic compare-and-set RPC. Revoke direct writes so clients cannot bypass revision checks. No anonymous data access.
- On initial connection show explicit upload-local vs download-cloud selection where both exist. Never choose the winner by timestamp or empty defaults. Require a backup before replacing divergent local progress.
- After matching both copies, retain a device-local baseline revision and exact canonical snapshot/hash separately from existing save schema. Pull when opening or regaining focus/connectivity; debounce writes only after successful local persistence. Poll while foregrounded if appropriate; no requirement for an always-on worker. Compare local and remote to baseline; if both changed, stop and offer explicit conflict resolution with both recoverable versions. No automatic merging of nested progress, date/rank or journal data.
- Before applying a remote snapshot, run checkedSave and persist successfully before replacing visible state. Use existing protected-save rules. Do not upload invalid raw bytes, temporary default saves or session-only changes automatically. Reset/import/undo require the same conflict checks. Auth expiration, network errors and backend pauses must leave local progress usable and visible.
- Keep sync metadata separate from existing JSON export. Sign out must stop network operations, clear session credentials through the auth client and preserve local progress. No background sync promise while app is closed. Use same account across devices.
- UI: My save shows sign-in, last confirmed revision, offline/unsynced/conflict states, manual Sync now, explicit conflict recovery, sign out and backup controls. Never claim synced without a successful read/write confirmation.

## Test gates before enabling

1. Unauthenticated, wrong-account, and revoked session requests cannot access owner data. Verify grants and RLS on real backend with synthetic accounts only; do not expose owner identifiers.
2. Atomic revision tests: concurrent writers, initial insert race, stale updates, malformed payload, wrong revision, lost response retry; all conflicting copies remain recoverable.
3. Offline edits and reconnect; two independent browser contexts; first-device upload and second-device download; both-device edits; reload; sign out; session refresh; corrupt cloud/local data; no silent overwrite and no unexpected save writes.
4. Existing RC5 browser and historical suites remain unchanged except additive tests; verify actual HTTPS and physical iPhone Safari. Cache includes any new pinned assets, never API responses or tokens.
5. No production enablement until backend security and end-to-end sync checks pass. Maintain the original local-only workflow if cloud is unavailable.

## References

- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/getting-started/api-keys
- https://supabase.com/docs/guides/auth/general-configuration
- https://supabase.com/docs/guides/platform/free-project-pausing
