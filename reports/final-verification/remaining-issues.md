# Remaining issues and blockers

1. **P0 / deployment:** No authorized Vercel deployment or hosting-level access protection is verified.
2. **P0 / privacy:** Human approval for actual family names, media, relationships, and records is not present in the repository.
3. **P1 / dependency:** `npm audit --omit=dev --audit-level=high` could not reach the npm registry; vulnerability status is unknown.
4. **P1 / QA:** Browser, Lighthouse, real-device, screen-reader, and live HTTP-header testing are unavailable.
5. **P2 / content:** Some feature UI remains hard-coded English despite the structural bilingual provider.
6. **P2 / assets:** The legacy data source contains remote Unsplash sample URLs; current rendered cards use local tone panels, but sample data must be replaced before real publication.
