# Phase 21 — Family Voice Stories and Oral History

Status: PARTIAL / architecture and safe empty-state foundation complete.

Implemented: typed audio assets, voice stories, transcripts, timestamped segments, chapters, interviews, collections, local recordings, one global audio player provider, persistent mini-player behavior for published tracks, browser capability-aware recorder, IndexedDB database opening foundation, audio statistics, validation, library/search cards, recorder, interview guide, preservation guide, local listening pages, static voice routes, and privacy-first empty states.

The current repository contains no approved audio assets, voice stories, interviews, transcripts, or collections. No recordings or transcripts were fabricated. Consequently, dynamic published story/interview/collection routes are not generated until approved static records exist; this avoids unpublished slugs in the static export.

Verification:

- `npm run voices:validate` — structural PASS
- `npm run lint` — PASS
- `npx tsc --noEmit` — PASS
- `npm run build` — PASS; 242 static routes generated

Not yet tested: physical microphone hardware, browser E2E, actual audio playback, IndexedDB blob CRUD UI, transcript synchronization, waveform generation, PNG/export workflows, and production hosting range requests. These require authorized audio fixtures and browser/deployment verification.
