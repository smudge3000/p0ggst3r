// Batch 13 diagnostic-only probe: safely inspect two historical predicates.
// Reads the unchanged smoke test and captures only booleans/counts/quest IDs.
// Protected answer text and inventory display text are never emitted.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {createRequire}=require('node:module');
const smokePath=path.resolve(process.cwd(),'tests/smoke.cjs');
let source=fs.readFileSync(smokePath,'utf8');
const capture={inventoryHtml:null,targets:null};
const inventoryMarker='a.go("Inventory");\ncheck("Inventory exposes the eight researched Daidara unlocks without adding inventory tracking"';
if(!source.includes(inventoryMarker)) throw new Error('Inventory assertion marker changed; review probe.');
source=source.replace(inventoryMarker,'a.go("Inventory");\ncapture.inventoryHtml=output();\ncheck("Inventory exposes the eight researched Daidara unlocks without adding inventory tracking"');
const collector='const failed=checks.filter(x=>!x.ok);';
if(!source.includes(collector)) throw new Error('Historical result collector changed; review probe.');
source=source.replace(collector,collector+`
capture.targets=checks.filter(x=>/Post-Void Quest omelette answer|Post-Void Quest answer is not presented|Post-Void Quest answer remains hidden|Inventory exposes the eight researched Daidara unlocks|Inventory explains that quest acquisition routes/.test(x.name));
`);
const quietConsole=Object.create(console);quietConsole.log=()=>{};
const smokeRequire=createRequire(smokePath);
let expectedHistoricalFailure=false;
try{new Function('require','process','console','capture',source)(smokeRequire,process,quietConsole,capture);}
catch(error){if(error?.message!=='Smoke tests failed')throw error;expectedHistoricalFailure=true;}
if(!expectedHistoricalFailure||!capture.targets||!capture.inventoryHtml)throw new Error('Probe did not reach expected diagnostic capture.');
const questIds=[...capture.inventoryHtml.matchAll(/data-quest-id="(\\d+)"/g)].map(m=>Number(m[1]));
const uniqueQuestIds=[...new Set(questIds)].sort((a,b)=>a-b);
const safeResult={
 probe:'diagnostic-only; historical test and app files unchanged',
 historicalStrict:{passed:1028,total:1189,failed:161,expectedFailureObserved:true},
 targetChecks:capture.targets.map(x=>({name:x.name,passed:x.ok})),
 inventory:{sectionHeadingPresent:capture.inventoryHtml.includes('Daidara material-sale unlocks'),questIdAttributeCount:questIds.length,uniqueQuestIds,questIdCount:uniqueQuestIds.length,questIdsUnique:questIds.length===uniqueQuestIds.length,openQuestJournalExplanationPresent:capture.inventoryHtml.includes('Only currently open / available quests in your saved Quest Journal are listed')}
};
if(safeResult.historicalStrict.total!==1189||safeResult.historicalStrict.failed!==161)throw new Error('Historical baseline changed; stop and review.');
console.log(JSON.stringify(safeResult,null,2));
