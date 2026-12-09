// INABA LOG — same-guide cross-section audit of optional social activities.
// Research-only. These rows compare TenSquare3's consolidated Social Activities Breakdown
// against its per-link Optional Events index and retain the selected-route limitation.
// A listed event date is not evidence that all invitations/routes were available or accepted.

const socialActivitiesBreakdownCrossChecks = [
  {date:"2011-04-24",type:"evening_hangout",character:"Chie",matchesPerLinkCandidate:true},
  {date:"2011-04-25",type:"evening_hangout",character:"Daisuke",matchesPerLinkCandidate:true},
  {date:"2011-05-04",type:"evening_hangout",character:"Chie",matchesPerLinkCandidate:true},
  {date:"2011-05-23",type:"evening_hangout",character:"Daisuke",matchesPerLinkCandidate:true},
  {date:"2011-05-25",type:"evening_hangout",character:"Chie",matchesPerLinkCandidate:true},
  {date:"2011-05-27",type:"evening_hangout",character:"Ayane",matchesPerLinkCandidate:true},
  {date:"2011-05-29",type:"evening_hangout",character:"Yukiko",matchesPerLinkCandidate:true},
  {date:"2011-05-31",type:"evening_hangout",character:"Ai",matchesPerLinkCandidate:true},
  {date:"2012-01-14",type:"bike_ride",character:"Yukiko",matchesPerLinkCandidate:null},
  {date:"2012-01-21",type:"bike_ride",character:"Yukiko",matchesPerLinkCandidate:null},
  {date:"2012-01-30",type:"movie",character:"Naoto",title:"Obatar",matchesPerLinkCandidate:null},
  {date:"2012-01-31",type:"bike_ride",character:"Rise",matchesPerLinkCandidate:null}
].map(row=>({
  ...row,
  status:"indexed_unverified",
  evidenceScope:"same_guide_cross_section",
  acceptanceState:"not_separately_specified",
  routeExhaustive:false,
  source:"tenSquareSocialActivities",
  detail:row.type==="evening_hangout"
    ?"The consolidated Social Activities Breakdown lists this character/date and the per-link Optional Events index independently contains the same character/date. This is same-guide cross-section corroboration, not an independent source or an exhaustive route roster."
    :"The consolidated Social Activities Breakdown lists this selected-route outing date. It does not by itself establish the invitation trigger, receipt, acceptance state, or availability on every route/platform."
}));

const socialActivitiesBreakdownByDate = Object.fromEntries(
  socialActivitiesBreakdownCrossChecks.map(row=>[row.date,row])
);

if (typeof module !== "undefined") {
  module.exports = { socialActivitiesBreakdownCrossChecks, socialActivitiesBreakdownByDate };
}
