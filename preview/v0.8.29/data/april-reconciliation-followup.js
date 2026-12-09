// INABA LOG — April 2011 candidate, invitation, forecast and acquisition reconciliation.
// Research-only supplement to april-13-category-research-audit.js and early-calendar-research.js.
// Does not duplicate canonical answer, forecast, shop, book, job or player-save data.
// Optional hangouts/invitations remain metadata-only: no scene, dialogue or narrative content.

const aprilOrdinarySocialLinkCandidateOverlay = [
  {date:"2011-04-18",weekday:"Monday",weather:["Clear","Clear","Clear"],state:"first_ordinary_free_time_day",walkthroughDayCandidates:["Chie","Marie"],walkthroughNightCandidates:[],calendarMatrix:{Chariot:"unlocked_today",Aeon:"Day"},interpretation:"Neoseeker's selected route enters Yukiko's Castle and therefore does not provide an exhaustive candidate roster. The datebook and Golden Calendar support Chie/Chariot and Marie/Aeon as daytime candidates; Marie requires the Velvet Room introduction conditions."},
  {date:"2011-04-19",weekday:"Tuesday",weather:["Clear","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Kou_or_Daisuke"],walkthroughNightCandidates:["Yosuke"],calendarMatrix:{Magician:"Night",Strength:"unlocked_today"},interpretation:"The selected route joins one Strength club route during the day and lists Yosuke at night. Kou and Daisuke are mutually exclusive club routes; the matrix supports the separate Yosuke night slot."},
  {date:"2011-04-20",weekday:"Wednesday",weather:["Cloudy","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Yosuke","Marie"],walkthroughNightCandidates:["Chie"],calendarMatrix:{Magician:"Day",Justice:"Night",Aeon:"Day",Chariot:"not_listed"},interpretation:"The selected walkthrough lists Chie at night although the guidebook-derived matrix does not mark Chariot at Night. Preserve the mismatch; the matrix is not an exhaustive roster."},
  {date:"2011-04-21",weekday:"Thursday",weather:["Rain","Cloudy","Cloudy"],state:"ordinary_free_time_weather_changes_by_period",walkthroughDayCandidates:["Kou_or_Daisuke","Marie"],walkthroughNightCandidates:[],calendarMatrix:{Hanged:"Day"},interpretation:"Morning rain changes to cloudy afternoon/evening. The date-specific walkthrough names the selected Strength route and Marie as daytime candidates. Do not apply a blanket all-day rain restriction to the later clear periods."},
  {date:"2011-04-22",weekday:"Friday",weather:["Clear","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Yosuke","Marie"],walkthroughNightCandidates:[],calendarMatrix:{Magician:"Day"},interpretation:"The selected walkthrough places Yosuke in the daytime candidate pool and spends the evening reading. This is not proof of no optional Yosuke evening candidate; retain the separate per-link candidate and discrepancy record."},
  {date:"2011-04-23",weekday:"Saturday",weather:["Cloudy","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Yosuke","Kou_or_Daisuke","Eri_if_daycare_shift"],walkthroughNightCandidates:[],calendarMatrix:{Magician:"Varies",Hanged:"Day",Aeon:"Day"},interpretation:"Eri is conditional on accepting and completing a Daycare Assistant shift. Applying for the job alone does not complete a shift or activate Temperance."},
  {date:"2011-04-24",weekday:"Sunday",weather:["Clear","Clear","Clear"],state:"ordinary_free_time_invitation_day",walkthroughDayCandidates:["Yosuke","Kou_or_Daisuke_if_invitation_accepted"],walkthroughNightCandidates:["Chie"],calendarMatrix:{Magician:"Day",Chariot:"Night",Strength:"Phone1",Aeon:"Day"},interpretation:"The Strength daytime candidate is conditional on taking the phone invitation. The phone marker and the separate Special Social Link Invite event must be represented as stages of the invitation chain, not as proof of completed acceptance."},
  {date:"2011-04-25",weekday:"Monday",weather:["Cloudy","Cloudy","Cloudy"],state:"ordinary_free_time",walkthroughDayCandidates:["Yosuke","Eri_if_second_daycare_shift","Yumi_or_Ayane"],walkthroughNightCandidates:["Kou_or_Daisuke"],calendarMatrix:{Magician:"Varies",Strength:"Night",Temperance:"Day_if_second_daycare_shift",Sun:"Day"},interpretation:"Strength at Night is present in the matrix and matches the selected walkthrough's night candidate. Sun route is determined by the Music/Drama club choice; Eri depends on the second successful daycare shift."},
  {date:"2011-04-26",weekday:"Tuesday",weather:["Cloudy","Cloudy","Rain"],state:"ordinary_free_time_evening_weather_restricted",walkthroughDayCandidates:["Chie","Kou_or_Daisuke","Yumi_or_Ayane"],walkthroughNightCandidates:[],calendarMatrix:{Chariot:"Varies",Strength:"Day",Sun:"Day",Aeon:"Day"},interpretation:"Afternoon is cloudy; evening rain restricts most outdoor Social Links. Preserve the daytime candidates and do not infer that the evening roster is empty for every possible route."},
  {date:"2011-04-27",weekday:"Wednesday",weather:["Rain","Rain","Rain"],state:"ordinary_free_time_rainy_day",walkthroughDayCandidates:["Marie"],walkthroughNightCandidates:[],calendarMatrix:{},interpretation:"The selected route lists Marie as a daytime candidate despite all-day rain. Treat this as a date-specific indoor/Velvet Room candidate, not a general rain exception for other links."},
  {date:"2011-04-28",weekday:"Thursday",weather:["Rain","Rain","Rain"],state:"ordinary_free_time_rainy_day",walkthroughDayCandidates:["Yumi_or_Ayane"],walkthroughNightCandidates:[],calendarMatrix:{Sun:"Day"},interpretation:"The Sun route remains a daytime candidate on this rainy day and is supported by the matrix. The selected walkthrough reports no night meetings; that route omission is not a universal no-entry."},
  {date:"2011-04-29",weekday:"Friday",weather:["Rain","Rain","Rain"],state:"rescue_deadline_evening_story_restricted",walkthroughDayCandidates:[],walkthroughNightCandidates:[],calendarMatrix:{},interpretation:"The selected walkthrough and calendar describe the final Yukiko's Castle deadline and story-restricted evening. The separate Yosuke per-link optional evening candidate remains unresolved; do not treat the route roster as proof of universal impossibility."}
];

