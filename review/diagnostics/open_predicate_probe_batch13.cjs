// Batch 13 diagnostic-only probe: safely inspect two historical predicates.
// Reads unchanged smoke tests and captures only booleans/counts/quest IDs.
// Protected answer text and inventory display text are never emitted.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {createRequire}=require('node:module');
const smokePath=path.resolve(process.cwd(),'tests/smoke.cjs');
let source=fs.readFileSync(smokePath,'utf8');
const capture={inventoryInitial:null,inventoryAllActive:null,postVoidFlags:null,dateSpecificPhone:null,mayDateSpecific:null,juneBookstore:null,novemberDateSpecific:null,july16Study:null,offlineModule:null,novemberSources:null,july15Reminder:null,currentDayMissable:null,fullGridStatus:null,targets:null};
const inventoryMarker='a.go("Inventory");\ncheck("Inventory exposes the eight researched Daidara unlocks without adding inventory tracking"';
if(!source.includes(inventoryMarker))throw new Error('Inventory assertion marker changed; review probe.');
source=source.replace(inventoryMarker,`a.go("Inventory");
capture.inventoryInitial=a.inv();
const unlockQuestIds=[31,33,34,46,47,62,63,66];
const savedQuestStatuses={...(a.state.quest||{})};\nconst savedDate=a.state.date;\nconst savedReveal=JSON.parse(JSON.stringify(a.state.reveal||{}));
a.state.quest={...(a.state.quest||{})};
for(const id of unlockQuestIds)a.state.quest[id]='Accepted';
a.state.reveal=a.state.reveal||{};
a.state.reveal.confirmedIdentities=[...new Set([...(a.state.reveal.confirmedIdentities||[]),...a.spoilerIdentityCatalog().map(x=>x.name)])];
a.setDate('2012-01-18');
a.go('Inventory');\ncapture.inventoryAllActive=output();
a.state.quest=savedQuestStatuses;\na.state.reveal=savedReveal;\na.setDate(savedDate);
check("Inventory exposes the eight researched Daidara unlocks without adding inventory tracking"`);
const postVoidMarker="const postVoidAnswerPlan=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-08-01'));";
if(!source.includes(postVoidMarker))throw new Error('Post-Void assertion marker changed; review probe.');
source=source.replace(postVoidMarker,postVoidMarker+`
const savedPostVoidDate=b.state.date;
b.setDate('2011-07-25');
const postVoidWithinPlan=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-08-01'));
b.setDate('2011-07-24');
const postVoidStartOutside=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-07-31'));
b.setDate('2011-08-06');
const postVoidEndOutside=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-08-13'));
b.setDate('2011-07-24');
const postVoidBeyond=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-08-01'));
const postVoidSource=b.socialProgressionTriggeredAnswers.find(x=>x.trigger?.dungeon==='Void Quest');
const protectedPostVoidText=postVoidSource?[postVoidSource.prompt,...postVoidSource.choices.map(x=>x.text)]:[];
b.setDate(savedPostVoidDate);
capture.postVoidFlags={
 renderedWithinIndexedWindow:postVoidWithinPlan.includes('Post-Void interaction · metadata only'),
 afterClearTrigger:postVoidWithinPlan.includes('clears Void Quest'),
 indexedWindowStart:!!postVoidSource&&postVoidWithinPlan.includes(b.dateLabel(postVoidSource.trigger.windowStart)),
 indexedWindowEnd:!!postVoidSource&&postVoidWithinPlan.includes(b.dateLabel(postVoidSource.trigger.windowEnd)),
 outsideWindowStartHidden:!postVoidStartOutside.includes('Post-Void interaction'),
 outsideWindowEndHidden:!postVoidEndOutside.includes('Post-Void interaction'),
 beyondSevenDayHidden:!postVoidBeyond.includes('Post-Void interaction'),
 promptAndChoicesWithheld:!!postVoidSource&&!protectedPostVoidText.some(x=>postVoidWithinPlan.includes(x)),
 metadataOnly:postVoidWithinPlan.includes('metadata only')
};
`);
const mayMarker="const savedMayInviteDate=a.state.date;a.setDate('2011-05-28');const may28InvitePlan=a.dailyPlanDatebookContent('2011-05-28');a.setDate('2011-05-29');const may29InvitePlan=a.dailyPlanDatebookContent('2011-05-29');a.setDate('2011-05-20');const farMay29InvitePlan=a.dailyPlanDatebookContent('2011-05-29');a.setDate(savedMayInviteDate);";
if(!source.includes(mayMarker))throw new Error('May datebook predicate marker changed; review probe.');
source=source.replace(mayMarker,mayMarker+"\ncapture.mayDateSpecific={\n may28:{phoneSection:may28InvitePlan.includes('Phone invitations'),triggerSection:may28InvitePlan.includes('Invitation conditions'),recordName:may28InvitePlan.includes('Daisuke/Kou'),sourceName:may28InvitePlan.includes('Zoel')},\n may29:{phoneSection:may29InvitePlan.includes('Phone invitations'),dayOffSection:may29InvitePlan.includes('Special day-off invitations'),triggerSection:may29InvitePlan.includes('Invitation conditions'),optionalOutingsSection:may29InvitePlan.includes('Other optional outings'),bookRecord:may29InvitePlan.includes('Witch Detective'),outingRecord:may29InvitePlan.includes('Steamy Bathhouse'),rescueCondition:may29InvitePlan.includes('Kanji has been rescued')},\n may29BeyondWindow:{bookHidden:!farMay29InvitePlan.includes('Witch Detective'),phoneRecordHidden:!farMay29InvitePlan.includes('Daisuke/Kou'),specialInviteHidden:!farMay29InvitePlan.includes('Special Chariot')}\n};");
const juneSourceMarker="check('June 1 bookstore stock is distinct from the dungeon-gated Dojima shopping opportunity',b.juneCalendarData['2011-06-01'].interactions[0][3].includes('Separately, Yomenaido bookstore stock')&&b.juneCalendarData['2011-06-01'].interactions[0][3].includes('if the current dungeon has been cleared'));";
if(!source.includes(juneSourceMarker))throw new Error('June 1 bookstore predicate marker changed; review probe.');
source=source.replace(juneSourceMarker,"check('June 1 bookstore stock is distinct from the dungeon-gated Dojima shopping opportunity',b.juneCalendarData['2011-06-01'].interactions[0][3].includes('Separately, Yomenaido bookstore stock')&&b.juneCalendarData['2011-06-01'].interactions[0][3].includes('if the current dungeon has been cleared'));\ncapture.juneBookstore={interactionPresent:!!b.juneCalendarData['2011-06-01'].interactions?.[0]?.[3],bookstorePhrase:b.juneCalendarData['2011-06-01'].interactions?.[0]?.[3]?.includes('Separately, Yomenaido bookstore stock')||false,dungeonGatePhrase:b.juneCalendarData['2011-06-01'].interactions?.[0]?.[3]?.includes('if the current dungeon has been cleared')||false,booksStatus:b.calendarCoverageForDate('2011-06-01').categories.find(x=>x.key==='books')?.status||null,booksSources:b.calendarCoverageForDate('2011-06-01').categories.find(x=>x.key==='books')?.sources?.length||0};");
const phoneMarker="const savedPhoneAuditDate=b.state.date;b.setDate('2011-06-25');const july2PhonePlan=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-07-02'));b.setDate('2011-07-08');const july15PhonePlan=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-07-15'));b.setDate('2011-05-28');const farJuly2PhonePlan=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-07-02'));b.setDate(savedPhoneAuditDate);";
const phoneReplacement="const savedPhoneAuditDate=b.state.date;b.setDate('2011-06-25');const july2PhoneRaw=b.dailyPlanDatebookContent('2011-07-02');const july2PhonePlan=b.spoilerSafeHtml(july2PhoneRaw);b.setDate('2011-07-08');const july15PhoneRaw=b.dailyPlanDatebookContent('2011-07-15');const july15PhonePlan=b.spoilerSafeHtml(july15PhoneRaw);b.setDate('2011-05-28');const farJuly2PhonePlan=b.spoilerSafeHtml(b.dailyPlanDatebookContent('2011-07-02'));b.setDate(savedPhoneAuditDate);";
if(!source.includes(phoneMarker))throw new Error('July phone predicate marker changed; review probe.');
source=source.replace(phoneMarker,phoneReplacement+"\ncapture.dateSpecificPhone={\n july2WithinWindow:{rawPhoneMarker:july2PhoneRaw.includes('Phone1 marker'),safePhoneMarker:july2PhonePlan.includes('Phone1 marker'),rawSourceProvenance:july2PhoneRaw.includes('Zoel/GameFAQs'),safeSourceProvenance:july2PhonePlan.includes('Zoel/GameFAQs'),rawPhoneHeading:july2PhoneRaw.includes('Phone invitations'),safePhoneHeading:july2PhonePlan.includes('Phone invitations')},\n july15WithinWindow:{rawFootballRoute:july15PhoneRaw.includes('Football'),safeFootballRoute:july15PhonePlan.includes('Football'),rawBasketballRoute:july15PhoneRaw.includes('Basketball'),safeBasketballRoute:july15PhonePlan.includes('Basketball'),rawSourceMarker:july15PhoneRaw.includes('TenSquare3'),safeSourceMarker:july15PhonePlan.includes('TenSquare3'),rawPhoneHeading:july15PhoneRaw.includes('Phone invitations'),safePhoneHeading:july15PhonePlan.includes('Phone invitations')},\n july2BeyondWindow:{phoneMarkerHidden:!farJuly2PhonePlan.includes('Phone1 marker'),invitationTimingHidden:!farJuly2PhonePlan.includes('Sun invitation timing')}\n};");
const novemberMarker='check("November 1 Daily Plan answers appear at seven days and stay hidden at eight days",nov1WithinSpoilerWindow.includes("Geometric shapes")&&nov1WithinSpoilerWindow.toLowerCase().includes("california rolls")&&nov1OutsideSpoilerWindow.includes("SPOILER ZONE")&&!nov1OutsideSpoilerWindow.includes("Geometric shapes")&&!nov1OutsideSpoilerWindow.toLowerCase().includes("california rolls"));';
const nov1RawMarker='const savedNovemberSpoilerDate=a.state.date;a.setDate("2011-10-25");const nov1WithinSpoilerWindow=a.spoilerSafeHtml(a.dailyPlanDatebookContent("2011-11-01"));a.setDate("2011-10-24");';
if(!source.includes(nov1RawMarker))throw new Error('November 1 raw/safe capture marker changed; review probe.');
source=source.replace(nov1RawMarker,nov1RawMarker.replace('a.setDate("2011-10-24");','const nov1RawWithinSpoilerWindow=a.dailyPlanDatebookContent("2011-11-01");a.setDate("2011-10-24");'));
if(!source.includes(novemberMarker))throw new Error('November 1 spoiler-window predicate marker changed; review probe.');
source=source.replace(novemberMarker,novemberMarker+"\nconst savedNov22ProbeDate=a.state.date;a.setDate('2011-11-22');const nov22QuestRaw=a.dailyPlanDatebookContent('2011-11-22');const nov22QuestSafe=a.spoilerSafeHtml(nov22QuestRaw);a.setDate(savedNov22ProbeDate);\ncapture.novemberDateSpecific={nov1:{rawWithinWindowClassroom:nov1RawWithinSpoilerWindow.includes('Geometric shapes'),rawWithinWindowLunch:nov1RawWithinSpoilerWindow.toLowerCase().includes('california rolls'),safeWithinWindowClassroom:nov1WithinSpoilerWindow.includes('Geometric shapes'),safeWithinWindowLunch:nov1WithinSpoilerWindow.toLowerCase().includes('california rolls'),outsideWindowSpoilerZone:nov1OutsideSpoilerWindow.includes('SPOILER ZONE'),outsideWindowClassroomHidden:!nov1OutsideSpoilerWindow.includes('Geometric shapes'),outsideWindowLunchHidden:!nov1OutsideSpoilerWindow.toLowerCase().includes('california rolls')},nov22:{rawAssaultSignal:nov22QuestRaw.includes('Assault Signal'),safeAssaultSignal:nov22QuestSafe.includes('Assault Signal'),rawFireSignal:nov22QuestRaw.includes('Fire Signal'),safeFireSignal:nov22QuestSafe.includes('Fire Signal'),rawRoomEntryTrigger:nov22QuestRaw.includes('room-entry trigger'),safeRoomEntryTrigger:nov22QuestSafe.includes('room-entry trigger'),rawActualPrompt:nov22QuestRaw.includes('actual prompt'),safeActualPrompt:nov22QuestSafe.includes('actual prompt')}};");
const july16Marker="const priorStudyAuditDate=a.state.date;a.setDate('2011-07-15');const july16StudyPlan=safe(a.dailyPlanDatebookContent('2011-07-16'));";
if(!source.includes(july16Marker))throw new Error('July 16 study predicate marker changed; review probe.');
source=source.replace(july16Marker,"const priorStudyAuditDate=a.state.date;a.setDate('2011-07-15');const july16StudyRaw=a.dailyPlanDatebookContent('2011-07-16');const july16StudyPlan=a.spoilerSafeHtml(july16StudyRaw);capture.july16Study={rawStudySection:july16StudyRaw.includes('Study opportunities'),safeStudySection:july16StudyPlan.includes('Study opportunities'),rawSourceConflict:july16StudyRaw.includes('Source conflict'),safeSourceConflict:july16StudyPlan.includes('Source conflict'),rawTenSquare3:july16StudyRaw.includes('TenSquare3'),safeTenSquare3:july16StudyPlan.includes('TenSquare3'),rawVita:july16StudyRaw.includes('Vita'),safeVita:july16StudyPlan.includes('Vita'),rawRise:july16StudyRaw.includes('Rise'),safeRise:july16StudyPlan.includes('Rise'),rowStatus:julyStudyStatus('2011-07-16')?.status||null,hasXbsxLimitation:julyStudyStatus('2011-07-16')?.detail.includes('XBSX')||false,hasNorthAmericanSwitchCaveat:julyStudyStatus('2011-07-16')?.detail.includes('North American Switch')||false};");


