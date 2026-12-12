# Build verification

## Local result

`npm run verify:production` completed successfully before the final Phase 30 route fixes. The final build emitted 472 static routes and `npm run pwa:generate` emitted 1,272 static resources. `out/studio` is absent.

Warnings retained as warnings:

- Next.js inferred `/Users/kimpu` as workspace root because another lockfile exists at `/Users/kimpu/package-lock.json`.
- Next.js ESLint plugin was not detected in the existing ESLint configuration.

Neither warning caused a build failure. They should be resolved deliberately in a future maintenance change after confirming the parent lockfile is not needed.

## Local HTTP smoke evidence

The local Next development server returned 200 for representative family, gallery, yearbook, preservation, restore, encrypted-backup, and settings routes. `/` with a trailing slash returned 308 normalization before serving the homepage, consistent with `trailingSlash: true`.

This is not a browser E2E or deployment verification. Vercel headers and deep-link behavior on the real host remain unverified.
