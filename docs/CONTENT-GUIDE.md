# Content guide

All public content is static and canonical in `src/lib/data.ts` and related typed modules. Add only authorized records and local approved derivatives under `public/`. Keep private originals, source scans, addresses, contact details, sensitive child information, and confidential correspondence outside the repository and deployment inputs.

Workflow: edit typed data → add approved assets → run `npm run verify:production` → inspect `out/` and a protected preview → obtain family publication approval → merge to `main`.

Published records must have stable IDs/slugs, valid references, safe dates, approved authorship, and `published: true`. Sample records must remain clearly labeled as fictional or illustrative. Do not infer genealogy, authorship, permission, or historical facts from names or media.
