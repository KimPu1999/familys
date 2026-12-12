import { notFound } from "next/navigation";
import { AnnualStatisticsPage } from "@/components/yearbook";
import { annualYears } from "@/lib/yearbook";
export const dynamicParams=false;
export function generateStaticParams(){return annualYears().map(year=>({year:String(year)}));}
export default async function StatisticsPage({params}:{params:Promise<{year:string}>}){const {year:raw}=await params;const year=Number(raw);if(!annualYears().includes(year))notFound();return <AnnualStatisticsPage year={year}/>;}
