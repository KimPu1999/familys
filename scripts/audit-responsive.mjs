import fs from "node:fs";
import path from "node:path";
const root=process.cwd();
const files=[];function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){if(entry.name.startsWith(".")||entry.name==="node_modules"||entry.name===".next")continue;const full=path.join(dir,entry.name);if(entry.isDirectory())walk(full);else if(/\.(tsx|ts|css)$/.test(entry.name))files.push(full)}}walk(path.join(root,"src"));
const source=files.map(file=>fs.readFileSync(file,"utf8")).join("\n");
const findings=[
 {name:"mobile-first container rules",pass:/@media \(max-width:639px\)/.test(source),detail:"Small-mobile overrides are defined."},
 {name:"tablet navigation breakpoint",pass:/xl:hidden/.test(source)&&/xl:flex/.test(source),detail:"Tablet widths use compact navigation until xl."},
 {name:"safe-area support",pass:/safe-area-inset-bottom/.test(source)&&/safe-area-inset-top/.test(source),detail:"Mobile viewport safe-area insets are present."},
 {name:"responsive media defaults",pass:/img,video,svg,canvas\{max-width:100%/.test(source),detail:"Media elements have responsive max-width defaults."},
 {name:"touch target utility",pass:/\.min-touch\{min-width:2.75rem;min-height:2.75rem/.test(source),detail:"A 44px touch-target utility is available."},
 {name:"intentional overflow policy",pass:!/html\s*\{[^}]*overflow-x\s*:\s*hidden/.test(source),detail:"The audit did not find a global overflow concealment rule."},
];
const report={generatedAt:new Date().toISOString(),viewports:[320,360,375,390,414,430,640,768,820,834,1024,1280,1440,1536,1920,2560],findings,notes:["This is a static responsive audit. Browser screenshots, console inspection, and real device testing require browser tooling.","Dense components such as calendars, trees, and galleries may intentionally scroll internally."]};
fs.mkdirSync(path.join(root,"reports"),{recursive:true});fs.writeFileSync(path.join(root,"reports/responsive-audit.json"),JSON.stringify(report,null,2)+"\n");for(const f of findings)console.log(`${f.pass?"PASS":"FAIL"} ${f.name}: ${f.detail}`);if(findings.some(f=>!f.pass))process.exitCode=1;
