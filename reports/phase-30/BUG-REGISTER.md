# Phase 30 bug register

| Bug | Severity | Area | Reproduction / root cause | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| BUG-30-001 | P2 | Yearbook events | Open a yearbook events page for records whose display date is `June 15, 2026`; annual aggregation inspected only the display string for a leading year. | Use canonical `startDate` first in `annualYears`, `annualStatistics`, and `annualTimeline`. | FIXED; `yearbook:validate`, TypeScript, lint, build pass |
| BUG-30-002 | P2 | Local Studio | Open a draft editor; Preview and Save revision controls had no handlers. | Added local preview handler and revision snapshot/hash handler; invalidate prior approvals on revision. | FIXED; `node --check studio/studio.js`, Studio audit pass |
| BUG-30-003 | P1 | Production verification | Live deployment, Vercel headers, domain/TLS, and access controls cannot be verified from this workspace. | No code workaround; release remains blocked and documented. | OPEN / ENVIRONMENT |
| BUG-30-004 | P1 | Dependency security | `npm audit` could not reach npm registry due DNS failure. | No blind upgrade; keep lockfile unchanged and require rerun in networked CI. | OPEN / ENVIRONMENT |
| BUG-30-005 | P1 | Preservation recovery | Full ZIP media archive, complete source apply, and isolated restore round-trip are not implemented/tested. | Preserve truthful partial status; keep restore preview non-destructive. | OPEN / FEATURE GAP |

No P0 data-loss, private-output, or broken-static-build bug was reproduced in this run. This statement is limited to the executed local checks; it is not a security certification.
