# Our Family

A frontend-only family website foundation built with Next.js App Router, TypeScript, Tailwind CSS, Motion-ready design primitives, Lucide icons, and `next-themes`.

## Run locally

```bash
npm install
npm run dev
```

The site is configured for static export with `npm run build`. Replace the fictional sample content in `src/lib/data.ts` and branding in `src/lib/config.ts`.

## Voice stories and oral history

Phase 21 provides a privacy-first audio heritage foundation at `/voices`. Published audio requires static `AudioAsset`, `VoiceStory`, rights, consent, and reviewed transcript records in `src/lib/data.ts`; no recordings are fabricated. The browser-local recorder requests microphone access only after user action and stores local audio in IndexedDB when the browser supports it. Run `npm run voices:validate` before adding approved records. Local recordings are not uploaded or published automatically.

## Time capsules and future letters

Phase 22 provides a privacy-first time-capsule foundation at `/time-capsule`. Published capsules require approved static records; local drafts and letters remain browser-local. Client-side opening dates are editorial guidance, not secure time locks. Run `npm run capsules:validate` before adding approved capsule data. Metadata JSON export does not include media blobs.

## Universal family books

Phase 23 provides a shared book architecture at `/books` with fifteen templates, local draft creation, cover/layout/typography/print studios, canonical content references, browser-native printing, and privacy-safe local book storage foundations. Run `npm run books:validate` before adding approved published book definitions. Browser print/PDF output varies by browser, OS, fonts, and printer settings.

To preview the production export locally:

```bash
npm run build
npx serve out
```

Use `npm run dev` for development. Because this project uses `output: "export"`, do not use `npm start` to preview the exported site.

Family content is public static content when deployed. LocalStorage stores only non-sensitive display preferences; it is not a security boundary. Keep private information and photographs out of the repository unless hosting-level access controls are in place.

## Localization

The site supports English (`en` / `en-US`) and Myanmar (`mm` / `my-MM`) through the single `LanguageProvider` in `src/app/providers.tsx`. The selected language is stored in the versioned `family-language:v1` LocalStorage key, and the provider updates the document language without changing the current route or page state.

Shared UI translations live in `src/lib/i18n.ts`. Use the typed `t()` function from `useLanguage()` for interface copy, `formatDate()` for date-only family records, `formatNumber()` for display values, and `normalizeSearchText()` for bilingual search. Missing family-content translations fall back to the authorized source text; they are not fabricated.

Run localization checks with:

```bash
npm run i18n:validate
npm run i18n:audit
```

The structural report is written to `reports/translation-coverage.json`. The current routing strategy keeps stable non-prefixed URLs and applies language client-side, so language-specific SEO indexing is intentionally limited. Myanmar UI uses Unicode text, `my-MM` formatting, and language-aware typography tokens; no runtime translation service is used.

## Appearance

Appearance state is centralized in `AppearanceProvider` and persisted under `family-appearance:v1`. `next-themes` remains the single source of truth for light, dark, and system resolution; semantic CSS variables are updated for the selected preset and resolved mode. The default Forest Heritage preset is joined by Ocean Breeze, Rose Garden, Golden Sunset, Lavender Dreams, Classic Minimal, Earth and Nature, and Midnight Luxury.

Appearance preferences include safe custom accents, typography scale, layout density, content width, radius, shadows, motion, high contrast, and link underlines. Import/export is browser-local JSON and excludes family content, bookmarks, history, wishlists, and checklists. Existing `family-font-size` and `family-motion` values are migrated on first load without clearing unrelated LocalStorage data.

Run the appearance audit with:

```bash
npm run theme:validate
npm run theme:audit
```

The structural token report is written to `reports/theme-audit.json`. Contrast helpers are available in `src/lib/appearance.ts`; automated reports are structural checks and do not replace manual WCAG review of every rendered route.

## Responsive UI

The site uses a mobile-first layout strategy with shared container widths, fluid heading adjustments, safe-area padding, responsive media defaults, and compact tablet navigation below `xl`. The mobile drawer remains the single navigation surface; no duplicate mobile website is rendered. Dense controls such as calendars, trees, galleries, and maps may use intentional internal scrolling rather than document-wide overflow suppression.

Run the static responsive audit with:

```bash
npm run responsive:audit
```

It writes `reports/responsive-audit.json` for the supported viewport matrix. Browser screenshots, device-specific Safari checks, and visual regression baselines require browser automation and are reported separately when available.

## Production release

Phase 15 uses Node 22/npm 10, `npm ci`, GitHub Actions, and Vercel static output. Run the complete local release gate with:

```bash
npm run verify:production
```

Deployment instructions are in `docs/DEPLOYMENT.md`; content approval and privacy rules are in `docs/CONTENT-GUIDE.md` and `docs/PRIVACY.md`; backup and rollback procedures are in `docs/BACKUP.md` and `docs/ROLLBACK.md`. The current release candidate is intentionally privacy-first and remains deployment NO-GO until real Vercel protection, domain/HTTPS, dependency audit, browser verification, and human family-content approval are completed.

## Progressive Web App / Offline

Phase 25 adds the static PWA foundation: `/install`, `/offline`, `/offline/downloads`, `/offline/library`, `/offline/storage`, `/offline/network`, `/settings/offline`, and `/settings/app`. The web manifest, branded icons, version metadata, and one scoped service worker are emitted with the static export. Offline downloads are explicit and limited to approved public package resources; LocalStorage/IndexedDB drafts, recordings, capsules, manuscripts, and yearbook drafts remain outside public worker caches.

Run the PWA checks with:

```bash
npm run pwa:validate
npm run pwa:audit
```

`npm run build` generates `out/precache-manifest.json` after inspecting the actual export. Physical-device installation, production HTTPS control, browser offline E2E, and Vercel deployment still require separate verification; see `reports/phase-25/README.md`.

## Personal organizer

Phase 27 adds the browser-local Unified Workspace at `/workspace`, including favorites, bookmarks, collections, private notes, reading and media queues, recent references, tasks, Kanban, goals, saved-search references, offline shortcuts, and reference-only JSON backup/import. Run `npm run workspace:validate` or `npm run workspace:audit`; see `reports/phase-27/README.md` for implemented scope and remaining limitations.

## Local Content Studio

Phase 28 adds an isolated loopback-only Content Studio outside the public Next.js route tree. Start it with `npm run studio:dev`, validate it with `npm run studio:validate`, and use `npm run content:apply <package.json>` for a safe publication-package dry run. Studio drafts, media and approval metadata are not public website content; see `STUDIO-GUIDE.md` and `reports/phase-28/README.md`.

## Digital preservation

Phase 29 adds `/preservation` with a typed backup adapter registry, actual canonical/current-origin inventory, structured manifest export, SHA-256 integrity entries, optional Web Crypto encryption, genealogy JSON/SVG/GEDCOM exports, and non-destructive restore preview. Read [BACKUP-GUIDE.md](./BACKUP-GUIDE.md), [RESTORE-GUIDE.md](./RESTORE-GUIDE.md), and the [Phase 29 report](./reports/phase-29/README.md) for supported scopes and limitations.

## Advanced search

Phase 26 provides a shared published-content search engine at `/search`, with advanced filters, bilingual-aware normalization, approved aliases, safe excerpts, optional local history, saved search definitions, and an offline-eligible search scope. The existing header search uses the same compatibility layer. Run `npm run search:validate` or `npm run search:audit`; implementation status and remaining worker/index work are recorded in `reports/phase-26/README.md`.
