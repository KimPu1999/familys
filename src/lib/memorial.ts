import { memorialAnniversaries, memorialCollections, memorialProfiles, memorialTributes, members, museumArtifacts, galleryMedia, biographies, memories, quotes } from "./data";
import { memberById } from "./family";
import type { MemorialProfile, MemorialTribute, MemorialDatePrecision } from "./types";

export const publishedMemorials = memorialProfiles.filter((record) => record.published !== false && record.publicationApproved === true && Boolean(memberById(record.memberId)));
export const publishedMemorialTributes = memorialTributes.filter((record) => record.published !== false && publishedMemorials.some((memorial) => memorial.id === record.memorialId));
export const publishedMemorialCollections = memorialCollections.filter((record) => record.published !== false);
export const memorialBySlug = (slug:string) => publishedMemorials.find((record) => record.slug === slug);
export const memorialById = (id:string) => publishedMemorials.find((record) => record.id === id);
export const memorialMember = (record:MemorialProfile) => memberById(record.memberId);
export const memorialTributesFor = (id:string) => publishedMemorialTributes.filter((tribute) => tribute.memorialId === id).sort((a,b) => a.displayOrder-b.displayOrder);
export const memorialCollectionBySlug = (slug:string) => publishedMemorialCollections.find((collection) => collection.slug === slug);
export const memorialCollectionItems = (collection:typeof memorialCollections[number]) => publishedMemorials.filter((memorial) => collection.memorialIds.includes(memorial.id));
export const localizedMemorial = (value:{en:string;mm?:string}|undefined, language:"en"|"mm" = "en") => value ? (language === "mm" ? value.mm || value.en : value.en) : "";
export const approvedMemorialMedia = (record:MemorialProfile) => galleryMedia.filter((media) => media.published !== false && (record.mediaIds || []).includes(media.id));
export const memorialBiography = (record:MemorialProfile) => biographies.find((biography) => biography.id === record.biographyId && biography.published !== false);
export const memorialMemories = (record:MemorialProfile) => memories.filter((memory) => memory.published !== false && (record.memoryIds || []).includes(memory.id));
export const memorialArtifacts = (record:MemorialProfile) => museumArtifacts.filter((artifact) => artifact.published !== false && (record.artifactIds || []).includes(artifact.id));
export const memorialQuotes = (record:MemorialProfile) => quotes.filter((quote) => quote.enabled && (record.quoteIds || []).includes(quote.id));
export const memorialStats = () => ({ profiles:publishedMemorials.length, tributes:publishedMemorialTributes.length, collections:publishedMemorialCollections.length, anniversaries:memorialAnniversaries.filter((item) => item.published !== false && memorialById(item.memorialId)).length });
export const searchMemorials = (query:string) => { const normalized=query.normalize("NFC").trim().toLocaleLowerCase(); return publishedMemorials.filter((record) => { const member=memorialMember(record); const text=[member?.name,record.slug,record.localizedTitle.en,record.localizedTitle.mm,record.localizedIntroduction.en,record.localizedIntroduction.mm].filter(Boolean).join(" ").normalize("NFC").toLocaleLowerCase(); return !normalized || text.includes(normalized); }); };
export const lifespanText = (record:MemorialProfile) => { const birth=record.approvedBirthDate?.slice(0,4); const death=record.approvedDeathDate?.slice(0,4); return birth && death ? `${birth} — ${death}` : birth ? `${birth} —` : death ? `— ${death}` : ""; };
export const memorialDatePrecisionLabel = (precision:MemorialDatePrecision) => ({day:"Exact date",month:"Month and year",year:"Year only",range:"Date range",approximate:"Approximate date",unknown:"Date unknown"}[precision]);

export function validateMemorialData() {
  const errors:string[]=[]; const ids=new Set<string>(); const slugs=new Set<string>(); const reserved=new Set(["profiles","tributes","anniversaries","garden","candles","flowers","messages","collections","cards","legacy","book","favorites"]);
  for (const record of memorialProfiles) {
    if (ids.has(record.id)) errors.push(`Duplicate memorial id: ${record.id}`); ids.add(record.id);
    if (slugs.has(record.slug) || reserved.has(record.slug)) errors.push(`Invalid or duplicate memorial slug: ${record.slug}`); slugs.add(record.slug);
    const member=members.find((item)=>item.id===record.memberId); if (!member) errors.push(`Missing member reference: ${record.id}`);
    if (record.published !== false && record.publicationApproved !== true) errors.push(`Published memorial lacks publication approval: ${record.id}`);
    if (record.published !== false && member && (member as {deceased?:boolean}).deceased !== true) errors.push(`Memorial member is not explicitly confirmed deceased: ${record.id}`);
    if (record.biographyId && !biographies.some((item)=>item.id===record.biographyId && item.memberId===record.memberId)) errors.push(`Invalid biography reference: ${record.id}`);
    for (const id of record.mediaIds || []) if (!galleryMedia.some((media)=>media.id===id && media.published !== false)) errors.push(`Invalid media reference ${id} in ${record.id}`);
    for (const id of record.artifactIds || []) if (!museumArtifacts.some((artifact)=>artifact.id===id && artifact.published !== false)) errors.push(`Invalid artifact reference ${id} in ${record.id}`);
  }
  for (const tribute of memorialTributes) if (!memorialProfiles.some((record)=>record.id===tribute.memorialId)) errors.push(`Invalid tribute memorial reference: ${tribute.id}`);
  return errors;
}

export const remembranceStorageKeys = { candles:"family-memorial:candles:v1", flowers:"family-memorial:flowers:v1", messages:"family-memorial:messages:v1", cards:"family-memorial:cards:v1", books:"family-memorial:books:v1", preferences:"family-memorial:preferences:v1" } as const;
export const safeLocalRead = <T,>(key:string, fallback:T):T => { if (typeof window === "undefined") return fallback; try { const raw=window.localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; } };
export const safeLocalWrite = (key:string, value:unknown) => { if (typeof window === "undefined") return false; try { window.localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
