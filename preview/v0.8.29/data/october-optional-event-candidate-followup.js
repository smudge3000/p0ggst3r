// INABA LOG — October 2011 per-Social-Link optional-event candidate follow-up.
// Research-only. Metadata only: no hangout scenes, dialogue, character actions or outcomes.
// Positive rows transcribed from TenSquare3's XBSX-labelled shared Golden reference.
// This is not a complete availability matrix, Switch capture, or proof of invitation acceptance.
const octoberOptionalEventCandidateFollowup = {
  scope:{
    dates:["2011-10-01","2011-10-31"],
    status:"expanded_positive_candidate_index; date_level_audit_still_open",
    source:"tenSquareOptionalEvents",
    sourcePlatform:"XBSX-labelled shared Persona 4 Golden guide; not direct North American Switch capture",
    exhaustive:false,
    changesCoverageLedger:false,
    spoilerBoundary:"All optional activities remain metadata-only. No scene, dialogue, character action, narrative development or outcome is recorded."
  },
  sources:{
    tenSquareOptionalEvents:{
      title:"TenSquare3 — Social Links: Optional Events: Base Values and Responses",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses",
      platform:"XBSX-labelled shared Golden guide",
      accessed:"Direct page; per-Social-Link tables",
      limitation:"Positive candidate index only. Absence from a character table does not prove unavailability; rank-up schedules, story restrictions, calendar slots and save state must be reconciled separately."
    },
    goldenCalendar:{
      title:"Megami Tensei Wiki — Calendar in Persona 4 Golden",
      url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",
      platform:"Golden calendar derived from Japanese complete guidebook",
      limitation:"The page warns of possible guidebook date discrepancies and conditional availability. Varies/Ride markers depend on dungeon clears; phone markers have distinct refusal effects."
    }
  },
  eveningHangoutCandidates:[
    {arcana:"Magician",character:"Yosuke",sequence:"A",dates:["2011-10-07","2011-10-11","2011-10-21","2011-10-25"],condition:null,sourceLines:"318-340"},
    {arcana:"Magician",character:"Yosuke",sequence:"B",dates:["2011-10-11","2011-10-21","2011-10-25"],condition:"Previous sequence A required",sourceLines:"318-340"},
    {arcana:"Priestess",character:"Yukiko",sequence:"A",dates:["2011-10-02","2011-10-07","2011-10-16","2011-10-21","2011-10-23"],condition:null,sourceLines:"512-538"},
    {arcana:"Priestess",character:"Yukiko",sequence:"B",dates:["2011-10-07","2011-10-16","2011-10-21","2011-10-23"],condition:"Previous sequence A required",sourceLines:"512-538"},
    {arcana:"Emperor",character:"Kanji",sequence:"A",dates:["2011-10-03","2011-10-06","2011-10-13","2011-10-24","2011-10-27"],condition:null,sourceLines:"680-698"},
    {arcana:"Emperor",character:"Kanji",sequence:"B",dates:["2011-10-06","2011-10-13","2011-10-24","2011-10-27"],condition:"Previous sequence A required",sourceLines:"680-698"},
    {arcana:"Chariot",character:"Chie",sequence:"A",dates:["2011-10-02","2011-10-12","2011-10-16","2011-10-23","2011-10-26"],condition:null,sourceLines:"1054-1062"},
    {arcana:"Chariot",character:"Chie",sequence:"B",dates:["2011-10-12","2011-10-16","2011-10-26"],condition:"Previous sequence A required",sourceLines:"1054-1062"},
    {arcana:"Fortune",character:"Naoto",sequence:"A",dates:["2011-10-26"],condition:null,sourceLines:"1187-1192"},
    {arcana:"Strength",character:"Daisuke",route:"Football",sequence:"A",dates:["2011-10-03","2011-10-24"],condition:"Below Rank 7, or Rank 10",sourceLines:"1330-1340"},
    {arcana:"Strength",character:"Kou",route:"Basketball",sequence:"A",dates:["2011-10-03","2011-10-24"],condition:"Below Rank 4, or Above Rank 9",sourceLines:"1447-1457"},
    {arcana:"Hanged Man",character:"Naoki",sequence:"A",dates:["2011-10-08","2011-10-22"],condition:null,sourceLines:"1543-1555"},
    {arcana:"Moon",character:"Ai",sequence:"A",dates:["2011-10-11","2011-10-25"],condition:null,sourceLines:"1646-1655"},
    {arcana:"Sun",character:"Ayane",route:"Music Club",sequence:"A",dates:["2011-10-07","2011-10-21"],condition:null,sourceLines:"1758-1770"},
    {arcana:"Sun",character:"Yumi",route:"Drama Club",sequence:"A",dates:["2011-10-07","2011-10-21"],condition:"Below Rank 4, or Rank 10 (Romance)",sourceLines:"1870-1880"}
  ],
  nonHangoutOptionalRows:[
    {date:"2011-10-02",type:"phone_call",character:"Chie",condition:"Accept Chie's invite",sourceLines:"512-514",state:"follow_up_bonus_row; not original trigger"},
    {date:"2011-10-12",type:"study",sourceLines:"691-692",state:"study_candidate"},
    {date:"2011-10-13",type:"study",sourceLines:"331",state:"study_candidate"},
    {date:"2011-10-16",type:"phone_call",character:"Yosuke",condition:"Accept Yosuke's invite",sourceLines:"851-853",state:"follow_up_bonus_row"},
    {date:"2011-10-23",type:"phone_call_social_link_event",sourceLines:"1066-1069",state:"call_event_listed; invitation branch requires separate audit"}
  ],
  reconciliation:{
    calendarComparison:"These rows are optional-event candidates from a separate per-link index. Do not collapse them into the Golden calendar's Day/Night/Phone/Study/Special markers.",
    sequenceRule:"B rows require the previous A event; a date is not a guarantee that the sequence state is satisfied.",
    routeRule:"Football and Basketball Strength routes, and Music and Drama Sun routes, remain mutually exclusive alternatives.",
    invitationStages:"A phone-call bonus row conditioned on accepting an invite is not the original trigger, message receipt, acceptance itself, or proof of a completed outing. Keep each state separate.",
    rankUpSeparation:"These are optional evening events, not ordinary daytime Social Link rank-up candidate rosters. Automatic rank progression and rank-up schedules remain separate datasets.",
    calendarConflicts:[
      "Oct 12/13 Study candidate dates and rosters conflict across calendar and walkthrough sources; preserve separately.",
      "Oct 2 Chie phone row is conditioned on accepting the prior invite and must not be interpreted as the original call trigger.",
      "Oct 16 Yosuke phone row is conditioned on accepting Yosuke's invite; keep separate from Oct 16 Phone1 calendar marker.",
      "Oct 23 phone event remains distinct from the Golden calendar's conditional Lovers Phone and Chariot Phone2/Ride branches."
    ],
    missingness:"No absence claim is made for links with no October row in this positive index. Calendar blank cells, optional-event table omissions and selected-route omissions are not proof of universal unavailability.",
    switchConfidence:"No direct North American Nintendo Switch capture is established by this source."
  },
  coverage:{
    dateCount:31,
    status:"October remains open; this batch expands positive optional-event metadata only.",
    changesCoverageLedger:false,
    outstanding:["ordinary rank-up candidate audit for all October dates","full October 13-category reconciliation","invitation trigger/receipt/acceptance/completion chains","direct Switch observations","all October missables, rewards, shops, books, jobs and dungeon/story locks"]
  }
};
if(typeof module!=="undefined") module.exports={octoberOptionalEventCandidateFollowup};
