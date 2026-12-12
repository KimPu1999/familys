# Automated test results

- `npx tsc --noEmit` — PASS
- `npm run lint` — PASS
- `npm run verify:production` — PASS
- `npm run yearbook:validate` — PASS
- `npm run studio:validate` — PASS
- `npm run preservation:audit` — PASS
- `node --check studio/studio.js` — PASS
- `npm run phase30:audit` — PARTIAL by design; deployment/browser/npm audit are not tested
- `npm run runtime:smoke` against temporary static server — PASS, 471/471 routes
- Fresh dev representative HTTP smoke — PASS, all tested routes 200 except expected root 308 normalization

`npm audit` remains unverified because the npm registry endpoint returned DNS `ENOTFOUND`.
