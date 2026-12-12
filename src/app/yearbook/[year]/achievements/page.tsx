import { notFound } from "next/navigation";
import { AnnualSectionPage } from "@/components/yearbook";
import { annualYears } from "@/lib/yearbook";
export const dynamicParams=false;
export function generateStaticParams(){return annualYears().map(year=>({year:String(year)}));}
export default async function AchievementsPage({params}:{params:Promise<{year:string}>}){const year=Number((await params).year);if(!annualYears().includes(year))notFound();return <AnnualSectionPage year={year} section="achievements"/>;}
