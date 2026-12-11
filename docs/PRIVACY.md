# Privacy and publication policy

This is a frontend-only static site. Static HTML, JavaScript bundles, and public assets are not access control. LocalStorage is browser-specific and not encrypted. Robots and noindex directives reduce indexing but do not prevent direct access.

Before publication, approve family names, relationships, photographs, videos, birthdays, locations, travel records, letters, reflections, and any child-related content. Keep private source records outside `src/lib/data.ts`, `public/`, Git, CI artifacts, and preview deployments.

The default policy is privacy-first: indexing is disabled, and the sitemap is empty unless both a real `NEXT_PUBLIC_SITE_URL` and explicit `NEXT_PUBLIC_PUBLIC_INDEXING=true` are configured. Private family sites require hosting-level protection (for example, protected Vercel deployments) verified in an unauthenticated browser session.
