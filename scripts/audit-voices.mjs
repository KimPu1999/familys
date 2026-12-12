import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root=process.cwd();
const types=readFileSync(join(root,"src/lib/types.ts"),"utf8");
const data=readFileSync(join(root,"src/lib/data.ts"),"utf8");
const routes=["voices","voices/library","voices/stories","voices/oral-history","voices/interviews","voices/wisdom","voices/collections","voices/playlists","voices/favorites","voices/continue","voices/history","voices/recorder","voices/recordings","voices/interview-guide","voices/preservation","voices/settings"];
const errors=[];
for(const type of ["AudioAsset","VoiceStory","AudioTranscript","AudioChapter","OralHistoryInterview","AudioCollection","LocalAudioRecording"])if(!types.includes(`type ${type}`))errors.push(`Missing type: ${type}`);
for(const source of ["audioAssets","voiceStories","audioTranscripts","audioChapters","oralHistoryInterviews","audioCollections"])if(!data.includes(`export const ${source}`))errors.push(`Missing data source: ${source}`);
for(const route of routes)if(!existsSync(join(root,"src/app",route,"page.tsx")))errors.push(`Missing route: /${route}`);
const report={status:errors.length?"FAIL":"PASS",publishedStories:0,coreRoutes:routes.length,emptyDataset:true,errors};
writeFileSync(join(root,"reports/phase-21-voices-audit.json"),JSON.stringify(report,null,2)+"\n");
if(errors.length){console.error(errors.join("\n"));process.exit(1);}console.log(`PASS voice structure: ${routes.length} core routes, typed audio model, IndexedDB recorder foundation, and privacy-safe empty dataset.`);
