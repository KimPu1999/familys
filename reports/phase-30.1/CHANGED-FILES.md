# Changed files

- `scripts/dev-fresh.mjs` — controlled `.next` recovery command.
- `scripts/serve-static.mjs` — static-export preview server used by `npm start`; avoids `next start` against an export-only build.
- `scripts/runtime-smoke.mjs` — all-generated-route HTTP smoke test.
- `package.json` — static preview `start`, `dev:fresh`, and `runtime:smoke` scripts.
- `docs/DEPLOYMENT.md` — documented the correct development and static-preview commands.
- Phase 30.0 yearbook route/data fixes and Studio revision/preview fixes remain in the working tree.
- `reports/phase-30.1/` — recovery evidence and release decision.

No source data, family media, IndexedDB data, or browser storage was deleted. The recovery command targets only the generated `.next` build cache before starting development.
