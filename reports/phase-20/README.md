# Phase 20 — Memorial and Remembrance

Status: PARTIAL / foundation complete.

Implemented: typed memorial profiles, explicit publication approval checks, privacy-safe empty-state data, memorial homepage and directory routes, tribute/anniversary/garden/candle/flower/message/book/collection shells, browser-local remembrance keys, validation utility, bilingual flower labels, static export compatibility, and production build verification.

The current repository contains no explicitly approved deceased family member. Therefore no memorial profile, memorial slug, tribute story, anniversary, collection, or dynamic memorial detail route is generated. This is intentional and prevents invented deceased status or sensitive publication.

Verification:

- `npm run memorial:validate` — structural PASS
- `npm run lint` — PASS
- `npx tsc --noEmit` — PASS
- `npm run build` — PASS; 226 static routes generated

Not yet tested: browser E2E, PNG card export, real print pagination, import/export UI, and production Vercel deployment. These require approved memorial fixtures and browser/deployment verification.
