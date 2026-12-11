import type { Family, FamilyEvent, FamilyMember, FamilyMemory, GalleryAlbum, GalleryImage, JournalEntry, FamilyAdventure, FamilyTradition } from "./types";

export const members: FamilyMember[] = [
  { id: "m1", name: "Maya Willow", role: "Family storyteller", generation: 1, bio: "Keeps the family calendar, recipes, and the best stories.", initials: "MW", accent: "#A3B18A" },
  { id: "m2", name: "Eli Willow", role: "Garden keeper", generation: 1, bio: "Believes every good conversation begins with tea.", initials: "EW", accent: "#C4A484" },
  { id: "m3", name: "Nora Willow", role: "Curious explorer", generation: 2, bio: "Collects postcards, pressed leaves, and new questions.", initials: "NW", accent: "#D6B5A5" },
  { id: "m4", name: "Theo Willow", role: "Weekend baker", generation: 2, bio: "Makes a legendary Sunday cinnamon roll.", initials: "TW", accent: "#9FB6C1" },
];
export const family: Family = { id: "willow-family", name: "The Willow Family", description: "A fictional sample family created to demonstrate this private, replaceable content foundation.", generations: [{ id: "g1", label: "The roots", members: members.slice(0, 2) }, { id: "g2", label: "The next chapter", members: members.slice(2) }] };
export const images: GalleryImage[] = [
  { id: "i1", title: "A slow Sunday", alt: "Warm sunlight on a family table", src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80", year: "2024", location: "The garden" },
  { id: "i2", title: "Mountain air", alt: "Family walking near a mountain lake", src: "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=1000&q=80", year: "2023", location: "North country" },
  { id: "i3", title: "The long table", alt: "Friends and family sharing a meal", src: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=1000&q=80", year: "2022", location: "Home" },
];
export const albums: GalleryAlbum[] = [{ id: "a1", title: "Little celebrations", cover: images[0].src, count: 18 }, { id: "a2", title: "Places we go", cover: images[1].src, count: 24 }, { id: "a3", title: "Around the table", cover: images[2].src, count: 31 }];
export const memories: FamilyMemory[] = [{ id: "mem1", title: "The year of the lemon tree", excerpt: "Some seasons arrive quietly. This one began with a small green shoot by the kitchen window.", author: "Maya", date: "May 18, 2024" }, { id: "mem2", title: "A summer without a clock", excerpt: "We swam before breakfast and stayed outside until the first stars came out.", author: "Nora", date: "August 02, 2023" }];
export const events: FamilyEvent[] = [{ id: "e1", title: "Willow family picnic", date: "June 15, 2026", description: "A slow afternoon under the old oak tree.", type: "Gathering" }, { id: "e2", title: "Nora's birthday", date: "July 04, 2026", description: "Cake, postcards, and a table full of flowers.", type: "Birthday" }];
export const journal: JournalEntry[] = [{ id: "j1", title: "Notes from the kitchen", excerpt: "A few things we have learned about feeding a room full of people.", date: "April 12, 2024", category: "Recipes" }, { id: "j2", title: "What we want to remember", excerpt: "A small list of ordinary moments worth keeping.", date: "January 20, 2024", category: "Reflections" }];
export const adventures: FamilyAdventure[] = [{ id: "ad1", title: "The northern road", location: "Lake District", year: "2023", excerpt: "Four days, one old map, and rain that made everything green." }, { id: "ad2", title: "A weekend by the sea", location: "South coast", year: "2022", excerpt: "Shells in every pocket and sand in every shoe." }];
export const traditions: FamilyTradition[] = [{ id: "t1", title: "The first-snow breakfast", season: "Winter", description: "Pancakes, orange peel tea, and no phones at the table." }, { id: "t2", title: "Garden lanterns", season: "Summer", description: "Everyone brings one light for the first evening outdoors." }];