const april24StrengthInvitationStageReconciliation = {
  date:"2011-04-24",
  route:"Strength; Kou/Basketball and Daisuke/Football are alternative club routes",
  trigger:{
    status:"supported_candidate",
    detail:"The Golden Calendar marks Strength Phone1 on April 24. Neoseeker's date entry identifies Kou as the caller. TenSquare3 separately lists an April 24 Kou Phone Call with a route/rank condition.",
    sources:["goldenCalendar","neoseekerApril","tenSquareOptionalEvents"]
  },
  receipt:{
    status:"source_supported_condition_not_fully_switch_verified",
    detail:"The call is listed for Kou when Below Rank 4 or Above Rank 7 in TenSquare3's XBSX-labelled shared Golden reference. Neoseeker's walkthrough says the call is received but does not state that rank gate. Preserve the source-specific condition rather than applying it as a confirmed Switch rule.",
    sources:["neoseekerApril","tenSquareOptionalEvents"]
  },
  acceptance:{
    status:"selected_route_acceptance_documented",
    detail:"Neoseeker's selected route accepts Kou's invitation, and TenSquare3's XBSX-labelled April route also records accepting Kou's day-off invitation on April 24. These are selected-route acceptance examples, not proof that every save receives the same caller. The Golden Calendar legend says a Phone1 recipient who refuses cannot do Social Link activity with that character that day.",
    sources:["neoseekerApril","tenSquareAprilXbsx","goldenCalendar"]
  },
  availability:{
    status:"conditional_daytime_strength_candidate_supported",
    detail:"The accepted invitation opens the April 24 daytime Strength candidate in the selected walkthrough. The Golden Calendar separately labels a Special Social Link Invite for Strength worth +10 base points. Keep the invitation's phone trigger, receipt, acceptance and resulting daytime availability as distinct states; do not count them as four separate events.",
    sources:["neoseekerApril","goldenCalendar","tenSquareOptionalEvents"]
  },
  routeSpecificFollowup:{
    status:"indexed_condition_requires_careful_interpretation",
    detail:"TenSquare3's Daisuke/Football table also lists an April 24 Phone Call conditioned on accepting Kou's invite, while Kou/Basketball has its own April 24 Phone Call row with a rank condition. This table-level distinction is preserved, but the source does not justify inventing an additional caller, a second invitation, or a universal sequence.",
    sources:["tenSquareOptionalEvents"]
  },
  boundary:"The April 25 Strength evening-hangout candidate is a separate optional-event record and is not the April 24 daytime invitation."
};

