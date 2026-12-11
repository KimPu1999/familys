# Fixed issue evidence

| ID | Severity | Root cause | Correction | Verification |
| --- | --- | --- | --- | --- |
| P14-SEO-01 | P0 | Sitemap advertised pages with a fake origin while robots blocked everything. | Added centralized opt-in indexing, conditional canonical URLs, and published-content sitemap generation. | `npm run audit:seo`, `npm run build`; default output is privacy-first. |
| P13-NAV-01 | P1 | Tablet widths had neither desktop nav nor compact menu. | Changed compact header/menu threshold to `xl`. | `npm run responsive:audit`, build. |
| P15-CI-01 | P1 | No single release gate or CI workflow. | Added GitHub Actions, Node pinning, `verify:production`, route inventory, and deployment docs. | `npm ci`, `npm run verify:production`. |
| P14-AUDIT-01 | P2 | No repository-specific production/SEO/asset audit evidence. | Added executable audits and reports. | Audit commands pass. |
