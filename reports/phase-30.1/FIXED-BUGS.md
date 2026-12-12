# Fixed bugs

| ID | Severity | Root cause | Fix | Evidence |
| --- | --- | --- | --- | --- |
| 30.1-001 | P1 | Build/cache deletion while dev server was active corrupted webpack references. | Added controlled `dev:fresh` cache recovery and documented the process rule. | Fresh server representative routes all 200; static crawl 471/471 |
| 30.1-002 | P2 | Yearbook aggregation used human display dates for events. | Use canonical ISO `startDate`. | `yearbook:validate`, build, route smoke |
| 30.1-003 | P2 | Studio preview/revision controls had no handlers. | Added preview and revision snapshot handlers. | `node --check studio/studio.js`, Studio audit |
