# Phase 25 — Progressive Web App

Status: **PARTIAL / FOUNDATION COMPLETE**

Implemented a frontend-only PWA foundation for the static Next.js export: valid web manifest, branded PNG icons, one same-origin service worker, offline fallback routes, explicit public package registry, verified route downloads, offline library, storage manager, network diagnostics, install guidance, app/offline settings, version metadata, and build-time precache generation.

## Architecture

- Next.js App Router with `output: "export"` remains unchanged.
- `public/sw.js` is the single authoritative worker.
- Navigation uses bounded network-first fallback to `/offline/`.
- Hashed/static assets use cache-first; published page resources use bounded page caching; external/API/version requests are not cached.
- Private LocalStorage/IndexedDB data is outside worker-managed public caches.
- `scripts/generate-pwa.mjs` inspects the completed `out/` directory and emits `precache-manifest.json` and build version metadata.

## Verification

- `npx tsc --noEmit` — PASS
- `npm run lint` — PASS
- `npm run pwa:validate` — PASS
- `npm run build` — PASS; 407 static routes generated and PWA metadata emitted.
- Generated icon dimensions: 192, 512, maskable 192, maskable 512, Apple touch 180.

## Not tested / remaining

Physical Android/iOS/desktop installation, production HTTPS service-worker control, two-build update lifecycle, true browser offline E2E, audio range handling, IndexedDB package metadata migration, full bilingual copy coverage, Lighthouse/Core Web Vitals, Vercel deployment, and complete Phase 01–24 browser regression remain NOT TESTED or PARTIAL. The current Download Center verifies required route resources through Cache Storage; large media downloads remain opt-in and are not automatically included.
