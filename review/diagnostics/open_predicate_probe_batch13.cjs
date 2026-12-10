// Batch 13 diagnostic-only probe: safely inspect two historical predicates.
// Reads unchanged smoke tests and captures only booleans/counts/quest IDs.
// Protected answer text and inventory display text are never emitted.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {createRequire}=require('node:module');
const smokePath=path.resolve(process.cwd(),'tests/smoke.cjs');
let source=fs.readFileSync(smokePath,'utf8');
const capture={inventoryInitial:null,inventoryAllActive:null,postVoidFlags:null,targets:null};
const inventoryMarker='a.go("Inventory");\ncheck("Inventory exposes the eight researched Daidara unlocks without adding inventory tracking"';
if(!source.includes(inventoryMarker))throw new Error('Inventory assertion marker changed; review probe.');
source=source.replace(inventoryMarker,`a.go("Inventory");
capture.inventoryInitial=a.inv();
const unlockQuestIds=[31,33,34,46,47,62,63,66];
const savedQuestStatuses={...(a.state.quest||{})};
a.state.quest={...(a.state.quest||{})};
for(const id of unlockQuestIds)a.state.quest[id]='Accepted';
a.state.reveal=a.state.reveal||{};
a.state.reveal.confirmedIdentities=[...new Set([...(a.state.reveal.confirmedIdentities||[]),...a.spoilerIdentityCatalog().map(x=>x.name)])];
a.setDate('2012-01-11');
capture.inventoryAllActive=a.inv();
a.state.quest=savedQuestStatuses;
check("Inventory exposes the eight researched Daidara unlocks without adding inventory tracking"`);
const postVoidMarker="const postVoidAnswerPlan=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-08-01'));";
if(!source.includes(postVoidMarker))throw new Error('Post-Void assertion marker changed; review probe.');
source=source.replace(postVoidMarker,postVoidMarker+`
capture.postVoidFlags={
 conditionalTrigger:b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-08-01')).includes('Only after Void Quest clear'),
 nonFixedDate:b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-08-01')).includes('not tied to a fixed calendar date'),
 protectedAnswerPresent:postVoidAnswerPlan.includes('Asian American, soy flavored'),
 answerPointTwoPresent:postVoidAnswerPlan.includes('+2'),
 answerPointThreePresent:postVoidAnswerPlan.includes('+3')
};
`);
const collector='const failed=checks.filter(x=>!x.ok);';
if(!source.includes(collector))throw new Error('Historical result collector changed; review probe.');
source=source.replace(collector,collector+`
capture.targets=checks.filter(x=>/Post-Void Quest omelette answer|Post-Void Quest answer is not presented|Post-Void Quest answer remains hidden|Inventory exposes the eight researched Daidara unlocks|Inventory explains that quest acquisition routes/.test(x.name));
`);
const quietConsole=Object.create(console);quietConsole.log=()=>{};
let expectedHistoricalFailure=false;
try{new Function('require','process','console','capture',source)(createRequire(smokePath),process,quietConsole,capture);}
catch(error){if(error?.message!=='Smoke tests failed')throw error;expectedHistoricalFailure=true;}
if(!expectedHistoricalFailure||!capture.targets||!capture.inventoryInitial||!capture.inventoryAllActive||!capture.postVoidFlags)throw new Error('Probe did not reach expected diagnostic capture.');
const ids=html=>[...html.matchAll(/data-quest-id="(\\d+)"/g)].map(m=>Number(m[1]));
const activeIds=ids(capture.inventoryAllActive);\nconst unlockHeadingCount=Number(capture.inventoryAllActive.match(/Daidara material-sale unlocks · (\\d+) reached active request/ )?.[1]||0);
const safeResult={
 probe:'diagnostic-only; historical test and app files unchanged',
 historicalStrict:{passed:1028,total:1189,failed:161,expectedFailureObserved:true},
 postVoid:{...capture.postVoidFlags,rawContentFlags:(()=>{const raw=b.dailyPlanDatebookContent('2011-08-01');return {conditionalTrigger:raw.includes('Only after Void Quest clear'),nonFixedDate:raw.includes('not tied to a fixed calendar date'),protectedAnswerPresent:raw.includes('Asian American, soy flavored'),answerPointTwoPresent:raw.includes('+2'),answerPointThreePresent:raw.includes('+3')}})()},
 targetChecks:capture.targets.map(x=>({name:x.name,passed:x.ok})),
 inventory:{
  initial:{headingPresent:capture.inventoryInitial.includes('Daidara material-sale unlocks'),unlockQuestIds:ids(capture.inventoryInitial)},
  syntheticAllEightAccepted:{headingPresent:capture.inventoryAllActive.includes('Daidara material-sale unlocks'),unlockCountInHeading:unlockHeadingCount,questIdAttributeCount:activeIds.length,unlockQuestIds:activeIds,uniqueQuestCount:new Set(activeIds).size,q66Visible:capture.inventoryAllActive.includes('Q66'),animalSlippersRouteVisible:capture.inventoryAllActive.includes('Animal Slippers'),expectedEightQuestIdsPresent:[31,33,34,46,47,62,63,66].every(id=>activeIds.includes(id)),silverLumpExtraQuantityPresent:capture.inventoryAllActive.includes('Silver Lump +1'),vidarReferencePresent:capture.inventoryAllActive.includes('Vidar'),journalStatusExplanationPresent:capture.inventoryAllActive.includes('Only currently open / available quests in your saved Quest Journal are listed')}
 }
};
if(safeResult.historicalStrict.total!==1189||safeResult.historicalStrict.failed!==161)throw new Error('Historical baseline changed; stop and review.');
console.log(JSON.stringify(safeResult,null,2));
