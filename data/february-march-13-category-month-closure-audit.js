// INABA LOG — February 1–15 and March 19–20 13-category closure audit.
// Research-only. Reuses the canonical date universe and late-calendar research index.
// No app loading, save mutation, category promotion or aggregate coverage changes.
// All optional-event content is metadata-only; no scenes, dialogue or outcomes are recorded.

const februaryMarchClosureCategoryKeys = ["studyActivities","eveningHangouts","phoneInvitations","dayOffInvites","invitationTriggers","optionalOutings","missables","classroomCooking","books","fusionForecast","walkthroughReferences","shopStock","jobShifts"];
const februaryClosureDates = Array.from({length:15},(_,i)=>"2012-02-"+String(i+1).padStart(2,"0"));
const marchClosureDates = ["2012-03-19","2012-03-20"];
const februaryMarchClosureNotes = {
 "2012-02-01":"Ordinary free-time schedule; source-indexed study and per-link evening candidates are conditional and remain separate from regular Social Link availability.",
 "2012-02-02":"Ordinary free-time schedule; per-link optional event candidates retain their own sequence, rank, relationship and prior-event requirements.",
 "2012-02-03":"Conditional daytime job example and a Dojima-family evening activity that consumes the evening slot; do not treat the evening as a generic free slot.",
 "2012-02-04":"Conditional Nanako homework continuation; acceptance/participation and restricted evening availability are separate. Teddie movie candidate is a distinct optional outing record.",
 "2012-02-05":"Last ordinary free-time day before exam restrictions and ski-trip story events; Tanaka broadcast has a dated two-set choice. Preserve Marie prerequisite recommendation as source-specific, not a new deadline.",
 "2012-02-06":"School exam period; ordinary study/social/job assumptions are restricted by the exam schedule.",
 "2012-02-07":"School exam period; ordinary free-time assumptions remain restricted.",
 "2012-02-08":"School exam period; ordinary free-time assumptions remain restricted.",
 "2012-02-09":"School exam period; ordinary free-time assumptions remain restricted.",
 "2012-02-10":"Final exam day; the day transitions into ski-trip preparation. Do not count as an ordinary free-time day.",
 "2012-02-11":"Ski-trip story date; not ordinary town free time. Optional activity remains route/relationship dependent and metadata-only.",
 "2012-02-12":"Ski-trip story date; source calendars differ in exact Hollow Forest discovery timing and route activity. Preserve source-specific chronology and do not infer a universally available outing.",
 "2012-02-13":"Conditional Marie/Hollow Forest access window if Marie's Aeon Rank 10 and the January 2 Margaret search interaction prerequisites were satisfied. Neoseeker places the Valentine's invitation text here; TenSquare3 places receipt on February 14. Keep trigger, receipt, acceptance and event availability separate.",
 "2012-02-14":"Exam results and Valentine's event date. TenSquare3 and Zoel place Valentine's invitations here; Neoseeker instead places the invitation text on February 13. Event eligibility depends on romance/relationship state and selection; acceptance and completion are not inferred.",
 "2012-02-15":"Story transition date; after the preceding event sequence the calendar advances to March 19. Not an ordinary free-time day.",
 "2012-03-19":"Packing/departure-preparation story date after the 32-day fixed skip. Story-only; no ordinary study, job, shop, Social Link or outing slot is inferred.",
 "2012-03-20":"Final playable day. Farewell activity is represented only as conditional metadata keyed to maxed Social Links; all route outcomes, dialogue and narrative remain withheld."
};
const februaryMarchClosureDatesAll = [...februaryClosureDates,...marchClosureDates];
const februaryMarchClosureReview = februaryMarchClosureDatesAll.map(date=>{
 const isMarch19=date==="2012-03-19";
 const existing=lateCalendarResearchDates[date]?.categories||{};
 const cells=februaryMarchClosureCategoryKeys.map(category=>{
  const source=existing[category];
  if(isMarch19&&!source) return {
   date,category,status:"story_transition",applicability:"story_only",value:null,
   detail:"March 19 is a packing/departure-preparation story date after the February 15 time jump; this category has no ordinary activity slot on this date. This is not a general claim that the activity is unavailable on March 20.",
   sources:["calendarDateUniverse","neoseekerMarch","ibunrokuCalendar"]
  };
  if(source) return {
   date,category,status:source.status||"not_researched",
   applicability:source.applicability||"unknown",
   value:source.value??null,detail:source.detail||source.value||"",
   sources:source.sources||[]
  };
  return {
   date,category,status:"not_researched",applicability:"unknown",value:null,
   detail:"No date/category record was found in the existing late-calendar research index; do not infer absence.",
   sources:[]
  };
 });
 return {date,reviewedCellCount:cells.length,dateContext:februaryMarchClosureNotes[date],cells};
});
const februaryReview=februaryMarchClosureReview.filter(x=>x.date.startsWith("2012-02-"));
const marchReview=februaryMarchClosureReview.filter(x=>x.date.startsWith("2012-03-"));
function closureCounts(rows){
 const counts={};
 rows.forEach(row=>row.cells.forEach(cell=>counts[cell.status]=(counts[cell.status]||0)+1));
 return counts;
}
const februaryMarchClosureAudit={
 status:"month_level_reconciliation_closed",
 targetPlatform:"North American Nintendo Switch",
 categories:februaryMarchClosureCategoryKeys,
 categoryCount:februaryMarchClosureCategoryKeys.length,
 february:{
  month:"2012-02",status:"month_level_reconciliation_closed",
  reviewedDates:februaryClosureDates,reviewedDateCount:15,
  reviewedDateCategoryCells:15*13,
  dateCategoryReview:februaryReview,statusCounts:closureCounts(februaryReview),
  findings:{
   earlyFreeTime:"February 1–5 retain date-specific ordinary/conditional free-time distinctions. February 3 evening is occupied by the indexed family activity; February 4 homework is acceptance-dependent and restricts the evening; February 5 is the last pre-exam ordinary day.",
   homework:"February 4 is a continuation of the January homework chain. Keep the January invitation/acceptance decision separate from the February 4 continuation and its restricted evening condition.",
   exams:"February 6–10 are exam-restricted; February 10 is the final exam day and ski-trip preparation transition.",
   skiTrip:"February 11–12 are story-occupied ski-trip dates. Optional activity candidates remain route/relationship dependent and metadata-only; the Golden Calendar, Neoseeker, Zoel Vita guide and TenSquare3 chronology must not be flattened into a single assumed sequence.",
   marie:"Hollow Forest access is conditional on Marie's Aeon Rank 10 and the January 2 Velvet Room interaction with Margaret. Quest Compendium phrases the rank requirement as before the December dungeon/boss; ArcanaFuse says before the December boss; Zoel's Vita-authored guide records the January 2 Velvet Room prerequisite. Preserve source-specific wording and do not substitute February 5 as a universal hard deadline.",
   valentinesTrigger:"Source conflict: Neoseeker says eligible relationship texts arrive February 13; TenSquare3 says Valentine's date invitations arrive early February 14; Zoel's Vita-authored guide places receipt on February 14. Record invitation trigger/receipt separately from eligibility, acceptance, event availability and completion.",
   valentinesEvent:"February 14 is the event date and exam-results date. Relationship/romance status and selection govern candidate eligibility; no player's choice or event completion is inferred.",
   books:"The consulted complete 32-book acquisition index has no new February acquisition; owned-book reading remains possible when the schedule permits. Selected-route reading examples are not exhaustive.",
   fusionForecast:"The two date-indexed forecast tables list February 1 bonus stats, February 3 Moon Persona / Unshaken Will, and February 13 bonus stats. No duplicate forecast records were created; other dates are source-scoped no-entry only.",
   shopStock:"February 5 Tanaka broadcast offers Sonidori Wear + Slimming Food or Homunculus + Chest Key; one set per broadcast. No comprehensive daily ordinary shop inventory is established.",
   jobs:"February 3 Daycare Assistant afternoon is a selected walkthrough example only; job acceptance, weekday, weather, stat and story-slot conditions remain necessary. No exhaustive February shift calendar is claimed.",
   hangouts:"The late per-link index has February 1–5 candidate rows. These are sequence/rank/relationship-gated per-link entries, not guaranteed group appearances and not the separate final evening-hangout groups on February 1–2. Keep those indexes distinct.",
   phoneAndDayOff:"The consulted per-link Optional Events index lists no late-game phone-call invitation; seasonal Valentine's texts are invitation triggers, not phone calls. The Social Activities Day Off Invite index ends October 31; do not relabel Valentine's or ski-trip activity as ordinary Day Off Invites."
  },
  unresolved:{
   valentinesTriggerDate:"February 13 versus February 14 invitation timing remains unresolved.",
   hollowForestTiming:"Sources differ in whether Hollow Forest access is described as discovered/entered on February 12 or opened February 13; preserve source wording and distinguish access/discovery from the date's playable activity window.",
   switchCapture:"No direct North American Switch date-by-date capture; all walkthrough evidence is supplementary and platform-labelled.",
   dailyShopStock:"No comprehensive ordinary daily shop stock audit for February.",
   jobShifts:"Only a dated selected-route job example is indexed; no exhaustive February job availability proof.",
   outingStages:"No universal invitation trigger, receipt, acceptance or completion chain inferred for optional February outings."
  }
 },
 march:{
  month:"2012-03",status:"month_level_reconciliation_closed",
  reviewedDates:marchClosureDates,reviewedDateCount:2,
  reviewedDateCategoryCells:2*13,
  dateCategoryReview:marchReview,statusCounts:closureCounts(marchReview),
  findings:{
   march19:"Packing/departure preparation, story-only, after February 15 jumps over February 16–March 18. Not an ordinary free-time date.",
   march20:"Final playable day, supported by Neoseeker, Zoel's Vita-authored guide, TenSquare3 and the Golden Calendar. Farewell activity remains metadata-only and depends on which Social Links reached max rank.",
   march21:"Japanese-guidebook-derived calendar has a March 21 outlier, but it is outside the playable date universe and is not added to the denominator."
  },
  unresolved:{
   farewellRoster:"Exact availability depends on save-specific maxed Social Links; no personal roster or completion state is inferred.",
   platformCapture:"No direct North American Switch date-by-date capture; cross-platform Golden guides remain supplementary."
  }
 },
 sourcePolicy:"Selected walkthroughs are not exhaustive; source omissions are not proof of absence. The Japanese-guidebook-derived Golden Calendar warns of date discrepancies and conditional availability. TenSquare3 is XBSX-labelled shared Golden evidence. Zoel's GameFAQs guide is listed under PS4 but its body identifies itself as Vita-authored. Neoseeker February/March findings are search-indexed evidence. Quest Compendium and ArcanaFuse are cross-platform explanatory references, not Switch capture.",
 spoilerPolicy:"Evening hangouts, study/hangout optional events, homework, ski-trip optional activity, Valentine's invitations and farewell activity remain metadata-only. No scene descriptions, dialogue, character actions, route outcomes, emotional outcomes or narrative revelations are stored in this audit.",
 aggregateCoverageChanged:false,
 generatedFrom:["data/late-calendar-research.js","data/late-calendar-evening-hangouts.js","data/february-final-evening-hangouts-audit.js","data/late-calendar.js","data/calendar-date-universe.js","data/calendar-coverage-audit.js","data/daily-life.js","index.html embedded books/jobs/items","SOURCES.md"]
};
if(typeof module!=="undefined") module.exports={februaryMarchClosureAudit:februaryMarchClosureAudit,februaryMarchClosureReview:februaryMarchClosureReview};
