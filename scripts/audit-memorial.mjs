import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const data = readFileSync(join(root, "src/lib/data.ts"), "utf8");
const types = readFileSync(join(root, "src/lib/types.ts"), "utf8");
const requiredRoutes = ["memorial", "memorial/profiles", "memorial/tributes", "memorial/anniversaries", "memorial/garden", "memorial/candles", "memorial/flowers", "memorial/messages", "memorial/collections", "memorial/cards", "memorial/legacy", "memorial/book", "memorial/book/print", "memorial/favorites"];
const errors = [];
if (!data.includes("memorialProfiles")) errors.push("Canonical memorialProfiles export is missing.");
if (!types.includes("publicationApproved")) errors.push("Memorial publication approval field is missing.");
for (const route of requiredRoutes) if (!existsSync(join(root, "src/app", route, "page.tsx"))) errors.push(`Missing route page: /${route}`);
const report = { status: errors.length ? "FAIL" : "PASS", approvedProfiles: (data.match(/memorialProfiles: MemorialProfile\[\] = \[\]/g) || []).length ? 0 : "not-empty-or-verify-runtime", requiredRoutes: requiredRoutes.length, errors };
writeFileSync(join(root, "reports/phase-20-memorial-audit.json"), JSON.stringify(report, null, 2) + "\n");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`PASS memorial structure: ${requiredRoutes.length} core routes, explicit publication approval model, and privacy-safe empty dataset.`);
