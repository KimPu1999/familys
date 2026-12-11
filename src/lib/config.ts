export const siteConfig = {
  name: "Our Family", familyName: "The Willow Family", tagline: "Rooted in love. Growing together.",
  description: "A quiet digital home for family stories, shared memories, and the traditions that bring us together.",
  logoPath: "/favicon.svg", defaultLanguage: "en" as const, defaultTheme: "system" as const,
  productionDomain: process.env.NEXT_PUBLIC_SITE_URL || "",
  navigation: [
    { href: "/about", label: "About" }, { href: "/family", label: "Family" }, { href: "/family-tree", label: "Family tree" },
    { href: "/gallery", label: "Gallery" }, { href: "/memories", label: "Memories" }, { href: "/events", label: "Events" },
  ], socialLinks: [], copyright: "© 2026 Our Family", contact: "family@example.com",
  seo: { noIndex: true, titleTemplate: "%s · Our Family" }, featureFlags: { adventures: true, journal: true },
};
