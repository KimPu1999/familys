import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const source = fs.readFileSync(path.join(root, "src/lib/data.ts"), "utf8");
const routeFiles = [];
function walk(dir) { for (const item of fs.readdirSync(dir, { withFileTypes: true })) { const full = path.join(dir, item.name); if (item.isDirectory()) walk(full); else if (item.name === "page.tsx" && full.includes(`${path.sep}biographies${path.sep}`)) routeFiles.push(path.relative(root, full)); } }
walk(path.join(root, "src/app"));
const findings = [
  { name: "canonical biographies data", pass: source.includes("export const biographies") },
  { name: "education and career models", pass: source.includes("educationRecords") && source.includes("careerRecords") },
  { name: "biography route files", pass: routeFiles.length >= 10, detail: `${routeFiles.length} route files` },
  { name: "privacy-safe local favorites", pass: fs.existsSync(path.join(root, "src/app/biographies/favorites/page.tsx")) },
];
const report = { generatedAt: new Date().toISOString(), status: findings.every((finding) => finding.pass) ? "PASS" : "FAIL", findings, notes: ["This is a structural audit; linguistic, browser, print-dialog, and human publication approval remain separate gates."] };
fs.mkdirSync(path.join(root, "reports/phase-17"), { recursive: true });
fs.writeFileSync(path.join(root, "reports/phase-17/biography-audit.json"), JSON.stringify(report, null, 2) + "\n");
for (const finding of findings) console.log(`${finding.pass ? "PASS" : "FAIL"} ${finding.name}${finding.detail ? `: ${finding.detail}` : ""}`);
if (!report.findings.every((finding) => finding.pass)) process.exitCode = 1;
