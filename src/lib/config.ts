export const siteConfig = {
  name: "Our Family", familyName: "The Willow Family", tagline: "Rooted in love. Growing together.",
  description: "A quiet digital home for family stories, shared memories, and the traditions that bring us together.",
  logoPath: "/favicon.svg", defaultLanguage: "en" as const, defaultTheme: "system" as const,
  productionDomain: process.env.NEXT_PUBLIC_SITE_URL || "",
  navigation: [], socialLinks: [], copyright: "© 2026 Our Family", contact: "",
  seo: { noIndex: true, titleTemplate: "%s · Our Family" }, featureFlags: { adventures: true, journal: true },
  announcement: { enabled: true, id: "welcome-2026", href: "/about", message: { en: "Welcome to our shared family album", mm: "ကျွန်ုပ်တို့၏ မိသားစုအယ်လ်ဘမ်မှ ကြိုဆိုပါတယ်" }, dismissible: true },
};
