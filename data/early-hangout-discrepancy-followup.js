// INABA LOG — independent follow-up evidence for early optional evening hangout discrepancies.
// Research-only. Preserves the original 18-date / 39-candidate audit and its source claims.
// This supplemental record distinguishes date-slot availability, optional scene evidence,
// route selection, and source conflicts. It does not establish invitation trigger/receipt/acceptance.

const earlyHangoutDiscrepancyFollowup = [
  {
    date:"2011-04-22",
    character:"Yosuke",
    finding:"candidate_supported_slot_not_scene_verified",
    existingCandidate:{source:"TenSquare3 Optional Events",sequence:"A"},
    independentEvidence:[
      {source:"Privespa April 18–29 schedule",url:"https://privespa.org/p4g/story/04180429.html",platformScope:"Persona 4 Golden guide; platform not stated",claim:"April 22 lists Yosuke as a daytime Social Link activity; it does not list an evening scene."},
      {source:"GameWith April schedule",url:"https://gamewith.jp/persona4/538211",platformScope:"Persona 4 Golden Japanese guide; platform not stated",claim:"April 22 is listed as free daytime and free evening."},
      {source:"Sharbit April NG+ walkthrough",url:"https://jusgameguide.wordpress.com/2018/05/25/april-walkthrough/",platformScope:"NG+ walkthrough; platform not stated",claim:"The selected route spends daytime with Yosuke and reads in the evening; this is a selected action, not proof of no optional hangout."}
    ],
    conclusion:"The Day marker and Yosuke daytime rank-up are ordinary Social Link evidence. Independent schedule references support that April 22 can have an ordinary free evening, so they do not contradict the separate optional evening candidate. No independent recording or date-specific description of the optional Yosuke scene was found in this pass.",
    invitationStages:{trigger:"not_established",receipt:"not_established",acceptance:"not_established",completion:"not_established"}
  },
  {
    date:"2011-04-29",
    character:"Yosuke",
    finding:"unresolved_source_conflict_story_occupied_route",
    existingCandidate:{source:"TenSquare3 Optional Events",sequence:"A"},
    independentEvidence:[
      {source:"Neoseeker April walkthrough",url:"https://www.neoseeker.com/p4golden/April",platformScope:"Persona 4 Golden guide; platform not stated",claim:"April 29 is the Yukiko's Castle deadline; the route spends the evening watching the Midnight Channel and lists no night meetings."},
      {source:"GameWith April schedule",url:"https://gamewith.jp/persona4/538211",platformScope:"Persona 4 Golden Japanese guide; platform not stated",claim:"April 29 is the final rescue day and the evening is restricted to the living room."},
      {source:"Privespa April 18–29 schedule",url:"https://privespa.org/p4g/story/04180429.html",platformScope:"Persona 4 Golden guide; platform not stated",claim:"The date-specific Social Link schedule shows no Yosuke activity on April 29; this is not an optional-event index."}
    ],
    conclusion:"The optional-event index and multiple date guides disagree. The latter independently support a story/deadline-occupied evening on their documented route. Whether early dungeon completion changes the availability of this optional scene is not established. Preserve the candidate and conflict; do not mark the scene universally impossible or confirmed.",
    invitationStages:{trigger:"not_established",receipt:"not_established",acceptance:"not_established",completion:"not_established"}
  },
  {
    date:"2011-05-01",
    character:"Chie",
    finding:"optional_scene_independently_shown_tv_route_is_separate",
    existingCandidate:{source:"TenSquare3 Optional Events",sequence:"A"},
    independentEvidence:[
      {source:"Pharoz, Chie Evening Hangout (Romance Route)",url:"https://www.youtube.com/watch?v=sqFbLyuIcSc",timestamp:"00:57",platformScope:"Persona 4 Golden Remastered recording; exact hardware not stated",claim:"The May 1 Chie evening hangout is shown."},
      {source:"Pharoz, Chie All Evening Hangout",url:"https://www.youtube.com/watch?v=mZnN10CRXTs",timestamp:"01:29",platformScope:"PC recording",claim:"The May 1 Chie evening hangout is shown in a separate recording."},
      {source:"Neoseeker May walkthrough",url:"https://www.neoseeker.com/p4golden/May",platformScope:"Persona 4 Golden guide; platform not stated",claim:"Chie asks the player to enter the TV on May 1; the selected route explores the dungeon and then sleeps because the exploration consumes the evening."},
      {source:"Privespa April 30–June 4 schedule",url:"https://privespa.org/p4g/story/04300604.html",platformScope:"Persona 4 Golden guide; platform not stated",claim:"May 1 is listed with free daytime and free evening in the date schedule."}
    ],
    conclusion:"The May 1 optional Chie evening scene is independently demonstrated in gameplay footage. The TV exploration is a separate daytime choice; the Neoseeker route's decision to enter the TV blocks its evening slot, while another route can show the Chie scene. Do not describe TV exploration itself as the Chie evening hangout.",
    invitationStages:{trigger:"not_established",receipt:"not_established",acceptance:"not_established",completion:"shown_in_independent_gameplay_recordings"}
  },
  {
    date:"2011-05-20",
    characters:["Yosuke","Yukiko","Ayane_or_Yumi"],
    finding:"route_conditional_sun_scene_cross_checked_with_condition_conflict",
    independentEvidence:[
      {source:"Megami Tensei Wiki, Gameplay: Ayane Matsunaga",url:"https://megatenwiki.com/wiki/Gameplay:Ayane_Matsunaga",platformScope:"Persona 4 Golden mechanics compiled from the Japanese Complete Guide; page notes missing P4G evening dialogue",claim:"Lists Ayane evening hangout dates May 20 and May 27, condition None."},
      {source:"Megami Tensei Wiki, Gameplay: Yumi Ozawa",url:"https://megatenwiki.com/wiki/Gameplay:Yumi_Ozawa",platformScope:"Persona 4 Golden mechanics compiled from the Japanese Complete Guide; page notes missing P4G evening dialogue",claim:"Lists Yumi evening hangout dates May 20 and May 27, condition None."},
      {source:"TenSquare3 Optional Events",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses",platformScope:"XBSX-labelled shared Golden reference",claim:"Lists both Ayane Music route and Yumi Drama route on May 20; Yumi's table gives the condition Below Rank 4 or Rank 10 (Romance). Also lists Yosuke sequences A and B and Yukiko sequence A."},
      {source:"Privespa April 30–June 4 schedule",url:"https://privespa.org/p4g/story/04300604.html",platformScope:"Persona 4 Golden guide; platform not stated",claim:"May 20 is a free evening in the date-by-date schedule; no complete optional hangout roster is supplied."}
    ],
    conclusion:"The ordinary Sun Day marker is not evidence against a separate evening hangout. Ayane and Yumi are mutually exclusive Sun routes, so retain them as alternatives rather than simultaneous candidates on one save. The Japanese-guide-derived character pages say Yumi's May event has no condition, while TenSquare3 specifies Below Rank 4 or Rank 10 (Romance); preserve that condition conflict. The event is independently documented by a second reference family, but this pass did not locate direct May 20 gameplay footage.",
    invitationStages:{trigger:"not_established",receipt:"not_established",acceptance:"not_established",completion:"not_established"}
  },
  {
    date:"2011-05-24",
    characters:["Yosuke","Ai"],
    finding:"separate_candidates_and_followup_gate_documented",
    independentEvidence:[
      {source:"TenSquare3 Optional Events",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses",platformScope:"XBSX-labelled shared Golden reference",claim:"Yosuke has Sequence A on May 24 and Sequence B on May 24 with the explicit condition See Previous Hangout. Ai has a separate May 24 evening hangout with no listed condition."},
      {source:"Privespa April 30–June 4 schedule",url:"https://privespa.org/p4g/story/04300604.html",platformScope:"Persona 4 Golden guide; platform not stated",claim:"May 24 has a free evening in the date-by-date schedule; the page does not enumerate optional hangout candidates."},
      {source:"GameWith May max Social Link chart",url:"https://gamewith.jp/persona4/540849",platformScope:"Persona 4 Golden Japanese guide; platform not stated",claim:"Its selected May 24 route spends the evening reading; this is a route action, not an exhaustive optional-event roster."},
      {source:"TenSquare3 May NG+ walkthrough",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/may-ng-plus-",platformScope:"XBSX-labelled shared Golden reference; NG+ route",claim:"Its selected May 24 route spends the evening with Dojima; this does not prove that Dojima is the only possible evening activity."}
    ],
    conclusion:"Keep Yosuke A, Yosuke B and Ai A as distinct candidate rows. The previous-event gate belongs only to Yosuke B because the source explicitly says See Previous Hangout. The independent daily guides support a free evening slot but do not enumerate every optional scene. The Dojima-only selected route is not an exhaustive roster.",
    invitationStages:{trigger:"not_established",receipt:"not_established",acceptance:"not_established",completion:"not_established"}
  },
  {
    date:"2011-05-27",
    characters:["Yosuke","Yukiko","Ayane_or_Yumi"],
    finding:"route_conditional_sun_scene_cross_checked_with_condition_conflict",
    independentEvidence:[
      {source:"Megami Tensei Wiki, Gameplay: Ayane Matsunaga",url:"https://megatenwiki.com/wiki/Gameplay:Ayane_Matsunaga",platformScope:"Persona 4 Golden mechanics compiled from the Japanese Complete Guide; page notes missing P4G evening dialogue",claim:"Lists Ayane evening hangout dates May 20 and May 27, condition None."},
      {source:"Megami Tensei Wiki, Gameplay: Yumi Ozawa",url:"https://megatenwiki.com/wiki/Gameplay:Yumi_Ozawa",platformScope:"Persona 4 Golden mechanics compiled from the Japanese Complete Guide; page notes missing P4G evening dialogue",claim:"Lists Yumi evening hangout dates May 20 and May 27, condition None."},
      {source:"TenSquare3 Optional Events",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses",platformScope:"XBSX-labelled shared Golden reference",claim:"Lists Ayane Music and Yumi Drama route evening candidates; Yumi's table gives Below Rank 4 or Rank 10 (Romance). Yosuke and Yukiko have follow-up sequences explicitly gated by See Previous Hangout."},
      {source:"TenSquare3 May NG+ walkthrough",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/may-ng-plus-",platformScope:"XBSX-labelled shared Golden reference; NG+ route",claim:"The selected route spends May 27 evening with Yumi in the South Shopping District."},
      {source:"Privespa April 30–June 4 schedule",url:"https://privespa.org/p4g/story/04300604.html",platformScope:"Persona 4 Golden guide; platform not stated",claim:"May 27 has a free evening in its daily schedule; it does not provide an exhaustive optional hangout roster."}
    ],
    conclusion:"The Sun Day marker is ordinary Social Link availability, not a negative finding for evening hangouts. May 27 Yumi is shown in a selected route; Ayane remains the mutually exclusive Music Club alternative. The Yumi rank/romance condition conflict remains as on May 20. Preserve Yosuke/Yukiko follow-up requirements only on their B sequences; the ordinary night roster does not prove universal availability or absence.",
    invitationStages:{trigger:"not_established",receipt:"not_established",acceptance:"not_established",completion:"selected_route_yumi_action_documented"}
  }
];

if (typeof module !== "undefined") module.exports = { earlyHangoutDiscrepancyFollowup };
