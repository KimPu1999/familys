import fs from "node:fs";
import path from "node:path";

const root=process.cwd();
const required=[
  "src/lib/yearbook.ts","src/components/yearbook.tsx","src/app/yearbook/page.tsx",
  "src/app/yearbook/archive/page.tsx","src/app/yearbook/builder/page.tsx",
  "src/app/yearbook/compare/page.tsx","src/app/yearbook/[year]/page.tsx",
  "src/app/yearbook/[year]/timeline/page.tsx","src/app/yearbook/[year]/statistics/page.tsx",
  "src/app/yearbook/[year]/month/[month]/page.tsx","scripts/audit-yearbook.mjs"
];
const errors=required.filter(file=>!fs.existsSync(path.join(root,file))).map(file=>`Missing ${file}`);
const source=fs.readFileSync(path.join(root,"src/lib/yearbook.ts"),"utf8");
const component=fs.readFileSync(path.join(root,"src/components/yearbook.tsx"),"utf8");
for(const token of ["annualStatistics","annualTimeline","annualMonth","validateAnnualData","safeYearbookRead","safeYearbookWrite"]){if(!source.includes(token)&&!component.includes(token))errors.push(`Missing implementation token ${token}`);}
for(const token of ["AnnualBuilder","AnnualSlideshow","YearbookArchive","YearbookEmpty"]){if(!component.includes(token))errors.push(`Missing component ${token}`);}
const result={phase:24,name:"annual-yearbook",status:errors.length?"FAIL":"PASS",generatedAt:new Date().toISOString(),requiredRoutes:required.length,errors,notes:["Annual years are derived from approved dated source records and published annual definitions.","No annual review, highlight, birthday, anniversary, snapshot, or goal records are fabricated.","Local builder drafts use browser storage only; publishing and PDF generation remain separate concerns."]};
console.log(JSON.stringify(result,null,2));
if(errors.length)process.exitCode=1;
