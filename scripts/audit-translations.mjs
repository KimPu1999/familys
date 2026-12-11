import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const source = fs.readFileSync(path.join(root, "src/lib/i18n.ts"), "utf8");
const provider = fs.readFileSync(path.join(root, "src/app/providers.tsx"), "utf8");
const checks = [
  ["dictionary parity", source, /const mm:\s*Record<keyof typeof en, string>/, "English and Myanmar dictionaries are structurally keyed together."],
  ["supported locale mapping", source, /my-MM/, "Myanmar uses the BCP 47 locale my-MM."],
  ["versioned persistence", provider, /family-language:v1/, "Language preference storage is versioned."],
  ["safe normalization", source, /normalize\("NFC"\)/, "Search/content normalization uses NFC."],
];
const findings = checks.map(([name, haystack, expression, detail]) => ({ name, pass: expression.test(haystack), detail }));
const report = { generatedAt: new Date().toISOString(), structuralChecks: findings, note: "UI dictionary coverage is structural; family-content translation coverage is reported separately and is optional until authorized translations exist." };
fs.mkdirSync(path.join(root, "reports"), { recursive: true });
fs.writeFileSync(path.join(root, "reports/translation-coverage.json"), JSON.stringify(report, null, 2) + "\n");
for (const finding of findings) console.log(`${finding.pass ? "PASS" : "FAIL"} ${finding.name}: ${finding.detail}`);
if (findings.some((finding) => !finding.pass)) process.exitCode = 1;
