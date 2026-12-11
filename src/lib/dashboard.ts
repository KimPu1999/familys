import { albums, destinations, events, galleryMedia, generations, journal, libraryCollections, members, memories, milestones, recipes, relationships, traditions, trips } from "./data";
import { publishedMembers } from "./family";
import { eventOccurrences, publishedEvents } from "./events";

const published = <T extends { published?: boolean }>(items: T[]) => items.filter((item) => item.published !== false);
const yearOf = (value?: string) => value && /^\d{4}/.test(value) ? value.slice(0, 4) : null;
const groupByYear = (values: (string | undefined)[]) => values.reduce<Record<string, number>>((result, value) => { const year = yearOf(value); if (year) result[year] = (result[year] || 0) + 1; return result; }, {});

export type DashboardStats = ReturnType<typeof getDashboardStats>;
export function getDashboardStats(now = new Date()) {
  const publicMembers = publishedMembers;
  const publicMedia = published(galleryMedia); const publicAlbums = published(albums); const publicMemories = published(memories); const publicEvents = publishedEvents;
  const completedTrips = published(trips).filter((trip) => trip.status === "completed"); const publicJournal = published(journal); const publicTraditions = published(traditions);
  const upcomingOccurrences = publicEvents.flatMap((event) => eventOccurrences(event, now, new Date(now.getFullYear() + 1, 11, 31)));
  return {
    members: publicMembers.length, generations: generations.filter((generation) => publicMembers.some((member) => member.generationId === generation.id)).length,
    relationships: relationships.filter((relationship) => publicMembers.some((member) => member.id === relationship.sourceMemberId) && publicMembers.some((member) => member.id === relationship.targetMemberId)).length,
    photographs: publicMedia.filter((media) => media.mediaType === "photo").length, videos: publicMedia.filter((media) => media.mediaType === "video").length, albums: publicAlbums.length, memories: publicMemories.length, milestones: published(milestones).length, events: publicEvents.length, upcomingEvents: upcomingOccurrences.length,
    birthdays: publicEvents.filter((event) => event.categoryId === "birthday").length, anniversaries: publicEvents.filter((event) => event.categoryId === "anniversary").length, completedTrips: completedTrips.length,
    visitedDestinations: new Set(completedTrips.flatMap((trip) => trip.destinationIds)).size,
    visitedCountries: new Set(completedTrips.flatMap((trip) => trip.destinationIds.map((id) => destinations.find((destination) => destination.id === id)?.countryCode).filter(Boolean))).size,
    journalArticles: publicJournal.length, recipes: published(recipes).length, traditions: publicTraditions.length, letters: publicJournal.filter((entry) => entry.contentType === "letter").length, heritageCollections: published(libraryCollections).length,
    byGeneration: generations.map((generation) => ({ id: generation.id, label: generation.label, count: publicMembers.filter((member) => member.generationId === generation.id).length })), memoriesByYear: groupByYear(publicMemories.map((memory) => memory.occurrenceDate)), mediaByYear: groupByYear(publicMedia.map((media) => media.captureDate)), tripsByYear: groupByYear(completedTrips.map((trip) => trip.startDate)),
    journalByType: publicJournal.reduce<Record<string, number>>((result, entry) => { result[entry.contentType] = (result[entry.contentType] || 0) + 1; return result; }, {}),
    recentMemories: [...publicMemories].sort((a, b) => (b.publicationDate || b.occurrenceDate || b.date).localeCompare(a.publicationDate || a.occurrenceDate || a.date)).slice(0, 3), recentMedia: [...publicMedia].sort((a, b) => b.captureDate.localeCompare(a.captureDate)).slice(0, 4), recentTrips: [...completedTrips].sort((a, b) => (b.startDate || "").localeCompare(a.startDate || "")).slice(0, 2), recentJournal: [...publicJournal].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3),
    upcoming: upcomingOccurrences.map((date, index) => ({ date, event: publicEvents[index % publicEvents.length] })).sort((a, b) => a.date.getTime() - b.date.getTime()).slice(0, 4),
  };
}