const aprilFusionForecastCrossCheck = {
  canonicalOwner:"data/early-calendar-research.js",
  canonicalPositiveDates:["2011-04-18","2011-04-19","2011-04-21","2011-04-23","2011-04-24","2011-04-25","2011-04-27","2011-04-28","2011-04-29"],
  result:"all_nine_positive_dates_and_golden_specific_effects_cross_checked",
  comparisons:[
    {date:"2011-04-18",condition:"None",effect:"Bonus stats",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-19",condition:"Use a Magician-Arcana Persona as a fusion material",effect:"Learn Zio",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-21",condition:"Fuse Archangel",effect:"Bonus stats and learn Agi",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-23",condition:"Use Ghoul and Orobas as fusion materials",effect:"Learn Rakunda",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"],platformConflict:"The Vita-labelled GameFAQs Activities guide phrases this as Ghoul or Orobas. Retain the Golden-specific both-material condition; do not silently merge the platform-specific wording."},
    {date:"2011-04-24",condition:"None",effect:"Skill change",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-25",condition:"Use Orobas and Cu Sith as fusion materials",effect:"Bonus stats and learn Media",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"],platformConflict:"The Vita-labelled GameFAQs Activities guide phrases this as Cu Sith or Orobas. Retain the Golden-specific both-material condition."},
    {date:"2011-04-27",condition:"None",effect:"Bonus stats",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-28",condition:"Fuse Berith",effect:"Learn Mabufu",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]},
    {date:"2011-04-29",condition:"None",effect:"Bonus stats",agreement:["goldenCalendar","tenSquareFusionForecast","samuraiApril"]}
  ],
  noDuplicateCreated:true,
  platformNote:"TenSquare3 is XBSX-labelled shared Golden evidence; the Golden Calendar is Japanese-guidebook-derived and explicitly warns about date discrepancies/conditional availability. Neither is direct North American Switch capture.",
  sources:["goldenCalendar","tenSquareFusionForecast","samuraiApril","gamefaqsActivitiesVita"]
};

