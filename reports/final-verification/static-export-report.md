# Static export report

- `next.config.ts`: `output: "export"`, `images.unoptimized`, trailing slash enabled.
- `npm run build`: PASS.
- Generated routes: 102 according to the Next.js build output.
- Static output: `out/` generated and inspected by `audit:production`.
- Custom not-found output: generated.
- Robots output: privacy-first `Disallow: /` by default.
- Sitemap output: empty unless real origin and explicit indexing flag are configured.
- No runtime content API or backend dependency detected by repository architecture checks.