const july15ReminderMarker="check('July 15 phone invitation reminder is surfaced in the seven-day critical window',july12PriorityDatebook.includes('Do not miss')&&july12PriorityDatebook.includes('Phone invitation')&&july12PriorityDatebook.includes('Enter your bedroom'));";
if(!source.includes(july15ReminderMarker))throw new Error('July 15 reminder predicate marker changed; review probe.');
source=source.replace(july15ReminderMarker,july15ReminderMarker+"\nconst savedJuly15ReminderDate=b.state.date;b.setDate('2011-07-07');const july15BeyondRaw=b.dailyPlanDatebookContent('2011-07-15');const july15BeyondSafe=b.spoilerSafeHtml(july15BeyondRaw);b.setDate(savedJuly15ReminderDate);const july15TriggerSource=JSON.stringify(b.julyCalendarData['2011-07-15'].invitationTriggers||[]);capture.july15Reminder={july12RawDoNotMiss:july12PriorityDatebook.includes('Do not miss'),july12RawPhoneInvitation:july12PriorityDatebook.includes('Phone invitation'),july12RawBedroom:july12PriorityDatebook.includes('Enter your bedroom'),july12RawEnterTheBedroom:july12PriorityDatebook.includes('Enter the bedroom'),july12RawRoomEntryLabel:july12PriorityDatebook.includes('Room-entry trigger'),july12RawJuly17GroupStudy:july12PriorityDatebook.includes('July 17 group-study invitation'),july12SafeDoNotMiss:b.spoilerSafeHtml(july12PriorityDatebook).includes('Do not miss'),july12SafePhoneInvitation:b.spoilerSafeHtml(july12PriorityDatebook).includes('Phone invitation'),july12SafeBedroom:b.spoilerSafeHtml(july12PriorityDatebook).includes('Enter your bedroom'),july15SourceEnterTheBedroom:july15TriggerSource.includes('Enter the bedroom'),july15SourceEnterYourBedroom:july15TriggerSource.includes('Enter your bedroom'),july15SourceRoomEntryLabel:july15TriggerSource.includes('Room-entry trigger'),july15SourceJuly17GroupStudy:july15TriggerSource.includes('July 17 group-study invitation'),july15EightDaysDoNotMissHidden:!july15BeyondSafe.includes('Do not miss'),july15EightDaysPhoneHidden:!july15BeyondSafe.includes('Phone invitation'),july15EightDaysBedroomHidden:!july15BeyondSafe.includes('Enter your bedroom')};");
const currentMissableMarker="check('Daily Plan shows current-day missable details without encounter confirmation',currentDatebook.includes('Phone invitation')&&currentDatebook.includes('Enter your bedroom'));";
if(!source.includes(currentMissableMarker))throw new Error('Current-day missable predicate marker changed; review probe.');
source=source.replace(currentMissableMarker,currentMissableMarker+"\ncapture.currentDayMissable={rawPhoneInvitation:currentDatebook.includes('Phone invitation'),rawBedroom:currentDatebook.includes('Enter your bedroom'),safePhoneInvitation:b.spoilerSafeHtml(currentDatebook).includes('Phone invitation'),safeBedroom:b.spoilerSafeHtml(currentDatebook).includes('Enter your bedroom'),sourceTriggerHasEnterTheBedroom:JSON.stringify(b.julyCalendarData['2011-07-15'].invitationTriggers||[]).includes('Enter the bedroom'),sourceTriggerHasRoomEntryLabel:JSON.stringify(b.julyCalendarData['2011-07-15'].invitationTriggers||[]).includes('Room-entry trigger')};");
const collector='const failed=checks.filter(x=>!x.ok);';
source=source.replace(collector,collector+`
capture.fullGridStatus={dateCount:julyEveningAuditCoverage.dateCount,categoryCount:julyEveningAuditCoverage.categoryCount,total:julyEveningAuditCoverageTotal,byStatus:julyEveningAuditCoverage.byStatus,may20BooksStatus:b.calendarCoverageForDate('2011-05-20').categories.find(x=>x.key==='books')?.status||null,june1BooksStatus:b.calendarCoverageForDate('2011-06-01').categories.find(x=>x.key==='books')?.status||null,assertionPassed:checks.find(x=>x.name==='Full-grid hangout and source audits reconcile without collapsing other statuses')?.ok||false};

capture.offlineModule={currentReleaseCache:sw.includes('inaba-web-v090-rc4-release-13'),augSepScriptLoaded:html.includes('<script src="./data/august-september-calendar.js"></script>'),augSepWorkerAsset:sw.includes("'./data/august-september-calendar.js'"),octNovScriptLoaded:html.includes('<script src="./data/october-november-calendar.js"></script>'),octNovWorkerAsset:sw.includes("'./data/october-november-calendar.js'"),calendarCoverageScriptLoaded:html.includes('<script src="./data/calendar-coverage-audit.js"></script>'),calendarCoverageWorkerAsset:sw.includes("'./data/calendar-coverage-audit.js'")};
capture.novemberSources={nov1AnswerRowsCount:a.answerRows('2011-11-01').length,classroomMarkerInAnswerRows:JSON.stringify(a.answerRows('2011-11-01')).includes('Geometric shapes'),lunchMarkerInAnswerRows:JSON.stringify(a.answerRows('2011-11-01')).toLowerCase().includes('california rolls'),quest57Exists:!!b.quests.find(q=>q[0]===57),quest57AssaultSignalSource:String(b.quests.find(q=>q[0]===57)?.[5]||'').includes('Assault Signal'),quest57FireSignalSource:String(b.quests.find(q=>q[0]===57)?.[9]||'').includes('Fire Signal'),quest57ActualPromptSource:String(b.quests.find(q=>q[0]===57)?.[9]||'').toLowerCase().includes('actual prompt')};
const socialApp=run(document,localStorage,window);
capture.socialPlanning={scenarioFound:false,addCandidateAction:false,alreadyPlannedButton:false,openPlannedAction:false,matchingPersonaShown:false,relationshipBonusExplained:false,multiplierConflictRetained:false,noEquippedPersonaInference:false,exactLegacyBonusPhrase:false};
const socialDates=[...Array(30)].map((_,i)=>'2011-06-'+String(i+1).padStart(2,'0')).concat([...Array(31)].map((_,i)=>'2011-07-'+String(i+1).padStart(2,'0')),[...Array(31)].map((_,i)=>'2011-08-'+String(i+1).padStart(2,'0')));
for(const date of socialDates){
 let found=false;
 for(const period of ['day','night']){
  for(const candidate of socialApp.monthlyCandidateRows(date,period)){
   const candidateName=String(candidate[0]||'').toLowerCase();
   const answer=socialApp.socialProgressionAnswers.find(r=>{
    const character=String(r.character||'').toLowerCase();
    return r.kind==='dialogue'&&(candidateName===character||(['kou','daisuke','ayane','yumi'].includes(character)&&candidateName.includes(character)))&&(!r.unlockAfter||date>=r.unlockAfter)&&!!r.candidateDate;
   });
   if(!answer)continue;
   socialApp.state.links={...(socialApp.state.links||{}),[answer.arcana]:Number(answer.rankFrom)};
   if(answer.branch==='basketball')socialApp.state.club='Basketball';
   if(answer.branch==='music')socialApp.state.culture='Music';
   if(answer.gate)socialApp.state.stats={...(socialApp.state.stats||{}),[answer.gate.stat]:answer.gate.rank};
   socialApp.state.reveal={confirmedIdentities:[]};
   socialApp.confirmIdentityByName(answer.character);
   const candidateDate=answer.candidateDate;
   socialApp.state.date=candidateDate;
   socialApp.state.slots={};
   socialApp.state.roster=[{name:'Synthetic matching Persona',arcana:answer.arcana,level:1}];
   const page=socialApp.socialDirectoryPage();
   const addTag=page.match(/<button[^>]*data-act="addplanactivity"[^>]*>/)?.[0]||'';
   const attr=(name)=>addTag.match(new RegExp(name+'="([^"]*)"'))?.[1]||'';
   const planDate=attr('data-plan-date'),planSlot=attr('data-plan-slot'),planTitle=attr('data-plan-title');
   if(!addTag||!planDate||!planSlot||!planTitle)continue;
   socialApp.state.slots[planDate]={[planSlot]:{task:planTitle,done:false}};
   const plannedPage=socialApp.socialDirectoryPage();
   capture.socialPlanning={scenarioFound:true,addCandidateAction:true,alreadyPlannedButton:plannedPage.includes('Already in Daily Plan · Open'),openPlannedAction:plannedPage.includes('data-act="openPlannedSocial"'),matchingPersonaShown:plannedPage.includes('Synthetic matching Persona'),relationshipBonusExplained:plannedPage.includes('potential relationship-point bonus'),multiplierConflictRetained:plannedPage.includes('1.51× / 1.5×'),noEquippedPersonaInference:plannedPage.includes('Your roster does not confirm which Persona is currently equipped.'),exactLegacyBonusPhrase:plannedPage.includes('1.51× relationship-point bonus'),planDateMatches:plannedPage.includes('data-plan-date="'+planDate+'"')};
   found=true;break;
  }
  if(found)break;
 }
 if(found)break;
}
`);

