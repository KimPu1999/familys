import { achievements, albums, annualHighlights, annualReviews, audioAssets, biographies, bookDefinitions, capsuleCollections, destinations, events, family, galleryMedia, historicalSnapshots, journal, members, memories, museumArtifacts, recipes, relationships, timeCapsules, trips, voiceStories } from "./data";
import { searchDocuments } from "./search-engine";
import type { WorkspaceState } from "./workspace";

export const preservationSchemaVersion = 1 as const;
export const preservationStorageKeys = {
  catalog: "family-preservation:catalog:v1",
  reports: "family-preservation:reports:v1",
  preferences: "family-preservation:preferences:v1",
  journal: "family-preservation:recovery-journal:v1",
} as const;

export type BackupType = "complete-available" | "metadata-only" | "selective" | "media-only" | "genealogy" | "workspace" | "studio" | "configuration" | "snapshots" | "encrypted";
export type PrivacyClassification = "public-canonical" | "local-private" | "private-sensitive" | "derived" | "source-project";
export type RestoreCapability = "preview-and-local-import" | "export-only" | "cli-source-restore" | "unavailable";
export type BackupAdapter = {
  id: string;
  label: { en: string; mm: string };
  supportedRecordTypes: string[];
  schemaVersion: number;
  sourceNamespace: string;
  privacy: PrivacyClassification;
  restore: RestoreCapability;
  count: number;
  estimatedBytes?: number;
  availability: "available" | "empty" | "origin-only" | "unavailable";
  notes?: string;
};
export type InventoryItem = BackupAdapter & { required: boolean; selected: boolean; missingDependencies: string[] };
export type ArchiveFileEntry = { fileId: string; path: string; contentType: string; byteSize: number; sha256?: string; recordIds: string[]; required: boolean; assetVersion?: "original" | "derivative" | "snapshot" };
export type BackupManifest = {
  archiveId: string;
  archiveFormatVersion: 1;
  applicationVersion: string;
  sourceBuildId?: string;
  createdAt: string;
  backupType: BackupType;
  sourceScopes: string[];
  selectedModules: string[];
  schemaVersions: Record<string, number>;
  recordCounts: Record<string, number>;
  resourceInventory: InventoryItem[];
  dependencyManifest: { required: string[]; optional: string[]; unresolved: string[] };
  privacyClassification: PrivacyClassification[];
  fileEntries: ArchiveFileEntry[];
  integrityAlgorithm: "SHA-256";
  encryptionMetadata?: EncryptionEnvelopeMetadata;
  coverageStatus: "complete-available" | "partial" | "metadata-only";
  missingResources: string[];
  excludedResources: string[];
};
export type EncryptionEnvelopeMetadata = { formatVersion: 1; algorithm: "AES-256-GCM"; kdf: "PBKDF2-HMAC-SHA-256"; iterations: number; saltBase64: string; nonceBase64: string; payloadEncoding: "base64"; authenticatedPayload: true };
export type ArchiveCatalogEntry = { archiveId: string; name: string; createdAt: string; backupType: BackupType; selectedModules: string[]; recordCounts: Record<string, number>; knownByteSize?: number; encrypted: boolean; schemaVersion: number; lastVerification?: { at: string; status: "passed" | "failed" }; lastRestoreTest?: { at: string; status: "passed" | "failed" }; coverageStatus: BackupManifest["coverageStatus"]; storageLocationLabel?: string; fileRetained: boolean };

const now = () => new Date().toISOString();
const id = (prefix: string) => `${prefix}-${typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Date.now()}`;
const count = (value: unknown) => Array.isArray(value) ? value.length : 0;

