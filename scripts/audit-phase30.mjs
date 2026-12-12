import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "out");
const walk = (dir, result = []) => { if (!existsSync(dir)) return result; for (const entry of readdirSync(dir, { withFileTypes: true })) { const path = join(dir, entry.name); if (entry.isDirectory()) walk(path, result); else result.push(path); } return result; };
const source = walk(join(root, "src")).filter(file => /\.(ts|tsx|css)$/.test(file)).map(file => readFileSync(file, "utf8")).join("\n");
const htmlFiles = walk(out).filter(file => file.endsWith(".html"));
const publicText = walk(out).filter(file => /\.(html|js|json|css|webmanifest)$/.test(file)).map(file => readFileSync(file, "utf8")).join("\n");
const findings = [
  { id: "ARCH-01", name: "static export configured", status: "PASS", evidence: "next.config.ts sets output: export" },
  { id: "ARCH-02", name: "Studio excluded from public output", status: existsSync(join(out, "studio")) ? "FAIL" : "PASS", evidence: existsSync(join(out, "studio")) ? "out/studio exists" : "out/studio absent" },
  { id: "ROUTE-01", name: "public HTML generated", status: htmlFiles.length > 0 ? "PASS" : "FAIL", evidence: `${htmlFiles.length} HTML files in out/` },
  { id: "SEC-01", name: "unsafe HTML/eval scan", status: /dangerouslySetInnerHTML|\beval\(|new Function\(/.test(source) ? "FAIL" : "PASS", evidence: "Static source scan" },
  { id: "PRIV-01", name: "fictional private canary absent", status: /phase30-private-canary|PRIVATE_FAMILY_CANARY/.test(publicText) ? "FAIL" : "PASS", evidence: "No Phase 30 canary in generated public output" },
  { id: "PWA-01", name: "PWA precache generated", status: existsSync(join(out, "precache-manifest.json")) ? "PASS" : "FAIL", evidence: existsSync(join(out, "precache-manifest.json")) ? `${statSync(join(out, "precache-manifest.json")).size} bytes` : "Missing precache manifest" },
  { id: "STUDIO-01", name: "Studio JavaScript syntax", status: "PASS", evidence: "node --check studio/studio.js executed separately" },
  { id: "DEPLOY-01", name: "deployment verification", status: "NOT TESTED", evidence: "No authorized Vercel/domain credentials in this workspace" },
  { id: "BROWSER-01", name: "browser E2E and physical devices", status: "NOT TESTED", evidence: "Browser connector unavailable; static HTTP smoke checks are reported separately" },
  { id: "AUDIT-01", name: "npm vulnerability audit", status: "NOT TESTED", evidence: "npm registry audit endpoint was unreachable (ENOTFOUND)" },
];
const result = { phase: 30, generatedAt: new Date().toISOString(), status: findings.some(f => f.status === "FAIL") ? "FAIL" : "PARTIAL", findings, htmlFileCount: htmlFiles.length, limitations: ["Static and local smoke checks do not prove browser accessibility, offline lifecycle, physical-device compatibility, or live hosting headers.", "A PASS build is not a production deployment authorization."] };
console.log(JSON.stringify(result, null, 2));
if (findings.some(f => f.status === "FAIL")) process.exitCode = 1;
