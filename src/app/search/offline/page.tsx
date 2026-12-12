import { Suspense } from "react";
import { SearchRoute } from "@/components/search";
export default function Page(){return <Suspense fallback={<div className="container-site py-20">Loading offline search…</div>}><SearchRoute offlineOnly/></Suspense>}
