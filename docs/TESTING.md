# Testing and verification

## Complete local gate

```bash
npm ci
npm run verify:production
```

The gate runs ESLint, TypeScript, translation, theme, responsive, content, SEO, asset, production, link, privacy, performance, build, and route-inventory checks.

## Additional commands

```bash
npm run audit:seo
npm run audit:assets
npm run audit:content
npm run audit:links
npm run audit:privacy
npm run audit:performance
npm run route:inventory
```

The repository does not currently include a browser E2E, visual-regression, Lighthouse, or automated screen-reader runner. Those checks are intentionally reported as NOT TESTED rather than represented by fake passing scripts. Run them against a protected preview before release.

## Static serving

After `npm run build`, serve `out/` with an appropriate static server and verify direct routes, refresh, assets, the custom 404, and browser interactions. Vercel routing and headers still require deployment verification.