export const backupAdapters: BackupAdapter[] = [
  { id: "canonical-family", label: { en: "Family members and relationships", mm: "မိသားစုဝင်များနှင့် ဆက်နွယ်မှုများ" }, supportedRecordTypes: ["FamilyMember", "FamilyGeneration", "FamilyRelationship"], schemaVersion: 1, sourceNamespace: "src/lib/data.ts", privacy: "public-canonical", restore: "cli-source-restore", count: members.length + family.generations.length + relationships.length, availability: "available" },
  { id: "gallery-media", label: { en: "Photos, videos and albums", mm: "ဓာတ်ပုံ၊ ဗီဒီယိုနှင့် အယ်လ်ဘမ်များ" }, supportedRecordTypes: ["GalleryMedia", "GalleryAlbum"], schemaVersion: 1, sourceNamespace: "src/lib/data.ts", privacy: "public-canonical", restore: "export-only", count: galleryMedia.length + albums.length, availability: galleryMedia.some(item => item.src) ? "available" : "empty", notes: "The sample records contain metadata; original local file bytes are not available to this static build." },
  { id: "memories-events", label: { en: "Memories, milestones and events", mm: "အမှတ်တရ၊ မှတ်တိုင်နှင့် ပွဲများ" }, supportedRecordTypes: ["FamilyMemory", "FamilyEvent"], schemaVersion: 1, sourceNamespace: "src/lib/data.ts", privacy: "public-canonical", restore: "cli-source-restore", count: memories.length + events.length, availability: memories.length || events.length ? "available" : "empty" },
  { id: "travel-journal-recipes", label: { en: "Travel, journal and recipes", mm: "ခရီး၊ မှတ်တမ်းနှင့် ဟင်းချက်နည်း" }, supportedRecordTypes: ["FamilyTrip", "TravelDestination", "JournalEntry", "FamilyRecipe"], schemaVersion: 1, sourceNamespace: "src/lib/data.ts", privacy: "public-canonical", restore: "cli-source-restore", count: trips.length + destinations.length + journal.length + recipes.length, availability: "available" },
  { id: "biographies-achievements", label: { en: "Biographies and achievements", mm: "ကိုယ်ရေးအကျဉ်းနှင့် အောင်မြင်မှုများ" }, supportedRecordTypes: ["Biography", "Achievement"], schemaVersion: 1, sourceNamespace: "src/lib/data.ts", privacy: "public-canonical", restore: "cli-source-restore", count: biographies.length + achievements.length, availability: biographies.length || achievements.length ? "available" : "empty" },
  { id: "museum-memorial", label: { en: "Museum and memorial records", mm: "ပြတိုက်နှင့် အောက်မေ့ဖွယ်မှတ်တမ်းများ" }, supportedRecordTypes: ["MuseumArtifact", "MemorialProfile"], schemaVersion: 1, sourceNamespace: "src/lib/data.ts", privacy: "public-canonical", restore: "cli-source-restore", count: museumArtifacts.length, availability: museumArtifacts.length ? "available" : "empty", notes: "Memorial records remain empty until explicitly authorized." },
  { id: "voice-recordings", label: { en: "Voice stories and recordings", mm: "အသံဇာတ်လမ်းနှင့် အသံဖိုင်များ" }, supportedRecordTypes: ["AudioAsset", "VoiceStory"], schemaVersion: 1, sourceNamespace: "src/lib/data.ts + browser origin", privacy: "private-sensitive", restore: "preview-and-local-import", count: audioAssets.length + voiceStories.length, availability: audioAssets.length ? "available" : "empty", notes: "Original audio blobs are not present in the public sample." },
  { id: "capsules-snapshots", label: { en: "Time capsules and historical snapshots", mm: "အချိန်ဆေးတောင့်နှင့် သမိုင်း snapshot များ" }, supportedRecordTypes: ["TimeCapsule", "HistoricalSnapshot", "CapsuleCollection"], schemaVersion: 1, sourceNamespace: "src/lib/data.ts + browser origin", privacy: "private-sensitive", restore: "preview-and-local-import", count: timeCapsules.length + historicalSnapshots.length + capsuleCollections.length, availability: timeCapsules.length || historicalSnapshots.length ? "available" : "empty" },
  { id: "books-yearbooks", label: { en: "Digital books and yearbooks", mm: "ဒစ်ဂျစ်တယ်စာအုပ်နှင့် နှစ်ချုပ်စာအုပ်" }, supportedRecordTypes: ["BookDefinition", "AnnualReviewDefinition", "AnnualHighlight"], schemaVersion: 1, sourceNamespace: "src/lib/data.ts + browser origin", privacy: "public-canonical", restore: "preview-and-local-import", count: bookDefinitions.length + annualReviews.length + annualHighlights.length, availability: bookDefinitions.length || annualReviews.length ? "available" : "empty" },
  { id: "workspace", label: { en: "Personal workspace", mm: "ကိုယ်ပိုင် workspace" }, supportedRecordTypes: ["WorkspaceState"], schemaVersion: 1, sourceNamespace: "family-workspace:v1", privacy: "local-private", restore: "preview-and-local-import", count: 0, availability: "origin-only", notes: "Count is read only from the current browser origin." },
  { id: "studio", label: { en: "Local Content Studio", mm: "Local Content Studio" }, supportedRecordTypes: ["ContentDraft", "StudioRevision", "StudioApproval"], schemaVersion: 1, sourceNamespace: "family-studio:*", privacy: "private-sensitive", restore: "preview-and-local-import", count: 0, availability: "origin-only", notes: "Studio data is a separate loopback origin and must be explicitly exported there." },
  { id: "configuration", label: { en: "Website configuration", mm: "ဝဘ်ဆိုဒ် configuration" }, supportedRecordTypes: ["AppearancePreferences", "LanguagePreference", "BackupPreferences"], schemaVersion: 1, sourceNamespace: "browser localStorage", privacy: "local-private", restore: "preview-and-local-import", count: 0, availability: "origin-only" },
  { id: "derived-indexes", label: { en: "Search indexes and offline caches", mm: "ရှာဖွေမှု index နှင့် offline cache" }, supportedRecordTypes: ["SearchIndex", "CacheStorage"], schemaVersion: 1, sourceNamespace: "Cache Storage / generated build", privacy: "derived", restore: "unavailable", count: searchDocuments.length, availability: "available", notes: "Derived resources are regenerated, not treated as authoritative backups." },
];

