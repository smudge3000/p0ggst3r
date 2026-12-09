// INABA LOG — October 2011 Social Link matrix and ordinary-shop inventory follow-up.
// Research-only supplement. Optional activity and invitation records remain metadata-only.
// This file does not change calendar-coverage-audit.js classifications or aggregate totals.
const octoberSocialShopMatrixFollowup = {
  scope:{
    dates:["2011-10-01","2011-10-31"],
    status:"expanded_source_matrix_and_shop_mechanics; not full October closure",
    categories:["socialLinkAvailability","automaticRankProgression","specialInvites","phoneStates","studyActivities","scooterRideCandidates","ordinaryShopStock","equipmentUnlockMechanics","bookStock"],
    changesCoverageLedger:false,
    spoilerBoundary:"No hangout scenes, dialogue, character actions, narrative developments or outcomes are stored."
  },
  sources:{
    goldenCalendar:{
      title:"Megami Tensei Wiki — Calendar in Persona 4 Golden",
      url:"https://www.megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",
      section:"October schedule lines 746–796; availability matrix lines 797–830; points/stats lines 831–851",
      platform:"Golden; Japanese complete-guidebook-derived",
      limitation:"Page explicitly warns date discrepancies may occur and availability depends on accepted jobs and current dungeon clear. Empty cells are source-scoped omissions, not proof of universal unavailability."
    },
    vitaSocialLinks:{
      title:"Hurricanehaon — Persona 4 Golden 100% Guide (Vita), Social Links",
      url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links",
      section:"Fortune availability and activation lines 1791–1829; other individual link sections",
      platform:"Vita-labelled; supplementary Golden evidence, not direct Switch capture",
      limitation:"Weekly schedule is general guidance; story progress, rank, weather and dungeon clear can alter availability."
    },
    vitaActivities:{
      title:"Hurricanehaon — Persona 4 Golden 100% Guide (Vita), Activities",
      url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities",
      section:"Daidara List lines 678–922; Shiroku Store and Pub lines 922–975; Books lines 461–500; Part-Time Jobs lines 1055–1100",
      platform:"Vita-labelled; supplementary Golden evidence, not direct Switch capture"
    },
    tenSquareOctober:{
      title:"TenSquare3 — Persona 4 Golden October guide",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/october",
      section:"October 8–13 lines 358–515; October 20–31 remaining daily sections",
      platform:"XBSX-labelled shared Golden reference, not direct Switch capture"
    },
    tenSquareRankUp:{
      title:"TenSquare3 — Social Links: Rank Up Events, Base Values and Responses",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses",
      section:"Weekly availability rules and rank-up requirements",
      platform:"XBSX-labelled shared Golden reference, not direct Switch capture"
    }
  },
  octoberAvailabilityMatrix:{
    source:"Golden calendar availability table; columns in this order: Magician, Priestess, Emperor, Hierophant, Lovers, Chariot, Justice, Fortune, Strength, Hanged Man, Death, Temperance, Devil, Tower, Star, Moon, Sun, Jester, Aeon.",
    valuesAreExactSourceMarkers:true,
    rows:[
      {date:"2011-10-01",weekday:"Sat",markers:{Hierophant:"Night",Star:"Night"}},
      {date:"2011-10-02",weekday:"Sun",markers:{Magician:"Day",Priestess:"Night",Emperor:"Varies",Hierophant:"Varies",Lovers:"Day",Chariot:"Phone2 and Night",Temperance:"Day",Moon:"Ride",Aeon:"Day"}},
      {date:"2011-10-03",weekday:"Mon",markers:{Magician:"Varies",Priestess:"Varies",Emperor:"Ride and Night",Hierophant:"Varies",Lovers:"Night",Chariot:"Varies",Justice:"Night",Death:"Day",Temperance:"Day",Jester:"Day"}},
      {date:"2011-10-04",weekday:"Tue",markers:{Star:"Night",Jester:"Day"}},
      {date:"2011-10-05",weekday:"Wed",markers:{}},
      {date:"2011-10-06",weekday:"Thu",markers:{Emperor:"Night",Chariot:"Night",Fortune:"Night",Tower:"Night",Star:"Night",Aeon:"Night"},notes:"Aeon marker carries calendar footnote: only Adachi rank 3–5 rank-up events can be done this day."},
      {date:"2011-10-07",weekday:"Fri",markers:{Magician:"Night",Priestess:"Night",Hierophant:"Night",Tower:"Night",Jester:"Night"}},
      {date:"2011-10-08",weekday:"Sat",markers:{Justice:"Night",Death:"Night",Star:"Night"}},
      {date:"2011-10-09",weekday:"Sun",markers:{Hierophant:"Night"}},
      {date:"2011-10-10",weekday:"Mon",holiday:"Health and Sports Day",markers:{}},
      {date:"2011-10-11",weekday:"Tue",markers:{Magician:"Night",Fortune:"Night",Tower:"Night",Sun:"Night"}},
      {date:"2011-10-12",weekday:"Wed",markers:{Priestess:"Study",Emperor:"Study",Chariot:"Night",Fortune:"Night",Tower:"Night",Jester:"Special"}},
      {date:"2011-10-13",weekday:"Thu",markers:{Magician:"Study",Priestess:"Day",Emperor:"Day and Night",Hierophant:"Junes",Lovers:"Night",Chariot:"Study",Tower:"Night",Star:"Night",Moon:"Ride",Aeon:"Day"}},
      {date:"2011-10-14",weekday:"Fri",markers:{}},
      {date:"2011-10-15",weekday:"Sat",markers:{}},
      {date:"2011-10-16",weekday:"Sun",markers:{Magician:"Phone1",Priestess:"Ride and Night",Emperor:"Day",Hierophant:"Night",Lovers:"Day",Chariot:"Day and Night",Temperance:"Day",Aeon:"Day"}},
      {date:"2011-10-17",weekday:"Mon",markers:{}},
      {date:"2011-10-18",weekday:"Tue",markers:{}},
      {date:"2011-10-19",weekday:"Wed",markers:{}},
      {date:"2011-10-20",weekday:"Thu",markers:{Priestess:"Day",Emperor:"Day",Chariot:"Ride",Justice:"Day",Death:"Day",Sun:"Day",Jester:"Day"}},
      {date:"2011-10-21",weekday:"Fri",markers:{Magician:"Night",Priestess:"Night",Emperor:"Ride",Lovers:"Day",Fortune:"Night",Death:"Day",Devil:"Day",Tower:"Night",Sun:"Day",Jester:"Night",Aeon:"Day"}},
      {date:"2011-10-22",weekday:"Sat",markers:{Fortune:"Night",Strength:"Day",Death:"Night",Star:"Night"}},
      {date:"2011-10-23",weekday:"Sun",markers:{Magician:"Day",Priestess:"Day and Night",Emperor:"Day",Hierophant:"Night",Lovers:"Phone",Chariot:"Phone2 or Ride",Justice:"Night",Temperance:"Day",Aeon:"Day"},notes:"Calendar footnotes: Rise phone marker only if Chariot is max rank; Chie calls if below max and a declined call leads to a ride marker; if Chie is max, Rise calls instead. Type of Rise phone call is unresolved."},
      {date:"2011-10-24",weekday:"Mon",markers:{Magician:"Day",Priestess:"Day",Emperor:"Ride and Night",Lovers:"Night",Chariot:"Day",Justice:"Night",Fortune:"Day",Strength:"Night",HangedMan:"Day",Death:"Day",Temperance:"Day",Jester:"Day"}},
      {date:"2011-10-25",weekday:"Tue",markers:{Magician:"Night",Hierophant:"Night",Strength:"Day",Tower:"Night",Sun:"Night",Jester:"Day"}},
      {date:"2011-10-26",weekday:"Wed",markers:{Magician:"Ride",Priestess:"Day",Emperor:"Day",Chariot:"Night",Justice:"Night",Strength:"Day and Night",HangedMan:"Day",Death:"Day",Tower:"Night",Sun:"Day",Aeon:"Day"}},
      {date:"2011-10-27",weekday:"Thu",markers:{Emperor:"Night",Hierophant:"Night",Lovers:"Night",Tower:"Night",Star:"Night"}},
      {date:"2011-10-28",weekday:"Fri",markers:{}},
      {date:"2011-10-29",weekday:"Sat",markers:{}},
      {date:"2011-10-30",weekday:"Sun",markers:{}},
      {date:"2011-10-31",weekday:"Mon",holiday:"Compensatory Holiday",markers:{Magician:"Day",Priestess:"Day",Justice:"Day",Strength:"Ride",Temperance:"Day",Devil:"Day",Aeon:"Day"},notes:"Magician marker includes calendar note that free time is unavailable if participating in the Junes Halloween Fair."}
    ],
    interpretation:"These are the Japanese-guidebook-derived matrix's literal markers, not exhaustive availability. Varies requires current dungeon clear; Ride is a scooter candidate and is conditional on dungeon clear; Phone1 and Phone2 have distinct refusal effects; Junes is a distinct outing marker; Study and Special are not ordinary free-time rank-up slots."
  },
  progressionCrosschecks:{
    automaticRankUps:[
      {date:"2011-10-06",arcana:"Fool",rank:8,source:"Hurricanehaon Vita October walkthrough; Zoel chronological walkthrough",state:"selected route and chronological source agree"},
      {date:"2011-10-07",arcana:"Star",rank:6,source:"Hurricanehaon Vita October walkthrough",state:"selected route"},
      {date:"2011-10-11",arcana:"Star",rank:7,source:"Hurricanehaon Vita October walkthrough",state:"selected route"},
      {date:"2011-10-30",arcana:"Star",rank:8,source:"Hurricanehaon Vita October walkthrough",state:"selected route"}
    ],
    newLinkActivation:{
      arcana:"Fortune",
      vitaGuideFirstDay:"2011-10-21",
      goldenCalendarUnlockMarker:"2011-10-22",
      prerequisites:["Courage rank Heroic","Knowledge rank Sage","Speak to Man in Black in Shopping District North, then speak to Naoto"],
      status:"one_day_source_conflict",
      note:"Activation is gated, not automatic. Keep the first-day claim and calendar unlock marker as separate source statements."
    },
    calendarSpecialInviteRows:[
      {date:"2011-10-02",arcana:["Priestess","Chariot","Emperor","Lovers"],points:"+10 base points each",state:"special_invite_marker"},
      {date:"2011-10-16",arcana:["Magician","Priestess","Chariot","Lovers"],points:"+10 base points each",state:"special_invite_marker"}
    ],
    optionalAndPhoneStates:[
      {date:"2011-10-02",marker:"Chariot Phone2 and Night",state:"phone2_plus_evening_availability",note:"Existing invitation audit links a phone follow-up to an accepted earlier invitation; do not infer acceptance from this matrix marker."},
      {date:"2011-10-16",marker:"Magician Phone1",state:"phone1",note:"Phone1 refusal blocks same-day Social Link activity according to the calendar legend; it is not itself proof of accepted invitation."},
      {date:"2011-10-23",marker:"Lovers Phone; Chariot Phone2 or Ride",state:"conditional_phone_or_ride",note:"Calendar footnotes retain max-rank branches and unresolved Rise phone type."}
    ],
    studyDiscrepancy:[
      {date:"2011-10-12",source:"Golden calendar matrix",candidates:["Priestess","Emperor"],state:"study_markers"},
      {date:"2011-10-12",source:"TenSquare3 October daily guide",candidates:["Yukiko","Kanji"],state:"selected_route study candidates"},
      {date:"2011-10-13",source:"Golden calendar matrix",candidates:["Magician","Chariot"],state:"study_markers"},
      {date:"2011-10-13",source:"TenSquare3 optional events and Neoseeker indexed excerpt",candidates:["Yosuke","Chie"],state:"optional-events/indexed candidates"},
      {status:"date_and_roster_conflict",note:"Do not collapse the two dates or treat the selected guide roster as exhaustive. The calendar's Study marker is a separate source category and may reflect a different event system."}
    ],
    selectedRouteCaveat:"Rank-up markers in the walkthrough are route actions, not a complete list of all optional rank-up opportunities. Calendar empty cells and guide omissions do not establish universal unavailability."
  },
  ordinaryShopInventory:{
    shirokuStore:{
      source:"Hurricanehaon Vita Activities guide, Shiroku Store table lines 922–949",
      mechanic:"New consumables unlock on specified dates; during rain Old Lady Shiroku applies a 20% discount; at night the store becomes Shiroku Pub.",
      latestUnlockBeforeOctober:{date:"2011-08-13",items:["Antibiotic Gel","Macca Leaf","Balm of Life"],prices:["¥2,900","¥6,400","¥4,850"]},
      octoberConclusion:"The guide's listed Shiroku Store consumable unlock schedule has no new October unlock. All listed stock through August 13 is therefore already date-unlocked by October 1, subject to store access and weather discount. This is a source-scoped stock conclusion, not proof of any unlisted item."
    },
    daidaraMetalworks:{
      source:"Hurricanehaon Vita Activities guide, Daidara List lines 678–922",
      mechanic:"Weapons, armor and accessories unlock when the player sells required materials; some materials are quest-relevant. Occasional night openings provide a 20% discount.",
      octoberConclusion:"The source lists material requirements and prices, not calendar dates for individual stock unlocks. Exact October availability is save/inventory-dependent and cannot be inferred from the October datebook alone.",
      exampleQuestRelevantMaterial:"Quest 47 reward requires the Invincible Mini; Daidara lists Invincible Mini at ¥40,000 for 8 Power Rock. Quest 47 also awards a Disco Fan. Keep the quest reward and stock unlock distinct.",
      limitation:"Do not turn Daidara's full catalogue into a dated October inventory without material-sale chronology."
    },
    shirokuPub:{
      source:"Hurricanehaon Vita Activities guide, Shiroku Pub lines 950–975",
      mechanic:"Dishwashing is an any-day night job; Pub also trades gems for listed character weapons. Gem availability is drop/trade dependent. Ryugu Stone has a special bug-trade acquisition route.",
      octoberConclusion:"The Pub guide gives trade recipes, not date-based monthly stock rotations. Pub equipment access is inventory/gem-dependent; dishwasher shifts are subject to the occupied evening slot and accepted-job state."
    },
    shopInventoryStatus:"Shiroku consumable unlock schedule cross-checked through August 13; no October restock listed. Daidara and Pub item access remains material/gem-dependent. No full save-specific October inventory snapshot."
  },
  dateLevelReconciliation:{
    dateCount:31,
    sourceCoverage:"Golden calendar schedule and availability matrix explicitly list all 31 October dates.",
    exceptionsAndWarnings:[
      "October 14–19 are midterm days; calendar free-action fields are restricted and matrix rows are blank on exam days.",
      "October 10 is Health and Sports Day; treat as holiday rather than normal school day.",
      "October 27–30 are festival schedule days with reduced/blocked free time; preserve festival activity markers.",
      "October 31 is a compensatory holiday and optional fair participation can consume the free-time slot.",
      "October 1 has a no-free-time-if-cleared-Secret-Laboratory footnote.",
      "The October 2/16 Special Invite markers are not ordinary candidate rank-up slots."
    ],
    status:"calendar_layer_crosschecked_for_all_dates; 13-category reconciliation remains incomplete"
  },
  coverage:{
    changesCoverageLedger:false,
    baseline:{dateCount:306,categoryCount:13,cellCount:3978,notResearched:1417,indexedUnverified:435,verifiedNoEntry:1504,conditional:166,sourceConflicts:100,saveDependent:12,sourceCrossChecked:344},
    octoberStillOpen:["complete date-by-date 13-category reconciliation","direct North American Switch observations","ordinary date-stamped Daidara stock","save-specific job shifts","full Social Link rank-up candidate coverage","book session chronology","quest and reward conflict resolution","missable inventory and dungeon/story locks","complete invitation state chains"]
  }
};
if(typeof module!=="undefined") module.exports={octoberSocialShopMatrixFollowup};
