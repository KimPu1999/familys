import { notFound } from "next/navigation";
import { BiographyDetail } from "@/components/biography";
import { biographyBySlug, publishedBiographies } from "@/lib/biography";
export const dynamicParams = false;
export function generateStaticParams() { return publishedBiographies.map((biography) => ({ slug: biography.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const biography = biographyBySlug(slug); return biography ? { title: biography.title.en, description: biography.introduction.en } : { title: "Biography" }; }
export default async function BiographyPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const biography = biographyBySlug(slug); if (!biography) notFound(); return <BiographyDetail biography={biography}/>; }
