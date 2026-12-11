import { notFound } from "next/navigation";
import { ArtifactDetail } from "@/components/museum";
import { artifactBySlug, publishedArtifacts } from "@/lib/museum";
export const dynamicParams = false;
export function generateStaticParams() { return publishedArtifacts.map((artifact) => ({ slug: artifact.slug })); }
export default async function ArtifactPrintPage({ params }: { params: Promise<{ slug:string }> }) { const { slug } = await params; const artifact = artifactBySlug(slug); if (!artifact) notFound(); return <ArtifactDetail artifact={artifact}/>; }