export function getLocalCounts(): Record<string, number> {
  if (typeof window === "undefined") return {};
  const readArray = (key: string) => { try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return count(value); } catch { return 0; } };
  const workspace = (() => { try { return JSON.parse(localStorage.getItem("family-workspace:v1") || "{}"); } catch { return {}; } })() as Record<string, unknown>;
  return { workspace: Object.values(workspace).filter(value => Array.isArray(value)).reduce((sum, value) => sum + count(value), 0), studio: readArray("family-studio:drafts:v1") + readArray("family-studio:revisions:v1") + readArray("family-studio:approvals:v1"), configuration: Number(Boolean(localStorage.getItem("family-appearance:v1") || localStorage.getItem("family-language:v1"))) };
}

export function getInventory(localCounts: Record<string, number> = {}): InventoryItem[] { return backupAdapters.map(adapter => ({ ...adapter, count: localCounts[adapter.id] ?? adapter.count, required: adapter.id === "canonical-family", selected: adapter.availability === "available" && adapter.id !== "derived-indexes", missingDependencies: adapter.id === "gallery-media" && adapter.count > 0 ? ["original local media bytes"] : [] })); }
export function canonicalJson(value: unknown) { return JSON.stringify(value, (_key, child) => child && typeof child === "object" && !Array.isArray(child) ? Object.keys(child as Record<string, unknown>).sort().reduce((result, key) => { result[key] = (child as Record<string, unknown>)[key]; return result; }, {} as Record<string, unknown>) : child); }
export async function sha256Hex(value: string | ArrayBuffer): Promise<string> { const bytes = typeof value === "string" ? new TextEncoder().encode(value) : value; const digest = await crypto.subtle.digest("SHA-256", bytes); return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join(""); }
export function validateSafeArchivePath(path: string) { return Boolean(path) && !path.startsWith("/") && !path.includes("\\") && !path.split("/").some(part => part === ".." || part === ".") && !path.includes("\0"); }
export function validateManifest(manifest: unknown): string[] { const errors: string[] = []; if (!manifest || typeof manifest !== "object") return ["Manifest must be an object"]; const item = manifest as Partial<BackupManifest>; if (item.archiveFormatVersion !== 1) errors.push("Unsupported archive format version"); if (item.integrityAlgorithm !== "SHA-256") errors.push("Unsupported integrity algorithm"); if (!Array.isArray(item.fileEntries)) errors.push("fileEntries must be an array"); else { const paths = new Set<string>(); for (const entry of item.fileEntries) { if (!entry || typeof entry !== "object") { errors.push("Invalid file entry"); continue; } const file = entry as ArchiveFileEntry; if (!validateSafeArchivePath(file.path)) errors.push(`Unsafe archive path: ${file.path}`); if (paths.has(file.path)) errors.push(`Duplicate archive path: ${file.path}`); paths.add(file.path); if (!Number.isSafeInteger(file.byteSize) || file.byteSize < 0) errors.push(`Invalid byte size: ${file.path}`); } } return errors; }
export function buildManifest(selectedModules: string[], backupType: BackupType = "complete-available", localCounts: Record<string, number> = {}): BackupManifest { const inventory = getInventory(localCounts).filter(item => selectedModules.includes(item.id)); const missing = inventory.flatMap(item => item.missingDependencies); return { archiveId: id("archive"), archiveFormatVersion: 1, applicationVersion: "29.0.0", createdAt: now(), backupType, sourceScopes: Array.from(new Set(inventory.map(item => item.sourceNamespace))), selectedModules, schemaVersions: Object.fromEntries(inventory.map(item => [item.id, item.schemaVersion])), recordCounts: Object.fromEntries(inventory.map(item => [item.id, item.count])), resourceInventory: inventory, dependencyManifest: { required: ["canonical-family"].filter(item => selectedModules.includes(item)), optional: inventory.flatMap(item => item.supportedRecordTypes), unresolved: missing }, privacyClassification: Array.from(new Set(inventory.map(item => item.privacy))), fileEntries: [], integrityAlgorithm: "SHA-256", coverageStatus: missing.length ? "partial" : backupType === "metadata-only" ? "metadata-only" : "complete-available", missingResources: missing, excludedResources: backupAdapters.filter(item => !selectedModules.includes(item.id)).map(item => item.id) }; }
export function buildArchiveReadme(manifest: BackupManifest) { return [`Our Family preservation archive`, `Format: ${manifest.archiveFormatVersion}`, `Created: ${manifest.createdAt}`, `Backup type: ${manifest.backupType}`, `Coverage: ${manifest.coverageStatus}`, `Encoding: UTF-8`, `Integrity: SHA-256 file entries listed in manifest.json`, `Private data is not published automatically.`, `Restore: validate manifest and preview changes before applying.`, `Excluded: ${manifest.excludedResources.join(", ") || "none"}`].join("\n"); }

