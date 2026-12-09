// INABA LOG — October 2011 phone invitation state-chain cross-check.
// Research-only metadata. No invitation scene, dialogue, character action or narrative outcome is recorded.
const octoberPhoneInvitationStateCrosscheck = {
  scope:{
    dates:["2011-10-01","2011-10-31"],
    status:"independent_japanese_chronology_added; invitation_states_partially_reconciled",
    changesCoverageLedger:false,
    spoilerBoundary:"Only dates, caller identity, trigger/receipt/acceptance/availability/completion state labels and source conflicts are recorded."
  },
  sources:{
    tenSquareOptionalEvents:{
      title:"TenSquare3 — Social Links: Optional Events: Base Values and Responses",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses",
      section:"October 2 and October 16 Phone Call rows; October 23 Phone Call (Social Link Event)",
      platform:"XBSX-labelled shared Golden guide; not direct North American Switch capture",
      limitation:"Per-link optional-event index. A follow-up bonus row conditioned on accepting an invitation is not the original trigger or proof of receipt."
    },
    goldenCalendar:{
      title:"Megami Tensei Wiki — Calendar in Persona 4 Golden",
      url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",
      section:"October 2, 16 and 23 schedule rows and availability footnotes",
      platform:"Japanese complete-guidebook-derived Golden calendar",
      limitation:"The page warns of possible date discrepancies and conditional availability; Phone1/Phone2/Ride semantics must remain separate."
    },
    privespa:{
      title:"Privespa — Persona 4 Golden, Chapter 8 calendar",
      url:"https://privespa.org/p4g/story/10061120.html",
      section:"October 16 lines 164–184; October 23 lines 241–257; October 31 lines 375–391",
      platform:"Japanese Persona 4 Golden walkthrough",
      limitation:"Independent selected chronology; supplementary Golden evidence, not direct Switch capture."
    }
  },
  records:[
    {
      date:"2011-10-02",
      type:"phone_call_bonus_after_invitation",
      caller:"Chie",
      trigger:"not established by this row",
      receipt:"phone-call row listed",
      acceptance:"condition is accepting Chie's earlier invitation",
      availability:"bonus row only; does not establish a separate activity appointment",
      completion:"not established",
      relationshipEffect:"TenSquare3 lists +10 base points for Chie, Kanji and Yukiko",
      evidenceStatus:"conditional_follow_up_row_only",
      reconciliation:"Keep separate from the Golden calendar's October 2 Special Invite marker. Neither row proves the earlier trigger date, actual receipt or completion."
    },
    {
      date:"2011-10-16",
      type:"phone_invitation",
      caller:"Yosuke",
      trigger:"same-day phone invitation is listed by Privespa",
      receipt:"phone invitation recorded",
      acceptance:"accept and decline branches independently listed",
      availability:"acceptance leads to a daytime group activity; decline preserves free daytime action",
      completion:"not confirmed by the source row",
      relationshipEffect:"TenSquare3 records follow-up bonus points after accepting Yosuke's invite; Privespa records the accepted activity as a multi-link relationship-point opportunity",
      evidenceStatus:"cross_source_date_and_caller_support",
      reconciliation:"Keep this phone invitation separate from the Golden calendar's October 16 Special Invite marker and from optional evening-event candidates. October 16 is not a midterm exam date in the Japanese chronology."
    },
    {
      date:"2011-10-23",
      type:"conditional_phone_invitation_and_ride_branch",
      caller:"Chie if her Social Link is below max; Rise instead if Chie's Social Link is maxed",
      trigger:"same-day phone invitation; exact prior trigger is not established",
      receipt:"conditional caller branch is listed in the Golden calendar; Privespa independently lists Chie's phone invitation",
      acceptance:"accepting Chie's invite leads to a regular Chariot Social Link activity; declining preserves the free-time branch",
      availability:"Golden calendar additionally records a Ride branch if Chie's invite is declined while her link is below max; if Chie is maxed, Rise calls instead. Rise phone marker type remains unknown between Phone1 and Phone2.",
      completion:"not established",
      evidenceStatus:"conditional_branch_crosscheck_with_phone_type_conflict",
      reconciliation:"Preserve Chie-versus-Rise caller condition, acceptance branch, refusal/ride branch and unknown Rise phone type as separate fields. Do not convert the phone event into a guaranteed Chariot appointment."
    },
    {
      date:"2011-10-31",
      type:"phone_invitation",
      caller:"Yosuke",
      trigger:"same-day phone invitation is listed by Privespa",
      receipt:"phone invitation recorded",
      acceptance:"accept and decline branches independently listed",
      availability:"acceptance conditionally awards the Halloween costume; decline preserves the daytime free-time branch",
      completion:"not confirmed by the source row",
      relationshipEffect:"Privespa's chronology does not list a Social Link relationship-point increase for this invitation",
      evidenceStatus:"single_independent_chronology_record",
      reconciliation:"Keep this as a phone-triggered conditional costume acquisition, not an ordinary rank-up or optional evening hangout. The evening is separately occupied in the selected chronology."
    }
  ],
  unresolved:{
    october1Trigger:"The existing October 1 optional invitation prompt remains a separate candidate. This cross-check does not establish its caller, message receipt or acceptance state.",
    october2:"The October 2 per-link phone-call bonus is conditional on accepting an earlier Chie invitation; it does not identify when the original invitation was triggered or received.",
    switchCapture:"No direct North American Nintendo Switch capture is present in these sources."
  }
};
