# Family backup guide

Phase 29 adds a single preservation vocabulary for canonical records, browser-local workspace data, Local Content Studio data, derived indexes, and unavailable original media.

## What the browser can see

The public site can export the canonical static records bundled in `src/lib/data.ts` and data stored in the current public origin. It cannot read arbitrary filesystem paths, another origin's LocalStorage/IndexedDB, or original files that the user has not selected. Studio data remains on its loopback origin and must be exported there explicitly.

Use `/preservation/backup/create` to select scopes. The download currently is a validated structured JSON checkpoint, not a ZIP multimedia archive. Missing original bytes are reported in the manifest rather than replaced with thumbnails.

## Integrity and encryption

Manifest payloads use SHA-256 entries. SHA-256 does not prove authorship or external retention. Optional password export uses Web Crypto AES-256-GCM with PBKDF2-HMAC-SHA-256, a random salt, a unique random nonce, and 600,000 iterations. Passwords and derived keys are never persisted. A forgotten password cannot be recovered by this frontend.

## 3-2-1 practice

Keep at least three copies, on at least two storage types, with at least one off-site copy. The app does not upload, retain, or verify an external copy. A catalog entry is evidence of local metadata only, not proof that a downloaded file still exists.

## Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run preservation:audit
```
