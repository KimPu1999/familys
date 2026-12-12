import { searchDocuments, searchDocumentsFor } from "./search-engine";
export type SearchResult={id:string;title:string;description:string;href:string;category:string;keywords?:string};
export const searchIndex:SearchResult[]=searchDocuments.map(item=>({id:item.id,title:item.localizedTitle.en,description:item.localizedDescription?.en||"",href:item.route,category:item.contentType,keywords:[...(item.approvedAliases||[]),...(item.approvedKeywords||[])].join(" ")}));
export function searchContent(query:string){return searchDocumentsFor(query).map(hit=>({id:hit.document.id,title:hit.document.localizedTitle.en,description:hit.excerpt,href:hit.document.route,category:hit.document.contentType,keywords:hit.document.approvedKeywords?.join(" ")}));}
export type { SearchDocument } from "./search-engine";
