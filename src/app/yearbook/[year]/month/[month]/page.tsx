import { notFound } from "next/navigation";
import { AnnualMonth } from "@/components/yearbook";
import { annualYears } from "@/lib/yearbook";
export const dynamicParams=false;
export function generateStaticParams(){return annualYears().flatMap(year=>Array.from({length:12},(_,index)=>({year:String(year),month:String(index+1).padStart(2,"0")})));}
export default async function MonthPage({params}:{params:Promise<{year:string;month:string}>}){const {year:raw,month:monthRaw}=await params;const year=Number(raw);const month=Number(monthRaw);if(!annualYears().includes(year)||month<1||month>12)notFound();return <AnnualMonth year={year} month={month}/>;}
