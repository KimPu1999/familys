# Deployment guide

## Local release candidate

Use Node 22 and npm 10 (`.nvmrc` and `.node-version` are committed):

```bash
npm ci
npm run verify:production
npx serve out
```

The static export is written to `out/`. `next.config.ts` uses `output: "export"`, `images.unoptimized`, and trailing slashes. Do not use `next export`; `next build` creates the export with the installed Next.js version.

For development, use `npm run dev` (or `npm run dev:fresh` after a cache failure). `npm start` serves the generated `out/` directory as a local static preview; it must be run after `npm run build`. Do not use `next start` directly for this release candidate because the app is a static export.

## Vercel

Recommended project settings:

- Framework preset: Next.js
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `out`
- Node.js: 22.x

Vercel can use Git integration for previews and production. This repository does not contain Vercel credentials and no deployment was performed during Phase 15. Configure Production Protection and Preview Protection in the Vercel dashboard before exposing family content.

Set `NEXT_PUBLIC_SITE_URL` only to the real canonical HTTPS origin. Set `NEXT_PUBLIC_PUBLIC_INDEXING=true` only after publication approval and access protection decisions are complete. Public `NEXT_PUBLIC_*` values are embedded into the client bundle; never put secrets there.

## Domain and HTTPS

Choose the canonical apex or `www` domain in Vercel, then use only the DNS records shown by the project dashboard. Preserve existing MX, SPF, DKIM, and DMARC records. Verify DNS, TLS, redirects, mixed content, canonical metadata, and response headers after the actual domain is connected. No DNS or domain changes were made here.

## CI/CD

`.github/workflows/ci.yml` runs on pull requests, `main`, `develop`, and manual dispatch. It uses least-privilege read-only contents access and runs `npm ci` plus `npm run verify:production`. Configure branch protection manually in GitHub; it is not claimed as enabled by this repository.

## Preview and release flow

Use feature/fix branches → pull request → CI → approved merge to `main` → Vercel preview review → approved production promotion. Keep previews protected. Review the publication checklist in `docs/PRIVACY.md` before the first public release.
