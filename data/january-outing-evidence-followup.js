// INABA LOG — January outing evidence follow-up, preserving activity and invitation stages.
// Research-only. Does not change the full-game 3,978-cell aggregate or imply Switch capture.
const januaryOutingEvidenceFollowup = [
  {
    date:"2012-01-30",
    activity:"movie",
    character:"Naoto",
    title:"Obatar",
    finding:"date_cross_checked_with_competing_selected_route_date",
    evidence:[
      {source:"TenSquare3 January walkthrough (XBSX-labelled shared Golden guide)",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/january",claim:"The selected route explicitly watches Obatar with Naoto at 30 Frame on January 30.",evidenceType:"selected_route_action"},
      {source:"TenSquare3 Social Activities Breakdown",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown",claim:"Lists Naoto / Obatar on January 30.",evidenceType:"consolidated_activity_index"},
      {source:"TenSquare3 Movies & Dolls",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/movies-and-dolls",claim:"Identifies Obatar as the January movie.",evidenceType:"movie_catalogue"},
      {source:"Independent PS Vita speedrun guide",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387",claim:"The guide's movie checklist lists Movie: Naoto on January 30.",evidenceType:"independent_walkthrough_checklist"},
      {source:"Steam 100% Achievements Guide",url:"https://steamcommunity.com/sharedfiles/filedetails/?id=2314361996",claim:"Its selected route watches a movie with Yukiko on January 30, and Naoto on January 31.",evidenceType:"competing_selected_route"}
    ],
    conclusion:"Naoto / Obatar on January 30 is supported by the TenSquare daily route, its consolidated activity index and an independent Vita speedrun checklist. A separate Steam completionist route assigns Yukiko to January 30 and Naoto to January 31, so preserve a selected-route/date conflict rather than claiming that every route places Naoto on January 30. The movie catalogue confirms Obatar is the January film, not the invitation chain.",
    invitationStages:{activityAvailability:"cross_checked",trigger:"not_established",messageReceipt:"not_established",acceptance:"not_established",completedOuting:"performed_in_TenSquare_selected_route"},
    platformCaveat:"TenSquare is labelled XBSX; the independent speedrun guide is Vita; Steam guide platform is not treated as Switch evidence."
  },
  {
    date:"2012-01-31",
    activity:"scooter_ride",
    sourceTerm:"Bike Ride / Hot Springs",
    character:"Rise",
    finding:"activity_cross_checked_separately_from_movie_candidate",
    evidence:[
      {source:"TenSquare3 Social Activities Breakdown",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown",claim:"Lists Rise bike ride on January 31.",evidenceType:"consolidated_activity_index"},
      {source:"GameFAQs Vita walkthrough indexed under Switch",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387",claim:"Lists Rise as available for a scooter ride on January 31.",evidenceType:"availability_reference"},
      {source:"Independent PS Vita speedrun guide",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387",claim:"Lists Hot Spring: Rise on January 31.",evidenceType:"walkthrough_checklist"},
      {source:"TenSquare3 January walkthrough (XBSX-labelled shared Golden guide)",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/january",claim:"Offers taking Rise to the Hot Springs as one of two daytime options on January 31.",evidenceType:"selected_route_option"},
      {source:"Steam 100% Achievements Guide",url:"https://steamcommunity.com/sharedfiles/filedetails/?id=2314361996",claim:"Places a Naoto movie outing on January 31 in its selected route.",evidenceType:"competing_activity_date"}
    ],
    conclusion:"Rise's January 31 Hot Springs outing is supported by the consolidated activity index, an independent Vita availability/checklist source and a TenSquare route option. The Naoto movie listed for January 31 by a separate Steam route is a different activity and should not be merged with Rise's ride. Neither guide establishes the inbound invitation trigger, message receipt or acceptance action.",
    invitationStages:{activityAvailability:"cross_checked",trigger:"not_established",messageReceipt:"not_established",acceptance:"not_established",completedOuting:"selected_route_option_not_proof_of_completion"},
    platformCaveat:"Vita and XBSX guide evidence is supplementary; no direct North American Switch capture was found."
  }
];
if(typeof module!=="undefined") module.exports={januaryOutingEvidenceFollowup};
