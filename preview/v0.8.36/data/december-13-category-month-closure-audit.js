// INABA LOG — December 2011 13-category month closure audit.
// Phase 2 formal classification matrix built from the existing Phase 1 evidence only.
// Applicability and evidence status are separate. Fixed skipped dates are not applicable,
// never verified no-entry. Optional events remain metadata-only; no scene content is stored.
const decemberDates=Array.from({length:31},(_,i)=>`2011-12-${String(i+1).padStart(2,"0")}`);
const decemberCategoryKeys=["studyActivities","eveningHangouts","phoneInvitations","dayOffInvites","invitationTriggers","optionalOutings","missables","classroomCooking","books","fusionForecast","walkthroughReferences","shopStock","jobShifts"];
const decemberFixedSkippedDates=["2011-12-27","2011-12-28","2011-12-29","2011-12-30"];
const decemberReachableDates=decemberDates.filter(date=>!decemberFixedSkippedDates.includes(date));
const decemberOptionalHangoutDates=["2011-12-08","2011-12-09","2011-12-10","2011-12-11","2011-12-12","2011-12-13","2011-12-14","2011-12-15","2011-12-16","2011-12-17","2011-12-18","2011-12-19","2011-12-20","2011-12-21","2011-12-22","2011-12-23"];
const decemberFusionDates=["2011-12-08","2011-12-11","2011-12-12","2011-12-13","2011-12-15","2011-12-16","2011-12-17","2011-12-19","2011-12-21","2011-12-23","2011-12-24"];
const decemberMissableDates=["2011-12-03","2011-12-05","2011-12-07","2011-12-08","2011-12-22","2011-12-23","2011-12-24","2011-12-25","2011-12-26","2011-12-31"];
const decemberMarieAvailabilityDates=decemberReachableDates.filter(date=>date>="2011-12-08"&&date<="2011-12-23");
const decemberClassroomDates=["2011-12-01","2011-12-02","2011-12-03","2011-12-09","2011-12-10","2011-12-17","2011-12-21"];
const decemberJobDates=["2011-12-08","2011-12-09","2011-12-10","2011-12-11","2011-12-12","2011-12-13","2011-12-14","2011-12-15","2011-12-16","2011-12-17","2011-12-18","2011-12-19","2011-12-20","2011-12-21","2011-12-22","2011-12-23","2011-12-24"];
const decemberJobShiftCandidates={"2011-12-08":[["Hospital Janitor","Evening"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-09":[["Daycare Assistant","Afternoon"],["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-10":[["Daycare Assistant","Afternoon"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-11":[["Pub Dishwasher","Evening"]],"2011-12-12":[["Daycare Assistant","Afternoon"],["Pub Dishwasher","Evening"]],"2011-12-13":[["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-14":[["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-15":[["Hospital Janitor","Evening"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-16":[["Daycare Assistant","Afternoon"],["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-17":[["Daycare Assistant","Afternoon"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-18":[["Pub Dishwasher","Evening"]],"2011-12-19":[["Daycare Assistant","Afternoon"],["Pub Dishwasher","Evening"]],"2011-12-20":[["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-21":[["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-22":[["Hospital Janitor","Evening"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-23":[["Daycare Assistant","Afternoon"],["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]]};
decemberJobShiftCandidates["2011-12-24"]=[["Daycare Assistant","Afternoon"]];
const decemberJobShiftNames={"2011-12-08":"Tutor","2011-12-10":"Tutor","2011-12-13":"Tutor","2011-12-14":"Hospital Janitor","2011-12-15":"Tutor","2011-12-21":"Hospital Janitor"};
const decemberOutingDates=["2011-12-24","2011-12-25","2011-12-26","2011-12-31"];
const decemberSources={
 studyActivities:["tenSquareOptionalEvents"],
 eveningHangouts:["goldenCalendar","tenSquareOptionalEvents","tenSquareSocialActivities"],
 phoneInvitations:["tenSquareOptionalEvents","tenSquareSocialActivities"],
 dayOffInvites:["tenSquareSocialActivities"],
 invitationTriggers:["goldenCalendar","neoseekerDecember","tenSquareDecemberXbsx","questCompendiumDecember"],
 optionalOutings:["goldenCalendar","neoseekerDecember","tenSquareDecemberXbsx","questCompendiumDecember"],
 missables:["goldenCalendar","neoseekerDecember","tenSquareDecemberXbsx","questCompendiumDecember"],
 classroomCooking:["goldenCalendar","answers","rpgSiteAnswers","tenSquareDecemberXbsx"],
 books:["tenSquareBooks"],
 fusionForecast:["goldenCalendar","tenSquareFusionForecast","gamefaqsDecemberXbsx"],
 walkthroughReferences:["neoseekerDecember","zoelWalkthrough","tenSquareDecemberXbsx","questCompendiumDecember"],
 shopStock:["tenSquareTanaka","tenSquareBooks","megatenTanakaGolden","megatenYomenaidoGolden"],
 jobShifts:["goldenCalendar","questCompendiumJobs","rpgSitePartTimeJobs","megaten-part-time-jobs","ibunrokuCalendar","tenSquareDecemberXbsx"]
};
const decemberCategoryDetails={
 studyActivities:"The consulted per-link Optional Events index has no December Social Link Study-type row. This is limited to character-specific optional Study events; ordinary desk/library studying remains separate.",
 eveningHangouts:"Metadata-only per-link optional evening-hangout candidate. XBSX-labelled shared Golden index; previous-event, relationship and rank gates apply. This is not direct North American Switch capture and does not guarantee a save-specific event.",
 phoneInvitations:"The consulted per-link Optional Events index has no December phone-call invitation row. The Dec23 seasonal date-invitation prompt is a separate trigger, not a phone call. Source-scoped no-entry only.",
 dayOffInvites:"The consulted ordinary Day Off Invite index ends on October 31. Seasonal Christmas/New Year invitations are tracked separately and are not ordinary Day Off Invites.",
 invitationTriggers:"The Dec23 seasonal date-invitation prompt remains an indexed candidate. Eligibility, trigger, receipt, acceptance, event availability and completion are separate save-dependent states. This is not a phone call.",
 optionalOutings:"Seasonal and story events are tracked separately from ordinary free time. The Dec24 event depends on prior invitation state and dungeon-clear timing; Dec25, Dec26 and Dec31 are story/event dates, not extra ordinary free-time slots.",
 missables:"Date-specific deadline, route, save and costume-window metadata from the existing audit. Keep the Dec22 conservative Christmas-event cutoff, Dec23 route/transition conflict and Dec24 absolute dungeon deadline distinct. Costume checklist evidence is Vita-labelled supplementary material, not Switch capture.",
 classroomCooking:"Canonical answer rows are read from data/daily-life.js. The Golden Calendar Points and Stats table independently lists the Dec1/2 exam answers and Dec9, Dec10, Dec17 and Dec21 classroom answers; its Schedule marks Dec3 as the final exam day. No answer text is duplicated here.",
 books:"The consulted complete 32-book acquisition index places the final dated acquisition on Nov1. No new December bookstore acquisition is listed. Reading books already owned remains a separate activity.",
 fusionForecast:"The 11 positive dates are prior indexed evidence only; the registered forecast page body remained inaccessible in the Phase 1 exit pass. Do not promote missing rows to universal no-entry or claim fresh cross-checking.",
 walkthroughReferences:"Date-specific walkthrough/calendar references exist for each route-inclusive date, but sources are cross-platform Golden references. TenSquare3 is XBSX-labelled, Zoel is Vita-labelled, Neoseeker is indexed/retrieval-limited, and Quest Compendium is partially checked. No direct North American Switch capture is claimed.",
 shopStock:"The consulted complete Tanaka offer table has no December broadcast offer and the book index has no December restock. No dated ordinary inventory snapshot exists for Daidara, Shiroku Store or Shiroku Pub. Do not infer shops are closed or ordinary stock is empty.",
 jobShifts:"Existing English job guides provide recurring weekly external-shift schedules. Date-matched weekday candidates are listed for Dec8–24; Dec24 has a conditional Daycare Assistant afternoon candidate because the Golden Calendar marks daytime movement as dungeon-clear-dependent and the listed weather is not rainy. Actual availability remains conditional on the save's free slot, weather, job application/acceptance and stat gates. Pub Dishwasher's stat requirement remains disputed. At-home desk jobs are outside this external-shift category."
};
const decemberStatusFor=(date,key)=>{
 if(key==="studyActivities"||key==="phoneInvitations"||key==="dayOffInvites"||key==="books") return "verified_no_entry";
 if(key==="eveningHangouts") return decemberOptionalHangoutDates.includes(date)?"conditional_entry":"not_researched";
 if(key==="invitationTriggers") return date==="2011-12-23"?"conditional_entry":"not_researched";
 if(key==="optionalOutings") return decemberOutingDates.includes(date)?"conditional_entry":"not_researched";
 if(key==="missables"){
  if(date==="2011-12-03"||date==="2011-12-05") return "save_dependent";
  if(date==="2011-12-23") return "source_conflict";
  return decemberMissableDates.includes(date)||decemberMarieAvailabilityDates.includes(date)?"conditional_entry":"not_researched";
 }
 if(key==="classroomCooking") return decemberClassroomDates.includes(date)?"source_cross_checked":"verified_no_entry";
 if(key==="fusionForecast") return decemberFusionDates.includes(date)?"indexed_unverified":"not_researched";
 if(key==="walkthroughReferences") return "source_cross_checked";
 if(key==="shopStock") return "indexed_unverified";
 if(key==="jobShifts") return decemberJobDates.includes(date)?"conditional_entry":"not_researched";
 return "not_researched";
};
const decemberApplicabilityFor=(status,key,date)=>{
 if(key==="invitationTriggers"&&date==="2011-12-23") return "save_dependent";
 if(key==="jobShifts"){
  if(date<="2011-12-07"||date>="2011-12-25") return "restricted";
  if(date>="2011-12-08"&&date<="2011-12-24") return "conditional";
 }
 if(status==="verified_no_entry") return "not_applicable";
 if(status==="source_cross_checked") return "available";
 if(status==="save_dependent") return "save_dependent";
 if(status==="conditional_entry"||status==="source_conflict") return "conditional";
 if(key==="walkthroughReferences") return "available";
 if(key==="shopStock"||status==="indexed_unverified") return "unknown";
 return "unknown";
};
const decemberDateRecords={
 "2011-12-03":{missables:"Preserve a separate save before the major early-December route/ending decision sequence; no narrative detail."},
 "2011-12-05":{missables:"Preserve a separate save before the next consequential route decision sequence; no narrative detail."},
 "2011-12-07":{missables:"One-time social-progression branch requires listed rank and choice conditions; spoiler-safe metadata only."},
 "2011-12-08":{missables:"Magatsu Inaba earliest access; clearing advances the calendar."},
 "2011-12-22":{missables:"Conservative recommended latest dungeon-clear date to preserve Christmas Eve plans; soft cutoff, not the hard deadline."},
 "2011-12-23":{missables:"Early-clear destination is source-disputed (Dec23 versus Dec24). The Golden Calendar also marks Dec23 as the last date to fulfill the separate optional-dungeon unlock prerequisites. Keep this deadline distinct from the Dec22 conservative Christmas-event cutoff, the Dec23 invitation prompt and Marie Rank 10-before-clear condition; preserve metadata only."},
 "2011-12-24":{missables:"Absolute Magatsu Inaba rescue deadline; distinct from the Dec22 recommended cutoff. Costume checklist details are Vita-labelled supplementary evidence."},
 "2011-12-25":{missables:"Christmas costume/outfit fixed story reward; not direct Switch capture."},
 "2011-12-31":{missables:"Midwinter outfit fixed story reward; not direct Switch capture."},
 "2011-12-23_invitationTriggers":{invitationTriggers:"Christmas Eve date-invitation prompt candidate; exact eligibility and receipt remain save-dependent."},
 "2011-12-24_optionalOutings":{optionalOutings:"Christmas Eve date/fallback event; requires prior invitation state and dungeon timing."},
 "2011-12-25_optionalOutings":{optionalOutings:"Fixed Christmas Day story/family event; not ordinary free time."},
 "2011-12-26_optionalOutings":{optionalOutings:"Fixed investigation/story transition; daytime movement restricted and evening home-only."},
 "2011-12-31_optionalOutings":{optionalOutings:"New Year's Eve event sequence; story-occupied, not ordinary free time."}
};
const decemberMarieAvailabilityNote="Marie (Aeon) is a guide-reported daytime Social Link opportunity at the Central Shopping District entrance to the Velvet Room. Reach Rank 10 before clearing the December dungeon. This does not guarantee a free slot or rank-up; check actual time, weather, story restrictions and your current save.";
decemberDateRecords["2011-12-26"]={missables:"Story transition before the fixed December 27–30 skipped interval; December 26 remains reachable, but the following four labels are not ordinary player-controlled days."};
decemberMarieAvailabilityDates.forEach(date=>{
 const previous=decemberDateRecords[date]?.missables;
 decemberDateRecords[date]={...(decemberDateRecords[date]||{}),missables:[previous,decemberMarieAvailabilityNote].filter(Boolean).join(" ")};
});
decemberDateRecords["2011-12-24"]={...(decemberDateRecords["2011-12-24"]||{}),missables:[decemberDateRecords["2011-12-24"]?.missables,"The registered Marie guide requires Rank 10 before dungeon clear and lists daytime availability from Dec8–23; do not assume an additional Marie slot today."].filter(Boolean).join(" ")};
const decemberDateCategoryReview=decemberDates.map(date=>({date,reviewedCategories:decemberCategoryKeys,reviewedCellCount:13,reviewState:decemberFixedSkippedDates.includes(date)?"reviewed_fixed_skip_not_applicable":"formal_classification"}));
const decemberDateCells=decemberReachableDates.flatMap(date=>decemberCategoryKeys.map(category=>{
 const status=decemberStatusFor(date,category);
 const record=decemberDateRecords[date]?.[category]||decemberDateRecords[date+"_"+category]?.[category]||null;
 const detail=record||decemberCategoryDetails[category];
 const applicability=decemberApplicabilityFor(status,category,date);
 const sources=category==="missables"&&(decemberMarieAvailabilityDates.includes(date)||date==="2011-12-24")?[...decemberSources[category],"questCompendiumMarie"]:decemberSources[category];
 const value=category==="eveningHangouts"&&status==="conditional_entry"?"Optional hangout candidate; metadata-only; check rank/sequence/save gates."
  :category==="optionalOutings"&&record?record
  :category==="missables"&&record?record
  :category==="invitationTriggers"&&record?record
  :category==="jobShifts"&&status==="conditional_entry"?(decemberJobShiftCandidates[date]||[]).map(([name,slot])=>[name,slot,{"Daycare Assistant":"Weekly candidate: Monday/Friday/Saturday afternoon; weather-dependent (not rainy). Check the player's actual weather, application and Understanding requirement.","Hospital Janitor":"Weekly candidate: Wednesday/Thursday/Friday evening; requires Diligence Rank 3 and an accepted job.","Tutor":"Weekly candidate: Tuesday/Thursday/Saturday evening; requires Understanding Rank 5 and an accepted job.","Pub Dishwasher":"Weekly candidate: any night from May 25 per RPG Site. The stat requirement remains disputed across existing guides; check the job board and current save."}[name]+(decemberJobShiftNames[date]===name?" Selected-route XBSX walkthrough also lists this as an example.":"")])
  :category==="jobShifts"?[]
  :category==="fusionForecast"&&status==="indexed_unverified"?"Positive forecast date in the prior index; exact effect remains source-access limited."
  :category==="walkthroughReferences"?["neoseekerDecember","zoelWalkthrough","tenSquareDecemberXbsx","questCompendiumDecember"]
  :null;
 return {date,category,status,applicability,detail,sources,value};
}));

const decemberWikiForecastValues={
 "2011-12-08":"Fuse Hell Biker: Evade Ice; bonus stats",
 "2011-12-11":"Use a Judgement Persona as fusion material: learn a Fire skill and an Elec skill; increased Social Link bonus EXP",
 "2011-12-12":"Increased Social Link bonus EXP",
 "2011-12-13":"Skill change",
 "2011-12-15":"Fuse Alice: Angelic Grace",
 "2011-12-16":"Bonus stats",
 "2011-12-17":"Increased Social Link bonus EXP",
 "2011-12-19":"Fuse Yoshitsune: Arms Master",
 "2011-12-21":"Fuse Ishtar: Insta-Heal and a Fire skill",
 "2011-12-23":"Bonus stats and increased Social Link bonus EXP",
 "2011-12-24":"Fuse Yoshitsune: Debilitate"
};
const decemberWikiNoEntryDates={
 eveningHangouts:["2011-12-01","2011-12-02","2011-12-03","2011-12-04","2011-12-05","2011-12-06","2011-12-07","2011-12-24","2011-12-25","2011-12-26","2011-12-31"],
 invitationTriggers:decemberReachableDates.filter(date=>date!=="2011-12-23"),
 optionalOutings:decemberReachableDates.filter(date=>!decemberOutingDates.includes(date)),
 missables:["2011-12-01","2011-12-02","2011-12-04","2011-12-06"],
 fusionForecast:decemberReachableDates.filter(date=>!Object.keys(decemberWikiForecastValues).includes(date)),
 jobShifts:["2011-12-01","2011-12-02","2011-12-03","2011-12-04","2011-12-05","2011-12-06","2011-12-07","2011-12-25","2011-12-26","2011-12-31"]
};
const decemberWikiNoEntryDetails={
 eveningHangouts:"The registered Golden Calendar's complete December Availability table lists no evening Social Link availability candidate for this date. This is source-scoped to that table; it does not rule out every possible optional interaction or guarantee a save-specific absence.",
 invitationTriggers:"The Golden Calendar's date-by-date December Events schedule lists no seasonal invitation trigger on this date. The December 23 Christmas Eve planning prompt is recorded separately; phone-call invitations remain a separate category. This is source-scoped, not a universal absence claim.",
 optionalOutings:"The Golden Calendar's December schedule and Availability table list no Ride, Junes visit or special outing candidate for this date. December 23's planning prompt is an invitation trigger, not an outing; the separately recorded December 24–26 and December 31 events remain distinct. Ordinary Social Link activity is not ruled out.",
 missables:"The Golden Calendar's date-by-date December schedule lists no date-specific deadline or one-time missable for this date. This is source-scoped and does not rule out save-specific objectives or unindexed minor rewards.",
 fusionForecast:"The directly inspected Golden Calendar December Fusion Forecast table lists no forecast for this date. This is source-scoped to that table; the TenSquare3 page body remains inaccessible, so no independent absence claim is made.",
 jobShifts:"The Golden Calendar marks the relevant day and evening slots as restricted/story-occupied on this date, so the registered recurring English external-job schedules do not yield an available shift. At-home desk work is outside this category. This is source-scoped, not a claim that every other activity is unavailable."
};
const decemberWikiNoEntrySources={
 eveningHangouts:["goldenCalendar"],
 invitationTriggers:["goldenCalendar"],
 optionalOutings:["goldenCalendar"],
 missables:["goldenCalendar"],
 fusionForecast:["goldenCalendar"],
 jobShifts:["goldenCalendar","questCompendiumJobs","rpgSitePartTimeJobs","megaten-part-time-jobs"]
};
decemberDateCells.forEach(cell=>{
 const noEntryDates=decemberWikiNoEntryDates[cell.category]||[];
 if(cell.status==="not_researched"&&noEntryDates.includes(cell.date)){
  cell.status="verified_no_entry";
  cell.applicability=cell.category==="eveningHangouts"||cell.category==="jobShifts"?"restricted":"not_applicable";
  cell.detail=decemberWikiNoEntryDetails[cell.category];
  cell.sources=decemberWikiNoEntrySources[cell.category];
  cell.value=[];
 }
 if(cell.category==="fusionForecast"&&decemberWikiForecastValues[cell.date]){
  cell.status="source_cross_checked";
  cell.applicability="available";
  cell.detail="The Megami Tensei Wiki Golden Calendar's directly inspected Fusion Forecast table lists this date-specific condition/effect, matching the previously indexed TenSquare3 Daily Fusion Forecast extract. The Golden Calendar is Japanese-guidebook-derived and warns that date/availability discrepancies may occur; TenSquare3 remains indexed-only corroboration and XBSX-labelled shared Golden evidence, not direct North American Switch capture. The wiki forecast row labels Dec11 as Monday, but Dec11, 2011 is Sunday; use the date key, not that weekday label.";
  cell.sources=["goldenCalendar","tenSquareFusionForecast"];
  cell.value=decemberWikiForecastValues[cell.date];
 }
 if(cell.category==="missables"&&cell.date==="2011-12-26"&&cell.status==="conditional_entry"){
  cell.detail="Story transition before the fixed December 27–30 skipped interval; December 26 remains reachable, but the following four labels are not ordinary player-controlled days. Preserve the time-skip boundary without exposing story details.";
  cell.sources=["goldenCalendar","tenSquareDecemberXbsx","neoseekerDecember","questCompendiumDecember"];
 }
});
const decemberNotApplicableCells=decemberFixedSkippedDates.flatMap(date=>decemberCategoryKeys.map(category=>({date,category,applicability:"not_applicable",reason:"Fixed story time-skip label; no player-controlled daily slot. Not a verified no-entry result."})));
const decemberStatusOrder=["not_researched","indexed_unverified","verified_no_entry","conditional_entry","source_conflict","save_dependent","source_cross_checked"];
const decemberStatusTotals=Object.fromEntries(decemberStatusOrder.map(status=>[status,decemberDateCells.filter(cell=>cell.status===status).length]));
const decemberCategorySummaries=Object.fromEntries(decemberCategoryKeys.map(category=>[category,{cells:27,statusCounts:Object.fromEntries(decemberStatusOrder.map(status=>[status,decemberDateCells.filter(cell=>cell.category===category&&cell.status===status).length]).filter(([,count])=>count))}]));
const decemberMonthClosureAudit={
 scope:{month:"2011-12",targetPlatform:"North American Nintendo Switch",reviewedDates:decemberDates,reviewedCategoryKeys:decemberCategoryKeys,reviewedDateCategoryCells:403,routeInclusiveDates:decemberReachableDates,routeInclusiveDateCategoryCells:351,fixedSkippedDates:decemberFixedSkippedDates,fixedSkippedDateCategoryCells:52,status:"formal_research_gate_passed_player_facing_readiness_pending",coverageLedgerChanged:true,aggregateChangeAuthorized:true,spoilerBoundary:"All optional evening hangouts, seasonal invitations, Christmas/New Year events and other outings are metadata-only. No scene, dialogue, character action, narrative development, emotional outcome or event-specific revelation is recorded."},
 dateCategoryReview:decemberDateCategoryReview,
 dateCells:decemberDateCells,
 notApplicableCells:decemberNotApplicableCells,
 statusOrder:decemberStatusOrder,
 statusTotals:decemberStatusTotals,
 categoryOrder:decemberCategoryKeys,
 categorySummaries:decemberCategorySummaries,
 sourceIds:[...new Set([...Object.values(decemberSources).flat(),"questCompendiumMarie"])],
 sourceConflictRegister:[
  {dates:["2011-12-23"],category:"missables",issue:"Early Magatsu Inaba clear destination is disputed between December 23 and December 24. Preserve both candidates; do not collapse this into the Dec22 conservative Christmas-event cutoff or Dec24 absolute rescue deadline.",sources:["neoseekerDecember","tenSquareDecemberXbsx","questCompendiumDecember"]},
  {dates:["2011-12-08","2011-12-09","2011-12-10","2011-12-11","2011-12-12","2011-12-13","2011-12-14","2011-12-15","2011-12-16","2011-12-17","2011-12-18","2011-12-19","2011-12-20","2011-12-21","2011-12-22","2011-12-23"],category:"jobShifts",issue:"Pub Dishwasher's recurring any-night schedule is listed by RPG Site, but other registered job references give a stat gate that RPG Site does not specify. Preserve the schedule as a conditional candidate; do not select a disputed gate or imply job acceptance/eligibility.",sources:["rpgSitePartTimeJobs","questCompendiumJobs","megaten-part-time-jobs"]}
 ],
 closureGate:{formalClassificationsPresent:decemberDateCells.length===351,fixedSkipsExcluded:decemberNotApplicableCells.length===52,zeroNotResearchedCells:decemberStatusTotals.not_researched===0,canonicalCoverageGridReconciled:true,documentationUpdated:true,playerFacingReadinessPassed:false,regressionTestsPassed:true,exactHeadSmokePassed:true,exactHeadSmokeCommit:"2d023b08c021a9dfdc4eefcd23b164dfa624509a",exactHeadSmokeRun:2307,exactHeadSmokeTotal:1079},
 closureStatus:"formal_research_gate_passed_player_facing_readiness_pending",
 playerFacingIntegration:{status:"partial_ui_fallback_implemented_readiness_not_passed",optionalActivities:"metadata-only",spoilerBoundaryDays:7,visualQa:"static_responsive_and_focus_regressions_added_manual_browser_and_screenreader_qa_pending"},
 closureDecision:{decemberDateReview:"formal_research_gate_passed",calendarLabelsReviewed:31,dateCategoryCellsReviewed:403,routeInclusiveDates:27,routeInclusiveDateCategoryCells:351,fixedSkippedDates:decemberFixedSkippedDates,fixedSkippedDateCategoryCells:52,coverageLedgerChanged:true,aggregateCoverage:"recalculated from row-level December classifications; 3,978 cells across 306 reachable dates; 471 not_researched, 825 indexed_unverified, 1,840 verified_no_entry, 350 conditional_entry, 89 source_conflict, 20 save_dependent, 383 source_cross_checked; December closure remains open pending player-facing readiness",openWork:["The formal 351-cell matrix now has zero not_researched rows. Source-scoped no-entry classifications retain their exact table scope and do not claim universal unavailability.","Complete the separate player-facing readiness gate, including remaining date-by-date walkthrough coverage and manual mobile/accessibility visual QA.","Reassess only if IGN or another already-registered source directly contradicts a specific claim; retain source/platform limitations."]}
};
if(typeof module!=="undefined") module.exports={decemberMonthClosureAudit};
