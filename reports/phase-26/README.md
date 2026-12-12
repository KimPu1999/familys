# Phase 26 — Advanced Global Search

Status: **PARTIAL / SEARCH FOUNDATION COMPLETE**

Phase 26 consolidates the previous header search around a typed, published-only document model. It adds bilingual-aware NFC normalization, approved aliases and keywords, exact/title-prefix/substring scoring, conservative typo tolerance, filters for content type/year/language/media/offline availability, safe result excerpts and highlighting, optional browser-local history, saved search definitions, advanced search, offline search entry points, and a validated search-worker message protocol.

## Architecture

- `src/lib/search-engine.ts` is the authoritative canonical search adapter and ranking layer.
- `src/lib/search.ts` is a compatibility adapter for the existing header search dialog.
- `public/search-worker.js` defines `INIT`, `SEARCH`, `SUGGEST`, `GET_STATUS`, `INVALIDATE_INDEX`, and `DISPOSE` operations with request IDs and published-only filtering.
- Search history and saved searches store only query configuration in versioned LocalStorage keys.
- Search documents are derived from approved static records; private local manuscripts, recordings, capsules and drafts are excluded.
- `/search/offline` uses the Phase 25 offline eligibility flag and package registry.

## Routes

`/search`, `/search/advanced`, `/search/history`, `/search/saved`, `/search/collections`, `/search/offline`, `/search/help`, and `/settings/search` are statically generated.

## Verification

- `npx tsc --noEmit` — PASS
- `npm run lint` — PASS
- `npm run search:validate` — PASS
- `npm run search:audit` — PASS
- `npm run build` — PASS after Phase 26; 415 static routes generated and the search worker is present in the export.

## Remaining work

The full specification still needs a build-generated serialized/sharded index manifest, direct worker-backed UI execution with stale-request cancellation, complete transcript/chapter/annual segment adapters, IndexedDB search metadata, real relevance fixtures and measurements, full Myanmar segmentation evaluation, collection integration, browser offline tests, and Phase 01–25 regression evidence.
