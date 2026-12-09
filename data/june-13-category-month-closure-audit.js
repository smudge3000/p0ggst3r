// INABA LOG — June 2011 13-category month closure audit.
// Research-only metadata. This file does not alter the application, player save,
// localStorage schema, PR #87, deployment, or the full-game aggregate.
const june2011Dates=Array.from({length:30},(_,i)=>`2011-06-${String(i+1).padStart(2,"0")}`);
const june2011CategoryKeys=[
 "studyActivities","eveningHangouts","phoneInvitations","dayOffInvites",
 "invitationTriggers","optionalOutings","missables","classroomCooking",
 "books","fusionForecast","walkthroughReferences","shopStock","jobShifts"
];
const june2011DateCategoryReview=june2011Dates.map(date=>({
 date,reviewedCategories:june2011CategoryKeys,reviewedCellCount:13,
 reviewState:"reviewed_source_scope_route_and_applicability"
}));
const june2011MonthClosureAudit={
 scope:{
  month:"2011-06",targetPlatform:"North American Nintendo Switch Persona 4 Golden",
  reviewedDates:june2011Dates,reviewedCategoryKeys:june2011CategoryKeys,
  reviewedDateCount:30,reviewedDateCategoryCells:390,
  routeInclusiveDates:june2011Dates,routeInclusiveDateCategoryCells:390,
  fixedSkippedDates:[],notApplicableDateCategoryCells:0,
  status:"closed_with_documented_evidence_limitations",
  applicableNotResearchedCells:0,
  existingCandidateMatrixStatusTotals:{
   not_researched:0,indexed_unverified:29,verified_no_entry:265,
   source_conflict:19,source_cross_checked:35,conditional:39,save_dependent:3
  },
  aggregateChanged:false,
  coverageLedgerChanged:false,
  playerSaveOrApplicationChanged:false,
  pr87Modified:false,deployed:false,
  spoilerBoundary:"Optional hangouts and outings are metadata-only. No scene content, dialogue, actions, character reactions, or narrative outcomes are included."
 },
 dateCategoryReview:june2011DateCategoryReview,
 categories:{
  studyActivities:{
   reviewedDates:june2011Dates,status:"source_scoped_study_marker_review_complete",
   detail:"The June Golden Calendar availability matrix has no Study marker in its June 1–30 per-link schedule. This closes the special indexed Study-activity category for the consulted calendar source only; it does not mean ordinary solo study is impossible on otherwise available evenings. Ordinary desk/library study is distinct from character-specific Study markers.",
   sources:["Megami Tensei Wiki Golden Calendar (Japanese guidebook-derived; June availability matrix)","GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled supplementary index)"]
  },
  eveningHangouts:{
   reviewedDates:june2011Dates,sourceCrossCheckedDates:["2011-06-01","2011-06-05","2011-06-06","2011-06-07","2011-06-10","2011-06-12","2011-06-15"],
   sourceConflictDates:["2011-06-13","2011-06-16","2011-06-20","2011-06-24","2011-06-26","2011-06-27","2011-06-28","2011-06-29","2011-06-30"],
   sourceScopedNoEntryDates:june2011Dates.filter(d=>!["2011-06-01","2011-06-05","2011-06-06","2011-06-07","2011-06-10","2011-06-12","2011-06-15","2011-06-13","2011-06-16","2011-06-20","2011-06-24","2011-06-26","2011-06-27","2011-06-28","2011-06-29","2011-06-30"].includes(d)),
   status:"per_link_candidates_and_index_disagreements_recorded_metadata_only",
   detail:"The Social Activities Breakdown lists June 1, 5, 6, 7, 10, 12 and 15. The per-link Optional Events index adds candidates on June 13, 16, 20, 24, 26, 27, 28, 29 and 30, which the separate breakdown omits. Other June dates are absent from both consulted indexes. These are XBSX-labelled shared Golden references, not direct Switch confirmation. Candidate, prerequisite, rank and route conditions remain explicit; no hangout content is reproduced.",
   sources:["GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled supplementary index)","GameFAQs TenSquare3 Social Links - Optional Events (XBSX-labelled supplementary index)"]
  },
  phoneInvitations:{
   reviewedDates:june2011Dates,conflictDates:["2011-06-11","2011-06-12"],
   sourceScopedNoEntryDates:june2011Dates.filter(d=>d!=="2011-06-11"&&d!=="2011-06-12"),
   status:"one_invitation_trigger_timing_conflict_preserved",
   detail:"Zoel's chronological Vita walkthrough places Yukiko's call at home on June 11; the Golden Calendar marks Phone 1 on June 12. The June 12 outing is not moved onto the call date. The remaining dates have no special phone-invitation trigger listed in the consulted June sources. Ordinary phone calls and regular Social Link events are outside this category.",
   sources:["Zoel GameFAQs chronological walkthrough (Vita guide)","Megami Tensei Wiki Golden Calendar","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)"]
  },
  dayOffInvites:{
   reviewedDates:june2011Dates,sourceScopedNoEntryDates:june2011Dates,
   status:"no_june_day_off_invite_rows_in_consulted_complete_index",
   detail:"The complete consulted Social Activities Breakdown has no June Day Off Invite entry; its indexed sequence moves from May 25 to July 2. This is a source-scoped no-entry, not proof that no unindexed or save-specific event could ever occur.",
   sources:["GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled supplementary index)"]
  },
  invitationTriggers:{
   reviewedDates:june2011Dates,conflictDates:["2011-06-11"],saveDependentDates:["2011-06-12"],
   status:"trigger_receipt_acceptance_and_resulting_availability_separated",
   detail:"June 11 is the disputed Yukiko phone-trigger date (Zoel) versus June 12 (Golden Calendar Phone 1). June 12 is separately save-dependent: the outing requires that the call was received and accepted. No trigger, receipt, acceptance or availability state is inferred from another stage.",
   sources:["Zoel GameFAQs chronological walkthrough (Vita guide)","Megami Tensei Wiki Golden Calendar","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)"]
  },
  optionalOutings:{
   reviewedDates:june2011Dates,saveDependentDates:["2011-06-12"],
   sourceScopedNoEntryDates:june2011Dates.filter(d=>d!=="2011-06-12"),
   status:"one_conditional_phone_invitation_outing_indexed",
   detail:"Yukiko's June 12 outing is available only after receiving and accepting the prior phone invitation. The trigger date remains disputed. This is not a special Day Off Invite and is not an ordinary daytime or evening Social Link meeting. No separate optional outing is indexed on the other June dates in the consulted sources.",
   sources:["Zoel GameFAQs chronological walkthrough (Vita guide)","Megami Tensei Wiki Golden Calendar","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)"]
  },
  missables:{
   reviewedDates:june2011Dates,conditionalDates:["2011-06-04","2011-06-17"],
   indexedUnverifiedDates:["2011-06-11"],saveDependentDates:["2011-06-12"],
   status:"deadline_stat_gates_and_save_dependent_invitation_documented",
   detail:"June 4 is the conditional Kanji rescue deadline (no longer actionable if already rescued). June 11 retains the disputed Yukiko phone trigger; June 12's outing depends on receipt and acceptance. June 17 campout choices have separate Courage Rank 4 and Expression Rank 3 gates; wording differs between the PS4-listed/Vita-body Zoel guide and the Switch-listed GameFAQs guide. The campout is fixed, but the options are conditional. Other dates have no separate missable deadline or one-time interaction listed in the reviewed sources.",
   sources:["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden Calendar","GameFAQs TenSquare3 June walkthrough (XBSX-labelled)","GameFAQs RagingTasmanian walkthrough (Switch-listed; body identifies Vita)","Zoel GameFAQs walkthrough (PS4-listed; body identifies Vita)"]
  },
  classroomCooking:{
   reviewedDates:june2011Dates,positiveDates:["2011-06-08","2011-06-12","2011-06-13","2011-06-15","2011-06-20","2011-06-27","2011-06-29","2011-06-30"],
   sourceScopedNoEntryDates:june2011Dates.filter(d=>!["2011-06-08","2011-06-12","2011-06-13","2011-06-15","2011-06-20","2011-06-27","2011-06-29","2011-06-30"].includes(d)),
   status:"eight_classroom_or_cooking_dates_reconciled",
   detail:"Positive dates include the June 8 classroom answer, June 12 potato salad, June 13 classroom answer, June 15 classroom answer, June 20 classroom answer, June 27 classroom answer, June 29 hamburger preparation and June 30 classroom answer. June 17–18 campout choices and other optional interactions are not misclassified as classroom/cooking answers. Use canonical answer/cooking records for exact answer payloads and prerequisites.",
   sources:["Megami Tensei Wiki Golden Calendar (Points and Stats / June schedule)","SAMURAI GAMERS June walkthrough","GameFAQs TenSquare3 June walkthrough (XBSX-labelled supplementary route)"]
  },
  books:{
   reviewedDates:june2011Dates,acquisitionDates:["2011-06-11","2011-06-28"],
   sourceScopedNoEntryDates:june2011Dates.filter(d=>d!=="2011-06-11"&&d!=="2011-06-28"),
   status:"two_dated_bookstore_restock_dates_cross_checked",
   detail:"June 11 Yomenaido stock: Forever Macho, 100 Ghost Stories and Catching Bugs. June 28: Short on Cash and Expert Fishing. The June 11 Forever Macho date is Golden-specific; the older June 1 claim applies to original Persona 4. Reading sessions and quest/outing book rewards are separate from dated bookstore acquisitions.",
   sources:["TenSquare3 Books guide (XBSX-labelled supplementary index)","GameFAQs Activities guide (Vita)","Megami Tensei Wiki Golden Calendar","Megami Tensei Wiki Forever Macho item page"]
  },
  fusionForecast:{
   reviewedDates:june2011Dates,positiveDates:["2011-06-02","2011-06-03","2011-06-04","2011-06-07","2011-06-09","2011-06-10","2011-06-12","2011-06-13","2011-06-14","2011-06-21","2011-06-24","2011-06-27","2011-06-28","2011-06-30"],
   sourceConflictDates:["2011-06-27"],
   sourceScopedNoEntryDates:["2011-06-01","2011-06-05","2011-06-06","2011-06-08","2011-06-11","2011-06-15","2011-06-16","2011-06-17","2011-06-18","2011-06-19","2011-06-20","2011-06-22","2011-06-23","2011-06-25","2011-06-26","2011-06-29"],
   status:"forecast_dates_checked_with_one_irreducible_arcana_conflict",
   detail:"The Golden Calendar and SAMURAI GAMERS disagree on June 27: Jester versus Hunger Arcana. The Golden Calendar and Zoel agree on Jester, so it is the better-supported candidate, not direct Switch verification. The other positive forecast dates and source-scoped no-entry dates are recorded in the canonical forecast audit. Check the in-game Velvet Room forecast before relying on the disputed Arcana.",
   sources:["Megami Tensei Wiki Golden Calendar","SAMURAI GAMERS June walkthrough","Zoel GameFAQs chronological walkthrough (Vita guide)","GameFAQs TenSquare3 Daily Fusion Forecast (XBSX-labelled supplementary index)"]
  },
  walkthroughReferences:{
   reviewedDates:june2011Dates,indexedUnverifiedDates:27,sourceConflictDates:["2011-06-11","2011-06-12","2011-06-27"],
   status:"all_30_date_sections_investigated_27_indexed_unverified_3_conflicts",
   detail:"All 30 Neoseeker June daily sections were investigated through indexed date-specific excerpts and existing datebook candidate arrays. Direct page retrieval remains blocked (HTTP 403), so 27 candidate rosters remain indexed/unverified rather than verified. June 11/12 retain the phone-trigger timing conflict; June 27 retains the Jester/Hunger forecast conflict. GameFAQs TenSquare3's June route provides selected route-level comparisons, not an exhaustive NPC roster. Zoel is Vita evidence; the Golden Calendar is Japanese-guidebook-derived. No direct North American Switch gameplay capture is claimed.",
   sources:["Neoseeker June walkthrough (indexed excerpts; direct retrieval blocked)","GameFAQs TenSquare3 June walkthrough (XBSX-labelled supplementary route)","Zoel GameFAQs walkthrough (Vita guide)","Megami Tensei Wiki Golden Calendar","SAMURAI GAMERS June walkthrough"]
  },
  shopStock:{
   reviewedDates:june2011Dates,positiveOrConditionalDates:["2011-06-05","2011-06-06","2011-06-07","2011-06-10","2011-06-11","2011-06-12","2011-06-13","2011-06-14","2011-06-19","2011-06-20","2011-06-21","2011-06-26","2011-06-27","2011-06-28"],
   status:"dated_offers_and_stock_conflicts_localized",
   detail:"The canonical audit retains June 6 Shiroku Pub itemization as indexed/unverified and June 10 as a cross-checked restock date with unresolved item-level inventory. June 11/19 Croco Fur Agent Set/Agent Suit, Tsukesage and Cleaning Uniform dates/prerequisites remain platform/source conflicts. June 26 TV Shopping remains ¥3,980 / Purifying Salt versus ¥3,900 / Purifying Salt, with ¥3,980 better supported. June 5/12/19/26 Tanaka offers and their Sunday–Tuesday continuation windows are distinct from new inventory. June 28 bookstore stock is recorded separately. No purchase or acquisition is inferred.",
   sources:["Megami Tensei Wiki Golden Calendar","GameFAQs TenSquare3 June walkthrough and Costumes/Tanaka guides (XBSX-labelled supplementary)","GameFAQs Activities and Item List (Vita)","SAMURAI GAMERS June walkthrough","GameWith Japanese P4G June schedule","Game8 Japanese P4G June schedule"]
  },
  jobShifts:{
   reviewedDates:june2011Dates,positiveCandidateDates:june2011Dates,
   status:"all_30_date_rows_conditional_on_job_and_slot_state",
   detail:"Daycare: Monday/Friday/Saturday afternoons, good weather only. Hospital Janitor: Wednesday/Thursday/Friday evenings, Diligence Rank 3. Tutor: Tuesday/Thursday/Saturday evenings, Understanding Rank 5. Pub Dishwasher: any evening from May 25, but its Understanding gate and pay are disputed across sources. June datebook shift candidates are filtered by weekday, weather, story-occupied slots and date-specific route notes. Applying/accepting a job, meeting its stat gate, having permission to leave home, receiving a usable slot, completing a shift and activating a Social Link are separate states. June 25 Tutor remains conditional on deferring the Rise-dungeon clear; the rescue follow-up occupies the evening if cleared that day.",
   sources:["Quest Compendium Part-Time Jobs (cross-source reference)","RPG Site Part-Time Jobs guide","Megami Tensei Wiki Part-Time Jobs","GameFAQs TenSquare3 June walkthrough (XBSX-labelled supplementary route)","Megami Tensei Wiki Golden Calendar"]
  }
 },
 ordinarySocialLinkCandidateReconciliation:{
  reviewedDates:june2011Dates,
  primaryCandidateSource:"Neoseeker June date-specific day/night candidate sections (indexed excerpts; direct page retrieval blocked)",
  comparators:["GameFAQs TenSquare3 June route (XBSX-labelled supplementary)","Zoel chronological walkthrough (Vita)","Megami Tensei Wiki Golden Calendar (Japanese-guidebook-derived)","SAMURAI GAMERS June walkthrough"],
  routeAlternatives:{strength:["Kou / Basketball","Daisuke / Soccer"],sun:["Ayane / Music","Yumi / Drama"]},
  status:"candidate_and_route_metadata_reconciled_with_roster_confidence_limit",
  detail:"Daytime and nighttime candidates remain separate; ordinary rank-up candidates are not evening hangouts. Club routes are alternatives, not simultaneous candidates. Job-linked Eri/Sayoko/Shu, rank-gated Ai, Naoki's multi-contact introduction, Adachi's rank-dependent time slot, and dungeon-clear-dependent Varies entries retain their own conditions. The selected-route comparators do not exhaustively verify every possible Switch appearance; Neoseeker's 27 rows remain indexed/unverified."
 },
 closureLimitations:[
  "No direct in-game North American Nintendo Switch capture was available for the full 30-day candidate roster.",
  "Neoseeker June page direct retrieval was blocked; indexed excerpts support date headings/candidates but not direct source inspection.",
  "TenSquare3 GameFAQs resources are XBSX-labelled supplementary shared-Golden references; Zoel is Vita evidence; some other guides are PS4/PC or Japanese-guidebook-derived.",
  "The June 11/12 Yukiko phone-trigger date, June 27 Jester/Hunger fusion forecast, June 11/19 Croco Fur item timing/prerequisites, June 26 Tanaka price/label, June 6/10 Pub item-level inventory and Pub Dishwasher gate/pay remain documented conflicts or evidence limitations.",
  "The Golden Calendar itself warns that its Japanese guidebook-derived dates may contain errors and that jobs and dungeon-clear state affect availability.",
  "Guide omissions and blank availability cells are source-scoped only; they do not prove universal unavailability."
 ],
 itemAcquisitionReconciliation:{
  records:[
   {date:"2011-06-07_onward",item:"Iron Plate",state:"conditional optional-boss reward: Intolerant Officer becomes available after June 7; defeat it in Steamy Bathhouse and examine the stage. The item is not a one-day missable and requires the dungeon to have been cleared and revisited"},
   {date:"2011-06-11",item:"Forever Macho, 100 Ghost Stories, Catching Bugs",state:"dated Yomenaido stock; stock availability is not a purchase record"},
   {date:"2011-06-13",item:"Summer Yaso Outfit, Summer Clothes, Gag Summer Outfit",state:"date-specific summer clothing availability; distinct from Croco Fur stock and not proof of purchase"},
   {date:"2011-06-19",item:"Cool Trunks, Summer Trunks, Striped Bikini, Trim Bikini, Cleaning Uniform and Agent Set",state:"Croco Fur item/date/gate evidence is platform/source-dependent; retain the June 11/19 discrepancy and job prerequisite for Cleaning Uniform"},
   {date:"2011-06-21",item:"Kingpin Duster",state:"conditional Fox reward from this date onward after first obtaining the Kung Fu Costume; June 21 is a good-mood Fox date. Later good-mood dates remain usable if not collected"},
   {date:"2011-06-25",item:"Wall Paprika and Barrier Corn seeds",state:"new seed stock; purchase, planting and harvest are distinct; each seed type has its own grow duration and yield"},
   {date:"2011-06-28",item:"Short on Cash and Expert Fishing",state:"dated Yomenaido stock; availability does not record purchase or reading completion"}
  ],
  itemLevelShopLimits:[
   {date:"2011-06-06",state:"five Pub exchange weapons are itemized by one source; retain indexed/unverified confidence"},
   {date:"2011-06-10",state:"Pub restock date is cross-checked but item-level additions are not itemized in the date-specific sources"},
   {date:"2011-06-11_to_2011-06-19",state:"Agent Set/Agent Suit, Tsukesage, Cleaning Uniform and other Croco Fur date/prerequisite claims remain source/platform conflicts"},
   {date:"2011-06-26",state:"Tanaka price and salt label remain disputed: ¥3,980 is better supported; Vita list spells the item Purified Salt while other sources say Purifying Salt"}
  ],
  status:"dated_item_and_acquisition_opportunities_reconciled_without_inventing_purchase_or_receipt",
  detail:"Quest rewards and item definitions remain in their existing canonical quest/item owners. This month audit records date, prerequisite and acquisition-state distinctions only; it does not duplicate the full item catalogue or assert that the player acquired anything."
 },
 nextEligibleMonth:"2011-07",
 julyResearchStarted:false
};
