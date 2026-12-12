# Phase 29 — Data Backup, Restore, Disaster Recovery & Preservation

## Status

`PARTIAL / PRESERVATION FOUNDATION COMPLETE`

The repository now has one typed preservation vocabulary and a public `/preservation` dashboard with backup selection, actual canonical inventory, structured manifest export, SHA-256 entry generation, optional Web Crypto encryption, genealogy exports, and non-destructive restore preview. It preserves Phase 28 origin separation: the public website cannot read the loopback Studio origin.

This is not a production GO for full multimedia disaster recovery. ZIP streaming, IndexedDB archive catalog persistence, full media-byte selection, complete schema migrations, source-file apply, conflict application, isolated restore drills, and browser E2E are not complete or not tested.

## Implemented

- Typed `BackupAdapter` registry and `BackupManifest` v1.
- Actual canonical counts from the existing data model and current-origin counts for workspace/Studio/configuration.
- Coverage states distinguish available, empty, origin-only, and unavailable sources.
- Safe relative path validation and duplicate path rejection.
- SHA-256 Web Crypto digest generation for structured manifest entries.
- AES-256-GCM with PBKDF2-HMAC-SHA-256, random salt/nonce, 600,000 iterations, password confirmation, and no password persistence.
- Family Tree canonical JSON, escaped SVG, and documented limited GEDCOM 7 mapping.
- JSON restore manifest validation and non-writing restore preview.
- Bilingual UI copy, responsive tables/cards, and theme-token reuse.
- Documentation for backup, restore, archive format, encryption, policy, and disaster recovery.

## Verification

| Check | Result |
| --- | --- |
| TypeScript | PASS |
| ESLint | PASS |
| Preservation audit | PASS |
| Public static build | PASS |
| Static routes | 450 generated during this build |
| Public `/preservation` routes | PASS |
| Studio leakage into `out/` | PASS: no `out/studio` directory |
| Browser encrypted round-trip | NOT TESTED |
| ZIP multimedia archive | NOT IMPLEMENTED |
| Full restore round-trip | NOT TESTED |
| Phase 01–28 browser regression | NOT TESTED in this phase |

## Important limitations

- The browser cannot read arbitrary filesystem paths or another origin’s storage.
- The current download is structured JSON, not a streaming ZIP containing original media bytes.
- Static sample media metadata does not prove original media availability.
- Catalog metadata does not prove an external file still exists.
- Restore preview does not mutate live data; destructive source restoration remains behind the explicit local workflow.
- GEDCOM output is a compatibility mapping. Canonical JSON remains authoritative and unsupported semantics are not invented.
- Private backups are not published, but browser-local data is not automatically encrypted at rest.

## Commands

```bash
npx tsc --noEmit
npm run lint
npm run preservation:audit
npm run build
```
