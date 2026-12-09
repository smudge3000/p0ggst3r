// INABA LOG — research-only late-game calendar evidence index.
// Target: North American Switch Persona 4 Golden; cross-platform guides are supplementary.
// This file records source-scoped findings, not guaranteed save-specific appearances.
// The Calendar view reads these records for presentation only; classifications and player save data are not changed.

const lateCalendarResearchDates = {};
function lateCalendarResearchSet(date,key,cell) {
  if(!lateCalendarResearchDates[date]) lateCalendarResearchDates[date]={categories:{}};
  lateCalendarResearchDates[date].categories[key]=cell;
}
function lateCalendarResearchSourcesFor(date) {
  if(date.startsWith("2011-12-")) return ["goldenCalendar","neoseekerDecember","zoelWalkthrough","ibunrokuCalendar","tenSquareDecemberXbsx","questCompendiumDecember"];
  if(date.startsWith("2012-01-")) return ["goldenCalendar","neoseekerJanuary","zoelWalkthrough","ibunrokuCalendar","tenSquareJanuaryXbsx","questCompendiumJanuary"];
  if(date.startsWith("2012-02-")) return ["goldenCalendar","neoseekerFebruary","zoelWalkthrough","ibunrokuCalendar","tenSquareFebruaryXbsx","questCompendiumFebruary"];
  if(date==="2012-03-19") return ["neoseekerMarch","ibunrokuCalendar"];
  return ["goldenCalendar","neoseekerMarch","zoelWalkthrough","ibunrokuCalendar","tenSquareMarchXbsx","questCompendiumMarch"];
}
function lateCalendarResearchCell(date,key) {
  return lateCalendarResearchDates[date]?.categories?.[key] || null;
}

const lateCalendarResearchDateLabels = [];
const lateCalendarResearchStart = Date.parse("2011-12-01T00:00:00Z");
const lateCalendarResearchEnd = Date.parse("2012-03-20T00:00:00Z");
const lateCalendarFixedSkips = calendarDateUniverse.applicabilityModel.fixedSkipIntervals;
for(let t=lateCalendarResearchStart;t<=lateCalendarResearchEnd;t+=86400000) {
  const date=new Date(t).toISOString().slice(0,10);
  if(!lateCalendarFixedSkips.some(x=>date>=x.startDate&&date<=x.endDate)) lateCalendarResearchDateLabels.push(date);
}

// All 72 reachable late-game labels have date-specific walkthrough references.
// The classification confirms source coverage, not direct Switch capture or guaranteed events.
lateCalendarResearchDateLabels.forEach(date=>{
  lateCalendarResearchSet(date,"walkthroughReferences",{
    status:"source_cross_checked",
    applicability:"available",
    value:lateCalendarResearchSourcesFor(date),
    detail:"This date is represented in the consulted Golden calendar and at least one date-scoped walkthrough/calendar reference. The sources are cross-platform Golden references; this is not direct North American Switch capture, and listed candidates remain conditional on route, rank, relationship, job and save state.",
    sources:lateCalendarResearchSourcesFor(date)
  });
  lateCalendarResearchSet(date,"books",{
    status:"verified_no_entry",
    applicability:"not_applicable",
    value:[],
    detail:"The consulted complete 32-book acquisition index places the final dated book acquisition on November 1. No new book acquisition is listed for this late-game date. This does not restrict reading books already owned during an available evening.",
    sources:["tenSquareBooks","goldenCalendar"]
  });
});

// The two date-indexed forecast tables agree on these late-game forecasts.
// A no-entry here means no forecast is listed for that date in the complete tables,
// not that Velvet Room fusion itself is unavailable.
const lateCalendarFusionForecasts = {
  "2011-12-08":"Fuse Hell Biker: Evade Ice; bonus stats",
  "2011-12-11":"Use a Judgement Persona as fusion material: Fire skill, Elec skill and increased Social Link bonus EXP",
  "2011-12-12":"Increased Social Link bonus EXP",
  "2011-12-13":"Skill change",
  "2011-12-15":"Fuse Alice: Angelic Grace",
  "2011-12-16":"Bonus stats",
  "2011-12-17":"Increased Social Link bonus EXP",
  "2011-12-19":"Fuse Yoshitsune: Arms Master",
  "2011-12-21":"Fuse Ishtar: Insta-Heal and a Fire skill",
  "2011-12-23":"Bonus stats and increased Social Link bonus EXP",
  "2011-12-24":"Fuse Yoshitsune: Debilitate",
  "2012-01-11":"Use an Aeon Persona as fusion material: Enduring Soul",
  "2012-01-13":"Skill change",
  "2012-01-14":"Use Fool and Judgement Personas as fusion materials: Salvation",
  "2012-01-16":"Bonus stats",
  "2012-01-17":"Skill change",
  "2012-01-18":"Fuse Suparna: bonus stats and Evade Elec",
  "2012-01-21":"Increased Social Link bonus EXP",
  "2012-01-24":"Skill change and bonus stats",
  "2012-01-27":"Use a Fortune Persona as fusion material: bonus stats and an Ice skill",
  "2012-01-28":"Increased Social Link bonus EXP",
  "2012-01-31":"Use a Death Persona as fusion material: Recovery skill",
  "2012-02-01":"Bonus stats",
  "2012-02-03":"Fuse a Moon Persona: Unshaken Will",
  "2012-02-13":"Bonus stats",
  "2012-03-20":"Bonus stats"
};
lateCalendarResearchDateLabels.forEach(date=>{
  const forecast=lateCalendarFusionForecasts[date];
  lateCalendarResearchSet(date,"fusionForecast",{
    status:forecast?"source_cross_checked":"verified_no_entry",
    applicability:forecast?"available":"not_applicable",
    value:forecast||[],
    detail:forecast
      ?"Date-specific forecast is listed by both the Megami Tensei Wiki Golden calendar and TenSquare3's Daily Fusion Forecast index. Persona/material conditions are part of the forecast; do not treat the bonus as unconditional."
      :"Neither consulted complete date-indexed forecast table lists a fusion forecast for this date. This is a source-scoped no-entry, not a claim that fusion or Velvet Room access is unavailable.",
    sources:["goldenCalendar","tenSquareFusionForecast"]
  });
});