function bytesToBase64(value: Uint8Array) { let binary = ""; value.forEach(byte => { binary += String.fromCharCode(byte); }); return btoa(binary); }
function base64ToBytes(value: string) { const binary = atob(value); return Uint8Array.from(binary, char => char.charCodeAt(0)); }
export async function encryptJsonPayload(payload: unknown, password: string): Promise<{ envelope: EncryptionEnvelopeMetadata; ciphertext: string }> { if (!password) throw new Error("Password is required"); if (!crypto?.subtle) throw new Error("Web Crypto API is unavailable"); const salt = crypto.getRandomValues(new Uint8Array(16)); const nonce = crypto.getRandomValues(new Uint8Array(12)); const iterations = 600000; const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]); const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations, hash: "SHA-256" }, material, { name: "AES-GCM", length: 256 }, false, ["encrypt"]); const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, new TextEncoder().encode(canonicalJson(payload))); return { envelope: { formatVersion: 1, algorithm: "AES-256-GCM", kdf: "PBKDF2-HMAC-SHA-256", iterations, saltBase64: bytesToBase64(salt), nonceBase64: bytesToBase64(nonce), payloadEncoding: "base64", authenticatedPayload: true }, ciphertext: bytesToBase64(new Uint8Array(encrypted)) }; }
export async function decryptJsonPayload(ciphertext: string, envelope: EncryptionEnvelopeMetadata, password: string): Promise<unknown> { if (envelope.formatVersion !== 1 || envelope.algorithm !== "AES-256-GCM" || envelope.kdf !== "PBKDF2-HMAC-SHA-256" || envelope.iterations < 100000 || envelope.iterations > 2000000) throw new Error("Unsupported encryption parameters"); const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]); const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: base64ToBytes(envelope.saltBase64), iterations: envelope.iterations, hash: "SHA-256" }, material, { name: "AES-GCM", length: 256 }, false, ["decrypt"]); const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv: base64ToBytes(envelope.nonceBase64) }, key, base64ToBytes(ciphertext)); return JSON.parse(new TextDecoder().decode(plaintext)); }

