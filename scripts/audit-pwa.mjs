import fs from "node:fs";
import path from "node:path";
const root=process.cwd(), errors=[];
const read=(file)=>fs.readFileSync(path.join(root,file),"utf8");
for(const file of ["public/manifest.webmanifest","public/sw.js","public/app-version.json","src/lib/pwa.ts","src/components/pwa.tsx"]){if(!fs.existsSync(path.join(root,file)))errors.push(`Missing ${file}`);}
if(fs.existsSync(path.join(root,"public/manifest.webmanifest"))){const manifest=JSON.parse(read("public/manifest.webmanifest"));for(const key of ["id","name","short_name","start_url","scope","display","icons","shortcuts","lang","dir"]){if(!(key in manifest))errors.push(`Manifest missing ${key}`);}if(manifest.start_url!=="/"||manifest.scope!=="/")errors.push("Manifest identity/scope mismatch");for(const icon of manifest.icons||[]){const file=path.join(root,"public",icon.src.replace(/^\//,""));if(!fs.existsSync(file))errors.push(`Missing icon ${icon.src}`);}}
if(fs.existsSync(path.join(root,"public/sw.js"))&&!read("public/sw.js").includes("ACTIVATE_UPDATE"))errors.push("Service worker message protocol incomplete");
const result={phase:25,name:"pwa",status:errors.length?"FAIL":"PASS",errors,checkedAt:new Date().toISOString(),notes:["Only same-origin approved public resources are managed by the worker.","Private local drafts, recordings, capsules and manuscripts are outside service-worker caches.","Browser/device installation and offline E2E require production browser testing."]};
console.log(JSON.stringify(result,null,2));if(errors.length)process.exitCode=1;
