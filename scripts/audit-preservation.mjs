import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const required = ["src/lib/preservation.ts", "src/components/preservation.tsx", "src/app/preservation/[[...slug]]/page.tsx", "BACKUP-GUIDE.md", "RESTORE-GUIDE.md", "ARCHIVE-FORMAT.md", "ENCRYPTION-GUIDE.md", "DISASTER-RECOVERY.md", "PRESERVATION-POLICY.md"];
const errors = required.filter(file => !existsSync(join(root, file))).map(file => `Missing ${file}`);
const source = readFileSync(join(root, "src/lib/preservation.ts"), "utf8");
const ui = readFileSync(join(root, "src/components/preservation.tsx"), "utf8");
for (const token of ["BackupManifest", "SHA-256", "AES-256-GCM", "PBKDF2-HMAC-SHA-256", "validateManifest", "buildGenealogyJson", "buildGenealogySvg", "buildGedcom"]) if (!source.includes(token)) errors.push(`Missing engine token ${token}`);
for (const token of ["RestoreImporter", "InventoryTable", "Password-encrypted export", "No records are written"]) if (!ui.includes(token)) errors.push(`Missing UI token ${token}`);
const result = { phase: 29, name: "data-backup-restore-preservation", status: errors.length ? "FAIL" : "PASS", errors, notes: ["Coverage is reported from canonical data and the current origin only.", "Structured JSON export is implemented; browser ZIP streaming and destructive source restore remain out of scope for this checkpoint.", "Private archives are not included in public static output."] };
console.log(JSON.stringify(result, null, 2));
if (errors.length) process.exitCode = 1;