export function buildGenealogyJson() { return { schemaVersion: 1, exportType: "canonical-genealogy", createdAt: now(), familyId: family.id, members, generations: family.generations.map(({ members: _members, ...generation }) => generation), relationships, branches: [], datePrecision: "preserved-on-record", sourceReferences: [], publicationEligibility: members.map(member => ({ memberId: member.id, published: member.published !== false })) }; }
export function buildGenealogySvg() { const width = 920; const rows = family.generations.map((generation, row) => generation.members.map((member, index) => `<g transform="translate(${80 + index * 260},${90 + row * 150})"><rect width="210" height="74" rx="18" fill="#F1ECE4" stroke="#344E41"/><text x="18" y="32" font-family="Georgia,serif" font-size="18" fill="#252B28">${escapeXml(member.name)}</text><text x="18" y="55" font-family="sans-serif" font-size="12" fill="#6F766F">${escapeXml(member.role)}</text></g>`).join("")).join(""); return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${Math.max(240, family.generations.length * 150 + 80)}" viewBox="0 0 ${width} ${Math.max(240, family.generations.length * 150 + 80)}"><title>Family tree</title>${rows}</svg>`; }
function escapeXml(value: string) { return value.replace(/[<>&'\"]/g, char => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[char] || char)); }
export function buildGedcom() { const lines = ["0 HEAD", "1 SOUR Our Family", "1 GEDC", "2 VERS 7.0", "1 CHAR UTF-8"]; members.forEach(member => { lines.push(`0 @${member.id}@ INDI`, `1 NAME ${member.name}`, `1 NOTE ${member.bio}`); }); relationships.forEach(relationship => { lines.push(`0 @${relationship.id}@ _REL`, `1 TYPE ${relationship.relationshipType}`, `1 NOTE ${relationship.sourceMemberId} -> ${relationship.targetMemberId}`); }); lines.push("0 TRLR"); return lines.join("\n") + "\n"; }
export function createRestorePreview(manifest: BackupManifest, currentCounts: Record<string, number> = {}) { return manifest.selectedModules.map(module => { const incoming = manifest.recordCounts[module] || 0; const existing = currentCounts[module] || 0; return { module, incoming, existing, newRecords: Math.max(0, incoming - existing), identicalRecords: Math.min(incoming, existing), conflicts: incoming > 0 && existing > 0 ? Math.min(incoming, existing) : 0, destructiveChanges: 0, target: getInventory().find(item => item.id === module)?.restore || "preview-and-local-import" as RestoreCapability }; }); }
export function validateWorkspaceExport(value: unknown): string[] { if (!value || typeof value !== "object") return ["Workspace export must be an object"]; const item = value as Partial<WorkspaceState> & { schemaVersion?: number; exportedRecords?: unknown }; const errors: string[] = []; if (item.schemaVersion !== 1) errors.push("Unsupported workspace schema"); if (item.exportedRecords && typeof item.exportedRecords !== "object") errors.push("Workspace records are invalid"); return errors; }