// School-answer and boxed-lunch content remains in the canonical daily-life owner.
// The audit reads answerRows(date) from data/daily-life.js and only stores evidence status/source scope here.
lateCalendarResearchDateLabels.forEach(date=>lateCalendarResearchSet(date,"classroomCooking",{
  status:"source_cross_checked",applicability:"unknown",value:null,
  detail:"Use canonical data/daily-life.js answerRows(date) for the actual classroom, exam and cooking payload. This research record only stores the date-level evidence/source assessment and does not duplicate answer text.",
  sources:["goldenCalendar","tenSquareDecemberXbsx","tenSquareJanuaryXbsx","tenSquareFebruaryXbsx","answers"]
}));

// Date-specific missable and route reminders. Story-sensitive wording remains in research only.
const lateCalendarMissables = {
  "2011-12-03":{status:"save_dependent",value:"Preserve a separate save before the major early-December route/ending decision sequence; the sequence is not ordinary free time."},
  "2011-12-07":{status:"conditional_entry",value:"A one-time social-progression branch is available under its rank and dialogue conditions. Keep the exact identity and dialogue behind the existing spoiler safeguards."},
  "2011-12-08":{status:"conditional_entry",value:"The next dungeon becomes accessible; clearing it immediately advances the calendar. Preserve the conservative December 22 event cutoff and December 24 absolute deadline as separate facts."},
  "2011-12-22":{status:"conditional_entry",value:"Conservative recommended cutoff for preserving the Christmas Eve event; distinct from the absolute dungeon deadline on December 24."},
  "2011-12-23":{status:"source_conflict",value:"The early-clear destination for the December route jump is source-disputed: December 23 versus December 24. Keep this separate from the Marie prerequisite: Quest Compendium says Marie's Aeon Rank 10 must be completed before December 24 (latest December 23), the conservative Christmas-event cutoff is December 22, and the absolute dungeon deadline is December 24."},
  "2011-12-24":{status:"conditional_entry",value:"Absolute Magatsu Inaba rescue deadline. The Christmas Eve event has a stricter conservative cutoff; do not conflate the two."},
  "2011-12-26":{status:"conditional_entry",value:"Story transition precedes the fixed December 27–30 skipped interval; keep this date as reached and do not create four ordinary daily entries for the skipped labels."},
  "2012-01-02":{status:"save_dependent",value:"If the relevant Aeon progression is complete, speak to Margaret in the Velvet Room and accept the search prompt to preserve the later optional dungeon route."},
  "2012-01-10":{status:"conditional_entry",value:"Quests 60–64 become available in the consulted walkthrough; the Black Frost doll can be won from the crane game through February 5. Quest access and item collection are separate."},
  "2012-01-23":{status:"conditional_entry",value:"Quest 69, the final numbered quest, becomes available. This is an unlock date, not proof the player has the prerequisites or completed it."},
  "2012-02-05":{status:"conditional_entry",value:"Quest Compendium recommends Marie's Aeon Rank 10 by this point and the January 2 Margaret prompt for the optional Hollow Forest route; source wording differs on the exact Aeon deadline."},
  "2012-02-13":{status:"conditional_entry",value:"The Hollow Forest is a one-day access window on this date if its route prerequisites were met. Preserve its separate dungeon and ending safeguards."},
  "2012-02-14":{status:"conditional_entry",value:"Valentine's event and exam results; the next story transition advances the calendar. Keep the event's relationship/choice conditions save-dependent."},
  "2012-03-20":{status:"save_dependent",value:"Final playable day: farewell visits and a consequential ending-route decision. Keep exact dialogue, route outcomes and dungeon details internal and spoiler-gated."}
};
Object.entries(lateCalendarMissables).forEach(([date,record])=>lateCalendarResearchSet(date,"missables",{
  status:record.status,applicability:"conditional",value:record.value,
  detail:record.value+" The record is a reminder candidate, not a claim that the user's save meets its conditions.",
  sources:date.startsWith("2011-12-")?["goldenCalendar","tenSquareDecemberXbsx","neoseekerDecember","questCompendiumDecember"]:date.startsWith("2012-01-")?["tenSquareJanuaryXbsx","neoseekerJanuary","zoelWalkthrough","questCompendiumJanuary"]:date.startsWith("2012-02-")?["goldenCalendar","tenSquareFebruaryXbsx","neoseekerFebruary","questCompendiumFebruary"]:["tenSquareMarchXbsx","neoseekerMarch","questCompendiumMarch"]
}));

