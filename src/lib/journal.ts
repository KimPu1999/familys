import { journal, libraryCollections, members, recipes, traditions } from "./data";
import type { JournalEntry, JournalContentType, FamilyRecipe } from "./types";

export const publishedJournal = journal.filter((item) => item.published !== false);
export const publishedRecipes = recipes.filter((item) => item.published !== false);
export const publishedTraditions = traditions.filter((item) => item.published !== false);
export const publishedCollections = libraryCollections.filter((item) => item.published !== false);
export const journalEntry = (slug: string) => publishedJournal.find((item) => item.slug === slug);
export const recipe = (slug: string) => publishedRecipes.find((item) => item.slug === slug);
export const tradition = (slug: string) => publishedTraditions.find((item) => item.slug === slug);
export const authorNames = (entry: JournalEntry) => entry.publicAuthorName || (entry.authorMemberIds || []).map((id) => members.find((member) => member.id === id)?.name).filter(Boolean).join(", ") || "Family archive";
export const recipeAuthors = (item: FamilyRecipe) => (item.authorMemberIds || []).map((id) => members.find((member) => member.id === id)?.name).filter(Boolean).join(", ");
export const readingMinutes = (entry: JournalEntry) => {
  const text = [entry.title, entry.excerpt, ...(entry.content || []).flatMap((block) => [block.text || "", ...(block.items || [])])].join(" ");
  const words = typeof Intl !== "undefined" && "Segmenter" in Intl ? Array.from(new Intl.Segmenter(undefined, { granularity: "word" }).segment(text)).filter((part) => /\p{L}|\p{N}/u.test(part.segment)).length : text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 190));
};
export const journalStats = () => ({ articles:publishedJournal.length, stories:publishedJournal.filter((x) => x.contentType === "story").length, traditions:publishedTraditions.length, recipes:publishedRecipes.length, letters:publishedJournal.filter((x) => x.contentType === "letter").length, lessons:publishedJournal.filter((x) => x.contentType === "life-lesson").length, reflections:publishedJournal.filter((x) => x.contentType === "reflection").length, authors:new Set(publishedJournal.flatMap((x) => x.authorMemberIds || []).concat(publishedRecipes.flatMap((x) => x.authorMemberIds || []))).size, collections:publishedCollections.length });
export const entriesByType = (type?: JournalContentType) => type ? publishedJournal.filter((entry) => entry.contentType === type) : publishedJournal;
export const searchJournal = (query: string) => { const q = query.trim().toLocaleLowerCase(); if (!q) return publishedJournal; return publishedJournal.filter((entry) => [entry.title,entry.excerpt,entry.category,entry.publicAuthorName,...(entry.tags || []),...(entry.content || []).map((block) => block.text || "")].filter(Boolean).join(" ").toLocaleLowerCase().includes(q)); };
export const relatedEntries = (entry: JournalEntry) => publishedJournal.filter((other) => other.id !== entry.id).map((other) => ({ other, score:(other.category === entry.category ? 3 : 0) + (other.tags || []).filter((tag) => (entry.tags || []).includes(tag)).length + (other.authorMemberIds || []).filter((id) => (entry.authorMemberIds || []).includes(id)).length })).sort((a,b) => b.score - a.score || (a.other.displayOrder || 0) - (b.other.displayOrder || 0)).slice(0,3).map(({other}) => other);
