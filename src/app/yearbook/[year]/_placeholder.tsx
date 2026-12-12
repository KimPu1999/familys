import { YearbookEmptyPage } from "@/components/yearbook";
export function AnnualPlaceholder({year,section}:{year:number;section:string}){return <YearbookEmptyPage title={`${year} ${section}`} text="This annual collection is ready for approved source records and remains empty until those records are published."/>;}