// The full Social Activities Breakdown's Day Off Invites index ends on October 31.
// Seasonal Christmas/New Year/Valentine invitations are recorded separately below as
// invitation triggers; they are not ordinary Day Off Invite events.
lateCalendarResearchDateLabels.forEach(date=>lateCalendarResearchSet(date,"dayOffInvites",{
  status:"verified_no_entry",applicability:"not_applicable",value:[],
  detail:"The consulted complete Social Activities Breakdown lists no Day Off Invite event for this date; its final indexed ordinary Day Off Invite is October 31. Seasonal Christmas, New Year and Valentine's date invitations are tracked separately under invitationTriggers.",
  sources:["tenSquareSocialActivities","goldenCalendar"]
}));

// The per-link Optional Events index contains no late-game phone-call invitations.
// Seasonal text/date invitations are not phone calls and remain in invitationTriggers.
lateCalendarResearchDateLabels.forEach(date=>lateCalendarResearchSet(date,"phoneInvitations",{
  status:"verified_no_entry",applicability:"not_applicable",value:[],
  detail:"No phone-call invitation is listed for this date in the consulted per-link Optional Events index. Seasonal date/text invitations are separate events and are recorded under invitationTriggers; this is a source-scoped no-entry, not a claim that no dialogue or invitation text occurs.",
  sources:["tenSquareOptionalEvents","tenSquareSocialActivities"]
}));

// Invitation event dates are not the same as phone-call trigger dates.
const lateCalendarDayOffInvites = {};
function lateCalendarResearchMonthSourceIds(date) {
  if(date.startsWith("2011-12")) return ["tenSquareDecemberXbsx","neoseekerDecember","questCompendiumDecember"];
  if(date.startsWith("2012-01")) return ["tenSquareJanuaryXbsx","neoseekerJanuary","questCompendiumJanuary"];
  if(date.startsWith("2012-02")) return ["tenSquareFebruaryXbsx","neoseekerFebruary","questCompendiumFebruary"];
  return ["tenSquareMarchXbsx","neoseekerMarch","questCompendiumMarch"];
}
const lateCalendarInvitationTriggers = {
  "2011-12-23":{status:"conditional_entry",value:"Christmas Eve invite prompt occurs on December 23 for eligible relationships; keep the invitation trigger separate from the December 24 outing."},
  "2012-01-01":{status:"conditional_entry",value:"New Year's date invitations are issued on January 1 during the special New Year sequence."},
  "2012-02-13":{status:"source_conflict",value:"Neoseeker describes a Valentine's invitation text on February 13, while TenSquare3 describes receiving the date invitations early on February 14. Preserve the one-day trigger discrepancy."},
  "2012-02-14":{status:"conditional_entry",value:"TenSquare3's day-by-day walkthrough places the Valentine's date invitations in the early morning on February 14."}
};
Object.entries(lateCalendarInvitationTriggers).forEach(([date,record])=>lateCalendarResearchSet(date,"invitationTriggers",{
  status:record.status,applicability:"conditional",value:record.value,
  detail:record.value+" This is an invitation condition/trigger, not a confirmed phone call.",
  sources:["goldenCalendar","tenSquareOptionalEvents",...lateCalendarResearchMonthSourceIds(date)]
}));

// Specific optional outings, rides, movies and special events indexed by date.
// Candidate outings remain conditional on route, unlocks, rank and relationship state.
const lateCalendarOptionalOutings = {
  "2011-12-24":"Christmas Eve event; conditional on the prior invitation and dungeon-clear timing.",
  "2011-12-25":"Christmas Day story/family event; not a normal free-time outing.",
  "2012-01-01":"New Year shrine/date event; relationship-dependent.",
  "2012-01-02":"New Year greeting visits and special Velvet Room interaction; restricted story movement.",
  "2012-01-14":"Scooter ride candidate with Yukiko in the Social Activities index.",
  "2012-01-21":"Scooter ride candidate with Yukiko in the Social Activities index.",
  "2012-01-30":"Movie outing candidate with Naoto (Obatar) in the Social Activities index.",
  "2012-01-31":"Scooter ride candidate with Rise in the Social Activities index.",
  "2012-02-04":"Movie outing candidate with Teddie (Orso Rosso) in the Social Activities index.",
  "2012-02-03":"Shopping with the Dojimas at night; consumes the evening slot.",
  "2012-02-04":"Optional Nanako homework support; this is a home event, not a town outing.",
  "2012-02-11":"Ski-trip story outing; route and prior decisions affect the later event sequence.",
  "2012-02-12":"Ski-trip story outing and special relationship scenes; the calendar also records a daytime choice event involving Naoto, Rise or both; not ordinary town free time.",
  "2012-02-14":"Valentine's event outing; relationship and selection dependent.",
  "2012-03-20":"Final-day farewell route around Inaba; locations depend on which Social Links were maxed."
};
Object.entries(lateCalendarOptionalOutings).forEach(([date,value])=>lateCalendarResearchSet(date,"optionalOutings",{
  status:"conditional_entry",applicability:"conditional",value,
  detail:value+" This is a source-listed candidate/event, not a guarantee that it is available on the user's save.",
  sources:["goldenCalendar","tenSquareSocialActivities","tenSquareOptionalEvents",...lateCalendarResearchMonthSourceIds(date)]
}));