const april18to23AcquisitionAndJobReconciliation = {
  shops:[
    {date:"2011-04-18",owner:"Shiroku Store",items:[{name:"Revival Bead",priceYen:1950},{name:"Stimulant",priceYen:450},{name:"Goho-M",priceYen:950},{name:"Vanish Ball",priceYen:950},{name:"Firecracker",priceYen:450},{name:"Ice Cube",priceYen:450},{name:"Pinwheel",priceYen:450},{name:"Ball Lightning",priceYen:450}],finding:"Golden-specific stock table lists these eight items as available April 18. Prices are listed in the Golden stock table; availability is not evidence of a purchase.",sources:["megatenShirokuGolden"]},
    {date:"2011-04-18",owner:"Shiroku Pub exchange",finding:"Golden-specific exchange list marks Spring Boots, Inline Skates, Loose Socks, Foot-Maces, Steel Slippers and Red-Leaf Gusoku as available from April 18. These are jewel-exchange options, not automatic acquisitions.",sources:["megatenShirokuGolden"]},
    {date:"2011-04-20",owner:"Yomenaido Bookstore",items:[{name:"Expert Study Methods",priceYen:2800},{name:"Beginner Fishing",priceYen:1600},{name:"The Lovely Man",priceYen:1200}],finding:"Golden-specific stock list adds these three books. In Golden, books remain on sale when new books are added, so the April 20 stock addition is not a replacement/expiry deadline. The selected Neoseeker route buys all three, but that purchase is a route action, not a universal acquisition.",sources:["megatenYomenaidoGolden","neoseekerApril"]},
    {date:"2011-04-28",owner:"Daidara Metalworks",finding:"Neoseeker identifies discounted equipment shopping on this rainy date. This is a weather-based price opportunity, not a dated new-inventory unlock; equipment availability still depends on materials sold to Daidara.",sources:["neoseekerApril","goldenCalendar"]}
  ],
  books:{date:"2011-04-20",items:[{name:"Expert Study Methods",priceYen:2800},{name:"Beginner Fishing",priceYen:1600},{name:"The Lovely Man",priceYen:1200}],goldenRetentionRule:"Previously listed books remain available after later stock is added; the April 20 stock date is not an expiry deadline.",acquisition:"The selected walkthrough purchases all three, but player purchase and reading are separate actions.",sources:["megatenYomenaidoGolden","neoseekerApril"],status:"three_golden_book_items_and_prices_cross_checked_no_auto_acquisition"},
  jobs:[
    {date:"2011-04-23",owner:"Town Bulletin Board and home work table",finding:"Job listings unlock. Envelope Constructor, Translator and Origami Crane Folder are at-home activities; Translator and Origami have their own stat gates. Applying/accepting a listing is separate from completing a shift.",sources:["neoseekerApril","questCompendiumJobs","gamefaqsActivitiesVita"]},
    {date:"2011-04-23",owner:"Assistant Daycare Caretaker",finding:"The job can be accepted and worked on Saturday April 23 because the day is cloudy and the published schedule is Monday/Friday/Saturday in good weather. The selected Neoseeker route accepts and completes a shift on April 23; that is route evidence, not a guaranteed player action.",sources:["neoseekerApril","questCompendiumJobs","gamefaqsActivitiesVita"]},
    {date:"2011-04-25",owner:"Temperance activation",finding:"A second successful daycare shift is required before the Temperance Social Link starts. The Golden Calendar marks Eri as a conditional daytime candidate on April 25; this depends on the first shift having actually been completed on April 23 and the second shift being available/completed.",sources:["goldenCalendar","neoseekerApril","gamefaqsActivitiesVita"]}
  ],
  platformConflict:"The Vita-labelled GameFAQs Activities guide lists Pub Dishwashing from April 23, while Golden-specific job references place Shiroku Pub Dishwasher from May 25. Do not import the Vita date into the North American Switch Golden schedule; preserve it as a platform/source conflict.",
  sources:["goldenCalendar","neoseekerApril","questCompendiumJobs","gamefaqsActivitiesVita","megatenShirokuGolden","megatenYomenaidoGolden"]
};

const aprilOptionalEveningDiscrepancyResolution = [
  {date:"2011-04-20",character:"Chie",finding:"candidate_retained_matrix_discrepancy",detail:"TenSquare3 indexes Chie Sequence A; Neoseeker lists Chie in the selected night candidate pool; the Golden Calendar matrix does not list Chariot at Night. The selected daily roster supports a regular night meeting, not independent proof of the exact optional event."},
  {date:"2011-04-22",character:"Yosuke",finding:"candidate_retained_free_evening_supported",detail:"TenSquare3 indexes Yosuke Sequence A. The Golden Calendar marks Magician Day and Neoseeker's selected route meets Yosuke during the day then reads at night. Privespa and GameWith independently list a free evening, so the slot is not universally blocked; the exact optional event remains unverified."},
  {date:"2011-04-25",characters:["Daisuke","Kou"],finding:"evening_slot_supported_correct_prior_matrix_classification",detail:"The Golden Calendar's April 25 matrix row marks Strength Night; Neoseeker lists Kou/Daisuke as night candidates; TenSquare3 indexes Daisuke and Kou Sequence A candidates. Correct the prior date-audit classification from matrix_discrepancy to matrix_match. Kou's rank gate and the mutually exclusive club routes remain separate; slot support is not proof of the exact optional event."},
  {date:"2011-04-29",character:"Yosuke",finding:"unresolved_deadline_story_slot_conflict",detail:"TenSquare3 indexes Yosuke Sequence A, while the Golden Calendar, Neoseeker and other daily schedules place the evening in deadline/story context. Whether clearing the dungeon early changes this candidate is not established. Retain the candidate and conflict without declaring it impossible or confirmed."}
];