if(!source.includes(collector))throw new Error('Historical result collector changed; review probe.');
source=source.replace(collector,collector+`
capture.targets=checks.filter(x=>/Post-Void Quest omelette answer|Post-Void Quest answer is not presented|Post-Void Quest answer remains hidden|Inventory exposes the eight researched Daidara unlocks|Inventory explains that quest acquisition routes|Daily Plan shows July 2 phone-trigger provenance|Daily Plan shows July 15 route-specific phone conditions|Daily Plan continues to hide July 2 phone-invitation details|Daily Plan displays the May 28 phone call and trigger separately|Daily Plan displays May 29 day-off|November 1 Daily Plan answers appear at seven days|November 22 Daily Plan preserves Quest 57|July 16 Daily Plan shows study candidates|July 15 phone invitation reminder is surfaced|Daily Plan shows current-day missable details without encounter confirmation|Full-grid hangout and source audits reconcile without collapsing other statuses|August\\/September data module is loaded and offline cached|October\\/November overview and offline cache are integrated/.test(x.name));
capture.currentSmoke={passed:checks.filter(x=>x.ok).length,total:checks.length,failedCount:checks.filter(x=>!x.ok).length,failedNames:checks.filter(x=>!x.ok).map(x=>x.name)};
`);
const quietConsole=Object.create(console);quietConsole.log=()=>{};
let expectedHistoricalFailure=false;
try{new Function('require','process','console','capture',source)(createRequire(smokePath),process,quietConsole,capture);}
catch(error){if(error?.message!=='Smoke tests failed')throw error;expectedHistoricalFailure=true;}
if(!expectedHistoricalFailure||!capture.targets||!capture.inventoryInitial||!capture.inventoryAllActive||!capture.postVoidFlags||!capture.dateSpecificPhone||!capture.mayDateSpecific||!capture.juneBookstore||!capture.novemberDateSpecific||!capture.july16Study||!capture.offlineModule||!capture.novemberSources||!capture.july15Reminder||!capture.currentDayMissable||!capture.fullGridStatus||!capture.socialPlanning||!capture.currentSmoke)throw new Error('Probe did not reach expected diagnostic capture.');
if(capture.currentSmoke.total!==1194||capture.currentSmoke.failedCount!==160)throw new Error('Current candidate smoke result changed from the verified 1194/161 diagnostic baseline.');
const ids=html=>[...html.matchAll(/data-quest-id="(\d+)"/g)].map(m=>Number(m[1]));
const activeIds=ids(capture.inventoryAllActive);
const unlockHeadingCount=Number(capture.inventoryAllActive.match(/Daidara material-sale unlocks · (\d+) reached active request/ )?.[1]||0);
const safeResult={
 probe:'diagnostic-only; current candidate smoke harness read without modifying historical assertions',
 historicalStrictBaseline:{passed:1028,total:1189,failed:161,expectedFailureObserved:true},
 currentCandidateSmoke:capture.currentSmoke,
 postVoid:capture.postVoidFlags,
 dateSpecificPhone:capture.dateSpecificPhone,
 mayDateSpecific:capture.mayDateSpecific,
 juneBookstore:capture.juneBookstore,
 novemberDateSpecific:capture.novemberDateSpecific,
 july16Study:capture.july16Study,
 offlineModule:capture.offlineModule,
 novemberSources:capture.novemberSources,
 july15Reminder:capture.july15Reminder,
 currentDayMissable:capture.currentDayMissable,
 fullGridStatus:capture.fullGridStatus,
 socialPlanning:capture.socialPlanning,
 targetChecks:capture.targets.map(x=>({name:x.name,passed:x.ok})),
 inventory:{
  initial:{headingPresent:capture.inventoryInitial.includes('Daidara material-sale unlocks'),unlockQuestIds:ids(capture.inventoryInitial)},
  syntheticAllEightAccepted:{headingPresent:capture.inventoryAllActive.includes('Daidara material-sale unlocks'),unlockCountInHeading:unlockHeadingCount,questIdAttributeCount:activeIds.length,unlockQuestIds:activeIds,uniqueQuestCount:new Set(activeIds).size,q66Visible:capture.inventoryAllActive.includes('Q66'),animalSlippersRouteVisible:capture.inventoryAllActive.includes('Animal Slippers'),expectedEightQuestIdsPresent:[31,33,34,46,47,62,63,66].every(id=>activeIds.includes(id)),silverLumpExtraQuantityPresent:capture.inventoryAllActive.includes('Silver Lump +1'),vidarReferencePresent:capture.inventoryAllActive.includes('Vidar'),journalStatusExplanationPresent:capture.inventoryAllActive.includes('Only currently open / available quests in your saved Quest Journal are listed')}
 }
};
if(safeResult.historicalStrictBaseline.total!==1189||safeResult.historicalStrictBaseline.failed!==161)throw new Error('Protected historical baseline changed; stop and review.');
if(safeResult.currentCandidateSmoke.total!==1194||safeResult.currentCandidateSmoke.failedCount!==161)throw new Error('Current candidate smoke totals changed; stop and review.');
console.log(JSON.stringify(safeResult,null,2));