// Optional per-link evening hangout candidates from the source's date-indexed tables.
// These are distinct from regular Social Link rank-up schedules.
const lateCalendarEveningHangoutDates = [
  "2011-12-09","2011-12-11","2011-12-13","2011-12-16","2011-12-18","2011-12-20","2011-12-23",
  "2012-01-10","2012-01-13","2012-01-15","2012-01-17","2012-01-24","2012-01-27","2012-01-29","2012-01-31",
  "2012-02-01","2012-02-02","2012-02-03","2012-02-04","2012-02-05"
];
lateCalendarEveningHangoutDates.forEach(date=>lateCalendarResearchSet(date,"eveningHangouts",{
  status:"conditional_entry",applicability:"available",
  value:"One or more optional per-link evening hangout events are indexed for this date. Character, rank, romance, prior-event and save conditions differ by entry; consult the per-link optional-event record rather than treating this as a guaranteed group appearance.",
  detail:"TenSquare3's per-Social-Link Optional Events tables list dated evening hangout candidates on this date. These are not the same as regular rank-up availability and are XBSX-labelled shared Golden evidence.",
  sources:["tenSquareOptionalEvents","tenSquareSocialActivities","goldenCalendar"]
}));

// Explicit study-event candidates, separate from ordinary room/library studying.
["2012-01-31","2012-02-01","2012-02-02","2012-02-03","2012-02-04"].forEach(date=>lateCalendarResearchSet(date,"studyActivities",{
  status:"conditional_entry",applicability:"available",
  value:"A character-specific Study event is listed in the per-link optional-event index; it is not a generic guarantee that the protagonist can study with any character.",
  detail:"The source index lists a Study-type optional Social Link event for this date. Character and route prerequisites remain attached to the source entry.",
  sources:["tenSquareOptionalEvents","goldenCalendar"]
}));

// Examples of dated job shifts explicitly used in the walkthrough.
// This is a positive candidate index, not an exhaustive shift calendar.
const lateCalendarJobShiftExamples = {
  "2011-12-08":"Tutor shift example (evening);",
  "2011-12-10":"Tutor shift example (evening);",
  "2011-12-13":"Tutor shift example (evening);",
  "2011-12-14":"Hospital Janitor shift example (evening);",
  "2011-12-15":"Tutor shift example (evening);",
  "2011-12-21":"Hospital Janitor shift example (evening);",
  "2012-01-11":"Hospital Janitor shift example (evening);",
  "2012-01-12":"Hospital Janitor shift example (evening);",
  "2012-01-13":"Daycare Assistant afternoon and Hospital Janitor evening shift examples;",
  "2012-01-18":"Hospital Janitor shift example (evening);",
  "2012-01-19":"Hospital Janitor shift example (evening);",
  "2012-01-21":"Daycare Assistant afternoon shift example;",
  "2012-02-03":"Daycare Assistant afternoon shift example;"
};
Object.entries(lateCalendarJobShiftExamples).forEach(([date,value])=>lateCalendarResearchSet(date,"jobShifts",{
  status:"conditional_entry",applicability:"conditional",
  value:value+" Job acceptance, weekday, weather, current slot, stat requirements and story state must be checked; the walkthrough is one route example, not an exhaustive availability list.",
  detail:"A dated shift appears in the TenSquare3 walkthrough. The source does not establish universal availability or that the user's save has accepted the job.",
  sources:["goldenCalendar","gamefaqsActivities",...lateCalendarResearchMonthSourceIds(date)]
}));