const aprilSpecialStudyAudit = {
  scope:{dates:Array.from({length:20},(_,i)=>"2011-04-"+String(i+11).padStart(2,"0")),eventType:"special Social Link/group Study events only"},
  source:"tenSquareOptionalEvents",
  finding:"The reviewed per-Social-Link Optional Events index contains Study event rows later in the calendar but no April 11–30 Study rows. This supports a source-scoped no-entry classification for this index only; it does not mean ordinary solo studying is unavailable, and it is not direct North American Switch observation.",
  ordinarySoloStudy:"Separate from this category. Solo studying remains an ordinary free-time activity when the date/time slot is available.",
  status:"source_scoped_no_entry_in_reviewed_per_link_index",
  limitation:"The source is an XBSX-labelled shared Golden reference. Selected walkthrough omissions and this index's silence do not establish universal absence."
};

const aprilOptionalOutingAudit = {
  scope:{dates:Array.from({length:20},(_,i)=>"2011-04-"+String(i+11).padStart(2,"0")),eventTypes:["day-off invitations","movies","scooter/bike outings","other indexed optional outings"]},
  source:"tenSquareOptionalEvents",
  dayOffInviteCrossCheck:{date:"2011-04-24",character:"Kou",source:"tenSquareAprilXbsx",status:"selected_route_acceptance_documented",detail:"The XBSX-labelled April walkthrough records accepting Kou's day-off invitation on Sunday April 24. Keep this accepted-route example separate from the TenSquare3 Social Activities Breakdown's Daisuke 04/25 Sunday index row."},
  candidates:[
    {category:"dayOffInvites",rawDate:"2011-04-25",rawWeekday:"Sunday",candidate:"Daisuke day-off invitation",status:"source_conflict",detail:"The Social Activities Breakdown index lists Daisuke on 04/25 as a Sunday, but April 25, 2011 is Monday. The Golden Calendar independently marks April 24 as the Strength Special Social Link Invite; the per-link Optional Events table separately lists an April 24 Kou Phone Call and April 25 Strength Evening Hangout. Do not silently move the day-off row to April 24 or merge it with the phone call/evening hangout."}
  ],
  outings:{indexedMovieRows:[],indexedScooterOrBikeRows:[],finding:"No April movie or scooter/bike outing rows appear in the reviewed TenSquare3 Social Activities Breakdown. This is source-scoped only; it is not proof that every possible route-specific outing is absent."},
  status:"candidate_and_date_conflict_retained_not_closed",
  sources:["tenSquareAprilXbsx","tenSquareSocialActivities","tenSquareOptionalEvents","goldenCalendar"],
  limitation:"TenSquare3 is XBSX-labelled shared Golden evidence, not direct North American Switch capture. The Daisuke row belongs to dayOffInvites, not optionalOutings; the index is useful for candidate discovery, not proof of a guaranteed event."
};

