import type { Metadata } from "next";
import { PreservationCenter } from "@/components/preservation";

export const metadata: Metadata = { title: "Digital preservation", description: "Backup, integrity, restore preview, and long-term family preservation." };
const paths = ["", "backup", "backup/create", "backup/selective", "backup/full", "backup/encrypted", "archives", "archives/view", "restore", "restore/preview", "restore/conflicts", "integrity", "media", "genealogy", "snapshots", "storage", "recovery", "reports"];
export function generateStaticParams() { return paths.map(slug => ({ slug: slug ? slug.split("/") : [] })); }
export default function PreservationPage() { return <PreservationCenter />; }
