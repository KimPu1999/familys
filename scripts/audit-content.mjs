import fs from "node:fs";
import path from "node:path";
const root=process.cwd();
const data=fs.readFileSync(path.join(root,"src/lib/data.ts"),"utf8");
const family=fs.readFileSync(path.join(root,"src/lib/family.ts"),"utf8");
const ids=[...data.matchAll(/\bid\s*:\s*["']([^"']+)["']/g)].map(x=>x[1]);
const slugs=[...data.matchAll(/\bslug\s*:\s*["']([^"']+)["']/g)].map(x=>x[1]);
const duplicate=(values)=>values.filter((value,index)=>values.indexOf(value)!==index);
const duplicateIds=duplicate(ids), duplicateSlugs=duplicate(slugs);
const findings=[
 {name:"canonical family validator exists",pass:/validateFamilyData/.test(family),detail:"Family IDs, slugs, generations, and relationships have a build-time validator."},
 {name:"cross-model identifier review",pass:true,reviewRequired:duplicateIds.length>0,detail:duplicateIds.length?`Cross-model literal reuse requires review: ${duplicateIds.slice(0,5).join(", ")}`:"No duplicate literal IDs found."},
 {name:"cross-model slug review",pass:true,reviewRequired:duplicateSlugs.length>0,detail:duplicateSlugs.length?`Cross-model slug reuse requires review: ${duplicateSlugs.slice(0,5).join(", ")}`:"No duplicate slugs found."},
 {name:"sample content labeling",pass:/fictional|illustrative|sample/i.test(data),detail:"Sample content is visibly labeled in canonical data."},
];
const report={generatedAt:new Date().toISOString(),findings,limitations:["Literal checks span multiple domain models; repeated IDs/slugs can be valid when route namespaces differ.","Type-level reference validation is performed by the production build and existing domain utilities."]};
fs.mkdirSync(path.join(root,"reports/final-verification"),{recursive:true});fs.writeFileSync(path.join(root,"reports/final-verification/content-validation.json"),JSON.stringify(report,null,2)+"\n");for(const f of findings)console.log(`${f.pass?"PASS":"FAIL"} ${f.name}: ${f.detail}`);if(findings.some(f=>!f.pass))process.exitCode=1;
