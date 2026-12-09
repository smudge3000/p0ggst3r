// INABA LOG — October 2011 Tanaka, book-stock and optional-activity metadata follow-up.
// Research-only supplement. No hangout scene, dialogue, character action or narrative outcome is stored.
// Does not change calendar-coverage-audit.js classifications or aggregate totals.
const octoberShopBookOptionalMetadataFollowup = {
  scope:{
    dates:["2011-10-01","2011-10-31"],
    status:"partial_item_level_shop_and_optional_metadata_crosscheck",
    categories:["shopStock","tanakaTvShopping","bookstoreStock","bookAcquisition","bookReadingSessions","studyActivities","phoneInvitationStates","optionalEveningActivityMetadata"],
    changesCoverageLedger:false,
    spoilerBoundary:"Optional activities and invitations are metadata-only; no scene or narrative content is included."
  },
  sources:{
    tenSquareTanaka:{
      title:"TenSquare3 — Tanaka's Amazing Commodities",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities",
      section:"October offer table, lines 298–327",
      platform:"XBSX-labelled shared Golden guide, not direct Switch capture",
      access:"direct"
    },
    megatenTanaka:{
      title:"Megami Tensei Wiki — Tanaka's Amazing Commodities",
      url:"https://megatenwiki.com/wiki/Tanaka%27s_Shady_Commodities",
      section:"Persona 4 Golden mechanics and offer table, lines 70–82",
      platform:"Persona 4 Golden community reference",
      access:"direct",
      limitation:"The current Golden offer table lists October 2, 9, 16 and 23 but omits October 30."
    },
    tenSquareBooks:{
      title:"TenSquare3 — Persona 4 Golden Books",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books",
      section:"Date Order and Sofa Order, lines 214–260",
      platform:"XBSX-labelled shared Golden guide, not direct Switch capture",
      access:"direct"
    },
    catchingBugsWiki:{
      title:"Megami Tensei Wiki — Catching Bugs",
      url:"https://www.megatenwiki.com/wiki/Catching_Bugs",
      section:"Golden profile, effect and obtaining",
      platform:"Persona 4 Golden item reference",
      access:"direct"
    },
    optionalEvents:{
      title:"TenSquare3 — Social Links: Optional Events, Base Values and Responses",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses",
      section:"Magician October rows lines 318–340; Priestess October rows lines 512–538",
      platform:"XBSX-labelled shared Golden guide, not direct Switch capture",
      access:"direct",
      limitation:"Tables record selected guide event dates and conditions; they do not establish every save's eligibility or a complete Switch roster."
    },
    octoberWalkthrough:{
      title:"TenSquare3 — October walkthrough",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/october",
      section:"October 2 lines 211–227; October 12 lines 442–465; October 13 lines 476–515",
      platform:"XBSX-labelled shared Golden guide, not direct Switch capture",
      access:"direct"
    },
    neoseeker:{
      title:"Neoseeker — Persona 4 Golden October",
      url:"https://www.neoseeker.com/p4golden/October",
      section:"October 13 indexed excerpt",
      platform:"Golden guide, platform unspecified",
      access:"search-indexed only",
      limitation:"Direct page retrieval unavailable; use only for corroborating indexed excerpt claims."
    }
  },
  tanakaBroadcasts:[
    {date:"2011-10-02",combo1:{items:["Peach Battlesuit x1","Wasabi Jelly x2"],price:"¥29,800"},combo2:{items:["Red Goldfish x10"],itemLabelVariants:[{item:"Bread Crumbs x10",sources:["TenSquare3 Tanaka resource table","TenSquare3 October daily route","Neoseeker indexed October 2 excerpt"]},{item:"Bait x10",sources:["Megami Tensei Wiki Tanaka Golden table"]}],price:"¥9,800",itemLabelConflict:"The same second bundle item is named Bread Crumbs in both TenSquare3 tables and the Neoseeker indexed excerpt, but Bait in the Megami Tensei Wiki table. Preserve both labels; do not count both items as included."},sources:["TenSquare3 Tanaka table","Megami Tensei Wiki Tanaka Golden table","TenSquare3 October walkthrough"],purchaseRule:"Only one combo may be selected for this broadcast; Tanaka purchase also yields one Prize Sticker per guide mechanics."},
    {date:"2011-10-09",combo1:{items:["Nice Shoes x1","Wasabi Jelly x2"],price:"¥28,800"},combo2:{items:["Huge Fish x2","Dry Ice x4"],price:"¥19,800"},sources:["TenSquare3 Tanaka table","Megami Tensei Wiki Tanaka Golden table"],purchaseRule:"Only one combo may be selected for this broadcast."},
    {date:"2011-10-16",combo1:{items:["Red Battlesuit x1","Diet Food x2"],price:"¥29,800"},combo2:{items:["Physical Mirror x3","Magic Mirror x3"],price:"¥19,800"},sources:["TenSquare3 Tanaka table","Megami Tensei Wiki Tanaka Golden table"],purchaseRule:"Only one combo may be selected for this broadcast."},
    {date:"2011-10-23",combo1:{items:["Pure Assassin x1","Diet Food x2"],price:"¥29,800"},combo2:{items:["Chest Key x2","Prize Sticker x5"],price:"¥6,800"},sources:["TenSquare3 Tanaka table","Megami Tensei Wiki Tanaka Golden table"],purchaseRule:"Only one combo may be selected for this broadcast."},
    {date:"2011-10-30",combo1:{items:["Ryugu Stone x1","Diet Food x2"],price:"¥14,000"},combo2:{items:["Bead Melon x1","Scapegoat Eggplant x1"],price:"¥9,800"},sources:["TenSquare3 Tanaka table"],status:"single_source_in_currently_accessed_tables",conflict:"The current Megami Tensei Wiki Golden table stops its listed October offers at October 23 and does not corroborate October 30. Retain October 30 as single-source, not cross-checked."}
  ],
  tanakaMechanics:{
    source:"TenSquare3 Tanaka guide lines 184–188",
    facts:["Program offers two combos; only one may be purchased for each broadcast.","Each purchase yields a Prize Sticker.","Three Prize Stickers can be mailed for a random prize from common or rare pools."],
    caveat:"Do not imply both offers can be purchased in one broadcast or that sticker rewards are deterministic."
  },
  bookstoreAndReadingAudit:{
    newStockFinding:"No newly established October 1–31 ordinary-shop stock changes beyond the already-recorded Farewell to Man claims. The TenSquare3 Books date-order table lists Farewell to Man as October 12 at ¥1,200; its Sofa Order table repeats October 12. This reinforces the existing Oct 12 claim but does not resolve the Vita Item List Oct 9 or Golden item page Oct 10 claims.",
    books:[
      {title:"Catching Bugs",chapters:3,price:"¥1,800",storeStartDate:"2011-06-11",effect:"increases bug catch yield",evidence:["TenSquare3 Books date-order/Sofa Order table","Megami Tensei Wiki Catching Bugs item page"],octoberStatus:"The TenSquare3 October selected-route checklist marks it completed on October 7. The item page independently confirms three chapters and June 11 shop availability. The extracted selected-route daybook still exposes only one October 7 reading marker, so the three-chapter session trail remains incomplete; no one-day completion inference."},
      {title:"Farewell to Man",chapters:2,price:"¥1,200",claims:[{date:"2011-10-09",source:"Hurricanehaon Vita Item List"},{date:"2011-10-10",source:"Megami Tensei Wiki Golden item page"},{date:"2011-10-12",source:"TenSquare3 Books Date Order and Sofa Order tables; TenSquare3 October guide and Neoseeker indexed excerpt"}],octoberStatus:"October 12 is now independently repeated in both TenSquare3 Books table orderings and its October guide. Preserve the three-way first-sale/acquisition date conflict; October 12 Yomenaido stock update alone is not proof of first sale."},
      {title:"Who Am I?",chapters:4,acquisition:"Quest 45 reward, September 26",octoberStatus:"Existing October 2–3 selected-route reading/completion remains plausible with Hyperspeed Reading; no new reading session dates established in this batch."},
      {title:"Home Gardening",chapters:3,storeStartDate:"2011-07-15",price:"¥3,600",octoberStatus:"Existing October 9–10 selected-route reading/completion remains plausible with Hyperspeed Reading; no new reading session dates established in this batch."}
    ],
    readingMechanic:"TenSquare3 Books lists Hyperspeed Reading as a three-chapter book that enables two chapters per reading session. It does not make a three-chapter book a one-session completion.",
    unresolved:["Catching Bugs complete chapter-by-chapter reading dates remain unknown.","Farewell to Man first sale date remains October 9/10/12.","No comprehensive October bookstore inventory snapshot was found; absence of a book from the selected route is not proof of no stock update."]
  },
  optionalActivityMetadata:{
    sourceRows:[
      {date:"2011-10-02",category:"phone_call_followup",arcana:["Chariot","Emperor","Lovers"],condition:"TenSquare3 optional-events table conditions this phone-call row on accepting Chie's invitation. Keep the October 1 trigger, receipt, acceptance and October 2 phone follow-up as separate states.",state:"conditional_phone_followup"},
      {date:"2011-10-02",category:"optional_evening_activity_sequence",sequence:"A",candidateDates:["2011-10-02","2011-10-07","2011-10-16","2011-10-21","2011-10-23"],state:"guide_listed_first_stage_candidates"},
      {date:"2011-10-07",category:"optional_evening_activity_sequence",sequence:"B",candidateDates:["2011-10-07","2011-10-16","2011-10-21","2011-10-23"],prerequisite:"See Previous Hangout (Sequence A)",state:"guide_listed_follow_on_candidates"},
      {date:"2011-10-12",category:"study_activity",candidateRoster:["Yukiko","Kanji"],source:"TenSquare3 October daily guide, Oct 12",state:"guide_listed_candidate_activity"},
      {date:"2011-10-13",category:"study_activity",candidateRoster:["Yosuke","Chie"],source:"TenSquare3 optional-events table, Oct 13; Neoseeker indexed Oct 13 excerpt",state:"guide_listed_candidate_activity",conflict:"The October 12 daily guide and October 13 optional-events/Neoseeker records list different study dates and candidate rosters. Preserve both date/roster records; no claim that either is exhaustive."},
      {date:"2011-10-16",category:"phone_call",arcana:["Chariot","Lovers","Magician"],state:"guide_listed_phone_call_row",condition:"The optional-events table lists a 10/16 Phone Call row but does not in this row identify an invitation acceptance condition. Do not equate this with receipt or acceptance of an invitation."},
      {date:"2011-10-16",category:"optional_evening_activity_sequence",sequence:"A_then_B",prerequisite:"Sequence A; Sequence B is explicitly marked See Previous Hangout",state:"guide_listed_follow_on_candidate"},
      {date:"2011-10-21",category:"optional_evening_activity_sequence",sequence:"A_then_B",prerequisite:"Sequence A and prior sequence completion for B",state:"guide_listed_follow_on_candidate"},
      {date:"2011-10-23",category:"optional_evening_activity_sequence",sequence:"A_then_B",prerequisite:"Sequence A and prior sequence completion for B",state:"guide_listed_follow_on_candidate"}
    ],
    boundary:"This metadata describes guide-listed dates and sequence dependencies only. It does not assert that a phone message was received, that an invitation was accepted, that the activity appeared in a given save, or that it was completed. No event content is recorded."
  },
  ordinaryShopStock:{
    status:"not_reconciled",
    finding:"The sources opened in this batch establish Tanaka's broadcast bundles and book-specific Yomenaido stock dates, but do not provide an October day-by-day ordinary weapon/armor/accessory shop inventory or Shiroku Pub stock history.",
    nextEvidenceNeeded:["Date-stamped shop inventory or direct game observation","Equipment source that explicitly states shop unlock date, restock, price and prerequisite","Separate ordinary shop, pub and bookstore inventories; do not infer stock from acquisition or walkthrough purchase."]
  },
  coverageReconciliation:{
    status:"October remains incomplete",
    noAggregateChange:true,
    baseline:{dateCount:306,categoryCount:13,cellCount:3978,notResearched:1417,indexedUnverified:435,verifiedNoEntry:1504,conditional:166,sourceConflicts:100,saveDependent:12,sourceCrossChecked:344},
    categoriesStillOpen:["full date-by-date 13-category reconciliation","complete ordinary shop stock","Catching Bugs reading-session trail","Farewell to Man first-sale conflict","all Social Link optional rank-up candidates","phone invitation receipt/acceptance state","all scooter/outing candidates","job acceptance and shift confirmation","missables and unique reward inventory","direct North American Switch observations"]
  }
};
if(typeof module!=="undefined") module.exports={octoberShopBookOptionalMetadataFollowup};
