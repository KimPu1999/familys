import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const source = fs.readFileSync(path.join(root, "src/lib/data.ts"), "utf8");
const routes = [];
function walk(dir) { for (const item of fs.readdirSync(dir, { withFileTypes: true })) { const full = path.join(dir, item.name); if (item.isDirectory()) walk(full); else if (item.name === "page.tsx" && full.includes(`${path.sep}museum${path.sep}`)) routes.push(path.relative(root, full)); } }
walk(path.join(root, "src/app"));
const findings = [
  { name: "museum artifact model", pass: source.includes("museumArtifacts") && source.includes("FHM-000001") },
  { name: "unique accession numbers", pass: new Set((source.match(/FHM-\d{6}/g) || [])).size === (source.match(/FHM-\d{6}/g) || []).length },
  { name: "archive validation utility", pass: fs.existsSync(path.join(root, "src/lib/museum.ts")) },
  { name: "museum route coverage", pass: routes.length >= 15, detail: `${routes.length} route files` },
  { name: "privacy-safe empty document/provenance inputs", pass: source.includes("historicalDocuments: HistoricalDocument[] = []") && source.includes("provenanceRecords: ProvenanceRecord[] = []") },
];
const report = { generatedAt: new Date().toISOString(), status: findings.every((finding) => finding.pass) ? "PASS" : "FAIL", findings, notes: ["Structural checks only; browser viewers, print dialogs, rights review, and publication approval require separate verification."] };
fs.mkdirSync(path.join(root, "reports/phase-18"), { recursive: true });
fs.writeFileSync(path.join(root, "reports/phase-18/museum-audit.json"), JSON.stringify(report, null, 2) + "\n");
for (const finding of findings) console.log(`${finding.pass ? "PASS" : "FAIL"} ${finding.name}${finding.detail ? `: ${finding.detail}` : ""}`);
if (!report.findings.every((finding) => finding.pass)) process.exitCode = 1;
