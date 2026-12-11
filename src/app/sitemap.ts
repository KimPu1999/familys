import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { const paths=["","about","family","family-tree","gallery","memories","events","adventures","journal","settings"]; return paths.map(path=>({url:`${process.env.NEXT_PUBLIC_SITE_URL || "https://example.invalid"}/${path}`,lastModified:new Date("2026-01-01"),changeFrequency:"monthly",priority:path === "" ? 1 : .7})); }
