// INABA LOG — October 2011 Social Link, book and job evidence audit.
// Research-only supplement. No hangout narrative content is recorded.
// Candidate schedules are not proof of a particular save's availability or completion.
// Existing invitation/outing datasets remain canonical for their metadata states.
const octoberSocialLinkBooksJobsAudit = {
  scope: {
    dates:["2011-10-01","2011-10-31"],
    categories:["social_link_availability_and_rank_progression","books_and_reading_sessions","part_time_jobs_and_shift_conditions"],
    status:"partial_cross_source_audit; job candidate dates superseded by data/october-date-level-reconciliation-followup.js",
    changesCoverageLedger:false,
    spoilerPolicy:"Hangout scenes, dialogue, actions and outcomes are intentionally excluded."
  },
  sources: {
    goldenCalendar:{
      title:"Megami Tensei Wiki — Calendar in Persona 4 Golden",
      url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",
      platform:"Persona 4 Golden; Japanese complete-guidebook-derived calendar",
      access:"direct",
      limitation:"The page explicitly warns that guidebook dates may be inaccurate and that availability depends on job acceptance and current-dungeon clear state."
    },
    vitaSocialLinks:{
      title:"Hurricanehaon — Persona 4 Golden 100% Guide (Vita), Social Links",
      url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links",
      platform:"Vita, explicitly labelled by GameFAQs",
      access:"direct",
      limitation:"Use as supplementary Golden evidence, not direct Nintendo Switch capture. Weekly availability is described as a guideline affected by story progress, rank and weather."
    },
    vitaWalkthrough:{
      title:"Hurricanehaon — Persona 4 Golden 100% Guide (Vita), Walkthrough",
      url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/walkthrough",
      platform:"Vita, explicitly labelled by GameFAQs",
      access:"direct",
      limitation:"Selected-route walkthrough; its actions are not an exhaustive candidate roster or universal save-state proof."
    },
    jobMechanics:{
      title:"Megami Tensei Wiki — Part-Time Jobs",
      url:"https://megatenwiki.com/wiki/Part-Time_Jobs",
      platform:"Persona 4 Golden mechanics reference",
      access:"direct",
      limitation:"General schedule and prerequisites; does not prove an individual October shift was available in a particular save."
    },
    jobCrosscheck:{
      title:"Quest Compendium — Part-Time Jobs",
      url:"https://questcompendium.com/guides/persona-4-golden/part-time-jobs/",
      platform:"Persona 4 Golden",
      access:"direct",
      limitation:"Page states 0 of 9 facts confirmed at time of access; use only as a low-confidence corroborating pointer."
    }
  },
  socialLinkProgression: [
    {date:"2011-10-06",arcana:"Fool",state:"automatic_rank_progression",rank:"8",source:"Vita walkthrough",note:"Walkthrough records the automatic rank event; the Golden calendar marks the day as story-locked after school."},
    {date:"2011-10-07",arcana:"Star",state:"automatic_rank_progression",rank:"6",source:"Vita walkthrough",note:"Automatic progression; no optional event content reproduced."},
    {date:"2011-10-11",arcana:"Star",state:"automatic_rank_progression",rank:"7",source:"Vita walkthrough",note:"Automatic progression; no optional event content reproduced."},
    {date:"2011-10-13",arcana:"Aeon",state:"selected_route_rank_progression",rank:"9",source:"Vita walkthrough",note:"A selected-route rank entry, not proof that every save reaches this rank on this date."},
    {date:"2011-10-20",arcana:"Emperor",state:"selected_route_rank_progression",rank:"7",source:"Vita walkthrough",note:"Selected-route rank entry; keep separate from general availability."},
    {date:"2011-10-21",arcana:"Fortune",state:"activation_candidate",source:"Vita Social Links guide and Vita walkthrough",prerequisites:["Courage rank Heroic","Knowledge rank Sage","Speak to the Man in Black in Shopping District North, then speak to Naoto"],note:"Guide lists October 21 as first day; the Golden calendar lists the Fortune Social Link unlock on October 22. Preserve the one-day discrepancy."},
    {date:"2011-10-22",arcana:"Fortune",state:"calendar_unlock_marker",source:"Golden calendar",note:"Calendar's Social Link unlock marker conflicts by one day with the Vita guide's first-day entry for October 21."},
    {date:"2011-10-30",arcana:"Star",state:"automatic_rank_progression",rank:"8",source:"Vita walkthrough",note:"Automatic progression; no optional event content reproduced."}
  ],
  adachiCandidateDates: {
    dates:["2011-10-06","2011-10-12","2011-10-21","2011-10-24","2011-10-26"],
    sources:["Vita Social Links guide","RPG Site Adachi Social Link guide"],
    url:"https://www.rpgsite.net/feature/9830-persona-4-golden-adachi-social-link-choices-unlock-guide",
    classification:"cross-source candidate-date agreement",
    caveat:"Candidate availability is rank-, time-of-day-, route- and progression-dependent; this is not a guarantee of an available interaction or a rank-up."
  },
  calendarInviteCrossChecks: [
    {date:"2011-10-02",source:"Golden calendar",marker:"special_invite",arcana:["Priestess","Chariot","Emperor","Lovers"],points:"+10 base points each",note:"Retain alongside existing October 2 trigger/phone records; do not merge the invite with separate phone states."},
    {date:"2011-10-12",source:"Golden calendar",marker:"study",arcana:["Priestess","Emperor"],note:"Metadata-only study availability markers; the existing October study records remain separate."},
    {date:"2011-10-13",source:"Golden calendar",marker:"study",arcana:["Magician","Justice"],note:"Metadata-only study availability markers; not a narrative description."},
    {date:"2011-10-16",source:"Golden calendar",marker:"special_invite",arcana:["Magician","Priestess","Chariot","Lovers"],points:"+10 base points each",note:"Cross-check only; preserve existing invitation state records."},
    {date:"2011-10-23",source:"Golden calendar",marker:"regular_invite",arcana:["Chariot","Lovers"],note:"Conditional alternatives; existing phone trigger and scooter records remain distinct."}
  ],
  books: [
    {date:"2011-10-02",state:"reading_session_candidate",book:"Who Am I?",source:"Vita walkthrough",note:"Selected-route reading entry."},
    {date:"2011-10-03",state:"reading_session_completion",book:"Who Am I?",source:"Vita walkthrough",note:"Selected-route completion entry."},
    {date:"2011-10-07",state:"reading_session_completion",book:"Catching Bugs",source:"Vita walkthrough",note:"Selected-route completion entry; no claim that this is the only possible reading date."},
    {date:"2011-10-09",state:"reading_session_candidate",book:"Home Gardening",source:"Vita walkthrough",note:"Selected-route reading entry."},
    {date:"2011-10-10",state:"reading_session_completion",book:"Home Gardening",source:"Vita walkthrough",note:"Selected-route completion entry."},
    {date:"2011-10-09",state:"bookstore_acquisition",book:"Farewell to Man",price:"¥1,200",source:"Hurricanehaon Vita item-list guide",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list",note:"The existing October 9 acquisition record is retained."},
    {date:"2011-10-12",state:"book_entry_ambiguous",book:"Farewell to Man",source:"Vita walkthrough",note:"The walkthrough lists a book entry on October 12 but does not make clear in the excerpt whether it is acquisition or a reading action. Do not overwrite the October 9 acquisition date."}
  ],
  jobMechanics: {
    note:"The dates below are calendar-derived weekday candidates only. They are not confirmed shifts. Job acceptance, social-stat prerequisites, free-time slot, weather, story restrictions and save state must all be checked.",
    jobs:[
      {job:"Daycare Assistant",schedule:"Monday, Friday, Saturday afternoons; good weather",prerequisite:"No listed stat gate",socialLink:"Temperance",octoberWeekdayCandidates:["2011-10-03","2011-10-21","2011-10-31"],constraints:["Filtered against the Golden calendar afternoon free-action slot and weather: Oct 3 and Oct 21 are candidates; Oct 31 is conditional on not losing the slot to the Junes Halloween Fair","Oct 8 is excluded because the calendar marks the afternoon slot unavailable; Oct 28–29 are excluded by festival restrictions"]},
      {job:"Hospital Janitor",schedule:"Wednesday, Thursday, Friday evenings",prerequisite:"Diligence rank 3",socialLink:"Devil",octoberWeekdayCandidates:["2011-10-06","2011-10-07","2011-10-12","2011-10-13","2011-10-21","2011-10-26","2011-10-27"],constraints:["Filtered against exact evening free-action slots: Oct 5 and Oct 28 show Living Room/no job slot; Oct 14–15 and Oct 17–20 are midterm-restricted, with Oct 20 evening unavailable"]},
      {job:"Tutor",schedule:"Tuesday, Thursday, Saturday evenings",prerequisite:"Understanding rank 5",socialLink:"Tower",octoberWeekdayCandidates:["2011-10-01","2011-10-04","2011-10-06","2011-10-08","2011-10-11","2011-10-13","2011-10-22","2011-10-25","2011-10-27"],constraints:["Filtered against exact evening free-action slots: Oct 15, 18 and 20 are unavailable during midterms; Oct 29 evening is Living Room/no job slot"]},
      {job:"Shiroku Pub Dishwasher",schedule:"Daily evenings",prerequisite:"Understanding rank 2",socialLink:null,octoberWeekdayCandidates:["2011-10-01","2011-10-02","2011-10-03","2011-10-04","2011-10-06","2011-10-07","2011-10-08","2011-10-09","2011-10-10","2011-10-11","2011-10-12","2011-10-13","2011-10-16","2011-10-21","2011-10-22","2011-10-23","2011-10-24","2011-10-25","2011-10-26","2011-10-27"],constraints:["Filtered against evening free-action slots; exclude dates with no free evening or Living Room restriction","Understanding rank 2 and accepted-job state remain required; weather changes the secondary stat bonus"]}
    ]
  },
  unresolved: [
    "No exhaustive October day-by-day NPC roster has been established from these sources.",
    "The Golden calendar's date and availability caveat remains active; do not promote its schedule to direct Switch capture.",
    "The October 21 versus October 22 Fortune activation discrepancy remains unresolved.",
    "The October 9 Farewell to Man acquisition versus October 12 ambiguous walkthrough book entry remains unresolved at the activity-state level.",
    "Job candidate dates require job-board acceptance, stat checks, exact free-time slot checks and story-state reconciliation before any shift can be confirmed.",
    "The complete October Social Link candidate matrix and rank progression still require date-level reconciliation across the remaining sources."
  ]
};
