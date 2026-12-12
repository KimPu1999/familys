# Phase 30.1 root-cause report

## Reproduced failure

The stale development server produced HTTP 500 responses on detail routes with errors such as:

```text
Cannot find module './vendor-chunks/next-themes.js'
ENOENT: no such file or directory, stat '.next/cache/webpack/client-development/0.pack.gz'
Failed to read source code from src/lib/search.ts
```

## Root cause

The `.next` directory was removed/rebuilt while a Next development server was still running and compiling routes. The running server retained webpack module/cache references while the build process removed or replaced those files. This created a corrupted/inconsistent development cache, not a missing `src/lib/search.ts` source file or a missing `next-themes` dependency.

The source file exists, `next-themes` is present in the lockfile/node_modules, TypeScript passes, and a fresh development server compiles the affected routes successfully.

## Recovery

Use:

```bash
npm run dev:fresh -- --hostname 127.0.0.1 --port 3000
```

`dev:fresh` removes only the project `.next` cache before starting a new server. Do not run `npm run build` or manually remove `.next` while a development server is running. Stop the server first, then build.
