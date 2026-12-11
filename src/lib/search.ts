import { members, albums, memories, events, adventures, journal, history, galleryMedia } from "./data";
export type SearchResult = { id:string; title:string; description:string; href:string; category:string; keywords?:string };
export const searchIndex: SearchResult[] = [
  { id:"page-family", title:"Family members", description:"Meet the people who make this family what it is.", href:"/family", category:"Page", keywords:"people roots" },
  { id:"page-tree", title:"Family tree", description:"A simple view of family connections across generations.", href:"/family-tree", category:"Page", keywords:"relationships generations" },
  ...members.filter(m=>m.published!==false).map(m=>({id:m.id,title:m.name,description:m.bio,href:`/family/${m.slug}`,category:"Family",keywords:[m.role,m.localizedName||"",m.occupation||"",...(m.interests||[])].join(" ")})),
  ...history.filter(item=>item.published).map(item=>({id:item.id,title:item.title,description:item.description,href:"/about",category:"History",keywords:item.year})),
  ...albums.map(a=>({id:a.id,title:a.title,description:`${a.count} photographs`,href:"/gallery",category:"Gallery",keywords:"photographs album"})),
  ...memories.map(m=>({id:m.id,title:m.title,description:m.excerpt,href:"/memories",category:"Memory",keywords:m.author})),
  ...events.map(e=>({id:e.id,title:e.title,description:e.description,href:"/events",category:"Event",keywords:e.type})),
  ...adventures.map(a=>({id:a.id,title:a.title,description:a.excerpt,href:"/adventures",category:"Adventure",keywords:a.location})),
  ...journal.map(j=>({id:j.id,title:j.title,description:j.excerpt,href:"/journal",category:"Journal",keywords:j.category})),
  ...galleryMedia.filter(media=>media.published!==false).map(media=>({id:media.id,title:media.title,description:media.description,href:`/gallery/${media.mediaType}s/${media.slug}`,category:media.mediaType,keywords:media.tags.join(" ")})),
];
export function searchContent(query:string){ const normalized=query.normalize("NFC").trim().toLocaleLowerCase(); if(!normalized)return []; return searchIndex.filter(item=>[item.title,item.description,item.category,item.keywords||""].join(" ").normalize("NFC").toLocaleLowerCase().includes(normalized)).sort((a,b)=>Number(b.title.toLocaleLowerCase().startsWith(normalized))-Number(a.title.toLocaleLowerCase().startsWith(normalized))); }