const aprilMissableItemAudit = {
  date:"2011-04-17",
  item:{name:"Yasogami High Jersey",category:"clothing/costume",acquisition:"Golden Calendar identifies it as an event clothing acquisition after the Morooka handoff; hXcHector describes receiving new clothes after the evening permission-to-leave-home sequence and visiting the Central Shopping District gas station.",status:"story_event_acquisition_not_optional_shop_purchase"},
  otherAcquisitions:[
    {name:"Revival Bead",quantity:3,source:"tenSquareAprilXbsx",acquisition:"Teddie gives these when the protagonist enters Yukiko's Castle on April 17.",status:"story_reward_item"},
    {name:"Peach Seed",quantity:5,source:"tenSquareAprilXbsx",acquisition:"Teddie gives these when the protagonist enters Yukiko's Castle on April 17.",note:"The walkthrough says one Peach Seed is needed for a later quest; retain at least one.",status:"story_reward_item_with_later_quest_reserve"},
    {name:"Soul Drop",quantity:5,source:"tenSquareAprilXbsx",acquisition:"Teddie gives these when the protagonist enters Yukiko's Castle on April 17.",status:"story_reward_item"}
  ],
  cashReward:{amountYen:5000,source:"hxchectorApril",acquisition:"Yosuke gives the protagonist ¥5,000 for equipment shopping on April 17.",status:"story_cash_reward_not_a_purchase"},
  reconciliation:"The April 17 acquisition record includes the Jersey, Teddie's three item rewards and Yosuke's ¥5,000 cash reward. Preserve the Jersey handoff/location wording difference. The item/cash grants are not player-selected purchases; retain the Peach Seed quest reserve. No separate optional shop-purchase deadline is established.",
  conditionalWindows:[
    {date:"2011-04-25",item:"White Miso",condition:"Only available before Yukiko is rescued."},
    {date:"2011-04-25",item:"Ginger Pork boxed-lunch preparation",condition:"Only available if Yukiko was rescued by April 24."},
    {date:"2011-04-29",item:"Yukiko's Castle rescue deadline",condition:"Final deadline; failure to rescue by this date triggers the game-over condition."}
  ],
  status:"item_identity_and_conditional_windows_reconciled_source_scope_preserved",
  sources:["goldenCalendar","hxchectorApril","samuraiApril","tenSquareAprilXbsx"]
};

const april29EarlyClearAudit = {
  date:"2011-04-29",
  indexedCandidate:{character:"Yosuke",eventType:"optional evening hangout",source:"tenSquareOptionalEvents",status:"indexed_candidate_only"},
  evidence:[
    {source:"goldenCalendar",claim:"April 29 evening is marked Living Room/story-occupied and is the Yukiko's Castle deadline."},
    {source:"neoseekerApril",claim:"The indexed April 29 route says the evening is spent watching the Midnight Channel, with no other activity."},
    {source:"hxchectorApril",claim:"If Yukiko is rescued early, the walkthrough says the player must still wait until April 29 to continue the story."}
  ],
  finding:"The independent calendar and selected walkthroughs support a story-occupied April 29 evening; hXcHector additionally says early rescue does not advance the story before April 29. None explicitly documents whether an early-clear save has a free evening or can/cannot trigger the indexed Yosuke optional event. Preserve the candidate and conflict; do not infer a universal block or a guaranteed event.",
  status:"unresolved_early_clear_branch_not_explicitly_documented",
  sources:["goldenCalendar","neoseekerApril","hxchectorApril","tenSquareOptionalEvents"]
};

const aprilShirokuExchangeAudit = {
  stockUnlockDate:"2011-04-18",
  pubVisitEvidence:{date:"2011-04-19",source:"hxchectorApril",claim:"The selected walkthrough visits the Pub to exchange a Tatsuhime Ladybug for Bread Crumbs and a Fishhook after obtaining a Gem from TV World on April 18. This establishes a Pub visit/bug trade route example, not a jewel-for-equipment exchange."},
  jewelExchangeTiming:{status:"unresolved",secondaryClaim:{date:"2011-04-20",source:"fandomShirokuGolden",claim:"The Fandom Shiroku article says April 20 is the earliest date to obtain a jewel and visit the Pub for its jewel-exchange function."},limitation:"The April 19 hXcHector Pub visit is for the fishing-side-quest bug trade and does not contradict or confirm the first jewel-based equipment exchange date. No independently verified earliest jewel-exchange date is established in this pass."},
  distinction:"April 18 is the listed stock-addition date, not automatic acquisition. Pub visit, bug-for-fishing-items trade, jewel acquisition, sufficient jewel inventory, equipment exchange action and actual item acquisition are distinct states.",
  exchanges:[
    {item:"Spring Boots",requirements:{"Magatsu Xandrite":8,"Kaiou Stone":1}},
    {item:"Inline Skates",requirements:{"Blue Quartz":5}},
    {item:"Loose Socks",requirements:{"Blue Quartz":5,"Kingyou Stone":1}},
    {item:"Foot-Maces",requirements:{"Blue Quartz":5,"Takou Stone":2}},
    {item:"Steel Slippers",requirements:{"Milky Quartz":5,"Ryugu Stone":1}},
    {item:"Red-Leaf Gusoku",requirements:{"Angelite":5,"Ryugu Stone":1}}
  ],
  acquisitionRule:"Each exchange requires the listed jewel inventory and a separate player exchange action. Stock availability, jewel drops/other jewel acquisition, sufficient inventory, purchase/exchange and actual acquisition are distinct states.",
  sources:["megatenShirokuGolden","hxchectorApril","fandomShirokuGolden"],
  status:"six_item_requirements_cross_checked_first_jewel_exchange_timing_unresolved",
  limitation:"The Golden-specific Pub table is the primary item/requirement reference; do not infer that all six exchanges can be completed on April 20 or that the player automatically owns any listed item."
};

