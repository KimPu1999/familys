# Internal Server Error fixes

- Added `scripts/dev-fresh.mjs` and `npm run dev:fresh` for controlled cache recovery.
- Replaced `next start` with a local static-export server for `npm start`; this project uses `output: "export"` and must serve `out/`, not expect `.next/server/app/page.js`.
- Added `scripts/runtime-smoke.mjs` and `npm run runtime:smoke` for sequential HTTP verification of every generated route.
- Confirmed representative fresh-dev responses: homepage normalization 308, all tested content/detail/preservation routes 200.
- Confirmed static output crawl: 471 generated `index.html` routes, 0 failures.
- Confirmed clean production build: 472 HTML files and 1,272 PWA resources.
- No source import, provider, TypeScript, or canonical data error was reproduced after a clean server start.
