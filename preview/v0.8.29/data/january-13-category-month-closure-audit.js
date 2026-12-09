// INABA LOG — January 2012 13-category month closure audit.
// Research-only. Depends on calendarDateUniverse and lateCalendarResearchDates from
// data/calendar-date-universe.js and data/late-calendar-research.js.
// Does not load in the app, alter player saves, or change aggregate coverage classifications.
// North American Nintendo Switch is the target; cited cross-platform sources remain supplementary.

const januaryMonthClosureCategoryKeys = ["studyActivities","eveningHangouts","phoneInvitations","dayOffInvites","invitationTriggers","optionalOutings","missables","classroomCooking","books","fusionForecast","walkthroughReferences","shopStock","jobShifts"];
const januaryMonthClosureFixedSkips = {
  "2012-01-05": "Fixed skipped calendar label (January 4 story transition)",
  "2012-01-07": "Fixed skipped calendar label (January 6 story transition)",
  "2012-01-08": "Fixed skipped calendar label (January 6 story transition)"
};
const januaryMonthClosureDates = Array.from({length:31},(_,i)=>"2012-01-"+String(i+1).padStart(2,"0"));
const januaryMonthClosureDateCategoryReview = januaryMonthClosureDates.map(date=>{
  const skipped = januaryMonthClosureFixedSkips[date];
  const sourceDate = lateCalendarResearchDates[date];
  const cells = januaryMonthClosureCategoryKeys.map(category=>{
    if(skipped) return {
      date,category,status:"fixed_skip",applicability:"fixed_skip",
      detail:skipped+"; this is not an ordinary no-entry date and is not an available free-time day.",
      sources:["calendarDateUniverse"]
    };
    const cell = sourceDate?.categories?.[category];
    return cell ? {
      date,category,status:cell.status||"not_researched",
      applicability:cell.applicability||"unknown",
      value:cell.value??null,detail:cell.detail||cell.value||"",
      sources:cell.sources||[]
    } : {
      date,category,status:"not_researched",applicability:"unknown",value:null,
      detail:"No date/category record was found in the existing late-calendar research index; do not infer absence.",
      sources:[]
    };
  });
  return {date,fixedSkip:!!skipped,reviewedCellCount:cells.length,cells};
});
const januaryMonthClosureStatusCounts = {};
const januaryMonthClosureApplicabilityCounts = {};
const januaryMonthClosureCategorySummary = Object.fromEntries(januaryMonthClosureCategoryKeys.map(key=>[key,{}]));
januaryMonthClosureDateCategoryReview.forEach(row=>row.cells.forEach(cell=>{
  januaryMonthClosureStatusCounts[cell.status]=(januaryMonthClosureStatusCounts[cell.status]||0)+1;
  januaryMonthClosureApplicabilityCounts[cell.applicability]=(januaryMonthClosureApplicabilityCounts[cell.applicability]||0)+1;
  const counts=januaryMonthClosureCategorySummary[cell.category];
  counts[cell.status]=(counts[cell.status]||0)+1;
}));
const januaryMonthClosureAudit = {
  month:"2012-01",
  status:"month_level_reconciliation_closed",
  targetPlatform:"North American Nintendo Switch",
  reviewedDates:januaryMonthClosureDates,
  reviewedDateCount:januaryMonthClosureDates.length,
  reviewedCategoryKeys:januaryMonthClosureCategoryKeys,
  reviewedCategoryCount:januaryMonthClosureCategoryKeys.length,
  reviewedDateCategoryCells:januaryMonthClosureDateCategoryReview.length*januaryMonthClosureCategoryKeys.length,
  routeInclusiveDateCount:28,
  routeInclusiveCellCount:364,
  fixedSkippedDates:Object.keys(januaryMonthClosureFixedSkips),
  fixedSkippedDateCount:3,
  fixedSkippedCellCount:39,
  dateCategoryReview:januaryMonthClosureDateCategoryReview,
  statusCounts:januaryMonthClosureStatusCounts,
  applicabilityCounts:januaryMonthClosureApplicabilityCounts,
  categoryStatusCounts:januaryMonthClosureCategorySummary,
  perLinkEveningHangoutDateUnion:["2012-01-10","2012-01-11","2012-01-12","2012-01-13","2012-01-14","2012-01-15","2012-01-16","2012-01-17","2012-01-18","2012-01-19","2012-01-20","2012-01-21","2012-01-23","2012-01-24","2012-01-25","2012-01-26","2012-01-27","2012-01-28","2012-01-29","2012-01-30","2012-01-31"],
  keyFindings:{
    newYear:{
      jan1:"Relationship-dependent New Year's date invitation trigger and shrine/date event; the trigger, receipt/eligibility and outing are distinct states.",
      jan2:"Restricted free movement during New Year's greeting visits. The Golden Calendar allows movement but explicitly warns that actions are restricted; not an ordinary free-time day.",
      jan3to4:"Reached story-occupied dates. January 4 is reached before the fixed January 5 skip.",
      jan6:"Reached story-occupied date before the fixed January 7–8 skip.",
      jan9:"Reached return/story date and last day of winter break; ordinary school/free-time schedule resumes January 10."
    },
    fixedSkips:"January 5, 7 and 8 are fixed skipped labels, represented separately from source-scoped no-entry and excluded from the 28 route-inclusive January dates.",
    jan10:"Ordinary school/free-time schedule resumes. The canonical answer index records the classroom answer; the Golden Calendar lists the Midwinter Uniforms costume marker, quest unlocks #61–64 and Tanaka. The XBSX-labelled walkthrough also lists quest entries #56–64 and the Black Frost crane-game doll window through February 5. Preserve source-specific unlock claims.",
    tanakaConflict:"The same Auto-Mataru/Wasabi Jelly and Tetracorn/Makaracorn bundle pair is dated January 8 in the resource table and January 10 in the accessible-day January walkthrough. January 8 is a fixed skipped label. Preserve both claims as one unresolved date conflict; do not duplicate the broadcast or silently move it.",
    januaryOffers:"Separate Tanaka broadcasts are listed January 15, 22 and 29. Each broadcast offers a one-set choice; continuation/purchase state is not a second offer.",
    homework:"January 28 is the initial Nanako homework invitation decision. Acceptance is a prerequisite for the January 29 continuation; the Golden Calendar marks restricted evening activity on both January 28 and 29. The per-link table lists Justice and Hierophant metadata only. February 4 is a later continuation outside this audit month. Declining preserves the ordinary evening slot.",
    outings:"January 14 and 21 Yukiko ride availability has independent timestamped PS4 gameplay completion evidence; January 30 Naoto/Obatar movie and January 31 Rise Hot Springs have selected-route and supplementary Vita evidence. Trigger, message receipt and acceptance remain unestablished. January 30 movie character/date conflicts with a separate Steam selected route; keep the distinct January 31 Rise outing separate.",
    books:"The consulted complete 32-book acquisition index lists no new January book acquisition. This is not a no-reading finding: owned books may be read during available evenings. Selected walkthrough reading-session sequences are route examples, not an exhaustive Switch schedule.",
    classroomCooking:"Canonical daily-life answer rows cover January classroom/cooking prompts on January 10, 11, 14, 16, 19, 23, 25, 26 and 30. Do not copy answer payloads into this audit.",
    fusionForecast:"The two date-indexed forecast tables agree on January 11, 13, 14, 16, 17, 18, 21, 24, 27, 28 and 31. Forecast conditions remain conditional; no-entry dates mean neither complete table lists a forecast.",
    jobs:"Job-shift candidates are derived from weekday schedules, day/evening slot restrictions, weather and selected walkthrough examples. They remain conditional on accepted-job state, stat gates, story availability and weather; examples are not exhaustive.",
    hangouts:"The TenSquare3 per-link Optional Events index has positive evening-hangout candidate rows on January 10–21 except January 22, and January 23–31 (21 distinct dates). Preserve each character/route row's sequence, rank and relationship gates in data/late-calendar-evening-hangouts.js; the Golden Calendar Arcana availability matrix is a separate candidate source and is not a per-link hangout roster. Do not interpret a missing per-link date as proof of unavailability."
  },
  unresolved:{
    tanakaJanuary8vs10:"Same bundle pair, competing date claims; January 8 is fixed skip, January 10 is the accessible-day walkthrough claim.",
    january30Movie:"Naoto/Obatar on January 30 in TenSquare3 and Vita checklist versus a Steam selected route assigning another character/date.",
    invitationStages:"January 14/21/30/31 outings lack a confirmed inbound invitation trigger, message receipt and acceptance chain.",
    directSwitchCapture:"No direct North American Switch date-by-date capture; platform-labelled sources remain caveated.",
    booksReadingSessions:"No exhaustive January reading-session schedule established for Switch; retain only source-listed selected-route examples.",
    ordinaryShopInventory:"No comprehensive daily ordinary shop inventory; dated Tanaka broadcasts and calendar stock markers are not a full stock ledger."
  },
  sourcePolicy:"Selected walkthroughs are not exhaustive; omissions are not proof of absence. The Golden Calendar is Japanese guidebook-derived and warns of date/availability discrepancies. TenSquare3 is XBSX-labelled shared Golden evidence; Zoel and RagingTasmanian are Vita-authored supplementary references, even where indexed under another platform. Quest Compendium job facts remain unchecked.",
  aggregateCoverageChanged:false,
  generatedFrom:"data/late-calendar-research.js; data/late-calendar-evening-hangouts.js; data/early-hangout-and-january-outing-date-audit.js; data/january-outing-evidence-followup.js; data/daily-life.js; data/calendar-date-universe.js"
};
if(typeof module!=="undefined") module.exports={januaryMonthClosureAudit,januaryMonthClosureDateCategoryReview};