const aprilReconciliationFollowup = {
  scope:"April 18–29 candidate and acquisition reconciliation; April 11–17 and April 30 story dates remain as documented in the first-pass audit.",
  targetPlatform:"North American Nintendo Switch",
  status:"partial_followup_complete_april_not_closed",
  overlay:aprilOrdinarySocialLinkCandidateOverlay,
  invitation:april24StrengthInvitationStageReconciliation,
  forecasts:aprilFusionForecastCrossCheck,
  acquisitions:april18to23AcquisitionAndJobReconciliation,
  optionalEvenings:aprilOptionalEveningDiscrepancyResolution,
  specialStudy:aprilSpecialStudyAudit,
  optionalOutings:aprilOptionalOutingAudit,
  missables:aprilMissableItemAudit,
  april29EarlyClear:april29EarlyClearAudit,
  shirokuExchanges:aprilShirokuExchangeAudit,
  remainingGaps:[
    "The ordinary candidate overlay is a source comparison, not a complete or guaranteed roster; direct North American Switch date-by-date capture remains unavailable.",
    "April 24 route-specific call details remain partially ambiguous between the per-link optional-event table and the calendar Phone1/Special Invite markers.",
    "April 29 early-dungeon-clear effect on the indexed Yosuke optional evening candidate remains unresolved.",
    "Special Study is source-scoped no-entry in TenSquare3's reviewed per-link index only; ordinary solo studying remains separate and Switch-wide absence is not claimed.",
    "The Daisuke day-off index row dated April 25 is retained as a date/weekday conflict; no April movie or scooter outing is listed in that index, but the broader optional-outing category is not universally closed.",
    "April 17 item-level acquisitions now include the Yasogami High Jersey, Teddie's 3 Revival Beads / 5 Peach Seeds / 5 Soul Drops, and Yosuke's ¥5,000 cash reward; preserve the Peach Seed quest reserve and source-specific handoff wording.",
    "Six April 18 Shiroku Pub exchange requirements are itemized. hXcHector's April 19 Pub visit is a bug-for-fishing-items trade, not a jewel-equipment exchange; the earliest jewel-exchange date remains unresolved, with a secondary Fandom April 20 claim."
  ],
  sources:["goldenCalendar","neoseekerApril","samuraiApril","tenSquareAprilXbsx","tenSquareOptionalEvents","tenSquareFusionForecast","gamefaqsActivitiesVita","hxchectorApril","fandomShirokuGolden","megatenShirokuGolden","megatenYomenaidoGolden","questCompendiumJobs"],
  lastChecked:"2026-12-02"
};

if(typeof module!=="undefined") module.exports={
  aprilOrdinarySocialLinkCandidateOverlay,
  april24StrengthInvitationStageReconciliation,
  aprilFusionForecastCrossCheck,
  april18to23AcquisitionAndJobReconciliation,
  aprilOptionalEveningDiscrepancyResolution,
  aprilSpecialStudyAudit,
  aprilOptionalOutingAudit,
  aprilMissableItemAudit,
  april29EarlyClearAudit,
  aprilShirokuExchangeAudit,
  aprilReconciliationFollowup
};
