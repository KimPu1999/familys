# Remaining issues

- Browser connector / physical-device E2E was unavailable, so console, hydration, accessibility, offline lifecycle, and button-by-button browser behavior remain not tested.
- Live Vercel/domain/TLS/header verification was not authorized or available.
- `npm audit` could not reach the registry.
- Phase 29 full ZIP media archive, complete source restore, and isolated disaster-recovery round-trip remain partial.
- The webpack cache warning can recur if multiple build/dev processes mutate `.next` concurrently. Stop development before building; use `npm run dev:fresh` for recovery.
