// INABA LOG — October 2011 date-level reconciliation follow-up (batch 2).
// Research-only. Hangout/invite material is strictly metadata-only.
// This file supplements earlier October audits; it does not alter the 3,978-cell coverage ledger.
const octoberDateLevelReconciliationFollowup = {
  scope: {
    dates:["2011-10-01","2011-10-31"],
    status:"partial_date_level_reconciliation",
    categories:["social_link_availability_and_rank_progression","books_and_reading_sessions","part_time_jobs_and_shift_conditions","walkthrough_platform_access_audit","shop_stock_and_tv_shopping"],
    changesCoverageLedger:false,
    spoilerBoundary:"No hangout scenes, dialogue, character actions, narrative developments or outcomes are recorded."
  },
  sources: {
    goldenCalendar:{
      title:"Megami Tensei Wiki — Calendar in Persona 4 Golden",
      url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",
      access:"direct; October schedule, availability matrix, points/stats and fusion forecast sections",
      platform:"Golden; Japanese complete-guidebook-derived",
      lines:"Calendar October schedule 746–796; availability matrix 797–830; points/stats 831–851; fusion forecast 852–872",
      limitation:"Page explicitly says it needs research; guidebook date errors and conditional availability are possible. Varies depends on job acceptance and current-dungeon clear; Phone1/Phone2 semantics are distinct."
    },
    vitaWalkthrough:{
      title:"Hurricanehaon — Persona 4 Golden 100% Guide (Vita), Walkthrough",
      url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/walkthrough",
      access:"direct",
      platform:"Vita, explicitly labelled",
      limitation:"Selected route only; not an exhaustive candidate roster or direct North American Switch capture."
    },
    vitaItems:{
      title:"Hurricanehaon — Persona 4 Golden 100% Guide (Vita), Item List",
      url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list",
      access:"direct; Book List section",
      platform:"Vita, explicitly labelled",
      limitation:"Supplementary Golden evidence, not direct Switch capture."
    },
    tenSquareOctober:{
      title:"TenSquare3 — Persona 4 Golden Guide and Walkthrough (XBSX), October",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/october",
      access:"direct; daily October entries and checklist",
      platform:"XBSX-labelled shared Golden guide",
      limitation:"Use as supplementary shared Golden reference, not direct Switch capture; selected route is not exhaustive."
    },
    tenSquareBooks:{
      title:"TenSquare3 — Persona 4 Golden Guide and Walkthrough (XBSX), Books",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books",
      access:"direct; Date Order and Sofa Order tables",
      platform:"XBSX-labelled shared Golden guide",
      limitation:"Supplementary cross-platform guide evidence."
    },
    neoseekerOctober:{
      title:"Neoseeker — Persona 4 Golden October walkthrough",
      url:"https://www.neoseeker.com/p4golden/October",
      access:"search-indexed excerpts; direct retrieval unavailable",
      platform:"Persona 4 Golden; platform unspecified",
      limitation:"Treat excerpts as indexed evidence only."
    },
    adachiRpgSite:{
      title:"RPG Site — Adachi Social Link availability",
      url:"https://www.rpgsite.net/feature/9830-persona-4-golden-adachi-social-link-choices-unlock-guide",
      access:"direct/search-indexed",
      platform:"Persona 4 Golden",
      limitation:"Availability dates are not guaranteed rank-ups; rank, time-of-day and story state still matter."
    },
    jobMechanics:{
      title:"Megami Tensei Wiki — Part-Time Jobs",
      url:"https://megatenwiki.com/wiki/Part-Time_Jobs",
      access:"direct; Persona 4 Golden table",
      platform:"Golden mechanics reference",
      limitation:"Schedule and prerequisites are general mechanics, not proof that a specific shift was taken or available in a particular save."
    },
    jobCrosscheck:{
      title:"Quest Compendium — Part-Time Jobs",
      url:"https://questcompendium.com/guides/persona-4-golden/part-time-jobs/",
      access:"direct",
      platform:"Persona 4 Golden",
      limitation:"Page states 0/9 facts confirmed; low-confidence pointer only."
    },
    fareWellBookWiki:{
      title:"Megami Tensei Wiki — Farewell to Man",
      url:"https://www.megatenwiki.com/wiki/Farewell_to_Man",
      access:"direct; Golden obtaining and gameplay rows",
      platform:"Persona 4 Golden item reference",
      limitation:"The page distinguishes Persona 4 and Golden acquisition dates; Golden row is October 10."
    }
  },
  socialLinkAvailabilityMatrix: {
    source:"Golden calendar October Availability table, lines 797–830",
    fieldOrder:["Magician","Priestess","Emperor","Hierophant","Lovers","Chariot","Justice","Fortune","Strength","Hanged Man","Death","Temperance","Devil","Tower","Star","Moon","Sun","Jester","Aeon"],
    interpretation:"Values are transcribed as the calendar's raw availability labels (Day, Night, Varies, Ride, Study, Phone1, Phone2, Junes, Special). They are not guaranteed interactions. Empty cells are source omissions, not proof of absence. Ride requires current dungeon clear and replaces a regular Social Link interaction; Phone1 and Phone2 have different refusal effects.",
    rows:[
      {date:"2011-10-01",entries:{Fortune:"Night",Star:"Night"}},
      {date:"2011-10-02",entries:{Magician:"Day",Priestess:"Night",Emperor:"Varies",Hierophant:"Varies",Lovers:"Day",Chariot:"Phone2 and Night",Sun:"Ride",Jester:"Day"}},
      {date:"2011-10-03",entries:{Magician:"Varies",Priestess:"Varies",Emperor:"Ride and Night",Hierophant:"Varies",Chariot:"Night",Justice:"Varies",HangedMan:"Night",Death:"Day",Devil:"Day",Jester:"Day"}},
      {date:"2011-10-04",entries:{Star:"Night",Sun:"Day"}},
      {date:"2011-10-06",entries:{Emperor:"Night",Lovers:"Night",Fortune:"Night",Star:"Night",Moon:"Night",Jester:"Night (rank 3–5 rank-up events only)"}},
      {date:"2011-10-07",entries:{Magician:"Night",Priestess:"Night",Hierophant:"Night",Star:"Night",Jester:"Night"}},
      {date:"2011-10-08",entries:{Justice:"Night",Death:"Night",Moon:"Night"}},
      {date:"2011-10-09",entries:{Hierophant:"Night"}},
      {date:"2011-10-11",entries:{Magician:"Night",Fortune:"Night",Star:"Night",Sun:"Night"}},
      {date:"2011-10-12",entries:{Priestess:"Study",Emperor:"Study",Justice:"Night",Fortune:"Night",Tower:"Night",Jester:"Special"}},
      {date:"2011-10-13",entries:{Magician:"Study",Priestess:"Day",Emperor:"Day and Night",Lovers:"Junes",Chariot:"Night",Justice:"Study",Tower:"Night",Star:"Night",Moon:"Ride",Jester:"Day"}},
      {date:"2011-10-16",entries:{Magician:"Phone1",Priestess:"Ride and Night",Emperor:"Day",Hierophant:"Night",Lovers:"Day",Chariot:"Day and Night",Temperance:"Day",Jester:"Day"}},
      {date:"2011-10-20",entries:{Priestess:"Day",Emperor:"Day",Chariot:"Ride",Justice:"Day",HangedMan:"Day",Death:"Day",Sun:"Day",Jester:"Day"}},
      {date:"2011-10-21",entries:{Magician:"Night",Priestess:"Night",Emperor:"Ride",Lovers:"Day",Death:"Day",Devil:"Day",Tower:"Night",Jester:"Special",Aeon:"Day"}},
      {date:"2011-10-22",entries:{Fortune:"Day",Death:"Night",Star:"Night"}},
      {date:"2011-10-23",entries:{Magician:"Day",Priestess:"Day and Night",Emperor:"Day",Hierophant:"Night",Chariot:"Phone (conditional on Rise/Chie rank; source says type unknown for Rise)",Temperance:"Day",Jester:"Day"}},
      {date:"2011-10-24",entries:{Magician:"Day",Priestess:"Day",Emperor:"Ride and Night",Lovers:"Night",Chariot:"Day",Justice:"Night",Fortune:"Day",Strength:"Night",HangedMan:"Day",Death:"Day",Devil:"Day",Jester:"Day"}},
      {date:"2011-10-25",entries:{Magician:"Night",Hierophant:"Night",Fortune:"Day",Star:"Night",Sun:"Night",Jester:"Day"}},
      {date:"2011-10-26",entries:{Magician:"Ride",Priestess:"Day",Emperor:"Day",Lovers:"Night",Chariot:"Night",Justice:"Day and Night",Fortune:"Day",Strength:"Day",HangedMan:"Day",Death:"Day",Tower:"Night",Sun:"Day",Jester:"Special",Aeon:"Day"}},
      {date:"2011-10-27",entries:{Emperor:"Night",Hierophant:"Night",Lovers:"Night",Tower:"Night",Star:"Night"}},
      {date:"2011-10-31",entries:{Magician:"Day",Priestess:"Day",Chariot:"Day",Strength:"Ride",Temperance:"Day",Devil:"Day",Jester:"Day"}}
    ],
    noAvailabilityRows:["2011-10-05","2011-10-10","2011-10-14","2011-10-15","2011-10-17","2011-10-18","2011-10-19","2011-10-28","2011-10-29","2011-10-30"],
    caveat:"No-availability rows above mean the Golden calendar matrix has no listed entries. They are not independently verified universal no-entry findings. The calendar schedule separately marks school/story restrictions and conditional free time."
  },
  socialLinkProgressionCrossChecks:[
    {date:"2011-10-06",arcana:"Fool",rank:8,state:"automatic_rank_progression",source:"Vita walkthrough",confidence:"selected guide's automatic story marker"},
    {date:"2011-10-07",arcana:"Star",rank:6,state:"automatic_rank_progression",source:"Vita walkthrough",confidence:"selected guide's automatic story marker"},
    {date:"2011-10-11",arcana:"Star",rank:7,state:"automatic_rank_progression",source:"Vita walkthrough and Neoseeker indexed excerpt",confidence:"corroborated guide marker; not direct Switch capture"},
    {date:"2011-10-13",arcana:"Aeon",rank:9,state:"selected_route_rank_progression",source:"Vita walkthrough",confidence:"selected route only"},
    {date:"2011-10-20",arcana:"Emperor",rank:7,state:"selected_route_rank_progression",source:"Vita walkthrough",confidence:"selected route only"},
    {date:"2011-10-21",arcana:"Fortune",state:"activation_candidate",source:"Vita Social Links guide",prerequisites:["Courage Heroic","Knowledge Sage","Speak to the Man in Black in Shopping District North, then Naoto"],confidence:"one-day conflict with Golden calendar and XBSX-labelled guide"},
    {date:"2011-10-22",arcana:"Fortune",rank:1,state:"activation_and_rank_1_candidate",source:"Golden calendar and TenSquare3 October guide",prerequisites:["Courage rank 5 / Heroic threshold terminology differs by source","Deliver the card to Naoto"],confidence:"two sources mark Oct 22; Vita guide's Oct 21 first-day claim remains unresolved"},
    {date:"2011-10-30",arcana:"Star",rank:8,state:"automatic_rank_progression",source:"Vita walkthrough, Neoseeker indexed excerpt and TenSquare3 October guide",confidence:"multiple guide records; still not direct Switch capture"}
  ],
  adachi:{
    dates:["2011-10-06","2011-10-12","2011-10-21","2011-10-24","2011-10-26"],
    corroboration:["RPG Site Adachi guide","Vita Social Links guide","Megami Tensei Wiki Adachi availability"],
    state:"date-candidate agreement",
    caveat:"Oct 6 is constrained to night rank 3–5 progression by the Golden calendar; other dates remain rank/time-of-day dependent. These are candidate dates, not guaranteed rank-ups."
  },
  books:{
    chapterAndReadingMechanics:{
      source:"TenSquare3 Books table; Vita Item List; Golden item pages",
      note:"Hyperspeed Reading is a three-chapter book which enables two chapters per reading session. Use this when checking selected-route completion claims."
    },
    records:[
      {book:"Who Am I?",chapters:4,acquisition:"Quest 45 reward; source tables place acquisition Sep 26",readingDates:["2011-10-02","2011-10-03"],completionDate:"2011-10-03",state:"selected_route_reading_and_completion",source:"Vita walkthrough",note:"Two reading dates are compatible with four chapters if Hyperspeed Reading is already active."},
      {book:"Catching Bugs",chapters:3,acquisition:"Yomenaido Bookstore June 11",readingDates:["2011-10-07"],completionDate:"2011-10-07",state:"selected_route_completion_marker_with_incomplete_session_log",source:"Vita walkthrough",note:"The selected walkthrough logs completion on Oct 7 but only one reading date is present in the retrieved daily excerpt. With a three-chapter book and a two-chapter-per-session cap, the complete reading-session sequence is not accounted for; do not infer one-day completion."},
      {book:"Home Gardening",chapters:3,acquisition:"Yomenaido Bookstore July 15",readingDates:["2011-10-09","2011-10-10"],completionDate:"2011-10-10",state:"selected_route_reading_and_completion",source:"Vita walkthrough",note:"Two reading dates are consistent with a three-chapter book and Hyperspeed Reading."},
      {book:"Farewell to Man",chapters:2,price:"¥1,200",acquisitionClaims:[
        {date:"2011-10-09",source:"Hurricanehaon Vita Item List",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list"},
        {date:"2011-10-10",source:"Megami Tensei Wiki Golden item page",url:"https://www.megatenwiki.com/wiki/Farewell_to_Man"},
        {date:"2011-10-12",source:"TenSquare3 Books table and October walkthrough; Neoseeker indexed October 12 excerpt",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books"}
      ],state:"three_way_acquisition_date_conflict",note:"Keep all three dates. Oct 12 may be a selected-route purchase/checklist date rather than the earliest availability; the Golden item page says Oct 10; the Vita item list says Oct 9. Do not treat the Vita Oct 12 walkthrough's generic book entry as proof of reading."}
    ],
    additionalOctoberBookFindings:[
      {date:"2011-10-12",state:"bookstore_stock_update_marker",source:"Golden calendar",note:"Calendar lists new Yomenaido products on Oct 12; this does not alone establish Farewell to Man's first sale date."}
    ],
    unresolved:[
      "Farewell to Man's true first sale date remains 9/10/12 October across the cited sources.",
      "Catching Bugs' complete reading-session sequence is missing from the selected-route excerpt.",
      "No source retrieved here proves that other October book acquisition/read dates are absent."
    ]
  },
  jobs:{
    sourceSchedule:{
      daycare:"Monday, Friday, Saturday afternoons; good weather (Clear, Cloudy or Snow; not Rain/Thunder).",
      hospital:"Wednesday, Thursday, Friday evenings; Diligence rank 3 prerequisite.",
      tutor:"Tuesday, Thursday, Saturday evenings; Understanding rank 5 prerequisite.",
      pub:"Daily evenings; Understanding rank 2 prerequisite; second-stat bonus doubles in bad weather."
    },
    method:"Candidate dates are filtered against the Golden calendar's weekday, weather and free-action slots. They remain candidates only because job acceptance and player save state are unknown.",
    filteredCandidates:{
      daycare:{
        dates:["2011-10-03","2011-10-21","2011-10-31"],
        caveats:["Oct 31 is conditional: Junes Halloween Fair participation can consume the daytime slot.","Oct 8 is excluded because the calendar marks the afternoon free-action slot unavailable despite the cloudy weather being good.","Oct 28–29 are excluded by festival restrictions."]
      },
      hospitalJanitor:{
        dates:["2011-10-06","2011-10-07","2011-10-12","2011-10-13","2011-10-21","2011-10-26","2011-10-27"],
        caveats:["Oct 5 evening is Living Room / no free job slot in the calendar.","Oct 14–15 and Oct 17–20 have midterm restrictions; Oct 20 evening is unavailable.","Oct 28 evening is Living Room / no free job slot."]
      },
      tutor:{
        dates:["2011-10-01","2011-10-04","2011-10-06","2011-10-08","2011-10-11","2011-10-13","2011-10-22","2011-10-25","2011-10-27"],
        caveats:["Oct 15, 18 and 20 are excluded by midterm restrictions / unavailable evening slot.","Oct 29 evening is Living Room / no free job slot."]
      },
      shirokuPubDishwasher:{
        candidateDates:["2011-10-01","2011-10-02","2011-10-03","2011-10-04","2011-10-06","2011-10-07","2011-10-08","2011-10-09","2011-10-10","2011-10-11","2011-10-12","2011-10-13","2011-10-16","2011-10-21","2011-10-22","2011-10-23","2011-10-24","2011-10-25","2011-10-26","2011-10-27"],
        excludedEveningSlots:["2011-10-05","2011-10-14","2011-10-15","2011-10-17","2011-10-18","2011-10-19","2011-10-20","2011-10-28","2011-10-29","2011-10-30","2011-10-31"],
        caveat:"Daily schedule and calendar free evening only; accepted-job state and Understanding rank 2 remain required. Rain does not prevent the shift; it changes the secondary stat bonus."
      }
    },
    confidence:"calendar-filtered schedule candidates, not confirmed shifts",
    lowConfidenceSource:"Quest Compendium page says 0/9 facts confirmed; it is not used to promote any candidate."
  },
  walkthroughAndDailyCrossChecks:[
    {date:"2011-10-01",category:"quest_and_walkthrough",finding:"Quest 46 label differs across selected walkthroughs",evidence:[{source:"Vita walkthrough",claim:"Quest 46: Desk Refurbishing, Part 2."},{source:"TenSquare3 XBSX-labelled walkthrough",claim:"Quest 46: Desk Refurbishing, Part 3."}],state:"part_number_conflict",note:"Quest 46 was already listed as available Sep 28 in RPG Site. Preserve the Oct 1 selected-route repeat and do not treat it as a new quest unlock."},
    {date:"2011-10-12",category:"dungeon_and_quest_progression",finding:"Golden calendar dates optional Secret Laboratory boss and Quests 48–50; Quest 47/51/52 are listed Oct 13",sources:["Golden calendar","Vita walkthrough","TenSquare3 October guide"],state:"date_conflicts_retained",note:"The existing Quest 46–53 audit remains authoritative for individual prerequisite/date conflicts."},
    {date:"2011-10-12",category:"books_and_school",finding:"Turnips classroom answer, Yomenaido stock update, study candidates, and lunch preparation are separate daily categories",source:"Golden calendar and selected walkthroughs",state:"cross-category_reference"}
  ],
  shopStockCrossCheck:{
    existingAudit:"data/october-category-crosscheck.js",
    dates:["2011-10-02","2011-10-09","2011-10-16","2011-10-23","2011-10-30"],
    finding:"TenSquare3 lists all five October broadcasts; Megami Tensei Wiki independently lists Oct 2/9/16/23 but not Oct 30 in its current table. Preserve Oct 30 as single-source. Oct 2 second-item label differs: TenSquare3 Tanaka resource/daily tables and Neoseeker indexed text list Bread Crumbs; Megami Tensei Wiki Tanaka table lists Bait.",
    noDuplicateRecords:true
  },
  unresolved:[
    "The complete October 13-category date ledger is still not closed.",
    "The Golden calendar's raw availability matrix is transcribed as a candidate index, not exhaustive Switch proof; empty cells do not prove absence.",
    "Fortune's Oct 21 versus Oct 22 activation date remains unresolved.",
    "Farewell to Man's Oct 9 / Oct 10 / Oct 12 first-sale claims remain unresolved.",
    "Catching Bugs has a selected-route completion marker but an incomplete chapter/session trail.",
    "Job dates are schedule-and-calendar filtered candidates only; player save/job-board acceptance is unknown.",
    "October 1 Quest 46 Part 2 / Part 3 label conflict remains open.",
    "No new coverage classifications or aggregate totals are authorized by this supplement."
  ]
};
