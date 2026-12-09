// INABA LOG — April 2011 early-calendar 13-category research audit (first pass).
// Research-only. Reuses canonical datebook, answer, quest, forecast, job and optional-event owners.
// This is a source-reconciliation checkpoint, NOT a month-closure claim or a central-ledger rewrite.
// All optional hangouts/invitations/outings remain metadata-only; no scene or dialogue content.

const aprilAuditDates=Array.from({length:20},(_,i)=>"2011-04-"+String(i+11).padStart(2,"0"));
const aprilAuditCategoryKeys=["studyActivities","eveningHangouts","phoneInvitations","dayOffInvites","invitationTriggers","optionalOutings","missables","classroomCooking","books","fusionForecast","walkthroughReferences","shopStock","jobShifts"];
const aprilDateCategoryReview=aprilAuditDates.map(date=>({
  date,
  reviewedCategories:aprilAuditCategoryKeys,
  reviewedCellCount:13,
  reviewState:"first_pass_source_reconciliation_with_open_gaps"
}));

const april2011CategoryAudit={
  scope:{
    month:"2011-04",
    targetPlatform:"North American Nintendo Switch",
    reviewedDates:aprilAuditDates,
    reviewedCategoryKeys:aprilAuditCategoryKeys,
    reviewedDateCategoryCells:260,
    status:"first_pass_reviewed_not_closed",
    coverageLedgerChanged:false,
    aggregateChangeAuthorized:false,
    platformLimit:"English Golden walkthroughs and a Japanese-guidebook-derived calendar are supplementary evidence; no direct North American Switch date-by-date capture is claimed.",
    spoilerBoundary:"Optional evening hangouts, invitations and outings are metadata-only. Do not add scene, dialogue, character-action, narrative or emotional-outcome descriptions."
  },
  dateCategoryReview:aprilDateCategoryReview,
  followup:{file:"data/april-reconciliation-followup.js",status:"partial_reconciliation_not_month_closure",covers:["ordinarySocialLinkCandidates","april24StrengthInvitationStages","fusionForecastCrossCheck","shopBookJobMilestones","optionalEveningDiscrepancies"]},
  dateStateAnchors:[
    {dates:["2011-04-11","2011-04-12","2011-04-13","2011-04-14","2011-04-15"],state:"opening_story_restricted",detail:"Opening/story progression; do not present ordinary daily activity candidates."},
    {dates:["2011-04-16","2011-04-17"],state:"story_occupied",detail:"Fixed Social Link/story progression and investigation activity; no ordinary free-time assumption."},
    {dates:["2011-04-18"],state:"first_ordinary_free_time_day",detail:"Yukiko's Castle becomes available; first broad day/evening free-time opportunity, subject to choosing dungeon exploration."},
    {dates:["2011-04-19","2011-04-20","2011-04-21","2011-04-22","2011-04-23","2011-04-24","2011-04-25","2011-04-26","2011-04-27","2011-04-28"],state:"ordinary_or_weather_conditional_free_time",detail:"Slots exist but weather, current dungeon progress, route, rank, job and story choices can change actual candidates."},
    {dates:["2011-04-29"],state:"deadline_and_evening_restricted",detail:"Final Yukiko's Castle rescue deadline; the evening is story-occupied in the reviewed daily-route sources. Preserve optional-event conflict separately."},
    {dates:["2011-04-30"],state:"story_occupied",detail:"School/story progression; do not treat the date as a normal free-time day."}
  ],
  categories:{
    studyActivities:{
      reviewedDates:aprilAuditDates,
      finding:"The reviewed TenSquare3 per-Social-Link Optional Events index has no April 11–30 special Study rows, although it indexes such events later in the calendar. This is source-scoped no-entry only; ordinary solo studying remains separate and available when free time permits.",
      distinction:"Ordinary solo studying is not the special Study category. TenSquare3 is XBSX-labelled shared Golden evidence, not direct North American Switch capture.",
      status:"source_scoped_no_entry_in_reviewed_per_link_index"
    },
    eveningHangouts:{
      reviewedDates:aprilAuditDates,
      candidateDates:["2011-04-19","2011-04-20","2011-04-22","2011-04-24","2011-04-25","2011-04-29"],
      canonicalOwner:"data/early-calendar-evening-hangouts.js",
      crosscheckOwner:"data/early-hangout-and-january-outing-date-audit.js",
      discrepancyFollowup:"data/early-hangout-discrepancy-followup.js",
      finding:"TenSquare3's per-link optional-event table supplies the candidate index. The follow-up supports April 25 Strength at Night (Golden Calendar matrix plus Neoseeker night candidate); April 20 Chie remains a matrix mismatch, April 22 Yosuke remains candidate-only despite free-evening evidence, and April 29 remains story/deadline-conflicted. See data/april-reconciliation-followup.js. All optional-event data remains metadata-only.",
      status:"candidate_index_and_conflicts_preserved_metadata_only"
    },
    phoneInvitations:{
      reviewedDates:aprilAuditDates,
      finding:"April 24 Strength is now separated into Phone1 trigger, route/rank-conditioned receipt, selected-route acceptance and conditional daytime availability. The Special Social Link Invite marker is retained as its own indexed activity state; see data/april-reconciliation-followup.js. Route-specific call details remain partially ambiguous.",
      status:"partial_candidate_open"
    },
    dayOffInvites:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-24","2011-04-25"],
      candidateDates:["2011-04-24","2011-04-25"],
      sourceConflictDates:["2011-04-25"],
      finding:"The Golden Calendar marks the Strength Special Social Link Invite on April 24, and both Neoseeker and TenSquare3's XBSX-labelled selected April route examples accept Kou's day-off invitation on that date. TenSquare3's separate Day Off Invites index instead lists Daisuke on 04/25 but labels the date Sunday; April 25, 2011 is Monday. Keep the April 25 row as an indexed date/weekday conflict and do not merge it with the April 24 Phone1 trigger, accepted Kou invite, or April 25 evening-hangout candidate.",
      status:"april24_marker_plus_april25_dayoff_index_conflict"
    },
    invitationTriggers:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-24"],
      finding:"April 24 trigger and receipt are source-supported, with a Kou rank condition in TenSquare3 that is not stated by Neoseeker; preserve this source-scope difference and do not treat the rank gate as direct Switch verification.",
      status:"partial_candidate_open"
    },
    optionalOutings:{
      reviewedDates:aprilAuditDates,
      finding:"The reviewed TenSquare3 Social Activities Breakdown has no April movie or scooter/bike outing rows. The Daisuke 04/25 Sunday row belongs to the separate dayOffInvites category and is retained there as a date/weekday conflict, not reclassified as a movie, ride or confirmed outing. Keep optionalOutings open for any other route-specific outing evidence.",
      status:"source_scoped_index_no_movie_or_ride_entry_open"
    },
    missables:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-17","2011-04-25","2011-04-29"],
      finding:"April 17 item-level acquisition includes the Yasogami High Jersey, Teddie's 3 Revival Beads / 5 Peach Seeds / 5 Soul Drops, and Yosuke's ¥5,000 cash reward. The Jersey is a story-event clothing acquisition, not a discretionary shop purchase; preserve the source-specific handoff/location wording and retain at least one Peach Seed for its later quest. April 25 White Miso is available only before Yukiko is rescued; Ginger Pork preparation is conditional on rescuing Yukiko by April 24; April 29 remains the final rescue deadline. These are distinct item, cash reward, conditional window and deadline states.",
      status:"item_identity_and_conditional_windows_reconciled_source_scope_preserved"
    },
    classroomCooking:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-12","2011-04-14","2011-04-18","2011-04-20","2011-04-23","2011-04-25","2011-04-26","2011-04-30"],
      canonicalOwner:"data/daily-life.js",
      finding:"Use canonical classroom-answer and cooking records; do not duplicate answer payloads in this audit. SAMURAI April and the datebook provide cross-checks. April 25 lunch preparation is conditional on the rescue timing recorded in the canonical activity data.",
      status:"canonical_records_reused_source_crosscheck_incomplete"
    },
    books:{
      reviewedDates:aprilAuditDates,
      acquisitionDates:["2011-04-20"],
      finding:"Yomenaido Bookstore adds Expert Study Methods (¥2,800), Beginner Fishing (¥1,600) and The Lovely Man (¥1,200) on April 20. Golden books remain on sale after later stock is added; the date is not an expiry deadline. The selected route purchases them, but availability, purchase and reading remain distinct.",
      status:"three_golden_book_items_and_prices_cross_checked_no_auto_acquisition"
    },
    fusionForecast:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-18","2011-04-19","2011-04-21","2011-04-23","2011-04-24","2011-04-25","2011-04-27","2011-04-28","2011-04-29"],
      finding:"All nine positive dates and Golden-specific conditions/effects are cross-checked against the Golden Calendar, TenSquare3 and SAMURAI GAMERS. The existing early-calendar datebook remains the owner; no duplicate forecast records were created. Vita-labelled 'or' ingredient wording conflicts for April 23/25 remain platform-specific.",
      status:"all_nine_positive_dates_cross_checked_vita_wording_conflicts_preserved"
    },
    walkthroughReferences:{
      reviewedDates:aprilAuditDates,
      sources:["samuraiApril","neoseekerApril","megaten-golden-calendar"],
      finding:"SAMURAI GAMERS provides an April 11–30 date summary. Neoseeker provides daily sections and named day/night candidate arrays in indexed content, but direct page retrieval is unavailable in this pass. The Golden Calendar provides date/weather/availability context but explicitly warns about date and conditional-availability discrepancies.",
      status:"date_references_found_candidate_level_reconciliation_incomplete"
    },
    shopStock:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-18","2011-04-20","2011-04-28"],
      finding:"April 18 Golden Shiroku Store stock is itemized as eight items with prices; six Shiroku Pub exchanges have separate jewel requirements; the earliest jewel-based equipment exchange date remains unresolved (hXcHector's April 19 Pub visit is a bug trade, while Fandom claims April 20 for jewel exchange); April 20 bookstore stock is itemized as three books with prices and Golden's non-expiring stock rule; April 28 Daidara is a rainy-weather discount opportunity, not new inventory. Stock, price, purchase/exchange and acquisition remain separate.",
      status:"golden_stock_items_prices_and_exchange_prerequisites_reconciled_source_conflicts_preserved"
    },
    jobShifts:{
      reviewedDates:aprilAuditDates,
      positiveDates:["2011-04-23"],
      finding:"Job listings and at-home work unlock April 23. Daycare Assistant can be accepted/worked on eligible good-weather Mon/Fri/Sat; Temperance starts on the second successful daycare shift. Application, acceptance, shift completion and Social Link activation remain distinct. Vita-only Pub Dishwasher April 23 evidence is not imported into Golden's May 25 job schedule.",
      status:"job_board_unlock_indexed_shift_roster_open"
    }
  },
  sourceConflictsAndLimits:[
    "The Japanese-guidebook-derived Golden Calendar explicitly warns that date and availability entries may be inaccurate or conditional.",
    "TenSquare3 Optional Events is XBSX-labelled shared Golden evidence, not direct Switch capture.",
    "Neoseeker April daily sections were available as indexed search content but direct page retrieval failed during this pass.",
    "April 20, April 22, April 25 and April 29 optional evening candidates have matrix/route discrepancies in the existing date audit; do not settle them from selected-route omissions.",
    "April 29 deadline/story restriction and the indexed Yosuke optional evening candidate remain a conflict; early dungeon-clear effects on that optional candidate are not established.",
    "April 24 invitation trigger, phone receipt, special-invite availability and acceptance remain separate states.",
    "TenSquare3's day-off index has an April 25 Daisuke row labelled Sunday, conflicting with the actual weekday and the April 24 Golden Calendar Strength invite marker."
  ],
  nextResearch:[
    "Complete the April ordinary Social Link candidate overlay by intersecting weekday/rain rules, the Golden Calendar matrix and date-specific walkthrough candidates without turning the matrix into an exhaustive roster.",
    "Reconcile April 24 invitation trigger/receipt/acceptance/availability states using source-specific claims.",
    "Cross-check April fusion forecasts against the deduplicated canonical forecast owner.",
    "Audit April 18–23 shop/book/job acquisition details and distinguish unlock dates from selected-route completion.",
    "Reconcile the April 25 Daisuke day-off index row against any stronger date-specific source; retain the April 24/25 conflict if unresolved.",
    "Confirm remaining category owners and source scope for April classroom/cooking, job shifts and walkthrough candidate references before any month-closure claim. Bookstore stock/prices and Golden Shiroku Store stock/prices are itemized; do not infer purchase or reading.",
    "Then continue chronologically into May 1–22 only after every April category has a defensible source-scoped classification."
  ],
  provenance:{
    sourceIds:["samuraiApril","neoseekerApril","goldenCalendar","tenSquareOptionalEvents"],
    supplementaryReferences:["https://privespa.org/p4g/story/04180429.html","https://gamewith.jp/persona4/538211"],
    targetPlatform:"North American Nintendo Switch",
    verification:"source-reconciliation-only_no_direct_switch_capture",
    lastChecked:"2026-12-03"
  }
};

if(typeof module!=="undefined") module.exports={april2011CategoryAudit,aprilDateCategoryReview};
