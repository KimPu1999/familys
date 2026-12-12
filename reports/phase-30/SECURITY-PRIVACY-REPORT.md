# Security and privacy report

## PASS locally

- No `dangerouslySetInnerHTML`, `eval`, or `new Function` in the Phase 30 source scan.
- Public indexing is opt-in.
- Workspace, Studio drafts, approvals, and preservation private scopes are not included in the static public dataset by design.
- Studio remains outside the Next.js route tree and `out/studio` is absent.
- Restore preview validates manifests without mutating live records.
- Encrypted backup uses Web Crypto AES-256-GCM and PBKDF2-HMAC-SHA-256; passwords are not persisted.

## Not verified

- Live Vercel headers, HTTPS, DNS, access protection, and preview deployment privacy.
- `npm audit` status because the npm registry endpoint was unreachable.
- Physical browser/device accessibility and offline security behavior.
- Human rights/consent review for real family material.

Noindex, robots, private GitHub visibility, or client-side UI hiding are not authentication. Public static files are public unless hosting-level protection is configured and verified.
