// INABA LOG — February 1–2 final evening hangout split.
// Research-only: distinct from the per-Social-Link Optional Events table's ordinary sequence candidates.
// All three sources/sections below are from the same TenSquare3 XBSX-labelled guide, not independent capture.

const februaryFinalEveningHangoutAudit = [
  {
    date:"2012-02-01",
    eventType:"final_evening_hangout",
    status:"indexed_unverified",
    characters:["Naoto","Yukiko","Ai"],
    selectedRouteChoice:"Choose one of Naoto, Yukiko or Ai for the evening.",
    dailyWalkthroughSource:"tenSquareFebruaryXbsx",
    consolidatedBreakdownSource:"tenSquareSocialActivities",
    consolidatedBreakdownGroup:44,
    dailyWalkthroughEvidence:"TenSquare3 says the final evening hangouts are split across two spare nights, with half available tonight and the other half tomorrow; the February 1 choice list is Naoto, Yukiko and Ai.",
    sceneVariants:"Different scenes occur depending on whether the protagonist is in a relationship with the character. The walkthrough says responses do not matter in its route because all Social Links are maxed; this is not recorded as a universal rank prerequisite.",
    replayNote:"The guide recommends saving before choosing and reloading to view the other scenes.",
    invitationTrigger:"not_separately_documented",
    acceptedHangout:"choice_not_confirmed",
    perLinkOptionalEventOverlap:["Yukiko","Naoto","Ai"],
    perLinkOverlapNote:"The Optional Events tables also list ordinary sequence candidates for some of these characters on February 1, but those rows remain a separate event index. Do not merge them into the final-hangout group or infer that every per-link row is the same scene.",
    evidenceScope:"same_guide_daily_route_and_consolidated_breakdown",
    detail:"The daily February route and consolidated Social Activities Breakdown agree on the three-character February 1 group. This is same-guide cross-section corroboration only; it does not independently establish a Switch-specific scene, invitation trigger or which character the player chose."
  },
  {
    date:"2012-02-02",
    eventType:"final_evening_hangout",
    status:"indexed_unverified",
    characters:["Ayane","Rise","Chie"],
    selectedRouteChoice:"Choose one of Ayane, Rise or Chie for the evening.",
    dailyWalkthroughSource:"tenSquareFebruaryXbsx",
    consolidatedBreakdownSource:"tenSquareSocialActivities",
    consolidatedBreakdownGroup:45,
    dailyWalkthroughEvidence:"The February 2 daily walkthrough lists Ayane, Rise and Chie as the three final evening-hangout choices for the second spare night.",
    sceneVariants:"Different scenes occur depending on whether the protagonist is in a relationship with the character. The walkthrough's statement that responses do not matter applies to its maxed-link route and is not generalized into a prerequisite.",
    replayNote:"The guide recommends saving before choosing and reloading to view the other scenes.",
    invitationTrigger:"not_separately_documented",
    acceptedHangout:"choice_not_confirmed",
    perLinkOptionalEventOverlap:["Ayane","Rise"],
    perLinkOverlapNote:"The Optional Events tables separately list ordinary sequence candidates for Ayane and Rise around February 2; Chie's per-link entries use February 1 and February 5. These are not assumed to be the same event as the final-hangout group.",
    evidenceScope:"same_guide_daily_route_and_consolidated_breakdown",
    detail:"The daily February route and consolidated Social Activities Breakdown agree on the three-character February 2 group. This is same-guide cross-section corroboration only; it does not independently establish a Switch-specific scene, invitation trigger or which character the player chose."
  }
];

const februaryFinalEveningHangoutAuditMeta = {
  dateCount:februaryFinalEveningHangoutAudit.length,
  candidateCount:februaryFinalEveningHangoutAudit.reduce((n,row)=>n+row.characters.length,0),
  sameGuideCrossSectionMatches:februaryFinalEveningHangoutAudit.length,
  independentSourceConfirmations:0,
  acceptedHangoutsEstablished:0,
  separateFromPerLinkOptionalEvents:true,
  strengthMarchFirstAnomalyResolved:false,
  integration:"research_only"
};

if(typeof module!=="undefined") module.exports={februaryFinalEveningHangoutAudit,februaryFinalEveningHangoutAuditMeta};
