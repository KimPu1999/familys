# Local Content Studio

The Studio is intentionally separate from the public Next.js export. Start it on loopback with:

```bash
npm run studio:dev
```

Then open `http://127.0.0.1:4310/`. Drafts are stored in browser LocalStorage under the `family-studio:*` namespace. This is not an authenticated account and LocalStorage is not encrypted storage.

The Studio supports local draft creation, content types, validation assistance, privacy/approval workflow, local preview, and reference-only JSON export. It does not deploy, apply files, upload media, or claim publication success.

Run `npm run studio:validate` before review. `npm run content:apply <package.json>` performs a safe validation dry-run; source adapters are intentionally gated until a typed mapping is configured.
