export const siteConfig = {
  name: "Our Family", familyName: "The Willow Family", tagline: "Rooted in love. Growing together.",
  description: "A quiet digital home for family stories, shared memories, and the traditions that bring us together.",
  localizedDescription: { en:"A quiet digital home for family stories, shared memories, and the traditions that bring us together.", mm:"မိသားစုဇာတ်လမ်းများ၊ အမှတ်တရများနှင့် ကျွန်ုပ်တို့ကို အတူတကွဖြစ်စေသော အစဉ်အလာများအတွက် ဒစ်ဂျစ်တယ်အိမ်လေးတစ်ခု။" },
  logoPath: "/favicon.svg", socialImagePath: "/favicon.svg", defaultLanguage: "en" as const, defaultLocale:"en-US" as const, defaultTheme: "system" as const,
  productionDomain: process.env.NEXT_PUBLIC_SITE_URL || "",
  publicIndexing: process.env.NEXT_PUBLIC_PUBLIC_INDEXING === "true",
  publicationPolicy: { publicContentOnly:true, privateRecordsExcluded:true, localStorageNotEncrypted:true },
  navigation: [], socialLinks: [], copyright: "© 2026 Our Family", contact: "",
  seo: { noIndex: true, titleTemplate: "%s · Our Family" }, featureFlags: { adventures: true, journal: true },
  announcement: { enabled: true, id: "welcome-2026", href: "/about", message: { en: "Welcome to our shared family album", mm: "ကျွန်ုပ်တို့၏ မိသားစုအယ်လ်ဘမ်မှ ကြိုဆိုပါတယ်" }, dismissible: true },
};
