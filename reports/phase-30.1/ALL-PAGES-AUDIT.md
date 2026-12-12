# All-pages audit

## Static output

`runtime:smoke` was run against a temporary local static server using the actual `out/` directory:

```json
{
  "checked": 471,
  "failures": [],
  "status": "PASS"
}
```

## Fresh development server

Sequential representative checks returned:

- 308 for `/` with a trailing slash, due to the configured `trailingSlash: true` normalization.
- 200 for About, Family, member detail, Family Tree, Gallery detail, Memory detail, Event detail, Travel detail, Recipe detail, Dashboard, Biography detail, Museum detail, Achievements, Voices, Time Capsule, Books, Yearbook events, Search, Workspace, Preservation, encrypted backup, restore preview, and Backup Settings.

The earlier 500s were observed only on the stale server during the cache race. A fresh server returned 200 for those same representative routes.
