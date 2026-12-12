import { members, albums, memories, events, adventures, journal, history, galleryMedia, recipes, traditions, libraryCollections, biographies, museumArtifacts } from "./data";
import { publishedVoiceStories } from "./voices";
export type SearchResult = { id:string; title:string; description:string; href:string; category:string; keywords?:string };
export const searchIndex: SearchResult[] = [
  { id:"page-family", title:"Family members", description:"Meet the people who make this family what it is.", href:"/family", category:"Page", keywords:"people roots" },
  { id:"page-tree", title:"Family tree", description:"A simple view of family connections across generations.", href:"/family-tree", category:"Page", keywords:"relationships generations" },
  { id:"page-biographies", title:"Biographies", description:"Discover the lives, experiences, memories and wisdom across generations.", href:"/biographies", category:"Biographies", keywords:"life journey childhood education career achievements" },
  ...members.filter(m=>m.published!==false).map(m=>({id:m.id,title:m.name,description:m.bio,href:`/family/${m.slug}`,category:"Family",keywords:[m.role,m.localizedName||"",m.occupation||"",...(m.interests||[])].join(" ")})),
  ...biographies.filter(b=>b.published!==false).map(b=>({id:b.id,title:b.title.en,description:b.introduction.en,href:`/biographies/${b.slug}`,category:"Biography",keywords:[b.title.mm||"",b.subtitle?.en||"",b.subtitle?.mm||""].join(" ")})),
  ...museumArtifacts.filter(a=>a.published!==false).map(a=>({id:a.id,title:a.title.en,description:a.shortDescription.en,href:`/museum/artifacts/${a.slug}`,category:"Museum artifact",keywords:[a.accessionNumber,a.artifactType,a.materials?.en||""].join(" ")})),
  ...history.filter(item=>item.published).map(item=>({id:item.id,title:item.title,description:item.description,href:"/about",category:"History",keywords:item.year})),
  ...albums.map(a=>({id:a.id,title:a.title,description:`${a.count} photographs`,href:"/gallery",category:"Gallery",keywords:"photographs album"})),
  ...memories.map(m=>({id:m.id,title:m.title,description:m.excerpt,href:"/memories",category:"Memory",keywords:m.author})),
  ...events.map(e=>({id:e.id,title:e.title,description:e.description,href:"/events",category:"Event",keywords:e.type})),
  ...adventures.map(a=>({id:a.id,title:a.title,description:a.excerpt,href:"/adventures",category:"Adventure",keywords:a.location})),
  ...journal.filter(j=>j.published!==false).map(j=>({id:j.id,title:j.title,description:j.excerpt,href:`/journal/${j.contentType === "story" ? "stories" : j.contentType === "letter" ? "letters" : j.contentType === "life-lesson" ? "life-lessons" : j.contentType === "reflection" ? "reflections" : "stories"}/${j.slug}`,category:"Journal",keywords:[j.category,...(j.tags||[])].join(" ")})),
  ...recipes.filter(r=>r.published!==false).map(r=>({id:r.id,title:r.title,description:r.description,href:`/journal/recipes/${r.slug}`,category:"Recipe",keywords:[...r.tags,...r.ingredients.map(i=>i.name)].join(" ")})),
  ...traditions.filter(t=>t.published!==false).map(t=>({id:t.id,title:t.title,description:t.description,href:`/journal/traditions/${t.slug}`,category:"Tradition",keywords:[t.season,t.category||""].join(" ")})),
  ...libraryCollections.filter(c=>c.published!==false).map(c=>({id:c.id,title:c.title,description:c.description,href:"/journal/library",category:"Library",keywords:"heritage collection"})),
  ...galleryMedia.filter(media=>media.published!==false).map(media=>({id:media.id,title:media.title,description:media.description,href:`/gallery/${media.mediaType}s/${media.slug}`,category:media.mediaType,keywords:media.tags.join(" ")})),
  ...publishedVoiceStories.map(story=>({id:story.id,title:story.localizedTitle.en,description:story.localizedExcerpt.en,href:`/voices/stories/${story.slug}`,category:"Voice story",keywords:[story.localizedTitle.mm||"",story.originalLanguage,...(story.tagIds||[])].join(" ")})),
];
export function searchContent(query:string){ const normalized=query.normalize("NFC").trim().toLocaleLowerCase(); if(!normalized)return []; return searchIndex.filter(item=>[item.title,item.description,item.category,item.keywords||""].join(" ").normalize("NFC").toLocaleLowerCase().includes(normalized)).sort((a,b)=>Number(b.title.toLocaleLowerCase().startsWith(normalized))-Number(a.title.toLocaleLowerCase().startsWith(normalized))); }
