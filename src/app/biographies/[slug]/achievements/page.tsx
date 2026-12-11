import { notFound } from "next/navigation";
import { BiographyChapter } from "@/components/biography";
import { biographyBySlug, publishedBiographies } from "@/lib/biography";
export const dynamicParams = false;
export function generateStaticParams() { return publishedBiographies.map((biography) => ({ slug: biography.slug })); }
export default async function BiographyachievementsPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const biography = biographyBySlug(slug); if (!biography) notFound(); return <BiographyChapter biography={biography} chapter="achievements"/>; }
