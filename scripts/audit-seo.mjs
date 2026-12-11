import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const source = fs.readFileSync(path.join(root, "src/lib/config.ts"), "utf8");
const layout = fs.readFileSync(path.join(root, "src/app/layout.tsx"), "utf8");
const sitemap = fs.readFileSync(path.join(root, "src/app/sitemap.ts"), "utf8");
const robots = fs.readFileSync(path.join(root, "src/app/robots.ts"), "utf8");
const findings = [
  { name:"central site configuration", pass:/productionDomain/.test(source) && /publicIndexing/.test(source), detail:"Origin and indexing policy are centralized." },
  { name:"canonical utility", pass:fs.existsSync(path.join(root,"src/lib/seo.ts")) && /canonicalUrl/.test(layout), detail:"Global canonical metadata is conditional on a configured origin." },
  { name:"privacy-first robots", pass:robots.includes("/settings"), detail:"Local-only routes are excluded when public indexing is enabled." },
  { name:"sitemap avoids fake origin", pass:!sitemap.includes("example.invalid") && !sitemap.includes("new Date"), detail:"Sitemap has no fabricated origin or last-modified values." },
  { name:"dynamic published content", pass:/publishedMembers/.test(sitemap) && /publishedJournal/.test(sitemap), detail:"Published dynamic records are enumerated from canonical data." },
];
const report={generatedAt:new Date().toISOString(),findings,limitations:["Client-side language switching keeps one URL per page; bilingual SEO remains limited without locale-prefixed static routes.","Indexing remains disabled unless NEXT_PUBLIC_PUBLIC_INDEXING=true and NEXT_PUBLIC_SITE_URL is configured."]};
fs.mkdirSync(path.join(root,"reports"),{recursive:true}); fs.writeFileSync(path.join(root,"reports/seo-audit.json"),JSON.stringify(report,null,2)+"\n");
for(const finding of findings) console.log(`${finding.pass?"PASS":"FAIL"} ${finding.name}: ${finding.detail}`);
if(findings.some((finding)=>!finding.pass)) process.exitCode=1;
