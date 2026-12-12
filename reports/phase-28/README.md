# Phase 28 — Local Content Studio

Status: **PARTIAL / LOCAL STUDIO FOUNDATION COMPLETE**

Implemented an isolated loopback-only `studio/` application with a typed shared draft/approval/export schema, local draft editor, content registry, validation center, local preview, privacy/approval assistance, reference-only export history, JSON import, and safe source-apply dry-run command. The Studio is not part of the public Next.js route tree or PWA package.

## Commands

- `npm run studio:dev` — serve Studio on `127.0.0.1:4310`.
- `npm run studio:validate` — verify Studio files and isolation assumptions.
- `npm run content:apply <package.json>` — validate a package without writing files.
- `npm run build` — build only the public static website.

## Verification

- `npx tsc --noEmit` — PASS
- `npm run lint` — PASS
- `npm run studio:validate` — PASS
- `npm run build` — PASS; public static export generated 432 routes and `out/studio` is absent.

## Remaining work

The full specification still needs IndexedDB draft/media storage, complete domain-specific editors, real media processing/checksums, revision comparison/restore, full dataset baseline import, typed source adapters, ZIP archive validation, actual source apply with conflict protection, public search/PWA regeneration from approved exports, complete translations, and browser round-trip testing.
