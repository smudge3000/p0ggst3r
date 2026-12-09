// INABA LOG — early-calendar hangout date reconciliation and January outing evidence.
// Research-only. This file is not loaded by the application and does not alter player saves.
// Candidate dates come from TenSquare3's per-link Optional Events table.
// The Golden Calendar availability matrix is a separate, Japanese-guidebook-derived source;
// its own page warns that dates/availability may be inaccurate or conditional.
// A matrix mismatch is a source discrepancy, not proof that the candidate is impossible.

const earlyCalendarEveningHangoutDateAudit = [
  {
    date:"2011-04-19", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[{character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}],
    walkthroughContext:{source:"samuraiApril",summary:"Strength club can be joined after school; the monthly summary does not document an optional evening hangout.",daytime:"Strength club",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"The per-link optional-event index lists Yosuke for an evening hangout. The independent Golden Calendar matrix lists Magician at Night on April 19, supporting the time-slot candidate. This does not independently verify the optional scene, sequence or trigger."
  },
  {
    date:"2011-04-20", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[{character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}],
    walkthroughContext:{source:"samuraiApril",summary:"Classroom answer awards Magician points; no optional evening hangout is named.",daytime:"Classroom answer / Magician points",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"TenSquare3 lists a Chie optional evening hangout candidate, but the Golden Calendar's separate availability matrix does not list Chariot at Night. Preserve this as a source discrepancy; the calendar page warns its guidebook-derived dates and availability may be wrong or conditional."
  },
  {
    date:"2011-04-22", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[{character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"}],
    walkthroughContext:{source:"samuraiApril",summary:"The selected monthly summary lists no specific evening activity.",daytime:"No specific named activity in the monthly summary.",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"TenSquare3's XBSX-labelled per-link Optional Events index explicitly lists Yosuke's April 22 Evening Hangout (Sequence A). The separate Golden Calendar matrix marks Magician Day, and the search-indexed Neoseeker daily roster lists Yosuke as a daytime candidate only, with the selected route spending the evening reading. The Day marker and daytime rank-up are ordinary Social Link evidence; the per-link row is a distinct optional evening scene. Preserve the conflict because the guidebook-derived matrix and selected route do not establish universal unavailability or prove the optional scene occurred."
  },
  {
    date:"2011-04-24", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[{character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}],
    walkthroughContext:{source:"samuraiApril",summary:"The selected monthly summary lists a fusion forecast, not an optional evening hangout.",daytime:"No specific named Social Link event in the monthly summary.",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Chie"],
    detail:"The per-link candidate, consolidated Social Activities Breakdown and Golden Calendar's Chariot Night availability agree on the date/character/time-slot. The two TenSquare3 sections are same-guide evidence; the calendar supports the slot, not the exact optional-scene sequence or invitation chain."
  },
  {
    date:"2011-04-25", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[
      {character:"Daisuke",arcana:"Strength",sequence:"A",route:"Football",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Kou",arcana:"Strength",sequence:"A",route:"Basketball",requiresPreviousEvent:false,rankCondition:"Below Rank 4, or Above Rank 6",calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}
    ],
    walkthroughContext:{source:"neoseekerApril",summary:"The date-specific selected walkthrough lists Kou/Daisuke among Night Meetings; SAMURAI's monthly summary lists the Sun club and lunch preparation but no optional evening hangout.",daytime:"Culture club / Sun Social Link",evening:"Strength is listed as a regular night candidate in the date-specific walkthrough."},
    consolidatedBreakdownMatches:["Daisuke"],
    detail:"Correction after re-reading the Golden Calendar availability table: April 25 marks Strength at Night. Neoseeker independently lists Kou/Daisuke among Night Meetings, and TenSquare3 indexes Daisuke and Kou Sequence A candidates (with Kou's rank gate). The time-slot evidence therefore matches; the exact optional scene, sequence and route-specific eligibility remain unverified. The Music/Drama Sun route is separate and mutually exclusive."
  },
  {
    date:"2011-04-29", status:"indexed_unverified", dateAuditStatus:"story_slot_discrepancy",
    candidates:[{character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"story_occupied_or_not_listed"}],
    walkthroughContext:{source:"samuraiApril",summary:"Yukiko's Castle deadline; the calendar records the evening as a restricted/story-context slot.",daytime:"Dungeon deadline day",evening:"Story/deadline context; ordinary free-time assumptions are unsafe."},
    consolidatedBreakdownMatches:[],
    detail:"TenSquare3's XBSX-labelled per-link Optional Events index explicitly lists Yosuke's April 29 Evening Hangout (Sequence A). The Golden Calendar records the Yukiko's Castle deadline and a restricted Living Room/story context, while the search-indexed Neoseeker route lists no meetings and spends the evening on the Midnight Channel story sequence. This is a strong selected-route/story-slot conflict, not proof that the per-link candidate is universally impossible; do not assume the optional event overrides the deadline sequence."
  },
  {
    date:"2011-05-01", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[{character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}],
    walkthroughContext:{source:"samuraiMay",summary:"Quest 3 and forecast details; no Chie optional evening hangout named.",daytime:"Quest 3 / free-time context",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"TenSquare3's per-link index lists Chie's May 1 Sequence A optional evening hangout. The search-indexed Neoseeker route has Chie lead the TV exploration and records the selected route as dungeon exploration consuming the evening. That route choice explains why the optional scene is omitted from that playthrough; it does not establish universal unavailability. Keep the per-link candidate and selected-route restriction separate."
  },
  {
    date:"2011-05-02", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[
      {character:"Daisuke",arcana:"Strength",sequence:"A",route:"Football",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"},
      {character:"Kou",arcana:"Strength",sequence:"A",route:"Basketball",requiresPreviousEvent:false,rankCondition:"Below Rank 4, or Above Rank 6",calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Quest and forecast context; no optional Strength evening hangout named.",daytime:"Quest 4–6 / free-time context",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"The per-link table lists both Strength routes, but the Golden Calendar matrix does not list Strength at Night. Preserve both route candidates and the discrepancy; do not convert the matrix omission into a universal no-entry."
  },
  {
    date:"2011-05-03", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[{character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}],
    walkthroughContext:{source:"samuraiMay",summary:"Justice Social Link event is listed in the selected daytime route.",daytime:"Justice Social Link",evening:"No specific evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"The Golden Calendar matrix lists Magician at Night, supporting the per-link Yosuke evening-slot candidate. The daily walkthrough describes a separate daytime Social Link event and does not establish the optional evening scene."
  },
  {
    date:"2011-05-04", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[{character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}],
    walkthroughContext:{source:"samuraiMay",summary:"Fox/Hermit unlock event is listed; the calendar also marks a special invite for other links.",daytime:"Fox/Hermit unlock context",evening:"No Chariot optional evening hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Chie"],
    detail:"The per-link table and consolidated breakdown both list Chie, but the Golden Calendar matrix does not list Chariot at Night. The special invite in the calendar is a separate event and must not be mistaken for this optional hangout."
  },
  {
    date:"2011-05-20", status:"indexed_unverified", dateAuditStatus:"mixed_matrix_evidence",
    candidates:[
      {character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yosuke",arcana:"Magician",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yukiko",arcana:"Priestess",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Ayane",arcana:"Sun",sequence:"A",route:"Music",requiresPreviousEvent:false,calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"},
      {character:"Yumi",arcana:"Sun",sequence:"A",route:"Drama",requiresPreviousEvent:false,relationshipCondition:"Below Rank 4, or Rank 10 (Romance)",calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"The selected monthly summary records a forecast, not a full evening candidate roster.",daytime:"No named hangout in the summary.",evening:"No optional hangout roster in the summary."},
    consolidatedBreakdownMatches:[],
    detail:"The calendar matrix's Sun Day marker describes ordinary daytime Social Link availability, not a negative finding for the separate optional evening scene. TenSquare3's per-link index lists Sequence A evening candidates for Ayane (Music) and Yumi (Drama), and the selected Neoseeker night roster includes the Sun-route character. The Music and Drama routes are mutually exclusive; Yumi's candidate retains its explicit Below Rank 4 or Rank 10 (Romance) condition. Yosuke and Yukiko also have separate evening sequences, with their B follow-ups explicitly requiring the previous hangout. The matrix Day marker does not disprove the optional Sun scene."
  },
  {
    date:"2011-05-23", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[
      {character:"Daisuke",arcana:"Strength",sequence:"A",route:"Football",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"},
      {character:"Kou",arcana:"Strength",sequence:"A",route:"Basketball",requiresPreviousEvent:false,rankCondition:"Below Rank 4, or Above Rank 6",calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Quest 18: Book Exchange is listed; no Strength optional evening hangout is named.",daytime:"Quest 18 availability",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Daisuke"],
    detail:"TenSquare3 lists the Football/Basketball Strength candidate and the consolidated index names Daisuke, but the Golden Calendar matrix does not list Strength at Night. Preserve as a source discrepancy, not a verified no-entry."
  },
  {
    date:"2011-05-24", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[
      {character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yosuke",arcana:"Magician",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Ai",arcana:"Moon",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Lunch preparation and forecast are listed; the daily summary does not enumerate evening hangouts.",daytime:"Boxed lunch preparation / free-time context",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"The Golden Calendar matrix lists Magician and Moon at Night, supporting the time-slot candidates for Yosuke and Ai. The optional-event sequences remain source-indexed and unverified."
  },
  {
    date:"2011-05-25", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[
      {character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Chie",arcana:"Chariot",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Sayoko/Devil Social Link is listed in the selected daytime route; no optional Chie evening event is named.",daytime:"Sayoko/Devil Social Link",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Chie"],
    detail:"The per-link table, same-guide consolidated breakdown and Golden Calendar Chariot Night entry agree on the date/character/time-slot. This does not prove that both sequences were available or that an invitation was received."
  },
  {
    date:"2011-05-27", status:"indexed_unverified", dateAuditStatus:"mixed_matrix_evidence",
    candidates:[
      {character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yosuke",arcana:"Magician",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yukiko",arcana:"Priestess",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yukiko",arcana:"Priestess",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Ayane",arcana:"Sun",sequence:"A",route:"Music",requiresPreviousEvent:false,calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"},
      {character:"Yumi",arcana:"Sun",sequence:"A",route:"Drama",requiresPreviousEvent:false,relationshipCondition:"Below Rank 4, or Rank 10 (Romance)",calendarAvailability:"Day",matrixInterpretation:"day_only_in_calendar_matrix"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"The selected monthly summary gives no specific optional evening hangout roster.",daytime:"No named activity in the monthly summary.",evening:"No optional hangout roster in the summary."},
    consolidatedBreakdownMatches:["Ayane"],
    detail:"The calendar matrix supports Yosuke and Yukiko at Night but lists the Sun route at Day. The consolidated breakdown names Ayane, yet both Sun routes remain separate and the selected-route list is not exhaustive. Preserve mixed evidence."
  },
  {
    date:"2011-05-29", status:"indexed_unverified", dateAuditStatus:"conditional_matrix_match",
    candidates:[
      {character:"Chie",arcana:"Chariot",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Varies",matrixInterpretation:"conditional_availability"},
      {character:"Chie",arcana:"Chariot",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Varies",matrixInterpretation:"conditional_availability"},
      {character:"Yukiko",arcana:"Priestess",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yukiko",arcana:"Priestess",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"A holiday invitation choice involving Kou is listed; this is a separate day-off invitation, not an evening hangout.",daytime:"Holiday / Kou invitation choice",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Yukiko"],
    detail:"The calendar matrix lists Yukiko at Night and Chariot as Varies. Keep Yukiko supported at the time-slot level and Chie conditional; do not confuse the separate Kou day-off invitation with either evening event."
  },
  {
    date:"2011-05-30", status:"indexed_unverified", dateAuditStatus:"matrix_discrepancy",
    candidates:[
      {character:"Daisuke",arcana:"Strength",sequence:"A",route:"Football",requiresPreviousEvent:false,calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"},
      {character:"Kou",arcana:"Strength",sequence:"A",route:"Basketball",requiresPreviousEvent:false,rankCondition:"Below Rank 4, or Above Rank 6",calendarAvailability:"not_listed",matrixInterpretation:"not_listed_by_calendar_source"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"The selected monthly summary lists no optional Strength evening hangout.",daytime:"No named Social Link event in the summary.",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:[],
    detail:"TenSquare3 lists both Strength routes, but the Golden Calendar matrix does not list Strength at Night. Retain the discrepancy and both route gates; do not invent a negative finding."
  },
  {
    date:"2011-05-31", status:"indexed_unverified", dateAuditStatus:"matrix_match",
    candidates:[
      {character:"Yosuke",arcana:"Magician",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Yosuke",arcana:"Magician",sequence:"B",route:"shared",requiresPreviousEvent:true,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"},
      {character:"Ai",arcana:"Moon",sequence:"A",route:"shared",requiresPreviousEvent:false,calendarAvailability:"Night",matrixInterpretation:"supports_evening_slot"}
    ],
    walkthroughContext:{source:"samuraiMay",summary:"Forecast and lunch preparation are listed; the daily summary does not enumerate evening hangouts.",daytime:"No named Social Link event in the summary.",evening:"No specific optional hangout described in the selected monthly summary."},
    consolidatedBreakdownMatches:["Ai"],
    detail:"The Golden Calendar matrix lists Magician and Moon at Night, supporting Yosuke and Ai at the time-slot level. The consolidated breakdown independently names Ai within the same TenSquare3 guide; the optional sequences remain unverified."
  }
];
// The calendarAvailability field refers to ordinary Social Link schedule markers,
// not a verdict on the separately indexed optional evening-hangout event.
earlyCalendarEveningHangoutDateAudit.forEach(row => row.candidates.forEach(candidate => {
  candidate.calendarAvailabilityScope="ordinary_social_link_availability";
  candidate.candidateScope="optional_evening_hangout_sequence";
}));

// The per-link availability table does not document an inbound invitation chain.
earlyCalendarEveningHangoutDateAudit.forEach(row => {
  row.invitationEvidence={
    trigger:"not_separately_documented",
    receipt:"not_separately_documented",
    playerAcceptance:"not_separately_documented",
    evidenceScope:"per_link_optional_event_index_only"
  };
});

const januaryOutingInvitationEvidenceAudit = [
  {
    date:"2012-01-14", type:"scooter_ride", sourceTerm:"Bike Ride", character:"Yukiko",
    status:"source_cross_checked", dateEvidence:"independent_gamefaqs_switch_indexed_vita_body",
    consolidatedSource:"tenSquareSocialActivities", independentSource:"gamefaqsSwitchListedVitaGuide",
    gamefaqsGuideStatement:"Yukiko is available for a scooter ride today.",
    activityAvailability:"gamefaqs_vita_guide_availability_only", availabilityDateConfirmed:true, invitationTrigger:"not_established", invitationReceipt:"not_established", acceptanceAction:"not_established", acceptedOuting:"not_established", completedOuting:"not_established",
    independentGameplayEvidence:{source:"ps4GameplayJan2026",platform:"PS4",timestamp:"00:37:33",url:"https://www.youtube.com/watch?v=EhEDew96pXU",observation:"Yukiko hot-springs outing shown as completed in a separate gameplay recording."},
    detail:"TenSquare3's consolidated list calls this a Yukiko Bike Ride. A GameFAQs walkthrough page indexed under Nintendo Switch, whose guide body identifies itself as Vita, lists Yukiko as available for a scooter ride on January 14. This cross-checks the outing date/availability, not an invitation trigger, received message, acceptance action or completed ride."
  },
  {
    date:"2012-01-21", type:"scooter_ride", sourceTerm:"Bike Ride", character:"Yukiko",
    status:"source_cross_checked", dateEvidence:"independent_gamefaqs_switch_indexed_vita_body",
    consolidatedSource:"tenSquareSocialActivities", independentSource:"gamefaqsSwitchListedVitaGuide",
    gamefaqsGuideStatement:"Yukiko is available for a scooter ride today.",
    activityAvailability:"gamefaqs_vita_guide_availability_only", availabilityDateConfirmed:true, invitationTrigger:"not_established", invitationReceipt:"not_established", acceptanceAction:"not_established", acceptedOuting:"not_established", completedOuting:"not_established",
    independentGameplayEvidence:{source:"ps4GameplayJan2026",platform:"PS4",timestamp:"01:53:49",url:"https://www.youtube.com/watch?v=EhEDew96pXU",observation:"Yukiko hot-springs outing shown as completed in a separate gameplay recording."},
    detail:"TenSquare3's consolidated list and the GameFAQs walkthrough page indexed under Nintendo Switch (its body identifies itself as Vita) both identify a Yukiko ride on January 21. The walkthrough confirms availability, not that the player received or accepted an invitation or completed the ride."
  },
  {
    date:"2012-01-30", type:"movie", sourceTerm:"Movies", character:"Naoto", title:"Obatar",
    status:"source_cross_checked", dateEvidence:"independent_vita_walkthrough_and_tenSquare_route",
    consolidatedSource:"tenSquareSocialActivities", independentSource:"vitaSpeedrunGuide", movieCatalogueSource:"tenSquareMoviesAndDollsXbsx", dailyRouteSource:"tenSquareJanuaryXbsx",
    dailyRouteStatement:"The detailed TenSquare3 January walkthrough explicitly says to watch Obatar with Naoto at 30 Frame on January 30.",
    independentWalkthroughStatement:"The independent PS Vita speedrun guide lists Movie: Naoto on January 30.",
    gamefaqsGuideStatement:"The GameFAQs guide page (Switch-indexed, but with a Vita walkthrough body) lists a Kanji scooter-ride candidate and study opportunity on January 30; it does not list a Naoto movie outing in its selected route.",
    activityAvailability:"selected_route_action_performed_in_walkthrough", availabilityDateConfirmed:true, invitationTrigger:"not_established", invitationReceipt:"not_established", acceptanceAction:"not_established", acceptedOuting:"selected_route_walkthrough_action", completedOuting:"selected_route_action_in_source_walkthrough",
    detail:"The consolidated Social Activities Breakdown and detailed TenSquare3 January walkthrough place the Naoto / Obatar movie outing on January 30, and the daily route explicitly performs it. An independent PS Vita speedrun guide also lists Movie: Naoto on January 30. The Movies & Dolls section identifies Obatar as the January film. The GameFAQs guide's selected route lists other daytime choices, but that omission is not proof of unavailability. The outing date/character is cross-checked; the inbound invitation trigger, receipt and acceptance action remain unestablished."
  },
  {
    date:"2012-01-31", type:"scooter_ride", sourceTerm:"Bike Ride", character:"Rise",
    status:"source_cross_checked", dateEvidence:"independent_gamefaqs_switch_indexed_vita_body_and_vita_speedrun_and_daily_route_option",
    consolidatedSource:"tenSquareSocialActivities", independentSource:"gamefaqsSwitchListedVitaGuide;vitaSpeedrunGuide", dailyRouteSource:"tenSquareJanuaryXbsx",
    gamefaqsGuideStatement:"Rise is available for a scooter ride today.",
    vitaWalkthroughStatement:"The independent PS Vita speedrun guide lists Hot Spring: Rise on January 31.",
    dailyRouteStatement:"The detailed TenSquare3 January route offers taking Rise to the Hot Springs as one of two daytime options on January 31.",
    activityAvailability:"selected_route_action_performed_in_walkthrough", availabilityDateConfirmed:true, invitationTrigger:"not_established", invitationReceipt:"not_established", acceptanceAction:"not_established", acceptedOuting:"selected_route_walkthrough_action", completedOuting:"selected_route_action_in_source_walkthrough",
    detail:"TenSquare3's consolidated list calls this a Rise Bike Ride. The GameFAQs walkthrough page indexed under Nintendo Switch (its body identifies itself as Vita) independently lists Rise as available for a scooter ride on January 31, the PS Vita speedrun guide lists Hot Spring: Rise, and the detailed TenSquare3 route offers the Rise Hot Springs activity. The Vita guide's route action cross-checks the outing date/character, but the inbound invitation trigger, receipt and acceptance mechanics remain unestablished."
  }
];


const earlyHangoutDailyWalkthroughCandidateAudit = [
  {date:"2011-04-19",source:"neoseekerApril",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Kou/Daisuke (Strength club initiation)"],nighttimeCandidates:["Yosuke (selected-route evening action)"],selectedRoute:"Spent the evening with Yosuke.",candidateAssessment:"matches_selected_evening_action",detail:"The daily route explicitly spends the evening with Yosuke, matching the per-link evening candidate. The daytime club choice is a separate Strength-route setup."},
  {date:"2011-04-20",source:"neoseekerApril",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Yosuke (Magician)","Marie (Aeon)"],nighttimeCandidates:["Chie (Chariot)"],selectedRoute:"Yosuke Social Link 2 during the day; evening free-time activity is selected separately.",candidateAssessment:"matches_night_candidate",detail:"The date-specific walkthrough explicitly lists Chie among Night Meetings, matching the per-link evening candidate."},
  {date:"2011-04-22",source:"neoseekerApril",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Yosuke (Magician)","Marie (Aeon)"],nighttimeCandidates:[],selectedRoute:"Yosuke Social Link 3 during the day; evening reading.",candidateAssessment:"daytime_only_conflict",detail:"The walkthrough lists Yosuke as a daytime candidate and gives no Night Meetings. This agrees with the Golden Calendar's Magician Day marker, but conflicts with the per-link Yosuke evening-hangout candidate. Do not turn the selected route into a universal no-entry."},
  {date:"2011-04-24",source:"neoseekerApril",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Yosuke (Magician)","Kou/Daisuke (Strength, only if the phone call is accepted)"],nighttimeCandidates:["Chie (Chariot)"],selectedRoute:"Accepts the Strength phone invitation during the day; evening is spent on a separate activity.",candidateAssessment:"matches_night_candidate",detail:"The walkthrough lists Chie at night, matching the per-link optional hangout candidate. The daytime Strength call is a separate invitation chain and must not be confused with Chie's evening event."},
  {date:"2011-04-25",source:"neoseekerApril",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Yosuke (Magician)","Eri (Temperance)","Yumi/Ayane (Sun)"],nighttimeCandidates:["Kou/Daisuke (Strength)"],selectedRoute:"Joins a Sun club during the day; night Strength availability is listed separately.",candidateAssessment:"matches_night_candidate",detail:"The walkthrough lists Kou/Daisuke at night, supporting the Strength evening-slot candidate. Only the selected Football/Soccer or Basketball route applies; Daisuke and Kou are not simultaneous choices."},
  {date:"2011-04-29",source:"neoseekerApril",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:[],nighttimeCandidates:[],selectedRoute:"Rainy-day deadline; evening is occupied by the Midnight Channel story sequence.",candidateAssessment:"story_restricted",detail:"The walkthrough lists no daytime or nighttime meetings and explicitly occupies the evening with story progression. This conflicts with the per-link Yosuke optional-hangout date; preserve it as a story-slot discrepancy rather than claiming the candidate is universally impossible."},
  {date:"2011-05-01",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Marie (Aeon)"],nighttimeCandidates:[],selectedRoute:"Enters the TV for Contrarian King training; evening is unavailable because of dungeon exploration.",candidateAssessment:"route_restricted",detail:"The per-link Chie candidate is not in the selected route's meeting lists. The walkthrough explicitly says dungeon exploration consumes the evening, so this is a route-dependent restriction, not a universal negative."},
  {date:"2011-05-02",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:[],nighttimeCandidates:["Kou/Daisuke (Strength)"],selectedRoute:"Selected route uses evening study; the guide separately lists a nighttime Strength candidate.",candidateAssessment:"matches_night_candidate",detail:"The date-specific walkthrough lists Kou/Daisuke at night, matching the per-link Strength optional-hangout candidate. The separate daytime study opportunity with Yosuke and Chie is not an evening hangout."},
  {date:"2011-05-03",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Story event / Justice Social Link start"],nighttimeCandidates:["Yosuke (Magician)"],selectedRoute:"Justice Social Link begins during the daytime event; the route lists Yosuke at night.",candidateAssessment:"matches_night_candidate",detail:"The walkthrough lists Yosuke at night, matching the per-link optional evening candidate."},
  {date:"2011-05-04",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Chie (Chariot)","Marie (Aeon)"],nighttimeCandidates:["Chie (Chariot)"],selectedRoute:"Accepts a daytime group invitation in the walkthrough; Chie is also listed among Night Meetings.",candidateAssessment:"matches_night_candidate",detail:"The walkthrough lists Chie at night, matching the per-link and consolidated-breakdown candidate. The daytime group invitation is a separate event."},
  {date:"2011-05-20",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Eri (Temperance)","Adachi (Jester)"],nighttimeCandidates:["Nanako (Justice)","Adachi (Jester)","Ayane/Yumi (Sun)","Yukiko (Priestess)","Yosuke (Magician)"],selectedRoute:"Selected route spends the day with Adachi and works an evening job.",candidateAssessment:"matches_all_candidate_characters",detail:"The walkthrough's nighttime candidate list includes Yosuke, Yukiko and Ayane/Yumi, matching all four per-link route candidates (Sun is either Ayane or Yumi according to the chosen club). The Golden Calendar's Sun Day marker is a source discrepancy against this daily walkthrough."},
  {date:"2011-05-23",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Yosuke (Magician)","Chie (Chariot)","Yukiko (Priestess)","Ayane/Yumi (Sun)","Eri (Temperance)"],nighttimeCandidates:["Nanako (Justice)","Kou/Daisuke (Strength)"],selectedRoute:"Quest 18 and daytime Social Link choices; Nanako at night in the selected route.",candidateAssessment:"matches_night_candidate",detail:"The walkthrough lists Kou/Daisuke at night, supporting the per-link Strength optional candidate. The consolidated breakdown names Daisuke; the Basketball/Soccer route variants remain separate."},
  {date:"2011-05-24",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Chie (Chariot)","Yukiko (Priestess)","Kou/Daisuke (Strength)","Ayane/Yumi (Sun)"],nighttimeCandidates:["Dojima (Hierophant)"],selectedRoute:"Yukiko daytime Social Link and Dojima at night.",candidateAssessment:"not_in_selected_night_roster",detail:"The per-link optional table lists Yosuke and Ai evening events, but the selected daily walkthrough's Night Meetings list only Dojima. The Golden Calendar separately lists Magician and Moon at Night. Preserve this as unresolved source/route evidence; the selected route does not prove that Yosuke or Ai are unavailable."},
  {date:"2011-05-25",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Yukiko (Priestess)","Adachi (Jester)","Marie (Aeon)"],nighttimeCandidates:["Adachi (Jester)","Chie (Chariot)","Sayoko (Devil)","Nanako (Justice)"],selectedRoute:"Yukiko daytime Social Link; Adachi at night.",candidateAssessment:"matches_night_candidate",detail:"The walkthrough lists Chie at night, matching the per-link and consolidated-breakdown optional hangout date. Keep the Chie optional scene separate from her ordinary nighttime Social Link candidate."},
  {date:"2011-05-27",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Ai (Moon)","Eri (Temperance)","Adachi (Jester)"],nighttimeCandidates:["Nanako (Justice)","Ayane/Yumi (Sun)","Adachi (Jester)","Yukiko (Priestess)","Yosuke (Magician)","Sayoko (Devil)"],selectedRoute:"Eri daytime Social Link and Adachi at night.",candidateAssessment:"matches_all_candidate_characters",detail:"The selected Neoseeker roster lists Yosuke, Yukiko and the selected Sun-route character at night, matching the candidate identities. The Golden Calendar's Sun Day marker is ordinary Social Link availability and does not negate a separate optional evening scene. The consolidated breakdown names Ayane only; Yumi remains a separate Drama-route per-link candidate with its own rank/romance condition. The optional sequence is not the same thing as an ordinary nighttime Social Link rank-up."},
  {date:"2011-05-29",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Yosuke (Magician)","Marie (Aeon)"],nighttimeCandidates:["Dojima (Hierophant)","Yukiko (Priestess)","Chie (Chariot)"],selectedRoute:"Accepts the Kou/Daisuke day-off outing and its book reward during the day; Chie and Yukiko are listed at night.",candidateAssessment:"matches_night_candidates",detail:"The walkthrough lists both Chie and Yukiko at night, matching the per-link candidates. The daytime Strength outing is separate and requires its phone-invitation chain; it is not an evening hangout."},
  {date:"2011-05-30",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Yosuke (Magician)","Chie (Chariot)","Yukiko (Priestess)","Eri (Temperance)","Adachi (Jester)"],nighttimeCandidates:["Nanako (Justice)","Adachi (Jester)","Kou/Daisuke (Strength)"],selectedRoute:"Yosuke daytime Social Link and Adachi at night.",candidateAssessment:"matches_night_candidate",detail:"The walkthrough lists Kou/Daisuke at night, supporting the per-link Strength optional candidate. The club route and rank gate still apply."},
  {date:"2011-05-31",source:"neoseekerMay",sourceAccess:"search_indexed_daily_walkthrough",daytimeCandidates:["Chie (Chariot)","Yukiko (Priestess)","Kou/Daisuke (Strength)","Ayane/Yumi (Sun)"],nighttimeCandidates:["Dojima (Hierophant)","Shu (Tower)","Ai (Moon)","Yosuke (Magician)"],selectedRoute:"Kou/Daisuke daytime Social Link; Ai and Yosuke are listed at night.",candidateAssessment:"matches_night_candidates",detail:"The walkthrough lists both Ai and Yosuke at night, supporting the per-link candidates; the consolidated breakdown separately names Ai. Yosuke's follow-up sequence still requires the prior Yosuke hangout."}
];

const earlyHangoutDailyWalkthroughAuditMeta = {
  dateCount:earlyHangoutDailyWalkthroughCandidateAudit.length,
  positiveRosterMatches:earlyHangoutDailyWalkthroughCandidateAudit.filter(x=>x.candidateAssessment.startsWith("matches_")).length,
  selectedRouteOmissions:earlyHangoutDailyWalkthroughCandidateAudit.filter(x=>x.candidateAssessment==="not_in_selected_night_roster"||x.candidateAssessment==="daytime_only_conflict").length,
  storyOrRouteRestricted:earlyHangoutDailyWalkthroughCandidateAudit.filter(x=>x.candidateAssessment==="story_restricted"||x.candidateAssessment==="route_restricted").length,
  sourceAccess:"Search-indexed Neoseeker April/May daily walkthrough excerpts; direct page retrieval was unavailable in this pass.",
  exhaustive:false
};

const earlyHangoutAndJanuaryOutingAuditMeta = {
  dateCount:earlyCalendarEveningHangoutDateAudit.length,
  candidateRecordCount:earlyCalendarEveningHangoutDateAudit.reduce((n,row)=>n+row.candidates.length,0),
  matrixMatches:earlyCalendarEveningHangoutDateAudit.filter(row=>row.dateAuditStatus==="matrix_match").length,
  conditionalMatrixMatches:earlyCalendarEveningHangoutDateAudit.filter(row=>row.dateAuditStatus==="conditional_matrix_match").length,
  mixedMatrixEvidence:earlyCalendarEveningHangoutDateAudit.filter(row=>row.dateAuditStatus==="mixed_matrix_evidence").length,
  matrixDiscrepancies:earlyCalendarEveningHangoutDateAudit.filter(row=>["matrix_discrepancy","story_slot_discrepancy"].includes(row.dateAuditStatus)).length,
  dailyWalkthroughDateCount:earlyHangoutDailyWalkthroughAuditMeta.dateCount,
  dailyWalkthroughPositiveRosterMatches:earlyHangoutDailyWalkthroughAuditMeta.positiveRosterMatches,
  dailyWalkthroughSelectedRouteOmissions:earlyHangoutDailyWalkthroughAuditMeta.selectedRouteOmissions,
  dailyWalkthroughStoryOrRouteRestricted:earlyHangoutDailyWalkthroughAuditMeta.storyOrRouteRestricted,
  januaryOutingCount:januaryOutingInvitationEvidenceAudit.length,
  januaryIndependentlyCrossChecked:januaryOutingInvitationEvidenceAudit.filter(row=>row.dateEvidence.startsWith("independent_")).length,
  invitationChainsEstablished:0,
  aggregateStatusChanged:false,
  integration:"research_only"
};

if(typeof module!=="undefined") module.exports={
  earlyCalendarEveningHangoutDateAudit,
  earlyHangoutDailyWalkthroughCandidateAudit,
  earlyHangoutDailyWalkthroughAuditMeta,
  januaryOutingInvitationEvidenceAudit,
  earlyHangoutAndJanuaryOutingAuditMeta
};
