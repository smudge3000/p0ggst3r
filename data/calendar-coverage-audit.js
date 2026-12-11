// INABA LOG — per-date calendar completeness audit.
// Reference-only metadata. Never write this data into the player's save.
// An empty/missing source field is NOT evidence that an activity is unavailable.
const calendarCoverageSourceLabels = {
  goldenCalendar: "Megami Tensei Wiki Golden calendar",
  samuraiApril: "SAMURAI GAMERS Persona 4 Golden April walkthrough",
  samuraiMay: "SAMURAI GAMERS Persona 4 Golden May walkthrough",
  neoseekerApril: "Neoseeker Persona 4 Golden April walkthrough (indexed excerpts; direct page retrieval blocked)",
  neoseekerMay: "Neoseeker Persona 4 Golden May walkthrough (indexed excerpts; direct page retrieval blocked)",
  gamefaqsApril: "TenSquare3 Persona 4 Golden April walkthrough (XBSX-labelled shared Golden reference)",
  answers: "RPG Site, Push Square, GameFAQs and PC Gamer Persona 4 Golden school/exam answer references",
  switchParity: "SlashGear Persona 4 Golden Switch-port comparison (broad parity only)",
  samuraiMay: "SAMURAI GAMERS May walkthrough",
  samuraiJune: "SAMURAI GAMERS June walkthrough",
  neoseekerMay: "Neoseeker May walkthrough (indexed excerpts; direct page retrieval blocked)",
  neoseekerMaxGuide: "Neoseeker Persona 4 Golden Max Social Link Guide (indexed excerpt; direct page retrieval blocked)",
  neoseekerJune: "Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)",
  samuraiJuly: "SAMURAI GAMERS July walkthrough",
  samuraiAugust: "SAMURAI GAMERS Persona 4 Golden August walkthrough",
  neoseekerJuly: "Neoseeker July walkthrough",
  tenSquareJulyXbsx: "GameFAQs TenSquare3 July walkthrough (XBSX heading; shared Golden reference only)",
  tenSquareTanakaXbsx: "GameFAQs TenSquare3 Tanaka’s Amazing Commodities guide (XBSX heading; shared Golden reference only)",
  twinfiniteBooks: "Twinfinite Persona 4 Golden all-books guide",
  zoelJulyVita: "Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only)",
  neoseekerAugust: "Neoseeker August walkthrough",
  neoseekerSeptember: "Neoseeker September walkthrough",
  neoseekerOctober: "Neoseeker October walkthrough",
  neoseekerNovember: "Neoseeker November walkthrough",
  zoel: "Zoel/GameFAQs chronological walkthrough",
  zoelWalkthrough: "Zoel/GameFAQs Persona 4 Golden chronological walkthrough (Vita guide; supplementary only)",
  socialActivities: "TenSquare3 Social Activities Breakdown (XBSX guide; one route example)",
  tenSquareDayOffInvites: "TenSquare3 Social Activities Breakdown (XBSX guide; day-off invitation index)",
  goldenCalendarDayOffInvites: "Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Special Invite markers)",
  steamSocialLinkSchedule: "HayateButler Steam Community Complete Social Link Schedule (removed Steam community page; supplementary only)",
  goldenCalendarEveningHangouts: "Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; date-specific evening availability and Shopping District context)",
  tenSquareBooks: "TenSquare3 Books guide (XBSX heading; shared Golden reference only)",
  tanakaCommodities: "Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)",
  tenSquareCostumes: "TenSquare3 Costumes guide",
  keyDates: "Key-date reference",
  gamefaqs: "Zoel/GameFAQs chronological walkthrough",
  gamefaqsItems: "GameFAQs Item List",
  megatenForeverMacho: "Megami Tensei Wiki Forever Macho item page",
  questGuide: "Quest guide",
  gamefaqsActivities: "GameFAQs Activities guide",
  itemsReference: "Items reference",
  tenSquareFusionSwitch: "TenSquare3 Daily Fusion Forecast (GameFAQs Switch listing; guide heading says XBSX)",
  personaEnglishName: "Persona 4 Golden English Persona-name reference",
  switchPortParity: "SlashGear Persona 4 Golden Switch port comparison (broad parity only)",
  rpgSiteAnswers: "RPG Site Persona 4 Golden school and exam answers",
  rpgSiteQuests: "RPG Site Persona 4 Golden Quests guide",
  megatenTanakaGolden: "Megami Tensei Wiki Tanaka's Amazing Commodities Golden offers",
  megatenCrocoFur: "Megami Tensei Wiki Croco Fur Golden costume stock",
  "megaten-part-time-jobs": "Megami Tensei Wiki Persona 4 Golden part-time jobs",

  pushSquareAnswers: "Push Square Persona 4 Golden school and exam answers",
  pcGamerAnswers: "PC Gamer Persona 4 Golden classroom answers",
  gameRivAnswers: "GameRiv Persona 4 Golden classroom answers",
  gamefaqsVitaAnswers: "GameFAQs Persona 4 Golden School Questions guide (Vita)",
  gamefaqsActivitiesVita: "GameFAQs Persona 4 Golden Activities guide (Vita)",
  megatenShirokuGolden: "Megami Tensei Wiki Shiroku Store / Pub Golden-specific stock and exchange tables",
  hxchectorApril: "hXcHector Persona 4 Golden April walkthrough (supplementary walkthrough; item handoff and April 19 Shiroku sequence)",
  fandomShirokuGolden: "Megami Tensei Wiki Fandom Shiroku Store article (supplementary Pub access and earliest-jewel timing claim)",
  megatenYomenaidoGolden: "Megami Tensei Wiki Yomenaido Bookstore Golden-specific book stock table",
  tenSquare3LunchXbsx: "TenSquare3 GameFAQs boxed-lunch guide (XBSX heading)",
  megatenCooking: "Megami Tensei Wiki Persona 4 Golden Cooking list",
  ludoJuly: "Ludo.guide Persona 4 Golden July walkthrough (community-verified; July 1–16)",
  tenSquareOptionalEvents: "TenSquare3 Optional Events guide (XBSX heading; shared P4G reference only)",
  tenSquareMoviesAndDollsXbsx: "TenSquare3 Movies & Dolls guide (XBSX heading; shared P4G reference only)",
  gamefaqsCostumeSetsVita: "GameFAQs Persona 4 Golden Costume Sets guide (Vita-labelled; supplementary)",
  megatenPyroJackDoll: "Megami Tensei Wiki Pyro Jack Doll item page",
  megatenQuest43: "Megami Tensei Wiki Experiments in Telepathy quest page",
  rpgSiteCostumes: "RPG Site Persona 4 Golden costume and outfit guide",
  gameRivQuests: "GameRiv Persona 4 Golden all side quests guide",
  megatenQuest43: "Megami Tensei Wiki Persona 4 Golden quest reference",
  megatenQuest46: "Megami Tensei Wiki Desk Refurbishing Part 3 quest page",
  gamefaqsPcDollGuide: "GameFAQs Persona 4 Golden walkthrough by Lukaight (PC; supplementary doll-mechanics reference)",
  tenSquareNgPlusJulyXbsx: "TenSquare3 July New Game Plus walkthrough (XBSX heading; route-specific supplementary evidence)",
  steamJulyScheduleGuide: "Steam Community 100% Achievements schedule guide (alternate route; scooter progression reference)",
  steamJulyGuide: "Steam Community Persona 4 Golden achievement walkthrough (community guide)",
  kadfcVita: "KADFC Persona 4 Golden walkthrough (Vita guide)",
  playstationTrophiesPs4: "PlayStationTrophies Persona 4 Golden trophy guide (PS4 reference)",
  gamefaqsSwitchListedVitaGuide: "GameFAQs guide listed under Switch; guide body identifies Vita",
  ps4GameplayJan2026: "SegaJAM Persona 4 Golden PS4 gameplay recording (January 14 and 21 Yukiko Hot Springs scenes; timestamped observation)",
  steamBooks: "Steam Community All Equipment + Books guide",
  hXcHectorBooks: "hXcHector Persona 4 Golden Books guide",
  rpgSiteQuestGuide: "RPG Site Persona 4 Golden Quests guide",
  megatenRefrigerator: "Megami Tensei Wiki (Fandom) Refrigerator page",
  neoseekerFebruary: "Neoseeker Persona 4 Golden February walkthrough (search-indexed excerpt; direct retrieval blocked)",
  neoseekerMarch: "Neoseeker Persona 4 Golden March walkthrough (search-indexed excerpt; direct retrieval blocked)",
  zoelGameFAQsPS4: "Zoel/GameFAQs Golden guide listed under PS4; guide body identifies Vita",
  privespaOctober: "Privespa Japanese Persona 4 Golden October chronology (supplementary; not direct Switch capture)",
  rpgSiteSwitchPort: "RPG Site Persona 4 Golden Switch port review (broad parity only)",
  slashGearSwitchPort: "SlashGear Persona 4 Golden Switch review (broad parity only)",
  gamefaqsDecemberXbsx: "GameFAQs TenSquare3 Persona 4 Golden December walkthrough (XBSX-labelled shared Golden reference)",
  gamefaqsJanuaryXbsx: "GameFAQs TenSquare3 Persona 4 Golden January walkthrough (XBSX-labelled shared Golden reference)",
  gamefaqsSwitchListedVitaGuide: "GameFAQs RagingTasmanian Golden walkthrough listed under Switch; guide body identifies Vita",
  neoseekerDecember: "Neoseeker Persona 4 Golden December walkthrough (indexed excerpts; direct retrieval blocked)",
  gamefaqsFebruaryXbsx: "GameFAQs TenSquare3 Persona 4 Golden February walkthrough (XBSX-labelled shared Golden reference)",
  gamefaqsMarchXbsx: "GameFAQs TenSquare3 Persona 4 Golden March walkthrough (XBSX-labelled shared Golden reference)",
  neoseekerJanuary: "Neoseeker Persona 4 Golden January walkthrough (indexed excerpts; direct retrieval blocked)",
  tenSquareDecemberXbsx: "GameFAQs TenSquare3 December walkthrough (XBSX-labelled shared Golden reference)",
  tenSquareJanuaryXbsx: "GameFAQs TenSquare3 January walkthrough (XBSX-labelled shared Golden reference)",
  tenSquareFebruaryXbsx: "GameFAQs TenSquare3 February walkthrough (XBSX-labelled shared Golden reference)",
  tenSquareMarchXbsx: "GameFAQs TenSquare3 March walkthrough (XBSX-labelled shared Golden reference)",
  tenSquareFusionForecast: "GameFAQs TenSquare3 Daily Fusion Forecast (XBSX-labelled shared Golden reference)",
  tenSquareBooks: "GameFAQs TenSquare3 Books catalogue (XBSX-labelled shared Golden reference)",
  tenSquareTanaka: "GameFAQs TenSquare3 Tanaka's Amazing Commodities dated stock list (XBSX-labelled shared Golden reference)",
  tenSquareAprilXbsx: "GameFAQs TenSquare3 April day-by-day walkthrough (XBSX-labelled shared Golden route example)",
  tenSquareOptionalEvents: "GameFAQs TenSquare3 Social Links Optional Events index (XBSX-labelled shared Golden reference)",
  rpgSiteAdachi: "RPG Site Persona 4 Golden Adachi Social Link availability guide",
  megatenAdachi: "Megami Tensei Wiki Adachi gameplay and date-specific availability reference",
  tenSquareMonthlyWalkthroughXbsx: "GameFAQs TenSquare3 monthly day-by-day walkthrough sections for August–November (XBSX-labelled shared Golden reference)",
  tenSquareSocialActivities: "GameFAQs TenSquare3 Social Activities Breakdown (XBSX-labelled shared Golden reference)",
  questCompendiumBikeRides: "Quest Compendium Persona 4 Golden Bike Rides guide",
  megatenWikiScooters: "Megami Tensei Wiki Scooters mechanics reference",
  ibunrokuCalendar: "ibunroku Persona 4 Golden 732-day calendar (community reference; cross-platform parity not independently captured)",
  questCompendiumDecember: "Quest Compendium December: Magatsu Mandala chapter (23/30 facts checked; supplementary guide)",
  questCompendiumMarie: "Quest Compendium Marie Social Link page (38/40 facts supported; compiled cross-platform reference)",
  questCompendiumJanuary: "Quest Compendium January: Ski Trip chapter",
  questCompendiumFebruary: "Quest Compendium February: Hollow Forest chapter (partially source-checked)",
  questCompendiumMarch: "Quest Compendium March: True Ending chapter",
  questCompendiumJobs: "Quest Compendium Part-Time Jobs reference (job days and stat gates; not fully source-checked)"
};
function calendarCoverageSourceDisplay(sourceId) {
  return calendarCoverageSourceLabels[sourceId] || sourceId;
}
const calendarCoverageCategoryDefinitions = [
  ["studyActivities","Study opportunities","studyActivities"],
  ["eveningHangouts","Optional evening hangouts","eveningHangouts"],
  ["phoneInvitations","Phone invitations","phoneInvitations"],
  ["dayOffInvites","Special day-off invitations","dayOffInvites"],
  ["invitationTriggers","Invitation conditions","invitationTriggers"],
  ["optionalOutings","Other optional outings","optionalOutings"],
  ["missables","Missable reminders","missables"],
  ["classroomCooking","Classroom and cooking answers","answers"],
  ["books","Books","books"],
  ["fusionForecast","Fusion forecasts","fusionForecast"],
  ["walkthroughReferences","Date-specific walkthrough/source references","sources"],
  ["shopStock","Shop stock and TV shopping","shopStock"],
  ["jobShifts","Part-time job shifts","jobShifts"]
];
const juneEveningHangoutCrossCheckedDates = ["2011-06-01","2011-06-05","2011-06-06","2011-06-07","2011-06-10","2011-06-12","2011-06-15"];
const juneEveningHangoutConflictDates = ["2011-06-13","2011-06-16","2011-06-20","2011-06-24","2011-06-26","2011-06-27","2011-06-28","2011-06-29","2011-06-30"];
const juneEveningHangoutSources = ["TenSquare3 Optional Events: Base Values and Responses (XBSX guide)","TenSquare3 Social Activities Breakdown (XBSX guide)"];
const juneEveningHangoutAudit = Object.fromEntries(Array.from({length:30},(_,i)=>{
  const date="2011-06-"+String(i+1).padStart(2,"0");
  const status=juneEveningHangoutCrossCheckedDates.includes(date)?"source_cross_checked":juneEveningHangoutConflictDates.includes(date)?"source_conflict":"verified_no_entry";
  const detail=status==="source_cross_checked"
    ?"Both TenSquare3 indexes list at least one optional evening-hangout candidate for this date. The per-link index may list additional route-specific candidates; see the datebook entries. These are optional, not guaranteed appearances."
    :status==="source_conflict"
      ?"The per-link Optional Events index lists one or more evening-hangout candidates, but the separate Social Activities Breakdown omits this date. Preserve the source-list discrepancy and route/rank/follow-up conditions; do not treat the candidate as guaranteed on Switch."
      :"Neither the per-link Optional Events index nor the Social Activities Breakdown lists a separate optional evening hangout for this date. This is a source-scoped absence only; regular daytime/nighttime Social Link candidates remain separate.";
  return [date,{status,detail,sources:juneEveningHangoutSources}];
}));
const junePhoneInvitationSources=["Zoel Persona 4 Golden Guide and Walkthrough","Megami Tensei Wiki Golden calendar","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)"];
const junePhoneInvitationAudit=Object.fromEntries(Array.from({length:30},(_,i)=>{
  const date="2011-06-"+String(i+1).padStart(2,"0");
  const status=(date==="2011-06-11"||date==="2011-06-12")?"source_conflict":"verified_no_entry";
  const detail=date==="2011-06-11"
    ?"Zoel's chronological walkthrough places Yukiko's phone invitation at home on June 11; the Golden calendar matrix instead marks Phone 1 on June 12. Keep the trigger date disputed and do not move the outing onto the call date."
    :date==="2011-06-12"
      ?"The Golden calendar matrix marks Phone 1 on June 12, while Zoel places the call on June 11. This is the conflicting trigger date; the conditional outing itself is a separate June 12 event."
      :"No special phone-invitation trigger is listed for this date in the reviewed June walkthrough and Social Activities sources. Ordinary phone calls and regular Social Link events are not included in this category.";
  return [date,{status,detail,sources:junePhoneInvitationSources}];
}));
const juneInvitationTriggerAudit=Object.fromEntries(Array.from({length:30},(_,i)=>{
  const date="2011-06-"+String(i+1).padStart(2,"0");
  const status=date==="2011-06-11"?"source_conflict":date==="2011-06-12"?"save_dependent":"verified_no_entry";
  const detail=date==="2011-06-11"
    ?"The invitation trigger is source-disputed: Zoel records the phone call on June 11, while the Golden calendar marks Phone 1 on June 12. Preserve both dates; do not assume a guaranteed call."
    :date==="2011-06-12"
      ?"The outing prerequisite is an accepted June phone invitation. This datebook trigger is save-dependent: the player must have received and accepted the call on the disputed prior date."
      :"No special phone-invitation trigger is listed for this date in the reviewed June sources; do not infer one from ordinary calls or social-link scenes.";
  return [date,{status,detail,sources:junePhoneInvitationSources}];
}));
const juneOptionalOutingAudit=Object.fromEntries(Array.from({length:30},(_,i)=>{
  const date="2011-06-"+String(i+1).padStart(2,"0");
  const status=date==="2011-06-12"?"save_dependent":"verified_no_entry";
  const detail=date==="2011-06-12"
    ?"Yukiko's optional outing is available only if the prior phone invitation was received and accepted. The June 11 versus June 12 call date remains disputed; this outing is separate from regular daytime/evening Social Link candidates and is not a special day-off invite."
    :"No separate optional outing is listed for this date in the reviewed June walkthrough and Social Activities sources. Regular meetings and ordinary hangouts remain separate.";
  return [date,{status,detail,sources:["Zoel Persona 4 Golden Guide and Walkthrough","Megami Tensei Wiki Golden calendar","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)"]}];
}));
const juneMissableSources=["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
const juneMissableAudit=Object.fromEntries(Array.from({length:30},(_,i)=>{
  const date="2011-06-"+String(i+1).padStart(2,"0");
  const special={
    "2011-06-04":{status:"conditional_entry",detail:"Final day to rescue Kanji from Steamy Bathhouse. If Kanji is not rescued by the June 4 deadline, the story reaches a game-over condition. This reminder is conditional on current save progress; if Kanji has already been rescued, no further deadline action is needed.",sources:["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)"]},
    "2011-06-11":{status:"indexed_unverified",detail:"Zoel places the Yukiko phone invitation on June 11, while the Golden calendar matrix marks Phone 1 on June 12. Keep the call timing as a source conflict; the potential June 12 outing depends on accepting the invitation.",sources:["Zoel Persona 4 Golden Guide and Walkthrough","Megami Tensei Wiki Golden calendar","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)"]},
    "2011-06-12":{status:"save_dependent",detail:"Conditional Yukiko outing: only available if the disputed prior phone invitation was received and accepted. Do not treat it as a guaranteed event or a special day-off invite.",sources:["Zoel Persona 4 Golden Guide and Walkthrough","Megami Tensei Wiki Golden calendar","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)"]},
    "2011-06-17":{status:"conditional_entry",detail:"The school campout has two one-time stat-gated choices: “Eat it” requires Courage Rank 4 (Daring) for Chie/Yukiko points; later, “Don't do this” requires Expression Rank 3 (Persuasive) for Expression. The Switch-listed RagingTasmanian guide body identifies Vita; it and other Golden walkthroughs use “Eat it,” while Zoel's PS4-listed/Vita-body guide says “Let's eat.” The campout itself is fixed; the dialogue options are conditional.",sources:["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar","GameFAQs RagingTasmanian walkthrough (Switch-listed; guide body identifies Vita)","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","Zoel GameFAQs walkthrough (PS4-listed; guide body identifies Vita; alternate wording)"]}
  };
  return [date,special[date]||{status:"verified_no_entry",detail:"No separate deadline, missable reward or one-time interaction is listed for this date in the reviewed June walkthrough and missables references."}];
}));
juneMissableAudit["2011-06-08"]={status:"verified_no_entry",detail:"No separate missable deadline or one-time interaction is listed for this date. The optional boss availability is a separate event note, not a missable deadline.",sources:["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"]};
const juneFusionForecastVerifiedNoEntryDates = ["2011-06-01","2011-06-05","2011-06-06","2011-06-08","2011-06-11","2011-06-15","2011-06-16","2011-06-17","2011-06-18","2011-06-19","2011-06-20","2011-06-22","2011-06-23","2011-06-25","2011-06-26","2011-06-29"];
const juneClassroomCookingVerifiedNoEntryDates = ["2011-06-01","2011-06-02","2011-06-03","2011-06-04","2011-06-05","2011-06-06","2011-06-07","2011-06-09","2011-06-10","2011-06-11","2011-06-14","2011-06-16","2011-06-17","2011-06-18","2011-06-19","2011-06-21","2011-06-22","2011-06-23","2011-06-24","2011-06-25","2011-06-26","2011-06-28"];
const juneShopStockAudit = {
  "2011-06-05": "TV Shopping: choose one bundle — Jingi Fundoshi + 2 Slimming Food (¥11,800), or Inaba Trout + Amber Seema (¥2,980). Shiroku Store adds Ointment (¥1,600), Medical Kit (¥3,400), San-zun Tama (¥850), Dry Ice (¥850), Yashichi (¥850) and Tesla Coil (¥850). Published stock only; no purchase is recorded.",
  "2011-06-06": "The Golden calendar marks a June 6 Shiroku Pub update. Megami Tensei Wiki's Equipment table itemizes five June 6 Pub exchanges: Christmas Wreath (8 Magatsu Xandrite + Kaiou Stone), Half-Sized Tatami (5 Fluorite), Bodyboard (5 Lepidolite + 2 Gyosen Stone), Bath Lid (5 Howlite + Ryugu Stone), and Big Cymbal (5 Aurora Quartz + 2 Meguro Stone). This is a single-source itemization, not an independently dated second inventory; keep the category indexed/unverified rather than claiming cross-source confirmation. Check the Pub's exchange list in-game.",
  "2011-06-10": "The Golden calendar, GameWith's Japanese P4G June schedule and Game8's Japanese June schedule all mark June 10 as a Shiroku Pub new-product date. The date marker is cross-checked, but the item-level inventory remains unresolved because the reviewed sources do not itemize the June 10 additions. TenSquare3's XBSX exchange table and Megami Tensei Wiki's general Pub/Equipment lists itemize exchange options but do not date a separate June 10 inventory. Do not infer new weapons from the general gem-trade list or copy the June 6 additions; check the in-game exchange list.",
  "2011-06-11": "Yomenaido Bookstore restock: Forever Macho (¥1,200), 100 Ghost Stories (¥3,400) and Catching Bugs (¥1,800). The Golden-specific item page and TenSquare3 Books confirm Forever Macho on June 11 in P4G; the older GameFAQs Activities table lists June 1, matching original Persona 4. If Okina City is unlocked after the required scooter rides, the Vita GameFAQs checklist lists Agent Suit and Tsukesage on June 11, while TenSquare3's XBSX Costumes table lists Cleaning Uniform (¥14,800) on June 11 after accepting the Hospital Janitor job and moves Agent Set/Tsukesage to June 19. The detailed Vita costume guide says Tsukesage is available as soon as Okina City unlocks, but its detailed Cleaning Uniform entry says the uniform is not in stock until June 19 and requires starting the hospital job and visiting the hospital at least once; its checklist also dates Cleaning Uniform to June 19. The separate GameFAQs Item List likewise dates Cleaning Uniform to June 19 but says to work as Janitor once; keep that as a distinct requirement statement rather than merging it with the Vita guide's start-job/visit requirement. The XBSX table therefore disagrees on both Cleaning Uniform timing and the Agent Set/Tsukesage dates. Keep the exact item names, platform labels, dates and job prerequisite distinctions visible; check actual shop stock in-game. See the Books audit for the resolved game-version distinction.",
  "2011-06-12": "TV Shopping: choose one bundle — Fire Suppressor + 2 Herbal Pill (¥4,980), or Balm of Life + 4 Curse Paper (¥2,980). The offer is a dated guide entry, not a purchase record.",
  "2011-06-19": "TV Shopping: choose one bundle — Power Belt + 2 Herbal Pill (¥4,980), or Huge Fish + 4 Ice Cube (¥9,800). If Okina City is unlocked, TenSquare3's XBSX Costumes table lists Agent Set (¥19,400), Tsukesage (¥19,800), Cool Trunks (¥9,800), Summer Trunks (¥9,800), Striped Bikini (¥24,980) and Trim Bikini (¥24,980) for June 19. The Vita checklist instead lists Agent Suit and Tsukesage on June 11 and Cleaning Uniform on June 19. Its detailed Tsukesage entry says stock is available as soon as Okina City unlocks; its detailed Cleaning Uniform entry says June 19, after the player has started the Hospital Janitor job and visited the hospital at least once; the separate GameFAQs Item List says to work as Janitor once. TenSquare3 instead lists Cleaning Uniform on June 11 after accepting the job. Keep Agent Set/Agent Suit, Tsukesage and Cleaning Uniform timing and prerequisite differences as source conflicts; the other four June 19 clothing entries are listed in the XBSX and Vita sources. Published stock only; no purchase is recorded.",
  "2011-06-26": "TV Shopping: choose one bundle — Myth-like Sword + 2 Herbal Pill (¥9,800), or 2 Purifying Salt + 2 Segaki Rice. The stronger listing is ¥3,980: GameFAQs' XBSX Tanaka guide, GameFAQs' Vita Activities table (spelled “Purified Salt”), and Megami Tensei Wiki list that amount. SAMURAI GAMERS lists ¥3,900 and uses “Purifying Salt.” The Golden calendar confirms the June 26 program date but gives no price. Keep the source conflict visible; ¥3,980 / Purifying Salt is the better-supported candidate, not direct Switch confirmation. Check the in-game offer.",
  "2011-06-28": "Yomenaido Bookstore restock: Short on Cash (¥1,500) and Expert Fishing (¥4,800). Cross-listed in the Golden calendar and GameFAQs book references."
};
Object.assign(juneShopStockAudit,{
  "2011-06-05": juneShopStockAudit["2011-06-05"]+" The same Tanaka offer is broadcast Sunday through Tuesday in Golden; if not yet ordered, it remains the same one-set choice on June 6–7. Only one set can be purchased; this is not a second bundle.",
  "2011-06-06": juneShopStockAudit["2011-06-06"]+" Tanaka's June 5 offer is also scheduled today; if no set has been ordered, the same two bundles remain on the TV program. This is a conditional evening home-TV action, not a new stock set.",
  "2011-06-07": "Tanaka's June 5 offer is scheduled through Tuesday, June 7. If no set has been ordered, choose one of the same June 5 bundles from the home TV; only one set can be purchased. This is a conditional evening action, not a new offer.",
  "2011-06-13": "Tanaka's June 12 offer is scheduled Sunday through Tuesday, June 14. If no set has been ordered, the same two June 12 bundles remain on the home TV today; only one set can be purchased. This is a conditional evening action, not a new offer.",
  "2011-06-14": "Final scheduled day for Tanaka's June 12 offer window. The program is listed through Tuesday, but this date's evening is restricted by the story schedule; do not treat TV access as guaranteed. If possible, order the one chosen set on June 12 or 13.",
  "2011-06-19": juneShopStockAudit["2011-06-19"]+" The same Tanaka offer is scheduled through Tuesday, June 21; only one set can be purchased. June 20 is the less story-constrained continuation opportunity; June 21's investigation evening may restrict access.",
  "2011-06-20": "Tanaka's June 19 offer is scheduled Sunday through Tuesday, June 21. If no set has been ordered, the same two June 19 bundles remain on the home TV today; only one set can be purchased. This is a conditional evening action, not a new offer.",
  "2011-06-21": "Final scheduled day for Tanaka's June 19 offer window. The investigation period makes the evening story-occupied/home-only; do not assume the TV program can be selected. If possible, order the one chosen set on June 19 or 20.",
  "2011-06-26": juneShopStockAudit["2011-06-26"]+" The same Tanaka offer is scheduled through Tuesday, June 28; only one set can be purchased. The June 27–28 entries are continuation reminders, not new bundles.",
  "2011-06-27": "Tanaka's June 26 offer is scheduled Sunday through Tuesday, June 28. If no set has been ordered, the same two June 26 bundles remain on the home TV today; only one set can be purchased. This is a conditional evening action, not a new offer.",
  "2011-06-28": juneShopStockAudit["2011-06-28"]+" Tanaka's June 26 TV Shopping offer is also scheduled through Tuesday, June 28; if no set has been ordered, the same one-set choice remains on the home TV. The bookstore restock is separate from this conditional evening action."
});
const juneShopStockConditionalDates=["2011-06-07","2011-06-13","2011-06-14","2011-06-20","2011-06-21","2011-06-27"];
const juneShopStockVerifiedNoEntryDates=["2011-06-01","2011-06-02","2011-06-03","2011-06-04","2011-06-08","2011-06-09","2011-06-15","2011-06-16","2011-06-17","2011-06-18","2011-06-22","2011-06-23","2011-06-24","2011-06-25","2011-06-29","2011-06-30"];
const juneShopStockStatus=Object.fromEntries(Array.from({length:30},(_,i)=>{
  const date="2011-06-"+String(i+1).padStart(2,"0");
  const status=["2011-06-05","2011-06-10","2011-06-12","2011-06-28"].includes(date)?"source_cross_checked":
    ["2011-06-11","2011-06-19","2011-06-26"].includes(date)?"source_conflict":
    date==="2011-06-06"?"indexed_unverified":
    juneShopStockConditionalDates.includes(date)?"conditional_entry":"verified_no_entry";
  return [date,status];
}));
Object.assign(juneShopStockAudit,Object.fromEntries(juneShopStockVerifiedNoEntryDates.map(date=>[date,"No dated non-bookstore shop-stock change or Tanaka TV Shopping start is listed for this date in the reviewed June Golden calendar and walkthrough sources. Weekly TV Shopping continuation dates are recorded separately as conditional entries; the June 6 and June 10 Shiroku Pub markers and the June 11/19/26 costume conflicts remain separately classified."])));
const juneShopStockSources = {
  "2011-06-05": ["GameFAQs Activities guide","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"],
  "2011-06-06": ["Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Equipment in Persona 4 Golden","Megami Tensei Wiki Shiroku Pub"],
  "2011-06-10": ["Megami Tensei Wiki Golden calendar","GameWith Japanese P4G June schedule","Game8 Japanese June schedule"],
  "2011-06-11": ["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","TenSquare3 Books guide","GameFAQs Activities guide","GameFAQs Item List","GameFAQs Vita Costume Guide (detailed entries)","TenSquare3 XBSX Costumes guide","Megami Tensei Wiki Forever Macho item page","Megami Tensei Wiki Golden calendar"],
  "2011-06-12": ["GameFAQs Activities guide","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"],
   "2011-06-19": ["GameFAQs Activities guide","GameFAQs Item List","GameFAQs Vita Costume Guide (detailed entries)","TenSquare3 XBSX Costumes guide","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"],
  "2011-06-26": ["GameFAQs Activities guide (Vita)","GameFAQs Tanaka guide (XBSX)","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Tanaka's Amazing Commodities"],
  "2011-06-28": ["GameFAQs Activities guide","TenSquare3 Books guide","Megami Tensei Wiki Golden calendar"]
};
const juneTanakaProgramSource="Megami Tensei Wiki Tanaka's Amazing Commodities page";
const juneShopStockNoEntrySources=["Megami Tensei Wiki Golden calendar","GameFAQs Activities guide","SAMURAI GAMERS June walkthrough",juneTanakaProgramSource];
for(const date of juneShopStockVerifiedNoEntryDates)juneShopStockSources[date]=juneShopStockNoEntrySources;
for(const date of juneShopStockConditionalDates)juneShopStockSources[date]=["GameFAQs Activities guide","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar",juneTanakaProgramSource];
for(const date of ["2011-06-05","2011-06-06","2011-06-12","2011-06-19","2011-06-20","2011-06-21","2011-06-26","2011-06-27","2011-06-28"]) {
  juneShopStockSources[date]=[...new Set([...(juneShopStockSources[date]||[]),juneTanakaProgramSource])];
}
// May books audit. Quest 18 is available from May 23 onward, not a May 23 expiry;
// Witch Detective is a separate conditional May 29 outing reward.
const mayBookDateAudit = {
  "2011-05-23": {
    status: "conditional_entry",
    detail: "Quest 18: Book Exchange is available from May 23 onward. Speak to the Avid Reader outside Yomenaido and exchange a Peach Seed for The Gentle Way. May 23 is the quest's availability start, not an expiry; the quest and book reward can be completed later. The book is conditional on completing the quest, not an automatic date-specific pickup. May 20 versus June 1 first-stock dates for the two job-related books are disputed; neither is a May 23 restock.",
    sources: ["RPG Site Persona 4 Golden Quests guide","GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"]
  },
  "2011-05-24": {
    status: "verified_no_entry",
    detail: "No separate date-specific book acquisition is identified. The Gentle Way remains obtainable through Quest 18, which has been available since May 23 and does not expire on May 23. Ordinary at-home reading is not a dated acquisition event.",
    sources: ["RPG Site Persona 4 Golden Quests guide","GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","Megami Tensei Wiki Golden calendar"]
  },
  "2011-05-25": {
    status: "verified_no_entry",
    detail: "No separate date-specific book acquisition is identified. The Gentle Way remains obtainable through the ongoing Quest 18; ordinary at-home reading is not a dated acquisition event.",
    sources: ["RPG Site Persona 4 Golden Quests guide","GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","Megami Tensei Wiki Golden calendar"]
  },
  "2011-05-26": {
    status: "verified_no_entry",
    detail: "No separate date-specific book acquisition is identified. The Gentle Way remains obtainable through the ongoing Quest 18; ordinary at-home reading is not a dated acquisition event.",
    sources: ["RPG Site Persona 4 Golden Quests guide","GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","Megami Tensei Wiki Golden calendar"]
  },
  "2011-05-27": {
    status: "verified_no_entry",
    detail: "No separate date-specific book acquisition is identified. The Gentle Way remains obtainable through the ongoing Quest 18; ordinary at-home reading is not a dated acquisition event.",
    sources: ["RPG Site Persona 4 Golden Quests guide","GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","Megami Tensei Wiki Golden calendar"]
  },
  "2011-05-28": {
    status: "verified_no_entry",
    detail: "No separate date-specific book acquisition is identified. The May 28 Strength phone trigger is separate from the May 29 outing and is not itself a book reward. The Gentle Way remains obtainable through the ongoing Quest 18; ordinary at-home reading is not a dated acquisition event.",
    sources: ["RPG Site Persona 4 Golden Quests guide","GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","Megami Tensei Wiki Golden calendar","Zoel/GameFAQs Persona 4 Golden walkthrough (Vita)"]
  },
  "2011-05-29": {
    status: "save_dependent",
    detail: "Witch Detective is a conditional book reward during the May 29 Strength-club outing. Receive and accept the relevant invitation, meet the Steamy Bathhouse completion prerequisite, and accept the book during the event. Preserve the route conflicts: Kou/Basketball rank wording differs between guides; Daisuke/Soccer has different rank restrictions. hXcHector adds a Kanji-rescue requirement, but the other consulted book guides do not. The Golden Calendar's Kanji-rescue condition belongs to its separate Chariot/Strength Special Invite and must not be transferred to the Witch Detective book reward. This event is not guaranteed for every save.",
    sources: ["Megami Tensei Wiki Golden calendar","GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","hXcHector Persona 4 Golden Books guide","Steam Community All Equipment + Books guide","PlayStationTrophies Persona 4 Golden trophy guide (PS4)"]
  },
  "2011-05-30": {
    status: "verified_no_entry",
    detail: "No separate date-specific book acquisition is identified. The Witch Detective reward belongs to the conditional May 29 outing, while The Gentle Way remains obtainable through the ongoing Quest 18. Ordinary at-home reading and the May 30 fridge interaction are separate categories.",
    sources: ["RPG Site Persona 4 Golden Quests guide","GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","Megami Tensei Wiki Golden calendar"]
  },
  "2011-05-31": {
    status: "verified_no_entry",
    detail: "No separate date-specific book acquisition or bookstore restock is identified. May 20 versus June 1 first stock for English Made Easy and Easy Origami is disputed; no separate May 23–31 restock is established. The Gentle Way remains obtainable through the ongoing Quest 18. June 11 is a separate confirmed restock; the older GameFAQs June 1 Forever Macho entry applies to original Persona 4. Ordinary at-home reading is not a dated acquisition event.",
    sources: ["GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","Megami Tensei Wiki Forever Macho item page","Megami Tensei Wiki Golden calendar"]
  }
};

const mayClassroomCookingAudit = {
  "2011-05-23": { status: "verified_no_entry", detail: "No selectable classroom answer or boxed-lunch preparation is listed for May 23 in the reviewed May daily walkthrough and Golden Calendar. Quest 18 and the fridge ham are separate interactions.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-24": { status: "source_cross_checked", detail: "Sweet & Sour Pork boxed lunch is conditional on Kanji having been rescued and the cooking event being available. Correct preparation: potato starch. Chie and Nagase like this lunch.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)","TenSquare3 Boxed Lunches guide (XBSX)"] },
  "2011-05-25": { status: "verified_no_entry", detail: "No selectable classroom answer or boxed-lunch preparation is listed for May 25 in the reviewed May daily walkthrough and Golden Calendar. The new night-job postings are a separate category.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-26": { status: "source_cross_checked", detail: "Morning classroom answer: Attendance logs. It raises Expression and gives a relationship boost with Yosuke. This is a selectable answer, not merely a routine Knowledge lesson.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-27": { status: "verified_no_entry", detail: "No selectable classroom answer or boxed-lunch preparation is listed for May 27 in the reviewed May daily walkthrough and Golden Calendar.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-28": { status: "verified_no_entry", detail: "No selectable classroom answer or boxed-lunch preparation is listed for May 28 in the reviewed May daily walkthrough and Golden Calendar. The King Frost fusion forecast is a separate category.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-29": { status: "verified_no_entry", detail: "No selectable classroom answer or boxed-lunch preparation is listed for May 29 in the reviewed May daily walkthrough and Golden Calendar. The Strength outing and TV Shopping are separate categories.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-30": { status: "verified_no_entry", detail: "Neoseeker lists a routine Knowledge increase from listening in class, but no selectable classroom answer or boxed-lunch preparation. Keep the stat increase visible in the datebook without misclassifying it as an answer.", sources: ["Neoseeker May walkthrough (indexed excerpt; direct page retrieval blocked)","SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-31": { status: "source_cross_checked", detail: "Yakiniku Bento preparation is conditional on Kanji having been rescued and the cooking event being available. Correct preparation: use soy sauce. Chie and Nagase like this lunch.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)","TenSquare3 Boxed Lunches guide (XBSX)"] }
};
const mayFusionForecastAudit = {
  "2011-05-23": { status: "verified_no_entry", detail: "No May 23 fusion forecast is listed in the reviewed May forecast indexes. Quest 18 is a separate event.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-24": { status: "source_conflict", detail: "Andras must be used as a fusion material. SAMURAI GAMERS describes the effect as learning a Wind skill, while the Golden Calendar specifies Resist Wind. Preserve the difference in effect wording; verify the in-game forecast before relying on the exact skill.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-25": { status: "source_cross_checked", detail: "Fuse a Persona of the Aeon Arcana to receive Agilao as the forecast skill effect.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-26": { status: "verified_no_entry", detail: "No May 26 fusion forecast is listed in the reviewed May forecast indexes. The Attendance logs classroom answer is a separate category.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-27": { status: "verified_no_entry", detail: "No May 27 fusion forecast is listed in the reviewed May forecast indexes.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-28": { status: "source_cross_checked", detail: "Fuse King Frost to receive Growth 1. Both reviewed Golden-specific forecast indexes agree.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-29": { status: "verified_no_entry", detail: "No May 29 fusion forecast is listed in the reviewed May forecast indexes. The day-off outing and TV Shopping are separate categories.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-30": { status: "verified_no_entry", detail: "No May 30 fusion forecast is listed in the reviewed May forecast indexes.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] },
  "2011-05-31": { status: "source_cross_checked", detail: "Use Shiisaa as a fusion material for random stat increases and bonus EXP. Both reviewed Golden-specific forecast indexes list this effect.", sources: ["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived)"] }
};
const mayShopStockAudit = {
  "2011-05-23": {status:"verified_no_entry",detail:"No date-specific shop restock or TV Shopping offer is listed for May 23 in the SAMURAI GAMERS May walkthrough or Golden calendar. The dated May shop updates in the Golden calendar occur earlier in the month, and the Golden-specific Tanaka list begins on May 29. This is a source-scoped no-entry for dated stock changes only; ordinary shop purchases remain possible.",sources:["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)"]},
  "2011-05-24": {status:"verified_no_entry",detail:"No date-specific shop restock or TV Shopping offer is listed for May 24 in the SAMURAI GAMERS May walkthrough or Golden calendar. The Golden-specific Tanaka list has no May 24 offer; its first May offer is May 29. This is a source-scoped no-entry for dated stock changes only; ordinary shop purchases remain possible.",sources:["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)"]},
  "2011-05-25": {status:"verified_no_entry",detail:"No date-specific shop restock or TV Shopping offer is listed for May 25 in the SAMURAI GAMERS May walkthrough or Golden calendar. The Golden-specific Tanaka list has no May 25 offer; its first May offer is May 29. This is a source-scoped no-entry for dated stock changes only; ordinary shop purchases remain possible.",sources:["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)"]},
  "2011-05-26": {status:"verified_no_entry",detail:"No date-specific shop restock or TV Shopping offer is listed for May 26 in the SAMURAI GAMERS May walkthrough or Golden calendar. The Golden-specific Tanaka list has no May 26 offer; its first May offer is May 29. This is a source-scoped no-entry for dated stock changes only; ordinary shop purchases remain possible.",sources:["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)"]},
  "2011-05-27": {status:"verified_no_entry",detail:"No date-specific shop restock or TV Shopping offer is listed for May 27 in the SAMURAI GAMERS May walkthrough or Golden calendar. The Golden-specific Tanaka list has no May 27 offer; its first May offer is May 29. This is a source-scoped no-entry for dated stock changes only; ordinary shop purchases remain possible.",sources:["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)"]},
  "2011-05-28": {status:"verified_no_entry",detail:"No date-specific shop restock or TV Shopping offer is listed for May 28 in the SAMURAI GAMERS May walkthrough or Golden calendar. The Golden-specific Tanaka list has no May 28 offer; its first May offer is May 29. This is a source-scoped no-entry for dated stock changes only; ordinary shop purchases remain possible.",sources:["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)"]},
  "2011-05-29": {status:"source_cross_checked",detail:"Tanaka’s Amazing Commodities airs. Choose one set only: Adios Shoes ×1 + Slimming Food ×2 for ¥5,980, or Medical Kit ×1 + Medicine ×4 for ¥2,980. SAMURAI GAMERS and the Golden-specific Tanaka item list agree on the two offers.",sources:["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)"]},
  "2011-05-30": {status:"conditional_entry",detail:"No new shop restock is dated May 30, but Tanaka’s May 29 Persona 4 Golden program remains available through Tuesday, May 31. If no set has already been ordered, one of the two May 29 bundles can still be purchased today. This is the same time-limited offer window, not a new Monday offer or repeat order; only one set total.",sources:["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)"]},
  "2011-05-31": {status:"conditional_entry",detail:"No new shop restock is dated May 31, but Tanaka’s May 29 Persona 4 Golden program remains available through Tuesday, May 31. This is the final day to purchase one of the two May 29 bundles if no order has already been placed. It is not a new Tuesday offer or repeat order; only one set total.",sources:["SAMURAI GAMERS May walkthrough","Megami Tensei Wiki Golden calendar","Megami Tensei Wiki Tanaka’s Amazing Commodities page (Persona 4 Golden dated offers)"]}
};
const mayEveningHangoutAudit = {
  "2011-05-23": {status:"source_conflict",detail:"TenSquare3’s Social Activities Breakdown lists Daisuke for May 23, while its per-link Optional Events index lists both the Football/Soccer Daisuke route and Basketball Kou route. The Basketball entry gives a below-Rank-4 or above-Rank-6 condition; the Football entry lists no rank gate. Keep the route variants separate and do not present both characters as simultaneously available. This optional hangout is separate from the Neoseeker nighttime Strength candidate. The guides differ in the breadth of their candidate lists; no North American Switch observation is claimed.",sources:["socialActivities","tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-05-24": {status:"source_conflict",detail:"TenSquare3’s per-link Optional Events index lists both Yosuke and Ai (Moon) for May 24; Yosuke also has a follow-up event conditional on the previous hangout. The separate Social Activities Breakdown has no May 24 evening-hangout entry. Preserve the difference between the two XBSX candidate indexes and do not treat the shorter list as exhaustive or the per-link candidates as guaranteed on Switch. Regular nighttime Social Link candidates remain separate.",sources:["tenSquareOptionalEvents","socialActivities","goldenCalendarEveningHangouts"]},
  "2011-05-25": {status:"source_cross_checked",detail:"TenSquare3’s Social Activities Breakdown and per-link Optional Events index both list Chie as an optional May 25 evening hangout. Keep this separate from regular daytime Chariot availability and from Neoseeker’s nighttime Chie candidate.",sources:["socialActivities","tenSquareOptionalEvents"]},
  "2011-05-26": {status:"verified_no_entry",detail:"Neither TenSquare3’s dated Social Activities Breakdown nor its per-link Optional Events index lists a separate optional evening hangout for May 26. This is a source-scoped absence for the optional-hangout category only; regular nighttime Social Links, job shifts and home activities remain separate. The references are XBSX-labeled guides, not direct North American Switch observations.",sources:["socialActivities","tenSquareOptionalEvents"]},
  "2011-05-27": {status:"source_conflict",detail:"TenSquare3’s Social Activities Breakdown lists Ayane, while its per-link Optional Events index additionally lists Yosuke, Yukiko and the Sun-route hangout for Ayane (Music Club) or Yumi (Drama Club). Only the character matching the joined Sun club applies; the Yumi entry has a below-Rank-4 or Rank-10 (romance) condition. Yosuke and Yukiko each have a follow-up event requiring the previous hangout. Preserve the differing candidate-list coverage rather than treating the shorter list as proof the other events are unavailable. These are XBSX guide references, not direct North American Switch observations.",sources:["socialActivities","tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-05-28": {status:"verified_no_entry",detail:"Neither TenSquare3’s dated Social Activities Breakdown nor its per-link Optional Events index lists a separate optional evening hangout for May 28. This is a source-scoped absence for the optional-hangout category only; the datebook’s regular nighttime candidates and job possibilities remain separate. The references are XBSX-labeled guides, not direct North American Switch observations.",sources:["socialActivities","tenSquareOptionalEvents"]},
  "2011-05-29": {status:"source_conflict",detail:"TenSquare3’s Social Activities Breakdown lists Yukiko, while its per-link Optional Events index lists both Chie and Yukiko. Both character sections list a follow-up hangout that requires the previous hangout. Keep Chie as an additional source-specific candidate and preserve the difference between the two indexes; neither list establishes guaranteed availability on every save. This is separate from the conditional Strength day-off invitation and the Witch Detective book event.",sources:["socialActivities","tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-05-30": {status:"source_conflict",detail:"TenSquare3’s per-link Optional Events index lists both Strength route variants for May 30: Daisuke (Football/Soccer) and Kou (Basketball). The Basketball entry gives a below-Rank-4 or above-Rank-6 condition; the Football entry lists no rank gate. The separate Social Activities Breakdown has no May 30 evening-hangout entry. Preserve this source-list difference and show only the character matching the joined club; this is separate from the regular nighttime Strength candidate.",sources:["socialActivities","tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-05-31": {status:"source_conflict",detail:"TenSquare3’s Social Activities Breakdown lists Ai, while its per-link Optional Events index additionally lists a Yosuke evening hangout and a follow-up conditional on the previous Yosuke hangout. Preserve both source-specific candidates instead of treating the shorter list as exhaustive. This is separate from Neoseeker’s nighttime Ai and Yosuke candidates; the guides are XBSX-labeled and do not constitute direct North American Switch observation.",sources:["socialActivities","tenSquareOptionalEvents","goldenCalendarEveningHangouts"]}
};

const juneBookNoEntrySources = ["TenSquare3 Books guide","RPG Site Persona 4 Golden Books guide","Megami Tensei Wiki Golden calendar"];
const juneBookDateAudit = Object.fromEntries(Array.from({length:30},(_,i)=>{
  const date="2011-06-"+String(i+1).padStart(2,"0");
  return [date,{status:"verified_no_entry",detail:"No dated bookstore stock addition or date-locked book acquisition is listed for this date in the reviewed Golden-specific bookstore schedule. The separate June 3 Quest 20 book reward remains a conditional quest entry; ordinary book reading is not a dated stock event.",sources:juneBookNoEntrySources}];
}));
Object.assign(juneBookDateAudit,{
  "2011-06-01": {
    status:"source_conflict",
    detail:"First stock for English Made Easy (¥3,200) and Easy Origami (¥3,000) is disputed: RPG Site and archived TenSquare3 Books (XBSX) / GameFAQs Activities (Vita) list June 1; Yomenaido and Golden Calendar wiki evidence points to May 20. These are competing first-stock dates, not two restocks. Confirm actual stock. The older GameFAQs Activities table also lists Forever Macho on June 1, but the Golden-specific Megami Tensei Wiki item page distinguishes original Persona 4 (June 1) from Persona 4 Golden (June 11); do not add Forever Macho to June 1 Golden stock.",
    sources:["GameFAQs Activities guide (Vita)","TenSquare3 Books guide (XBSX)","RPG Site Persona 4 Golden Books guide","Megami Tensei Wiki Yomenaido Bookstore / Golden calendar (shared guidebook lineage)","Megami Tensei Wiki Forever Macho item page"]
  },
  "2011-06-03": {
    status:"conditional_entry",
    detail:"Quest 20, Please Feed the Cat, becomes available after Quest 18 is completed. Completing it by feeding a fish to the Samegawa Flood Plain cat and returning to Avid Reader awards The Punk's Way. The Switch walkthrough and hXcHector flag rain as a restriction, while RPG Site and Megami Tensei Wiki do not state it; preserve this source caveat. If Inaba Trout is being saved for Quest 32, use another fish. This is a conditional book reward available from the quest unlock onward, not a fixed June 11 deadline.",
    sources:["GameFAQs Switch Quest guide","RPG Site Persona 4 Golden quest list","Megami Tensei Wiki Quest 20 page","hXcHector Quest guide"]
  },
  "2011-06-11": {
    status:"source_cross_checked",
    detail:"The three listed Golden bookstore books are Forever Macho (¥1,200), 100 Ghost Stories (¥3,400) and Catching Bugs (¥1,800). The Golden-specific Megami Tensei Wiki item page confirms Forever Macho starts June 11 in P4G; its June 1 date applies to original Persona 4. Neoseeker and TenSquare3 Books also list June 11. Quest 20's Punk's Way reward is a separate conditional quest acquisition and can be earned from June 3 onward; June 11 is a walkthrough route choice, not its only date.",
    sources:["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","TenSquare3 Books guide","RPG Site Persona 4 Golden Books guide","Megami Tensei Wiki Forever Macho item page","Megami Tensei Wiki Golden calendar","GameFAQs Activities guide"]
  },
  "2011-06-28": {
    status:"source_cross_checked",
    detail:"Short on Cash and Expert Fishing are the listed June 28 Yomenaido bookstore additions. This is a dated stock change; the Tanaka June 26 TV Shopping program's Tuesday continuation is a separate shop-stock opportunity.",
    sources:["TenSquare3 Books guide","RPG Site Persona 4 Golden Books guide","GameFAQs Activities guide","Megami Tensei Wiki Golden calendar"]
  }
});

// July school/cooking answer audit. Cooking dates are the evening preparation dates,
// not the following school-day lunch dates. Source status is reference research, not Switch
// in-game observation. Broad port-parity reviews do not test each answer individually.
const mayPhoneInvitationAudit = {
  "2011-05-23": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no Phone1 or Phone2 marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no phone invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep the May 28 conditional Zoel phone-call chronology and May 29 Golden Calendar Phone1/Zoel timing disagreement separate; do not infer a second confirmed call.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-24": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no Phone1 or Phone2 marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no phone invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep the May 28 conditional Zoel phone-call chronology and May 29 Golden Calendar Phone1/Zoel timing disagreement separate; do not infer a second confirmed call.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-25": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no Phone1 or Phone2 marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no phone invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep the May 28 conditional Zoel phone-call chronology and May 29 Golden Calendar Phone1/Zoel timing disagreement separate; do not infer a second confirmed call.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-26": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no Phone1 or Phone2 marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no phone invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep the May 28 conditional Zoel phone-call chronology and May 29 Golden Calendar Phone1/Zoel timing disagreement separate; do not infer a second confirmed call.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-27": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no Phone1 or Phone2 marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no phone invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep the May 28 conditional Zoel phone-call chronology and May 29 Golden Calendar Phone1/Zoel timing disagreement separate; do not infer a second confirmed call.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-30": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no Phone1 or Phone2 marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no phone invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep the May 28 conditional Zoel phone-call chronology and May 29 Golden Calendar Phone1/Zoel timing disagreement separate; do not infer a second confirmed call.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-31": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no Phone1 or Phone2 marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no phone invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep the May 28 conditional Zoel phone-call chronology and May 29 Golden Calendar Phone1/Zoel timing disagreement separate; do not infer a second confirmed call.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]}
};

const mayInvitationTriggerAudit = {
  "2011-05-23": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no phone-invitation trigger marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no invitation trigger on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. The May 28/29 phone-timing disagreement remains preserved on those dates.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-24": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no phone-invitation trigger marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no invitation trigger on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. The May 28/29 phone-timing disagreement remains preserved on those dates.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-25": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no phone-invitation trigger marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no invitation trigger on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. The May 28/29 phone-timing disagreement remains preserved on those dates.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-26": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no phone-invitation trigger marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no invitation trigger on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. The May 28/29 phone-timing disagreement remains preserved on those dates.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-27": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no phone-invitation trigger marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no invitation trigger on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. The May 28/29 phone-timing disagreement remains preserved on those dates.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-30": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no phone-invitation trigger marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no invitation trigger on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. The May 28/29 phone-timing disagreement remains preserved on those dates.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-31": {status:"verified_no_entry",detail:"The Golden Calendar May availability matrix has no phone-invitation trigger marker on this date, and the Neoseeker Persona 4 Golden Max Social Link Guide and Zoel's Vita day-by-day walkthrough list no invitation trigger on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. The May 28/29 phone-timing disagreement remains preserved on those dates.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]}
};

const mayDayOffInviteAudit = {
  "2011-05-23": {status:"verified_no_entry",detail:"The Golden Calendar's May daily schedule lists the Kanji-rescue Chariot/Strength Special Social Link Invite on May 29 only; Neoseeker and Zoel list no special day-off invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep May 29's save-dependent special invitation separate from the optional Strength-club outing and Witch Detective book reward.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-24": {status:"verified_no_entry",detail:"The Golden Calendar's May daily schedule lists the Kanji-rescue Chariot/Strength Special Social Link Invite on May 29 only; Neoseeker and Zoel list no special day-off invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep May 29's save-dependent special invitation separate from the optional Strength-club outing and Witch Detective book reward.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-25": {status:"verified_no_entry",detail:"The Golden Calendar's May daily schedule lists the Kanji-rescue Chariot/Strength Special Social Link Invite on May 29 only; Neoseeker and Zoel list no special day-off invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep May 29's save-dependent special invitation separate from the optional Strength-club outing and Witch Detective book reward.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-26": {status:"verified_no_entry",detail:"The Golden Calendar's May daily schedule lists the Kanji-rescue Chariot/Strength Special Social Link Invite on May 29 only; Neoseeker and Zoel list no special day-off invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep May 29's save-dependent special invitation separate from the optional Strength-club outing and Witch Detective book reward.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-27": {status:"verified_no_entry",detail:"The Golden Calendar's May daily schedule lists the Kanji-rescue Chariot/Strength Special Social Link Invite on May 29 only; Neoseeker and Zoel list no special day-off invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep May 29's save-dependent special invitation separate from the optional Strength-club outing and Witch Detective book reward.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-28": {status:"verified_no_entry",detail:"The Golden Calendar's May daily schedule lists the Kanji-rescue Chariot/Strength Special Social Link Invite on May 29 only; Neoseeker and Zoel list no special day-off invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep May 29's save-dependent special invitation separate from the optional Strength-club outing and Witch Detective book reward.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-30": {status:"verified_no_entry",detail:"The Golden Calendar's May daily schedule lists the Kanji-rescue Chariot/Strength Special Social Link Invite on May 29 only; Neoseeker and Zoel list no special day-off invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep May 29's save-dependent special invitation separate from the optional Strength-club outing and Witch Detective book reward.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-31": {status:"verified_no_entry",detail:"The Golden Calendar's May daily schedule lists the Kanji-rescue Chariot/Strength Special Social Link Invite on May 29 only; Neoseeker and Zoel list no special day-off invitation on this date. This is a source-scoped verified no-entry based on guide evidence, not direct North American Switch confirmation. Keep May 29's save-dependent special invitation separate from the optional Strength-club outing and Witch Detective book reward.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]}
};

const mayOptionalOutingAudit = {
  "2011-05-23": {status:"verified_no_entry",detail:"The Golden Calendar's date-by-date May schedule lists its separate Chariot/Strength Special Invite on May 29 only. SAMURAI's May walkthrough, Neoseeker's indexed May daily entries and Zoel's chronological Vita walkthrough list no other non-Social-Link optional outing on this date. Regular evening hangouts and special day-off invitations are tracked in separate categories. This is source-scoped guide evidence, not direct North American Switch observation.",sources:["goldenCalendar","samuraiMay","neoseekerMay","zoelWalkthrough"]},
  "2011-05-24": {status:"verified_no_entry",detail:"The Golden Calendar's date-by-date May schedule lists its separate Chariot/Strength Special Invite on May 29 only. SAMURAI's May walkthrough, Neoseeker's indexed May daily entries and Zoel's chronological Vita walkthrough list no other non-Social-Link optional outing on this date. Regular evening hangouts and special day-off invitations are tracked in separate categories. This is source-scoped guide evidence, not direct North American Switch observation.",sources:["goldenCalendar","samuraiMay","neoseekerMay","zoelWalkthrough"]},
  "2011-05-25": {status:"verified_no_entry",detail:"The Golden Calendar's date-by-date May schedule lists its separate Chariot/Strength Special Invite on May 29 only. SAMURAI's May walkthrough, Neoseeker's indexed May daily entries and Zoel's chronological Vita walkthrough list no other non-Social-Link optional outing on this date. Regular evening hangouts and special day-off invitations are tracked in separate categories. This is source-scoped guide evidence, not direct North American Switch observation.",sources:["goldenCalendar","samuraiMay","neoseekerMay","zoelWalkthrough"]},
  "2011-05-26": {status:"verified_no_entry",detail:"The Golden Calendar's date-by-date May schedule lists its separate Chariot/Strength Special Invite on May 29 only. SAMURAI's May walkthrough, Neoseeker's indexed May daily entries and Zoel's chronological Vita walkthrough list no other non-Social-Link optional outing on this date. Regular evening hangouts and special day-off invitations are tracked in separate categories. This is source-scoped guide evidence, not direct North American Switch observation.",sources:["goldenCalendar","samuraiMay","neoseekerMay","zoelWalkthrough"]},
  "2011-05-27": {status:"verified_no_entry",detail:"The Golden Calendar's date-by-date May schedule lists its separate Chariot/Strength Special Invite on May 29 only. SAMURAI's May walkthrough, Neoseeker's indexed May daily entries and Zoel's chronological Vita walkthrough list no other non-Social-Link optional outing on this date. Regular evening hangouts and special day-off invitations are tracked in separate categories. This is source-scoped guide evidence, not direct North American Switch observation.",sources:["goldenCalendar","samuraiMay","neoseekerMay","zoelWalkthrough"]},
  "2011-05-28": {status:"verified_no_entry",detail:"The Golden Calendar's date-by-date May schedule lists its separate Chariot/Strength Special Invite on May 29 only. SAMURAI's May walkthrough, Neoseeker's indexed May daily entries and Zoel's chronological Vita walkthrough list no other non-Social-Link optional outing on this date. Zoel's May 28 phone call remains in the phone/trigger categories and is not itself an outing. Regular evening hangouts and special day-off invitations are tracked separately. This is source-scoped guide evidence, not direct North American Switch observation.",sources:["goldenCalendar","samuraiMay","neoseekerMay","zoelWalkthrough"]},
  "2011-05-29": {status:"source_conflict",detail:"The Golden Calendar separately lists a special Chariot/Strength invite worth +10 points to each link, conditional on Kanji having been rescued. Its relationship and time-slot overlap with the accepted Strength-club outing and Witch Detective reward are not established. Keep the special invite, phone trigger and accepted outing separate; do not double-count them as two guaranteed appointments.",sources:["goldenCalendarDayOffInvites","tenSquareOptionalEvents","neoseekerMay","zoelWalkthrough"]},
  "2011-05-30": {status:"verified_no_entry",detail:"The Golden Calendar's date-by-date May schedule lists its separate Chariot/Strength Special Invite on May 29 only. SAMURAI's May walkthrough, Neoseeker's indexed May daily entries and Zoel's chronological Vita walkthrough list no other non-Social-Link optional outing on this date. Regular evening hangouts and special day-off invitations are tracked in separate categories. This is source-scoped guide evidence, not direct North American Switch observation.",sources:["goldenCalendar","samuraiMay","neoseekerMay","zoelWalkthrough"]},
  "2011-05-31": {status:"verified_no_entry",detail:"The Golden Calendar's date-by-date May schedule lists its separate Chariot/Strength Special Invite on May 29 only. SAMURAI's May walkthrough, Neoseeker's indexed May daily entries and Zoel's chronological Vita walkthrough list no other non-Social-Link optional outing on this date. Regular evening hangouts and special day-off invitations are tracked in separate categories. This is source-scoped guide evidence, not direct North American Switch observation.",sources:["goldenCalendar","samuraiMay","neoseekerMay","zoelWalkthrough"]}
};

const mayMissableAudit = {
  "2011-05-23": {status:"verified_no_entry",detail:"No separately documented permanent missable is identified on this date. Quest 18 becomes available from May 23 onward and awards The Gentle Way after completion; the consulted quest guides state no May 23 expiry. The fridge Ham is not edible in the GameFAQs Activities table. Quest rewards and ordinary fridge interactions remain in their own categories. Guide-based, not direct Switch observation.",sources:["rpgSiteQuestGuide","gamefaqsActivitiesVita","tenSquareBooks","goldenCalendar"]},
  "2011-05-24": {status:"verified_no_entry",detail:"The Sweet & Sour Pork boxed-lunch opportunity is conditional on Kanji having been rescued and is already tracked in the classroom/cooking category; the consulted May missable-book and daily walkthrough sources identify no separate permanently missable reward on this date. Do not turn the cooking prerequisite into an additional missable book/event claim.",sources:["samuraiMay","goldenCalendar","playstationTrophiesPs4","tenSquareBooks"]},
  "2011-05-25": {status:"verified_no_entry",detail:"The Ai day-off invitation and newly posted night jobs are tracked in their own categories. The consulted May missable-book lists and date-by-date walkthrough sources identify no separate permanently missable reward on this date. This is a source-scoped absence, not a claim that optional activities or job shifts are guaranteed.",sources:["playstationTrophiesPs4","steamBooks","neoseekerMay","samuraiMay"]},
  "2011-05-26": {status:"verified_no_entry",detail:"The classroom answer and Devil/Tower link unlocks are tracked in their own categories. The consulted May missable-book lists and date-by-date walkthrough sources identify no separate permanently missable reward on this date.",sources:["playstationTrophiesPs4","steamBooks","neoseekerMay","samuraiMay"]},
  "2011-05-27": {status:"verified_no_entry",detail:"The consulted May missable-book lists and date-by-date walkthrough sources identify no separate permanently missable reward or deadline on this date. Do not infer a Tutor/Strength route missable from the general job timetable.",sources:["playstationTrophiesPs4","steamBooks","neoseekerMay","samuraiMay"]},
  "2011-05-28": {status:"verified_no_entry",detail:"The conditional Strength phone call and its trigger conditions are tracked separately. The missable Witch Detective reward belongs to the accepted May 29 outing, not to the May 28 phone call itself. The consulted sources identify no separate May 28 missable reward.",sources:["zoelWalkthrough","tenSquareBooks","steamBooks","playstationTrophiesPs4"]},
  "2011-05-29": {status:"save_dependent",detail:"Witch Detective is a missable book reward from the conditional May 29 Strength-club outing. The accepted May 28 call and Steamy Bathhouse clear are prerequisites in the consulted GameFAQs guides; choose 'Sure' then 'Thanks' per the Golden Calendar. Basketball/Kou rank wording differs (Steam says rank 4 or higher; PlayStationTrophies says above rank 4), and Daisuke/Soccer has no corresponding gate in those sources. hXcHector additionally says Kanji must be rescued for the book; the consulted Vita/XBSX book guides do not state Kanji rescue as a book prerequisite. The Golden Calendar attaches Kanji rescue to its separate Chariot/Strength special invite. Preserve all distinctions and source conflicts.",sources:["goldenCalendar","playstationTrophiesPs4","steamBooks","tenSquareBooks","gamefaqsActivitiesVita","hXcHectorBooks"]},
  "2011-05-30": {status:"source_conflict",detail:"The expired-milk fridge interaction is time-limited and already appears in the datebook interactions. GameFAQs Activities (Vita) lists it on May 30, edible for Courage with time passing; the Megami Tensei Wiki Refrigerator reference lists the Golden item window as May 30–June 1. Preserve the availability-window disagreement rather than claiming it disappears after May 30. This is a temporary fridge opportunity, not a permanent book reward; the datebook reminder is intentionally visible.",sources:["gamefaqsActivitiesVita","megatenRefrigerator","goldenCalendar"]},
  "2011-05-31": {status:"verified_no_entry",detail:"The Yakiniku Bento opportunity is tracked in the classroom/cooking category and depends on Kanji having been rescued. The consulted May missable-book lists and date-by-date walkthrough sources identify no separate permanently missable reward or deadline on this date.",sources:["samuraiMay","goldenCalendar","playstationTrophiesPs4","steamBooks"]}
};


const mayStudyActivitiesAudit = {
  "2011-05-23": {status:"verified_no_entry",detail:"The Megami Tensei Wiki Golden Calendar May availability matrix marks Study on May 2 but has no Study marker on May 23–31. Neoseeker’s Persona 4 Golden Max Social Link Guide v1.45 and Zoel’s Vita day-by-day walkthrough also list no dated after-school or group-study opportunity on this date. This is a source-scoped verified absence for the date-specific Study category only; routine at-home desk study remains a normal activity and is not counted here. These are guide references, not direct North American Switch observations.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-24": {status:"verified_no_entry",detail:"The Megami Tensei Wiki Golden Calendar May availability matrix marks Study on May 2 but has no Study marker on May 23–31. Neoseeker’s Persona 4 Golden Max Social Link Guide v1.45 and Zoel’s Vita day-by-day walkthrough also list no dated after-school or group-study opportunity on this date. This is a source-scoped verified absence for the date-specific Study category only; routine at-home desk study remains a normal activity and is not counted here. These are guide references, not direct North American Switch observations.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-25": {status:"verified_no_entry",detail:"The Megami Tensei Wiki Golden Calendar May availability matrix marks Study on May 2 but has no Study marker on May 23–31. Neoseeker’s Persona 4 Golden Max Social Link Guide v1.45 and Zoel’s Vita day-by-day walkthrough also list no dated after-school or group-study opportunity on this date. This is a source-scoped verified absence for the date-specific Study category only; routine at-home desk study remains a normal activity and is not counted here. These are guide references, not direct North American Switch observations.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-26": {status:"verified_no_entry",detail:"The Megami Tensei Wiki Golden Calendar May availability matrix marks Study on May 2 but has no Study marker on May 23–31. Neoseeker’s Persona 4 Golden Max Social Link Guide v1.45 and Zoel’s Vita day-by-day walkthrough also list no dated after-school or group-study opportunity on this date. This is a source-scoped verified absence for the date-specific Study category only; routine at-home desk study remains a normal activity and is not counted here. These are guide references, not direct North American Switch observations.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-27": {status:"verified_no_entry",detail:"The Megami Tensei Wiki Golden Calendar May availability matrix marks Study on May 2 but has no Study marker on May 23–31. Neoseeker’s Persona 4 Golden Max Social Link Guide v1.45 and Zoel’s Vita day-by-day walkthrough also list no dated after-school or group-study opportunity on this date. This is a source-scoped verified absence for the date-specific Study category only; routine at-home desk study remains a normal activity and is not counted here. These are guide references, not direct North American Switch observations.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-28": {status:"verified_no_entry",detail:"The Megami Tensei Wiki Golden Calendar May availability matrix marks Study on May 2 but has no Study marker on May 23–31. Neoseeker’s Persona 4 Golden Max Social Link Guide v1.45 and Zoel’s Vita day-by-day walkthrough also list no dated after-school or group-study opportunity on this date. This is a source-scoped verified absence for the date-specific Study category only; routine at-home desk study remains a normal activity and is not counted here. These are guide references, not direct North American Switch observations.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-29": {status:"verified_no_entry",detail:"The Megami Tensei Wiki Golden Calendar May availability matrix marks Study on May 2 but has no Study marker on May 23–31. Neoseeker’s Persona 4 Golden Max Social Link Guide v1.45 and Zoel’s Vita day-by-day walkthrough also list no dated after-school or group-study opportunity on this date. This is a source-scoped verified absence for the date-specific Study category only; routine at-home desk study remains a normal activity and is not counted here. These are guide references, not direct North American Switch observations.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-30": {status:"verified_no_entry",detail:"The Megami Tensei Wiki Golden Calendar May availability matrix marks Study on May 2 but has no Study marker on May 23–31. Neoseeker’s Persona 4 Golden Max Social Link Guide v1.45 and Zoel’s Vita day-by-day walkthrough also list no dated after-school or group-study opportunity on this date. This is a source-scoped verified absence for the date-specific Study category only; routine at-home desk study remains a normal activity and is not counted here. These are guide references, not direct North American Switch observations.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]},
  "2011-05-31": {status:"verified_no_entry",detail:"The Megami Tensei Wiki Golden Calendar May availability matrix marks Study on May 2 but has no Study marker on May 23–31. Neoseeker’s Persona 4 Golden Max Social Link Guide v1.45 and Zoel’s Vita day-by-day walkthrough also list no dated after-school or group-study opportunity on this date. This is a source-scoped verified absence for the date-specific Study category only; routine at-home desk study remains a normal activity and is not counted here. These are guide references, not direct North American Switch observations.",sources:["goldenCalendar","neoseekerMaxGuide","zoelWalkthrough"]}
};

const julyStudyActivitiesAudit = {
  "2011-07-11": {status:"source_cross_checked",detail:"Neoseeker and the community-verified Ludo July walkthrough both record studying with the group during the fixed daytime story event. It does not create an extra free-time appointment. These are independent English Golden walkthrough references, not direct North American Switch observations.",sources:["neoseekerJuly","ludoJuly"]},
  "2011-07-12": {status:"source_cross_checked",detail:"Neoseeker lists after-school study with Yosuke, Chie or Yukiko. TenSquare3's XBSX per-Social-Link tables independently index July 12 Study entries under Yosuke, Chie and Yukiko. Ludo records a separate at-home evening study; do not conflate the two. Multiple Golden guide references support a study opportunity, but this is not direct Switch in-game verification.",sources:["neoseekerJuly","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-13": {status:"source_cross_checked",detail:"Neoseeker and the community-verified Ludo July walkthrough independently list study with Kanji. Ludo also describes a separate at-home evening study. These are English Golden guide references, not direct North American Switch observations.",sources:["neoseekerJuly","ludoJuly"]},
  "2011-07-14": {status:"source_cross_checked",detail:"Neoseeker lists study with Yukiko, and TenSquare3's optional-events table independently indexes a July 14 Yukiko Study event. TenSquare3 identifies its guide as XBSX, so this is a cross-check across Golden guide references, not direct Switch in-game verification.",sources:["neoseekerJuly","tenSquareOptionalEvents"]},
  "2011-07-15": {status:"source_cross_checked",detail:"Neoseeker and the community-verified Ludo July walkthrough list study with Rise and specify that it increases Knowledge without relationship points. These are guide cross-checks, not direct North American Switch observations. Both also distinguish the separate room-entry invitation for the July 17 study event.",sources:["neoseekerJuly","ludoJuly"]},
  "2011-07-16": {status:"source_conflict",detail:"Neoseeker lists Yosuke, Chie, Rise and Kanji as candidates. TenSquare3’s XBSX per-Social-Link tables list July 16 Study entries under Yosuke (Magician), Kanji (Emperor) and Chie (Chariot), but not Rise; the Vita-only Zoel/GameFAQs walkthrough also lists Yosuke, Chie and Kanji without Rise. Preserve this candidate-list disagreement: both corroborating references are platform-limited and neither establishes North American Switch availability or proves Rise is unavailable there.",sources:["neoseekerJuly","zoelJulyVita","tenSquareOptionalEvents"]},
  "2011-07-17": {status:"conditional_entry",detail:"Neoseeker and the Steam community achievement walkthrough record the conditional group study and the “I'm allergic to math” choice for the Poly-land book. SAMURAI GAMERS independently lists the July 17 holiday event, Kou's invitation and the Poly-land reward. Availability is conditional on accepting the July 15 phone invitation; it is not a separate free-time appointment. Source support is cross-checked, but the date-specific audit state remains conditional. These are general Golden references, not Switch-specific in-game observations.",sources:["neoseekerJuly","samuraiJuly","steamJulyGuide"]}
};

const julyEveningHangoutsAudit = {
  "2011-07-03": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, club-route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-04": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The Strength identity depends on club choice; the displayed name follows the selected club route. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-05": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-13": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-15": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The Sun identity depends on club choice; the displayed name follows the selected club route. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-17": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-24": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},
  "2011-07-25": {status:"source_cross_checked",detail:"The date/Arcana pair in the one-route candidate list is corroborated by the Golden calendar's date-specific evening-availability matrix; the Steam Community per-Social-Link schedule provides an additional, currently removed community-guide cross-check. This verifies the listed route candidate only, not guaranteed availability or an exhaustive set. The removed Steam community guide describes evening hangouts as classmates-only, non-rank-up interactions that are unavailable if you spent time with the classmate during the day; treat this rule as supplementary, not Switch-confirmed. Rank, route and prior-hangout conditions may apply. The Golden calendar's legend maps evening availability to the Shopping District; exact sub-area is not confirmed. TenSquare3 is XBSX; the Golden calendar is Japanese guidebook-derived and warns of discrepancies; the Steam page is a removed PC community guide. No North American Switch observation is claimed.",sources:["socialActivities","steamSocialLinkSchedule","goldenCalendarEveningHangouts"]},

  "2011-07-02": {status:"source_cross_checked",detail:"TenSquare3's XBSX per-link Optional Events table lists Naoki (Hanged Man) for July 2; the Golden calendar's date-specific matrix also marks Hanged Man as Night. This is an optional, non-rank-up candidate, not guaranteed availability; link state and prior-hangout conditions may apply. Shopping District is the general area, not a confirmed sub-area. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-06": {status:"source_cross_checked",detail:"TenSquare3's XBSX per-link Optional Events table lists Chie (Chariot) for July 6; the Golden calendar matrix also marks Chariot as Night. This is an optional, non-rank-up candidate, not guaranteed availability; prior-hangout and link-state conditions may apply. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-07": {status:"source_cross_checked",detail:"TenSquare3's XBSX per-link Optional Events table lists Kanji (Emperor) for July 7; the Golden calendar matrix marks Emperor as Varies and Night. This corroborates a conditional evening candidate, not guaranteed availability. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-11": {status:"source_conflict",detail:"TenSquare3's XBSX per-link Optional Events table lists Kanji (Emperor) and the Strength link (Daisuke/Kou, depending on club route) for July 11. The Golden calendar matrix marks Emperor as Night but does not mark Strength as Night. Keep Kanji as the corroborated candidate and preserve Daisuke/Kou as a separate source conflict; Kou's route also has a rank condition in TenSquare3. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-12": {status:"source_conflict",detail:"TenSquare3's XBSX per-link Optional Events table lists Yosuke (Magician) and Ai (Moon) for July 12. The Golden calendar matrix supports Magician as Night but does not mark Moon as Night. Keep Yosuke as the corroborated candidate and retain Ai as a source conflict; do not promote both as guaranteed appearances. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-14": {status:"source_cross_checked",detail:"TenSquare3's XBSX per-link Optional Events table lists Kanji (Emperor) for July 14; the Golden calendar matrix marks Emperor as Day and Night. This is an optional, non-rank-up candidate, not guaranteed availability. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-16": {status:"source_conflict",detail:"TenSquare3's XBSX per-link Optional Events table lists Naoki (Hanged Man) for July 16, but the Golden calendar matrix does not mark Hanged Man as Night on this date. Preserve the candidate as a source conflict; do not treat it as guaranteed availability. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-18": {status:"source_cross_checked",detail:"TenSquare3's XBSX per-link Optional Events table lists Kanji (Emperor) for July 18; the Golden calendar matrix also marks Emperor as Night. This is an optional, non-rank-up candidate, not guaranteed availability. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-28": {status:"source_conflict",detail:"TenSquare3's XBSX per-link Optional Events table does not list a July 28 evening hangout, while the Golden calendar matrix marks Star (Teddie) and Moon (Ai) as Night. The matrix indicates evening availability, but the optional-event table does not establish a special hangout scene for either link. Keep this as a source conflict; do not invent named optional-event candidates from generic availability alone. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-29": {status:"source_conflict",detail:"TenSquare3's XBSX per-link Optional Events table lists Sun (Ayane/Yumi, depending on club route) for July 29, but the Golden calendar matrix does not mark Sun as Night. Preserve the candidate as a source conflict; club choice determines the character and the event is not guaranteed. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-30": {status:"source_cross_checked",detail:"TenSquare3's XBSX per-link Optional Events table lists Naoki (Hanged Man) for July 30; the Golden calendar matrix also marks Hanged Man as Night. This is an optional, non-rank-up candidate, not guaranteed availability. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-31": {status:"source_cross_checked",detail:"TenSquare3's XBSX per-link Optional Events table lists Yukiko (Priestess) and Chie (Chariot) for July 31; the Golden calendar matrix marks both Arcana as Night. These are optional, non-rank-up candidates, not guaranteed appearances. No North American Switch observation is claimed.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-01": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 1 evening-hangout entry. The Golden calendar's Night marker on this date is not a matching optional-event listing for the tracked party/school Social Links. This is source-scoped absence only; it does not prove that no NPC or regular activity can appear.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-08": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 8 evening-hangout entry. The Golden calendar does not provide a matching optional-event listing for the tracked party/school Social Links; unrelated Night availability is not promoted to a special hangout. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-09": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 9 evening-hangout entry. The Golden calendar places the evening in the Living Room for the deadline/investigation sequence, not a regular optional hangout. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-10": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 10 evening-hangout entry. The Golden calendar marks this as a fixed story day with no free actions. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-19": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 19 evening-hangout entry. The Golden calendar marks the first-semester exam day with no free evening action. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-20": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 20 evening-hangout entry. The Golden calendar marks the exam day with no free evening action. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-21": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 21 evening-hangout entry. The Golden calendar marks the exam day with no free evening action. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-22": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 22 evening-hangout entry. The Golden calendar marks the exam day with no free evening action. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-23": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 23 evening-hangout entry. The Golden calendar marks the final exam day with the evening in the Living Room for the story sequence. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-26": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 26 evening-hangout entry. The Golden calendar marks the evening as part of the investigation/story schedule; do not infer an optional hangout from unrelated Social Link availability. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]},
  "2011-07-27": {status:"verified_no_entry",detail:"The reviewed TenSquare3 XBSX per-link Optional Events table has no July 27 evening-hangout entry. The Golden calendar's Night markers on this date do not establish a named optional evening-hangout event for the tracked party/school links. This is source-scoped absence only.",sources:["tenSquareOptionalEvents","goldenCalendarEveningHangouts"]}
};

const julyDayOffInvitesAudit = Object.fromEntries(Array.from({length:31},(_,i)=>{
  const date="2011-07-"+String(i+1).padStart(2,"0");
  const entries={
  "2011-07-03": {status:"source_conflict",detail:"Neoseeker's July walkthrough places the Ayane/Yumi and Daisuke day-off event on Sunday, July 3; the Golden calendar independently marks a July 3 Special Social Link Invite for Strength and Sun (+10 each, with the Sun bonus tied to Ayane). TenSquare3's Day Off Invites index lists Ayane and Daisuke as 07/02 Sunday, but July 2, 2011 was Saturday. Preserve this date/weekday discrepancy rather than silently rewriting the source; July 3 remains the event date supported by Neoseeker and the Golden calendar. The July 2 Sun phone trigger is a separate record. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","tenSquareDayOffInvites","goldenCalendarDayOffInvites"]},
  "2011-07-17": {status:"conditional_entry",detail:"Neoseeker and TenSquare3 both describe the July 17 group event involving Kou/Daisuke, Chie and Yukiko; the Golden calendar marks Strength, Priestess and Chariot special-invite bonuses on July 17. This is the same group-study event recorded in studyActivities, not a second appointment. It requires accepting the July 15 invitation. Published references disagree on the Strength-rank condition across club variants, so retain the event as conditional and do not add a universal rank gate. These are cross-checked Golden guide references, not direct North American Switch observations.",sources:["neoseekerJuly","tenSquareDayOffInvites","goldenCalendarDayOffInvites","samuraiJuly"]}
  };
  return [date,entries[date]||{status:"verified_no_entry",detail:"TenSquare3's Social Activities Breakdown presents a complete Day Off Invites index and lists only the July 3 (mislabelled '07/02 Sunday') and July 17 invitations. The Golden calendar's full July schedule independently marks special Social Link invitations on July 3 and July 17; its July 15 entry is the room-entry trigger for the July 17 event, not a separate day-off activity. No separate dated special day-off invitation is listed for this date in those reviewed indexes. This is a source-scoped absence for dayOffInvites only; phone triggers, study activities, optional outings and ordinary Social Link meetings remain separate categories. These are cross-platform Golden references, not direct North American Switch observations.",sources:["tenSquareDayOffInvites","goldenCalendarDayOffInvites"]}];
}));

const julyOptionalOutingsAudit = Object.fromEntries(Array.from({length:31},(_,i)=>{
  const date="2011-07-"+String(i+1).padStart(2,"0");
  const entries={
    "2011-07-09": {status:"source_cross_checked",detail:"TenSquare3's standard July walkthrough, its New Game Plus July schedule, Zoel's chronological Vita walkthrough and a Steam achievement walkthrough all list a neighborhood scooter ride on July 9. The unlock timing differs by route: the New Game Plus schedule says Okina Station unlocks on July 9, while the standard route places the third neighborhood ride and Okina City unlock on July 12. Keep unlock timing conditional on prior rides; do not treat either date as universal. These are cross-platform guide references, not direct North American Switch observations.",sources:["tenSquareJulyXbsx","tenSquareNgPlusJulyXbsx","zoelJulyVita","steamJulyGuide"]},
    "2011-07-12": {status:"source_conflict",detail:"The standard July walkthrough, Zoel's Vita walkthrough and LUDO.guide list a neighborhood ride here as the route's Okina City unlock; TenSquare3's New Game Plus schedule instead lists a long ride on the same date after its July 9 Okina Station unlock. Preserve this route/progression disagreement. The standard-route unlock still depends on completing three short neighborhood rides; do not assume every save has the same prior ride count or access state.",sources:["tenSquareJulyXbsx","tenSquareNgPlusJulyXbsx","zoelJulyVita","ludoJuly"]},
    "2011-07-16": {status:"indexed_unverified",detail:"TenSquare3's daily July walkthrough and its Social Activities Breakdown both place the optional Dumminator II movie outing with Yosuke on July 16. The July 1 Yosuke text is a separate invitation trigger, not the outing date. Okina City access is required; the movie is Yosuke's favourite and grants a level/stat bonus plus Social Link points, but it is not an automatic Social Link rank-up. These are guide-listed opportunities, not guaranteed appearances or direct Switch observations.",sources:["tenSquareJulyXbsx","socialActivities","tenSquareMoviesAndDollsXbsx","neoseekerJuly"]},
    "2011-07-26": {status:"source_conflict",detail:"TenSquare3's New Game Plus July schedule lists a scooter long ride on July 26, while its standard July walkthrough places the long ride on July 27. Preserve the route/date discrepancy. Do not move the standard-route entry to July 26 or assume the New Game Plus schedule applies to a normal save.",sources:["tenSquareNgPlusJulyXbsx","tenSquareJulyXbsx"]},
    "2011-07-27": {status:"source_conflict",detail:"TenSquare3's standard July walkthrough lists a long scooter ride on July 27, while its New Game Plus schedule places a long ride on July 26. This is a route/date discrepancy, not evidence of two required rides. Keep July 27 as the standard-guide candidate and retain the New Game Plus disagreement; long rides also depend on Courage and prior Okina access.",sources:["tenSquareJulyXbsx","tenSquareNgPlusJulyXbsx"]},
    "2011-07-28": {status:"source_conflict",detail:"TenSquare3's standard July walkthrough and its New Game Plus schedule both list a long ride on July 28 to unlock Shichiri Beach, while the Steam Community 100% schedule guide lists a neighborhood ride (2/3) on this date. Preserve the ride-type/progression disagreement; do not assume which ride is available or required for every save.",sources:["tenSquareJulyXbsx","tenSquareNgPlusJulyXbsx","steamJulyScheduleGuide"]}
  };
  return [date,entries[date]||{status:"verified_no_entry",detail:"The reviewed July daily walkthrough and Social Activities indexes list no separate dated movie outing or scooter ride on this date. This is a source-scoped absence for the other-optional-outings category only; regular Social Link meetings, optional evening hangouts, special day-off invitations and the July 1 movie-message trigger are tracked separately. It is not a claim that no other activity is possible on this save.",sources:["tenSquareJulyXbsx","socialActivities"]}];
}));

const julyPhoneInvitationsAudit = {
  "2011-07-01": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed. Yosuke's room-entry movie text is a separate non-phone invitation trigger and remains indexed separately.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-02": {status:"source_conflict",detail:"Zoel's Vita walkthrough places the July 3 Sun activity after a phone call from the previous day, supporting July 2 as the trigger. The Golden calendar has a July 3 Phone1 marker under Jester, not Sun; its legend defines Phone1 as a call from that character. TenSquare3 separately indexes three July 3 Phone Call entries: two in the Strength Football/Basketball tables (one conditional on accepting the Sun invite, one with no listed condition) and one in the Sun table awarding Strength points. These entries are not identified as the original invitation trigger. Keep the July 2 Sun trigger, July 3 accepted activity and separate call records distinct; do not move the trigger. No direct North American Switch observation is claimed.",sources:["zoelJulyVita","neoseekerJuly","goldenCalendar","tenSquareOptionalEvents"]},
  "2011-07-03": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed. The Golden calendar's Jester Phone1 marker and TenSquare3's separately indexed July 3 calls are retained as call evidence under Invitation conditions, not promoted to a confirmed day-off phone invitation.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-04": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-05": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-06": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-07": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-08": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-09": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-10": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-11": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-12": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-13": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-14": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-15": {status:"source_conflict",detail:"The room-entry call is the trigger for the conditional July 17 Strength event, but the rank gate differs by club route and source. TenSquare3 lists Football/Soccer below Rank 10 and Basketball below Rank 4 or above Rank 7; KADFC and the PS4 trophy guide describe a Basketball restriction around ranks 5–6; Zoel's older Vita guide gives a narrower Rank 3–4 window. A maxed link is also reported as ineligible. SAMURAI's daily table places a Kou call on July 17, while its strategy note points to a prior room-entry trigger (with a date typo); other guides and the Golden calendar place the trigger on July 15 and the activity on July 17. Preserve each route/source claim; do not encode a universal Strength-rank threshold. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","tenSquareOptionalEvents","kadfcVita","playstationTrophiesPs4","samuraiJuly","goldenCalendar","tenSquareBooks"]},
  "2011-07-16": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-17": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed. The Strength group-study/day-off activity is the accepted event date, not a new phone-trigger date.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-18": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-19": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-20": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-21": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-22": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-23": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-24": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-25": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-26": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-27": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-28": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-29": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-30": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-31": {status:"verified_no_entry",detail:"The reviewed July day-by-day walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate phone invitation trigger on this date. This is a source-scoped absence for the phone-invitation category only; ordinary phone calls, regular Social Link events and save-dependent activities are not ruled out. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]}
};
const julyInvitationTriggersAudit = {
  "2011-07-01": {status:"conditional_entry",detail:"Neoseeker, LUDO.guide and Zoel's Vita walkthrough describe a room-entry text from Yosuke inviting the protagonist to a movie in Okina City. This is a text-message invitation trigger, not a phone invitation. Keep the July 1 message separate from the optional movie outing indexed on July 16; actual outing access depends on prior scooter rides unlocking Okina City and available time. The source/platform evidence is supplementary, not direct North American Switch observation.",sources:["neoseekerJuly","ludoJuly","zoelJulyVita"]},
  "2011-07-02": {status:"source_conflict",detail:"This trigger note concerns the July 2 Sun-Arcana invitation only. Zoel's Vita walkthrough describes the July 3 Sun activity as following a phone call from the previous day, supporting July 2 as the trigger. The Golden calendar instead places a Phone1 marker on July 3 under Jester; TenSquare3's three July 3 phone-call entries are separately indexed and do not identify the original invitation call. Retain July 2 as the Sun trigger and July 3 as the accepted activity; keep the Jester marker and separate call entries distinct.",sources:["zoelJulyVita","neoseekerJuly","goldenCalendar","tenSquareOptionalEvents"]},
  "2011-07-03": {status:"source_conflict",detail:"The Golden calendar's July 3 availability matrix marks Phone1 under Jester, whose legend means a call from that Social Link; this is not a Sun marker. TenSquare3 separately lists three July 3 Phone Call entries: two in the Strength Football/Basketball sections and another in the Sun section. One Strength entry is conditional on accepting the Sun invite; the other has no listed condition; the Sun entry awards Strength points. The consulted sources do not identify these entries as the original July 2 Sun invitation call or establish whether they are follow-ups. Preserve this as unresolved call-marker evidence, not a replacement for the July 2 trigger or the July 3 accepted activity.",sources:["goldenCalendar","tenSquareOptionalEvents","zoelJulyVita","neoseekerJuly"]},
  "2011-07-04": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-05": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-06": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-07": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-08": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-09": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-10": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-11": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-12": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-13": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-14": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-15": {status:"source_conflict",detail:"The July 15 room-entry check is the trigger condition for the July 17 Strength invitation, not the July 17 event itself. Guides disagree about eligibility across Football/Soccer and Basketball variants: TenSquare3 lists below Rank 10 for Football and below Rank 4 or above Rank 7 for Basketball; KADFC/PS4 sources describe a Basketball restriction around ranks 5–6; Zoel's older Vita guide gives a narrower Rank 3–4 window. SAMURAI's July 17 daily event label can be read as a call date, but its strategy note points to the earlier room-entry trigger. Keep route-specific disagreement and trigger/activity dates separate; no universal Strength-rank gate is established.",sources:["neoseekerJuly","zoelJulyVita","tenSquareOptionalEvents","kadfcVita","playstationTrophiesPs4","samuraiJuly","goldenCalendar"]},
  "2011-07-16": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-17": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-18": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-19": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-20": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-21": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-22": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-23": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-24": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-25": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-26": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-27": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-28": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-29": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-30": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]},
  "2011-07-31": {status:"verified_no_entry",detail:"The reviewed July daily walkthroughs, Golden calendar and TenSquare3 per-Social-Link optional-event tables identify no separate invitation trigger on this date. This is a source-scoped absence for the invitation-trigger category only; it does not rule out regular Social Link events, phone calls, or save-dependent activities. No direct North American Switch observation is claimed.",sources:["neoseekerJuly","zoelJulyVita","samuraiJuly","goldenCalendar","tenSquareOptionalEvents","ludoJuly"]}
};

const julyClassroomCookingAudit = {
  "2011-07-04": {status:"source_cross_checked",detail:"Classroom answer: Pascal (choice 1). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only, not direct testing of this question on Switch.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-06": {status:"source_cross_checked",detail:"Cooking preparation date: Daigaku-imo; choose Deep fry them (choice 2). This prepares lunch for July 7. SAMURAI GAMERS, the GameFAQs Activities guide (Vita), TenSquare3 (XBSX heading) and the Golden Cooking list agree. No Switch-specific in-game observation is claimed.",sources:["samuraiJuly","gamefaqsActivitiesVita","tenSquare3LunchXbsx","megatenCooking"]},
  "2011-07-07": {status:"source_cross_checked",detail:"Classroom answer: The U.S. Declaration of Independence (choice 3). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only, not direct testing of this question on Switch.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-12": {status:"source_cross_checked",detail:"Cooking preparation date: Pudding; choose Vanilla extract (choice 3). This prepares lunch for July 13. SAMURAI GAMERS, the GameFAQs Activities guide (Vita), TenSquare3 (XBSX heading) and the Golden Cooking list agree. No Switch-specific in-game observation is claimed.",sources:["samuraiJuly","gamefaqsActivitiesVita","tenSquare3LunchXbsx","megatenCooking"]},
  "2011-07-13": {status:"source_cross_checked",detail:"Classroom answer: Sphenopalatine ganglioneuralgia (choice 3). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree on this wording. GameRiv uses the variant 'Sphenopalatine ganglion neuralgia'; retain the more consistently listed in-game answer wording. The GameFAQs guide body identifies itself as VITA; Switch port reviews are broad parity evidence only.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gameRivAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-14": {status:"source_cross_checked",detail:"Two records are indexed on this date. Classroom: Kuukai (choice 1). Cooking preparation: Fried Chicken; choose Potato starch (choice 3), preparing lunch for July 15. RPG Site, Push Square, PC Gamer, SAMURAI GAMERS, GameFAQs Activities and the Golden Cooking list support the respective answers. The GameFAQs school/Activities guides identify themselves as VITA; TenSquare3's boxed-lunch guide says XBSX. Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly","gamefaqsActivitiesVita","tenSquare3LunchXbsx","megatenCooking"]},
  "2011-07-15": {status:"source_cross_checked",detail:"Classroom answer: The equator (choice 1). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only, not direct testing of this question on Switch.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-16": {status:"source_cross_checked",detail:"Classroom answer: He has no mustache (choice 1). RPG Site, Push Square, PC Gamer, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only, not direct testing of this question on Switch.",sources:["rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-19": {status:"source_cross_checked",detail:"Final exam answers: Cheerfulness in a group (question 1, choice 3) and Balance Beam (question 2, choice 1). RPG Site, Push Square, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-20": {status:"source_cross_checked",detail:"Final exam answers: first/top option for Kobo's kanji mistake (question 1) and Meiji (question 2, choice 2). SAMURAI GAMERS transcribes the top choice as 応; RPG Site and GameFAQs identify it only by position. Keep 'First option (top)' in the answer data until the glyph is independently confirmed for the North American Switch version. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-21": {status:"source_cross_checked",detail:"Final exam answers: King of Hearts (question 1, choice 3) and Pascal (question 2, choice 1). RPG Site, Push Square, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","samuraiJuly"]},
  "2011-07-22": {status:"source_cross_checked",detail:"Final exam answers: Pis Pis River (question 1, choice 3) and The U.S. Declaration of Independence (question 2, choice 3). RPG Site, Push Square, SAMURAI GAMERS and the GameFAQs Golden school guide agree. The GameFAQs guide body identifies itself as VITA; Switch port reviews support broad content parity only.",sources:["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","samuraiJuly"]}
};
const julyClassroomCookingVerifiedNoEntryDates = [
  "2011-07-01","2011-07-02","2011-07-03","2011-07-05","2011-07-08","2011-07-09","2011-07-10","2011-07-11","2011-07-17","2011-07-18","2011-07-23","2011-07-24","2011-07-25","2011-07-26","2011-07-27","2011-07-28","2011-07-29","2011-07-30","2011-07-31"
];
const julyClassroomCookingNoEntrySources = ["rpgSiteAnswers","pushSquareAnswers","gamefaqsVitaAnswers","gamefaqsActivitiesVita","samuraiJuly"];

const julyFusionForecastAudit = {
  "2011-07-01": {status:"indexed_unverified",detail:"SAMURAI GAMERS lists a July 1 stats-increase forecast. The Golden calendar also lists it but is derived from a Japanese guidebook and is supplementary only; TenSquare3 does not list July 1. No second North American/English P4G source in this batch independently confirms this date, so retain indexed/unverified pending stronger Switch/NA evidence.",sources:["samuraiJuly","goldenCalendar"]},
  "2011-07-04": {status:"source_cross_checked",detail:"Random skill-change forecast is cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3's P4G fusion-forecast table.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-05": {status:"source_cross_checked",detail:"Fusing an Emperor-Arcana Persona adds a Support skill. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-08": {status:"source_cross_checked",detail:"No special material is required; the forecast increases stats. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-09": {status:"source_cross_checked",detail:"No special material is required; the forecast increases stats. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-12": {status:"source_cross_checked",detail:"Use Unicorn as a fusion material; the forecast increases stats and adds a Fire skill. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-14": {status:"source_cross_checked",detail:"No special material is required; a random skill changes. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-15": {status:"source_cross_checked",detail:"No special material is required; a random skill changes. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-16": {status:"source_cross_checked",detail:"No special material is required; the forecast increases stats. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-18": {status:"source_conflict",detail:"The Golden calendar and TenSquare3 list Flauros as the fusion condition and Power Charge as the added skill. SAMURAI GAMERS lists the same Persona condition but calls the skill 'Charge'. Keep the North American English wording Power Charge while preserving the source terminology disagreement; do not claim the in-game forecast was personally observed.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-24": {status:"source_cross_checked",detail:"Use Pyro Jack as a fusion material to add an Ice skill. The Golden calendar and TenSquare3 use the North American English name Pyro Jack; SAMURAI GAMERS calls the same Persona Jack-o'-Lantern. The English/Japanese-name reference confirms Pyro Jack is the English name for ジャックランタン, so this is a naming alias rather than a different fusion condition.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch","personaEnglishName"]},
  "2011-07-26": {status:"source_cross_checked",detail:"No special material is required; the forecast increases stats. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-29": {status:"source_cross_checked",detail:"Use a Sun-Arcana Persona as a fusion material to add Growth 2. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]},
  "2011-07-30": {status:"source_cross_checked",detail:"No special material is required; a random skill changes. Cross-listed in the Golden calendar, SAMURAI GAMERS and TenSquare3.",sources:["samuraiJuly","goldenCalendar","tenSquareFusionSwitch"]}
};

// Complete the July forecast date universe: the complete July forecast tables contain no forecast entry on these dates.
Object.assign(julyFusionForecastAudit, {
  "2011-07-02": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-03": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-06": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-07": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-10": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-11": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-13": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-17": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-19": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-20": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-21": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-22": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-23": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-25": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-27": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-28": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]},
  "2011-07-31": {status:"verified_no_entry",detail:"No special Fusion Forecast is listed for this date in the complete July forecast tables consulted: the Golden calendar, SAMURAI GAMERS July walkthrough and TenSquare3 Daily Fusion Forecast reference. This is a source-scoped no-forecast finding, not a claim that ordinary Persona fusion is unavailable.",sources:["goldenCalendar","samuraiJuly","tenSquareFusionSwitch"]}
});

function calendarCoverageMayJobShiftRecord(date, record) {
  return calendarCoverageJobShiftRecord(date, record, "05");
}
function calendarCoverageJuneJobShiftRecord(date, record) {
  return calendarCoverageJobShiftRecord(date, record, "06");
}
function calendarCoverageJulyJobShiftRecord(date, record) {
  return calendarCoverageJobShiftRecord(date, record, "07");
}
function calendarCoverageJobShiftRecord(date, record, month) {
  const weekday = record?.weekday || "";
  const weather = Array.isArray(record?.weather) ? record.weather : [];
  const rainyAfternoon = /(rain|thunder)/i.test(String(weather[1] || ""));
  const daySlot = record?.freeTime?.day || "Unverified";
  const nightSlot = record?.freeTime?.night || "Unverified";
  const shiftSlotNote = (period, status) => {
    if (status === "Available") return "";
    if (status === "Conditional") return " The " + period + " slot is Conditional; confirm the date-specific story/save condition before treating this shift as available.";
    if (status === "Unverified") return " The " + period + " slot is unverified; check the in-game schedule before treating this shift as available.";
    return " The " + period + " slot is " + status + ", so this external shift is not workable today.";
  };
  const dayBlockedNote = shiftSlotNote("afternoon", daySlot);
  const homeWorkBlockedNote = daySlot === "Unavailable" && nightSlot === "Unavailable" ? " Both day and night are story-blocked; no at-home work-table shift is workable today." : "";
  const daycareMorningRainNote = ["2011-05-23","2011-05-27","2011-05-28"].includes(date) && /(rain|thunder)/i.test(String(weather[0] || "")) ? " Morning Rain is followed by a Cloudy/Clear afternoon; the reviewed job source says no-rain but does not clarify whether earlier rain blocks the later shift, so keep this conditional and check the in-game prompt." : "";
  const nightBlockedNote = shiftSlotNote("evening", nightSlot);
  const newNightJobsPosted = month === "06" || month === "07" || date >= "2011-05-25";
  const candidates = [
    ["Envelope Constructor","Work table at Dojima Residence","Potential daily at-home shift; no stat gate; raises Diligence and pays by Diligence rank." + homeWorkBlockedNote]
  ];
  candidates.push(["Translator","Work table at Dojima Residence","Potential daily at-home shift; requires Knowledge Rank 2 in the stronger-ranked sources (some guides state Knowledge without a rank); raises Expression." + homeWorkBlockedNote]);
  candidates.push(["Origami Crane Folder","Work table at Dojima Residence","Potential daily at-home work-table activity; requires Diligence Rank 2; raises Understanding; volunteer work with no salary. This is not one of the new May 25 night jobs." + homeWorkBlockedNote]);
  if (["Monday","Friday","Saturday"].includes(weekday) && !rainyAfternoon) {
    candidates.push(["Daycare Assistant","Bus stop → Day Care (afternoon)","Potential Monday/Friday/Saturday afternoon shift in good weather." + dayBlockedNote + daycareMorningRainNote + " Rainy afternoons block the shift. Sources differ on whether Understanding is needed to apply; no exact rank gate is consistently established. Requires an accepted job; Eri's Temperance link starts on the second shift."]);
  }
  if (newNightJobsPosted) {
    candidates.push(["Pub Dishwasher","Shiroku Pub, Central Shopping District (night)","Potential shift on any night from May 25 in Golden." + nightBlockedNote + " SOURCE CONFLICT on requirements/date/pay: Megami Tensei Wiki, GameWith and Privespa list Understanding Rank 2; hXcHector lists Understanding without a rank; Neoseeker's indexed excerpt says Reliable / Rank 3; RPG Site, Quest Compendium and Final Weapon do not state a stat gate. The Vita GameFAQs Activities guide lists Dishwashing from April 23 with no gate or stat requirement, which is not the Golden-specific May 25 unlock date. Golden-specific guides generally use May 25. Megami Tensei Wiki, GameWith and Privespa describe ¥1,500–3,000 pay; Privespa specifies an additional ¥2,000 Fri/Sat/Sun bonus, while RPG Site and GameFAQs Activities list ¥2,000–4,000. Confirm the job-board requirement and pay in-game."]);
    if (["Wednesday","Thursday","Friday"].includes(weekday)) {
      candidates.push(["Hospital Janitor","Bus stop → Hospital (night)","Potential Wednesday/Thursday/Friday night shift from May 25." + nightBlockedNote + " Requires Diligence Rank 3 / Strong. Raises Courage. Sayoko's Devil link starts on the second hospital shift, not the first. Some Social Link guides say Sayoko's link cannot be started on rainy days; that is not established as a restriction on the hospital shift itself."]);
    }
    if (["Tuesday","Thursday","Saturday"].includes(weekday)) {
      candidates.push(["Tutor","Bus stop → Tutor's workplace (night)","Potential Tuesday/Thursday/Saturday night shift from May 25." + nightBlockedNote + " Requires Understanding Rank 5 / Saintly. Raises Expression and Knowledge. Some guides say tutoring is unavailable on rainy nights, while Megami Tensei Wiki's Golden availability table marks eligible rainy-night slots available; retain the weekday candidate and keep this rainy-night availability disagreement explicit. Neoseeker's Tower guide says the Social Link starts after the first tutoring session; applying alone does not activate it."]);
    }
  }
  if (date === "2011-06-25") { const tutor = candidates.find(x => x[0] === "Tutor"); if (tutor) tutor[2] += " If you rescue Rise today, clear Marukyu Striptease today to occupy the evening story slot; tutoring remains a candidate only if you defer the rescue. Understanding Rank 5 / Saintly and job-acceptance requirements still apply, and rainy-night availability remains disputed."; }
  const detail = "Potential shift candidates for " + weekday + ": " + candidates.map(x => x[0] + " — " + x[2]).join(" ") + " These are schedule candidates only. Applying for a job, accepting it, meeting its stat gate, receiving permission to leave home at night, completing an actual shift and activating a job-linked Social Link are separate states. Fixed story events or unavailable time slots can block a listed shift; no job acceptance or completed shift is assumed. Pub Dishwasher gate, unlock-date and pay claims remain disputed across Golden guides; this remains a localized source_conflict and does not mean every other job schedule is disputed.";
  return {
    value:candidates,
    detail,
    sources:[
      "Megami Tensei Wiki Part-Time Jobs",
      "GameWith Japanese P4G Part-Time Jobs",
      "Privespa Japanese P4G Part-Time Jobs",
      "GameFAQs Activities guide (Vita; Dishwashing date/gate discrepancy)",
      "RPG Site Persona 4 Golden part-time jobs guide",
      "Quest Compendium part-time jobs guide",
      "hXcHector Part-Time Jobs guide",
      "Final Weapon Persona 4 Golden Part-Time Jobs guide",
      month === "05" ? "Neoseeker May walkthrough (indexed excerpts; direct page retrieval blocked)" : month === "06" ? "Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)" : "Neoseeker July walkthrough (daily story/time restrictions; indexed excerpts)"
    ]
  };
}

const julyMissableAuditSources = ["neoseekerJuly","samuraiJuly","goldenCalendar","rpgSiteAnswers","rpgSiteQuestGuide"];
const julyMissableAudit = Object.fromEntries(Array.from({length:31},(_,i)=>{
  const date="2011-07-"+String(i+1).padStart(2,"0");
  return [date,{status:"verified_no_entry",detail:"No separate one-day missable reward or deadline is identified for this date in the reviewed July walkthrough, quest and exam references. Optional encounters, repeatable/claim-later quest rewards, exam restrictions and conditional free-time slots are recorded in their own daily guidance and are not automatically classified as missables.",sources:julyMissableAuditSources}];
}));
Object.assign(julyMissableAudit,{
  "2011-07-09":{status:"source_cross_checked",detail:"Hard rescue deadline for the current dungeon. Complete the rescue by today; failure advances to the deadline consequence. This is a genuine critical deadline, not merely a story-occupied slot.",sources:["neoseekerJuly","samuraiJuly","goldenCalendar","rpgSiteQuestGuide"]},
  "2011-07-15":{status:"conditional_entry",detail:"Room-entry trigger for the July 17 Strength group-study invitation. Check the protagonist bedroom and accept the invitation; this trigger is separate from the July 17 outing and Poly-land reward. Rank conditions differ by club route/source.",sources:["neoseekerJuly","samuraiJuly","goldenCalendar","tenSquareDayOffInvites"]},
  "2011-07-17":{status:"conditional_entry",detail:"Poly-land is a conditional, missable book reward from the accepted July 15 Strength invitation. Attend the July 17 group study and choose the allergy response. TenSquare3 Books says 'You are allergic to math'; Neoseeker and SAMURAI use 'I am allergic to math'. Preserve the wording conflict and the route-specific rank gates.",sources:["neoseekerJuly","samuraiJuly","tenSquareBooks","tenSquareDayOffInvites"]},
  "2011-07-18":{status:"save_dependent",detail:"Preparation deadline for the July 19–23 final exams: reach Knowledge Rank 4 (Professor) by the end of today if aiming for first place and the full reward tier. Correct answers alone are not sufficient at lower Knowledge ranks. July 25 results/rewards are listed in the datebook.",sources:["rpgSiteAnswers","samuraiJuly","pushSquareAnswers","gamefaqsVitaAnswers","playstationTrophiesPs4"]},
  "2011-07-26":{status:"source_conflict",detail:"Jack Frost Doll availability is listed as June 11–July 26 in TenSquare3's XBSX Movies & Dolls table, and the XBSX New Game Plus route calls July 26 the last day to obtain it. A separate PC GameFAQs walkthrough says missing a doll is not an issue because later dolls do not become obtainable until the previous doll is acquired. These sources disagree on whether July 26 is a hard deadline or only the end of the listed rotation window. No direct North American Switch observation resolves the mechanic; do not label the doll a confirmed permanent missable.",sources:["tenSquareMoviesAndDollsXbsx","tenSquareNgPlusJulyXbsx","gamefaqsPcDollGuide"]}
});
const julyBookNoEntrySources = ["tenSquareBooks","neoseekerJuly","rpgSiteQuestGuide","hXcHectorBooks","playstationTrophiesPs4","twinfiniteBooks"];
const julyBookDateAudit = Object.fromEntries(Array.from({length:31},(_,i)=>{
  const date="2011-07-"+String(i+1).padStart(2,"0");
  return [date,{status:"verified_no_entry",detail:"No new date-specific bookstore stock or book-unlock event is listed for this date in the complete book-acquisition indexes and July walkthrough sources. This is scoped to new dated book events only: the Guide to Pests reward unlocked by Quest 34 on July 3 may still be claimed later if that quest remains incomplete.",sources:julyBookNoEntrySources}];
}));
Object.assign(julyBookDateAudit,{
  "2011-07-03":{status:"conditional_entry",detail:"Guide to Pests becomes available through Quest 34 from July 3, after Quest 20 is complete; trade five Thick Hides for Hard Boots with the Avid Reader. The reward can be claimed later if Quest 34 remains open. One XBSX daily walkthrough records a July 4 completion in its own route; that is a later completion date, not a later unlock date.",sources:["tenSquareBooks","neoseekerJuly","rpgSiteQuestGuide","hXcHectorBooks","playstationTrophiesPs4","twinfiniteBooks","tenSquareJulyXbsx"]},
  "2011-07-15":{status:"source_cross_checked",detail:"Yomenaido Bookstore restock: Man of History (¥1,200) (Courage) and Home Gardening (¥3,600) (crops mature one day sooner). The July datebook also has a separate conditional room-entry phone trigger for the July 17 Strength invitation; do not merge that trigger with the bookstore stock event.",sources:["tenSquareBooks","neoseekerJuly","ludoJuly","playstationTrophiesPs4","twinfiniteBooks"]},
  "2011-07-17":{status:"conditional_entry",detail:"Poly-land is a conditional, missable Strength-invitation book reward. Check the room on July 15, receive and accept the July 17 invitation, then choose the allergy response. TenSquare3 Books gives “You're allergic to math”; the July daily walkthroughs use “I'm allergic to math”. The July 15 Strength-rank thresholds differ by club route/source; see the invitation-trigger audit and do not assume one universal gate.",sources:["tenSquareBooks","neoseekerJuly","samuraiJuly","tenSquareJulyXbsx","playstationTrophiesPs4","hXcHectorBooks"]}
});

const julyShopStockSources = ["tenSquareJulyXbsx","neoseekerJuly"];

const augustNovemberWalkthroughReferenceAudit = Object.fromEntries(
  [8,9,10,11].flatMap(month => {
    const days = new Date(Date.UTC(2011, month, 0)).getUTCDate();
    const monthKey = String(month).padStart(2,"0");
    const neoseekerId = ({8:"neoseekerAugust",9:"neoseekerSeptember",10:"neoseekerOctober",11:"neoseekerNovember"})[month];
    const sources = [neoseekerId,"goldenCalendar","tenSquareMonthlyWalkthroughXbsx"];
    if(month===8) sources.push("samuraiAugust");
    return Array.from({length:days},(_,i)=>{
      const date="2011-"+monthKey+"-"+String(i+1).padStart(2,"0");
      return [date,{status:"indexed_unverified",applicability:"available",detail:"A date-specific monthly walkthrough section exists for this date. Keep the existing daytime and nighttime candidate lists separate: they are walkthrough candidates, not guaranteed appearances. The Neoseeker monthly page is indexed but not consistently directly retrievable; TenSquare3 supplies a separate day-by-day chronology but is XBSX-labelled shared Golden material, not Switch-only capture. The Golden Calendar availability matrix is a separate Japanese guidebook-derived reference, not an exhaustive candidate list. This date's candidate list has not yet received a complete independent date-by-date match audit.",sources}];
    });
  })
);
// Small, explicit source-comparison sample for the broader 70-date walkthrough
// reconciliation backlog. The monthly candidate arrays remain Neoseeker-derived;
// TenSquare3 is a selected route, so an unchosen candidate is not disproved.
const augustNovemberWalkthroughCandidateSampleRows = [
  {date:"2011-08-01",month:"08",day:"01",routeActions:{daytime:["Day-care job with Eri (Temperance)"],evening:["Velvet Room fusion preparation"]},overlap:{daytime:["Temperance"],evening:[]},note:"TenSquare3 selects Eri's day-care job, which is one daytime candidate. Its evening fusion preparation does not establish that other nighttime candidates are unavailable."},
  {date:"2011-08-03",month:"08",day:"03",routeActions:{daytime:["Accept Ai's Day Off Invite"],evening:["Chie optional evening hangout"]},overlap:{daytime:[],evening:[]},note:"The Ai invitation is a separate day-off event, not a regular daytime Social Link candidate. Chie's optional evening hangout is separately indexed and is not a regular nighttime rank-up candidate."},
  {date:"2011-08-05",month:"08",day:"05",routeActions:{daytime:["Accept Naoki's invite; Ayane joins on the Music Club route"],evening:["Ayane optional evening hangout"]},overlap:{daytime:[],evening:[]},note:"Keep the Naoki/Ayane day-off invite and Ayane's evening optional event separate from regular daytime/nighttime candidate pools; the club route changes the invite group."},
  {date:"2011-08-08",month:"08",day:"08",routeActions:{daytime:["Accept Ai's invite with Teddie and Yosuke"],evening:["Fridge/book activity"]},overlap:{daytime:[],evening:[]},note:"The special day-off invite is not a regular daytime Social Link candidate; the source does not select a regular evening meeting."},
  {date:"2011-08-10",month:"08",day:"10",routeActions:{daytime:["Accept Kou's invite; Daisuke and Nanako receive points"],evening:["Book activity"]},overlap:{daytime:[],evening:[]},note:"Kou's invite is a special group invitation and not a regular Strength daytime candidate. Preserve the basketball route and the invitation acceptance state."},
  {date:"2011-08-12",month:"08",day:"12",routeActions:{daytime:["Read a book while raining"],evening:["No free-time activity; head to room"]},overlap:{daytime:[],evening:[]},note:"Both sources show no regular daytime/nighttime Social Link candidates in the datebook pools. Daytime reading remains possible; the evening is story-restricted. Empty candidate arrays do not mean no daytime activity."},
  {date:"2011-08-21",month:"08",day:"21",routeActions:{daytime:["Summer Festival invitation sequence"],evening:["Story event"]},overlap:{daytime:[],evening:[]},note:"Festival invitations are a special event, not ordinary daytime candidates. Yukiko/Chie invitation eligibility is relationship-dependent; the evening is story-occupied."},
  {date:"2011-08-25",month:"08",day:"25",routeActions:{daytime:["Read a book"],evening:["Nanako homework event"]},overlap:{daytime:[],evening:[]},note:"The route selects non-Social-Link activities while the datebook retains Adachi's daytime candidate and separate nighttime candidate pool. Do not treat route non-selection as a contradiction."},
  {date:"2011-09-01",month:"09",day:"01",routeActions:{daytime:["Story event"],evening:["Nanako (Justice) rank-up"]},overlap:{daytime:[],evening:["Justice"]},note:"The selected Nanako evening rank-up overlaps the nighttime Justice candidate. The other nighttime candidates remain candidates, not guaranteed appearances."},
  {date:"2011-09-02",month:"09",day:"02",routeActions:{daytime:["Quest route and Yukiko movie outing"],evening:["Dojima (Hierophant) rank-up (Rank 7)"]},overlap:{daytime:[],evening:["Hierophant"]},note:"The movie is a separate invitation-based outing, not an ordinary daytime Social Link candidate. The selected Dojima rank-up overlaps the nighttime Hierophant pool."},
  {date:"2011-09-03",month:"09",day:"03",routeActions:{daytime:["Daisuke (Strength) rank-up (Rank 8)"],evening:["Make a model at home"]},overlap:{daytime:["Strength"],evening:[]},note:"The daytime Strength candidate matches the selected route. The evening model is a home activity, not an evening Social Link rank-up."},
  {date:"2011-09-04",month:"09",day:"04",routeActions:{daytime:["Hisano (Death) rank-up (Rank 3)"],evening:["Chie (Chariot) visit"]},overlap:{daytime:["Death"],evening:[]},note:"Hisano overlaps the daytime Death pool. Chie's selected evening visit is absent from this Neoseeker nighttime candidate list; that is a source-list difference, not proof the visit is unavailable."},
  {date:"2011-09-05",month:"09",day:"05",routeActions:{daytime:["Kanji (Emperor) rank-up"],evening:["Rise (Lovers) rank-up"]},overlap:{daytime:["Emperor"],evening:["Lovers"]},note:"Both selected rank-ups overlap the corresponding slot candidate pools. Neoseeker separately lists a Kanji scooter possibility; TenSquare selects the Social Link action, so the ride remains an alternative, not a contradiction."},
  {date:"2011-09-06",month:"09",day:"06",routeActions:{daytime:["Ayane (Sun) rank-up (Rank 8)"],evening:["Ai (Moon) visit"]},overlap:{daytime:["Sun"],evening:["Moon"]},note:"Both selected actions overlap their slot candidate pools. Ayane's romance and platonic responses have different point values and are retained as separate route conditions."},
  {date:"2011-09-07",month:"09",day:"07",routeActions:{daytime:["Daisuke (Strength) rank-up (Rank 9)"],evening:["No free-time activity; head to bed"]},overlap:{daytime:["Strength"],evening:[]},note:"The daytime Strength candidate overlaps. The datebook marks the evening Home only, matching the guide's no-activity route."},
  {date:"2011-09-08",month:"09",day:"08",routeActions:{daytime:["Story event"],evening:["Story event including Star (Rank 5)"]},overlap:{daytime:[],evening:[]},note:"Both free-time slots are story-occupied. The Star rank event is part of the story sequence, not an ordinary evening appointment."},
  {date:"2011-09-09",month:"09",day:"09",routeActions:{daytime:["No free-time slot"],evening:["Story event with optional party-response choice"]},overlap:{daytime:[],evening:[]},note:"The guide records a story event rather than a regular evening meeting. The optional party-response choice is a story choice, not a Social Link candidate."},
  {date:"2011-09-10",month:"09",day:"10",routeActions:{daytime:["Story event and souvenir choice"],evening:["Story event"]},overlap:{daytime:[],evening:[]},note:"Both slots are story-occupied. The souvenir choice is a story-event response, not a free-time invitation."},
  {date:"2011-09-11",month:"09",day:"11",routeActions:{daytime:["Marie (Aeon) rank-up (Rank 5)"],evening:["Prepare boxed lunch"]},overlap:{daytime:["Aeon"],evening:[]},note:"Marie's daytime rank-up overlaps the Aeon candidate pool. The evening boxed-lunch activity is not a Social Link rank-up."},
  {date:"2011-09-12",month:"09",day:"12",routeActions:{daytime:["Naoki (Hanged Man) rank-up (Rank 3)"],evening:["Story event"]},overlap:{daytime:["Hanged Man"],evening:[]},note:"The daytime Hanged Man candidate overlaps. The evening is story-occupied rather than a regular nighttime Social Link slot."},
  {date:"2011-09-13",month:"09",day:"13",routeActions:{daytime:["Kanji (Emperor) visit; Atom Smasher skill"],evening:["Dojima (Hierophant) visit; no rank-up"]},overlap:{daytime:[],evening:["Hierophant"]},note:"Dojima overlaps the nighttime Hierophant pool. Kanji's selected daytime visit is not in this Neoseeker candidate list; preserve the difference without treating the candidate list as exhaustive."},
  {date:"2011-09-14",month:"09",day:"14",routeActions:{daytime:["Fox (Hermit) rank-up (Rank 6)"],evening:["No free-time activity; return to room"]},overlap:{daytime:[],evening:[]},note:"The selected Fox quest/rank action is absent from the Neoseeker daytime pool. The evening is Home only; the datebook separately records rain all day."},
  {date:"2011-09-15",month:"09",day:"15",routeActions:{daytime:["Story event"],evening:["No free-time activity; return to room"]},overlap:{daytime:[],evening:[]},note:"The daytime story event and Home-only evening prevent ordinary free-time actions. Rain is recorded separately from the slot restriction."},
  {date:"2011-09-16",month:"09",day:"16",routeActions:{daytime:["Investigation clue errands; Naoki (Hanged Man) rank-up (Rank 4)"],evening:["Ayane (Sun) visit"]},overlap:{daytime:["Hanged Man"],evening:["Sun"]},note:"Both selected Social Link actions overlap their candidate pools. Naoki's dialogue requires Courage Rank 4 or Expression Rank 4; the investigation errands and shrine request are separate prerequisites."},
  {date:"2011-09-17",month:"09",day:"17",routeActions:{daytime:["Daisuke (Strength) rank-up (Rank 10)"],evening:["Read Poly-Land at home"]},overlap:{daytime:["Strength"],evening:[]},note:"Daisuke's daytime max-rank action overlaps Strength. The night is conditional on dungeon-clear state; the selected route reads at home rather than taking a Tower candidate."},
  {date:"2011-09-18",month:"09",day:"18",routeActions:{daytime:["Hisano (Death) rank-up (Rank 4)"],evening:["Read Guide to Pests at home"]},overlap:{daytime:["Death"],evening:[]},note:"Hisano overlaps the daytime Death pool. Evening free time is conditional on dungeon-clear state; the route uses a home reading activity."},
  {date:"2011-09-19",month:"09",day:"19",routeActions:{daytime:["Hisano (Death) rank-up (Rank 5); pause new planting"],evening:["Nanako (Justice) rank-up (Rank 9)"]},overlap:{daytime:["Death"],evening:["Justice"]},note:"Both selected rank-ups overlap their slot pools. The garden instruction is a prerequisite for a later maintenance event and should not be collapsed into the rank-up itself."},
  {date:"2011-09-20",month:"09",day:"20",routeActions:{daytime:["Naoki (Hanged Man) rank-up (Rank 5)"],evening:["Fishing session; Guardian and Red Goldfish targets"]},overlap:{daytime:["Hanged Man"],evening:[]},note:"Naoki overlaps the daytime Hanged Man pool. The evening fishing route has bait, target-fish and attempt requirements; the guide says rain is not required to catch a Guardian."},
  {date:"2011-09-21",month:"09",day:"21",routeActions:{daytime:["Ai (Moon) rank-up (Rank 4)"],evening:["Optional Lady in White fish/gemstone trade or reading"]},overlap:{daytime:["Moon"],evening:[]},note:"Ai overlaps the daytime Moon pool. The evening trade is optional and requires the specified fish and gemstones; reading remains a separate home activity."},
  {date:"2011-09-22",month:"09",day:"22",routeActions:{daytime:["TV World / dungeon progression"],evening:["Dungeon progression; night slot conditional on dungeon-clear state"]},overlap:{daytime:[],evening:[]},note:"The selected route enters the dungeon while the datebook still lists daytime and nighttime Social Link candidates. Those remain alternatives; the nighttime slot is conditional on dungeon-clear state."},
  {date:"2011-10-02",month:"10",day:"02",routeActions:{daytime:["Accept Chie's group invite"],evening:["Maintain the garden for Nanako and Dojima"]},overlap:{daytime:[],evening:[]},note:"The daytime invitation is a special group event, not a regular daytime candidate. Garden maintenance is an evening activity; do not count it as a Dojima rank-up candidate."},
  {date:"2011-10-12",month:"10",day:"12",routeActions:{daytime:["Marie (Aeon) rank-up"],evening:["Read a book"]},overlap:{daytime:[],evening:[]},note:"Neoseeker's datebook candidate pool lists Adachi (Jester) by day and Nanako (Justice) by night, while TenSquare selects Marie and reading. This is not a contradiction: TenSquare's one-route schedule does not claim to exhaust the candidate pool."},
  {date:"2011-10-16",month:"10",day:"16",routeActions:{daytime:["Accept Yosuke's group invite"],evening:["Dojima (Hierophant) rank-up"]},overlap:{daytime:[],evening:["Hierophant"]},note:"The selected Dojima evening rank-up overlaps the nighttime Hierophant candidate. The daytime event is a separate invite/study-group route; participant variants are recorded in the invitation audit."},
  {date:"2011-11-22",month:"11",day:"22",routeActions:{daytime:["Yosuke phone invitation for tomorrow; Daisuke joins the follow-up"],evening:["No selected regular Social Link rank-up"]},overlap:{daytime:[],evening:[]},note:"The visit/invitation chain is a special daytime event, not a regular daytime candidate. Preserve the Tower/Moon nighttime candidates separately; the source does not establish a guaranteed evening appointment."}
];
const augustNovemberWalkthroughSampleConditionAxes = {
  "2011-08-01":{weather:[],prerequisites:["The day-care job must be unlocked and the daytime slot available."],routeVariants:[],rankOrRelationship:["The job is a candidate shift, not a guaranteed Social Link rank-up."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-08-03":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Chie's optional evening sequence retains its prior-event and rank conditions in the per-link hangout audit."],invitationAcceptance:["Ai's Day Off Invite must be received and accepted."],storyRestrictions:[]},
  "2011-08-05":{weather:[],prerequisites:[],routeVariants:["Naoki's invitation group differs by Music versus Drama club; Ayane joins on the Music route."],rankOrRelationship:["Ayane's optional evening sequence has its own previous-event and rank conditions."],invitationAcceptance:["Naoki's invitation must be received and accepted."],storyRestrictions:[]},
  "2011-08-08":{weather:[],prerequisites:["The invite group includes Teddie and Yosuke."],routeVariants:[],rankOrRelationship:[],invitationAcceptance:["Ai's invitation must be received and accepted."],storyRestrictions:[]},
  "2011-08-10":{weather:[],prerequisites:["Daisuke and Nanako receive route-specific points from the accepted event."],routeVariants:["Kou's invitation follows the Basketball/Strength club branch."],rankOrRelationship:[],invitationAcceptance:["Kou's invitation must be received and accepted."],storyRestrictions:[]},
  "2011-08-12":{weather:["Rain; daytime reading remains possible."],prerequisites:[],routeVariants:[],rankOrRelationship:[],invitationAcceptance:[],storyRestrictions:["The evening is story-occupied; no regular evening free-time action is selected."]},
  "2011-08-21":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Yukiko/Chie invitation eligibility is relationship-dependent."],invitationAcceptance:["Eligible invitations are alternatives; the player chooses/accepts one."],storyRestrictions:["The evening story event occupies the slot."]},
  "2011-08-25":{weather:[],prerequisites:["The Nanako homework sequence is available only if the August 23 invitation was accepted."],routeVariants:[],rankOrRelationship:[],invitationAcceptance:["The August 23 homework invitation must have been accepted."],storyRestrictions:["The optional homework event occupies the evening on the accepted route."]},
  "2011-09-01":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Nanako Justice Rank 8; normal rank-availability conditions apply."],invitationAcceptance:[],storyRestrictions:["The daytime slot is occupied by a story event."]},
  "2011-09-02":{weather:["The datebook forecasts Cloudy / Rain-Thunder / Cloudy across morning, afternoon and evening."],prerequisites:["The Yukiko movie outing requires the earlier invitation to have been received and accepted.","Each listed quest has its own quest/item prerequisites."],routeVariants:[],rankOrRelationship:["Dojima's selected evening event is Hierophant Rank 7."],invitationAcceptance:["Do not show the movie as available unless the Yukiko invitation was received and accepted."],storyRestrictions:[]},
  "2011-09-03":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Daisuke Strength Rank 8; normal rank availability and response choices apply."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-04":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Hisano Death Rank 3; the selected Chie evening visit is not labelled as a rank-up in this route."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-05":{weather:[],prerequisites:["The Kanji scooter ride is an alternative daytime activity; the selected route instead uses the Social Link rank-up."],routeVariants:[],rankOrRelationship:["Kanji Emperor and Rise Lovers rank-up availability must be met."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-06":{weather:["The datebook forecast is Cloudy / Rain / Cloudy."],prerequisites:[],routeVariants:["Ayane has a romance route and a platonic route; response choices and later date scenes differ."],rankOrRelationship:["Ayane Sun Rank 8; Ai's evening visit is a separate Moon candidate."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-07":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Daisuke Strength Rank 9."],invitationAcceptance:[],storyRestrictions:["The datebook marks the evening Home only; the route records no evening free-time action."]},
  "2011-09-08":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["The Star Rank 5 event occurs within the story sequence."],invitationAcceptance:[],storyRestrictions:["Both daytime and evening slots are story-occupied; this is not an ordinary evening appointment."]},
  "2011-09-09":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:[],invitationAcceptance:[],storyRestrictions:["The evening story event occupies the slot; its optional party-response choice is not a Social Link candidate."]},
  "2011-09-10":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:[],invitationAcceptance:[],storyRestrictions:["Daytime and evening story events occupy the free-time slots."]},
  "2011-09-11":{weather:["The datebook forecast is Cloudy throughout the day."],prerequisites:[],routeVariants:[],rankOrRelationship:["Marie Aeon Rank 5; current rank availability applies."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-12":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Naoki Hanged Man Rank 3."],invitationAcceptance:[],storyRestrictions:["The evening slot is occupied by a story event."]},
  "2011-09-13":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Kanji's selected visit teaches Atom Smasher; Dojima's evening visit grants points but is explicitly not a rank-up."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-14":{weather:["The datebook records Rain all day; no weather gate is asserted for the Fox visit."],prerequisites:["The Fox visit is part of the Hermit request/quest progression."],routeVariants:[],rankOrRelationship:["Hermit Rank 6."],invitationAcceptance:[],storyRestrictions:["The evening slot is Home only."]},
  "2011-09-15":{weather:["The datebook records Rain all day."],prerequisites:[],routeVariants:[],rankOrRelationship:[],invitationAcceptance:[],storyRestrictions:["A daytime story event occupies the slot; evening is Home only."]},
  "2011-09-16":{weather:["The datebook forecast is Rain in the morning, then Clear in the afternoon and evening."],prerequisites:["The investigation clue sequence and shrine ema request are separate daytime tasks.","Naoki's dialogue choice requires Courage Rank 4 or Expression Rank 4."],routeVariants:[],rankOrRelationship:["Naoki Hanged Man Rank 4; Ayane Sun evening visit."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-17":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Daisuke Strength Rank 10 (max-rank event)."],invitationAcceptance:[],storyRestrictions:["Night free time is conditional on dungeon-clear state; the selected route reads at home."]},
  "2011-09-18":{weather:[],prerequisites:["The guide recommends preparing fishing bait for the next couple of days."],routeVariants:[],rankOrRelationship:["Hisano Death Rank 4."],invitationAcceptance:[],storyRestrictions:["Night free time is conditional on dungeon-clear state; the selected route reads at home."]},
  "2011-09-19":{weather:["The datebook forecast is Clear in the morning, Cloudy later."],prerequisites:["Pause planting new seeds now; a seed must already be planted for later garden maintenance."],routeVariants:[],rankOrRelationship:["Hisano Death Rank 5; Nanako Justice Rank 9."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-20":{weather:["The guide explicitly says a Guardian can be caught without rain."],prerequisites:["Fishing route requires Bread Crumbs, Tatsuhime Ladybug and Inaba Jewel Beetle for the listed targets.","Four fishing attempts are available; the Guardian and Red Goldfish are the key targets."],routeVariants:[],rankOrRelationship:["Naoki Hanged Man Rank 5."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-21":{weather:["The datebook forecast is Clear in the morning, Cloudy later."],prerequisites:["Lady in White trading requires the specified fish and gemstones from TV World; the trade is optional."],routeVariants:[],rankOrRelationship:["Ai Moon Rank 4."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-09-22":{weather:["The datebook forecast is Clear in the morning, Cloudy later."],prerequisites:["The selected route enters the TV World dungeon; the guide's fusion batch requires level 47 and at least ¥120,000."],routeVariants:[],rankOrRelationship:[],invitationAcceptance:[],storyRestrictions:["Night free time is conditional/unavailable on a dungeon-clear day; the selected route continues dungeon progression."]},
  "2011-10-02":{weather:[],prerequisites:["Garden maintenance depends on a seed planted earlier and supports later Nanako/Dojima relationship points."],routeVariants:[],rankOrRelationship:[],invitationAcceptance:["Chie's group invitation must be received and accepted."],storyRestrictions:[]},
  "2011-10-12":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Marie Aeon rank-up availability applies; Adachi daytime and Nanako nighttime remain separate candidate pools."],invitationAcceptance:[],storyRestrictions:[]},
  "2011-10-16":{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:["Dojima Hierophant rank-up availability applies."],invitationAcceptance:["Yosuke's group invitation must be received and accepted; participant variants remain source-specific."],storyRestrictions:[]},
  "2011-11-22":{weather:[],prerequisites:["Daisuke joins the November 23 follow-up only on the accepted outing route."],routeVariants:[],rankOrRelationship:[],invitationAcceptance:["Yosuke's phone invitation must be received and accepted for the November 23 follow-up."],storyRestrictions:["No regular evening rank-up is selected; Tower/Moon candidates remain separate."]}
};
const augustNovemberWalkthroughCandidateSampleAudit = Object.fromEntries(
  augustNovemberWalkthroughCandidateSampleRows.map(row=>{
    const monthTable=({ "08":augustDailyMeetings, "09":septemberDailyMeetings, "10":octoberDailyMeetings, "11":novemberDailyMeetings })[row.month];
    const candidateSlots=monthTable[row.day];
    const datebookRecord=calendarCoverageDatebookRecord(row.date);
    return [row.date,{
      status:"partial_route_comparison",
      daytimeCandidates:[...candidateSlots[0]],
      nighttimeCandidates:[...candidateSlots[1]],
      tenSquareSelectedRoute:row.routeActions,
      confirmedCandidateExamples:row.overlap,
      conditionAxes:augustNovemberWalkthroughSampleConditionAxes[row.date]||{weather:[],prerequisites:[],routeVariants:[],rankOrRelationship:[],invitationAcceptance:[],storyRestrictions:[]},
      weatherForecast:datebookRecord?.weather||null,
      weatherForecastPeriodOrder:["morning","afternoon","evening"],
      freeTimeSlots:datebookRecord?.freeTime||null,
      candidatePoolCompleteness:"not_established",
      platformLimitation:"TenSquare3 is an Xbox Series X selected-route guide; the Neoseeker monthly candidate lists are a separate reference with no verified platform/version parity. Candidate lists are not exhaustive.",
      wholeDateCandidateSetCrossChecked:false,
      note:row.note,
      sources:[({ "08":"neoseekerAugust","09":"neoseekerSeptember","10":"neoseekerOctober","11":"neoseekerNovember" })[row.month],"tenSquareMonthlyWalkthroughXbsx"]
    }];
  })
);

const augustNovemberStudyActivityAudit = Object.fromEntries(
  [8,9,10,11].flatMap(month => {
    const days = new Date(Date.UTC(2011, month, 0)).getUTCDate();
    const monthKey = String(month).padStart(2,"0");
    return Array.from({length:days},(_,i)=>{
      const date="2011-"+monthKey+"-"+String(i+1).padStart(2,"0");
      let status="verified_no_entry", applicability="unknown", detail="The complete reviewed Golden Calendar availability matrix and TenSquare3 per-link optional-event index list no special Social Link Study event for this date. This is a source-scoped no-entry for special study events only; it does not mean ordinary solo studying is unavailable. Ordinary study remains subject to the actual free-time slot and the player's choices.";
      let sources=["goldenCalendar","tenSquareOptionalEvents"];
      if(date>="2011-08-15"&&date<="2011-08-19") {
        status="conditional_entry"; applicability="conditional";
        detail="Conditional daytime summer-school activity: the calendar source says the protagonist attends summer school on these dates if first-semester exam results were abysmal; otherwise the alternative is a part-time Junes assignment. This is a special school-program branch, not ordinary evening studying. The August 19 entry records the final-day school reward; keep the exam-result prerequisite explicit.";
        sources=["goldenCalendar","tenSquareMonthlyWalkthroughXbsx","neoseekerAugust"];
      } else if(date==="2011-08-23") {
        status="conditional_entry"; applicability="conditional";
        detail="The player receives an optional invitation to help with Nanako's homework. Accepting it starts a multi-evening homework/study sequence; declining preserves the ordinary evening slot. This invitation trigger is distinct from the later individual study evenings.";
        sources=["goldenCalendar","tenSquareMonthlyWalkthroughXbsx","tenSquareOptionalEvents","neoseekerAugust"];
      } else if(date>="2011-08-24"&&date<="2011-08-29") {
        status="conditional_entry"; applicability="conditional";
        detail="Conditional continuation of the Nanako homework/study sequence, available only if the August 23 invitation was accepted. The optional homework event occupies the evening on the applicable dates; daily visitors/point gains vary and the per-link index is not a complete roster of every participant. The protagonist's own summer homework is a separate task that can be worked on before August 29 and is completed automatically on the final day if still unfinished.";
        sources=["goldenCalendar","tenSquareMonthlyWalkthroughXbsx","tenSquareOptionalEvents","neoseekerAugust"];
      } else if(date==="2011-10-12") {
        status="source_cross_checked"; applicability="available";
        detail="Special Social Link Study sessions are listed for Priestess and Emperor. The Golden Calendar availability matrix and TenSquare3 per-link optional-event index independently list the date. This is a special study event, not the general availability of ordinary solo studying.";
        sources=["goldenCalendar","tenSquareOptionalEvents"];
      } else if(date==="2011-10-13") {
        status="source_cross_checked"; applicability="available";
        detail="Special Social Link Study sessions are listed for Magician and Justice. The Golden Calendar availability matrix and TenSquare3 per-link optional-event index independently list the date. This is a special study event, not the general availability of ordinary solo studying.";
        sources=["goldenCalendar","tenSquareOptionalEvents"];
      }
      return [date,{status,applicability,detail,sources}];
    });
  })
);

// April–May and remaining July study-event completion. This category is special
// Social Link/group Study events only; routine solo desk study remains separate.
const earlyStudyActivitiesAudit = Object.fromEntries(Object.keys(earlyCalendarResearchDates).map(date => {
  const isMayTwo = date === "2011-05-02";
  const month = date.slice(5,7);
  const sources = month === "04"
    ? ["goldenCalendar","neoseekerApril","tenSquareOptionalEvents"]
    : ["goldenCalendar","neoseekerMay","tenSquareOptionalEvents"];
  return [date,{
    status:isMayTwo ? "source_conflict" : "verified_no_entry",
    applicability:earlyCalendarResearchDates[date].categoryApplicability?.studyActivities || "unknown",
    value:isMayTwo ? ["Yosuke","Chie"] : [],
    detail:isMayTwo
      ? "May 2 is a special-study source conflict: Neoseeker's date-specific May walkthrough says the player can study with Yosuke and Chie, while TenSquare3's per-Social-Link optional-event index records a Study event under Chariot/Chie only. These may describe a group opportunity versus an individual Social Link Study marker, but the sources do not resolve the difference. Preserve both claims; do not turn ordinary desk study into a Social Link event."
      : "The reviewed date-specific early walkthrough references and TenSquare3 per-Social-Link optional-event index list no special Social Link Study event for this date. This is a source-scoped no-entry for special/group Study events only. It does not mean ordinary desk study is unavailable; story restrictions and the datebook's separate time-slot applicability still govern.",
    sources
  }];
}));
const julyStudyActivitiesRemainderDates = [
  ...Array.from({length:10},(_,i)=>"2011-07-"+String(i+1).padStart(2,"0")),
  ...Array.from({length:14},(_,i)=>"2011-07-"+String(i+18).padStart(2,"0"))
];
const julyStudyActivitiesRemainderAudit = Object.fromEntries(julyStudyActivitiesRemainderDates.map(date => [date,{
  status:"verified_no_entry",
  applicability:"unknown",
  value:[],
  detail:"The TenSquare3 per-Social-Link optional-event index lists no special Study event on this date, and the reviewed July date-specific walkthrough references do not identify a Social Link/group Study event. This is a source-scoped no-entry for special study events only. Ordinary solo desk study can still be chosen when the evening slot is free; this record does not promise that the slot is available.",
  sources:["tenSquareOptionalEvents","tenSquareJulyXbsx","neoseekerJuly","goldenCalendar"]
}]));

// Shared Adachi slot rules for the date-specific candidate checks below.
const augustNovemberAdachiScheduleRules = {
  daytimeLocation:"Junes entrance",
  nighttimeRankUpLocation:"Moel Gas Station, South Shopping District",
  rankTiming:{"1-2":"afternoon","3-5":"evening","6":"afternoon"},
  genericHangouts:"Adachi has generic afternoon Junes hangouts only; he has no generic nighttime hangout.",
  oneRankUpPerDay:true,
  nightOnlyDates:["2011-08-23","2011-09-01","2011-10-06"],
  deadline:"Reach rank 6 by the end of 2011-11-01.",
  sources:["rpgSiteAdachi","megatenAdachi"]
};
// Date-specific Adachi candidate cross-checks are deliberately narrower than the
// monthly candidate lists: they verify one named candidate's date/slot rules only.
const augustNovemberWalkthroughCandidateCrossChecks = {
  "2011-08-23":{candidate:"Adachi (Jester)",slot:"night_only_rank_up",detail:"Daytime is occupied by a protagonist commitment; only an evening Adachi rank-up candidate remains. Ordinary hangouts are daytime, while rank-up timing changes with rank."},
  "2011-08-25":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; rank 3–5 rank-up scenes may instead be at Moel Gas Station in the evening."},
  "2011-09-01":{candidate:"Adachi (Jester)",slot:"night_only_rank_up",detail:"Daytime is occupied by a protagonist commitment; only an evening Adachi rank-up candidate remains."},
  "2011-09-19":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-09-20":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-09-21":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-09-23":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-09-24":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-09-27":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-09-30":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-10-06":{candidate:"Adachi (Jester)",slot:"night_only_rank_up",detail:"Daytime is occupied by a protagonist commitment; only an evening Adachi rank-up candidate remains."},
  "2011-10-12":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-10-21":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-10-24":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-10-26":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Daytime Junes candidate; evening location is rank-up dependent."},
  "2011-11-01":{candidate:"Adachi (Jester)",slot:"daytime_candidate",detail:"Final listed Adachi availability date; daytime Junes candidate. Preserve the separate rank-6 progression cutoff."}
};
Object.entries(augustNovemberWalkthroughCandidateCrossChecks).forEach(([date,check])=>{
  const row=augustNovemberWalkthroughReferenceAudit[date];
  if(row){
    row.candidateCrossChecks=[check];
    row.sources=[...new Set([...row.sources,"rpgSiteAdachi","megatenAdachi"])];
  }
});

// The one-route Social Activities Breakdown index is a candidate calendar, not an
// exhaustive schedule. Keep these optional evening events separate from ordinary
// day/night Social Link meeting candidates.
const augustNovemberEveningHangoutAudit = {
  "2011-08-03":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Chie",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Chie evening hangout on this date. This is an optional non-rank-up candidate, not a guaranteed appearance or an exhaustive list. Apply the per-link prior-hangout, rank/romance and route conditions where listed; the activity occupies the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-08-04":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Rise",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Rise evening hangout on this date. Candidate only; preserve the per-link previous-event and relationship conditions and the evening time-slot restriction.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-08-05":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Ayane",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes an Ayane evening hangout on this date. Candidate only; relationship/route conditions may apply and the activity occupies the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-08-07":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Yukiko",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Yukiko evening hangout on this date. Candidate only; preserve the per-link previous-event and romance conditions where listed.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-08-09":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Ai",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes an Ai evening hangout on this date. Candidate only; Ai's relationship/route restrictions remain relevant and the activity occupies the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-09-04":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Chie",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Chie evening hangout on this date. Candidate only; use the per-link table for prior-event, rank and route conditions. The activity occupies the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-09-05":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Rise",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Rise evening hangout on this date. Candidate only; preserve previous-event and romance conditions where listed.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-09-06":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Ai",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes an Ai evening hangout on this date. Candidate only; preserve relationship/route restrictions and the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-09-16":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Ayane",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes an Ayane evening hangout on this date. Candidate only; preserve the relationship/route branch and evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-09-25":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Yukiko",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Yukiko evening hangout on this date. Candidate only; prior hangout and romance conditions may apply.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-10-03":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Rise",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Rise evening hangout on this date. Candidate only; preserve the per-link previous-event and relationship conditions.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-10-07":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Ayane",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes an Ayane evening hangout on this date. Candidate only; preserve the relationship route and evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-10-11":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Ai",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes an Ai evening hangout on this date. Candidate only; preserve rank/romance conditions and the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-10-12":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Chie",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Chie evening hangout on this date. Candidate only; preserve per-link previous-event conditions and the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-10-21":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Yukiko",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Yukiko evening hangout on this date. Candidate only; preserve previous-event and romance conditions where listed.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-10-26":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Naoto",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Naoto evening hangout on this date. Candidate only; preserve per-link conditions and the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-11-13":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Yukiko",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Yukiko evening hangout on this date. Candidate only; preserve previous-event and romance conditions where listed.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-11-14":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Rise",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Rise evening hangout on this date. Candidate only; preserve prior-event/relationship conditions and the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-11-16":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Naoto",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Naoto evening hangout on this date. Candidate only; preserve per-link conditions and the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-11-22":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Ai",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes an Ai evening hangout on this date. Candidate only; preserve relationship conditions and the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-11-27":{status:"indexed_unverified",applicability:"conditional",value:[{character:"Chie",timeSlot:"evening"}],detail:"TenSquare3's one-route Social Activities Breakdown indexes a Chie evening hangout on this date. Candidate only; preserve previous-event conditions and the evening slot.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]}
};

// Date-indexed movie/scooter outing candidates. These are not phone-call or
// invitation-trigger records, and a listed date does not prove acceptance.
const augustNovemberOptionalOutingAudit = {
  "2011-08-11":{status:"indexed_unverified",applicability:"conditional",value:[{type:"movie",character:"Chie",title:"Return of the Trial of the Dragon"}],detail:"TenSquare3's Movies index lists a Chie movie outing on this date. This is a date-indexed outing candidate, not an invitation-trigger date or proof the invitation was accepted; preserve movie access and save/route conditions.",sources:["tenSquareSocialActivities"]},
  "2011-09-02":{status:"indexed_unverified",applicability:"conditional",value:[{type:"movie",character:"Yukiko",title:"One Missed Text"}],detail:"TenSquare3's Movies index lists a Yukiko movie outing on this date. This is an outing candidate only; do not infer the phone/invitation trigger or accepted state from the movie date.",sources:["tenSquareSocialActivities"]},
  "2011-09-05":{status:"indexed_unverified",applicability:"conditional",value:[{type:"scooter_ride",character:"Kanji"}],detail:"TenSquare3's Bike Rides index lists a Kanji ride on this date. Availability depends on scooter progression and prior ride/unlock state; the index is not proof the outing was accepted.",sources:["tenSquareSocialActivities"]},
  "2011-09-13":{status:"indexed_unverified",applicability:"conditional",value:[{type:"scooter_ride",character:"Kanji"}],detail:"TenSquare3's Bike Rides index lists a second Kanji ride on this date. Preserve ride progression and prior-ride prerequisites; this is not an invitation trigger or guaranteed accepted outing.",sources:["tenSquareSocialActivities"]},
  "2011-10-12":{status:"indexed_unverified",applicability:"conditional",value:[{type:"movie",character:"Kanji",title:"Dachiko Story"}],detail:"TenSquare3's Movies index lists a Kanji movie outing on this date. The listing is a candidate date only; do not merge it with the separate Social Link Study or other events on this date.",sources:["tenSquareSocialActivities"]},
  "2011-11-02":{status:"indexed_unverified",applicability:"conditional",value:[{type:"scooter_ride",character:"Yukiko"}],detail:"TenSquare3's Bike Rides index lists a Yukiko ride on this date. Availability depends on scooter progression and prior ride/unlock state; acceptance is not established by the index.",sources:["tenSquareSocialActivities"]},
  "2011-11-04":{status:"indexed_unverified",applicability:"conditional",value:[{type:"movie",character:"Rise",title:"Roman Paid Holiday"}],detail:"TenSquare3's Movies index lists a Rise movie outing on this date. This is a date-indexed outing candidate, not proof that the invitation was triggered or accepted.",sources:["tenSquareSocialActivities"]},
  "2011-11-12":{status:"indexed_unverified",applicability:"conditional",value:[{type:"scooter_ride",character:"Yukiko"}],detail:"TenSquare3's Bike Rides index lists a Yukiko ride on this date. Preserve scooter unlock/prior-ride conditions; the date index does not establish accepted state.",sources:["tenSquareSocialActivities"]},
  "2011-11-27":{status:"indexed_unverified",applicability:"conditional",value:[{type:"scooter_ride",character:"Yukiko"}],detail:"TenSquare3's Bike Rides index lists a Yukiko ride on this date. Preserve scooter unlock/prior-ride conditions; the date index does not establish accepted state.",sources:["tenSquareSocialActivities"]}
};

// Day Off Invites index dates are kept separate from the accepted movie/ride
// outings and from phone-call triggers. The guide's index alone does not establish
// the trigger mechanism or whether the player accepted the invitation.
const augustNovemberDayOffInviteIndex = {
  "2011-08-03":{status:"indexed_unverified",applicability:"conditional",value:[{invitees:["Ai"]}],detail:"TenSquare3's Day Off Invites index lists Ai on this date. Treat this as an invitation-index entry only; the source does not establish the phone trigger, acceptance or a completed outing.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-08-05":{status:"indexed_unverified",applicability:"conditional",value:[{invitees:["Naoki","Ayane"]}],detail:"TenSquare3's Day Off Invites index lists Naoki and Ayane on this date. Keep this invitation-index entry separate from any accepted day-off outing and from phone-call timing.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-08-08":{status:"indexed_unverified",applicability:"conditional",value:[{invitees:["Ai","Teddie","Yosuke"]}],detail:"TenSquare3's Day Off Invites index lists Ai, Teddie and Yosuke on this date. The per-link index separately records an Ai phone-call condition; do not assume every invitee shares that trigger or that any invitation was accepted.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-08-10":{status:"indexed_unverified",applicability:"conditional",value:[{invitees:["Daisuke","Nanako"]}],detail:"TenSquare3's Day Off Invites index lists Daisuke and Nanako on this date. This is not proof of an accepted outing or a phone trigger; retain the index date and invitees only.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-10-02":{status:"indexed_unverified",applicability:"conditional",value:[{invitees:["Kanji","Yukiko","Chie","Rise"]}],detail:"TenSquare3's Day Off Invites index lists Kanji, Yukiko, Chie and Rise on this date. Keep the invite list separate from the per-link phone-call and accepted-outing records.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-10-16":{status:"indexed_unverified",applicability:"conditional",value:[{invitees:["Yosuke","Rise","Chie","Yukiko"]}],detail:"TenSquare3's Day Off Invites index lists Yosuke, Rise, Chie and Yukiko on this date. This is an index entry only; it does not establish the invitation trigger or acceptance.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]},
  "2011-10-31":{status:"indexed_unverified",applicability:"conditional",value:[{invitees:["Yosuke"]}],detail:"TenSquare3's Day Off Invites index lists Yosuke on this date. Keep this invitation-index entry distinct from the Halloween preparation activity, the invitation trigger and whether the player accepted.",sources:["tenSquareSocialActivities","tenSquareOptionalEvents"]}
};

// Per-link phone-call follow-ups and accepted-invite conditions from TenSquare3's
// Optional Events tables. A listed condition is not proof the player accepted it.
const augustNovemberPhoneCallFollowUpAudit = {
  "2011-08-05":{status:"indexed_unverified",applicability:"conditional",value:[{type:"accepted_invite_follow_up",inviteAcceptance:"Accept Naoki's Invite",affectedLinks:["Naoki (Hanged Man)"],pointBonus:10,sourceSection:"Emperor (Kanji)"}],detail:"The Optional Events table records a phone-call follow-up after accepting Naoki's invite, awarding +10 Hanged Man points. The invite's appearance and acceptance remain save-dependent.",sources:["tenSquareOptionalEvents"]},
  "2011-08-08":{status:"indexed_unverified",applicability:"conditional",value:[{type:"accepted_invite_follow_up",inviteAcceptance:"Accept Ai's Invite",affectedLinks:["Ai (Moon)"],pointBonus:10,sourceSection:"Magician (Yosuke)"}],detail:"The Optional Events table records a phone-call follow-up after accepting Ai's invite, awarding +10 Moon points. Keep this separate from the Day Off Invites index entry and do not infer acceptance.",sources:["tenSquareOptionalEvents"]},
  "2011-08-10":{status:"indexed_unverified",applicability:"conditional",value:[{type:"accepted_invite_follow_up",inviteAcceptance:"Accept Strength's Invite",affectedLinks:["Nanako (Justice)"],pointBonus:10,routeVariants:[{route:"Football / Daisuke",rankCondition:"Below Rank 10"},{route:"Basketball / Kou",rankCondition:"Below Rank 4, or Above Rank 7"}]}],detail:"The Optional Events tables record a Nanako phone-call follow-up after accepting the Strength invite. Daisuke and Kou sections state different rank conditions; preserve the club-route variants instead of merging them.",sources:["tenSquareOptionalEvents"]},
  "2011-08-21":{status:"indexed_unverified",applicability:"conditional",value:[{type:"relationship_dependent_phone_event",variants:[
    {link:"Yukiko",condition:"Rank 9/10 (Romance)",outcome:"+15 Closer"},
    {link:"Chie",condition:"Rank 9/10 (Romance)",outcome:"+15 Closer"},
    {link:"Rise",condition:"No rank condition listed",outcome:"+15 Closer"},
    {link:"Ai",condition:"Rank 3 or Above",outcome:"+15 Closer"},
    {link:"Ayane",condition:"Rank 3 or Above",outcome:"+15 Closer"},
    {link:"Yumi",condition:"Below Rank 2, or Rank 10 (Romance)",outcome:"+15 Closer"}
  ]},{type:"relationship_dependent_phone_event",condition:"Reject All Invites (Go Alone)",outcome:"+05 All Girls (Girlfriend)"}],detail:"The guide lists multiple route/relationship-dependent phone-call variants on this date. Keep the per-Social-Link rank/romance conditions and the separate all-girls girlfriend condition; do not represent this as a generic invitation trigger.",sources:["tenSquareOptionalEvents"]},
  "2011-08-28":{status:"indexed_unverified",applicability:"conditional",value:[{type:"social_link_event_call",link:"Rise (Lovers)",pointBonus:null,condition:"Social Link Event"}],detail:"The Optional Events table lists a Rise Social Link Event phone call. It is not listed as a day-off invitation trigger.",sources:["tenSquareOptionalEvents"]},
  "2011-09-04":{status:"indexed_unverified",applicability:"conditional",value:[{type:"social_link_event_call",link:"Yukiko (Priestess)",pointBonus:null,condition:"Social Link Event"}],detail:"The Optional Events table lists a Yukiko Social Link Event phone call. It is not listed as a day-off invitation trigger.",sources:["tenSquareOptionalEvents"]},
  "2011-09-25":{status:"indexed_unverified",applicability:"conditional",value:[{type:"phone_call_event",link:"Ai (Moon)",pointBonus:10,condition:"No additional condition listed"}],detail:"The Optional Events table lists an Ai phone call awarding +10 Moon points. No invitation acceptance condition is supplied in the table.",sources:["tenSquareOptionalEvents"]},
  "2011-10-02":{status:"source_conflict",applicability:"conditional",value:[{type:"accepted_invite_follow_up",inviteAcceptance:"Accept Chie's Invite",sourceVariants:[
    {sourceSection:"Priestess (Yukiko)",affectedLinks:["Chie","Kanji","Rise"]},
    {sourceSection:"Emperor (Kanji)",affectedLinks:["Chie","Rise","Yukiko"]},
    {sourceSection:"Lovers (Rise)",affectedLinks:["Chie","Kanji","Yukiko"]},
    {sourceSection:"Chariot (Chie)",affectedLinks:["Kanji","Rise","Yukiko"],condition:"No acceptance condition shown"}
  ]}],detail:"The Optional Events tables link an October 2 phone-call follow-up to accepting Chie's invite, but the affected Social Link lists differ by section and one section omits the acceptance condition. Preserve these source variants; do not flatten them into one guaranteed recipient list.",sources:["tenSquareOptionalEvents"]},
  "2011-10-16":{status:"source_conflict",applicability:"conditional",value:[{type:"accepted_invite_follow_up",inviteAcceptance:"Accept Yosuke's Invite",sourceVariants:[
    {sourceSection:"Priestess (Yukiko)",affectedLinks:["Chie","Rise","Yosuke"]},
    {sourceSection:"Lovers (Rise)",affectedLinks:["Chie","Yosuke","Yukiko"]},
    {sourceSection:"Chariot (Chie)",affectedLinks:["Rise","Yosuke","Yukiko"]}
  ]},{type:"phone_call_event",sourceSection:"Magician (Yosuke)",affectedLinks:["Chie","Rise","Yukiko"],condition:"No acceptance condition shown"}],detail:"The Optional Events tables list October 16 phone-call bonuses across several Social Links. Recipient lists and whether Yosuke's invite must be accepted vary by section; retain the variants rather than inventing a single trigger.",sources:["tenSquareOptionalEvents"]},
  "2011-11-22":{status:"indexed_unverified",applicability:"conditional",value:[
    {type:"accepted_invite_follow_up",inviteAcceptance:"Accept Yosuke's Invite; go to the room to receive the call",affectedLinks:["Yosuke (Magician)"],pointBonus:10,sourceSection:"Strength (Daisuke)"},
    {type:"accepted_invite_follow_up",inviteAcceptance:"Accept Strength's Invite",affectedLinks:["Strength (Football/Basketball route)"],pointBonus:10,sourceSection:"Magician (Yosuke)"}
  ],detail:"The Optional Events tables record separate November 22 phone-call follow-ups: one requires accepting Yosuke's invite and going to the room; another requires accepting the Strength invite. Keep these as two separate trigger chains.",sources:["tenSquareOptionalEvents"]}
};
// Incoming invitation calls/asks are distinct from the phone-call follow-ups
// recorded in augustNovemberPhoneCallFollowUpAudit.
const augustNovemberPhoneInvitationTriggerAudit = {
  "2011-08-03":{status:"indexed_unverified",applicability:"conditional",value:[{type:"incoming_phone_invitation",caller:"Ai",invitees:["Ai"],trigger:"Ai calls to invite the protagonist to hang out today",acceptanceRequired:true}],detail:"Neoseeker's August 3 walkthrough says Ai calls to hang out today; TenSquare3's Day Off Invites index also lists Ai. The call is an invitation trigger, not proof the invitation was accepted.",sources:["neoseekerAugust","tenSquareSocialActivities"]},
  "2011-08-05":{status:"indexed_unverified",applicability:"conditional",value:[{type:"incoming_phone_invitation",caller:"Naoki",invitees:["Naoki","Ayane"],trigger:"Naoki calls to invite the protagonist to hang out today",clubRouteVariants:[{route:"Music",additionalPerson:"Ayane"},{route:"Drama",additionalPerson:null}],acceptanceRequired:true}],detail:"Neoseeker says Naoki calls; Ayane joins only on the Music Club route, while the Drama Club route is Naoki only. TenSquare's Day Off Invites index lists Naoki/Ayane. Preserve the club branch and do not infer acceptance.",sources:["neoseekerAugust","tenSquareSocialActivities"]},
  "2011-08-08":{status:"indexed_unverified",applicability:"conditional",value:[{type:"incoming_phone_invitation",caller:"Ai",invitees:["Ai","Yosuke","Teddie"],trigger:"Ai calls to invite the protagonist to hang out today; group relationship points follow",acceptanceRequired:true}],detail:"Neoseeker and TenSquare3 both list Ai's invitation with Yosuke and Teddie. This is a special day-off event, not a daytime Social Link candidate or a regular evening meeting.",sources:["neoseekerAugust","tenSquareSocialActivities"]},
  "2011-10-16":{status:"source_conflict",applicability:"conditional",value:[{type:"incoming_phone_invitation",caller:"Yosuke",trigger:"Yosuke calls a group study session",sourceVariants:[{source:"Neoseeker October",participants:["Chie","Yukiko","Rise","Naoto"],eventType:"group study session"},{source:"TenSquare3 October",participants:["Yosuke","Rise","Chie","Yukiko"],eventType:"day-off invite"}],acceptanceRequired:true}],detail:"Neoseeker describes Yosuke calling a study session with Chie, Yukiko, Rise and Naoto; TenSquare3's Day Off Invites index and daily route describe accepting Yosuke's invite with Yosuke, Rise, Chie and Yukiko. Preserve the participant/event-type difference; do not merge this into Social Link progression or assume identical events.",sources:["neoseekerOctober","tenSquareMonthlyWalkthroughXbsx","tenSquareSocialActivities"]},
  "2011-10-31":{status:"indexed_unverified",applicability:"conditional",value:[{type:"incoming_phone_invitation",caller:"Yosuke",invitees:["Yosuke"],trigger:"Yosuke calls about Halloween preparations",eventType:"optional holiday preparation",acceptanceRequired:true}],detail:"Neoseeker describes Yosuke calling for Halloween preparations; TenSquare3's Day Off Invites index lists Yosuke on this date. Keep this optional holiday event separate from ordinary day-off outings and from the invitation index itself.",sources:["neoseekerOctober","tenSquareSocialActivities"]},
  "2011-11-22":{status:"indexed_unverified",applicability:"conditional",value:[{type:"incoming_phone_invitation",caller:"Yosuke",invitees:["Yosuke","Daisuke"],trigger:"Yosuke calls about hanging out tomorrow; Daisuke also comes along",followUpDate:"2011-11-23",acceptanceRequired:true}],detail:"Neoseeker's November 22 walkthrough says Yosuke calls about hanging out the following day and Daisuke also comes along. Keep this incoming invitation separate from the Optional Events table's phone-call bonuses and the November 22–24 Nanako-visit choice records.",sources:["neoseekerNovember","tenSquareMonthlyWalkthroughXbsx"]}
};
const augustNovemberNonPhoneInvitationTriggerAudit = {
  "2011-08-10":{status:"indexed_unverified",applicability:"conditional",value:[{type:"direct_invitation",caller:"Kou",invitees:["Kou","Daisuke","Nanako"],trigger:"Kou asks the protagonist to hang out today",acceptanceRequired:true,route:"Basketball / Strength"}],detail:"Neoseeker and TenSquare3 describe Kou's daytime invitation; the guide notes relationship points with Daisuke and Nanako and a one-time book reward. This is an in-person ask, not a phone call.",sources:["neoseekerAugust","tenSquareMonthlyWalkthroughXbsx"]},
  "2011-08-21":{status:"conditional_entry",applicability:"conditional",value:[{type:"festival_invitation",invitees:["Yukiko","Chie","Rise","Ai","Ayane"],relationshipCondition:"Invite eligibility depends on relationship state; Neoseeker specifically says Yukiko/Chie require their romance route",trigger:"Girls' Summer Festival invitations; player chooses one, declines others, goes alone or stays home",acceptanceRequired:true}],detail:"The Summer Festival is a special daytime invitation sequence, not an ordinary daytime candidate list. Neoseeker notes that Yukiko/Chie invites require their relationship route; do not assume every girl calls or that every invitation can be accepted simultaneously.",sources:["neoseekerAugust","tenSquareMonthlyWalkthroughXbsx"]},
  "2011-10-02":{status:"indexed_unverified",applicability:"conditional",value:[{type:"direct_invitation",caller:"Chie",invitees:["Chie","Kanji","Yukiko","Rise"],trigger:"Chie invites the protagonist out today",acceptanceRequired:true}],detail:"Neoseeker and TenSquare3 both describe Chie's daytime group invitation with Kanji, Yukiko and Rise. Keep it separate from the regular daytime candidate pool and the phone-call follow-up condition.",sources:["neoseekerOctober","tenSquareMonthlyWalkthroughXbsx"]}
};
const augustNovemberPhoneInvitationEvidenceAudit = (() => {
  const dates=[...new Set([...Object.keys(augustNovemberPhoneInvitationTriggerAudit),...Object.keys(augustNovemberPhoneCallFollowUpAudit)])];
  return Object.fromEntries(dates.map(date=>{
    const incoming=augustNovemberPhoneInvitationTriggerAudit[date];
    const followup=augustNovemberPhoneCallFollowUpAudit[date];
    const acceptedFollowUps=(followup?.value||[]).filter(x=>x.type==="accepted_invite_follow_up");
    const value=[...(incoming?.value||[]),...acceptedFollowUps];
    const status=[incoming?.status,followup?.status].includes("source_conflict")?"source_conflict":"indexed_unverified";
    return [date,{status,applicability:"conditional",value,detail:[incoming?.detail,acceptedFollowUps.length?followup.detail:null].filter(Boolean).join(" "),sources:[...new Set([...(incoming?.sources||[]),...(acceptedFollowUps.length?followup.sources:[])])]}];
  }));
})();

const augustNovemberAcceptedInviteTriggerAudit = Object.fromEntries(
  Object.entries(augustNovemberPhoneCallFollowUpAudit)
    .filter(([,row])=>row.value.some(x=>x.type==="accepted_invite_follow_up"))
    .map(([date,row])=>[date,{
      status:row.status,applicability:row.applicability,
      value:row.value.filter(x=>x.type==="accepted_invite_follow_up"),
      detail:"This is an explicit accepted-invite condition from the per-link Optional Events table. The invitation must actually be received and accepted; the date index does not establish acceptance on the player's save.",
      sources:row.sources
    }])
);
const augustNovemberInvitationTriggerAudit = (() => {
  const dates=[...new Set([...Object.keys(augustNovemberPhoneInvitationTriggerAudit),...Object.keys(augustNovemberNonPhoneInvitationTriggerAudit),...Object.keys(augustNovemberAcceptedInviteTriggerAudit)])];
  return Object.fromEntries(dates.map(date=>{
    const rows=[augustNovemberPhoneInvitationTriggerAudit[date],augustNovemberNonPhoneInvitationTriggerAudit[date],augustNovemberAcceptedInviteTriggerAudit[date]].filter(Boolean);
    const value=rows.flatMap(x=>x.value||[]);
    const status=rows.some(x=>x.status==="source_conflict")?"source_conflict":rows.some(x=>x.status==="conditional_entry")?"conditional_entry":"indexed_unverified";
    return [date,{status,applicability:"conditional",value,detail:"Invitation eligibility/trigger and accepted-invite requirements are source-indexed separately from the outing itself. The invitation must actually be received and accepted before a related event is available.",sources:[...new Set(rows.flatMap(x=>x.sources||[]))]}];
  }));
})();
const augustNovemberDayOffOutingChoiceAudit = {
  "2011-11-22":{status:"conditional_entry",applicability:"conditional",value:[{type:"Nanako_visit_choice",sourceVariants:[{source:"TenSquare3 Optional Events",playerAction:"Invite Yosuke"},{source:"Neoseeker November",playerAction:"Talk to Yosuke to visit Nanako"}],acceptedStateRequired:true,acceptedStateConfirmed:false},{type:"next_day_phone_invitation",character:"Yosuke",followUpDate:"2011-11-23",additionalParticipant:"Daisuke",acceptedStateRequired:true,acceptedStateConfirmed:false}],detail:"Neoseeker says the player can talk to Yosuke to visit Nanako today; if the player goes to the room, Yosuke calls about hanging out tomorrow and Daisuke joins. TenSquare3's Optional Events table lists 'Invite Yosuke'. Keep today's Nanako visit separate from the next-day accepted outing.",sources:["tenSquareOptionalEvents","neoseekerNovember"]},
  "2011-11-23":{status:"conditional_entry",applicability:"conditional",value:[{type:"accepted_invitation_follow_up_outing",character:"Yosuke",additionalParticipant:"Daisuke",trigger:"Accept Yosuke's November 22 phone invitation",acceptedStateRequired:true,acceptedStateConfirmed:false,relationshipVariant:"If dating both Rise and Ayane/Yumi, an additional movie-related scene is listed"},{type:"Nanako_visit_choice",sourceVariants:[{source:"TenSquare3 Optional Events",playerAction:"Invite Chie"},{source:"Neoseeker November",playerAction:"Talk to Chie or Naoto to visit Nanako"}],acceptedStateRequired:true,acceptedStateConfirmed:false}],detail:"Neoseeker confirms the Yosuke/Daisuke follow-up outing if the November 22 invitation was accepted, with a further relationship-dependent scene if both Rise and Ayane/Yumi are romantic partners. A separate Nanako visit can be initiated through Chie or Naoto; TenSquare3's route table records Chie. These are separate optional choices, not guaranteed events.",sources:["tenSquareOptionalEvents","neoseekerNovember"]},
  "2011-11-24":{status:"conditional_entry",applicability:"conditional",value:[{type:"Nanako_visit_choice",sourceVariants:[{source:"TenSquare3 Optional Events",playerAction:"Invite Rise"},{source:"Neoseeker November",playerAction:"Talk to Kanji or Rise to visit Nanako"}],acceptedStateRequired:true,acceptedStateConfirmed:false}],detail:"TenSquare3 lists Rise as the optional invite choice; Neoseeker says either Kanji or Rise can initiate the Nanako visit. The invitation must be chosen; do not infer acceptance or show both routes as simultaneous.",sources:["tenSquareOptionalEvents","neoseekerNovember"]}
};
const augustNovemberScooterProgressionRules = {
  licenseTiming:{status:"source_conflict",candidates:["2011-06-08","2011-06-09"],detail:"Quest Compendium lists the scooter license as obtained automatically June 8; Neoseeker's June 9 walkthrough describes the license outing with Yosuke, and the Megami Tensei Wiki describes scooter unlocking on June 9. Keep the event/availability timing distinction unresolved."},
  areaUnlocks:{shortRidesRequired:3,shortRideUnlock:"Okina City",longRideCourageRequirement:3,longRidesRequired:3,longRideUnlock:"Shichiri Beach",soloLongRideProgressionDates:["2011-09-02","2011-09-06","2011-09-07"]},
  partyMemberRides:{appearanceStartDate:"2011-08-25",firstConfirmedRideDate:"2011-08-26",tripsForFullSkillSet:5,skillPerTrip:"A new skill, unlocked sequentially",riseException:"Rise gains an All-Out Attack bonus instead of new combat skills",timeSlot:"daytime",socialLinkRankUp:false,postSkillSetRide:"After the five-skill sequence, a ride can be used to re-learn a previously deleted skill"},
  scheduleIndexLimit:"TenSquare3's five August–November bike-ride entries are one-route schedule examples. Neoseeker lists 45 party-member ride date/character candidates across August–November; these are still conditional availability candidates, not guaranteed or accepted rides.",
  sources:["questCompendiumBikeRides","megatenWikiScooters","neoseekerJune","neoseekerAugust","neoseekerSeptember","neoseekerOctober","neoseekerNovember"]
};

// Neoseeker's date-specific scooter ride availability is broader than
// TenSquare3's five-date one-route Bike Rides schedule. Preserve both lists.
const augustNovemberNeoseekerScooterRideCandidates = {
  "2011-08-26":["Yosuke"],
  "2011-09-04":["Rise"],"2011-09-05":["Kanji"],"2011-09-07":["Chie"],
  "2011-09-11":["Chie"],"2011-09-12":["Rise"],"2011-09-13":["Kanji"],
  "2011-09-18":["Yukiko"],"2011-09-19":["Rise"],"2011-09-20":["Yosuke"],
  "2011-09-21":["Chie"],"2011-09-22":["Rise"],"2011-09-23":["Kanji"],
  "2011-09-24":["Yukiko"],"2011-09-25":["Teddie"],"2011-09-27":["Yosuke"],
  "2011-09-28":["Chie"],"2011-09-29":["Rise"],"2011-09-30":["Yukiko"],
  "2011-10-02":["Teddie"],"2011-10-03":["Kanji"],"2011-10-13":["Teddie"],
  "2011-10-16":["Yukiko"],"2011-10-20":["Rise"],"2011-10-21":["Kanji"],
  "2011-10-23":["Chie"],"2011-10-24":["Kanji"],"2011-10-26":["Yosuke"],
  "2011-10-31":["Naoto"],
  "2011-11-01":["Yosuke"],"2011-11-02":["Yukiko"],"2011-11-07":["Teddie"],
  "2011-11-08":["Kanji"],"2011-11-09":["Chie"],"2011-11-10":["Teddie"],
  "2011-11-12":["Yukiko"],"2011-11-13":["Naoto"],"2011-11-14":["Rise"],
  "2011-11-15":["Yosuke"],"2011-11-16":["Chie"],"2011-11-17":["Teddie"],
  "2011-11-22":["Kanji"],"2011-11-23":["Rise"],"2011-11-24":["Teddie"],
  "2011-11-25":["Yosuke"],"2011-11-27":["Yukiko"]
};
const augustNovemberScooterRideCandidateAudit = Object.fromEntries(
  Object.entries(augustNovemberNeoseekerScooterRideCandidates).map(([date,characters])=>{
    const tenSquare=(augustNovemberOptionalOutingAudit[date]?.value||[]).filter(x=>x.type==="scooter_ride");
    const matches=characters.filter(name=>tenSquare.some(x=>x.character===name));
    const month=Number(date.slice(5,7));
    const source=({8:"neoseekerAugust",9:"neoseekerSeptember",10:"neoseekerOctober",11:"neoseekerNovember"})[month];
    return [date,{
      status:"indexed_unverified",applicability:"conditional",
      value:characters.map(character=>({type:"scooter_ride",character,timeSlot:"daytime",candidateOnly:true,acceptanceConfirmed:false})),
      neoseekerCandidates:characters,tenSquareScheduleCandidates:tenSquare,
      crossSourceMatches:matches,
      detail:"Neoseeker lists this party member as available for a scooter ride. This is a daytime candidate, not proof the player took the ride. The outing consumes the daytime slot and requires scooter progression; compare the separate TenSquare3 one-route schedule without treating its omissions as negative evidence.",
      sources:[source,"tenSquareSocialActivities","questCompendiumBikeRides"]
    }];
  })
);
const augustNovemberMovieInvitationTriggerAudit = {
  "2011-08-01":{status:"indexed_unverified",applicability:"conditional",value:[{type:"movie_invitation_trigger",character:"Chie",contactMethod:"room_prompt",trigger:"If the player goes to their room, Chie asks them to watch a movie today",acceptanceRequired:true}],detail:"Neoseeker lists a Chie movie invitation prompt on this date. Keep the trigger separate from the TenSquare3 movie-date index; the invitation must be accepted.",sources:["neoseekerAugust","tenSquareSocialActivities"]},
  "2011-09-01":{status:"indexed_unverified",applicability:"conditional",value:[{type:"movie_invitation_trigger",character:"Yukiko",contactMethod:"text",trigger:"Yukiko texts asking the player to watch a movie",acceptanceRequired:true,possibleOutingDate:"2011-09-02"}],detail:"Neoseeker records a Yukiko text invitation on September 1; TenSquare3's separate movie index lists a Yukiko outing on September 2. Preserve trigger date and candidate outing date separately.",sources:["neoseekerSeptember","tenSquareSocialActivities"]},
  "2011-10-01":{status:"indexed_unverified",applicability:"conditional",value:[{type:"movie_invitation_trigger",character:"Kanji",contactMethod:"text",trigger:"Kanji texts about watching a movie today",acceptanceRequired:true}],detail:"Neoseeker records a Kanji movie text on October 1; TenSquare3 separately indexes a Kanji movie outing on October 12. These are source-specific route/date entries, not a confirmed single invitation chain.",sources:["neoseekerOctober","tenSquareSocialActivities"]},
  "2011-11-02":{status:"indexed_unverified",applicability:"conditional",value:[{type:"movie_invitation_trigger",character:"Rise",contactMethod:"text",trigger:"If the player goes to their room, Rise texts about watching a movie",acceptanceRequired:true,possibleOutingDates:["2011-11-03","2011-11-04"]}],detail:"Neoseeker records a Rise movie text on November 2 and a route action to invite Rise to Okina City on November 3; TenSquare3's separate movie index lists Rise on November 4. Preserve both candidate dates and the invitation/acceptance dependency.",sources:["neoseekerNovember","tenSquareSocialActivities"]}
};
const augustNovemberMovieOutingRouteCandidates = {
  "2011-08-01":[{character:"Chie",source:"Neoseeker August",type:"movie",triggerDate:"2011-08-01",acceptedStateConfirmed:false}],
  "2011-08-11":[{character:"Chie",source:"TenSquare3 Social Activities",type:"movie",acceptedStateConfirmed:false}],
  "2011-09-02":[{character:"Yukiko",source:"TenSquare3 Social Activities",type:"movie",triggerDate:"2011-09-01",acceptedStateConfirmed:false}],
  "2011-10-01":[{character:"Kanji",source:"Neoseeker October",type:"movie",acceptedStateConfirmed:false}],
  "2011-10-12":[{character:"Kanji",source:"TenSquare3 Social Activities",type:"movie",acceptedStateConfirmed:false}],
  "2011-11-03":[{character:"Rise",source:"Neoseeker November",type:"movie",triggerDate:"2011-11-02",acceptedStateConfirmed:false}],
  "2011-11-04":[{character:"Rise",source:"TenSquare3 Social Activities",type:"movie",triggerDate:"2011-11-02",acceptedStateConfirmed:false}]
};
const augustNovemberOptionalOutingEvidenceAudit = (() => {
  const dates=[...new Set([...Object.keys(augustNovemberOptionalOutingAudit),...Object.keys(augustNovemberDayOffOutingChoiceAudit),...Object.keys(augustNovemberScooterRideCandidateAudit),...Object.keys(augustNovemberMovieOutingRouteCandidates)])];
  return Object.fromEntries(dates.map(date=>{
    const schedule=augustNovemberOptionalOutingAudit[date];
    const dayOff=augustNovemberDayOffOutingChoiceAudit[date];
    const scooter=augustNovemberScooterRideCandidateAudit[date];
    const movie=augustNovemberMovieOutingRouteCandidates[date]||[];
    const value=[...(schedule?.value||[]),...(scooter?.value||[]),...(dayOff?.value||[]),...movie];
    const sources=[...new Set([...(schedule?.sources||[]),...(scooter?.sources||[]),...(dayOff?.sources||[]),...(movie.length?["neoseekerAugust","neoseekerSeptember","neoseekerOctober","neoseekerNovember","tenSquareSocialActivities"]:[])])];
    const status=dayOff?.status==="source_conflict"?"source_conflict":"indexed_unverified";
    return [date,{status,applicability:"conditional",value,detail:[schedule?.detail,scooter?.detail,dayOff?.detail,movie.length?"Neoseeker and TenSquare3 movie outing route examples are retained separately; none proves that the player accepted the invitation.":null].filter(Boolean).join(" "),sources}];
  }));
})();
const augustFusionForecastAudit = {
  "2011-08-01": { status: "source_cross_checked", detail: "No material condition; the forecast grants increased Social Link bonus EXP.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-02": { status: "source_conflict", detail: "Condition: use Samael as a fusion material. The Golden Calendar and TenSquare3 list skill change; SAMURAI GAMERS additionally lists a stat increase. Preserve the effect disagreement rather than combining both effects as settled.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-03": { status: "verified_no_entry", detail: "No August 3 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-04": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-05": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-06": { status: "source_conflict", detail: "Condition: use Orthrus and Yatagarasu as fusion materials. The Golden Calendar and TenSquare3 list Null Enervate; SAMURAI GAMERS lists Null Exhaust. The additional Social Link bonus EXP is common to both claims. Keep the skill-name disagreement visible.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-07": { status: "source_cross_checked", detail: "No material condition; increased Social Link bonus EXP.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-08": { status: "verified_no_entry", detail: "No August 8 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-09": { status: "verified_no_entry", detail: "No August 9 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-10": { status: "source_cross_checked", detail: "No material condition; learn a Support skill.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-11": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-12": { status: "source_cross_checked", detail: "No material condition; stats increase. SAMURAI GAMERS has a typographical condition label (“Nonce”); the other two references list no condition.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-13": { status: "source_cross_checked", detail: "Fuse a Persona of the Death Arcana; learn Mediarama and receive increased Social Link bonus EXP.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-14": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-15": { status: "verified_no_entry", detail: "No August 15 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-16": { status: "verified_no_entry", detail: "No August 16 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-17": { status: "verified_no_entry", detail: "No August 17 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-18": { status: "verified_no_entry", detail: "No August 18 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-19": { status: "verified_no_entry", detail: "No August 19 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-20": { status: "verified_no_entry", detail: "No August 20 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-21": { status: "verified_no_entry", detail: "No August 21 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-22": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-23": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-24": { status: "source_cross_checked", detail: "No material condition; increased Social Link bonus EXP.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-25": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-26": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-27": { status: "source_cross_checked", detail: "Fuse Rangda; learn Null Ice.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-28": { status: "verified_no_entry", detail: "No August 28 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-29": { status: "source_cross_checked", detail: "No material condition; stats increase. SAMURAI GAMERS and the Golden Calendar list this forecast; the TenSquare3 daily index omits the date, so its omission is not treated as proof of absence.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-30": { status: "verified_no_entry", detail: "No August 30 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] },
  "2011-08-31": { status: "verified_no_entry", detail: "No August 31 fusion forecast is listed in the reviewed SAMURAI GAMERS August summary, Golden Calendar forecast table or TenSquare3 Daily Fusion Forecast index. This is a source-scoped no-entry only.", sources: ["samuraiAugust","goldenCalendar","tenSquareFusionForecast"] }
};

const septemberFusionForecastAudit = {
  "2011-09-01": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-02": { status: "source_cross_checked", detail: "No material condition; increased Social Link bonus EXP.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-03": { status: "source_cross_checked", detail: "Use a Moon-Arcana Persona as a fusion material; learn a Support skill and receive increased stats.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-04": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-05": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-06": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-07": { status: "source_cross_checked", detail: "Fuse Cu Chulainn; learn Null Elec and receive increased stats.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-08": { status: "verified_no_entry", detail: "No September 8 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-09": { status: "verified_no_entry", detail: "No September 9 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-10": { status: "verified_no_entry", detail: "No September 10 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-11": { status: "verified_no_entry", detail: "No September 11 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-12": { status: "verified_no_entry", detail: "No September 12 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-13": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-14": { status: "source_cross_checked", detail: "Use Hanuman and Hitokotonusi as fusion materials; learn Arms Master.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-15": { status: "verified_no_entry", detail: "No September 15 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-16": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-17": { status: "source_cross_checked", detail: "Use Leanan Sidhe as a fusion material; learn an Ice skill and receive increased Social Link bonus EXP.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-18": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-19": { status: "verified_no_entry", detail: "No September 19 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-20": { status: "verified_no_entry", detail: "No September 20 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-21": { status: "source_cross_checked", detail: "Fuse Tam Lin; learn Amrita, receive increased stats and increased Social Link bonus EXP. The Golden Calendar contains a minor typographical truncation (“Stats increas”); TenSquare3 supplies the complete effect.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-22": { status: "source_cross_checked", detail: "No material condition; increased Social Link bonus EXP.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-23": { status: "verified_no_entry", detail: "No September 23 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-24": { status: "verified_no_entry", detail: "No September 24 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-25": { status: "source_cross_checked", detail: "Use Throne as a fusion material; learn an Ice skill, receive increased Social Link bonus EXP and a skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-26": { status: "verified_no_entry", detail: "No September 26 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-27": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-28": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-29": { status: "verified_no_entry", detail: "No September 29 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-09-30": { status: "source_cross_checked", detail: "No material condition; increased Social Link bonus EXP.", sources: ["goldenCalendar","tenSquareFusionForecast"] }
};

const septemberClassroomCookingAudit = {
  "2011-09-01": { status: "source_cross_checked", detail: "Classroom answer: “All of the above” (choice 4) for the venison question. The canonical school-answer record agrees with the Golden Calendar and independent classroom-answer guides.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers"] },
  "2011-09-02": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 2 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. This is a source-scoped no-entry only.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-03": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 3 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. This is a source-scoped no-entry only.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-04": { status: "source_cross_checked", detail: "Boxed lunch: Carrot & Burdock Root Kinpira. Correct preparation: add soy sauce and mirin. The canonical lunch record, Golden Calendar, TenSquare3 lunch index and independent cooking references agree.", sources: ["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"] },
  "2011-09-05": { status: "source_cross_checked", detail: "Classroom answer: “Brisk” (choice 1) for the fall kigo question. The canonical school-answer record agrees with the Golden Calendar and independent classroom-answer guides.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers"] },
  "2011-09-06": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 6 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. This is a source-scoped no-entry only.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-07": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 7 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. This is a source-scoped no-entry only.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-08": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 8 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. The school-trip story schedule is a separate applicability condition.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-09": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 9 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. The school-trip story schedule is a separate event.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-10": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 10 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. Story events are separate.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-11": { status: "source_cross_checked", detail: "Boxed lunch: Chakin Sushi. Correct preparation: thinned eggs. The canonical lunch record, Golden Calendar, TenSquare3 lunch index and independent cooking references agree.", sources: ["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"] },
  "2011-09-12": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 12 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. The evening story event is separate.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-13": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 13 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. The fridge interaction is separate.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-14": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 14 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. The Midnight Channel story event is separate.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-15": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 15 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. The story-restricted evening is separate.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-16": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 16 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. Investigation activities are separate.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-17": { status: "source_cross_checked", detail: "Classroom answer: “40 minutes” (choice 1) for the shortest-war question. The canonical school-answer record agrees with the Golden Calendar and independent classroom-answer guides.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers"] },
  "2011-09-18": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 18 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. TV Shopping is a separate category.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-19": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 19 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. The public holiday is a separate schedule condition.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-20": { status: "source_cross_checked", detail: "Classroom answer: “A nonagenarian” (choice 3) for a person aged ninety to ninety-nine. The canonical school-answer record agrees with the Golden Calendar and independent classroom-answer guides.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers"] },
  "2011-09-21": { status: "conditional_entry", detail: "Boxed lunch: Vichyssoise. Correct preparation: add lots of milk. The canonical lunch record, Golden Calendar and TenSquare3 agree; the lunch is gated by clearing the Secret Laboratory/rescuing Naoto. Do not present it as universally available before that condition.", sources: ["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"] },
  "2011-09-22": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 22 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-23": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 23 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. The public holiday is a separate schedule condition.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-24": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 24 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-25": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 25 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. The Special Social Link Invite and TV Shopping are separate categories.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-26": { status: "conditional_entry", detail: "Boxed lunch: Marinated Spinach. Correct preparation: strain it. The canonical lunch record, Golden Calendar and TenSquare3 agree; the lunch is gated by clearing the Secret Laboratory/rescuing Naoto. Preserve the prerequisite.", sources: ["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"] },
  "2011-09-27": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 27 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes. Quest 45 is a separate category.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] },
  "2011-09-28": { status: "source_cross_checked", detail: "Classroom answer: “Throat” (choice 3) for the body part containing an Adam’s apple. The canonical school-answer record agrees with the Golden Calendar and independent classroom-answer guides.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers"] },
  "2011-09-29": { status: "conditional_entry", detail: "Boxed lunch: Tonkatsu. Correct preparation: flour, egg, then panko. The canonical lunch record, Golden Calendar and TenSquare3 agree; the lunch is gated by clearing the Secret Laboratory/rescuing Naoto. Preserve the prerequisite.", sources: ["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"] },
  "2011-09-30": { status: "verified_no_entry", detail: "No dated classroom answer, exam question or boxed-lunch preparation is listed for September 30 in the reviewed Golden Calendar, complete classroom-answer references or dated lunch indexes.", sources: ["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"] }
};

const octoberFusionForecastAudit = {
  "2011-10-01": { status: "source_cross_checked", detail: "Use a Hermit-Arcana Persona as a fusion material; learn a Recovery skill and receive increased Social Link bonus EXP.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-02": { status: "verified_no_entry", detail: "No October 2 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-03": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-04": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-05": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-06": { status: "verified_no_entry", detail: "No October 6 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-07": { status: "verified_no_entry", detail: "No October 7 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-08": { status: "source_cross_checked", detail: "Fuse Raphael; learn Mind Charge.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-09": { status: "verified_no_entry", detail: "No October 9 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-10": { status: "verified_no_entry", detail: "No October 10 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-11": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-12": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-13": { status: "verified_no_entry", detail: "No October 13 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-14": { status: "verified_no_entry", detail: "No October 14 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-15": { status: "verified_no_entry", detail: "No October 15 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-16": { status: "source_cross_checked", detail: "Use Justice- and Priestess-Arcana Personas as fusion materials; learn Repel Fire. Both tables label October 16 as Monday, although the date is Sunday; preserve the date/effect and treat the weekday as a shared source typo.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-17": { status: "verified_no_entry", detail: "No October 17 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-18": { status: "verified_no_entry", detail: "No October 18 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-19": { status: "verified_no_entry", detail: "No October 19 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-20": { status: "verified_no_entry", detail: "No October 20 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-21": { status: "source_cross_checked", detail: "Use an Empress-Arcana Persona as a fusion material; stats increase and Social Link bonus EXP increases.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-22": { status: "source_cross_checked", detail: "No material condition; stats increase.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-23": { status: "source_cross_checked", detail: "No material condition; increased Social Link bonus EXP. Both forecast tables print Monday for October 23, 2011, although the date is Sunday; preserve the date/effect and treat the weekday as a shared source typo.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-24": { status: "verified_no_entry", detail: "No October 24 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-25": { status: "source_cross_checked", detail: "Fuse Garuda; stats increase, Social Link bonus EXP increases and Spell Master is learned.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-26": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-27": { status: "verified_no_entry", detail: "No October 27 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-28": { status: "verified_no_entry", detail: "No October 28 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-29": { status: "verified_no_entry", detail: "No October 29 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-30": { status: "verified_no_entry", detail: "No October 30 fusion forecast is listed in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.", sources: ["goldenCalendar","tenSquareFusionForecast"] },
  "2011-10-31": { status: "source_cross_checked", detail: "No material condition; random skill change.", sources: ["goldenCalendar","tenSquareFusionForecast"] }
};

const novemberFusionForecastAudit = {
  "2011-11-01": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-02": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: Use Cerberus as a fusion material; stats increase and Samarecarm is learned. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-03": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: No material condition; increased Social Link bonus EXP and random skill change. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-04": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: No material condition; stats increase. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-05": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-06": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-07": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: No material condition; random skill change. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-08": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: Fuse Daisoujou; learn Mind Charge. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-09": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: No material condition; random skill change. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-10": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-11": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: No material condition; stats increase. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-12": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: Use a Magician-Arcana Persona as a fusion material; learn an Elec skill and receive increased Social Link bonus EXP. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-13": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: No material condition; stats increase and random skill change. Both tables label November 13 as Monday, although the date is Sunday; preserve the date/effects and treat the weekday as a shared source typo. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-14": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-15": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: Fuse Siegfried; learn Enduring Soul and receive increased stats. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-16": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-17": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-18": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: No material condition; stats increase. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-19": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: Fuse Nebiros; learn Ali Dance and receive increased Social Link bonus EXP. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-20": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: No material condition; stats increase. Both tables label November 20 as Monday, although the date is Sunday; preserve the date/effect and treat the weekday as a shared source typo. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-21": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-22": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-23": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-24": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: Fuse Kartikeya; learn Angelic Grace. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-25": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-26": { status: "indexed_unverified", detail: "TenSquare3's XBSX-labelled Daily Fusion Forecast table lists this guide-reported entry: Fuse a Magician-Arcana Persona; learn Marakukaja. This is one active English Golden reference, not an independent cross-check or direct North American Switch verification.", sources: ["tenSquareFusionForecast"] },
  "2011-11-27": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-28": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-29": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] },
  "2011-11-30": { status: "indexed_unverified", detail: "No dated entry is indexed in the consulted TenSquare3 XBSX-labelled Daily Fusion Forecast table. This is a source-scoped omission from one English reference, not independent confirmation that no forecast exists.", sources: ["tenSquareFusionForecast"] }
};

const julyShopStockAudit = Object.fromEntries(Array.from({length:31},(_,i)=>{
  const date="2011-07-"+String(i+1).padStart(2,"0");
  return [date,{status:"indexed_unverified",detail:"The reviewed July daily walkthrough and Tanaka schedule do not itemize a date-specific stock change for this date. This remains indexed/unverified, not a verified absence; do not infer that every shop's stock is unchanged.",sources:julyShopStockSources}];
}));
Object.assign(julyShopStockAudit,{
  "2011-07-01":{status:"indexed_unverified",detail:"Daidara Metalworks is listed as open late tonight. The source does not itemize a new stock change, so retain this as an access-hours note rather than inventing an item restock.",sources:["tenSquareJulyXbsx","neoseekerJuly"]},
  "2011-07-03":{status:"source_cross_checked",detail:"Tanaka TV Shopping starts today. Choose one set only: Armada Bustier ×1 + Giant Candy ×2 (¥20,800), or Peach Seed ×30 + Soul Drop ×10 (¥2,980). The same offer window runs through Tuesday, July 5; it is not a new bundle on Monday or Tuesday.",sources:["tanakaCommodities","tenSquareTanakaXbsx","samuraiJuly","neoseekerJuly","goldenCalendar"]},
  "2011-07-04":{status:"conditional_entry",detail:"Continuation of the July 3 Tanaka offer if no set has already been ordered; only one set may be purchased, and the window ends July 5. The XBSX July walkthrough also records a vending-machine refill today; that refill is source-indexed, not direct Switch observation.",sources:["tanakaCommodities","tenSquareTanakaXbsx","tenSquareJulyXbsx"]},
  "2011-07-05":{status:"conditional_entry",detail:"Final day of the July 3 Tanaka offer window. The same two July 3 sets remain available only if no set has already been ordered; this is not a second purchase or new Tuesday bundle.",sources:["tanakaCommodities","tenSquareTanakaXbsx"]},
  "2011-07-11":{status:"source_cross_checked",detail:"Tanaka TV Shopping is first accessible today. Choose one set only: Blessed Hands ×1 + Giant Candy ×2 (¥39,800), or Growth 2 ×1 + Hell Magatama ×2 (¥24,800). The Golden Tanaka source notes TV cannot be used on Sunday July 10; do not move this offer to July 10. The three-day program's remaining accessible continuation is July 12.",sources:["tanakaCommodities","tenSquareTanakaXbsx","samuraiJuly","neoseekerJuly"]},
  "2011-07-12":{status:"conditional_entry",detail:"Continuation of the July 11 Tanaka offer if no set has already been ordered; only one set may be purchased. The XBSX July walkthrough also records a vending-machine refill today; it is source-indexed, not direct Switch observation.",sources:["tanakaCommodities","tenSquareTanakaXbsx","tenSquareJulyXbsx"]},
  "2011-07-15":{status:"source_cross_checked",detail:"Yomenaido Bookstore restock: Man of History (¥1,200) and Home Gardening (¥3,600). These are dated stock additions, separate from the conditional July 17 Poly-land invitation reward.",sources:["tenSquareBooks","neoseekerJuly","ludoJuly","playstationTrophiesPs4","twinfiniteBooks"]},
  "2011-07-17":{status:"source_cross_checked",detail:"Tanaka TV Shopping starts today. Choose one set only: Purple Suit ×1 + Giant Candy ×2 (¥20,800), or Diamond Shield ×2 + Heavy Soup ×6 (¥8,800). The same offer continues through Tuesday, July 19; the July 18 daily-walkthrough listing is consistent with this continuation, not a second bundle.",sources:["tanakaCommodities","tenSquareTanakaXbsx","samuraiJuly","neoseekerJuly","goldenCalendar"]},
  "2011-07-18":{status:"conditional_entry",detail:"Continuation of the July 17 Tanaka offer if no set has already been ordered. The XBSX daily walkthrough lists the same Purple Suit / Diamond Shield offer today; the Tanaka table and other July guides date the offer's start to July 17. Treat July 18 as the second day of the same three-day window, not a second offer.",sources:["tanakaCommodities","tenSquareTanakaXbsx","tenSquareJulyXbsx","samuraiJuly","neoseekerJuly"]},
  "2011-07-19":{status:"conditional_entry",detail:"Final day of the July 17 Tanaka offer window. The same Purple Suit / Diamond Shield choice remains available only if no set has already been ordered; this falls on the exam-restricted day, so TV access is story-restricted and not guaranteed.",sources:["tanakaCommodities","tenSquareTanakaXbsx"]},
  "2011-07-24":{status:"source_cross_checked",detail:"Tanaka TV Shopping starts today. Choose one set only: Kitchen Knife ×1 + Giant Candy ×2 (¥11,800), or Second Maid ×24 + Dr Salt NEO ×24 (¥7,800). The Housewife's seed rotation adds Eggplant Seedling (¥3,000; one harvest; nine days to mature), and the XBSX July walkthrough records vending machines refilled today. The Tanaka offer continues through July 26.",sources:["tanakaCommodities","tenSquareTanakaXbsx","tenSquareJulyXbsx","samuraiJuly","neoseekerJuly","goldenCalendar"]},
  "2011-07-25":{status:"conditional_entry",detail:"Continuation of the July 24 Tanaka offer if no set has already been ordered; only one set may be purchased. The July 24 Housewife seed rotation and vending-machine refill are separate stock notes, not new July 25 items.",sources:["tanakaCommodities","tenSquareTanakaXbsx","tenSquareJulyXbsx"]},
  "2011-07-26":{status:"conditional_entry",detail:"Final day of the July 24 Tanaka offer window. The same Kitchen Knife / Second Maid choice remains available only if no set has already been ordered; the investigation evening is home-only, so TV access is not guaranteed.",sources:["tanakaCommodities","tenSquareTanakaXbsx"]},
  "2011-07-31":{status:"source_cross_checked",detail:"Tanaka TV Shopping starts today. Choose one set only: Maneki Neko ×1 + Giant Candy ×2 (¥7,980), or Smart Bomb ×2 + Super Sonic ×2 (¥6,980). The same three-day offer window continues through August 2; only July 31 falls within this audit month.",sources:["tanakaCommodities","tenSquareTanakaXbsx","samuraiJuly","neoseekerJuly","goldenCalendar"]}
});

// Per-Social-Link optional evening-hangout candidates from TenSquare3's
// Optional Events tables. These are date/sequence candidates, not guaranteed
// appearances. Keep this index separate from the single-route Social Activities
// Breakdown schedule below and from ordinary nighttime rank-up candidates.
const augustNovemberPerLinkEveningHangoutGroups = [
  {character:"Yosuke",arcana:"Magician",groups:[
    {sequence:"A",dates:["08/02","08/05","08/09","08/23","08/26"]},
    {sequence:"B",dates:["08/05","08/09","08/23","08/26"],requiresPreviousEvent:true},
    {sequence:"A",dates:["09/02","09/06"]},
    {sequence:"B",dates:["09/06","09/13","09/20","09/23","09/27","09/30"],requiresPreviousEvent:true},
    {sequence:"A",dates:["10/07","10/11","10/21","10/25"]},
    {sequence:"B",dates:["10/11","10/21","10/25"],requiresPreviousEvent:true},
    {sequence:"A",dates:["11/01","11/08","11/15","11/22","11/25"]},
    {sequence:"B",dates:["11/08","11/15","11/22","11/25"],requiresPreviousEvent:true}
  ]},
  {character:"Yukiko",arcana:"Priestess",groups:[
    {sequence:"A",dates:["08/05","08/07","08/14"]},
    {sequence:"B",dates:["08/07","08/14","08/26","08/28"],requiresPreviousEvent:true},
    {sequence:"C",dates:["08/14","08/26","08/28"],requiresPreviousEvent:true},
    {sequence:"A",dates:["09/02","09/04","09/18","09/23","09/25","09/30"]},
    {sequence:"B",dates:["09/04","09/18","09/23","09/25","09/30"],requiresPreviousEvent:true},
    {sequence:"C",dates:["09/18","09/23","09/25","09/30"],requiresPreviousEvent:true},
    {sequence:"A",dates:["10/02","10/07","10/16","10/21","10/23"]},
    {sequence:"B",dates:["10/07","10/16","10/21","10/23"],requiresPreviousEvent:true},
    {sequence:"A",dates:["11/13","11/25","11/27"]},
    {sequence:"B",dates:["11/25","11/27"],requiresPreviousEvent:true}
  ]},
  {character:"Kanji",arcana:"Emperor",groups:[
    {sequence:"A",dates:["08/01","08/04","08/08","08/22","08/25","08/29"]},
    {sequence:"B",dates:["08/04","08/08","08/22","08/25","08/29"],requiresPreviousEvent:true},
    {sequence:"A",dates:["09/01","09/05"]},
    {sequence:"B",dates:["09/05","09/22","09/29"],requiresPreviousEvent:true},
    {sequence:"C",dates:["09/19","09/22","09/29"],requiresPreviousEvent:true},
    {sequence:"A",dates:["10/03","10/06","10/13","10/24","10/27"]},
    {sequence:"B",dates:["10/06","10/13","10/24","10/27"],requiresPreviousEvent:true},
    {sequence:"A",dates:["11/03","11/07","11/10","11/14","11/17","11/21","11/24"]},
    {sequence:"B",dates:["11/07","11/10","11/14","11/17","11/21","11/24"],requiresPreviousEvent:true}
  ]},
  {character:"Rise",arcana:"Lovers",groups:[
    {sequence:"A",dates:["08/01","08/04","08/08"]},
    {sequence:"B",dates:["08/04","08/08","08/22","08/25","08/29"],requiresPreviousEvent:true},
    {sequence:"C",dates:["08/08","08/22","08/25","08/29"],requiresPreviousEvent:true},
    {sequence:"A",dates:["09/01","09/05","09/22","09/29"]},
    {sequence:"B",dates:["09/05","09/22","09/29"],requiresPreviousEvent:true},
    {sequence:"C",dates:["09/19","09/22","09/29"],requiresPreviousEvent:true},
    {sequence:"A",dates:["10/03","10/06","10/13","10/24","10/27"]},
    {sequence:"B",dates:["10/06","10/13","10/24","10/27"],requiresPreviousEvent:true},
    {sequence:"A",dates:["11/03","11/07","11/10","11/14","11/17","11/21","11/24"]},
    {sequence:"B",dates:["11/07","11/10","11/14","11/17","11/21","11/24"],requiresPreviousEvent:true}
  ]},
  {character:"Chie",arcana:"Chariot",groups:[
    {sequence:"A",dates:["08/03","08/07","08/10","08/14"]},
    {sequence:"B",dates:["08/07","08/10","08/14","08/28"],requiresPreviousEvent:true},
    {sequence:"additional",dates:["08/24","08/28"]},
    {sequence:"A",dates:["09/04"]},
    {sequence:"A",dates:["09/11","09/18","09/21","09/25","09/28"]},
    {sequence:"B",dates:["09/18","09/21","09/25","09/28"],requiresPreviousEvent:true},
    {sequence:"A",dates:["10/02","10/12","10/16","10/23","10/26"]},
    {sequence:"B",dates:["10/12","10/16","10/26"],requiresPreviousEvent:true},
    {sequence:"A",dates:["11/02","11/09","11/13","11/16","11/23","11/27"]},
    {sequence:"B",dates:["11/09","11/13","11/16","11/23","11/27"],requiresPreviousEvent:true}
  ]},
  {character:"Naoto",arcana:"Fortune",groups:[
    {sequence:"additional",dates:["10/26"]},
    {sequence:"A",dates:["11/02","11/09","11/12","11/16","11/23","11/26"]},
    {sequence:"B",dates:["11/09","11/12","11/16","11/23","11/26"],requiresPreviousEvent:true}
  ]},
  {character:"Daisuke",arcana:"Strength",route:"Football",groups:[
    {sequence:"A",dates:["08/01","08/08","08/22","08/29"]},
    {sequence:"A",dates:["09/05"],rankCondition:"Below Rank 7, or Rank 10"},
    {sequence:"A",dates:["10/03","10/24"],rankCondition:"Below Rank 7, or Rank 10"},
    {sequence:"A",dates:["11/07","11/14","11/21"],rankCondition:"Below Rank 7, or Rank 10"}
  ]},
  {character:"Kou",arcana:"Strength",route:"Basketball",groups:[
    {sequence:"A",dates:["08/01","08/08","08/22","08/29"],rankCondition:"Below Rank 4, or Above Rank 6"},
    {sequence:"A",dates:["09/05"],rankCondition:"Below Rank 4, or Above Rank 6"},
    {sequence:"A",dates:["10/03","10/24"],rankCondition:"Below Rank 4, or Above Rank 9"},
    {sequence:"A",dates:["11/07","11/14","11/21"],rankCondition:"Below Rank 4, or Above Rank 9"}
  ]},
  {character:"Naoki",arcana:"Hanged Man",groups:[
    {sequence:"additional",dates:["08/27"]},
    {sequence:"A",dates:["09/03"],rankCondition:"Below Rank 8"},
    {sequence:"A",dates:["09/03"],rankCondition:"Above Rank 9"},
    {sequence:"A",dates:["09/17","09/24"],rankCondition:"Below Rank 8"},
    {sequence:"A",dates:["09/17","09/24"],rankCondition:"Above Rank 9"},
    {sequence:"A",dates:["10/08","10/22"]},
    {sequence:"A",dates:["11/12","11/26"]}
  ]},
  {character:"Ai",arcana:"Moon",groups:[
    {sequence:"A",dates:["08/02","08/08","08/23"]},
    {sequence:"A",dates:["09/06","09/20","09/27"]},
    {sequence:"A",dates:["10/11","10/25"]},
    {sequence:"A",dates:["11/01","11/08","11/15","11/22"]}
  ]},
  {character:"Ayane",arcana:"Sun",route:"Music",groups:[
    {sequence:"A",dates:["08/05","08/26"]},
    {sequence:"A",dates:["09/02","09/30"]},
    {sequence:"additional",dates:["09/30"]},
    {sequence:"A",dates:["10/07","10/21"]},
    {sequence:"A",dates:["11/25"]}
  ]},
  {character:"Yumi",arcana:"Sun",route:"Drama",relationshipCondition:"Below Rank 4, or Rank 10 (Romance)",groups:[
    {sequence:"A",dates:["08/05","08/26"]},
    {sequence:"A",dates:["09/02","09/30"]},
    {sequence:"additional",dates:["09/30"]},
    {sequence:"A",dates:["10/07","10/21"]},
    {sequence:"A",dates:["11/25"]}
  ]}
];
const augustNovemberPerLinkEveningHangoutCandidates = (() => {
  const out = {};
  augustNovemberPerLinkEveningHangoutGroups.forEach(link => link.groups.forEach(group => group.dates.forEach(mmdd => {
    const [month,day] = mmdd.split("/");
    const date = "2011-"+month+"-"+day;
    (out[date] ||= []).push({
      character:link.character,arcana:link.arcana,route:link.route||"shared",
      sequence:group.sequence,requiresPreviousEvent:!!group.requiresPreviousEvent,
      rankCondition:group.rankCondition||null,relationshipCondition:link.relationshipCondition||null,
      timeSlot:"evening",candidateOnly:true
    });
  })));
  return out;
})();
const augustNovemberEveningHangoutEvidenceAudit = Object.fromEntries(
  [8,9,10,11].flatMap(month => Array.from({length:new Date(Date.UTC(2011,month,0)).getUTCDate()},(_,i)=>{
    const date="2011-"+String(month).padStart(2,"0")+"-"+String(i+1).padStart(2,"0");
    const perLink=augustNovemberPerLinkEveningHangoutCandidates[date]||[];
    const oneRoute=augustNovemberEveningHangoutAudit[date]?.value||[];
    const merged=[...perLink];
    oneRoute.forEach(x=>{if(!merged.some(y=>y.character===x.character)) merged.push({...x,arcana:"source_schedule",route:"one-route-example",sequence:"schedule",candidateOnly:true});});
    const hasCandidates=merged.length>0;
    return [date,{
      status:hasCandidates?"indexed_unverified":"verified_no_entry",
      applicability:hasCandidates?"conditional":"unknown",
      value:merged,perLinkCandidates:perLink,oneRouteScheduleCandidates:oneRoute,
      candidateListIsExhaustive:false,
      detail:hasCandidates
        ? "TenSquare3's per-Social-Link Optional Events index lists these date/character candidates. Keep each sequence stage, prior-event requirement, route and rank condition separate; the evening slot is occupied only if the player can and chooses to take that optional event. The separate Social Activities Breakdown is a single-route example, retained in oneRouteScheduleCandidates and not treated as exhaustive. These are not ordinary nighttime Social Link rank-up candidates."
        : "Neither TenSquare3's per-Social-Link Optional Events index nor its separate one-route Social Activities Breakdown lists an optional evening hangout for this date. This is a source-scoped no-entry only, not proof that no alternate-route or in-game event can occur. Ordinary nighttime Social Link rank-up candidates remain separate.",
      sources:["tenSquareOptionalEvents","tenSquareSocialActivities"]
    }];
  }))
);

// Existing one-route schedule index is retained unchanged for provenance and comparison.


const augustMonthlyCategoryEvidenceAudit = (() => {
  const noEntry=(detail,sources)=>({status:"verified_no_entry",applicability:"not_applicable",value:[],detail,sources});
  const make=(status,detail,sources,value=[],applicability)=>({status,applicability:applicability||(status==="source_cross_checked"?"available":status==="save_dependent"?"save_dependent":"conditional"),value,detail,sources});
  const dates=Array.from({length:31},(_,i)=>"2011-08-"+String(i+1).padStart(2,"0"));
  const phoneDates={
    "2011-08-03":make("conditional_entry","Incoming Moon/Arcana phone invitation; receipt is conditional on the current dungeon state. Accepting it is required for the later follow-up. Keep the incoming call separate from any accepted activity.",["neoseekerAugust","goldenCalendar","tenSquareOptionalEvents"],augustNovemberPhoneInvitationEvidenceAudit["2011-08-03"]?.value||[]),
    "2011-08-05":make("conditional_entry","Naoki's invitation call and its accepted-invite follow-up are separate stages. Ayane joins only on the Music Club route; the Drama Club route remains Naoki only. Do not infer acceptance.",["neoseekerAugust","goldenCalendar","tenSquareOptionalEvents"],augustNovemberPhoneInvitationEvidenceAudit["2011-08-05"]?.value||[]),
    "2011-08-08":make("conditional_entry","Ai's incoming invitation and the later phone-call follow-up after acceptance are separate records. The Day Off Invites index lists Ai, Teddie and Yosuke; acceptance remains save-dependent.",["neoseekerAugust","goldenCalendar","tenSquareOptionalEvents"],augustNovemberPhoneInvitationEvidenceAudit["2011-08-08"]?.value||[]),
    "2011-08-10":make("conditional_entry","The direct daytime Kou invitation is not a phone call. The phone category records only the later accepted-Strength-invite call/follow-up; preserve the Football/Basketball rank variants.",["neoseekerAugust","goldenCalendar","tenSquareOptionalEvents"],augustNovemberPhoneInvitationEvidenceAudit["2011-08-10"]?.value||[]),
    "2011-08-21":make("conditional_entry","Relationship-dependent phone-event variants are listed for the festival date, including a separate go-alone condition. These are not generic incoming day-off invitations and do not establish acceptance.",["tenSquareOptionalEvents","goldenCalendar"],augustNovemberPhoneInvitationEvidenceAudit["2011-08-21"]?.value||[]),
    "2011-08-26":make("conditional_entry","The datebook indexes a conditional Chariot phone invitation. The Golden Calendar marks a Phone2 Chariot call; receipt/acceptance and the later outing remain conditional.",["neoseekerAugust","goldenCalendar"],calendarCoverageDatebookRecord("2011-08-26")?.phoneInvitations||[]),
    "2011-08-28":make("conditional_entry","The datebook indexes a conditional Lovers/Rise phone invitation. The Golden Calendar marks Phone2 for Lovers; the later activity is not guaranteed.",["neoseekerAugust","goldenCalendar","tenSquareOptionalEvents"],calendarCoverageDatebookRecord("2011-08-28")?.phoneInvitations||[])
  };
  const triggerDates={
    "2011-08-01":make("indexed_unverified","Neoseeker's August walkthrough indexes a room-entry movie invitation prompt. Keep the invitation trigger separate from the August 11 TenSquare3 movie-outing date; the sources do not establish acceptance or a guaranteed outing.",["neoseekerAugust","tenSquareSocialActivities"],augustNovemberMovieInvitationTriggerAudit["2011-08-01"]?.value||[]),
    "2011-08-03":make("source_cross_checked","Ai's incoming phone invitation is listed in the August daily walkthrough and the Day Off Invites index. Receipt and acceptance are separate from the resulting activity.",["neoseekerAugust","tenSquareSocialActivities","goldenCalendar"],augustNovemberInvitationTriggerAudit["2011-08-03"]?.value||[]),
    "2011-08-05":make("source_cross_checked","Naoki's daytime invitation is listed by the daily walkthrough and Day Off Invites index. Preserve the Music/Drama club difference and do not assume acceptance.",["neoseekerAugust","tenSquareSocialActivities","goldenCalendar"],augustNovemberInvitationTriggerAudit["2011-08-05"]?.value||[]),
    "2011-08-08":make("source_cross_checked","Ai's group invitation is listed by the daily walkthrough and Day Off Invites index. The phone follow-up is a separate event after acceptance.",["neoseekerAugust","tenSquareSocialActivities","goldenCalendar"],augustNovemberInvitationTriggerAudit["2011-08-08"]?.value||[]),
    "2011-08-10":make("source_cross_checked","Kou's direct daytime invitation is a non-phone trigger. The accepted-invite phone follow-up is a separate later stage and must not be counted as a second outing.",["neoseekerAugust","tenSquareMonthlyWalkthroughXbsx","tenSquareOptionalEvents"],augustNovemberInvitationTriggerAudit["2011-08-10"]?.value||[]),
    "2011-08-21":make("conditional_entry","Summer Festival invitation eligibility depends on relationship/route state. Invitations are alternatives, not simultaneous appointments; preserve the distinct go-alone and go-with-someone branches.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx"],augustNovemberInvitationTriggerAudit["2011-08-21"]?.value||[]),
    "2011-08-23":make("conditional_entry","The player is asked whether to help Nanako with homework. Accepting starts the later evening homework sequence; declining preserves ordinary evening availability. This is the trigger date, not each subsequent homework evening.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx"],calendarCoverageDatebookRecord("2011-08-23")?.invitationTriggers||[]),
    "2011-08-26":make("source_cross_checked","A conditional Chariot phone invitation is indexed in the August datebook and the Golden Calendar's Phone2 marker. Keep it separate from the Yosuke scooter candidate and the accepted Nanako homework sequence.",["neoseekerAugust","goldenCalendar"],calendarCoverageDatebookRecord("2011-08-26")?.phoneInvitations||[]),
    "2011-08-28":make("source_cross_checked","A conditional Lovers/Rise phone invitation is indexed in the August datebook and Golden Calendar's Phone2 marker. The phone call is not proof that a separate optional outing was accepted.",["neoseekerAugust","goldenCalendar","tenSquareOptionalEvents"],calendarCoverageDatebookRecord("2011-08-28")?.phoneInvitations||[])
  };
  const bookDates={
    "2011-08-04":make("source_cross_checked","Yomenaido adds Changing Careers (¥1,500) and Hyperspeed Reading (¥9,800). These are new stock additions; purchase, ownership and reading progress are separate.",["neoseekerAugust","goldenCalendar","megatenYomenaidoGolden","tenSquareBooks"],["Changing Careers","Hyperspeed Reading"]),
    "2011-08-09":make("conditional_entry","Quest 40: Acquire Some Fashionable Dishes becomes available. Completing it with the required Fashionable Dishes awards Picross Rules and ¥10,000; the book is a conditional quest reward, not automatic stock.",["neoseekerAugust","tenSquareMonthlyWalkthroughXbsx","tenSquareBooks"],["Picross Rules"]),
    "2011-08-10":make("conditional_entry","The O-Cha Way is a one-time book reward attached to accepting the route-dependent daytime Kou invitation. Do not mark it owned unless the reward was received.",["neoseekerAugust","goldenCalendar","tenSquareOptionalEvents","tenSquareBooks"],["The O-Cha Way"]),
    "2011-08-21":make("source_conflict","The Divine Way acquisition is disputed: the Golden Calendar specifies going with another character and praying at the shrine, while Neoseeker/selected-route walkthroughs describe the book as a festival-date reward without the same route restriction. Preserve the route conflict and require the in-game prompt.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx","tenSquareBooks"],["The Divine Way"]),
    "2011-08-24":make("source_cross_checked","Yomenaido adds Man-God (¥1,200) and Food Fight! (¥4,200). Stock availability is separate from purchase and reading.",["neoseekerAugust","goldenCalendar","megatenYomenaidoGolden","tenSquareBooks"],["Man-God","Food Fight!"])
  };
  const missableDates={
    "2011-08-10":make("conditional_entry","One-time O-Cha Way book reward is attached to the conditional daytime invitation. Accept the invitation and follow the actual event prompt if the book is wanted.",["neoseekerAugust","goldenCalendar","tenSquareBooks"],["The O-Cha Way"]),
    "2011-08-12":make("save_dependent","Void Quest deadline. This reminder applies only if the current dungeon has not already been cleared; the actual save state determines whether action is still required.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx"],["Void Quest deadline"]),
    "2011-08-20":make("save_dependent","Summer Festival day-one choices have route/relationship-dependent bonuses. A save before the event is useful for reviewing alternatives, but no optional scene content is reproduced.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx"],["Festival choice branches"]),
    "2011-08-21":make("source_conflict","The Divine Way is a one-time festival book opportunity, but sources disagree on the solo versus invited-route requirement. Check the in-game invitation/event prompt; do not assert universal recoverability or a universal route gate.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx","tenSquareBooks"],["The Divine Way"]),
    "2011-08-29":make("conditional_entry","Summer homework reaches its fixed completion date. If it remains unfinished, the game supplies the completion outcome; the evening response and Nanako homework branch remain separate.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx"],["Summer homework deadline"])
  };
  const shopDates={
    "2011-08-01":make("source_cross_checked","The XBSX-labelled daily guide records a vending-machine refill; the Golden-specific Central Shopping District stock table says the vending machines restock on Mondays, and August 1 is Monday. This is a source cross-check, not direct Switch capture.",["tenSquareMonthlyWalkthroughXbsx","megatenCentralShoppingDistrict"]),
    "2011-08-04":make("source_cross_checked","Yomenaido's new stock is Changing Careers (¥1,500) and Hyperspeed Reading (¥9,800).",["neoseekerAugust","goldenCalendar","megatenYomenaidoGolden","tenSquareBooks"]),
    "2011-08-06":make("indexed_unverified","Daidara Metalworks is listed as open late. This is an access-hours note, not a dated inventory unlock; equipment availability still depends on the parts sold.",["neoseekerAugust","tenSquareMonthlyWalkthroughXbsx","megatenDaidaraGolden"]),
    "2011-08-07":make("source_cross_checked","Tanaka offer begins: Paladin Armor Set (¥20,800) or Kitchen Knife Set (¥12,800). Only one set can be ordered; the same offer window continues August 8–9.",["megatenTanakaGolden","tenSquareTanaka","goldenCalendar","neoseekerAugust"],["Paladin Armor Set","Kitchen Knife Set"]),
    "2011-08-08":make("conditional_entry","Continuation of the August 7 Tanaka offer if no set has already been ordered. Only one set may be purchased across the offer window.",["megatenTanakaGolden","tenSquareTanaka","goldenCalendar"],["Paladin Armor Set","Kitchen Knife Set"]),
    "2011-08-09":make("source_conflict","The August 7 Tanaka offer remains within its Sunday/Monday/Tuesday availability window. The XBSX daily guide also reports a vending-machine refill on August 9, but the Golden-specific stock table says vending machines restock on Mondays and August 9 is Tuesday. Preserve the refill-date conflict; do not promote the vending-machine claim to verified.",["megatenTanakaGolden","tenSquareTanaka","tenSquareMonthlyWalkthroughXbsx","megatenCentralShoppingDistrict"],["Paladin Armor Set","Kitchen Knife Set"]),
    "2011-08-13":make("source_cross_checked","Shiroku Store adds Antibiotic Gel (¥2,900), Macca Leaf (¥6,400) and Balm of Life (¥4,850). These are dated stock additions, not proof of player purchase.",["megatenShirokuGolden","goldenCalendar"],["Antibiotic Gel","Macca Leaf","Balm of Life"]),
    "2011-08-14":make("source_cross_checked","Tanaka offer begins: Wooden Bat Set (¥14,400) or Segaki Rice Set (¥8,800). Only one set may be ordered; the offer continues August 15–16. The Housewife's seed stock is a separate garden opportunity.",["megatenTanakaGolden","tenSquareTanaka","goldenCalendar","neoseekerAugust"],["Wooden Bat Set","Segaki Rice Set"]),
    "2011-08-15":make("conditional_entry","Continuation of the August 14 Tanaka offer if no set has already been ordered. No second order is created by the continuation.",["megatenTanakaGolden","tenSquareTanaka","goldenCalendar"],["Wooden Bat Set","Segaki Rice Set"]),
    "2011-08-16":make("conditional_entry","Final day of the August 14 Tanaka offer window if no set has already been ordered.",["tenSquareTanaka","goldenCalendar"],["Wooden Bat Set","Segaki Rice Set"]),
    "2011-08-22":make("source_cross_checked","Tanaka's August 21 Sunday offer is first accessible Monday because the TV cannot be used Sunday: Genji Beetle Set (¥9,800) or Soul Tomato Set (¥4,800). Croco Fur adds Festival Set (¥46,490). Quests 36 and 39 also unlock; only one Tanaka set may be ordered.",["megatenTanakaGolden","tenSquareTanaka","goldenCalendar","megatenCrocoFur","neoseekerAugust"],["Genji Beetle Set","Soul Tomato Set","Festival Set"]),
    "2011-08-23":make("conditional_entry","Continuation of the August 22 Tanaka offer if no set has already been ordered. The accepted Nanako homework invitation can occupy the evening independently of TV access.",["megatenTanakaGolden","tenSquareTanaka","goldenCalendar"],["Genji Beetle Set","Soul Tomato Set"]),
    "2011-08-24":make("source_cross_checked","Yomenaido adds Man-God (¥1,200) and Food Fight! (¥4,200); Croco Fur adds Dangerous Briefs (¥17,500) and Sailor Trunks (¥17,500). No Tanaka continuation is listed for this Wednesday; the August 22 Monday offer's following Tuesday is August 23.",["megatenYomenaidoGolden","megatenCrocoFur","tenSquareBooks","tenSquareTanaka","goldenCalendar"],["Man-God","Food Fight!","Dangerous Briefs","Sailor Trunks"]),
    "2011-08-28":make("source_cross_checked","Tanaka offer begins: Thief Dagger Set (¥20,800) or Hell Magatama Set (¥12,800). Only one set may be ordered; the offer continues August 29–30.",["megatenTanakaGolden","tenSquareTanaka","goldenCalendar","neoseekerAugust"],["Thief Dagger Set","Hell Magatama Set"]),
    "2011-08-29":make("conditional_entry","Continuation of the August 28 Tanaka offer if no set has already been ordered. The summer-homework deadline is a separate story task.",["megatenTanakaGolden","tenSquareTanaka","goldenCalendar"],["Thief Dagger Set","Hell Magatama Set"]),
    "2011-08-30":make("conditional_entry","Final day of the August 28 Tanaka offer window if no set has already been ordered. The fixed fireworks event may restrict TV access; check the actual free-time slot.",["tenSquareTanaka","goldenCalendar"],["Thief Dagger Set","Hell Magatama Set"])
  };
  const rows={};
  dates.forEach(date=>{
    const record=calendarCoverageDatebookRecord(date);
    const day=Number(date.slice(8,10));
    const weekday=new Date(Date.UTC(2011,7,day)).getUTCDay();
    const weather=(augustWeatherTriplets[date]||[])[1]||"Unknown";
    const shifts=[];
    if([1,5,6].includes(weekday)&&["Clear","Cloudy"].includes(weather)) shifts.push(["Daycare Assistant","day","Monday/Friday/Saturday afternoons in good weather; job must be accepted."]);
    if([3,4,5].includes(weekday)) shifts.push(["Hospital Janitor","night","Wednesday/Thursday/Friday evenings; Diligence Rank 3 and job acceptance required."]);
    if([2,4,6].includes(weekday)) shifts.push(["Tutor","night","Tuesday/Thursday/Saturday evenings; Understanding Rank 5 and job acceptance required."]);
    shifts.push(["Pub Dishwasher","night","Daily evening shift; Understanding Rank 2 and job acceptance required; Friday/Saturday/Sunday pay bonus."]);
    const noHangout=noEntry("Neither TenSquare3's per-Social-Link Optional Events index nor its separate one-route Social Activities Breakdown lists an optional evening hangout on this date. This is source-scoped only; ordinary nighttime rank-up candidates remain separate.",["tenSquareOptionalEvents","tenSquareSocialActivities"]);
    rows[date]={
      studyActivities:augustNovemberStudyActivityAudit[date],
      eveningHangouts:augustNovemberEveningHangoutEvidenceAudit[date]||noHangout,
      phoneInvitations:phoneDates[date]||noEntry("The Golden Calendar phone-marker table and reviewed August invitation/optional-event indexes list no phone invitation or accepted-invite phone follow-up for this date. Absence is scoped to those sources; it does not imply that no other call or story dialogue can occur.",["goldenCalendar","neoseekerAugust","tenSquareOptionalEvents"]),
      dayOffInvites:augustNovemberDayOffInviteIndex[date]|| (date==="2011-08-21" ? make("conditional_entry","Summer Festival invitation choices are route/relationship-dependent. This is a special festival invitation, not an ordinary accepted day-off outing.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx"],augustNovemberNonPhoneInvitationTriggerAudit[date]?.value||[]) : noEntry("The reviewed TenSquare3 Day Off Invites index lists no special day-off invitation for this date. This is source-scoped; the regular Social Link schedule is separate.",["tenSquareSocialActivities","tenSquareOptionalEvents"])),
      invitationTriggers:triggerDates[date]||noEntry("The reviewed Neoseeker daily trigger notes, Golden Calendar phone markers and TenSquare3 invitation/optional-event indexes list no dated invitation trigger for this date. This is source-scoped; it does not rule out ordinary Social Link availability.",["neoseekerAugust","goldenCalendar","tenSquareOptionalEvents","tenSquareSocialActivities"]),
      optionalOutings:augustNovemberOptionalOutingEvidenceAudit[date]||noEntry("The reviewed movie, scooter and day-off outing indexes list no optional outing candidate for this date. This is source-scoped, not proof that no alternate-route event exists.",["neoseekerAugust","tenSquareSocialActivities","questCompendiumBikeRides"]),
      missables:missableDates[date]||noEntry("No date-specific one-time reward, fixed deadline or conditional missable is listed for this date in the reviewed August walkthrough and calendar references. General quest and dungeon prerequisites remain separate.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx"]),
      classroomCooking:([ "2011-08-26","2011-08-28","2011-08-29" ].includes(date))?make("source_cross_checked","A date-specific Nanako homework answer is recorded in the canonical answer owner. August 26: No. August 28: Male (platypus). August 29: It stopped raining by then. The August 23 homework invitation must have been accepted for the later sequence.",["neoseekerAugust","goldenCalendar","gamefaqsVitaAnswers","tenSquareMonthlyWalkthroughXbsx"],null):noEntry("No classroom question, exam question or boxed-lunch preparation answer is listed for this summer-vacation date in the canonical answer owner or reviewed August school/cooking references. Story dialogue choices are tracked separately.",["neoseekerAugust","goldenCalendar","rpgSiteAnswers","gamefaqsVitaAnswers"]),
      books:bookDates[date]||noEntry("The complete consulted Yomenaido stock list and TenSquare3 Books index list no new book acquisition dated today. Reading an already-owned book and conditional quest/invitation rewards are separate.",["tenSquareBooks","megatenYomenaidoGolden","neoseekerAugust"]),
      fusionForecast:augustFusionForecastAudit[date],
      walkthroughReferences:augustNovemberWalkthroughReferenceAudit[date],
      shopStock:shopDates[date]||make("indexed_unverified","The datebook and consulted shop catalogues do not itemize a dated inventory change for this day. This remains indexed/unverified because the daily walkthrough does not provide a complete item-by-item inventory for every shop; do not infer that all stock is unchanged.",["neoseekerAugust","goldenCalendar","tenSquareMonthlyWalkthroughXbsx","megatenShirokuGolden","megatenYomenaidoGolden","megatenCrocoFur","tenSquareTanaka"]),
      jobShifts:make("conditional_entry","Potential external shifts for this date: "+shifts.map(x=>x[0]+" ("+x[1]+")").join(", ")+". Eligibility depends on weekday, afternoon weather for Daycare, job acceptance, stat gates and an actually available time slot; story-occupied or home-only slots are not workable shifts.",["questCompendiumJobs","megaten-part-time-jobs","neoseekerAugust","goldenCalendar"],shifts)
    };
  });
  return rows;
})();


const septemberMonthlyCategoryEvidenceAudit = (() => {
  const noEntry=(detail,sources)=>({status:"verified_no_entry",applicability:"not_applicable",value:[],detail,sources});
  const make=(status,detail,sources,value=[],applicability)=>({status,applicability:applicability||(status==="source_cross_checked"?"available":"conditional"),value,detail,sources});
  const dates=Array.from({length:30},(_,i)=>"2011-09-"+String(i+1).padStart(2,"0"));
  const noStudy=noEntry("The complete reviewed Golden Calendar special-study availability matrix and TenSquare3 per-link Optional Events index list no special Social Link Study event for this date. Ordinary solo study remains a separate player choice subject to the actual free-time slot.",["goldenCalendar","tenSquareOptionalEvents"]);
  const noHangout=noEntry("Neither TenSquare3's per-Social-Link Optional Events index nor its one-route Social Activities Breakdown lists an optional evening hangout on this date. This is source-scoped only; ordinary nighttime rank-up candidates remain separate.",["tenSquareOptionalEvents","tenSquareSocialActivities"]);
  const noPhone=noEntry("The reviewed Golden Calendar phone-marker table, Neoseeker September walkthrough and TenSquare3 Optional Events index list no phone invitation or accepted-invite phone follow-up for this date. This is source-scoped only.",["goldenCalendar","neoseekerSeptember","tenSquareOptionalEvents"]);
  const noDayOff=noEntry("TenSquare3's Day Off Invites index lists no September entry. The September 25 special Social Link invitation and phone-call records are separate categories.",["tenSquareSocialActivities","tenSquareOptionalEvents"]);
  const noTrigger=noEntry("The reviewed Neoseeker date-specific trigger notes, Golden Calendar phone markers and TenSquare3 invitation/optional-event indexes list no dated invitation trigger for this date. Ordinary Social Link availability remains separate.",["neoseekerSeptember","goldenCalendar","tenSquareOptionalEvents","tenSquareSocialActivities"]);
  const noOuting=noEntry("The reviewed TenSquare3 movie/scooter indexes and Neoseeker September date-specific ride list contain no optional outing candidate for this date. This is source-scoped only.",["neoseekerSeptember","tenSquareSocialActivities","questCompendiumBikeRides"]);
  const noMissable=noEntry("No date-specific one-time reward, fixed deadline or conditional missable is listed for this date in the reviewed September walkthrough, Golden Calendar and quest references. Ongoing quest deadlines and save-dependent progression are separate.",["neoseekerSeptember","goldenCalendar","rpgSiteQuests","tenSquareMonthlyWalkthroughXbsx"]);
  const noBook=noEntry("The complete consulted Yomenaido acquisition list and TenSquare3 Books index list no new book stock or dated book reward for this date. Reading an already-owned book is separate.",["tenSquareBooks","megatenYomenaidoGolden","rpgSiteQuests"]);
  const noShop=make("indexed_unverified","The datebook and consulted shop catalogues do not itemize a dated inventory change for this day. This remains indexed/unverified because the daily walkthrough does not provide a complete item-by-item inventory for every shop; do not infer that all stock is unchanged.",["goldenCalendar","tenSquareTanaka","megatenTanakaGolden","megatenCrocoFur","megatenYomenaidoGolden"],[],"conditional");
  const phoneDates={
    "2011-09-04":make("source_cross_checked","The Golden Calendar Phone1 marker and TenSquare3's Yukiko per-link Optional Events table both list a Yukiko Social Link Event phone call. This is not a Day Off Invite and does not prove acceptance.",["goldenCalendar","tenSquareOptionalEvents"],[{type:"social_link_event_call",link:"Yukiko (Priestess)",pointBonus:null}]),
    "2011-09-25":make("source_cross_checked","Neoseeker's September walkthrough, Zoel's chronological guide and TenSquare3's Ai per-link table support an Ai phone call on this date. The phone-call stage is separate from the conditional special invitation and accepted activity.",["neoseekerSeptember","zoelWalkthrough","tenSquareOptionalEvents"],[{type:"phone_call_event",link:"Ai (Moon)",pointBonus:10}])
  };
  const triggerDates={
    "2011-09-01":make("indexed_unverified","Neoseeker indexes a Yukiko text asking the player to watch a movie. TenSquare3 separately lists the Yukiko movie outing on Sep 2. Keep trigger date and possible outing date separate; acceptance is not confirmed.",["neoseekerSeptember","tenSquareSocialActivities"],[{type:"movie_invitation_trigger",character:"Yukiko",contactMethod:"text",possibleOutingDate:"2011-09-02"}]),
    "2011-09-25":make("source_conflict","The special Social Link invitation is conditional. The Golden Calendar requires clearing Secret Laboratory and Moon not Reversed/Broken, then gives Moon +10 if not dating Yukiko or Priestess +10 if dating Yukiko. Neoseeker/Zoel describe an Ai call with a Yukiko relationship alternative; TenSquare3 lists the Ai call without the same gate. Preserve source-specific conditions.",["goldenCalendar","neoseekerSeptember","zoelWalkthrough","tenSquareOptionalEvents"],[{type:"special_social_link_invitation",conditional:true}])
  };
  const missableDates={
    "2011-09-11":make("conditional_entry","Last day to obtain the Pyro Jack Doll from the Okina City crane machine. The doll is one-time/non-repeatable; Neko Shogun replaces it starting Sep 12. Optional collection deadline, not a story blocker.",["tenSquareMoviesAndDollsXbsx","gamefaqsCostumeSetsVita","megatenPyroJackDoll"],["Pyro Jack Doll"]),
    "2011-09-25":make("conditional_entry","A special Social Link invitation is listed only under source-specific Secret Laboratory/relationship conditions. Check the in-game phone prompt and current save.",["goldenCalendar","neoseekerSeptember","zoelWalkthrough","tenSquareOptionalEvents"],["Special Social Link invitation"])
  };
  const bookDates={
    "2011-09-20":make("source_cross_checked","Yomenaido adds Sensei's Friends (¥1,500), a two-chapter Understanding book. Stock, purchase and reading are separate.",["tenSquareBooks","megatenYomenaidoGolden","goldenCalendar"],["Sensei's Friends"]),
    "2011-09-26":make("conditional_entry","Who Am I? is the reward for completing Quest 45: A Test of Literary Memory. Requires Quest 40 and four correct answers; it is a quest reward, not bookstore stock. RPG Site and the Books catalogue date the quest/book to Sep 26.",["rpgSiteQuests","tenSquareBooks","gamefaqsActivities"],["Who Am I?"]),
    "2011-09-27":make("source_conflict","The Golden Calendar and TenSquare3 selected route list Quest 45 on Sep 27; RPG Site and the TenSquare3 Books availability table place Quest 45/Who Am I? on Sep 26. Use Sep 26 as earliest supported availability and preserve Sep 27 as a source/route variant.",["goldenCalendar","tenSquareMonthlyWalkthroughXbsx","rpgSiteQuests","tenSquareBooks"],["Quest 45 date discrepancy"])
  };
  const shopDates={
    "2011-09-04":make("source_cross_checked","Tanaka: Charm Drape ×1 + Heavy Soup ×2 (¥21,800), OR Chest Key ×2 + Prize Sticker ×5 (¥6,800). One set only.",["goldenCalendar","tenSquareTanaka","megatenTanakaGolden"],["Charm Drape + Heavy Soup","Chest Keys + Prize Stickers"]),
    "2011-09-11":make("source_cross_checked","Tanaka: Fuuma Bundou ×1 + Heavy Soup ×2 (¥27,800), OR Inaba Trout ×4 + Dry Ice ×2 (¥6,980). One set only.",["goldenCalendar","tenSquareTanaka","megatenTanakaGolden"],["Fuuma Bundou + Heavy Soup","Inaba Trout + Dry Ice"]),
    "2011-09-12":make("source_cross_checked","Croco Fur adds the Cheer Squad Set for ¥59,800, with male Cheer Squad and female Cheerleader variants.",["goldenCalendar","megatenCrocoFur","rpgSiteCostumes","gamefaqsCostumeSetsVita"],["Cheer Squad Set ¥59,800"]),
    "2011-09-18":make("source_cross_checked","Tanaka: Reprisal Chain ×1 + Heavy Soup ×2 (¥21,800), OR Soma ×1 + Purifying Water ×2 (¥14,800). One set only.",["goldenCalendar","tenSquareTanaka","megatenTanakaGolden"],["Reprisal Chain + Heavy Soup","Soma + Purifying Water"]),
    "2011-09-20":make("source_cross_checked","Yomenaido adds Sensei's Friends for ¥1,500. Stock availability is separate from purchase and reading.",["goldenCalendar","tenSquareBooks","megatenYomenaidoGolden"],["Sensei's Friends ¥1,500"]),
    "2011-09-25":make("source_cross_checked","Tanaka: Death Scudetto ×1 + Wasabi Jelly ×2 (¥28,800), OR Diet Food ×8 + Odd Morsel ×8 (¥5,980). One set only.",["goldenCalendar","tenSquareTanaka","megatenTanakaGolden"],["Death Scudetto + Wasabi Jelly","Diet Food + Odd Morsel"])
  };
  const walkthroughConflictDates={
    "2011-09-20":make("source_conflict","Quest 44's Culurium drop is confirmed as coming from Steel Machine in Void Quest, but guide floor bands differ (8F–9F versus 9F–10F). Preserve source-specific ranges. The date-specific walkthrough reference remains available but is not guaranteed to be exhaustive.",["rpgSiteQuests","neoseekerSeptember","gamefaqsActivities"],[],"available"),
    "2011-09-26":make("source_conflict","Weather conflict: Zoel's chronological walkthrough and the Golden Calendar differ on Sep 26 weather progression. Keep each source's period-specific report; use the in-game forecast for weather-sensitive actions. The date-specific walkthrough reference remains available but is not guaranteed to be exhaustive.",["zoelWalkthrough","goldenCalendar","neoseekerSeptember"],[],"available"),
    "2011-09-27":make("source_conflict","Weather differs between Zoel and the Golden Calendar; Quest 45 is also dated Sep 27 by the Golden Calendar/selected TenSquare route but Sep 26 by RPG Site and the Books catalogue. The date-specific walkthrough reference remains available but is not guaranteed to be exhaustive.",["zoelWalkthrough","goldenCalendar","tenSquareMonthlyWalkthroughXbsx","rpgSiteQuests","tenSquareBooks"],[],"available"),
    "2011-09-28":make("source_conflict","Weather differs between Zoel and the Golden Calendar. Quest 46 is dated Sep 28 by the canonical quest owner and several guides, while the Megami Tensei Wiki overview says Sep 29. The date-specific walkthrough reference remains available but is not guaranteed to be exhaustive.",["zoelWalkthrough","goldenCalendar","neoseekerSeptember","rpgSiteQuests","megatenQuest46"],[],"available")
  };
  const rows={};
  dates.forEach(date=>{
    const day=Number(date.slice(8,10)),weekday=new Date(Date.UTC(2011,8,day)).getUTCDay();
    const weather=(septemberWeatherTriplets[date]||[])[1]||"Unknown";
    const shifts=[];
    if([1,5,6].includes(weekday)&&["Clear","Cloudy"].includes(weather)) shifts.push(["Daycare Assistant","day","Monday/Friday/Saturday afternoons in good weather; job acceptance required."]);
    if([3,4,5].includes(weekday)) shifts.push(["Hospital Janitor","night","Wednesday/Thursday/Friday evenings; Diligence Rank 3 and job acceptance required."]);
    if([2,4,6].includes(weekday)) shifts.push(["Tutor","night","Tuesday/Thursday/Saturday evenings; Understanding Rank 5 and job acceptance required."]);
    shifts.push(["Pub Dishwasher","night","Evening shift; job acceptance required. Sources disagree on whether Understanding Rank 2 is a gate."]);
    rows[date]={
      studyActivities:augustNovemberStudyActivityAudit[date]||noStudy,
      eveningHangouts:augustNovemberEveningHangoutEvidenceAudit[date]||noHangout,
      phoneInvitations:phoneDates[date]||noPhone,
      dayOffInvites:noDayOff,
      invitationTriggers:triggerDates[date]||noTrigger,
      optionalOutings:augustNovemberOptionalOutingEvidenceAudit[date]||noOuting,
      missables:missableDates[date]||noMissable,
      classroomCooking:(()=>{const cell=septemberClassroomCookingAudit[date];return {...cell,applicability:cell.applicability||(cell.status==="conditional_entry"?"conditional":cell.status==="source_cross_checked"?"available":"not_applicable")};})(),
      books:bookDates[date]||noBook,
      fusionForecast:(()=>{const cell=septemberFusionForecastAudit[date];return {...cell,applicability:cell.applicability||(cell.status==="source_cross_checked"?"available":"not_applicable")};})(),
      walkthroughReferences:walkthroughConflictDates[date]||augustNovemberWalkthroughReferenceAudit[date],
      shopStock:shopDates[date]||noShop,
      jobShifts:make("conditional_entry","Potential shifts: "+shifts.map(x=>x[0]+" ("+x[1]+")").join(", ")+". Eligibility depends on weekday, job acceptance, stat gates, weather for Daycare and an actually available free-time slot; story-occupied/home-only periods are not workable shifts.",["questCompendiumJobs","questCompendiumJobs","megaten-part-time-jobs","goldenCalendar"],shifts)
    };
  });
  return rows;
})();

function calendarCoverageDatebookRecord(date) {
  if (typeof earlyCalendarResearchDates !== "undefined" && earlyCalendarResearchDates[date]) return earlyCalendarResearchDates[date];
  if (typeof mayCalendarData !== "undefined" && mayCalendarData[date]) return mayCalendarData[date];
  if (typeof juneCalendarData !== "undefined" && juneCalendarData[date]) return juneCalendarData[date];
  if (typeof julyCalendarData !== "undefined" && julyCalendarData[date]) return julyCalendarData[date];
  if (typeof augustCalendarData !== "undefined" && augustCalendarData[date]) return augustCalendarData[date];
  if (typeof septemberCalendarData !== "undefined" && septemberCalendarData[date]) return septemberCalendarData[date];
  if (typeof octoberCalendarData !== "undefined" && octoberCalendarData[date]) return octoberCalendarData[date];
  if (typeof novemberCalendarData !== "undefined" && novemberCalendarData[date]) return novemberCalendarData[date];
  return null;
}
function calendarCoverageHasContent(value) {
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "string") return value.trim().length > 0;
  return value !== null && value !== undefined && value !== false;
}
function calendarCoverageStatusForEntry(value, date, categoryKey) {
  if (categoryKey === "phoneInvitations" && (date === "2011-06-11" || date === "2011-06-12")) return "source_conflict";
  if (categoryKey === "invitationTriggers" && date === "2011-06-11") return "source_conflict";
  const text = Array.isArray(value) ? value.flat(Infinity).join(" ") : String(value || "");
  if (/source conflict|guide disagreement|alternate candidate|differs across|disagree/i.test(text)) return "source_conflict";
  if (/save-dependent|depends on your save|prior phone|accepted invitation|job shift|current dungeon|rank requirement|route condition|if the .* invitation|requires .* rank/i.test(text)) return "save_dependent";
  if (/conditional|candidate|not guaranteed|may arrive|if .*accepted|prerequisite/i.test(text)) return "conditional_entry";
  return "indexed_unverified";
}
let novemberCoverageReconciled = false;
function calendarCoverageForDate(date,skipNovemberClassification=false) {
  if (skipNovemberClassification !== true && !novemberCoverageReconciled && typeof novemberMonthClosureAudit !== "undefined") {
    novemberCoverageReconciled = true;
    // Preserve the research-authored matrix separately; dateCells remains the
    // live projection used by the calendar and its existing regression check.
    const sourceDateCells = novemberMonthClosureAudit.dateCells.map(cell => ({
      ...cell, sources:[...(cell.sources||[])],
      value:Array.isArray(cell.value)?cell.value.slice():cell.value
    }));
    novemberMonthClosureAudit.sourceDateCells = sourceDateCells;
    novemberMonthClosureAudit.sourceStatusTotals = {...novemberMonthClosureAudit.statusTotals};
    novemberMonthClosureAudit.sourceCategorySummaries = JSON.parse(JSON.stringify(novemberMonthClosureAudit.categorySummaries));
    const baseRowsByDate = {};
    const projectedDateCells = sourceDateCells.map(cell => {
      if (!baseRowsByDate[cell.date]) baseRowsByDate[cell.date] = calendarCoverageForDate(cell.date,true).categories;
      const baseRow = baseRowsByDate[cell.date].find(row => row.key === cell.category);
      if (!baseRow || baseRow.status === "not_researched") return {...cell,sources:[...cell.sources]};
      return {...cell,status:baseRow.status,applicability:baseRow.applicability||cell.applicability,detail:baseRow.detail||cell.detail,sources:[...cell.sources]};
    });
    const projectedByKey = new Map(projectedDateCells.map(cell => [cell.date+"|"+cell.category,cell]));
    const applyProjection = (date,category,patch) => {
      const cell = projectedByKey.get(date+"|"+category);
      if (cell) Object.assign(cell,patch);
    };
    applyProjection("2011-11-02","invitationTriggers",{
      status:"indexed_unverified",applicability:"conditional",
      detail:"A datebook movie-message/invitation candidate is indexed for this date, but the exact trigger type and receipt are not independently established. Keep this candidate separate from the November 3/4 outing-date discrepancy; do not infer acceptance or a guaranteed outing."
    });
    applyProjection("2011-11-22","phoneInvitations",{
      status:"save_dependent",applicability:"conditional",
      detail:"Separate November 22 Phone Call branches are indexed for Yosuke and Strength. The Yosuke branch requires the room-entry trigger to receive the call and acceptance of Yosuke's invite; the Strength branch is a follow-up conditioned on accepting the Strength invite. Keep caller/branch, trigger, receipt, acceptance and any later activity distinct; no completion is inferred."
    });
    applyProjection("2011-11-22","invitationTriggers",{
      status:"save_dependent",applicability:"conditional",
      detail:"The Golden Calendar's room-entry prompt is the trigger for a separate special invitation on November 23. Keep it distinct from the November 22 Yosuke phone invitation (room entry required to receive the call, then acceptance), the accepted-Strength phone follow-up, and the daytime Yosuke Day Invite. The prompt alone does not establish receipt, acceptance or availability."
    });
    applyProjection("2011-11-23","invitationTriggers",{
      status:"save_dependent",applicability:"conditional",
      detail:"This is the conditional follow-up to the prior accepted special invitation, not a new incoming phone call or an unconditional activity. Preserve the prior trigger/receipt/acceptance gates; no completion is inferred."
    });
    const classroomDates = new Set([
      "2011-11-01","2011-11-04","2011-11-07","2011-11-11","2011-11-17",
      "2011-11-22","2011-11-24","2011-11-25","2011-11-26",
      "2011-11-28","2011-11-29","2011-11-30"
    ]);
    for (const date of classroomDates) {
      const kind = date === "2011-11-01" ? "classroom and cooking" : date >= "2011-11-28" ? "exam" : "classroom";
      applyProjection(date,"classroomCooking",{
        status:"source_cross_checked",applicability:"available",
        detail:"A dated "+kind+" answer prompt is source-cross-checked. The canonical answer payload remains owned by data/daily-life.js; classroom/exam evidence is kept distinct from boxed-lunch cooking evidence."
      });
    }
    // Preserve the established 20/10 hangout projection and both evidence owners.
    for (const cell of projectedDateCells) {
      if (cell.category !== "eveningHangouts") continue;
      const evidence = typeof augustNovemberEveningHangoutEvidenceAudit !== "undefined" ? augustNovemberEveningHangoutEvidenceAudit[cell.date] : null;
      if (!evidence) continue;
      cell.status = evidence.status;
      cell.applicability = evidence.applicability || cell.applicability;
      cell.detail = evidence.detail || cell.detail;
      cell.sources = [...(evidence.sources || cell.sources)];
    }
    novemberMonthClosureAudit.dateCells = projectedDateCells;
    const order = novemberMonthClosureAudit.statusOrder;
    novemberMonthClosureAudit.statusTotals = Object.fromEntries(order.map(status => [status,projectedDateCells.filter(cell=>cell.status===status).length]));
    novemberMonthClosureAudit.categorySummaries = Object.fromEntries(novemberMonthClosureAudit.categoryOrder.map(key => [key,{cells:30,statusCounts:Object.fromEntries(order.map(status=>[status,projectedDateCells.filter(cell=>cell.category===key&&cell.status===status).length]).filter(([,count])=>count))}]));
    novemberMonthClosureAudit.closureGate.canonicalCoverageGridReconciled = projectedDateCells.length === 390;
  }
  const record = calendarCoverageDatebookRecord(date);
  const month = date.slice(5,7);
  const sources = record?.verification?.sources || [];
  const dateNote = record?.verification?.dateNotes?.[date] || {};
  const sourceConflict = (dateNote.labels || []).some(x => /disagreement|alternate/i.test(x));
  const answers = typeof answerRows === "function" ? answerRows(date) : date >= "2011-12-01" && typeof schoolAnswers !== "undefined" ? schoolAnswers.filter(x=>x[0]===date) : [];
  const datedBooks = typeof books !== "undefined" && Array.isArray(books) ? books.filter(x => x[0] === date) : [];
  const rows = [];
  const push = (key,label,value,detail,sourceLabels=[]) => {
    let status = calendarCoverageHasContent(value) ? calendarCoverageStatusForEntry(value,date,key) : "not_researched";
    if (key === "phoneInvitations" && month === "06" && junePhoneInvitationAudit[date]) status = junePhoneInvitationAudit[date].status;
    if (key === "invitationTriggers" && month === "06" && juneInvitationTriggerAudit[date]) status = juneInvitationTriggerAudit[date].status;
    if (key === "optionalOutings" && month === "06" && juneOptionalOutingAudit[date]) status = juneOptionalOutingAudit[date].status;
    if (key === "missables" && month === "06" && juneMissableAudit[date]) status = juneMissableAudit[date].status;
    if (key === "invitationTriggers" && date === "2011-05-28") status = "source_conflict";
    if (key === "optionalOutings" && date === "2011-05-29") status = "source_conflict";
    if (key === "phoneInvitations" && date === "2011-05-29") status = "source_conflict";
    if (key === "invitationTriggers" && date === "2011-05-29") status = "source_conflict";
    if ((key === "dayOffInvites" || key === "missables") && date === "2011-05-29") status = "save_dependent";
    if (key === "optionalOutings" && month === "05" && mayOptionalOutingAudit[date]) status = mayOptionalOutingAudit[date].status;
    if (key === "missables" && month === "05" && mayMissableAudit[date]) status = mayMissableAudit[date].status;
    if (key === "dayOffInvites" && month === "06" && !calendarCoverageHasContent(value)) status = "verified_no_entry";
    if (key === "studyActivities" && month === "06" && !calendarCoverageHasContent(value)) status = "verified_no_entry";
    if (key === "studyActivities" && month === "05" && mayStudyActivitiesAudit[date]) status = mayStudyActivitiesAudit[date].status;
    if (key === "eveningHangouts" && month === "05" && mayEveningHangoutAudit[date]?.status) status = mayEveningHangoutAudit[date].status;
    if (key === "eveningHangouts" && month === "06" && juneEveningHangoutAudit[date]?.status) status = juneEveningHangoutAudit[date].status;
    if (key === "classroomCooking" && month === "05" && mayClassroomCookingAudit[date]) status = mayClassroomCookingAudit[date].status;
    if (key === "fusionForecast" && month === "05" && mayFusionForecastAudit[date]) status = mayFusionForecastAudit[date].status;
    if (key === "shopStock" && month === "05" && mayShopStockAudit[date]) status = mayShopStockAudit[date].status;
    if (key === "phoneInvitations" && month === "05" && mayPhoneInvitationAudit[date]) status = mayPhoneInvitationAudit[date].status;
    if (key === "invitationTriggers" && month === "05" && mayInvitationTriggerAudit[date]) status = mayInvitationTriggerAudit[date].status;
    if (key === "dayOffInvites" && month === "05" && mayDayOffInviteAudit[date]) status = mayDayOffInviteAudit[date].status;
    if (key === "jobShifts" && month === "06" && !calendarCoverageHasContent(value)) status = "verified_no_entry";
    if (key === "jobShifts" && month === "06" && calendarCoverageHasContent(value)) status = "conditional_entry";
    if (key === "jobShifts" && month === "07") status = "conditional_entry";
    if (key === "studyActivities" && month === "07" && julyStudyActivitiesAudit[date]) status = julyStudyActivitiesAudit[date].status;
    if (key === "eveningHangouts" && month === "07" && julyEveningHangoutsAudit[date]) status = julyEveningHangoutsAudit[date].status;
    if (key === "phoneInvitations" && month === "07" && julyPhoneInvitationsAudit[date]) status = julyPhoneInvitationsAudit[date].status;
    if (key === "invitationTriggers" && month === "07" && julyInvitationTriggersAudit[date]) status = julyInvitationTriggersAudit[date].status;
    if (key === "dayOffInvites" && month === "07" && julyDayOffInvitesAudit[date]) status = julyDayOffInvitesAudit[date].status;
    if (key === "optionalOutings" && month === "07" && julyOptionalOutingsAudit[date]) status = julyOptionalOutingsAudit[date].status;
    if (key === "classroomCooking" && answers.length && !(month === "05" && mayClassroomCookingAudit[date])) status = "indexed_unverified";
    if (key === "classroomCooking" && month === "06" && ["2011-06-08","2011-06-12","2011-06-13","2011-06-15","2011-06-20","2011-06-27","2011-06-29","2011-06-30"].includes(date)) status = "source_cross_checked";
    if (key === "classroomCooking" && month === "06" && juneClassroomCookingVerifiedNoEntryDates.includes(date)) status = "verified_no_entry";
    if (key === "classroomCooking" && month === "07" && answers.length && julyClassroomCookingAudit[date]?.status === "source_cross_checked") status = "source_cross_checked";
    if (key === "classroomCooking" && month === "07" && !answers.length && julyClassroomCookingVerifiedNoEntryDates.includes(date)) status = "verified_no_entry";
    if (key === "books" && datedBooks.length) status = "indexed_unverified";
    if (key === "books" && month === "05" && mayBookDateAudit[date]) status = mayBookDateAudit[date].status;
    if (key === "books" && month === "06" && juneBookDateAudit[date]?.status) status = juneBookDateAudit[date].status;
    if (key === "books" && month === "07" && julyBookDateAudit[date]?.status) status = julyBookDateAudit[date].status;
    if (key === "shopStock" && month === "06" && juneShopStockStatus[date]) status = juneShopStockStatus[date];
    if (key === "shopStock" && month === "07" && julyShopStockAudit[date]?.status) status = julyShopStockAudit[date].status;
    if (key === "walkthroughReferences" && record?.availabilitySource) status = sourceConflict ? "source_conflict" : "indexed_unverified";
    if (key === "walkthroughReferences" && augustNovemberWalkthroughReferenceAudit[date]) status = augustNovemberWalkthroughReferenceAudit[date].status;
    if (key === "walkthroughReferences" && augustNovemberWalkthroughCandidateCrossChecks[date]) sourceLabels = [...new Set([...(augustNovemberWalkthroughReferenceAudit[date]?.sources || []),...augustNovemberWalkthroughCandidateCrossChecks[date].sources || []])];
    if (key === "studyActivities" && augustNovemberStudyActivityAudit[date]) status = augustNovemberStudyActivityAudit[date].status;
    if (key === "studyActivities" && earlyStudyActivitiesAudit[date]) status = earlyStudyActivitiesAudit[date].status;
    if (key === "studyActivities" && julyStudyActivitiesRemainderAudit[date]) status = julyStudyActivitiesRemainderAudit[date].status;
    if (key === "eveningHangouts" && augustNovemberEveningHangoutAudit[date]) status = augustNovemberEveningHangoutAudit[date].status;
    if (key === "optionalOutings" && augustNovemberOptionalOutingAudit[date]) status = augustNovemberOptionalOutingAudit[date].status;
    if (key === "dayOffInvites" && augustNovemberDayOffInviteIndex[date]) status = augustNovemberDayOffInviteIndex[date].status;
    if (key === "walkthroughReferences" && month === "07" && record?.availabilitySource) status = Number(date.slice(8,10)) <= 16 ? "source_cross_checked" : "indexed_unverified";
    if (key === "missables" && month === "07" && julyMissableAudit[date]) status = julyMissableAudit[date].status;
    if (key === "fusionForecast" && month === "06" && calendarCoverageHasContent(value)) status = "indexed_unverified";
    if (key === "fusionForecast" && month === "08" && augustFusionForecastAudit[date]) status = augustFusionForecastAudit[date].status;
    if (key === "fusionForecast" && month === "09" && septemberFusionForecastAudit[date]) status = septemberFusionForecastAudit[date].status;
    if (key === "classroomCooking" && month === "09" && septemberClassroomCookingAudit[date]) status = septemberClassroomCookingAudit[date].status;
    if (key === "fusionForecast" && month === "10" && octoberFusionForecastAudit[date]) status = octoberFusionForecastAudit[date].status;
    if (key === "fusionForecast" && month === "11" && novemberFusionForecastAudit[date]) status = novemberFusionForecastAudit[date].status;
    if (key === "fusionForecast" && month === "06" && [2,3,4,7,9,10,12,13,14,21,24,28,30].some(day => date === "2011-06-"+String(day).padStart(2,"0"))) {
      status = "source_cross_checked";
      sourceLabels = ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
    }
    if (key === "fusionForecast" && date === "2011-06-27") {
      status = "source_conflict";
      sourceLabels = ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar","Zoel/GameFAQs Persona 4 Golden chronological walkthrough (Vita guide; supplementary only)"];
    }
    if (key === "fusionForecast" && month === "06" && juneFusionForecastVerifiedNoEntryDates.includes(date)) status = "verified_no_entry";
    if (key === "classroomCooking" && date === "2011-06-13") { detail = "Classroom answer: Anaerobics (choice 1). Neoseeker June, RPG Site, Push Square, PC Gamer, Steam, GameFAQs and GameRiv agree. The SAMURAI June walkthrough lists the July 13 brain-freeze answer on June 13; its own July guide and the other school-answer references place Sphenopalatine ganglioneuralgia on July 13. Use Anaerobics on June 13. No direct North American Switch observation is claimed."; sourceLabels = ["neoseekerJune","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","samuraiJune"].map(calendarCoverageSourceDisplay); }
    const earlyCell = typeof earlyCalendarResearchCell === "function" ? earlyCalendarResearchCell(date,key) : null;
    const lateCell = typeof lateCalendarResearchCell === "function" ? lateCalendarResearchCell(date,key) : null;
    const monthlyWalkthroughCell = key === "walkthroughReferences" ? augustNovemberWalkthroughReferenceAudit[date] : null;
    const monthlyStudyCell = key === "studyActivities" ? augustNovemberStudyActivityAudit[date] : null;
    const earlyStudyCell = key === "studyActivities" ? earlyStudyActivitiesAudit[date] : null;
    const julyStudyCell = key === "studyActivities" ? julyStudyActivitiesRemainderAudit[date] : null;
    const monthlyHangoutCell = key === "eveningHangouts" ? augustNovemberEveningHangoutEvidenceAudit[date] : null;
    const monthlyOutingCell = key === "optionalOutings" ? augustNovemberOptionalOutingEvidenceAudit[date] : null;
    const monthlyDayOffInviteCell = key === "dayOffInvites" ? augustNovemberDayOffInviteIndex[date] : null;
    const monthlyPhoneCallCell = key === "phoneInvitations" ? augustNovemberPhoneInvitationEvidenceAudit[date] : null;
    const monthlyAcceptedInviteTriggerCell = key === "invitationTriggers" ? (augustNovemberInvitationTriggerAudit[date] || augustNovemberMovieInvitationTriggerAudit[date]) : null;
    const evidenceCell = earlyStudyCell || julyStudyCell || earlyCell || lateCell || monthlyWalkthroughCell || monthlyStudyCell || monthlyHangoutCell || monthlyOutingCell || monthlyDayOffInviteCell || monthlyPhoneCallCell || monthlyAcceptedInviteTriggerCell;
    const lateCanonicalClassroom = key === "classroomCooking" && lateCell && date >= "2011-12-01";
    const lateCanonicalBooks = key === "books" && lateCell && date >= "2011-12-01";
    const examDateRecord = typeof examEvents !== "undefined" ? examEvents.find(x=>x[0]===date) : null;
    let finalStatus = lateCanonicalClassroom ? (answers.length ? "source_cross_checked" : "verified_no_entry") : lateCanonicalBooks ? (datedBooks.length ? "indexed_unverified" : "verified_no_entry") : evidenceCell?.status || status;
    let finalValue = lateCanonicalClassroom ? (answers.length ? answers : date === "2012-02-10" && examDateRecord ? {date,finalExam:true,noSelectableQuestion:true} : []) : lateCanonicalBooks ? datedBooks : evidenceCell?.value ?? value;
    let finalDetail = lateCanonicalClassroom
      ? (answers.length ? "The dated classroom/exam/cooking answer is read from canonical data/daily-life.js via answerRows(date), not duplicated in the late research file. The date and answer are cross-checked against the Golden Calendar and TenSquare3 dated walkthrough." : date === "2012-02-10" && examDateRecord ? "The canonical examEvents record confirms this is the final exam day, but schoolAnswers contains no selectable question for February 10. This is a source-scoped no-entry for answer/cooking content, not a claim that no exam occurs." : "No dated classroom answer, exam question or boxed-lunch preparation exists in the canonical data/daily-life.js records for this date; the complete consulted Golden Calendar and TenSquare3 date tables also list no such prompt. This is a source-scoped no-entry, not a claim that no ordinary school or home activity occurs.")
      : lateCanonicalBooks
        ? (datedBooks.length ? "A dated book acquisition exists in the canonical book records; verify the route/stock condition against the source." : "The canonical book acquisition list and complete TenSquare3 Books catalogue have no new book acquisition dated after November 1. Reading books already owned remains possible.")
        : evidenceCell?.detail || detail || (status === "not_researched" ? "Not researched or not indexed for this date. No absence is implied." : "An entry exists in the current index; independent category-level verification is still required.");
    if (key === "jobShifts" && Array.isArray(finalValue)) {
      const externalSlots = {"Daycare Assistant":"day","Pub Dishwasher":"night","Hospital Janitor":"night","Tutor":"night"};
      const blocked = [];
      finalValue = finalValue.map(item => {
        const slot = externalSlots[item?.[0]];
        if (!slot) return item;
        const slotState = record?.freeTime?.[slot];
        if (date === "2011-06-25" && item[0] === "Tutor") return item;
        if (slotState === "Available" || !slotState) return item;
        blocked.push(item[0]);
        const note = ` The ${slot} slot is ${slotState}; this external shift is not a workable shift today unless the player's save confirms a permitted free-time exception.`;
        return [item[0],item[1],String(item[2]||"") + (String(item[2]||"").includes("not a workable shift today") ? "" : note)];
      });
      if (blocked.length) finalDetail += ` External shift candidates whose slot is not Available (${blocked.join(", ")}) are not workable today unless a save-specific exception permits the activity.`;
    }
    const septemberClassroomApplicability = key === "classroomCooking" && month === "09" && septemberClassroomCookingAudit[date] ? (septemberClassroomCookingAudit[date].status === "conditional_entry" ? "conditional" : septemberClassroomCookingAudit[date].status === "verified_no_entry" ? "not_applicable" : "available") : null;
    let finalApplicability = septemberClassroomApplicability || (lateCanonicalClassroom ? (answers.length ? "available" : "not_applicable") : lateCanonicalBooks ? (datedBooks.length ? "available" : "not_applicable") : evidenceCell?.applicability || record?.categoryApplicability?.[key] || calendarCoverageDateApplicability(date,key));
    const monthlyCell = month === "08" ? augustMonthlyCategoryEvidenceAudit[date]?.[key] : month === "09" ? septemberMonthlyCategoryEvidenceAudit[date]?.[key] : month === "10" && key !== "fusionForecast" ? octoberMonthlyCategoryEvidenceAudit[date]?.[key] : null;
    if (monthlyCell) {
      finalStatus = monthlyCell.status;
      finalApplicability = monthlyCell.applicability;
      finalDetail = monthlyCell.detail;
      finalValue = monthlyCell.value == null ? finalValue : monthlyCell.value;
      sourceLabels = monthlyCell.sources || sourceLabels;
    }
    // Batch 6 scoped correction: two dates, one disputed first-stock claim; preserve original evidence owners.
    if(key==='books'&&(date==='2011-05-20'||date==='2011-06-01')){
      finalStatus='source_conflict';finalApplicability='conditional';
      finalDetail=juneBookDateAudit['2011-06-01'].detail;
      finalValue=finalDetail;
      rows.push({key,label,status:finalStatus,applicability:finalApplicability,detail:finalDetail,sources:juneBookDateAudit['2011-06-01'].sources.map(calendarCoverageSourceDisplay),value:finalValue});return;
    }
    rows.push({key,label,status:finalStatus,applicability:finalApplicability,detail:finalDetail,sources:(monthlyCell?.sources || evidenceCell?.sources || earlyCell?.sources || lateCell?.sources || sourceLabels).map(calendarCoverageSourceDisplay),value:finalValue});
  };
  for (const [key,label,field] of calendarCoverageCategoryDefinitions) {
    let value = record ? record[field] : null;
    let detail = "";
    let sourceLabels = [];
    if (key === "phoneInvitations" && date === "2011-05-28") {
      detail = "Zoel's Vita guide reports a random Daisuke call; GameFAQs Vita/XBSX sources describe a Strength call from Kou or Daisuke by club route. This is the May 28 phone trigger only; the accepted May 29 activity is a separate record.";
      sourceLabels = ["Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only)","GameFAQs RagingTasmanian guide (listed under Switch; guide text identifies itself as VITA)","TenSquare3 Social Activities Breakdown (XBSX guide; route example)"];
    } else if (key === "invitationTriggers" && date === "2011-05-28") {
      detail = "Source conflict: Zoel's Vita guide says Daisuke's call does not occur above Strength Rank 4; Vita/XBSX guides distinguish Kou/Basketball (Rank 4+) from Daisuke/Soccer (no Rank 4 gate, but no call if maxed). Vita/XBSX also requires the Steamy Bathhouse cleared before the May 29 outing.";
      sourceLabels = ["Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only)","GameFAQs RagingTasmanian guide (listed under Switch; guide text identifies itself as VITA)","TenSquare3 Social Activities Breakdown (XBSX guide; route example)"];
    } else if (key === "phoneInvitations" && date === "2011-05-29") {
      detail = "The Golden Calendar legend defines Phone1 as a call from that Social Link and places the Strength marker on May 29; Zoel's Vita guide places Daisuke's call on May 28 evening. These may be the same trigger recorded on different dates or separate route events; the sources do not establish the relationship. Preserve a date/source conflict, not a second confirmed call.";
      sourceLabels = ["Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Phone1 marker)","Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only)"];
    } else if (key === "invitationTriggers" && date === "2011-05-29") {
      detail = "The Golden Calendar's Strength Phone1 marker may be the same trigger Zoel places on May 28 evening, but the sources do not reconcile the date. Keep this as a source conflict and do not invent a second confirmed call or target date.";
      sourceLabels = ["Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; Phone1 marker)","Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only)"];
    } else if (key === "dayOffInvites" && date === "2011-05-29") {
      detail = "The May 29 Strength-club outing depends on the Strength phone invitation being received and accepted and the Steamy Bathhouse being cleared. The Witch Detective book is a missable reward for the correct dialogue choices. Route-specific call rank gates conflict between Zoel's Vita guide and Vita/XBSX sources; hXcHector additionally says Kanji must be rescued before May 29, while the consulted Vita/XBSX book guides do not state this as a book prerequisite.";
      sourceLabels = ["Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only)","GameFAQs RagingTasmanian guide (listed under Switch; guide text identifies itself as VITA)","TenSquare3 Social Activities Breakdown (XBSX guide; route example)","Megami Tensei Wiki Golden calendar (Japanese guidebook-derived; book choice table)","hXcHector Books guide (English P4G guide; Kanji gate claim)"];
    } else if (key === "optionalOutings" && month === "05" && mayOptionalOutingAudit[date]) {
      detail = mayOptionalOutingAudit[date].detail;
      sourceLabels = mayOptionalOutingAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "missables" && month === "05" && mayMissableAudit[date]) {
      detail = mayMissableAudit[date].detail;
      sourceLabels = mayMissableAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "phoneInvitations" && month === "07" && julyPhoneInvitationsAudit[date]) {
      detail = julyPhoneInvitationsAudit[date].detail;
      sourceLabels = julyPhoneInvitationsAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "invitationTriggers" && month === "07" && julyInvitationTriggersAudit[date]) {
      detail = julyInvitationTriggersAudit[date].detail;
      sourceLabels = julyInvitationTriggersAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "invitationTriggers" && date === "2011-07-01") {
      detail = "Neoseeker, LUDO.guide and Zoel's walkthroughs index a room-entry text from Yosuke inviting the protagonist to a movie in the unlocked city area. This is only the July 1 invitation trigger; the datebook separately indexes the movie outing on July 16. Keep the trigger and outing as separate events. The exact invitation condition and whether the venue is accessible depend on the save and prior scooter rides.";
      sourceLabels = ["Neoseeker July walkthrough","LUDO.guide July walkthrough","Zoel/GameFAQs Persona 4 Golden walkthrough (Vita guide; supplementary only)"];
    } else if (key === "dayOffInvites" && month === "07" && julyDayOffInvitesAudit[date]) {
      detail = julyDayOffInvitesAudit[date].detail;
      sourceLabels = julyDayOffInvitesAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "optionalOutings" && month === "07" && julyOptionalOutingsAudit[date]) {
      detail = julyOptionalOutingsAudit[date].detail;
      sourceLabels = julyOptionalOutingsAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "eveningHangouts" && month === "05" && mayEveningHangoutAudit[date]) {
      detail = mayEveningHangoutAudit[date].detail;
      sourceLabels = mayEveningHangoutAudit[date].sources;
    } else if (key === "eveningHangouts" && month === "06" && juneEveningHangoutAudit[date]) {
      detail = juneEveningHangoutAudit[date].detail;
      sourceLabels = juneEveningHangoutAudit[date].sources;
    } else if (key === "eveningHangouts" && month === "07" && julyEveningHangoutsAudit[date]) {
      detail = julyEveningHangoutsAudit[date].detail;
      sourceLabels = julyEveningHangoutsAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "phoneInvitations" && month === "05" && mayPhoneInvitationAudit[date]) {
      detail = mayPhoneInvitationAudit[date].detail;
      sourceLabels = mayPhoneInvitationAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "invitationTriggers" && month === "05" && mayInvitationTriggerAudit[date]) {
      detail = mayInvitationTriggerAudit[date].detail;
      sourceLabels = mayInvitationTriggerAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "dayOffInvites" && month === "05" && mayDayOffInviteAudit[date]) {
      detail = mayDayOffInviteAudit[date].detail;
      sourceLabels = mayDayOffInviteAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "studyActivities" && month === "05" && mayStudyActivitiesAudit[date]) {
      detail = mayStudyActivitiesAudit[date].detail;
      sourceLabels = mayStudyActivitiesAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "studyActivities" && month === "07" && julyStudyActivitiesAudit[date]) {
      detail = julyStudyActivitiesAudit[date].detail;
      sourceLabels = julyStudyActivitiesAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "classroomCooking" && month === "05" && mayClassroomCookingAudit[date]) {
      value = mayClassroomCookingAudit[date].detail;
      detail = mayClassroomCookingAudit[date].detail;
      sourceLabels = mayClassroomCookingAudit[date].sources;
    } else if (key === "classroomCooking") {
      value = answers;
      detail = answers.length ? "A date-specific classroom or cooking answer is indexed; verify wording, time period and source agreement." : "";
      if (date === "2011-06-12") detail = "The cooking method is listed by both June guides; the English wording varies slightly (mash/smash while hot). Treat the in-game lunch prompt as final.";
      if (date === "2011-06-29") detail = "The cooking method is listed by both June guides; wording varies slightly around cutting the opening and checking for juice. Treat the in-game lunch prompt as final.";
      if (month === "07" && julyClassroomCookingAudit[date]) {
        detail = julyClassroomCookingAudit[date].detail;
        sourceLabels = julyClassroomCookingAudit[date].sources.map(calendarCoverageSourceDisplay);
      } else if (month === "07" && julyClassroomCookingVerifiedNoEntryDates.includes(date)) {
        detail = date === "2011-07-23"
          ? "July 23 is the fifth/final exam day, but the consulted Golden exam references list no selectable test question for this date. Post-exam dialogue options are a separate story/dialogue category, not classroom or cooking answer records. This is a source-scoped absence for this answer category only."
          : "No classroom question, exam question or boxed-lunch preparation is listed for this date in the complete RPG Site and Push Square school/exam answer indexes, the GameFAQs School Questions and Activities guides, or the SAMURAI GAMERS July day-by-day summary. This is a source-scoped absence for this answer category only; it does not mean no other activity occurs.";
        sourceLabels = julyClassroomCookingNoEntrySources.map(calendarCoverageSourceDisplay);
      } else {
        sourceLabels = month === "06" ? ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"] : [];
      }
    } else if (key === "books") {
      if (month === "05" && mayBookDateAudit[date]) {
        value = mayBookDateAudit[date].detail;
        detail = mayBookDateAudit[date].detail;
        sourceLabels = mayBookDateAudit[date].sources;
      } else if (month === "06" && juneBookDateAudit[date]) {
        value = juneBookDateAudit[date].detail;
        detail = juneBookDateAudit[date].detail;
        sourceLabels = juneBookDateAudit[date].sources;
      } else if (month === "07" && julyBookDateAudit[date]) {
        value = julyBookDateAudit[date].detail;
        detail = julyBookDateAudit[date].detail;
        sourceLabels = julyBookDateAudit[date].sources.map(calendarCoverageSourceDisplay);
      } else {
        value = datedBooks;
        detail = datedBooks.length ? "A dated book entry exists; verify first availability, stock, price and acquisition route." : "";
        sourceLabels = datedBooks.length && month === "06" ? ["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","Megami Tensei Wiki Golden calendar"] : [];
      }
    } else if (key === "walkthroughReferences") {
      if (month === "06" && record?.availabilitySource) {
        const dayNumber = Number(date.slice(8,10));
        const list = items => Array.isArray(items) && items.length ? items.map(x => x[0] + (x[1] ? " (" + x[1] + ")" : "")).join("; ") : "No regular candidates listed in that slot (not proof that no other activity exists)";
        value = record.availabilitySource + " — June " + dayNumber + " daily section";
        detail = "Date-specific Neoseeker June walkthrough section for June " + dayNumber + ". Daytime candidate list: " + list(record.dayLinks) + ". Nighttime candidate list: " + list(record.nightLinks) + ". " + (record.availabilityNotes || "No additional date note is indexed.") + " These are conditional candidates, not guaranteed appearances or rank-ups. The Neoseeker page is indexed, but direct retrieval is blocked; SAMURAI GAMERS and the Golden calendar are used for fixed-event and schedule cross-checks." + (dateNote.note ? " Date-specific source note: " + dateNote.note : "");
        sourceLabels = ["neoseekerJune","samuraiJune","goldenCalendar"].map(calendarCoverageSourceDisplay);
      } else if (month === "07" && record?.availabilitySource) {
        const dayNumber = Number(date.slice(8,10));
        const list = items => Array.isArray(items) && items.length ? items.map(x => x[0] + (x[1] ? " (" + x[1] + ")" : "")).join("; ") : "No regular candidates listed in that slot (not proof that no other activity exists)";
        value = record.availabilitySource + " — July " + dayNumber + " daily section";
        detail = "Date-specific Neoseeker July walkthrough section for July " + dayNumber + ". Daytime candidate list: " + list(record.dayLinks) + ". Nighttime candidate list: " + list(record.nightLinks) + ". " + (record.availabilityNotes || "No additional date note is indexed.") + " LUDO.guide independently cross-checks the July 1–16 daily candidate lists; July 17–31 remains Neoseeker-indexed. The Neoseeker July page is indexed but was not directly retrievable in this audit. The Golden calendar and SAMURAI GAMERS provide fixed-event and schedule context, not exhaustive confirmation of every candidate. These are conditional candidates, not guaranteed appearances or rank-ups, and are not direct North American Switch observations." + (dateNote.note ? " Date-specific source note: " + dateNote.note : "");
        sourceLabels = (dayNumber <= 16 ? ["neoseekerJuly","ludoJuly","goldenCalendar","samuraiJuly","switchPortParity"] : ["neoseekerJuly","goldenCalendar","samuraiJuly","switchPortParity"]).map(calendarCoverageSourceDisplay);
      } else {
        // General verification.sources are provenance for the datebook record, not
        // proof that a date-specific walkthrough section/candidate list is indexed.
        value = record?.availabilitySource || null;
        detail = value
          ? (record?.availabilityNotes || dateNote.note || "A date-specific walkthrough reference is indexed; candidate lists remain route-specific.")
          : "No date-specific walkthrough section is indexed for this date. General datebook verification sources are not counted as walkthrough references.";
        sourceLabels = value ? sources.map(calendarCoverageSourceDisplay) : [];
      }
    } else if (key === "missables" && month === "07" && julyMissableAudit[date]) {
      detail = julyMissableAudit[date].detail;
      sourceLabels = julyMissableAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "shopStock") {
      value = month === "05" ? mayShopStockAudit[date] || null : month === "06" ? juneShopStockAudit[date] : month === "07" ? julyShopStockAudit[date]?.detail : null;
      detail = month === "05" ? mayShopStockAudit[date]?.detail || "" : month === "06" ? juneShopStockAudit[date] || "" : month === "07" ? julyShopStockAudit[date]?.detail || "" : "";
      sourceLabels = month === "05" ? mayShopStockAudit[date]?.sources || [] : month === "06" ? juneShopStockSources[date] || [] : month === "07" ? (julyShopStockAudit[date]?.sources || []).map(calendarCoverageSourceDisplay) : [];
    } else if (key === "jobShifts") {
      const shiftRecord = month === "05" ? calendarCoverageMayJobShiftRecord(date, record) : month === "06" ? calendarCoverageJuneJobShiftRecord(date, record) : month === "07" ? calendarCoverageJulyJobShiftRecord(date, record) : month === "11" && typeof novemberJobShiftExamples !== "undefined" && novemberJobShiftExamples[date] ? {value:novemberJobShiftExamples[date],detail:"Selected-route November job-shift example only. Confirm the accepted job, stat gate, weather, actual free-time slot and story restrictions in the player\u2019s save; selected-route examples are not universal availability.",sources:["tenSquareMonthlyWalkthroughXbsx","questCompendiumJobs","megaten-part-time-jobs"]} : null;
      value = shiftRecord ? shiftRecord.value : null;
      detail = shiftRecord ? shiftRecord.detail : "Exact shift dates, accepted-job prerequisites and completion state are not yet indexed for this month. Do not infer a shift from a job posting or a Social Link candidate.";
      sourceLabels = shiftRecord ? shiftRecord.sources : [];
    } else if (key === "classroomCooking" && month === "09" && septemberClassroomCookingAudit[date]) {
      value = answers.length ? answers : record?.answers || [];
      detail = septemberClassroomCookingAudit[date].detail;
      sourceLabels = septemberClassroomCookingAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "fusionForecast" && month === "09" && septemberFusionForecastAudit[date]) {
      value = septemberFusionForecastAudit[date].detail;
      detail = septemberFusionForecastAudit[date].detail;
      sourceLabels = septemberFusionForecastAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "fusionForecast" && month === "10" && octoberFusionForecastAudit[date]) {
      value = octoberFusionForecastAudit[date].detail;
      detail = octoberFusionForecastAudit[date].detail;
      sourceLabels = octoberFusionForecastAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "fusionForecast" && month === "11" && novemberFusionForecastAudit[date]) {
      value = novemberFusionForecastAudit[date].detail;
      detail = novemberFusionForecastAudit[date].detail;
      sourceLabels = novemberFusionForecastAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "fusionForecast" && month === "08" && augustFusionForecastAudit[date]) {
      value = augustFusionForecastAudit[date].detail;
      detail = augustFusionForecastAudit[date].detail;
      sourceLabels = augustFusionForecastAudit[date].sources.map(calendarCoverageSourceDisplay);
    } else if (key === "fusionForecast" && month === "05" && mayFusionForecastAudit[date]) {
      value = mayFusionForecastAudit[date].detail;
      detail = mayFusionForecastAudit[date].detail;
      sourceLabels = mayFusionForecastAudit[date].sources;
    } else if (key === "fusionForecast" && date === "2011-06-27") {
      detail = "Source conflict: the Megami Tensei Wiki Golden calendar and Zoel's GameFAQs Vita walkthrough both list a Jester-Arcana fusion condition, while SAMURAI GAMERS lists Hunger Arcana. This is a two-to-one guide split, not direct North American Switch verification; retain Jester as the better-supported candidate and verify the in-game forecast before relying on it.";
      sourceLabels = ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar","Zoel/GameFAQs Persona 4 Golden chronological walkthrough (Vita guide; supplementary only)"];
    } else {
      detail = calendarCoverageHasContent(value) ? "" : "Not researched or not indexed for this date. Empty arrays are not verified absences.";
      if (key === "eveningHangouts" && month === "05" && mayEveningHangoutAudit[date]) {
        detail = mayEveningHangoutAudit[date].detail;
        sourceLabels = mayEveningHangoutAudit[date].sources;
      } else if (key === "studyActivities" && month === "06" && !calendarCoverageHasContent(value)) {
        detail = "No separate Study marker appears in the June availability matrix, and no dated study/group-study opportunity is listed in the June walkthrough summaries reviewed. This is a source-scoped absence; ordinary at-home studying and other activities are separate.";
        sourceLabels = ["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
      } else if (key === "dayOffInvites" && month === "06" && !calendarCoverageHasContent(value)) {
        detail = "No Special Social Link Invite/day-off invitation is listed in the June event schedule or reviewed invitation index. The Golden calendar matrix's 'Special' marker is Jester-only: Adachi's day/night availability changes with his Social Link rank, and his hangouts are daytime. It is not a Special Invite/day-off invitation. The June 12 regular invitation is a separate category. This is a source-scoped absence, not a guarantee about every possible save route.";
        sourceLabels = ["Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar","TenSquare3 Social Activities Breakdown"];
      } else if (key === "eveningHangouts" && month === "06" && juneEveningHangoutAudit[date]) {
        detail = juneEveningHangoutAudit[date].detail;
        sourceLabels = juneEveningHangoutAudit[date].sources;
      } else if (key === "classroomCooking" && month === "06" && juneClassroomCookingVerifiedNoEntryDates.includes(date)) {
        detail = "No classroom-answer, exam-answer or boxed-lunch preparation entry is listed for this date in the reviewed June school/cooking indexes. This is a source-scoped absence for this category; it does not mean no other daily activity occurs.";
        sourceLabels = ["RPG Site school/exam answers","GameFAQs School Questions and Activities guide","SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
      } else if (key === "fusionForecast" && month === "06" && juneFusionForecastVerifiedNoEntryDates.includes(date)) {
        detail = "No daily fusion-forecast entry is listed for this date in the reviewed June forecast schedule. The 13 cross-checked forecast dates and the June 27 Jester-versus-Hunger conflict remain separately recorded. This is a source-scoped no-entry classification.";
        sourceLabels = ["SAMURAI GAMERS June walkthrough","Megami Tensei Wiki Golden calendar"];
      } else if (key === "phoneInvitations" && month === "06" && junePhoneInvitationAudit[date]) {
        detail = junePhoneInvitationAudit[date].detail;
        sourceLabels = junePhoneInvitationAudit[date].sources;
      } else if (key === "invitationTriggers" && month === "06" && juneInvitationTriggerAudit[date]) {
        detail = juneInvitationTriggerAudit[date].detail;
        sourceLabels = juneInvitationTriggerAudit[date].sources;
      } else if (key === "optionalOutings" && month === "06" && juneOptionalOutingAudit[date]) {
        detail = juneOptionalOutingAudit[date].detail;
        sourceLabels = juneOptionalOutingAudit[date].sources;
      } else if (key === "missables" && month === "06" && juneMissableAudit[date]) {
        detail = juneMissableAudit[date].detail;
        sourceLabels = juneMissableAudit[date].sources || juneMissableSources;
      } else {
        sourceLabels = calendarCoverageHasContent(value) && month === "06" ? sources.map(calendarCoverageSourceDisplay) : [];
      }
    }
    push(key,label,value,detail,sourceLabels);
  }
  if (month === "07" && julyFusionForecastAudit[date]) {
    const row = rows.find(x => x.key === "fusionForecast");
    const audit = julyFusionForecastAudit[date];
    row.status = audit.status;
    row.detail = audit.detail;
    row.sources = audit.sources.map(calendarCoverageSourceDisplay);
  }
  if (date === "2011-06-11") {
    const row = rows.find(x => x.key === "phoneInvitations");
    row.detail = "Source conflict: the existing index places the call on June 11, while the Golden calendar matrix marks Phone 1 on June 12. Preserve both claims; call timing and invitation availability are not settled.";
    row.sources = ["Existing datebook","Zoel/GameFAQs chronological walkthrough","Neoseeker June walkthrough (indexed excerpts; direct page retrieval blocked)","Megami Tensei Wiki Golden calendar"];
  }
  if (date === "2011-06-11") {
    const row = rows.find(x => x.key === "invitationTriggers");
    row.status = "source_conflict";
    row.detail = "Source conflict: Zoel's chronological walkthrough places the phone trigger on June 11, while the Golden calendar matrix marks Phone 1 on June 12. Accepting the call is the condition for the June 12 outing; do not merge the trigger and outing dates.";
    row.sources = ["Zoel/GameFAQs chronological walkthrough","Megami Tensei Wiki Golden calendar"];
  }
  if (date === "2011-06-12") {
    const row = rows.find(x => x.key === "phoneInvitations");
    row.detail = "Source conflict: the Golden calendar matrix marks Phone 1 on June 12, while the existing datebook records the call on June 11. The June 12 outing is separately conditional on accepting the prior call.";
    row.sources = ["Existing datebook","Zoel/GameFAQs chronological walkthrough","Megami Tensei Wiki Golden calendar"];
  }
  if (date === "2011-06-12") {
    const row = rows.find(x => x.key === "invitationTriggers");
    row.status = "save_dependent";
    row.detail = "The indexed outing depends on accepting the invitation. Exact call timing remains disputed; do not show it as guaranteed.";
    row.sources = ["Existing datebook","Zoel/GameFAQs chronological walkthrough","Megami Tensei Wiki Golden calendar"];
  }
  if (month === "11" && skipNovemberClassification !== true && typeof novemberMonthClosureAudit !== "undefined") {
    for (const row of rows) {
      const classified = novemberMonthClosureAudit.dateCells.find(cell => cell.date === date && cell.category === row.key);
      if (classified) { row.status = classified.status; row.detail = classified.detail; row.sources = classified.sources.map(calendarCoverageSourceDisplay); }
    }
  }
  if (month === "12" && typeof decemberMonthClosureAudit !== "undefined") {
    for (const row of rows) {
      const classified = decemberMonthClosureAudit.dateCells.find(cell => cell.date === date && cell.category === row.key);
      if (classified) {
        row.status = classified.status;
        row.applicability = classified.applicability;
        row.detail = classified.detail;
        row.sources = classified.sources.map(calendarCoverageSourceDisplay);
        if (classified.value != null) row.value = classified.value;
      }
    }
  }

  return {date,month,weekday:record?.weekday || "",categories:rows,sourceNote:dateNote.note || record?.availabilityNotes || calendarCoverageDateApplicabilityNote(date),monthSources:earlyCalendarResearchDates[date] ? sources.map(calendarCoverageSourceDisplay) : month === "06" ? sources.map(calendarCoverageSourceDisplay) : sources};
}
function calendarCoverageDateApplicability(date,key) {
  const socialTimeCategories=["studyActivities","eveningHangouts","phoneInvitations","dayOffInvites","invitationTriggers","optionalOutings","jobShifts","books","shopStock"];
  if(key==="walkthroughReferences") return "available";
  const universe=typeof calendarDateUniverse!=="undefined"?calendarDateUniverse:null;
  const routeRange=universe?.applicabilityModel?.routeDependentRanges?.find(x=>date>=x.startDate&&date<=x.endDate);
  if(routeRange) return "conditional";
  const storyWindow=universe?.applicabilityModel?.storyOccupiedAndRestrictedWindows?.find(x=>date>=x.startDate&&date<=x.endDate);
  const state=storyWindow?.state||"";
  if(["story_occupied","story_return_date","special_event_restricted","restricted_movement","story_transition","story_only_packing","exam_restricted","late_story_and_event_window","final_playable_day"].includes(state)&&socialTimeCategories.includes(key)) return "restricted";
  if(state==="deadline_day_restricted"&&socialTimeCategories.includes(key)) return "conditional";
  const late=typeof laterDay==="function"?laterDay(date):null;
  if(late) {
    const daySlot=late[2],nightSlot=late[3];
    const dayOpen=daySlot==="F",nightOpen=nightSlot==="F";
    const dayConditional=["C","W","D"].includes(daySlot),nightConditional=["C","W","D"].includes(nightSlot);
    const dayRestricted=["R","I"].includes(daySlot),nightRestricted=["R","I"].includes(nightSlot);
    if(["dayOffInvites","optionalOutings"].includes(key)) return dayOpen?"available":dayConditional?"conditional":dayRestricted?"restricted":"unknown";
    if(key==="studyActivities"||key==="eveningHangouts") return nightOpen?"available":nightConditional?"conditional":nightRestricted?"restricted":"unknown";
    if(key==="phoneInvitations"||key==="invitationTriggers") return dayOpen||nightOpen?"available":dayConditional||nightConditional?"conditional":dayRestricted&&nightRestricted?"restricted":"unknown";
    if(key==="jobShifts"||key==="books"||key==="shopStock") return dayOpen||nightOpen?"available":dayConditional||nightConditional?"conditional":dayRestricted&&nightRestricted?"restricted":"unknown";
  }
  if(date==="2011-12-22"||date==="2011-12-23"||date==="2011-12-24") {
    if(["missables","dayOffInvites","invitationTriggers","optionalOutings","phoneInvitations"].includes(key)) return "conditional";
  }
  return "unknown";
}
function calendarCoverageDateApplicabilityNote(date) {
  const notes=[];
  const universe=typeof calendarDateUniverse!=="undefined"?calendarDateUniverse:null;
  const routeRange=universe?.applicabilityModel?.routeDependentRanges?.find(x=>date>=x.startDate&&date<=x.endDate);
  const storyWindow=universe?.applicabilityModel?.storyOccupiedAndRestrictedWindows?.find(x=>date>=x.startDate&&date<=x.endDate);
  if(routeRange) notes.push("Route-conditional date label: "+routeRange.condition+"; "+routeRange.effect.replace(/\\.$/,"")+".");
  if(storyWindow) notes.push("Calendar applicability window: "+storyWindow.state+".");
  const transitions=universe?.timeJumpTransitions?.filter(x=>x.fromDate===date)||[];
  transitions.forEach(x=>notes.push("Time-jump reference: "+(x.note||x.trigger+"; destination "+x.destinationDate+".") ));
  if(date==="2011-12-22") notes.push("Commonly cited conservative Christmas-event cutoff; keep separate from the absolute dungeon deadline.");
  if(date==="2011-12-23") notes.push("Early-clear destination is source-disputed (December 23 versus December 24); preserve both candidates.");
  if(date==="2011-12-24") notes.push("Absolute dungeon deadline; do not substitute the conservative December 22 event cutoff.");
  if(date==="2012-01-09") notes.push("Reached return/story date; ordinary January schedules resume January 10.");
  if(date==="2012-02-14") notes.push("Valentine's event date; keep separate from the February 15 story transition.");
  if(date==="2012-03-20") notes.push("Final playable date; retain final-day decision and save safeguards in the internal research.");
  const late=typeof laterDay==="function"?laterDay(date):null;
  if(late&&late[4]) notes.push("Existing late-calendar event index: "+late[4]+".");
  return notes.join(" ");
}
function calendarCoverageAllDates() {
  const dates=[];
  const universe=typeof calendarDateUniverse!=="undefined"?calendarDateUniverse:null;
  if(universe?.calendarRange?.startDate&&universe?.calendarRange?.endDate) {
    const start=new Date(universe.calendarRange.startDate+"T00:00:00Z").getTime();
    const end=new Date(universe.calendarRange.endDate+"T00:00:00Z").getTime();
    const skips=universe.applicabilityModel?.fixedSkipIntervals||[];
    for(let time=start;time<=end;time+=86400000) {
      const date=new Date(time).toISOString().slice(0,10);
      if(!skips.some(x=>date>=x.startDate&&date<=x.endDate)) dates.push(date);
    }
    return dates;
  }
  // Fallback for isolated inspection when the research-only date-universe module was not loaded.
  for(let day=11;day<=30;day++) dates.push("2011-04-"+String(day).padStart(2,"0"));
  for(let day=1;day<=22;day++) dates.push("2011-05-"+String(day).padStart(2,"0"));
  for(let month=5;month<=11;month++) {
    const year=2011,days=new Date(Date.UTC(year,month,0)).getUTCDate();
    const first=month===5?23:1,last=month===11?30:days;
    for(let day=first;day<=last;day++) dates.push("2011-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0"));
  }
  for(let day=1;day<=26;day++) dates.push("2011-12-"+String(day).padStart(2,"0"));
  dates.push("2011-12-31");
  for(let day=1;day<=31;day++) if(![5,7,8].includes(day)) dates.push("2012-01-"+String(day).padStart(2,"0"));
  for(let day=1;day<=15;day++) dates.push("2012-02-"+String(day).padStart(2,"0"));
  dates.push("2012-03-19","2012-03-20");
  return dates;
}
function calendarCoverageAuditSummary() {
  const dates=calendarCoverageAllDates(),audits=dates.map(calendarCoverageForDate),summary={dateCount:dates.length,categoryCount:calendarCoverageCategoryDefinitions.length,byCategory:{},byStatus:{}};
  for(const [key,label] of calendarCoverageCategoryDefinitions) {
    const counts={not_researched:0,indexed_unverified:0,verified_no_entry:0,conditional_entry:0,source_conflict:0,save_dependent:0,source_cross_checked:0};
    audits.forEach(audit=>{const row=audit.categories.find(x=>x.key===key);if(row)counts[row.status]=(counts[row.status]||0)+1;});
    summary.byCategory[key]={label,...counts};
    Object.entries(counts).forEach(([status,count])=>summary.byStatus[status]=(summary.byStatus[status]||0)+count);
  }
  return summary;
}

function applyOctoberMonthlyCoverageClassifications(){
  if(typeof octoberMonthClosureAudit==="undefined"||typeof octoberMonthlyCategoryEvidenceAudit==="undefined")return;
  const dates=octoberMonthClosureAudit.scope.reviewedDates;
  const categories=octoberClosureCategoryOrder;
  const baseline={};
  for(const date of dates)baseline[date]=calendarCoverageForDate(date).categories;
  for(const date of dates){
    octoberMonthlyCategoryEvidenceAudit[date]={};
    for(const category of categories){
      const current=baseline[date].find(x=>x.key===category);
      if(!current)continue;
      const manual=octoberClosureOverrides[category]?.[date];
      const forceEvidence=["classroomCooking","books","phoneInvitations","missables","shopStock"].includes(category) || (category==="invitationTriggers" && date==="2011-10-23");
      if(forceEvidence&&manual){
        octoberMonthlyCategoryEvidenceAudit[date][category]={status:manual.status,applicability:manual.applicability,detail:manual.detail,sources:manual.sources,value:null};
        continue;
      }
      if(current.status!=="not_researched")continue;
      const status=manual?.status||octoberClosureDefaultStatuses[category]||"indexed_unverified";
      octoberMonthlyCategoryEvidenceAudit[date][category]={
        status,
        applicability:manual?.applicability||(status==="verified_no_entry"?"not_applicable":"unknown"),
        detail:manual?.detail||octoberClosureDefaultDetails[category],
        sources:manual?.sources||octoberClosureSources[category],
        value:null
      };
    }
  }
  const finalRows={};
  for(const date of dates)finalRows[date]=calendarCoverageForDate(date).categories;
  octoberFinalizeMonthClosureAudit(finalRows);
}
