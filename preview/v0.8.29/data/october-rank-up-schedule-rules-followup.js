// INABA LOG — October 2011 Social Link weekly-rule cross-check.
// Research-only rule transcription; does not generate guaranteed date candidates.
// No dialogue, rank-event narrative, or character actions are included.
const octoberRankUpScheduleRulesFollowup = {
  scope:{
    dates:["2011-10-01","2011-10-31"],
    status:"source_rule_crosscheck; date_specific_rankup_roster_incomplete",
    changesCoverageLedger:false,
    targetPlatform:"North American Nintendo Switch",
    referencePlatform:"TenSquare3 XBSX-labelled shared Golden guide; not direct Switch capture"
  },
  sources:{
    tenSquareRankUpRules:{
      title:"TenSquare3 — Social Links: Rank Up Events: Base Values and Responses",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses",
      section:"Social Link Availability table, lines 249–291",
      platform:"XBSX-labelled shared Golden guide",
      limitation:"Weekly schedule rules are general reference conditions. The guide explicitly notes certain links may appear outside their usual schedules at particular story/year points."
    },
    goldenCalendar:{
      title:"Megami Tensei Wiki — Calendar in Persona 4 Golden",
      url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",
      section:"October schedule and availability matrix, lines 746–830",
      platform:"Golden; Japanese complete-guidebook-derived",
      limitation:"The calendar warns about date discrepancies and conditional availability. Empty cells do not establish universal unavailability."
    }
  },
  weeklyAvailabilityRules:[
    {arcana:"Magician",time:"Day",weekdays:["Monday","Thursday","Saturday","Sunday"],weather:"Not available on rainy days",story:"Not available during investigations"},
    {arcana:"Priestess",time:"Day",weekdays:["Monday","Tuesday","Wednesday","Thursday"],weather:"Not available on rainy days",story:"Not available during investigations"},
    {arcana:"Emperor",time:"Day",weekdays:["Wednesday","Thursday","Saturday","Sunday"],weather:"Not available on rainy days",story:"Not available during investigations"},
    {arcana:"Lovers",time:"Day",weekdays:["Friday","Saturday","Sunday"],weather:"Not available on rainy days",story:"Not available during investigations"},
    {arcana:"Chariot",time:"Day",weekdays:["Monday","Tuesday","Thursday","Saturday"],weather:"Not available on rainy days",story:"Not available during investigations"},
    {arcana:"Fortune",time:"Day",weekdays:["Monday","Tuesday","Wednesday","Saturday"],weather:"Available on rainy days",story:"Not available during investigations"},
    {arcana:"Strength",time:"Day",weekdays:["Tuesday","Thursday","Saturday"],weather:"Not available on rainy days",story:"Not available the week before exams; same weekly availability for Football and Basketball routes"},
    {arcana:"Hanged Man",time:"Day",weekdays:["Monday","Tuesday","Wednesday","Thursday"],weather:"Not available on rainy days",story:null},
    {arcana:"Moon",time:"Day",weekdays:["Wednesday","Thursday","Friday"],weather:"Not available on rainy days",story:null},
    {arcana:"Sun",time:"Day",weekdays:["Monday","Tuesday","Thursday"],weather:"No separate rain restriction listed in this table",story:"Not available the week before exams; Music and Drama routes share the schedule"},
    {arcana:"Hierophant",time:"Night",weekdays:null,weather:"No fixed weekly schedule",story:null},
    {arcana:"Justice",time:"Night",weekdays:null,weather:"No fixed weekly schedule",story:null},
    {arcana:"Empress",time:"Day",weekdays:null,weather:"No weekly schedule listed",story:null},
    {arcana:"Star",time:"Automatic",weekdays:null,weather:"No weekly schedule listed",story:"Automatic progression; do not treat as a normal appointment roster"},
    {arcana:"Jester",time:"Day or Night",weekdays:null,weather:"Availability varies by month",story:"Time slot depends on current rank: Day ranks 1, 2 and 6; Night ranks 3, 4 and 5"}
  ],
  interpretation:{
    candidateGeneration:"A weekday match is only a preliminary candidate. Apply weather, investigation, exam-week, school/holiday, story progression, dungeon clear, current rank, relationship, and occupied-slot conditions before treating a date as possible.",
    calendarCrosscheck:"The Golden calendar matrix is a separate date-specific reference. Keep its literal Day, Night, Varies, Ride, Phone1, Phone2, Junes, Study and Special markers; do not replace them with weekday rules.",
    noFalseNegatives:"A missing calendar marker or a date outside the usual weekly schedule is not proof of universal unavailability because the source warns of story/year exceptions and guidebook discrepancies.",
    examWeek:"The rank-up guide says Strength and Sun are unavailable the week before exams. It does not define the exact boundary in this table; do not silently convert that phrase into a specific date range.",
    automaticProgression:"Fool and Star automatic story progression remains distinct from optional rank-up appointments.",
    directObservation:"No direct North American Nintendo Switch observations are established by these two reference sources."
  },
  octoberRestrictions:{
    investigationAndExamWindows:"October 5–6 and October 14–20 have calendar-specific investigation/exam restrictions; consult the daily schedule and matrix rather than generating normal free-time candidates.",
    midterms:"October 14–20 are the second-semester midterm period in the Golden calendar. Preserve the Strength/Sun week-before-exams rule as a separate, unresolved boundary.",
    dungeonConditions:"Calendar Varies and Ride markers remain dungeon-clear-dependent. A weekday rule does not override these gates."
  },
  coverage:{
    dateCount:31,
    status:"October remains open; this is a weekly-rule transcription, not a completed date-level candidate audit.",
    changesCoverageLedger:false,
    remaining:["intersect each rule with date-specific weather and matrix evidence without assuming omissions are negative","reconcile all ordinary rank-up candidate dates against selected walkthrough routes","preserve story/year exceptions and rank-dependent Jester timing","complete all 13 October categories before November"]
  }
};
if(typeof module!=="undefined") module.exports={octoberRankUpScheduleRulesFollowup};
