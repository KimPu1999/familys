import { EmptyState } from "./ui";
import { PageHeader } from "./page";
export function MemorialEmptyPage({title,text}:{title:string;text:string}){ return <><PageHeader eyebrow="Family remembrance" title={title} description={text}/><div className="container-site py-16"><EmptyState title="Nothing published here yet" text={text}/></div></>; }
