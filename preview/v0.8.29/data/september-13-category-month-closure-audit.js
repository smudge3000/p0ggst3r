// INABA LOG — September 2011 13-category monthly research closure.
// Reference-only research metadata. This file never writes to the player's save.
const september2011MonthClosureAudit = (() => {
  const dates = Array.from({length:30},(_,i)=>"2011-09-"+String(i+1).padStart(2,"0"));
  const categoryOrder = [
    "studyActivities","eveningHangouts","phoneInvitations","dayOffInvites",
    "invitationTriggers","optionalOutings","missables","classroomCooking",
    "books","fusionForecast","walkthroughReferences","shopStock","jobShifts"
  ];
  const noEntry = (detail,sources) => ({status:"verified_no_entry",applicability:"not_applicable",value:[],detail,sources});
  const entry = (status,detail,sources,value=[],applicability) => ({
    status,applicability:applicability||(status==="source_cross_checked"?"available":"conditional"),
    value,detail,sources
  });
  const sources = {
    calendar:["goldenCalendar","neoseekerSeptember","tenSquareMonthlyWalkthroughXbsx"],
    social:["tenSquareSocialActivities","tenSquareOptionalEvents","neoseekerSeptember","goldenCalendar"],
    answers:["goldenCalendar","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx"],
    books:["tenSquareBooks","megatenYomenaidoGolden","rpgSiteQuests","goldenCalendar"],
    forecast:["goldenCalendar","tenSquareFusionForecast"],
    jobs:["questCompendiumJobs","questCompendiumJobs","megaten-part-time-jobs","goldenCalendar"],
    shops:["goldenCalendar","tenSquareTanaka","megatenTanakaGolden","megatenCrocoFur","megatenYomenaidoGolden","tenSquareBooks"]
  };
  const cfg = {
    studyActivities:{
      default:noEntry("The complete reviewed Golden Calendar special-study availability matrix and TenSquare3 per-link Optional Events index list no special Social Link Study event for this date. This is a source-scoped no-entry for special study events only; ordinary solo study remains a separate player choice subject to the actual free-time slot.",["goldenCalendar","tenSquareOptionalEvents"]),
      finding:"All 30 dates are source-scoped no-entry for special Social Link/group Study events. Ordinary solo studying is not classified as unavailable."
    },
    eveningHangouts:{
      default:noEntry("Neither TenSquare3's per-Social-Link Optional Events index nor its separate one-route Social Activities Breakdown lists an optional evening hangout on this date. This is source-scoped only; ordinary nighttime rank-up candidates remain separate.",["tenSquareOptionalEvents","tenSquareSocialActivities"]),
      finding:"Twenty-two date-indexed conditional evening hangout candidate dates: 21 dates from the per-Social-Link Optional Events index plus Sep 16 from the separate one-route Social Activities Breakdown. Eight dates are source-scoped no-entry. Candidate lists are not guaranteed availability; all remain metadata-only with no scene or dialogue content. These are route/previous-event candidates, not guaranteed availability; all remain metadata-only with no scene or dialogue content.",
      overrides:{
        "2011-09-04":entry("indexed_unverified","TenSquare3's one-route Social Activities Breakdown indexes a Chie evening hangout. Candidate only; prior hangout, rank and route conditions apply. The evening slot is occupied if the event is available.",sources.social,[{character:"Chie",timeSlot:"evening"}]),
        "2011-09-05":entry("indexed_unverified","TenSquare3 indexes a Rise evening hangout. Candidate only; preserve prior-event and relationship conditions.",sources.social,[{character:"Rise",timeSlot:"evening"}]),
        "2011-09-06":entry("indexed_unverified","TenSquare3 indexes an Ai evening hangout. Candidate only; preserve relationship/route conditions and the evening slot.",sources.social,[{character:"Ai",timeSlot:"evening"}]),
        "2011-09-16":entry("indexed_unverified","TenSquare3 indexes an Ayane evening hangout. Candidate only; preserve club/relationship route conditions and the evening slot.",sources.social,[{character:"Ayane",timeSlot:"evening"}]),
        "2011-09-25":entry("indexed_unverified","TenSquare3 indexes a Yukiko evening hangout. Candidate only; prior hangout and romance conditions may apply.",sources.social,[{character:"Yukiko",timeSlot:"evening"}])
      }
    },
    phoneInvitations:{
      default:noEntry("The reviewed Golden Calendar phone-marker table, Neoseeker September walkthrough and TenSquare3 Optional Events index list no phone invitation or accepted-invite phone follow-up for this date. This is source-scoped; it does not rule out unrelated story dialogue.",["goldenCalendar","neoseekerSeptember","tenSquareOptionalEvents"]),
      finding:"Two phone-call records are cross-checked: Yukiko's Social Link Event call (Sep 4) and Ai's phone call (+10 Moon points, Sep 25). A call is not proof that an invitation was accepted or an outing occurred.",
      overrides:{
        "2011-09-04":entry("source_cross_checked","The Golden Calendar Phone1 marker and TenSquare3's Yukiko per-link Optional Events table both list a Yukiko Social Link Event phone call. This is a phone event, not a Day Off Invite entry and not proof of acceptance.",["goldenCalendar","tenSquareOptionalEvents"],[{type:"social_link_event_call",link:"Yukiko (Priestess)",pointBonus:null}]),
        "2011-09-25":entry("source_cross_checked","Neoseeker's September walkthrough, the Zoel/GameFAQs chronological guide and TenSquare3's Ai per-link table support an Ai phone call on this date. The phone-call stage is separate from the conditional special Social Link invitation and from any accepted activity.",["neoseekerSeptember","zoelWalkthrough","tenSquareOptionalEvents"],[{type:"phone_call_event",link:"Ai (Moon)",pointBonus:10}])
      }
    },
    dayOffInvites:{
      default:noEntry("TenSquare3's Day Off Invites index lists no September entry. The September 25 special Social Link invitation and the phone-call records are separate categories; ordinary datebook candidates do not establish a day-off invitation.",["tenSquareSocialActivities","tenSquareOptionalEvents"]),
      finding:"No September date is indexed in TenSquare3's Day Off Invites list. The September 25 special Social Link invitation is not reclassified as an ordinary Day Off Invite."
    },
    invitationTriggers:{
      default:noEntry("The reviewed Neoseeker date-specific trigger notes, Golden Calendar phone markers and TenSquare3 invitation/optional-event indexes list no dated invitation trigger for this date. This is source-scoped; ordinary Social Link availability remains separate.",["neoseekerSeptember","goldenCalendar","tenSquareOptionalEvents","tenSquareSocialActivities"]),
      finding:"Two distinct trigger records are retained: Yukiko's movie-invitation text on Sep 1 (possible outing Sep 2), and the conditional Sep 25 special Social Link invitation. The Sep 25 gate/route wording conflicts across sources and is not flattened into one universal condition.",
      overrides:{
        "2011-09-01":entry("indexed_unverified","Neoseeker indexes a Yukiko text asking the player to watch a movie. TenSquare3 separately lists the Yukiko movie outing on Sep 2. Keep trigger date and possible outing date separate; acceptance is not confirmed.",["neoseekerSeptember","tenSquareSocialActivities"],[{type:"movie_invitation_trigger",character:"Yukiko",contactMethod:"text",possibleOutingDate:"2011-09-02",acceptanceRequired:true}]),
        "2011-09-25":entry("source_conflict","The special Social Link invitation is conditional. The Golden Calendar requires clearing Secret Laboratory and Moon not Reversed/Broken, then gives Moon +10 if not dating Yukiko or Priestess +10 if dating Yukiko. Neoseeker/Zoel describe an Ai call with a Yukiko relationship alternative; TenSquare3 lists an Ai phone-call event without the same gate. Preserve each source's condition and do not invent a universal threshold.",["goldenCalendar","neoseekerSeptember","zoelWalkthrough","tenSquareOptionalEvents"],[{type:"special_social_link_invitation",date:"2011-09-25",conditional:true}])
      }
    },
    optionalOutings:{
      default:noEntry("The reviewed TenSquare3 movie/scooter indexes and Neoseeker September date-specific ride list contain no optional outing candidate for this date. This is source-scoped only; it is not proof that every alternate route lacks an outing.",["neoseekerSeptember","tenSquareSocialActivities","questCompendiumBikeRides"]),
      finding:"Nineteen conditional outing candidates are indexed: Yukiko's September movie (Sep 2) and eighteen Neoseeker party-member scooter-ride date candidates (Sep 4, 5, 7, 11, 12, 13, 18–25, 27–30). TenSquare3's one-route Bike Rides index only lists Kanji on Sep 5 and Sep 13. The broader Neoseeker candidates remain route/progression-dependent; no acceptance or completed outing is inferred.",
      overrides:{
        "2011-09-02":entry("indexed_unverified","TenSquare3's Movies index lists Yukiko's September movie, One Missed Text. This is a date-indexed outing candidate only; the Sep 1 text trigger and accepted state are separate.",["tenSquareSocialActivities","neoseekerSeptember"],[{type:"movie",character:"Yukiko",title:"One Missed Text",triggerDate:"2011-09-01"}]),
        "2011-09-04":entry("indexed_unverified","Neoseeker's date-specific schedule indexes a Rise scooter-ride candidate. Scooter progression, daytime availability and save state apply; this is not proof of acceptance.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Rise"}]),
        "2011-09-05":entry("indexed_unverified","Neoseeker indexes a Kanji scooter-ride candidate; TenSquare3 separately lists Kanji on this date. Preserve the scooter progression/prior-ride conditions; accepted state is unknown.",["neoseekerSeptember","tenSquareSocialActivities","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Kanji"}]),
        "2011-09-07":entry("indexed_unverified","Neoseeker indexes a Chie scooter-ride candidate. Candidate only; no accepted state is established.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Chie"}]),
        "2011-09-11":entry("indexed_unverified","Neoseeker indexes a Chie scooter-ride candidate. Candidate only; preserve daytime and scooter progression conditions.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Chie"}]),
        "2011-09-12":entry("indexed_unverified","Neoseeker indexes a Rise scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Rise"}]),
        "2011-09-13":entry("indexed_unverified","Neoseeker indexes a Kanji scooter-ride candidate; TenSquare3 separately lists Kanji on this date. Preserve ride progression and prior-ride prerequisites.",["neoseekerSeptember","tenSquareSocialActivities","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Kanji"}]),
        "2011-09-18":entry("indexed_unverified","Neoseeker indexes a Yukiko scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Yukiko"}]),
        "2011-09-19":entry("indexed_unverified","Neoseeker indexes a Rise scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Rise"}]),
        "2011-09-20":entry("indexed_unverified","Neoseeker indexes a Yosuke scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Yosuke"}]),
        "2011-09-21":entry("indexed_unverified","Neoseeker indexes a Chie scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Chie"}]),
        "2011-09-22":entry("indexed_unverified","Neoseeker indexes a Rise scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Rise"}]),
        "2011-09-23":entry("indexed_unverified","Neoseeker indexes a Kanji scooter-ride candidate. TenSquare3's selected-route index does not list this date; that omission is not treated as a contradiction or proof of absence.",["neoseekerSeptember","tenSquareSocialActivities","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Kanji"}]),
        "2011-09-24":entry("indexed_unverified","Neoseeker indexes a Yukiko scooter-ride candidate. TenSquare3's selected-route index does not list this date; preserve the broader route-specific candidate without asserting a guaranteed appearance.",["neoseekerSeptember","tenSquareSocialActivities","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Yukiko"}]),
        "2011-09-25":entry("indexed_unverified","Neoseeker indexes a Teddie scooter-ride candidate. This is separate from the Ai phone call, special Social Link invitation and Yukiko evening-hangout candidate.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Teddie"}]),
        "2011-09-27":entry("indexed_unverified","Neoseeker indexes a Yosuke scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Yosuke"}]),
        "2011-09-28":entry("indexed_unverified","Neoseeker indexes a Chie scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Chie"}]),
        "2011-09-29":entry("indexed_unverified","Neoseeker indexes a Rise scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Rise"}]),
        "2011-09-30":entry("indexed_unverified","Neoseeker indexes a Yukiko scooter-ride candidate. Candidate only; acceptance is not confirmed.",["neoseekerSeptember","questCompendiumBikeRides"],[{type:"scooter_ride",character:"Yukiko"}])
      }
    },
    missables:{
      default:noEntry("No date-specific one-time reward, fixed deadline or conditional missable is listed for this date in the reviewed September walkthrough, Golden Calendar and quest references. Ongoing quest deadlines and save-dependent progression are recorded separately.",["neoseekerSeptember","goldenCalendar","rpgSiteQuests","tenSquareMonthlyWalkthroughXbsx"]),
      finding:"The month contains the Pyro Jack Doll's final crane-machine availability day (Sep 11), the conditional Sep 25 special Social Link invitation, and Quest 43's later deadline conflict (Nov 16 conservative target versus a Golden quest-page date through Nov 23). The Sep 16–17 investigation sequence is mandatory story progression, not classified as an optional missable. Quest 45's Who Am I? book is a conditional quest reward, not a fixed-date permanent missable.",
      overrides:{
        "2011-09-11":entry("conditional_entry","Last day to obtain the Pyro Jack Doll from the Okina City crane machine. The doll is a one-time, non-repeatable collectible; Neko Shogun replaces it starting September 12. This is an optional collection deadline, not a story progression blocker.",["tenSquareMoviesAndDollsXbsx","gamefaqsCostumeSetsVita","megatenPyroJackDoll"],["Pyro Jack Doll"]),
        "2011-09-25":entry("conditional_entry","A special Social Link invitation is listed, but only under the source-specific Secret Laboratory/relationship conditions. Check the in-game phone prompt and current save; do not assume it appears on every route.",["goldenCalendar","neoseekerSeptember","zoelWalkthrough","tenSquareOptionalEvents"],["Special Social Link invitation"])
      }
    },
    classroomCooking:{
      default:noEntry("No dated classroom answer, exam question or boxed-lunch preparation is listed for this date in the reviewed Golden Calendar, complete classroom-answer references and dated lunch indexes. This is a source-scoped no-entry only; story dialogue and ordinary school activities are separate.",sources.answers),
      finding:"Ten dated classroom/cooking prompts are classified: five classroom answers (Sep 1, 5, 17, 20, 28) and five boxed-lunch opportunities (Sep 4, 11, 21, 26, 29). Seven are source-cross-checked; the three later cooking opportunities depend on clearing Secret Laboratory first.",
      overrides:{
        "2011-09-01":entry("source_cross_checked","Classroom answer: All of the above (choice 4) for the venison question.",sources.answers,["All of the above"]),
        "2011-09-04":entry("source_cross_checked","Boxed lunch: Carrot & Burdock Root Kinpira. Correct preparation: add soy sauce and mirin.",["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"],["Add soy sauce and mirin"]),
        "2011-09-05":entry("source_cross_checked","Classroom answer: Brisk (choice 1) for the fall kigo question.",sources.answers,["Brisk"]),
        "2011-09-11":entry("source_cross_checked","Boxed lunch: Chakin Sushi. Correct preparation: thinned eggs.",["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"],["Thinned eggs"]),
        "2011-09-17":entry("source_cross_checked","Classroom answer: 40 minutes (choice 2).",sources.answers,["40 minutes"]),
        "2011-09-20":entry("source_cross_checked","Classroom answer: Nonagenarian (choice 2).",sources.answers,["Nonagenarian"]),
        "2011-09-21":entry("conditional_entry","Boxed lunch: Vichyssoise. Correct preparation: add lots of milk. The lunch opportunity is listed after clearing Secret Laboratory; verify the current save before presenting it as available.",["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"],["Add lots of milk"]),
        "2011-09-26":entry("conditional_entry","Boxed lunch: Marinated Spinach. Correct preparation: strain it. The lunch opportunity is listed only after clearing Secret Laboratory; the fridge item on this date is a separate before-clear branch.",["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"],["Strain it"]),
        "2011-09-28":entry("source_cross_checked","Classroom answer: Throat (choice 2), awarding Magician +5 and Expression +3.",sources.answers,["Throat"]),
        "2011-09-29":entry("conditional_entry","Boxed lunch: Tonkatsu. Correct preparation: flour, egg, then panko. The lunch opportunity is listed only after clearing Secret Laboratory.",["goldenCalendar","tenSquare3LunchXbsx","tenSquareOptionalEvents"],["Flour, egg, then panko"])
      }
    },
    books:{
      default:noEntry("The complete consulted Yomenaido acquisition list and TenSquare3 Books index list no new book stock or dated book reward for this date. Reading a book already owned is separate.",["tenSquareBooks","megatenYomenaidoGolden","rpgSiteQuests"]),
      finding:"September adds Sensei's Friends at Yomenaido on Sep 20 for ¥1,500. Who Am I? is a conditional reward for completing Quest 45, not bookstore stock. The Quest 45 date is disputed: RPG Site/books references place it on Sep 26; the Golden Calendar and a selected TenSquare3 route place it on Sep 27.",
      overrides:{
        "2011-09-20":entry("source_cross_checked","Yomenaido adds Sensei's Friends (¥1,500), a two-chapter Understanding book. Stock availability, purchase and reading are separate states.",["tenSquareBooks","megatenYomenaidoGolden","goldenCalendar"],["Sensei's Friends"]),
        "2011-09-26":entry("conditional_entry","Who Am I? is the reward for completing Quest 45: A Test of Literary Memory. The quest requires Quest 40 and four correct answers; this is a quest reward, not a bookstore stock addition. RPG Site and the Books catalogue date the quest/book to Sep 26.",["rpgSiteQuests","tenSquareBooks","gamefaqsActivities","rpgSiteQuests"],["Who Am I?"]),
        "2011-09-27":entry("source_conflict","The Golden Calendar lists Quest 45 on Sep 27 and TenSquare3's selected route handles it on Sep 27; RPG Site, the canonical quest record and the TenSquare3 Books availability table place Quest 45/Who Am I? on Sep 26. Keep Sep 26 as the canonical earliest date with the Sep 27 route/source variant visible.",["goldenCalendar","tenSquareMonthlyWalkthroughXbsx","rpgSiteQuests","tenSquareBooks","rpgSiteQuests"],["Quest 45 date discrepancy"])
      }
    },
    fusionForecast:{
      default:noEntry("No fusion forecast is listed for this date in the complete Golden Calendar or TenSquare3 Daily Fusion Forecast tables. This is a source-scoped no-entry only.",sources.forecast),
      finding:"Eighteen dates have forecasts and twelve dates are source-scoped no-forecast entries. Forecast conditions/effects are cross-checked between the Golden Calendar and TenSquare3. Sep 21's Golden Calendar text truncates 'Stats increase'; TenSquare3 supplies the complete effect.",
      overrides:{
        "2011-09-01":entry("source_cross_checked","No material condition; random skill change.",sources.forecast,["Skill change"]),
        "2011-09-02":entry("source_cross_checked","No material condition; increased Social Link bonus EXP.",sources.forecast,["Increased Social Link bonus EXP"]),
        "2011-09-03":entry("source_cross_checked","Use a Moon-Arcana Persona as a fusion material; learn a Support skill and receive increased stats.",sources.forecast,["Moon Persona material","Support skill","Stats increase"]),
        "2011-09-04":entry("source_cross_checked","No material condition; random skill change.",sources.forecast,["Skill change"]),
        "2011-09-05":entry("source_cross_checked","No material condition; random skill change.",sources.forecast,["Skill change"]),
        "2011-09-06":entry("source_cross_checked","No material condition; stats increase.",sources.forecast,["Stats increase"]),
        "2011-09-07":entry("source_cross_checked","Fuse Cu Chulainn; learn Null Elec and receive increased stats.",sources.forecast,["Cu Chulainn","Null Elec","Stats increase"]),
        "2011-09-13":entry("source_cross_checked","No material condition; stats increase.",sources.forecast,["Stats increase"]),
        "2011-09-14":entry("source_cross_checked","Use Hanuman and Hitokotonusi as fusion materials; learn Arms Master.",sources.forecast,["Hanuman","Hitokotonusi","Arms Master"]),
        "2011-09-16":entry("source_cross_checked","No material condition; random skill change.",sources.forecast,["Skill change"]),
        "2011-09-17":entry("source_cross_checked","Use Leanan Sidhe as a fusion material; learn an Ice skill and receive increased Social Link bonus EXP.",sources.forecast,["Leanan Sidhe","Ice skill","Increased Social Link bonus EXP"]),
        "2011-09-18":entry("source_cross_checked","No material condition; random skill change.",sources.forecast,["Skill change"]),
        "2011-09-21":entry("source_cross_checked","Fuse Tam Lin; learn Amrita, receive increased stats and increased Social Link bonus EXP. The Golden Calendar truncates the stats line; TenSquare3 supplies the complete effect.",sources.forecast,["Tam Lin","Amrita","Stats increase","Increased Social Link bonus EXP"]),
        "2011-09-22":entry("source_cross_checked","No material condition; increased Social Link bonus EXP.",sources.forecast,["Increased Social Link bonus EXP"]),
        "2011-09-25":entry("source_cross_checked","Use Throne as a fusion material; learn an Ice skill, receive increased Social Link bonus EXP and a skill change.",sources.forecast,["Throne","Ice skill","Increased Social Link bonus EXP","Skill change"]),
        "2011-09-27":entry("source_cross_checked","No material condition; random skill change.",sources.forecast,["Skill change"]),
        "2011-09-28":entry("source_cross_checked","No material condition; stats increase.",sources.forecast,["Stats increase"]),
        "2011-09-30":entry("source_cross_checked","No material condition; increased Social Link bonus EXP.",sources.forecast,["Increased Social Link bonus EXP"])
      }
    },
    walkthroughReferences:{
      default:entry("indexed_unverified","The Neoseeker September daily walkthrough is indexed and investigated, but its direct page is not consistently retrievable. TenSquare3 is an XBSX-labelled selected-route guide and the Golden Calendar is Japanese guidebook-derived; neither is direct North American Switch capture or an exhaustive alternate-route roster.",["neoseekerSeptember","tenSquareMonthlyWalkthroughXbsx","goldenCalendar"],[], "available"),
      finding:"All 30 daily walkthrough sections are investigated. The Neoseeker route candidates remain indexed/unverified rather than guaranteed. Source conflicts are retained for Sep 20 Quest 44 floor bands and Sep 26–28 weather/Quest 45–46 timing; the datebook preserves the specific differences.",
      overrides:{
        "2011-09-20":entry("source_conflict","Quest 44's Culurium drop is confirmed as coming from Steel Machine in Void Quest, but guide floor bands differ (8F–9F versus 9F–10F). Preserve the source-specific ranges and do not promise one exact floor. The date-specific walkthrough reference remains available but is not guaranteed to be exhaustive.",["rpgSiteQuests","neoseekerSeptember","gamefaqsActivities"],[],"available"),
        "2011-09-26":entry("source_conflict","Weather conflict: Zoel's chronological walkthrough and the Golden Calendar differ on the Sep 26 weather progression. Keep each source's period-specific report; use the in-game forecast for weather-sensitive actions. The date-specific walkthrough reference remains available but is not guaranteed to be exhaustive.",["zoelWalkthrough","goldenCalendar","neoseekerSeptember"],[],"available"),
        "2011-09-27":entry("source_conflict","Two date-level conflicts remain visible: weather differs between Zoel and the Golden Calendar, and Quest 45 is dated Sep 27 by the Golden Calendar/selected TenSquare route but Sep 26 by RPG Site and the Books catalogue. The date-specific walkthrough reference remains available but is not guaranteed to be exhaustive.",["zoelWalkthrough","goldenCalendar","tenSquareMonthlyWalkthroughXbsx","rpgSiteQuests","tenSquareBooks"],[],"available"),
        "2011-09-28":entry("source_conflict","Weather differs between Zoel and the Golden Calendar. Quest 46 is dated Sep 28 by the canonical quest record and several walkthroughs, while the Megami Tensei Wiki overview says Sep 29; preserve the one-day date conflict. The date-specific walkthrough reference remains available but is not guaranteed to be exhaustive.",["zoelWalkthrough","goldenCalendar","neoseekerSeptember","rpgSiteQuests","megatenQuest46"],[],"available")
      }
    },
    shopStock:{
      default:entry("indexed_unverified","The datebook and consulted shop catalogues do not itemize a dated inventory change for this day. This remains indexed/unverified because the daily walkthrough does not provide a complete item-by-item inventory for every shop; do not infer that all stock is unchanged.",sources.shops,[], "conditional"),
      finding:"Six dated shop/TV stock records are cross-checked: Tanaka broadcasts on Sep 4, 11, 18 and 25; Croco Fur adds the Cheer Squad Set on Sep 12; Yomenaido adds Sensei's Friends on Sep 20. Tanaka allows one set per broadcast. Other daily shop inventories remain indexed/unverified rather than assumed unchanged.",
      overrides:{
        "2011-09-04":entry("source_cross_checked","Tanaka offer: Charm Drape (female armour) ×1 + Heavy Soup ×2 for ¥21,800, OR Chest Key ×2 + Prize Sticker ×5 for ¥6,800. Choose one set only.",["goldenCalendar","tenSquareTanaka","megatenTanakaGolden"],["Charm Drape + Heavy Soup","Chest Keys + Prize Stickers"]),
        "2011-09-11":entry("source_cross_checked","Tanaka offer: Fuuma Bundou (Teddie weapon) ×1 + Heavy Soup ×2 for ¥27,800, OR Inaba Trout ×4 + Dry Ice ×2 for ¥6,980. Choose one set only. The Pyro Jack Doll deadline is a separate missable.",["goldenCalendar","tenSquareTanaka","megatenTanakaGolden"],["Fuuma Bundou + Heavy Soup","Inaba Trout + Dry Ice"]),
        "2011-09-12":entry("source_cross_checked","Croco Fur adds the Cheer Squad Set for ¥59,800, including the male Cheer Squad Outfit and female Cheerleader Outfit. Neko Shogun replaces Pyro Jack in the crane machine from this date; that rotation is tracked separately.",["goldenCalendar","megatenCrocoFur","rpgSiteCostumes","gamefaqsCostumeSetsVita"],["Cheer Squad Set ¥59,800"]),
        "2011-09-18":entry("source_cross_checked","Tanaka offer: Reprisal Chain ×1 + Heavy Soup ×2 for ¥21,800, OR Soma ×1 + Purifying Water ×2 for ¥14,800. Choose one set only.",["goldenCalendar","tenSquareTanaka","megatenTanakaGolden"],["Reprisal Chain + Heavy Soup","Soma + Purifying Water"]),
        "2011-09-20":entry("source_cross_checked","Yomenaido adds Sensei's Friends for ¥1,500. This is bookstore stock; purchase and reading progress remain separate.",["goldenCalendar","tenSquareBooks","megatenYomenaidoGolden"],["Sensei's Friends ¥1,500"]),
        "2011-09-25":entry("source_cross_checked","Tanaka offer: Death Scudetto (Kanji weapon) ×1 + Wasabi Jelly ×2 for ¥28,800, OR Diet Food ×8 + Odd Morsel ×8 for ¥5,980. Choose one set only.",["goldenCalendar","tenSquareTanaka","megatenTanakaGolden"],["Death Scudetto + Wasabi Jelly","Diet Food + Odd Morsel"])
      }
    },
    jobShifts:{
      default:entry("conditional_entry","Potential shifts depend on weekday, job acceptance, the actual free-time slot, weather for Daycare and the player's stat ranks. Daycare: Monday/Friday/Saturday afternoons in good weather. Hospital Janitor: Wednesday/Thursday/Friday evenings, Diligence Rank 3. Tutor: Tuesday/Thursday/Saturday evenings, Understanding Rank 5. Pub Dishwasher: nightly; sources disagree on whether Understanding Rank 2 is required, so verify the job board rather than assuming a universal gate.",sources.jobs,[], "conditional"),
      finding:"All 30 dates are classified as conditional job-shift windows, not guaranteed shifts. Daycare is Monday/Friday/Saturday in good weather; Hospital Janitor is Wednesday/Thursday/Friday nights (Diligence 3); Tutor is Tuesday/Thursday/Saturday nights (Understanding 5); Pub Dishwasher is an evening option. Job acceptance and story-occupied/home-only slots can block a nominal weekday shift. Dishwasher stat-gate references disagree (Understanding 2 versus no stated requirement)."
    }
  };

  const hangoutCandidateMap={
    "01":["Kanji","Rise"],
    "02":["Yosuke","Yukiko","Ayane","Yumi"],
    "03":["Naoki"],
    "04":["Yukiko","Chie"],
    "05":["Kanji","Rise","Daisuke","Kou"],
    "06":["Yosuke","Ai"],
    "11":["Chie"],
    "13":["Yosuke"],
    "16":["Ayane"],
    "17":["Naoki"],
    "18":["Yukiko","Chie"],
    "19":["Kanji","Rise"],
    "20":["Yosuke","Ai"],
    "21":["Chie"],
    "22":["Kanji","Rise"],
    "23":["Yosuke","Yukiko"],
    "24":["Naoki"],
    "25":["Yukiko","Chie"],
    "27":["Yosuke","Ai"],
    "28":["Chie"],
    "29":["Kanji","Rise"],
    "30":["Yosuke","Yukiko","Ayane","Yumi"]
  };
  Object.entries(hangoutCandidateMap).forEach(([day,characters])=>{
    const date="2011-09-"+day;
    const routeSource=day==="16"?"one-route schedule":"per-link candidate index";
    cfg.eveningHangouts.overrides[date]=entry(
      "indexed_unverified",
      "TenSquare3's "+routeSource+" indexes "+characters.join(", ")+" as optional evening hangout candidate(s). Preserve per-link sequence, previous-event, rank/romance and club-route conditions; this is not guaranteed availability or an ordinary nighttime rank-up. Metadata only; no scene content.",
      ["tenSquareOptionalEvents","tenSquareSocialActivities"],
      characters.map(character=>({character,timeSlot:"evening",candidateOnly:true,sourceSection:routeSource}))
    );
  });
  const dateCells = dates.flatMap(date => categoryOrder.map(category => {
    const def=cfg[category];
    const cell=def.overrides?.[date]||def.default;
    return {date,category,status:cell.status,applicability:cell.applicability,value:cell.value,detail:cell.detail,sources:cell.sources};
  }));
  const categories = Object.fromEntries(categoryOrder.map(key => {
    const rows=dateCells.filter(x=>x.category===key);
    const statusCounts=rows.reduce((out,x)=>(out[x.status]=(out[x.status]||0)+1,out),{});
    return [key,{cells:rows.length,statusCounts,finding:cfg[key].finding}];
  }));
  const statusOrder=["not_researched","indexed_unverified","verified_no_entry","source_conflict","source_cross_checked","conditional_entry","save_dependent"];
  const statusTotals=Object.fromEntries(statusOrder.map(status=>[status,0]));
  dateCells.forEach(cell=>{statusTotals[cell.status]=(statusTotals[cell.status]||0)+1;});
  return {
    id:"september-2011-month-closure-2026-12-03",
    month:"2011-09",
    closureDate:"2026-12-03",
    game:"Persona 4 Golden",
    targetPlatform:"North American Nintendo Switch",
    platformEvidencePolicy:"No direct North American Nintendo Switch gameplay capture was available for this closure. Vita, XBSX, PS4-listed guide pages, PC, Japanese guidebook-derived calendar data and community-guide evidence is supplementary and is labelled by source/platform.",
    denominator:{calendarDates:30,categories:13,applicableCells:390,fixedSkips:[],notResearchedCells:statusTotals.not_researched||0},
    categoryOrder,categories,statusOrder:["not_researched","indexed_unverified","verified_no_entry","source_conflict","source_cross_checked","conditional_entry","save_dependent"],
    statusTotals,dateCells,
    sourceIds:["goldenCalendar","neoseekerSeptember","tenSquareMonthlyWalkthroughXbsx","tenSquareSocialActivities","tenSquareOptionalEvents","zoelWalkthrough","questCompendiumBikeRides","rpgSiteAnswers","pushSquareAnswers","pcGamerAnswers","gamefaqsVitaAnswers","gameRivAnswers","tenSquare3LunchXbsx","tenSquareBooks","megatenYomenaidoGolden","rpgSiteQuests","gamefaqsActivities","tenSquareFusionForecast","tenSquareTanaka","megatenTanakaGolden","megatenCrocoFur","tenSquareMoviesAndDollsXbsx","gamefaqsCostumeSetsVita","megatenPyroJackDoll","rpgSiteCostumes","gameRivQuests","megatenQuest43","megatenQuest46","questCompendiumJobs","megaten-part-time-jobs","megatenWikiScooters"],
    sourceConflicts:[
      {category:"questLifecycleReconciliation",dates:["2011-09-05"],disposition:"Quest 43's completion cutoff differs: RPG Site/GameRiv say before November 17 (conservative last-safe date November 16); the Golden quest page lists through November 23. Preserve the conservative target and do not expose the far-future cutoff as a September missable reminder."},
      {category:"invitationTriggers",dates:["2011-09-25"],disposition:"The Golden Calendar's Secret Laboratory/Moon-state gate and relationship-dependent Moon/Priestess points differ from Neoseeker/Zoel's Ai-call and Yukiko relationship alternative; TenSquare3 lists the Ai call without the same gate. Keep each source's conditions separate."},
      {category:"books",dates:["2011-09-26","2011-09-27"],disposition:"Quest 45 and Who Am I? are dated Sep 26 by RPG Site and the TenSquare3 Books catalogue, while the Golden Calendar and selected TenSquare3 daily route place the quest on Sep 27. Use Sep 26 as the canonical earliest date and preserve Sep 27 as the route/source variant."},
      {category:"walkthroughReferences",dates:["2011-09-20"],disposition:"Quest 44's Culurium drop is confirmed, but the Steel Machine floor band differs (8F–9F versus 9F–10F). Preserve source-specific ranges."},
      {category:"walkthroughReferences",dates:["2011-09-26","2011-09-27","2011-09-28"],disposition:"Zoel's weather sequence differs from the Golden Calendar on Sep 26–28. The datebook retains source-specific weather and directs weather-sensitive decisions to the in-game forecast."},
      {category:"walkthroughReferences",dates:["2011-09-28"],disposition:"Quest 46 is dated Sep 28 in the canonical quest owner and several walkthroughs; the Megami Tensei Wiki overview lists Sep 29. Keep the one-day date conflict."},
      {category:"shopStock",dates:["2011-09-21"],disposition:"The Golden Calendar truncates the Sep 21 Tam Lin Fusion Forecast's stat-increase text; TenSquare3 supplies the complete effect. This is a transcription truncation, not a disagreement about the forecast condition."},
      {category:"jobShifts",dates:[],disposition:"The Pub Dishwasher stat gate is inconsistent across sources: Megami Tensei Wiki lists Understanding Rank 2, while RPG Site's job guide does not list a stat requirement. The Daily Plan must show the shift as conditional and advise checking the in-game job board."},
      {category:"optionalOutings",dates:["2011-09-23","2011-09-24"],disposition:"Neoseeker indexes Kanji/Yukiko scooter candidates on Sep 23/24; TenSquare3's selected-route Bike Rides table omits both. This is a source-scope difference, not proof the candidates are impossible."}
    ],
    importantDates:[
      {date:"2011-09-01",detail:"Second semester begins; fixed daytime schedule. Yukiko's movie invitation text is indexed separately from the Sep 2 outing."},
      {date:"2011-09-02",detail:"Quests 41 and 42 become available; the Yukiko movie outing candidate is listed. Q41 also requires Okina City access."},
      {date:"2011-09-05",detail:"Quest 43 becomes available after Quest 30. Track its conservative Nov 16 last-safe completion target and source conflict."},
      {date:"2011-09-08 to 2011-09-10",detail:"School trip blocks the ordinary free-time schedule."},
      {date:"2011-09-11",detail:"Final day for the non-repeatable Pyro Jack Doll crane-machine collectible. Tanaka TV Shopping is also available."},
      {date:"2011-09-12",detail:"Croco Fur adds the Cheer Squad Set (¥59,800); Neko Shogun replaces Pyro Jack in the crane machine."},
      {date:"2011-09-14 to 2011-09-15",detail:"Fixed Midnight Channel investigation sequence; Sep 15 evening is home-only."},
      {date:"2011-09-16 to 2011-09-17",detail:"Complete the multi-step information-gathering sequence in order; Sep 17 is the earliest Secret Laboratory start date."},
      {date:"2011-09-18",detail:"If targeting the upcoming Shichiri Beach fishing route, the selected walkthrough recommends preparing Bread Crumbs, a Tatsuhime Ladybug and two Inaba Jewel Beetles."},
      {date:"2011-09-19",detail:"Selected walkthrough preparation note: stop planting new garden crops from this date if aiming for the Oct 1 garden-maintenance interaction and its Dojima/Nanako point benefits. This is a route recommendation, not a universal hard deadline."},
      {date:"2011-09-20",detail:"Quest 44 becomes available after Quest 17; Yomenaido adds Sensei's Friends (¥1,500)."},
      {date:"2011-09-21",detail:"Vichyssoise cooking opportunity is conditional on clearing Secret Laboratory first."},
      {date:"2011-09-23",detail:"Autumnal Equinox public holiday; Neoseeker indexes a conditional Kanji scooter ride."},
      {date:"2011-09-25",detail:"Conditional special Social Link invitation; check the phone prompt and save/relationship state. Tanaka TV Shopping is also available."},
      {date:"2011-09-26",detail:"Canonical earliest Quest 45 date in RPG Site/Books references; Who Am I? is a conditional reward for completing the request. Golden Calendar/selected route also list Sep 27."},
      {date:"2011-09-28",detail:"Quest 46 is dated Sep 28 by the canonical owner and several guides; Megami Tensei Wiki lists Sep 29. Classroom answer: Throat."},
      {date:"2011-09-29",detail:"Tonkatsu cooking opportunity is conditional on clearing Secret Laboratory first; Quest 46 Sep 29 source variant remains visible."},
      {date:"2011-09-30",detail:"Quest 46 is already available under the Sep 28 canonical date; keep the request's prerequisite and item-retention steps visible in the save-aware quest view."}
    ],
    classroomCookingAnswers:[
      {date:"2011-09-01",type:"classroom",answer:"All of the above",note:"Venison question; choice 4."},
      {date:"2011-09-04",type:"boxed_lunch",answer:"Add soy sauce and mirin",note:"Carrot & Burdock Root Kinpira."},
      {date:"2011-09-05",type:"classroom",answer:"Brisk",note:"Fall kigo question; choice 1."},
      {date:"2011-09-11",type:"boxed_lunch",answer:"Thinned eggs",note:"Chakin Sushi."},
      {date:"2011-09-17",type:"classroom",answer:"40 minutes",note:"Choice 2."},
      {date:"2011-09-20",type:"classroom",answer:"Nonagenarian",note:"Choice 2."},
      {date:"2011-09-21",type:"boxed_lunch",answer:"Add lots of milk",note:"Vichyssoise; only after Secret Laboratory clear."},
      {date:"2011-09-26",type:"boxed_lunch",answer:"Strain it",note:"Marinated Spinach; only after Secret Laboratory clear."},
      {date:"2011-09-28",type:"classroom",answer:"Throat",note:"Choice 2; Magician +5 and Expression +3."},
      {date:"2011-09-29",type:"boxed_lunch",answer:"Flour, egg, then panko",note:"Tonkatsu; only after Secret Laboratory clear."}
    ],
    tanakaStockWindows:[
      {date:"2011-09-04",sets:["Charm Drape ×1 + Heavy Soup ×2 (¥21,800)","Chest Key ×2 + Prize Sticker ×5 (¥6,800)"],rule:"Choose one set only."},
      {date:"2011-09-11",sets:["Fuuma Bundou ×1 + Heavy Soup ×2 (¥27,800)","Inaba Trout ×4 + Dry Ice ×2 (¥6,980)"],rule:"Choose one set only; Pyro Jack Doll deadline is a separate collectible reminder."},
      {date:"2011-09-18",sets:["Reprisal Chain ×1 + Heavy Soup ×2 (¥21,800)","Soma ×1 + Purifying Water ×2 (¥14,800)"],rule:"Choose one set only."},
      {date:"2011-09-25",sets:["Death Scudetto ×1 + Wasabi Jelly ×2 (¥28,800)","Diet Food ×8 + Odd Morsel ×8 (¥5,980)"],rule:"Choose one set only."}
    ],
    shopStockReconciliation:[
      {date:"2011-09-12",item:"Cheer Squad Set",state:"Croco Fur stock addition at ¥59,800; one set equips all characters with male/female costume variants."},
      {date:"2011-09-20",item:"Sensei's Friends",state:"Yomenaido stock addition at ¥1,500; two chapters, Understanding benefit."},
      {date:"2011-09-11",item:"Pyro Jack Doll",state:"Crane-machine collectible window ends after this date; non-repeatable. Neko Shogun is the next rotation from Sep 12."}
    ],
    questLifecycleReconciliation:[
      {quest:41,title:"What Was That in the Movie?",availability:"September 2; requires Okina City access, unlocked through scooter progression.",giver:"Film Buff Girl outside 30 Frame in Okina City.",prerequisite:"Okina City unlocked; no quest prerequisite listed.",steps:"Accept the request from the Film Buff Girl; ask Ms. Sofue on Classroom Building 2F about the movie/OOPArts; return to the Film Buff Girl.",reward:"Mystical Scarab.",deadline:"No deadline listed in consulted Golden sources.",sourceReconciliation:"Megami Tensei Wiki, Neoseeker, RPG Site and GameFAQs quest guides agree on the giver, Ms. Sofue step, return and reward."},
      {quest:42,title:"Riddle Senpai Returns!",availability:"September 2.",giver:"Funky Student, Classroom Building 3F.",prerequisite:"Complete Quest 1.",steps:"Answer in order: Group A; Human Motion; Group B; Indefinite Articles.",reward:"Snuff Soul.",deadline:"No deadline listed in consulted Golden sources.",sourceReconciliation:"RPG Site, Neoseeker, GameFAQs and GameRiv agree on the four answer labels and reward; preserve the exact order."},
      {quest:43,title:"Experiments in Telepathy",availability:"September 5.",giver:"Older Twin, Shopping District South.",prerequisite:"Complete Quest 30.",steps:"Accept the request; speak with the Younger Twin at Samegawa Flood Plain/Riverbank and relay the message; return to the Older Twin to hand in.",reward:"5 Dokudami Tea.",deadline:"Conservative last-safe completion date: November 16. RPG Site/GameRiv say before November 17; the Golden quest page lists through November 23.",sourceReconciliation:"Keep the cutoff disagreement explicit. The canonical quest owner uses Nov 16 as the conservative target rather than claiming a universal cutoff."},
      {quest:44,title:"Extracurricular Activities, Part 2",availability:"September 20.",giver:"Ms. Sofue, Classroom Building 2F.",prerequisite:"Complete Quest 17.",steps:"Accept the request; obtain Culurium from Steel Machine in Void Quest; return Culurium to Ms. Sofue.",reward:"2 Mystical Scarab.",deadline:"No deadline listed in consulted Golden sources.",sourceReconciliation:"The item is Culurium, not the Steel Machine's ordinary Tungsten drop. Guides disagree on the floor band (8F–9F versus 9F–10F); retain the range conflict and do not promise a single floor."},
      {quest:45,title:"A Test of Literary Memory",availability:"September 26 canonical earliest date; Sep 27 is a Golden Calendar/selected-route variant.",giver:"Avid Reader in Shopping District South, outside Yomenaido.",prerequisite:"Complete Quest 40.",steps:"Accept the request; answer in order: Judo medalists' names; How one should live as a punk; 2 pages per pest; Me.",reward:"Who Am I? (book).",deadline:"No deadline listed in consulted Golden sources.",sourceReconciliation:"RPG Site and the TenSquare3 Books table date Quest 45/Who Am I? to Sep 26; the Golden Calendar and selected TenSquare3 daily route list Sep 27. Use Sep 26 as earliest supported availability; preserve Sep 27 as a source/route variant. The reward is not new bookstore stock."},
      {quest:46,title:"Desk Refurbishing Part 3",availability:"September 28 canonical date; Megami Tensei Wiki lists September 29.",giver:"Homely Student, Practice Building 2F.",prerequisite:"Complete Quest 28.",steps:"Accept the request; retain 3 Proof of Passion from Furious Gigas in Secret Laboratory (the guide sources differ slightly on the floor band); return all 3 to the Homely Student.",reward:"Bead.",deadline:"No deadline listed in consulted Golden sources.",sourceReconciliation:"The canonical quest owner and several guides use Sep 28; Megami Tensei Wiki says Sep 29. Preserve the one-day discrepancy. Proof of Passion are materials; do not sell them before hand-in."}
    ],
    platformAndSourceLimitations:[
      "No direct North American Nintendo Switch gameplay capture was available. The calendar and guides are supplementary cross-platform evidence.",
      "Neoseeker's September date-specific page is indexed, but direct retrieval is limited; candidate schedules remain indexed/unverified rather than exhaustive.",
      "TenSquare3's XBSX-labelled walkthrough and Social Activities Breakdown are selected-route references, not universal availability guarantees.",
      "The Golden Calendar is Japanese guidebook-derived and explicitly warns that dates/availability can vary with route, job, weather and dungeon-clear state.",
      "Optional hangouts and outings remain metadata-only. No scenes, dialogue, choices, actions, reactions or outcomes are recorded.",
      "ShopStock remains indexed/unverified on 24 dates because daily references do not itemize complete inventory for every shop.",
      "All 30 job-shift cells are conditional; job acceptance, stats, weekday, weather and story-occupied slots still apply. Pub Dishwasher stat-gate wording conflicts across sources.",
      "The September 25 invitation gate, Quest 43 cutoff, Quest 45 date, Quest 46 date and Sep 26–28 weather differences remain visible source conflicts."
    ],
    playerFacingIntegration:{
      reviewed:true,gatePassed:true,
      datebook:"All 30 dates are already consumed by the existing Daily Plan. The new Sep 11 Pyro Jack Doll reminder is attached to the existing critical-reminder renderer; Sep 25 special invitation conditions and source notes remain conditional.",
      answers:"The canonical classroom/cooking answer owner and September coverage audit supply the dated answers. Three cooking opportunities are gated on the Secret Laboratory clear.",
      quests:"Q41–Q46 remain in the canonical quest owner; the save-aware Daily Plan lifecycle accordion can show giver, prerequisite, acquisition/action, hand-in, reward and deadline without assuming acceptance.",
      booksAndShops:"The coverage layer surfaces Sensei's Friends, Who Am I? as a conditional quest reward, all four Tanaka offers and the Sep 12 Croco Fur set. TV Shopping is not merged with ordinary shop stock.",
      fusionForecast:"All 30 dates are classified; the existing Daily Plan forecast renderer displays conditions/effects and source-scoped no-forecast dates.",
      jobs:"The existing Daily Plan job-shift renderer keeps each shift conditional on the save, stats, weekday, weather and free-time slot.",
      spoilers:"The seven-day future-detail boundary remains unchanged. Optional hangouts and outings remain metadata-only.",
      uiWork:"No redesign or v0.8.25 UI work was repeated. Existing UI consumers were reused; only datebook/research data and regression coverage were extended.",
      manualVisualQA:"No live deployment or browser-device visual QA was performed; no deployment was authorized. The generated Daily Plan markup and regression suite are covered by automated smoke tests."
    },
    closureGate:{
      all13CategoriesReviewed:true,all390CellsClassified:true,applicableNotResearchedCells:0,
      sourceConflictsInvestigatedOrExplicitlyPreserved:true,platformLimitationsDocumented:true,
      missablesAndDeadlinesActionable:true,questLifecycleReviewed:true,playerFacingIntegrationReviewed:true,
      playerFacingReadinessPassed:true,hangoutsAndOutingsMetadataOnly:true,
      sevenDaySpoilerBoundaryPreserved:true,regressionTestsPassed:true,exactHeadSmokePassed:true,
      documentationUpdated:true,augustUntouched:true,aprilMaySkipped:true,juneJulyUnchanged:true,
      octoberResearchStarted:false,pr87Modified:false,mergeOrDeployPerformed:false,
      saveSchemaChanged:false,localStorageKeysChanged:false,personalProgressDefaultsChanged:false
    },
    closureStatus:"research_closed_player_facing_gate_passed",
    nextEligibleMonth:"2011-10",blockedNextMonth:null,
    aprilMayResearchTouched:false,juneJulyResearchReopened:false,augustResearchReopened:false,
    septemberResearchStarted:true,octoberResearchStarted:false,pr87Modified:false,
    mergeOrDeployPerformed:false,saveSchemaChanged:false,localStorageKeysChanged:false,
    personalProgressDefaultsChanged:false,appImplementationChanged:true,uiPresentationChanged:false,smokeTestCount:1020
  };
})();
if (typeof module !== "undefined") module.exports = september2011MonthClosureAudit;