// English-source-only December weekly job schedule candidates. The final loop below
// keeps these conditional and does not derive December availability from Japanese
// guidebook weather or time-slot data.
const decemberRecurringJobCandidates={"2011-12-08":[["Hospital Janitor","Evening"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-09":[["Daycare Assistant","Afternoon"],["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-10":[["Daycare Assistant","Afternoon"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-11":[["Pub Dishwasher","Evening"]],"2011-12-12":[["Daycare Assistant","Afternoon"],["Pub Dishwasher","Evening"]],"2011-12-13":[["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-14":[["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-15":[["Hospital Janitor","Evening"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-16":[["Daycare Assistant","Afternoon"],["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-17":[["Daycare Assistant","Afternoon"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-18":[["Pub Dishwasher","Evening"]],"2011-12-19":[["Daycare Assistant","Afternoon"],["Pub Dishwasher","Evening"]],"2011-12-20":[["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-21":[["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-22":[["Hospital Janitor","Evening"],["Tutor","Evening"],["Pub Dishwasher","Evening"]],"2011-12-23":[["Daycare Assistant","Afternoon"],["Hospital Janitor","Evening"],["Pub Dishwasher","Evening"]]};
const decemberJobCandidateSourceIds=["questCompendiumJobs","rpgSitePartTimeJobs","megaten-part-time-jobs","ibunrokuCalendar"];

// Tanaka's dated winter offers. January 8 is listed in the resource table but is a
// fixed skipped calendar label; the main January walkthrough instead says the
// programme resumes on the reached January 10. Preserve this as a source conflict.
const lateCalendarTanakaOffers = {
  "2012-01-10":{status:"source_conflict",value:"Accessible-day walkthrough lists Auto-Mataru + Wasabi Jelly and Tetracorn + Makaracorn offers from the programme resuming today. The separate resource table dates the same set to January 8, a fixed skipped label in the route-inclusive calendar; retain both source dates."},
  "2012-01-15":{status:"source_cross_checked",value:"Book of the Void + Giant Candy; or Bead Chain + Cyclone Magatama."},
  "2012-01-22":{status:"source_cross_checked",value:"Soul Food + Diet Food; or Ryugu Stone + Amrita Soda."},
  "2012-01-29":{status:"source_cross_checked",value:"Wizard's Mark + Longevity Pill; or Masuda Stone + Kaiou Stone."},
  "2012-02-05":{status:"source_cross_checked",value:"Sonidori Wear + Slimming Food; or Homunculus + Chest Key."}
};
Object.entries(lateCalendarTanakaOffers).forEach(([date,record])=>lateCalendarResearchSet(date,"shopStock",{
  status:record.status,applicability:"available",value:record.value,
  detail:record.value+" Only one set can be purchased per broadcast; the January 8/10 date discrepancy is preserved rather than silently normalized.",
  sources:["goldenCalendar","tenSquareTanaka",...lateCalendarResearchMonthSourceIds(date)]
}));


const lateCalendarAvailabilityCandidates = {
  "2011-12-08":{"day":["Strength","Hanged Man","Moon","Sun","Aeon"],"night":["Emperor","Lovers","Devil","Tower"]},
  "2011-12-09":{"day":["Magician","Emperor","Lovers","Fortune","Hanged Man","Temperance","Moon","Aeon"],"night":["Magician","Priestess","Devil","Sun"]},
  "2011-12-10":{"day":["Priestess","Chariot","Strength","Temperance","Aeon"],"night":["Fortune","Hanged Man","Tower"]},
  "2011-12-11":{"day":["Emperor","Lovers","Death","Aeon"],"night":["Priestess","Chariot"]},
  "2011-12-12":{"day":["Magician","Priestess","Fortune","Hanged Man","Temperance","Sun","Aeon"],"night":["Emperor","Lovers","Strength"]},
  "2011-12-13":{"day":["Chariot","Fortune","Strength","Hanged Man","Sun","Aeon"],"night":["Magician","Tower","Moon"]},
  "2011-12-14":{"day":["Magician","Priestess","Emperor","Hanged Man","Moon","Aeon"],"night":["Chariot","Fortune","Devil"]},
  "2011-12-15":{"day":["Chariot","Justice","Strength","Hanged Man","Death","Sun","Jester","Aeon"],"night":["Emperor","Lovers","Tower","Star"]},
  "2011-12-16":{"day":["Lovers","Death","Devil","Sun","Aeon"],"night":["Magician","Priestess","Tower","Jester"]},
  "2011-12-17":{"day":["Magician","Justice","Strength","Hanged Man","Devil","Aeon"],"night":["Strength","Death","Star"]},
  "2011-12-18":{"day":["Priestess","Emperor","Lovers","Temperance","Aeon"],"night":["Priestess","Chariot","Justice"]},
  "2011-12-19":{"day":["Magician","Chariot","Justice","Strength","Death","Devil","Jester","Aeon"],"night":["Emperor","Lovers","Hanged Man"]},
  "2011-12-20":{"day":["Priestess","Hanged Man","Death","Jester","Aeon"],"night":["Magician","Star","Sun"]},
  "2011-12-21":{"day":["Magician","Emperor","Strength","Death","Sun","Aeon"],"night":["Justice","Strength","Tower"]},
  "2011-12-22":{"day":["Hanged Man","Death","Sun","Jester","Aeon"],"night":["Emperor","Lovers","Tower","Star"]},
  "2011-12-23":{"day":["Death","Temperance","Aeon"],"night":["Magician","Priestess","Devil"]},
  "2012-01-10":{"day":["Magician","Priestess","Emperor","Lovers","Justice","Strength","Hanged Man","Death","Jester"],"night":["Star","Sun"]},
  "2012-01-11":{"day":["Priestess","Emperor","Strength","Death","Sun"],"night":["Justice","Strength","Tower"],"rides":["Chariot"]},
  "2012-01-12":{"day":["Magician","Priestess","Emperor","Justice","Hanged Man","Death","Sun","Jester"],"night":["Emperor","Chariot","Tower","Star"],"rides":["Strength"]},
  "2012-01-13":{"day":["Chariot","Death","Devil"],"night":["Magician","Priestess","Tower","Jester"],"rides":["Emperor"]},
  "2012-01-14":{"day":["Magician","Emperor","Lovers","Chariot","Justice","Strength","Hanged Man","Devil"],"night":["Strength","Death","Star"],"rides":["Priestess"]},
  "2012-01-15":{"day":["Magician","Emperor","Lovers","Chariot","Temperance"],"night":["Priestess","Justice"],"rides":["Justice"]},
  "2012-01-16":{"day":["Magician","Priestess","Justice","Strength","Death","Devil","Jester"],"night":["Emperor","Chariot","Hanged Man"],"rides":["Chariot"]},
  "2012-01-17":{"day":["Priestess","Justice","Strength","Hanged Man","Death","Jester"],"night":["Magician","Star","Sun"],"rides":["Magician"]},
  "2012-01-18":{"day":["Priestess","Emperor","Strength","Death","Sun"],"night":["Justice","Strength","Tower"],"rides":["Justice"]},
  "2012-01-19":{"day":["Magician","Priestess","Emperor","Justice","Hanged Man","Death","Sun","Jester"],"night":["Emperor","Chariot","Tower","Star"],"rides":["Strength"]},
  "2012-01-20":{"day":[],"night":["Tower","Jester"]},
  "2012-01-21":{"day":["Magician","Emperor","Lovers","Chariot","Justice","Strength","Hanged Man","Devil"],"night":["Strength","Death","Star"],"rides":["Priestess"]},
  "2012-01-22":{"day":[],"night":[]},
  "2012-01-23":{"day":["Magician","Priestess","Chariot","Fortune","Hanged Man","Temperance","Sun"],"night":["Emperor","Lovers","Justice","Strength"],"rides":["Star"]},
  "2012-01-24":{"day":["Priestess","Justice","Strength","Hanged Man","Death","Jester"],"night":["Magician","Hierophant","Star","Sun"],"rides":["Emperor"]},
  "2012-01-25":{"day":["Priestess","Emperor","Strength","Death","Sun"],"night":["Justice","Fortune","Strength","Tower"],"rides":["Justice"]},
  "2012-01-26":{"day":["Magician","Priestess","Emperor","Justice","Hanged Man","Death","Sun","Jester"],"night":["Emperor","Hierophant","Chariot","Tower","Star"],"rides":["Strength"]},
  "2012-01-27":{"day":["Chariot","Death","Devil"],"night":["Magician","Priestess","Tower","Jester"],"rides":["Magician"],"junes":["Hierophant"]},
  "2012-01-28":{"day":["Magician","Emperor","Lovers","Chariot","Justice","Strength","Hanged Man","Devil"],"night":["Strength","Death","Star"],"rides":["Moon"]},
  "2012-01-29":{"day":["Magician","Emperor","Lovers","Chariot","Temperance"],"night":["Priestess","Justice"],"rides":["Justice"]},
  "2012-01-30":{"day":["Magician","Priestess","Justice","Strength","Death","Devil"],"night":["Emperor","Chariot","Fortune","Hanged Man"],"rides":["Emperor"],"study":["Chariot"]},
  "2012-01-31":{"day":["Priestess","Justice","Strength","Death"],"night":["Magician","Hierophant","Star","Sun"],"rides":["Chariot"],"study":["Emperor"]},
  "2012-02-01":{"day":["Priestess","Emperor","Strength","Death","Sun"],"night":["Magician","Priestess","Emperor","Fortune","Strength","Hanged Man","Tower","Sun"],"rides":["Magician"],"study":["Justice"]},
  "2012-02-02":{"day":["Magician","Priestess","Emperor","Justice","Death","Sun"],"night":["Hierophant","Chariot","Justice","Hanged Man","Death","Tower","Star","Jester"],"rides":["Strength"],"study":["Chariot"]},
  "2012-02-03":{"day":["Chariot","Death","Devil"],"night":["Magician","Chariot","Tower","Sun","Jester"],"rides":["Priestess"],"study":["Magician","Emperor","Justice"],"junes":["Lovers"]},
  "2012-02-04":{"day":["Magician","Emperor","Lovers","Chariot","Justice","Strength","Devil"],"night":["Hanged Man","Death","Star","Sun","Jester"],"rides":["Moon"],"study":["Priestess"]},
  "2012-02-05":{"day":["Magician","Emperor","Lovers","Death"],"night":["Priestess","Emperor","Chariot","Fortune"],"rides":["Fortune"]}
};
const lateCalendarSpecialOutingEvents = {
  "2011-12-24":"Christmas Eve event; conditional on the prior invitation and dungeon-clear timing.",
  "2011-12-25":"Christmas Day story/family event; not a normal free-time outing.",
  "2012-01-01":"New Year shrine/date event; relationship-dependent.",
  "2012-01-02":"New Year greeting visits and special Velvet Room interaction; restricted story movement.",
  "2012-01-27":"Shopping with the Dojimas is listed as a night event; it consumes the evening slot.",
  "2012-01-28":"Optional Nanako homework support; this is a home event, not a town outing.",
  "2012-01-29":"Optional Nanako homework support; this is a home event, not a town outing.",
  "2012-02-11":"Ski-trip story outing; route and prior decisions affect the later event sequence.",
  "2012-02-12":"Ski-trip story outing and special relationship scenes; not ordinary town free time.",
  "2012-02-13":"Hollow Forest access is restricted to the one-day route window if unlocked.",
  "2012-02-14":"Valentine's event outing; relationship and selection dependent.",
  "2012-03-20":"Final-day farewell route around Inaba; locations depend on which Social Links were maxed."
};
const lateCalendarJobWeekdays = {
  daycare:[1,5,6], tutor:[2,4,6], hospitalJanitor:[3,4,5]
};
lateCalendarResearchDateLabels.forEach(date=>{
  const availability=lateCalendarAvailabilityCandidates[date]||{day:[],night:[],rides:[],study:[],junes:[]};
  const day=availability.day||[],night=availability.night||[],rides=availability.rides||[],study=availability.study||[],junes=availability.junes||[];
  if(lateCalendarResearchDates[date]) lateCalendarResearchDates[date].socialLinkCandidates={day,night,rides,study,junes};
  const late=typeof laterDay==="function"?laterDay(date):null;
  const daySlot=late?.[2]||"R";
  const nightSlot=late?.[3]||"R";
  const nightConditional=["C","D","W"].includes(nightSlot);
  const storyWindow=calendarDateUniverse.applicabilityModel.storyOccupiedAndRestrictedWindows.find(x=>date>=x.startDate&&date<=x.endDate);
  const storyRestricted=["story_occupied","story_return_date","special_event_restricted","restricted_movement","story_transition","story_only_packing","exam_restricted","late_story_and_event_window","final_playable_day"].includes(storyWindow?.state);
  lateCalendarResearchSet(date,"eveningHangouts",{
    status:night.length?(nightConditional?"conditional_entry":"indexed_unverified"):"verified_no_entry",
    applicability:night.length?(nightConditional?"conditional":"available"):(storyRestricted||(late&&["R","I","H"].includes(nightSlot))?"restricted":"not_applicable"),
    value:{nightCandidates:night,dayCandidates:day},
    detail:night.length
      ?"The guidebook-derived Golden Calendar Availability table lists these Arcana as evening candidates (Night or Day and Night). These are candidate references, not guaranteed appearances; route, rank, weather, relationship and save conditions still apply. Daytime candidates are retained alongside them."
      :"No evening Social Link candidate is listed in the guidebook-derived Availability table for this date. Daytime candidates, if any, are retained in the date's socialLinkCandidates record; story-occupied dates remain separately restricted.",
    sources:["goldenCalendar","tenSquareOptionalEvents","tenSquareSocialActivities"]
  });
  lateCalendarResearchSet(date,"studyActivities",{
    status:study.length?"conditional_entry":"verified_no_entry",
    applicability:study.length?"conditional":(late&&["R","I","H"].includes(nightSlot)?"restricted":"not_applicable"),
    value:study.length?{studyCandidates:study}:[],
    detail:study.length
      ?"The Availability table explicitly marks a character-specific Study candidate. This is a special Social Link study event, not generic studying at the desk or library; character and save prerequisites apply."
      :"No character-specific Study event is marked in the Availability table for this date. Ordinary desk/library studying remains a separate activity and is not ruled out.",
    sources:["goldenCalendar","tenSquareOptionalEvents"]
  });
  const outingValue=[];
  if(rides.length) outingValue.push("Bike/scooter ride candidates: "+rides.join(", "));
  if(junes.length) outingValue.push("Junes outing candidate: "+junes.join(", "));
  if(lateCalendarSpecialOutingEvents[date]) outingValue.push(lateCalendarSpecialOutingEvents[date]);
  if(lateCalendarOptionalOutings[date]&&!outingValue.includes(lateCalendarOptionalOutings[date])) outingValue.push(lateCalendarOptionalOutings[date]);
  lateCalendarResearchSet(date,"optionalOutings",{
    status:outingValue.length?"conditional_entry":"verified_no_entry",
    applicability:outingValue.length?"conditional":(storyRestricted||(late&&["R","I","H"].includes(daySlot))?"restricted":"not_applicable"),
    value:outingValue.length?outingValue:[],
    detail:outingValue.length
      ?"The date-indexed Availability table and/or day-by-day event guide lists this outing candidate. It is route, rank, relationship or save dependent; a Ride marker identifies a candidate outing, not a guaranteed visit."
      :"No optional outing, Ride, Junes visit, movie or special outing is indexed for this date in the consulted complete Social Activities Breakdown and calendar schedule. This does not exclude ordinary Social Link rank-ups.",
    sources:["goldenCalendar","tenSquareSocialActivities","tenSquareJanuaryXbsx","tenSquareFebruaryXbsx","tenSquareDecemberXbsx"]
  });
  const trigger=lateCalendarInvitationTriggers[date];
  lateCalendarResearchSet(date,"invitationTriggers",{
    status:trigger?.status||"verified_no_entry",
    applicability:trigger?"conditional":"not_applicable",
    value:trigger?.value||[],
    detail:trigger?.value
      ?trigger.value+" This is a date/text invitation trigger, not a phone call."
      :"No date-specific phone/text/seasonal invitation trigger is indexed for this date in the consulted calendar and complete optional-event tables. Phone calls and seasonal date invitations are audited separately.",
    sources:trigger?.status?["goldenCalendar","tenSquareOptionalEvents",...lateCalendarResearchMonthSourceIds(date)]:["tenSquareOptionalEvents","tenSquareSocialActivities","goldenCalendar"]
  });
  const missable=lateCalendarMissables[date];
  lateCalendarResearchSet(date,"missables",{
    status:missable?.status||"verified_no_entry",
    applicability:missable?"conditional":"not_applicable",
    value:missable?.value||[],
    detail:missable?.value
      ?missable.value+" This is a reminder candidate, not a claim that the user's save meets its conditions."
      :"No date-specific deadline, one-time unlock or missable event is indexed for this date in the consulted calendar and chapter missables references. This is source-scoped and does not rule out save-specific objectives or unindexed minor rewards.",
    sources:missable?.status?lateCalendarResearchSourcesFor(date):["goldenCalendar",...lateCalendarResearchMonthSourceIds(date)]
  });
  const stock=lateCalendarTanakaOffers[date];
  lateCalendarResearchSet(date,"shopStock",{
    status:stock?.status||"verified_no_entry",
    applicability:stock?"available":"not_applicable",
    value:stock?.value||[],
    detail:stock?.value
      ?stock.value+" Only one set can be purchased per broadcast; the January 8/10 date discrepancy is preserved rather than silently normalized."
      :"No dated Tanaka broadcast, bookstore restock or other scheduled stock-change event is listed for this date in the consulted Golden Calendar and complete Tanaka offer table. This does not claim ordinary shops are closed or that their standing stock is empty.",
    sources:stock?.status?["goldenCalendar","tenSquareTanaka",...lateCalendarResearchMonthSourceIds(date)]:["goldenCalendar","tenSquareTanaka"]
  });
  const decemberCandidates=decemberRecurringJobCandidates[date];
  if(decemberCandidates){
    const selectedRoute=lateCalendarJobShiftExamples[date];
    const notes={
      "Daycare Assistant":"Monday/Friday/Saturday afternoon; non-rainy weather; Understanding requirement and application apply",
      "Hospital Janitor":"Wednesday/Thursday/Friday evening; Diligence Rank 3 and accepted job required",
      "Tutor":"Tuesday/Thursday/Saturday evening; Understanding Rank 5 and accepted job required",
      "Pub Dishwasher":"Any night from May 25 per RPG Site; stat gate disputed in other registered guides"
    };
    lateCalendarResearchSet(date,"jobShifts",{
      status:"conditional_entry",
      applicability:"conditional",
      value:decemberCandidates.map(([job,slot])=>({job,slot:slot==="Afternoon"?"day":"night",condition:notes[job]+(selectedRoute&&selectedRoute.includes(job)?"; selected-route XBSX walkthrough also lists this example":"")})),
      detail:"Recurring weekly external-job candidates are matched to this date's weekday using existing English job references. This is not a guarantee that the player's save has an available slot or accepted job. Check the actual free-time slot, job-board application/acceptance, social-stat requirements and weather for Day Care. Pub Dishwasher's stat gate remains disputed. At-home desk work is excluded from this category.",
      sources:[...new Set([...decemberJobCandidateSourceIds,...lateCalendarResearchMonthSourceIds(date)])]
    });
  } else {
    const weekday=new Date(date+"T00:00:00Z").getUTCDay();
    const weather=typeof laterWeatherFor==="function"?laterWeatherFor(date):null;
    const dayUsable=["F","C","D","W"].includes(daySlot);
    const nightUsable=["F","C","D","W"].includes(nightSlot);
    const rainy=weather?.[0]==="Rain"||weather?.[0]==="Rain/Thunder";
    const jobs=[];
    if(lateCalendarJobWeekdays.daycare.includes(weekday)&&dayUsable&&!rainy) jobs.push({job:"Day Care Assistant",slot:"day",condition:"Monday, Friday or Saturday; non-rainy weather; application/route requirements apply"});
    if(lateCalendarJobWeekdays.tutor.includes(weekday)&&nightUsable) jobs.push({job:"Tutor",slot:"night",condition:"Tuesday, Thursday or Saturday; Understanding requirement applies"});
    if(lateCalendarJobWeekdays.hospitalJanitor.includes(weekday)&&nightUsable) jobs.push({job:"Hospital Janitor",slot:"night",condition:"Wednesday, Thursday or Friday; Diligence requirement applies"});
    const routeConditional=date>="2011-12-09"&&date<="2011-12-23";
    const jobConditional=jobs.some(j=>(j.slot==="day"?daySlot:nightSlot)!=="F")||routeConditional;
    const jobExamples=lateCalendarJobShiftExamples[date];
    lateCalendarResearchSet(date,"jobShifts",{
      status:jobs.length?(jobExamples?"source_cross_checked":jobConditional?"conditional_entry":"indexed_unverified"):"verified_no_entry",
      applicability:jobs.length?(jobConditional?"conditional":"available"):(storyRestricted||(late&&["R","I","H"].includes(daySlot)&&["R","I","H"].includes(nightSlot))?"restricted":"not_applicable"),
      value:jobs.length?jobs:[],
      detail:jobs.length
        ?"External job candidates are derived from the canonical weekly job days and this date's day/night slot plus weather flags. "+(jobExamples?"The date-by-date walkthrough also records a shift example. ":"")+"Day Care Assistant requires a non-rainy Monday/Friday/Saturday afternoon; Tutor is Tuesday/Thursday/Saturday night; Hospital Janitor is Wednesday/Thursday/Friday night. Apply/attribute gates and story/route restrictions still apply. At-home desk jobs are deliberately outside this external-shift category."
        :"No external Day Care Assistant, Tutor or Hospital Janitor shift is available on this date under the consulted weekly schedule, slot and weather rules. This does not rule out at-home desk work or other ordinary activities.",
      sources:["questCompendiumJobs","goldenCalendar","gamefaqsActivities",...lateCalendarResearchMonthSourceIds(date)]
    });
  }
});

const lateCalendarResearchMeta = {
  dateCount:72,
  categories:13,
  targetCells:936,
  classifiedCells:936,
  remainingUnclassifiedCells:0,
  statusCounts:{not_researched:0,indexed_unverified:38,verified_no_entry:622,conditional_entry:89,source_conflict:3,save_dependent:3,source_cross_checked:181},
  provenanceRegistry:"All source IDs resolve to unique entries in SOURCES.md.",
  scope:"December 1–26 and 31, January 1–4/6/9–31, February 1–15, March 19–20",
  status:"source_scoped_research_batch",
  platformNote:"No direct North American Switch date-by-date capture was available. TenSquare3 references are XBSX-labelled shared Golden guides; Zoel is a Vita guide; Megami Tensei Wiki is based on a Japanese guidebook and warns of date discrepancies; Neoseeker pages are indexed excerpts where direct retrieval was blocked.",
  lastChecked:"2026-12-03"
};
