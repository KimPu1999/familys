import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const source = fs.readFileSync(path.join(root, "src/lib/data.ts"), "utf8");
const routes = [];
function walk(dir) { for (const item of fs.readdirSync(dir, { withFileTypes: true })) { const full = path.join(dir, item.name); if (item.isDirectory()) walk(full); else if (item.name === "page.tsx" && full.includes(`${path.sep}achievements${path.sep}`)) routes.push(path.relative(root, full)); } }
walk(path.join(root, "src/app"));
const findings = [
  { name: "canonical achievement model", pass: source.includes("export const achievements: Achievement[]") && source.includes("achievementCategories") },
  { name: "achievement validation utility", pass: fs.existsSync(path.join(root, "src/lib/achievements.ts")) },
  { name: "achievement route coverage", pass: routes.length >= 15, detail: `${routes.length} route files` },
  { name: "empty authorized dataset handled", pass: source.includes("export const achievements: Achievement[] = []") },
];
const report = { generatedAt: new Date().toISOString(), status: findings.every((finding) => finding.pass) ? "PASS" : "FAIL", findings, notes: ["Structural checks only; browser card export, print dialog, screen-reader, rights review, and human publication approval remain separate gates."] };
fs.mkdirSync(path.join(root, "reports/phase-19"), { recursive: true });
fs.writeFileSync(path.join(root, "reports/phase-19/achievement-audit.json"), JSON.stringify(report, null, 2) + "\n");
for (const finding of findings) console.log(`${finding.pass ? "PASS" : "FAIL"} ${finding.name}${finding.detail ? `: ${finding.detail}` : ""}`);
if (!report.findings.every((finding) => finding.pass)) process.exitCode = 1;
