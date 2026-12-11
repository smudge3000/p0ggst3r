// INABA LOG — October and November 2011 day/night calendar index.
// Neoseeker candidate arrays remain a route-specific source. Zoel is retained as a separate chronological cross-check.
// The Golden calendar is supporting weather/fixed-event/matrix evidence; quest-specific sources are used only for material date/prerequisite checks.
// Candidate lists are Arcana-only, conditional, and never guaranteed. No character identities or future plot outcomes are included.
const octoberNovemberSources={
 neoseekerOctober:"https://www.neoseeker.com/p4golden/October",
 neoseekerNovember:"https://www.neoseeker.com/p4golden/November",
 zoel:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387",
 goldenCalendar:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",
 questGuide:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards",
 gamefaqsActivities:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/activities",
 itemsReference:"https://persona.mtwildwood.net/p4g/items/assault-signal/"
};
const octoberWeatherTriplets={
"2011-10-01":["Cloudy","Rain","Rain"],"2011-10-02":["Cloudy","Cloudy","Cloudy"],"2011-10-03":["Clear","Clear","Cloudy"],"2011-10-04":["Cloudy","Rain","Rain"],"2011-10-05":["Rain","Rain","Rain"],"2011-10-06":["Cloudy","Cloudy","Cloudy"],"2011-10-07":["Cloudy","Cloudy","Cloudy"],"2011-10-08":["Rain","Cloudy","Clear"],"2011-10-09":["Cloudy","Cloudy","Cloudy"],"2011-10-10":["Clear","Clear","Clear"],"2011-10-11":["Clear","Cloudy","Clear"],"2011-10-12":["Cloudy","Rain","Cloudy"],"2011-10-13":["Clear","Cloudy","Cloudy"],"2011-10-14":["Cloudy","Cloudy","Cloudy"],"2011-10-15":["Cloudy","Cloudy","Cloudy"],"2011-10-16":["Clear","Clear","Clear"],"2011-10-17":["Clear","Clear","Clear"],"2011-10-18":["Clear","Clear","Clear"],"2011-10-19":["Clear","Clear","Clear"],"2011-10-20":["Rain","Cloudy","Cloudy"],"2011-10-21":["Clear","Clear","Clear"],"2011-10-22":["Cloudy","Rain","Clear"],"2011-10-23":["Clear","Clear","Clear"],"2011-10-24":["Clear","Cloudy","Cloudy"],"2011-10-25":["Rain","Rain/Thunder","Clear"],"2011-10-26":["Clear","Clear","Clear"],"2011-10-27":["Clear","Cloudy","Cloudy"],"2011-10-28":["Cloudy","Cloudy","Cloudy"],"2011-10-29":["Clear","Clear","Clear"],"2011-10-30":["Clear","Clear","Clear"],"2011-10-31":["Clear","Clear","Clear"]};
const novemberWeatherTriplets={
"2011-11-01":["Cloudy","Cloudy","Cloudy"],"2011-11-02":["Cloudy","Cloudy","Cloudy"],"2011-11-03":["Cloudy","Rain","Cloudy"],"2011-11-04":["Rain","Rain","Rain"],"2011-11-05":["Rain","Rain","Rain"],"2011-11-06":["Cloudy","Cloudy","Cloudy"],"2011-11-07":["Cloudy","Clear","Clear"],"2011-11-08":["Clear","Clear","Clear"],"2011-11-09":["Clear","Clear","Clear"],"2011-11-10":["Clear","Cloudy","Cloudy"],"2011-11-11":["Rain","Rain/Thunder","Rain"],"2011-11-12":["Clear","Clear","Clear"],"2011-11-13":["Clear","Clear","Clear"],"2011-11-14":["Clear","Clear","Clear"],"2011-11-15":["Clear","Clear","Clear"],"2011-11-16":["Clear","Cloudy","Cloudy"],"2011-11-17":["Cloudy","Cloudy","Cloudy"],"2011-11-18":["Cloudy","Rain","Rain"],"2011-11-19":["Rain","Rain","Rain"],"2011-11-20":["Rain","Rain","Rain"],"2011-11-21":["Cloudy","Cloudy","Cloudy"],"2011-11-22":["Cloudy","Cloudy","Cloudy"],"2011-11-23":["Cloudy","Cloudy","Cloudy"],"2011-11-24":["Cloudy","Cloudy","Cloudy"],"2011-11-25":["Cloudy","Cloudy","Cloudy"],"2011-11-26":["Cloudy","Cloudy","Cloudy"],"2011-11-27":["Cloudy","Cloudy","Cloudy"],"2011-11-28":["Cloudy","Cloudy","Cloudy"],"2011-11-29":["Cloudy","Cloudy","Cloudy"],"2011-11-30":["Cloudy","Cloudy","Cloudy"]};
const octoberDailyMeetings={
"01":[[ ],["Justice"]],
"02":[["Magician","Chariot","Priestess","Emperor","Lovers","Aeon","Death"],["Hierophant"]],
"03":[["Magician","Chariot","Priestess","Temperance","Sun","Hanged Man"],["Hierophant","Lovers","Emperor"]],
"04":[["Sun"],["Tower"]],
"05":[[],[]],
"06":[[],["Justice","Devil","Tower","Jester","Lovers","Emperor"]],
"07":[[],["Hierophant","Devil","Sun","Priestess","Magician"]],
"08":[[],["Justice","Tower","Hanged Man"]],
"09":[[],["Hierophant"]],
"10":[[],[]],
"11":[[],["Justice","Moon","Magician"]],
"12":[["Jester"],["Justice"]],
"13":[["Priestess","Emperor","Aeon"],["Hierophant","Devil","Tower","Lovers","Emperor"]],
"14":[[],[]],"15":[[],[]],"16":[["Magician","Chariot","Emperor","Lovers","Aeon","Death"],["Hierophant","Chariot","Priestess"]],
"17":[[],[]],"18":[[],[]],"19":[[],[]],
"20":[["Chariot","Priestess","Emperor","Sun","Strength","Hanged Man","Moon"],[]],
"21":[["Lovers","Moon","Temperance","Aeon","Jester"],["Justice","Devil","Sun","Jester","Priestess","Magician"]],
"22":[[],["Justice","Tower","Hanged Man"]],
"23":[["Magician","Priestess","Emperor","Lovers","Aeon","Death"],["Hierophant","Priestess","Chariot"]],
"24":[["Magician","Chariot","Priestess","Fortune","Sun","Hanged Man","Temperance","Jester"],["Justice","Jester","Lovers","Emperor"]],
"25":[["Fortune","Sun"],["Hierophant","Tower","Moon"]],
"26":[["Priestess","Emperor","Fortune","Strength","Moon","Hanged Man","Aeon","Jester"],["Justice","Devil","Jester","Fortune","Chariot"]],
"27":[[],["Hierophant","Devil","Tower","Lovers","Emperor"]],
"28":[[],["Justice"]],
"29":[[],[]],"30":[[],[]],
"31":[["Magician","Chariot","Priestess","Emperor","Aeon","Death"],[]]};
const novemberDailyMeetings={
"01":[["Chariot","Priestess","Fortune","Sun","Strength","Hanged Man"],["Justice","Tower","Jester","Moon","Magician"]],
"02":[["Emperor","Fortune","Strength","Moon","Hanged Man"],["Hierophant","Devil","Fortune","Chariot"]],
"03":[[],["Justice","Devil","Tower","Lovers","Emperor"]],
"04":[[],[]],"05":[[],[]],
"06":[["Aeon","Death"],[]],
"07":[["Magician","Chariot","Priestess","Fortune","Sun","Hanged Man","Temperance"],["Lovers","Strength","Emperor"]],
"08":[["Chariot","Priestess","Fortune","Sun","Strength","Hanged Man"],["Tower","Moon","Magician"]],
"09":[["Priestess","Emperor","Fortune","Moon","Hanged Man","Aeon"],["Devil","Fortune","Chariot"]],
"10":[["Magician","Chariot","Priestess","Emperor","Strength","Sun","Moon","Hanged Man"],["Devil","Tower","Lovers","Emperor"]],
"11":[[],["Devil"]],
"12":[["Magician","Chariot","Emperor","Lovers","Fortune","Strength","Temperance","Aeon"],["Tower","Fortune","Hanged Man"]],
"13":[["Magician","Chariot","Priestess","Emperor","Lovers","Aeon","Death"],["Priestess","Chariot"]],
"14":[["Magician","Chariot","Priestess","Fortune","Sun","Hanged Man","Temperance"],["Lovers","Strength","Emperor"]],
"15":[["Chariot","Priestess","Fortune","Sun","Strength","Hanged Man"],["Tower","Moon","Magician"]],
"16":[["Priestess","Emperor","Fortune","Strength","Moon","Hanged Man","Aeon"],["Devil","Fortune","Chariot"]],
"17":[["Magician","Chariot","Priestess","Emperor","Fortune","Sun","Strength","Moon","Hanged Man"],["Devil","Tower","Lovers","Emperor"]],
"18":[[],["Devil"]],"19":[[],["Tower"]],"20":[[],[]],
"21":[[],["Lovers","Strength","Emperor"]],
"22":[["Chariot","Priestess","Fortune"],["Tower","Moon"]],
"23":[["Priestess","Emperor","Aeon","Death"],["Devil","Fortune"]],
"24":[["Magician","Chariot","Priestess","Fortune"],["Devil","Tower","Lovers","Emperor"]],
"25":[["Lovers","Fortune","Temperance"],["Devil","Sun","Priestess","Magician"]],
"26":[["Magician","Chariot","Emperor","Lovers","Temperance","Aeon"],["Tower","Fortune","Hanged Man"]],
"27":[["Magician","Emperor","Lovers","Aeon","Death"],["Priestess","Chariot"]],
"28":[[],[]],"29":[[],[]],"30":[[],[]]};
const octoberEvents={
"01":[["Optional invitation prompt","Evening trigger","Conditional","A route-specific invitation may appear after the earlier interaction. Accepting it is required for the later follow-up; check the actual in-game prompt."]],
"02":[["Special Sunday invitation","Daytime / Evening","Conditional","The Golden calendar records a special invitation for several Arcana. Eligibility depends on relationship state and the actual invitation prompt; this is separate from the regular candidate list."]],
"03":[["Fridge interaction","Evening","Both guides list it","A new leftover is available. The in-game prompt determines whether a cooking action is available."]],
"04":[["Daily schedule","Daytime / Evening","Guide disagreement","Weather descriptions differ in granularity across sources. Keep the three-period Golden calendar forecast separate from Zoel's two-period weather note."]],
"05":[["Current rescue deadline","Daytime / Evening","Both guides list it","Final day to complete the current rescue. The evening is fixed; do not count it as a normal free-time slot."]],
"06":[["Fixed daytime event","Daytime","Both guides list it","A fixed story block occupies the daytime. Some evening candidates remain listed, but their availability depends on the actual story and rank state."]],
"07":[["Fixed daytime restriction","Daytime","Both guides list it","A fixed school-related block occupies the daytime; the evening candidate list is separate."]],
"08":[["Fixed daytime event","Daytime","Both guides list it","The daytime is occupied by a fixed event; evening candidates remain conditional. Quest requests 48–50 are listed as available by the quest guide on this date, while the Golden matrix groups them with October 12."]],
"09":[["Sunday schedule","Daytime / Evening","Both guides list it","TV shopping and normal evening activity are listed. Quest 51 and 52 first-availability dates differ across quest references and the Golden matrix/route walkthroughs."]],
"10":[["Public holiday","Daytime","Both guides list it","A public holiday changes the normal school-day schedule. The Golden calendar's clear forecast differs from Zoel's weather note."]],
"11":[["School-day restriction","Daytime","Neoseeker only","Neoseeker lists a fixed daytime block; the nighttime candidates are separate. Weather detail differs by source."]],
"12":[["Optional dungeon encounter","TV World","Both guides list it","An optional encounter becomes available. Neoseeker repeats Quest 46 here, but Quest 46 is already listed from September 28 by the quest references. Quest 48–50 dates also differ; see the source comparison."]],
"13":[["Quest and shopping updates","Daytime / Evening","Guide disagreement","Neoseeker and the Golden matrix list Quest 52 and related updates here; the quest guide dates Quests 51 and 52 to October 9. The Quest 47 date also differs between the daily walkthrough and matrix. Follow the in-game quest board."],["Evening shopping opportunity","Evening","Both guides list it","A special evening shopping interaction is listed; check the actual invitation prompt."]],
"14":[["Midterm exams","All day","Both guides list it","Exams occupy normal daytime and evening slots. The separate Answers screen contains the question and answer records."]],
"15":[["Midterm exams","All day","Both guides list it","Exams continue. A conditional phone invitation may appear after the exam; accepting it can lead to a separate study event the following day."]],
"16":[["Optional study invitation","Daytime","Conditional","A prior accepted invitation may lead to a group activity. The Golden matrix lists special relationship points for several Arcana, but this is not a guaranteed free-time appointment."]],
"17":[["Midterm exams","All day","Both guides list it","Exams occupy normal daytime and evening slots."]],
"18":[["Midterm exams","All day","Both guides list it","Exams continue; regular free-time candidates are not listed."]],
"19":[["Midterm exams","All day","Both guides list it","Exams continue. Zoel and the Golden calendar differ on the day's weather detail."]],
"20":[["Final midterm day","Daytime / Evening","Both guides list it","Final day of midterms. The Golden matrix restricts the evening; check the actual result/event sequence before planning around a slot. Weather differs between sources."]],
"21":[["New route unlock","Daytime","Both guides list it","A new Social Link route can begin only after meeting the listed Knowledge 5 and Courage 5 requirements. The unlock is not automatic."]],
"22":[["Festival planning choice","School","Both guides list it","A school decision begins festival preparation. Follow the in-game prompt; source descriptions of the resulting festival route are not identical."]],
"23":[["Conditional special invitation","Daytime / Evening","Conditional","A regular invitation may be offered for one of two Arcana. The caller and availability depend on current relationship state and the actual phone prompt."]],
"24":[["Midterm results","School","Both guides list it","Midterm results are posted. Rewards depend on the score; guides differ on the exact cash reward for the lower top-score bracket."]],
"25":[["Cooking opportunity","Evening","Both guides list it","A cooking opportunity uses the evening slot. Follow the in-game prompt for the correct preparation; the Golden forecast differs from Zoel's weather note."]],
"26":[["Optional ride / classroom activity","Daytime","Neoseeker only","A route-specific scooter option and classroom interaction are listed; check current route and story flags."]],
"27":[["Festival preparation","Daytime","Both guides list it","Fixed preparation occupies the daytime; regular daytime candidates are not listed."]],
"28":[["Festival preparation","Daytime / Evening","Both guides list it","Preparation occupies daytime; the Golden matrix indicates a home-only night. Do not assume an ordinary evening appointment."]],
"29":[["Culture festival","Daytime","Both guides list it","The first festival day is fixed and occupies normal daytime free time. The Golden matrix records separate festival relationship bonuses."]],
"30":[["Culture festival","Daytime","Both guides list it","The second festival day is fixed. Any special one-time event depends on the in-game route and prompt."]],
"31":[["Optional holiday event","Daytime / Evening","Both guides list it","A daytime holiday event can occupy the slot if accepted; the Golden matrix also lists Quest 53. Nighttime is restricted. The Justice Arcana's final progression checkpoint is listed for this date by independent key-date sources."]]};
const novemberEvents={
"01":[["Quest and bookstore update","Daytime","Guide disagreement","Zoel, the Golden calendar and RPG Site list Quest 54 from November 1; Neoseeker places it on November 3, while GameFAQs Activities marks November 6? as uncertain. November 1 remains the strongest earliest-date estimate. The Jester Arcana rank-6 checkpoint is also listed for this date; aim to finish earlier."],["Yomenaido bookstore stock additions","Shopping District South","TenSquare3 XBSX-labelled Books index","The Final Lesson and World Class Bugs are the final two additions in the 32-book index. Purchase, ownership and reading remain separate; this is not proof of acquisition."]],
"02":[["Fridge interaction","Evening","Both guides list it","A new leftover is available. An optional message or invitation may be triggered by entering the room; follow the actual prompt."]],
"03":[["Public holiday and quest-date disagreement","Daytime","Guide disagreement","Culture Day changes the normal school-day schedule. Neoseeker lists Quest 54 here, while Zoel, the Golden calendar and RPG Site list November 1; GameFAQs Activities marks November 6? as uncertain."]],
"04":[["Fixed evening event","Evening","Both guides list it","The evening is occupied by a fixed story event; do not plan a normal nighttime activity."]],
"05":[["Fixed all-day event","All day","Both guides list it","The day is occupied by a fixed story event; normal free-time activities are unavailable."]],
"06":[["Next rescue window opens","Daytime","Both guides list it","The next rescue window begins. The deadline is November 20; complete the rescue before that date."],["Tanaka\u2019s Amazing Commodities","Sunday TV Shopping","TenSquare3 XBSX-labelled offer table","Combo 1: Eagle Eye (Accessory) + 2 Diet Food (¥49,800). Combo 2: Meguro Tuna + Hachiro Octopus (¥12,800). Choose one combo only. This is a guide-listed opportunity, not proof of purchase or direct Switch verification."]],
"07":[["Quest 53 date cross-check","Quest journal","Guide disagreement","Neoseeker lists Quest 53 on November 7, while RPG Site, GameFAQs Activities and the Golden calendar list October 31. October 31 is recorded as the earlier supported availability date; November 7 is retained as a route-guide discrepancy, not a second quest."],["Croco Fur shop note","Shopping District","TenSquare3 XBSX-labelled daily walkthrough","A dated Croco Fur note is separate from Tanaka TV Shopping. Check actual store stock and prerequisites; purchase is not inferred."]],
"08":[["Regular schedule","Daytime / Evening","Both guides list it","Regular candidates resume; check rank, weather and current story conditions."]],
"09":[["Regular schedule","Daytime / Evening","Both guides list it","Regular candidates continue; the Golden availability matrix is a separate supporting schedule, not a replacement for the Neoseeker list."]],
"10":[["Regular schedule","Daytime / Evening","Both guides list it","Regular candidates continue; the Golden availability matrix is a separate supporting schedule."]],
"11":[["Rainy-day schedule","Daytime / Evening","Guide disagreement","Zoel describes rain while the Golden matrix specifies afternoon thunder. Treat the three-period forecast and two-period note as separate source evidence."]],
"12":[["Quest update","Daytime","Guide disagreement","Quest 55 is listed as available. The newer English Steam Community table and hXcHector support Quest 42, while RPG Site and GameRiv list Quest 47. The tracker retains Quest 47 only as a provisional working prerequisite; the conflict remains unresolved, so check the in-game request if it does not appear."]],
"13":[["Sunday schedule","Daytime / Evening","Both guides list it","TV shopping and conditional daytime/nighttime candidates are listed."],["Tanaka\u2019s Amazing Commodities","Sunday TV Shopping","TenSquare3 XBSX-labelled offer table","Combo 1: Reisen Brace (Accessory) + 2 Diet Food (¥19,800). Combo 2: Nice Shoes (Chie Weapon) + Red Battlesuit (Male Armour) (¥19,800). Choose one combo only. This is a guide-listed opportunity, not proof of purchase or direct Switch verification."]],
"14":[["Regular schedule","Daytime / Evening","Both guides list it","Candidate availability remains rank- and route-dependent."]],
"15":[["Regular schedule","Daytime / Evening","Both guides list it","Candidate availability remains rank- and route-dependent."]],
"16":[["Time-limited quest reminder","Daytime","Both guides list it","Complete the requests with a November 17 cutoff by the end of today. The current quest tracker marks the final safe day as November 16."]],
"17":[["Quest cutoff checkpoint","Daytime","Both guides list it","Some guides list a completion cutoff before November 17 for Quests 30, 35, 36, 43 and 52; another Golden source lists later availability through November 23. November 16 is a conservative planning target, not a universal hard expiry. Quest 53 is not in the directly documented cutoff list; do not extend the cutoff to it."]],
"18":[["Rainy-day schedule","Daytime / Evening","Guide disagreement","The Golden matrix gives cloudy morning followed by rain; Zoel summarizes the day as rain. The Neoseeker and Golden availability lists also differ on the nighttime candidate."]],
"19":[["Rainy-day schedule","Daytime / Evening","Guide disagreement","Zoel and the Golden calendar agree on rain, but the Golden availability matrix and Neoseeker's nighttime candidate list are not identical. Keep candidate lists source-specific."]],
"20":[["Current rescue deadline","Daytime / Evening","Both guides list it","Final day to complete the current rescue. The evening is fixed; do not plan a normal nighttime activity."],["Tanaka\u2019s Amazing Commodities","Sunday TV Shopping","TenSquare3 XBSX-labelled offer table","Combo 1: Angel Skirt (Female Armour) + 2 Diet Food (¥59,800). Combo 2: Soma + Amrita Soda (¥19,800). Choose one combo only. This is a guide-listed opportunity, not proof of purchase or direct Switch verification."]],
"21":[["Fixed daytime restriction","Daytime","Guide disagreement","School and club availability is restricted ahead of exams. Zoel and the Golden calendar differ on weather, and the guidebook matrix does not match the Neoseeker nighttime candidate list."]],
"22":[["Optional daytime visit and quest updates","Daytime / Evening","Both guides list it","An optional daytime visit can be arranged. Quest 56 prerequisite is Quest 2 in Zoel, GameFAQs Activities and the Golden quest reference, while RPG Site lists Quest 1. Quest 58 prerequisite is Quest 33 in RPG Site, GameFAQs Activities and the Golden quest reference, while Zoel lists Quest 19. The tracker uses the stronger cross-checks. Quest 57 retains Assault Signal x3 based on the latest English Steam Community quest table; RPG Site, GameRiv, hXcHector and TenSquare3 list Fire Signal x3. Preserve the source wording difference and do not assume the item names are equivalent. The Golden calendar lists a room-entry trigger for a special invitation on the following day."]],
"23":[["Public holiday and conditional invitation","Daytime","Conditional","A public holiday. A special invitation can occur if the prior day's prompt was accepted; an optional daytime visit is also listed."]],
"24":[["Optional daytime visit","Daytime","Both guides list it","An optional daytime visit is listed separately from regular Social Link candidates."]],
"25":[["Optional daytime visit","Daytime","Both guides list it","An optional daytime visit is listed separately from regular Social Link candidates."]],
"26":[["Optional daytime visit","Daytime","Both guides list it","An optional daytime visit is listed separately from regular Social Link candidates."]],
"27":[["Optional daytime visit","Daytime","Both guides list it","An optional daytime visit is listed separately from regular Social Link candidates."],["Tanaka programme viewing (selected route)","TV","TenSquare3 XBSX-labelled daily walkthrough","The selected-route walkthrough records watching the programme, but the registered item table has no November 27 offer pair. Keep programme viewing separate from order availability; no offer items are inferred."]],
"28":[["Final exams","All day","Both guides list it","Exams occupy normal daytime and evening slots. Classroom and exam answers are already available in the Answers screen."]],
"29":[["Final exams","All day","Both guides list it","Exams continue; regular free-time candidates are not listed."]],
"30":[["Final exams","All day","Both guides list it","Exams continue; regular free-time candidates are not listed."]]};
const octoberSourceNotes={
"01":{labels:["Guide disagreement","Check in-game"],note:"Golden calendar morning is cloudy while Zoel summarizes the day as rain. Keep the three-period forecast separate from the two-period note."},
"02":{labels:["Conditional","Both guides list it"],note:"The special invitation is conditional on route/relationship state; it is not a guaranteed appearance or extra free-time slot."},
"03":{labels:["Both guides list it"],note:"Fridge and schedule notes are consistent; three-period weather is more detailed than Zoel's two-period summary."},
"04":{labels:["Guide disagreement"],note:"Zoel and the Golden calendar use different weather granularity. The stored triplet is the Golden calendar's morning/afternoon/evening record."},
"05":{labels:["Both guides list it","Conditional"],note:"Both walkthroughs identify the current dungeon deadline. A dungeon-clear day can change free-time availability."},
"06":{labels:["Both guides list it","Conditional"],note:"Fixed daytime story block is corroborated; evening candidates remain conditional and rank-dependent."},
"08":{labels:["Guide disagreement","Both guides list it"],note:"Weather differs by source granularity. Quest references date requests 48–50 to October 8, while the Golden calendar groups them with October 12."},
"09":{labels:["Guide disagreement"],note:"Quest guide dates requests 51 and 52 to October 9; Neoseeker and the Golden calendar place related updates on October 13. Keep the source dates distinct."},
"10":{labels:["Guide disagreement"],note:"Zoel's weather note differs from the Golden calendar's clear three-period forecast."},
"11":{labels:["Guide disagreement","Neoseeker only"],note:"The Golden calendar and Zoel describe different weather granularity; the Neoseeker date-specific candidate list remains its own source."},
"12":{labels:["Guide disagreement","Both guides list it"],note:"Neoseeker repeats Quest 46 here, but quest references place Quest 46 on September 28. Quest 48–50 are dated October 8 by RPG Site, while the Golden calendar lists them on October 12. Quest 47 is dated October 12 by quest references."},
"13":{labels:["Guide disagreement","Both guides list it"],note:"Neoseeker and the Golden calendar list Quest 52 on October 13; RPG Site and the GameFAQs activities guide date Quests 51 and 52 to October 9. Quest 47 also appears on October 12 in quest references."},
"14":{labels:["Both guides list it"],note:"Exam-day restrictions are consistent; weather labels differ only in granularity."},
"15":{labels:["Guide disagreement","Both guides list it"],note:"Zoel reports clear weather while the Golden calendar reports cloudy conditions. A phone invitation after the exam is conditional."},
"16":{labels:["Both guides list it","Conditional"],note:"Both sources describe the optional study/social event; the Golden matrix's bonus-point list is separate from Neoseeker's candidate roster."},
"17":{labels:["Both guides list it"],note:"Exam day; normal free-time slots are occupied."},
"18":{labels:["Both guides list it"],note:"Exam day; normal free-time slots are occupied."},
"19":{labels:["Guide disagreement","Both guides list it"],note:"Zoel reports clear/cloudy while the Golden calendar records clear in all three periods."},
"20":{labels:["Guide disagreement","Both guides list it"],note:"Zoel and the Golden calendar differ on the weather forecast; the Golden matrix restricts evening activity on the final exam day."},
"21":{labels:["Both guides list it","Conditional"],note:"The new route requires Knowledge 5 and Courage 5; meeting the date alone does not activate it."},
"22":{labels:["Both guides list it"],note:"The festival-planning choice is fixed; the walkthrough and matrix do not describe the exact outcome in the same way."},
"23":{labels:["Conditional","Guide disagreement"],note:"The invitation/caller varies with relationship state. Zoel's weather note differs from the Golden calendar's clear forecast."},
"24":{labels:["Guide disagreement","Both guides list it"],note:"Weather differs by source. Zoel lists a 25,000-yen top-10 reward; other route notes describe a different lower-bracket amount. Do not hard-code a cash figure."},
"25":{labels:["Guide disagreement","Both guides list it"],note:"Zoel reports clear weather while the Golden calendar records rain and afternoon/evening thunder detail."},
"26":{labels:["Neoseeker only","Conditional"],note:"The scooter option is a route candidate, not a guaranteed appearance. Check the current story and route flags."},
"27":{labels:["Both guides list it"],note:"Festival preparation occupies the daytime; no normal daytime candidate list is expected."},
"28":{labels:["Both guides list it","Conditional"],note:"The Golden matrix marks the evening as home-only; keep that restriction separate from the daytime preparation."},
"29":{labels:["Both guides list it"],note:"Fixed festival day; matrix bonus points are not additional rank-up appointments."},
"30":{labels:["Both guides list it"],note:"Fixed festival day; any special event is conditional on the route and prompt."},
"31":{labels:["Both guides list it","Conditional"],note:"The optional daytime event may occupy the slot; the Golden matrix lists Quest 53. Independent key-date sources list this as the final Justice Arcana progression date."}};
const novemberSourceNotes={
"01":{labels:["Guide disagreement","Both guides list it","Conditional"],note:"Zoel, the Golden calendar and RPG Site date Quest 54 to November 1; Neoseeker lists November 3. The Jester Arcana rank-6 checkpoint is listed for November 1; aim to finish earlier."},
"02":{labels:["Both guides list it","Conditional"],note:"Optional message/outing trigger depends on entering the room and the actual prompt; it is not a guaranteed appointment."},
"03":{labels:["Guide disagreement"],note:"Neoseeker lists Quest 54 on November 3; Zoel, the Golden calendar and RPG Site list November 1. The app uses November 1 as the stronger earliest estimate."},
"04":{labels:["Both guides list it"],note:"The fixed evening restriction is corroborated; no normal nighttime candidates are expected."},
"05":{labels:["Both guides list it"],note:"All-day story restriction; no normal free-time candidates are expected."},
"06":{labels:["Both guides list it","Conditional"],note:"The next rescue window opens; the current dungeon-clear date can suppress normal time slots."},
"07":{labels:["Guide disagreement"],note:"Neoseeker lists Quest 53 here, but RPG Site, GameFAQs Activities and the Golden calendar list it on October 31 after Quest 52. Treat November 7 as a later route-guide mention, not a second availability date."},
"11":{labels:["Guide disagreement"],note:"Zoel summarizes rain; the Golden calendar specifies rain/thunder detail in the afternoon. This is a weather-granularity difference."},
"12":{labels:["Guide disagreement","Both guides list it"],note:"Quest 55 is dated November 12 by both walkthroughs. Zoel lists Quest 42 as prerequisite; RPG Site and other quest references list Quest 47. The quest tracker does not enforce a disputed gate."},
"16":{labels:["Both guides list it","Conditional"],note:"November 16 is the final safe day for requests with a November 17 cutoff; complete the affected quests before the date rolls over."},
"17":{labels:["Both guides list it","Conditional"],note:"Quest references identify Quests 30, 35, 36, 43 and 52 as time-limited before November 17. Quest 53 is not included in the supported cutoff list."},
"18":{labels:["Guide disagreement"],note:"The Golden calendar gives cloudy morning followed by rain; Zoel summarizes rain. Neoseeker and the guidebook availability matrix also differ on the nighttime candidate."},
"19":{labels:["Guide disagreement"],note:"Weather broadly agrees, but the guidebook availability matrix and Neoseeker's nighttime candidate list differ. Keep candidate sets source-specific."},
"20":{labels:["Both guides list it","Conditional"],note:"Both walkthroughs identify the current rescue deadline. The evening is fixed; do not count it as a normal free-time slot."},
"21":{labels:["Guide disagreement","Both guides list it"],note:"Zoel lists rain while the Golden calendar lists cloudy conditions. School/club restrictions also differ from the matrix's candidate roster."},
"22":{labels:["Both guides list it","Conditional"],note:"Quests 56–59 and optional visit opportunities are listed. The special invitation for the next day is triggered by a room-entry prompt, not an automatic event."},
"23":{labels:["Both guides list it","Conditional"],note:"The public holiday and special invitation are corroborated; the special outing requires accepting the previous day's prompt."},
"24":{labels:["Both guides list it","Conditional"],note:"The optional visit is separate from ordinary Social Link availability; check the actual in-game prompt."},
"25":{labels:["Both guides list it","Conditional"],note:"The optional visit is separate from ordinary Social Link availability; check the actual in-game prompt."},
"26":{labels:["Both guides list it","Conditional"],note:"The optional visit is separate from ordinary Social Link availability; check the actual in-game prompt."},
"27":{labels:["Both guides list it","Conditional"],note:"The optional visit is separate from ordinary Social Link availability; check the actual in-game prompt."},
"28":{labels:["Both guides list it"],note:"Final exam period begins; regular free-time candidates are not listed."},
"29":{labels:["Both guides list it"],note:"Final exam period continues; regular free-time candidates are not listed."},
"30":{labels:["Both guides list it"],note:"Final exam period continues; regular free-time candidates are not listed."}};
const octoberMissables={
"05":["Current rescue deadline: complete the active dungeon by this date."],
"13":["Time-limited request chain: complete Quest 52 by November 16; first-availability date differs across sources.",["Tanaka\u2019s Amazing Commodities","Sunday TV Shopping","TenSquare3 XBSX-labelled offer table","Combo 1: Reisen Brace (Accessory) + 2 Diet Food (¥19,800). Combo 2: Nice Shoes (Chie Weapon) + Red Battlesuit (Male Armour) (¥19,800). Choose one combo only. This is a guide-listed opportunity, not proof of purchase or direct Switch verification."]],
"21":["New Fortune Arcana route requires Knowledge 5 and Courage 5; this is an unlock condition, not an automatic appointment."],
"31":["Justice Arcana final progression checkpoint is listed for this date by independent key-date sources; aim to finish earlier. Quest 53 is also listed as available after completing Quest 52."]
};
const novemberMissables={
"01":["Jester Arcana rank-6 checkpoint: multiple guides list November 1; aim to reach it earlier rather than relying on the final day.",["Yomenaido bookstore stock additions","Shopping District South","TenSquare3 XBSX-labelled Books index","The Final Lesson and World Class Bugs are the final two additions in the 32-book index. Purchase, ownership and reading remain separate; this is not proof of acquisition."]],
"16":["Conservative completion target for Quests 30, 35, 36, 43 and 52 when following sources that say complete before November 17. Another Golden source lists later availability through November 23; November 16 is not a universal hard expiry. Check each accepted request in-game."],
"20":["Guide-reported Heaven rescue deadline: consulted English walkthroughs list this as the cutoff for clearing the active dungeon. Confirm your active dungeon and in-game status; no direct North American Switch capture is recorded.",["Tanaka\u2019s Amazing Commodities","Sunday TV Shopping","TenSquare3 XBSX-labelled offer table","Combo 1: Angel Skirt (Female Armour) + 2 Diet Food (¥59,800). Combo 2: Soma + Amrita Soda (¥19,800). Choose one combo only. This is a guide-listed opportunity, not proof of purchase or direct Switch verification."]]
};
const octoberPhoneInvitations={
"15":[["Conditional group-study invitation","Phone","A phone invitation may appear after the exam day. Accepting it can lead to a separate daytime activity on October 16; check the in-game prompt."]]
};
const octoberInvitationTriggers={
"02":[["Special Sunday invitation","Daytime / Evening","The Golden calendar records a conditional special invitation for several Arcana. Eligibility depends on relationship state; this is not a guaranteed appearance."]],
"16":[["Earlier accepted invitation follow-up","Daytime","This optional group activity depends on accepting the prior phone invitation. It is not an additional guaranteed free-time appointment."]],
"23":[["Regular invitation","Daytime","The caller and eligible Arcana vary with relationship state. Follow the actual phone prompt."]]
};
const novemberInvitationTriggers={
"22":[["Special invitation trigger","Evening / room entry","Entering the room may trigger an invitation for the following day. Accepting or declining changes the next day's optional event; check the actual prompt."]],
"23":[["Invitation follow-up","Daytime","This event depends on accepting the prior day's invitation. The Golden matrix lists a separate special bonus for two Arcana; it is not a guaranteed regular rank-up."]]
};
function buildOctoberNovemberDaybook(month,meetings,weather,events,sourceNotes,missables,phoneInvites,invitationTriggers,sourceName){
 const out={};
 for(let day=1;day<=Object.keys(weather).length;day++){
  const d=month+"-"+String(day).padStart(2,"0"),r=laterDay(d),pair=meetings[String(day).padStart(2,"0")]||[[],[]],eventRows=events[String(day).padStart(2,"0")]||[["Daily notes","Calendar","Check in-game","No additional fixed activity was independently indexed for this date; absence from the notes is not proof that nothing is available."]];
  const weekday=new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{weekday:"long",timeZone:"UTC"});
  const note=sourceNotes[String(day).padStart(2,"0")]||{labels:["Check in-game"],note:"Neoseeker's date-specific candidates remain separate from Zoel's chronological notes; neither guide is a guaranteed schedule."};
  const dayLinks=pair[0],nightLinks=pair[1];
  out[d]={
   weekday,weather:weather[d],
   freeTime:{day:slotLabels[r?.[2]]||"Unverified",night:slotLabels[r?.[3]]||"Unverified"},
   dayLinks:dayLinks.map(a=>[a+" Arcana","Daytime","Neoseeker daily walkthrough candidate; conditional, not guaranteed."]),
   nightLinks:nightLinks.map(a=>[a+" Arcana","Nighttime","Neoseeker daily walkthrough candidate; conditional, not guaranteed."]),
   availabilitySource:sourceName,
   availabilityNotes:"Neoseeker's date-specific day/night candidate list is kept as its own source. Zoel supplies separate chronological event notes rather than a directly equivalent exhaustive roster. The Golden calendar's guidebook-derived availability matrix is supporting evidence with a different scope. Rank, weather, route, invitation, job and dungeon-clear conditions can change availability.",
   interactions:eventRows,
   priorities:eventRows.map(x=>x[3]).filter(Boolean),
   verification:{weather:"Golden calendar three-period weather indexed; Zoel's two-period weather is recorded separately and notable disagreements are flagged by date.",dailyEvents:"fixed events and chronology cross-checked against Neoseeker and Zoel where both provide detail.",socialLinks:"Neoseeker route-specific day/night candidates; not guaranteed.",sources:["neoseekerOctober","neoseekerNovember","zoel","goldenCalendar","questGuide","gamefaqsActivities","itemsReference"],guidePolicy:"Neoseeker is the default route-oriented day-by-day guide. Zoel is a second opinion for chronology, route prerequisites and alternate event timing. The Golden calendar matrix and quest references have separate scopes; do not merge their candidate lists into a fictional exhaustive roster. In-game observation takes precedence.",dateNotes:{[d]:note},note:"Source review only, not in-game confirmation. The Golden calendar is guidebook-derived and explicitly warns that dates/availability may be discrepant. Check in-game when a deadline, missable, unlock, prerequisite or major planning decision depends on the difference."}
  };
  if(missables[String(day).padStart(2,"0")])out[d].missables=missables[String(day).padStart(2,"0")];
  if(phoneInvites[String(day).padStart(2,"0")])out[d].phoneInvitations=phoneInvites[String(day).padStart(2,"0")];
  if(invitationTriggers[String(day).padStart(2,"0")])out[d].invitationTriggers=invitationTriggers[String(day).padStart(2,"0")];
  if(d==="2011-10-23"){
   // Player-facing metadata projection of data/october-phone-invitation-state-crosscheck.js.
   out[d].phoneInvitationStateMetadata={
    caller:"Chie if her Social Link is below max; Rise instead if Chie's Social Link is maxed",
    trigger:"same-day phone invitation; exact prior trigger is not established",
    receipt:"conditional caller branch is listed in the Golden calendar; Privespa independently lists Chie's phone invitation",
    acceptance:"Accept/decline is a separate conditional state. Scene, dialogue and outcome details are intentionally omitted.",
    availability:"A possible daytime branch; actual appearance remains conditional on the current save and the in-game prompt.",
    optionalRide:"If Chie's invitation is declined while her Social Link is below max, the Golden calendar lists a separate Ride branch. The Rise phone marker type remains unresolved between Phone1 and Phone2.",
    completion:"not established",
    evidenceStatus:"conditional_branch_crosscheck_with_phone_type_conflict",
    sourceNote:"TenSquare3 — Social Links: Optional Events: Base Values and Responses (XBSX-labelled shared Golden guide); Megami Tensei Wiki — Calendar in Persona 4 Golden (Japanese complete-guidebook-derived Golden calendar); Privespa — Persona 4 Golden, Chapter 8 calendar (Japanese walkthrough). Evidence is not direct North American Nintendo Switch capture."
   };
  }
 }
 return out;
}
const octoberCalendarData=buildOctoberNovemberDaybook("2011-10",octoberDailyMeetings,octoberWeatherTriplets,octoberEvents,octoberSourceNotes,octoberMissables,octoberPhoneInvitations,octoberInvitationTriggers,"Neoseeker October daily walkthrough");
const novemberCalendarData=buildOctoberNovemberDaybook("2011-11",novemberDailyMeetings,novemberWeatherTriplets,novemberEvents,novemberSourceNotes,novemberMissables,{},novemberInvitationTriggers,"Neoseeker November daily walkthrough");
