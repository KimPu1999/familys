import fs from "node:fs";
import path from "node:path";
const root=process.cwd(), out=path.join(root,"out");
if(!fs.existsSync(out))throw new Error("Missing out/; run next build before generating PWA metadata");
const files=[];
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const absolute=path.join(dir,entry.name);if(entry.isDirectory())walk(absolute);else files.push("/"+path.relative(out,absolute).split(path.sep).join("/"));}}
walk(out);
const eligible=files.filter(file=>{const allowed=/\.(?:html|txt|js|css|woff2?|svg|png|ico|webmanifest|json)$/i.test(file);const media=/\.(?:jpe?g|webp|gif|mp3|wav|m4a|mp4|webm|pdf)$/i.test(file);return allowed&&!media&&!file.endsWith("/precache-manifest.json")&&!file.endsWith("/sw.js")&&!file.endsWith("/app-version.json")});
const manifest={schemaVersion:1,generatedAt:new Date().toISOString(),resources:eligible};
fs.writeFileSync(path.join(out,"precache-manifest.json"),JSON.stringify(manifest,null,2));
fs.writeFileSync(path.join(out,"app-version.json"),JSON.stringify({application:"our-family",version:"25.0.0",buildId:process.env.GITHUB_SHA||"phase-25",offlineSchemaVersion:1,buildTimestamp:new Date().toISOString(),releaseNotesId:"phase-25-pwa"},null,2));
console.log(`PWA metadata generated: ${eligible.length} static resources`);
