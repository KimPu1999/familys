import { notFound } from "next/navigation";
import { AnnualPlaceholder } from "../_placeholder";
import { annualYears } from "@/lib/yearbook";
export const dynamicParams=false;
export function generateStaticParams(){return annualYears().map(year=>({year:String(year)}));}
export default async function AchievementsPage({params}:{params:Promise<{year:string}>}){const year=Number((await params).year);if(!annualYears().includes(year))notFound();return <AnnualPlaceholder year={year} section="achievements"/>;}
