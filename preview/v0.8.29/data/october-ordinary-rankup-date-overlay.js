// INABA LOG — October 2011 ordinary daytime Social Link candidate date overlay.
// Research-only derivation. This is a rules intersection, not a guaranteed or exhaustive roster.
// Optional evening events, phone invitations, day-off invitations and automatic progression remain separate.
// No hangout narrative or scene content is stored.
const octoberOrdinaryRankupDateOverlay = {
  scope:{
    dates:["2011-10-01","2011-10-31"],
    status:"31_date_weekday_weather_exam_and_actual_free_time_slot_intersection; source_conflicts_retained",
    changesCoverageLedger:false,
    targetPlatform:"North American Nintendo Switch",
    ruleReferencePlatform:"TenSquare3 XBSX-labelled shared Golden guide; not direct Switch capture",
    dateReferencePlatform:"Megami Tensei Wiki Golden calendar derived from Japanese complete guidebook; discrepancy warning applies",
    interpretation:"Candidates are preliminary rule intersections. Current rank, relationship points, route, story flags, actual free-time slot, job acceptance, special events and save state can still change availability. A rule-derived candidate is not a confirmed appearance or rank-up."
  },
  sources:{
    weeklyRules:{title:"TenSquare3 — Social Links: Rank Up Events: Base Values and Responses",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses",section:"Social Link Availability table, lines 249–291",platform:"XBSX-labelled shared Golden reference",limitation:"General weekly availability rules; guide notes story/year exceptions. 'Week before exams' is not precisely defined."},
    calendar:{title:"Megami Tensei Wiki — Calendar in Persona 4 Golden",url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",section:"October schedule and availability matrix, lines 746–830",platform:"Japanese complete-guidebook-derived Golden calendar",limitation:"The page warns of date discrepancies and conditional availability. Weather triplets are retained in the existing October/November calendar dataset; this overlay uses the middle/daytime period for daytime Social Link weather checks."},
    walkthrough:{title:"Neoseeker — Persona 4 Golden October walkthrough",url:"https://www.neoseeker.com/p4golden/October",section:"Date-specific day/night Arcana candidate arrays in data/october-november-calendar.js",platform:"Persona 4 Golden; platform unspecified",limitation:"Selected-route candidate list, not exhaustive; omissions are not proof of absence."},
    independentChronology:{title:"Privespa — Persona 4 Golden, Chapter 8 calendar",url:"https://privespa.org/p4g/story/10061120.html",section:"October 6–31 daily chronology, lines 12–391",platform:"Japanese Persona 4 Golden walkthrough",limitation:"Selected chronology, supplementary cross-check; not direct Switch capture."}
  },
  ruleSemantics:{
    weekday:"Only the listed weekday rules generate preliminary candidates.",
    rain:"Fortune is explicitly rain-available; Sun has no separate rain restriction in the schedule table. Other listed daytime links are removed on rain days.",
    investigation:"Magician, Priestess, Emperor, Lovers, Chariot and Fortune are explicitly unavailable during investigations in the weekly-rule source. Hanged Man, Moon and Sun are not assigned that restriction by this table; do not extend it to them.",
    exams:"The daily chronology identifies exams on Oct 14, 15 and Oct 17–20. Oct 16 is a Sunday with a separate phone invitation and special invite marker, not an exam day. Oct 20 retains an after-school free-action slot, while its evening is occupied. Suppress normal daytime candidates only on Oct 14, 15 and Oct 17–19.",
    preExam:"The weekly-rule source excludes Strength and Sun the week before exams; the independent chronology labels Oct 7 as one week before the midterms. Oct 7–13 is used as the week-before window, but the rule remains a general schedule condition rather than Switch-specific capture.",
    rescue:"October 5 is the current rescue deadline. It is flagged separately rather than treated as a normal free-time appointment."
  },
  slotAvailabilityReconciliation:{
    source:"data/late-calendar.js October 2011 encoded free-time schedule, derived from the Golden Calendar matrix; source is guidebook-derived, not direct Switch capture.",
    semantics:{available:"free-time slot",unavailable:"ordinary free-time slot restricted",home_only:"home-only evening; outside appointments unavailable",conditional:"slot depends on the optional activity or current save condition"},
    dates:[
  {
    "date": "2011-10-01",
    "daySlot": "available",
    "nightSlot": "conditional",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": false,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-02",
    "daySlot": "available",
    "nightSlot": "conditional",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": false,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-03",
    "daySlot": "available",
    "nightSlot": "conditional",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": false,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-04",
    "daySlot": "available",
    "nightSlot": "conditional",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": false,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-05",
    "daySlot": "available",
    "nightSlot": "home_only",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": false,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-06",
    "daySlot": "unavailable",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": true,
    "note": "The daytime slot is not an actionable ordinary appointment. Night candidates remain route-specific and conditional."
  },
  {
    "date": "2011-10-07",
    "daySlot": "unavailable",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": true,
    "note": "The daytime slot is not an actionable ordinary appointment. Night candidates remain route-specific and conditional."
  },
  {
    "date": "2011-10-08",
    "daySlot": "unavailable",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": true,
    "note": "The daytime slot is not an actionable ordinary appointment. Night candidates remain route-specific and conditional."
  },
  {
    "date": "2011-10-09",
    "daySlot": "unavailable",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": true,
    "note": "The daytime slot is not an actionable ordinary appointment. Night candidates remain route-specific and conditional."
  },
  {
    "date": "2011-10-10",
    "daySlot": "unavailable",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": true,
    "note": "The daytime slot is not an actionable ordinary appointment. Night candidates remain route-specific and conditional."
  },
  {
    "date": "2011-10-11",
    "daySlot": "unavailable",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": true,
    "note": "The daytime slot is not an actionable ordinary appointment. Night candidates remain route-specific and conditional."
  },
  {
    "date": "2011-10-12",
    "daySlot": "available",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": true,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-13",
    "daySlot": "available",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": true,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-14",
    "daySlot": "unavailable",
    "nightSlot": "unavailable",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": false,
    "note": "The daytime slot is not an actionable ordinary appointment. The evening slot is unavailable for ordinary appointments."
  },
  {
    "date": "2011-10-15",
    "daySlot": "unavailable",
    "nightSlot": "unavailable",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": false,
    "note": "The daytime slot is not an actionable ordinary appointment. The evening slot is unavailable for ordinary appointments."
  },
  {
    "date": "2011-10-16",
    "daySlot": "available",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": true,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-17",
    "daySlot": "unavailable",
    "nightSlot": "unavailable",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": false,
    "note": "The daytime slot is not an actionable ordinary appointment. The evening slot is unavailable for ordinary appointments."
  },
  {
    "date": "2011-10-18",
    "daySlot": "unavailable",
    "nightSlot": "unavailable",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": false,
    "note": "The daytime slot is not an actionable ordinary appointment. The evening slot is unavailable for ordinary appointments."
  },
  {
    "date": "2011-10-19",
    "daySlot": "unavailable",
    "nightSlot": "unavailable",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": false,
    "note": "The daytime slot is not an actionable ordinary appointment. The evening slot is unavailable for ordinary appointments."
  },
  {
    "date": "2011-10-20",
    "daySlot": "available",
    "nightSlot": "unavailable",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": false,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-21",
    "daySlot": "available",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": true,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-22",
    "daySlot": "available",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": true,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-23",
    "daySlot": "available",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": true,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-24",
    "daySlot": "available",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": true,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-25",
    "daySlot": "available",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": true,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-26",
    "daySlot": "available",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": true,
    "nightRouteCandidatesActionable": true,
    "note": "Daytime rule candidates may be considered, subject to rank, weather, route and save gates."
  },
  {
    "date": "2011-10-27",
    "daySlot": "unavailable",
    "nightSlot": "available",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": true,
    "note": "The daytime slot is not an actionable ordinary appointment. Night candidates remain route-specific and conditional."
  },
  {
    "date": "2011-10-28",
    "daySlot": "unavailable",
    "nightSlot": "home_only",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": false,
    "note": "The daytime slot is not an actionable ordinary appointment. The evening is home-only; no ordinary outside appointment is actionable."
  },
  {
    "date": "2011-10-29",
    "daySlot": "unavailable",
    "nightSlot": "home_only",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": false,
    "note": "The daytime slot is not an actionable ordinary appointment. The evening is home-only; no ordinary outside appointment is actionable."
  },
  {
    "date": "2011-10-30",
    "daySlot": "unavailable",
    "nightSlot": "unavailable",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": false,
    "note": "The daytime slot is not an actionable ordinary appointment. The evening slot is unavailable for ordinary appointments."
  },
  {
    "date": "2011-10-31",
    "daySlot": "conditional",
    "nightSlot": "unavailable",
    "dayRuleCandidatesActionable": false,
    "nightRouteCandidatesActionable": false,
    "note": "The daytime slot is not an actionable ordinary appointment. The evening slot is unavailable for ordinary appointments."
  }
]
  },
  dates:[
  {
    "date": "2011-10-01",
    "weekday": "Saturday",
    "dayWeather": "Rain",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "weatherRuleCandidates": [
      "Fortune"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Fortune"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [
      "Justice"
    ],
    "notes": []
  },
  {
    "date": "2011-10-02",
    "weekday": "Sunday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Magician",
      "Chariot",
      "Priestess",
      "Emperor",
      "Lovers",
      "Aeon",
      "Death"
    ],
    "selectedWalkthroughNightCandidates": [
      "Hierophant"
    ],
    "notes": []
  },
  {
    "date": "2011-10-03",
    "weekday": "Monday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Magician",
      "Chariot",
      "Priestess",
      "Temperance",
      "Sun",
      "Hanged Man"
    ],
    "selectedWalkthroughNightCandidates": [
      "Hierophant",
      "Lovers",
      "Emperor"
    ],
    "notes": []
  },
  {
    "date": "2011-10-04",
    "weekday": "Tuesday",
    "dayWeather": "Rain",
    "weekdayRuleCandidates": [
      "Priestess",
      "Chariot",
      "Fortune",
      "Strength",
      "Hanged Man",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Fortune",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Fortune",
      "Sun"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Sun"
    ],
    "selectedWalkthroughNightCandidates": [
      "Tower"
    ],
    "notes": []
  },
  {
    "date": "2011-10-05",
    "weekday": "Wednesday",
    "dayWeather": "Rain",
    "weekdayRuleCandidates": [
      "Priestess",
      "Emperor",
      "Fortune",
      "Hanged Man",
      "Moon"
    ],
    "weatherRuleCandidates": [
      "Fortune"
    ],
    "storyFlags": {
      "currentRescueDeadline": true,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Fortune"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [],
    "notes": [
      "Current rescue deadline; preserve save-dependent dungeon-clear/slot state."
    ]
  },
  {
    "date": "2011-10-06",
    "weekday": "Thursday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": true,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "withheldByKnownRuleOrExamGate": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [
      "Justice",
      "Devil",
      "Tower",
      "Jester",
      "Lovers",
      "Emperor"
    ],
    "notes": [
      "Investigation window: only links explicitly marked unavailable during investigations by the weekly-rule source are withheld; Hanged Man, Moon and Sun are not silently suppressed by that rule."
    ]
  },
  {
    "date": "2011-10-07",
    "weekday": "Friday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Lovers",
      "Moon"
    ],
    "weatherRuleCandidates": [
      "Lovers",
      "Moon"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": true,
      "preExamWeek": true,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Moon"
    ],
    "withheldByKnownRuleOrExamGate": [
      "Lovers"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [
      "Hierophant",
      "Devil",
      "Sun",
      "Priestess",
      "Magician"
    ],
    "notes": [
      "Investigation window: only links explicitly marked unavailable during investigations by the weekly-rule source are withheld; Hanged Man, Moon and Sun are not silently suppressed by that rule.",
      "Strength and Sun held back under the guide's 'week before exams' rule; the Oct 7–13 boundary is supported as the week-before window, but still remains a general guide rule, not direct Switch capture."
    ]
  },
  {
    "date": "2011-10-08",
    "weekday": "Saturday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": true,
      "preExamWeek": true,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [],
    "withheldByKnownRuleOrExamGate": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [
      "Justice",
      "Tower",
      "Hanged Man"
    ],
    "notes": [
      "Investigation window: only links explicitly marked unavailable during investigations by the weekly-rule source are withheld; Hanged Man, Moon and Sun are not silently suppressed by that rule.",
      "Strength and Sun held back under the guide's 'week before exams' rule; the Oct 7–13 boundary is supported as the week-before window, but still remains a general guide rule, not direct Switch capture."
    ]
  },
  {
    "date": "2011-10-09",
    "weekday": "Sunday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": true,
      "preExamWeek": true,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [],
    "withheldByKnownRuleOrExamGate": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [
      "Hierophant"
    ],
    "notes": [
      "Investigation window: only links explicitly marked unavailable during investigations by the weekly-rule source are withheld; Hanged Man, Moon and Sun are not silently suppressed by that rule.",
      "Strength and Sun held back under the guide's 'week before exams' rule; the Oct 7–13 boundary is supported as the week-before window, but still remains a general guide rule, not direct Switch capture."
    ]
  },
  {
    "date": "2011-10-10",
    "weekday": "Monday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": true,
      "preExamWeek": true,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Hanged Man"
    ],
    "withheldByKnownRuleOrExamGate": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Sun"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [],
    "notes": [
      "Investigation window: only links explicitly marked unavailable during investigations by the weekly-rule source are withheld; Hanged Man, Moon and Sun are not silently suppressed by that rule.",
      "Strength and Sun held back under the guide's 'week before exams' rule; the Oct 7–13 boundary is supported as the week-before window, but still remains a general guide rule, not direct Switch capture."
    ]
  },
  {
    "date": "2011-10-11",
    "weekday": "Tuesday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Priestess",
      "Chariot",
      "Fortune",
      "Strength",
      "Hanged Man",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Priestess",
      "Chariot",
      "Fortune",
      "Strength",
      "Hanged Man",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": true,
      "preExamWeek": true,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Hanged Man"
    ],
    "withheldByKnownRuleOrExamGate": [
      "Priestess",
      "Chariot",
      "Fortune",
      "Strength",
      "Sun"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [
      "Justice",
      "Moon",
      "Magician"
    ],
    "notes": [
      "Investigation window: only links explicitly marked unavailable during investigations by the weekly-rule source are withheld; Hanged Man, Moon and Sun are not silently suppressed by that rule.",
      "Strength and Sun held back under the guide's 'week before exams' rule; the Oct 7–13 boundary is supported as the week-before window, but still remains a general guide rule, not direct Switch capture."
    ]
  },
  {
    "date": "2011-10-12",
    "weekday": "Wednesday",
    "dayWeather": "Rain",
    "weekdayRuleCandidates": [
      "Priestess",
      "Emperor",
      "Fortune",
      "Hanged Man",
      "Moon"
    ],
    "weatherRuleCandidates": [
      "Fortune"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": true,
      "preExamWeek": true,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [],
    "withheldByKnownRuleOrExamGate": [
      "Fortune"
    ],
    "selectedWalkthroughDayCandidates": [
      "Jester"
    ],
    "selectedWalkthroughNightCandidates": [
      "Justice"
    ],
    "notes": [
      "Investigation window: only links explicitly marked unavailable during investigations by the weekly-rule source are withheld; Hanged Man, Moon and Sun are not silently suppressed by that rule.",
      "Strength and Sun held back under the guide's 'week before exams' rule; the Oct 7–13 boundary is supported as the week-before window, but still remains a general guide rule, not direct Switch capture."
    ]
  },
  {
    "date": "2011-10-13",
    "weekday": "Thursday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": true,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Hanged Man",
      "Moon"
    ],
    "withheldByKnownRuleOrExamGate": [
      "Strength",
      "Sun"
    ],
    "selectedWalkthroughDayCandidates": [
      "Priestess",
      "Emperor",
      "Aeon"
    ],
    "selectedWalkthroughNightCandidates": [
      "Hierophant",
      "Devil",
      "Tower",
      "Lovers",
      "Emperor"
    ],
    "notes": [
      "Strength and Sun held back under the guide's 'week before exams' rule; the Oct 7–13 boundary is supported as the week-before window, but still remains a general guide rule, not direct Switch capture."
    ]
  },
  {
    "date": "2011-10-14",
    "weekday": "Friday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Lovers",
      "Moon"
    ],
    "weatherRuleCandidates": [
      "Lovers",
      "Moon"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": true,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [],
    "withheldByKnownRuleOrExamGate": [
      "Lovers",
      "Moon"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [],
    "notes": [
      "Exam date: normal daytime rank-up candidates are suppressed for the exam-occupied day."
    ]
  },
  {
    "date": "2011-10-15",
    "weekday": "Saturday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": true,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [],
    "withheldByKnownRuleOrExamGate": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [],
    "notes": [
      "Exam date: normal daytime rank-up candidates are suppressed for the exam-occupied day."
    ]
  },
  {
    "date": "2011-10-16",
    "weekday": "Sunday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Magician",
      "Chariot",
      "Emperor",
      "Lovers",
      "Aeon",
      "Death"
    ],
    "selectedWalkthroughNightCandidates": [
      "Hierophant",
      "Chariot",
      "Priestess"
    ],
    "notes": [
      "No midterm exam is listed for Sunday Oct 16; keep the separate Yosuke phone invitation and calendar special-invite marker outside this ordinary rank-up roster."
    ]
  },
  {
    "date": "2011-10-17",
    "weekday": "Monday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": true,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [],
    "withheldByKnownRuleOrExamGate": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [],
    "notes": [
      "Exam date: normal daytime rank-up candidates are suppressed for the exam-occupied day."
    ]
  },
  {
    "date": "2011-10-18",
    "weekday": "Tuesday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Priestess",
      "Chariot",
      "Fortune",
      "Strength",
      "Hanged Man",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Priestess",
      "Chariot",
      "Fortune",
      "Strength",
      "Hanged Man",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": true,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [],
    "withheldByKnownRuleOrExamGate": [
      "Priestess",
      "Chariot",
      "Fortune",
      "Strength",
      "Hanged Man",
      "Sun"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [],
    "notes": [
      "Exam date: normal daytime rank-up candidates are suppressed for the exam-occupied day."
    ]
  },
  {
    "date": "2011-10-19",
    "weekday": "Wednesday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Priestess",
      "Emperor",
      "Fortune",
      "Hanged Man",
      "Moon"
    ],
    "weatherRuleCandidates": [
      "Priestess",
      "Emperor",
      "Fortune",
      "Hanged Man",
      "Moon"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": true,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [],
    "withheldByKnownRuleOrExamGate": [
      "Priestess",
      "Emperor",
      "Fortune",
      "Hanged Man",
      "Moon"
    ],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [],
    "notes": [
      "Exam date: normal daytime rank-up candidates are suppressed for the exam-occupied day."
    ]
  },
  {
    "date": "2011-10-20",
    "weekday": "Thursday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": true
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Chariot",
      "Priestess",
      "Emperor",
      "Sun",
      "Strength",
      "Hanged Man",
      "Moon"
    ],
    "selectedWalkthroughNightCandidates": [],
    "notes": [
      "Final exam day: the calendar and walkthrough retain an after-school free-action slot; the evening is separately occupied. Do not suppress the daytime candidates solely because this is the final exam date."
    ]
  },
  {
    "date": "2011-10-21",
    "weekday": "Friday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Lovers",
      "Moon"
    ],
    "weatherRuleCandidates": [
      "Lovers",
      "Moon"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Lovers",
      "Moon"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Lovers",
      "Moon",
      "Temperance",
      "Aeon",
      "Jester"
    ],
    "selectedWalkthroughNightCandidates": [
      "Justice",
      "Devil",
      "Sun",
      "Jester",
      "Priestess",
      "Magician"
    ],
    "notes": []
  },
  {
    "date": "2011-10-22",
    "weekday": "Saturday",
    "dayWeather": "Rain",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "weatherRuleCandidates": [
      "Fortune"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Fortune"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [
      "Justice",
      "Tower",
      "Hanged Man"
    ],
    "notes": []
  },
  {
    "date": "2011-10-23",
    "weekday": "Sunday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Lovers",
      "Aeon",
      "Death"
    ],
    "selectedWalkthroughNightCandidates": [
      "Hierophant",
      "Priestess",
      "Chariot"
    ],
    "notes": []
  },
  {
    "date": "2011-10-24",
    "weekday": "Monday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Magician",
      "Chariot",
      "Priestess",
      "Fortune",
      "Sun",
      "Hanged Man",
      "Temperance",
      "Jester"
    ],
    "selectedWalkthroughNightCandidates": [
      "Justice",
      "Jester",
      "Lovers",
      "Emperor"
    ],
    "notes": []
  },
  {
    "date": "2011-10-25",
    "weekday": "Tuesday",
    "dayWeather": "Rain/Thunder",
    "weekdayRuleCandidates": [
      "Priestess",
      "Chariot",
      "Fortune",
      "Strength",
      "Hanged Man",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Fortune",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Fortune",
      "Sun"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Fortune",
      "Sun"
    ],
    "selectedWalkthroughNightCandidates": [
      "Hierophant",
      "Tower",
      "Moon"
    ],
    "notes": []
  },
  {
    "date": "2011-10-26",
    "weekday": "Wednesday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Priestess",
      "Emperor",
      "Fortune",
      "Hanged Man",
      "Moon"
    ],
    "weatherRuleCandidates": [
      "Priestess",
      "Emperor",
      "Fortune",
      "Hanged Man",
      "Moon"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Priestess",
      "Emperor",
      "Fortune",
      "Hanged Man",
      "Moon"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Priestess",
      "Emperor",
      "Fortune",
      "Strength",
      "Moon",
      "Hanged Man",
      "Aeon",
      "Jester"
    ],
    "selectedWalkthroughNightCandidates": [
      "Justice",
      "Devil",
      "Jester",
      "Fortune",
      "Chariot"
    ],
    "notes": []
  },
  {
    "date": "2011-10-27",
    "weekday": "Thursday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Priestess",
      "Emperor",
      "Chariot",
      "Strength",
      "Hanged Man",
      "Moon",
      "Sun"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [
      "Hierophant",
      "Devil",
      "Tower",
      "Lovers",
      "Emperor"
    ],
    "notes": []
  },
  {
    "date": "2011-10-28",
    "weekday": "Friday",
    "dayWeather": "Cloudy",
    "weekdayRuleCandidates": [
      "Lovers",
      "Moon"
    ],
    "weatherRuleCandidates": [
      "Lovers",
      "Moon"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Lovers",
      "Moon"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [
      "Justice"
    ],
    "notes": []
  },
  {
    "date": "2011-10-29",
    "weekday": "Saturday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Emperor",
      "Lovers",
      "Chariot",
      "Fortune",
      "Strength"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [],
    "notes": []
  },
  {
    "date": "2011-10-30",
    "weekday": "Sunday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Emperor",
      "Lovers"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [],
    "selectedWalkthroughNightCandidates": [],
    "notes": []
  },
  {
    "date": "2011-10-31",
    "weekday": "Monday",
    "dayWeather": "Clear",
    "weekdayRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "weatherRuleCandidates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "storyFlags": {
      "currentRescueDeadline": false,
      "investigationWindow": false,
      "preExamWeek": false,
      "midtermExamDay": false,
      "finalExamDayWithAfterSchoolFreeTime": false
    },
    "weeklyRuleCandidatesAfterKnownGates": [
      "Magician",
      "Priestess",
      "Chariot",
      "Fortune",
      "Hanged Man",
      "Sun"
    ],
    "withheldByKnownRuleOrExamGate": [],
    "selectedWalkthroughDayCandidates": [
      "Magician",
      "Chariot",
      "Priestess",
      "Emperor",
      "Aeon",
      "Death"
    ],
    "selectedWalkthroughNightCandidates": [],
    "notes": []
  }
]
};
