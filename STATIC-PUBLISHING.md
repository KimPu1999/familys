# Static publishing boundary

The public site is built with `next build` and `output: "export"`. `studio/` is served only by `npm run studio:dev` and is not imported by the Next.js app, so it is absent from `out/`. The current `content:apply` command validates package structure and reports a dry-run; it does not write project files or deploy.
