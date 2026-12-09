// INABA LOG — June 2011 day/night calendar index for Persona 4 Golden.
// Date-specific events are original summaries. Day/night candidates are walkthrough-listed Arcana opportunities, not guaranteed appearances.
// Story-sensitive detail remains behind the app's existing seven-day spoiler boundary.
const juneCalendarSources={goldenCalendar:"megaten-golden-calendar",samuraiJune:"samurai-gamers-june",socialActivities:"tensquare3-social-activities",neoseekerJune:"neoseeker-june-daily-meetings",gamefaqs:"zoel-gamefaqs-daily-guide",gamefaqsActivities:"gamefaqs-activities",tenSquareBooks:"tensquare3-books",tenSquareCostumes:"tensquare3-costumes",gamefaqsItems:"gamefaqs-item-list",gamefaqsCostumes:"gamefaqs-vita-costume-guide",gamewithJune:"gamewith-june-guide",game8June:"game8-june-schedule",megatenForeverMacho:"megaten-forever-macho-item",questReference:"existing-quest-journal",tenSquareJuneXbsx:"tensquare3-june-xbsx",steamJuneSchedule:"steam-june-chronological"};
const juneWeatherTriplets={"2011-06-01":["Cloudy","Cloudy","Cloudy"],"2011-06-02":["Cloudy","Rain","Rain"],"2011-06-03":["Rain","Rain","Rain"],"2011-06-04":["Rain","Rain","Rain"],"2011-06-05":["Clear","Clear","Clear"],"2011-06-06":["Clear","Clear","Clear"],"2011-06-07":["Cloudy","Cloudy","Cloudy"],"2011-06-08":["Rain","Rain","Cloudy"],"2011-06-09":["Cloudy","Clear","Cloudy"],"2011-06-10":["Cloudy","Rain","Cloudy"],"2011-06-11":["Rain","Cloudy","Cloudy"],"2011-06-12":["Cloudy","Cloudy","Cloudy"],"2011-06-13":["Cloudy","Cloudy","Cloudy"],"2011-06-14":["Rain","Rain","Cloudy"],"2011-06-15":["Cloudy","Clear","Clear"],"2011-06-16":["Clear","Cloudy","Cloudy"],"2011-06-17":["Cloudy","Cloudy","Cloudy"],"2011-06-18":["Cloudy","Clear","Clear"],"2011-06-19":["Cloudy","Cloudy","Cloudy"],"2011-06-20":["Cloudy","Cloudy","Cloudy"],"2011-06-21":["Rain","Rain","Rain"],"2011-06-22":["Rain","Cloudy","Rain"],"2011-06-23":["Rain","Cloudy","Rain"],"2011-06-24":["Clear","Clear","Clear"],"2011-06-25":["Rain","Rain/Thunder","Rain/Thunder"],"2011-06-26":["Clear","Cloudy","Cloudy"],"2011-06-27":["Clear","Clear","Clear"],"2011-06-28":["Rain","Cloudy","Cloudy"],"2011-06-29":["Clear","Cloudy","Cloudy"],"2011-06-30":["Cloudy","Cloudy","Cloudy"]};
const juneSlotCodes=[["F","F"],["F","F"],["F","F"],["F","H"],["F","F"],["R","F"],["R","F"],["F","R"],["F","F"],["F","F"],["F","F"],["F","F"],["F","F"],["F","R"],["R","F"],["R","F"],["R","R"],["R","H"],["F","R"],["F","F"],["F","H"],["R","R"],["R","H"],["F","F"],["F","C"],["F","F"],["F","F"],["F","F"],["F","F"],["F","F"]];
const juneEventNotes={1:"Ask the seedling seller for Yosuke's Junes Apron costume. Dojima's optional Junes shopping/conversation is available only if the current dungeon is cleared.",2:"Rainy-day schedule. Check the daily quest board and the listed fusion forecast.",3:"Quest 20, Please Feed the Cat, opens after Quest 18; feed the cat any fish at Samegawa Flood Plain and return to the Avid Reader for The Punk's Way. The quest can be completed after today; June 11 is not its only completion date. Rain affects outdoor activity.",4:"Deadline day. The evening is home-only; complete the current dungeon before the deadline.",5:"Start the bug-net chain: speak to the Bug Catcher Boy at the shrine by day, then the white-kimono woman at night (Courage Rank 2); follow up with the boy from June 9 to unlock bug catching. Quests 23–25 are listed as opening today by Neoseeker, the Golden calendar and several other guides. RPG Site instead dates Quest 25 to June 7; check the Junes quest giver today and retain June 7 as the alternative. Tanaka TV Shopping includes Inaba Trout for the later Quest 32; consider buying it now.",6:"No ordinary afternoon free time. Evening remains available. The June 6 Shiroku Pub update adds exchange weapons: Christmas Wreath (8 Magatsu Xandrite + Kaiou Stone), Half-Sized Tatami (5 Fluorite), Bodyboard (5 Lepidolite + 2 Gyosen Stone), Bath Lid (5 Howlite + Ryugu Stone) and Big Cymbal (5 Aurora Quartz + 2 Meguro Stone). Check the Pub if you have the materials.",7:"RPG Site lists Quest 25's opening as today, while most other guides list June 5; the tracker uses June 5 as its current candidate. Health Association story introduces the Hanged Man link; it can begin after the follow-up school conversations and Understanding Rank 3. The optional Intolerant Officer has spawned in Steamy Bathhouse; it becomes fightable after the next TV entry. Daytime is story-occupied.",8:"Afternoon free time is available in the Golden calendar, but Neoseeker lists no ordinary daytime Social Link meetings. Yosuke's scooter-license conversation and the classroom answer are story/conversation content; the evening is story-occupied by the Dojima/Adachi scene. Use the afternoon to re-enter the TV and fight the spawned Intolerant Officer if ready; reward Iron Plate and Courage +1. Quest 26's opening date differs between guides (June 7 vs June 8); Quest 28 also opens after Quest 16.",9:"Scooter rides and bug catching become usable after their introduction steps; the third scooter ride unlocks Okina City and Shichiri Beach without consuming a time slot. Kanji's Emperor link begins after the introduction. Quests 29 and 30 open; Quest 30 starts the twins' branching chain, so complete it early (November 16 is the conservative chain target).",10:"Shop restock and evening opportunities. The Golden calendar, GameWith's Japanese P4G June schedule and Game8's Japanese June schedule all mark a Shiroku Pub new-product update today, so the date marker is cross-checked. The exact June 10 item-level inventory remains unresolved; check the in-game exchange list and do not assume the June 6 weapon additions repeat. Check rank and job prerequisites.",11:"Quest 19 and Quest 31 open; Yomenaido stocks Forever Macho, 100 Ghost Stories and Catching Bugs. Yukiko's phone invitation for June 12 may arrive at home tonight; accept it to unlock the separate June 12 outing, but preserve the June 11/12 trigger conflict. If Okina City is unlocked, check Croco Fur: TenSquare3's XBSX costume table lists the Cleaning Uniform (¥14,800) today after accepting the Hospital Janitor job. The detailed GameFAQs Vita costume guide instead says the uniform does not enter stock until June 19 and requires starting the hospital job/visiting the hospital; the separate GameFAQs Item List also says to work as Janitor once. Its monthly checklist lists Agent Suit and Tsukesage on June 11, while the XBSX table puts Agent Set and Tsukesage on June 19. The Vita guide's detailed Tsukesage entry says it is available as soon as Okina City unlocks. Keep all three date/prerequisite disagreements visible; Quest 31 needs the uniform later. Daycare and Tutor shift candidates remain conditional on accepted jobs, time and weather.",12:"If you accepted Yukiko's June 11 invitation, take the June 12 outing; otherwise keep the ordinary daytime candidates. Prepare potato salad: mash while still hot for the good result. Sunday TV Shopping is one set only.",13:"Summer clothing becomes available automatically. Classroom answer: Anaerobics (+Knowledge); check the fridge. One June guide misplaces July's brain-freeze answer on this date; use Anaerobics.",14:"Quest 32, Acquire Inaba Trout, opens at Daidara; bring an Inaba Trout (fish it or buy the June 5 Tanaka bundle) for the listed Inaba Trout weapon reward. Evening free time is restricted.",15:"Fixed daytime Okina City event. Answer Cheerfulness in a group for Expression and Yosuke relationship points. Optional interactions: the cat outside 30 Frame (quietly approach, scratch its chin, pet more) gives Understanding; women outside Croco Fur can give Courage through the Inaba-response sequence. The ordinary daytime schedule is unavailable; check evening candidates separately.",16:"Fixed school event; no ordinary afternoon free time.",17:"School campout occupies normal free time. The special response 'Eat it' requires Courage Rank 4 / Daring; the other response requires Expression Rank 3 / Persuasive. Both choices have separate effects.",18:"School campout continues; choose the Chie or Yukiko relationship response. Evening is home-only.",19:"Sunday TV shopping and Croco Fur restock; evening is restricted. TenSquare3's XBSX costume table lists Agent Set (¥19,400), Tsukesage (¥19,800), Cool Trunks (¥9,800), Summer Trunks (¥9,800), Striped Bikini (¥24,980) and Trim Bikini (¥24,980) from today. The Vita checklist instead lists Agent Suit and Tsukesage from June 11, while its detailed Tsukesage entry says it is available as soon as Okina City unlocks; its detailed Cleaning Uniform entry agrees with June 19 and requires starting the Hospital Janitor job and visiting the hospital at least once. TenSquare3 instead lists Cleaning Uniform on June 11 after accepting the job. Check the actual shop inventory and retain the platform/source conflict; do not treat a job acceptance or quest request as proof the item is already in stock.",20:"Answer Meiji for Knowledge. Vending machines refill. Speak with Saki Konishi’s brother in Classroom Building 1F; this time-consuming contact is required for Hanged Man progression. Neoseeker also lists Ai’s cut-class invitation as a conditional Moon opportunity; do not treat it as guaranteed. Check the fridge for the Wasabi Courage bonus; Shiroku Pub work is an optional evening candidate if available.",21:"Investigation period begins; evening is home-only.",22:"Investigation restrictions continue; no ordinary daytime or nighttime free time.",23:"Investigation restrictions continue; evening is home-only.",24:"Teddie's Star link becomes available. Begin Rise information-gathering errands as directed by the story; these are separate from ordinary Social Link meeting candidates.",25:"Marukyu Striptease becomes accessible after the Rise investigation errands; clear it by July 9. If you clear it today, the evening is story-occupied; a Tutor shift is only a candidate if you defer the rescue, and rainy-night job availability remains disputed. New seed stock begins today: Wall Paprika and Barrier Corn. Plant and harvest Barrier Corn for the later corn quest; check the seed seller if it is not in stock. The detailed three-slot forecast agrees across the Golden calendar and June walkthrough.",26:"Sunday TV Shopping: Myth-like Sword ×1 + Herbal Pill ×2 (¥9,800), or Purifying Salt ×2 + Segaki Rice ×2 (¥3,980 in the XBSX GameFAQs guide; ¥3,900 in SAMURAI GAMERS). Choose one set only; keep the price conflict visible. Croco Fur's swimsuit stock began June 19; June 26 is continued availability, not a new stock update. Kingpin Duster is a separate Fox reward, not Croco Fur stock. Treat the steps in order: obtain the Kung Fu Costume first, then make three additional good-mood Fox visits for the Kingpin Duster. Sources differ on the earliest date and route/timing details, so do not imply the reward is available immediately after the costume or that every save reaches it on the same date. Earliest timing varies by source/route: Megami Tensei Wiki lists June 17, the Vita GameFAQs checklist June 21, and the XBSX guide shows Fox visit dates June 1, 9, 13, 21, 25 and 29. Regular daytime and nighttime candidates resume.",27:"Answer Individuality for Knowledge. The fusion forecast conflicts: the Golden calendar lists Jester while SAMURAI GAMERS lists Hunger; check the in-game Velvet Room forecast before planning an Arcana-specific fusion. If the requested drops are ready, turn in Quest 26 (Classroom 2-2) and Quest 28 (Practice Building 2F). Check the fridge and current candidate prerequisites.",28:"Yomenaido restocks Short on Cash and Expert Fishing; Expert Fishing is useful for planning the fishing mini-game.",29:"Prepare hamburger lunch for tomorrow: choose Cut a hole and look for juice for the good Juicy Hamburgers. The XBSX route also places a Hanged Man follow-up with Saki Konishi’s brother in Classroom Building 1F today; retain the source-specific route timing rather than treating it as a guaranteed rank-up.",30:"Answer Pis Pis River for Knowledge. Quest 33, Acquire a Silver Lump, opens after Quest 6: request it from the male student in Practice Building 1F, obtain the Silver Lump from Silver Dice in Marukyu Striptease, and retain it for the hand-in; reward is two Uplifting Radios. Check the fusion forecast; the Titania + Makami condition is listed for Bufula."};
function juneSlotLabel(code){return code==="F"?"Available":code==="R"?"Unavailable":code==="H"?"Home only":"Conditional";}
const juneCalendarVerification={weather:"cross-checked; legacy two-slot storm labels match the detailed afternoon/evening storm",dailyEvents:"cross-checked",socialLinks:"source-supported",sources:["goldenCalendar","samuraiJune","socialActivities","neoseekerJune","gamefaqs","gamefaqsActivities","tenSquareBooks","tenSquareCostumes","gamefaqsItems","gamefaqsCostumes","gamewithJune","game8June","megatenForeverMacho","tenSquareJuneXbsx","steamJuneSchedule"],note:"Date-specific daytime and nighttime candidate lists are mapped from the Neoseeker daily walkthrough and cross-checked against GameFAQs. June 10's Shiroku Pub restock date is corroborated by GameWith and Game8, but its item-level inventory remains unresolved. The June Croco Fur date/prerequisite conflict also uses separate detailed Vita costume entries and the TenSquare3 XBSX costume table; it remains unresolved for North American Switch. The community calendar matrix has an unresolved alignment/data anomaly. Candidates remain conditional; exact NPC appearances, rank windows and in-game exceptions are not verified."};
juneCalendarVerification.dateNotes={
 "2011-06-01":{labels:["Guide discrepancy resolved"],note:"The older GameFAQs Activities table lists Forever Macho on June 1, but the Golden-specific Megami Tensei Wiki item page distinguishes original Persona 4 (June 1) from Persona 4 Golden (June 11). Do not add Forever Macho to June 1 Golden stock; the June 11 date is confirmed for P4G."},
 "2011-06-10":{labels:["Item list unresolved"],note:"The Golden calendar, GameWith and Game8 independently mark a Shiroku Pub restock today. The date is cross-checked, but none of those date-specific schedule references itemizes the newly added exchange inventory. Check the in-game Pub; do not assume the June 6 list repeats."},
 "2011-06-11":{labels:["Guide disagreement"],note:"Forever Macho's June 11 date is confirmed for Persona 4 Golden by the Golden-specific item page; the older June 1 date applies to original Persona 4. The separate phone invitation remains disputed: Zoel places the call on June 11, while the Golden calendar matrix marks Phone 1 on June 12."},
 "2011-06-12":{labels:["Guide disagreement"],note:"The Golden calendar matrix marks Phone 1 on June 12, while Zoel's chronological walkthrough places the call on June 11. The June 12 outing remains conditional on accepting the call; preserve the timing conflict."},
 "2011-06-13":{labels:["Clothing terminology"],note:"The June 13 clothing change is automatic, not a shop purchase. The GameFAQs Item List identifies Summer Yaso Outfit, Summer Clothes and Gag Summer Outfit; the Golden calendar uses more generic clothing descriptions."},
 "2011-06-27":{labels:["Guide disagreement"],note:"Fusion Forecast condition conflict: the Golden calendar and Zoel's GameFAQs Vita walkthrough both list a Jester-Arcana fusion, while SAMURAI GAMERS lists a Hunger-Arcana fusion. This is a two-to-one guide split, not direct North American Switch verification; retain Jester as the better-supported candidate while keeping the source conflict visible."}
};
const juneCalendarData={};
for(let day=1;day<=30;day++){const d="2011-06-"+String(day).padStart(2,"0"),row=cal[d]||[],slots=juneSlotCodes[day-1],summary=juneEventNotes[day]||"",weekday=new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{weekday:"long",timeZone:"UTC"});juneCalendarData[d]={weekday,weather:juneWeatherTriplets[d],freeTime:{day:juneSlotLabel(slots[0]),night:juneSlotLabel(slots[1])},dayLinks:[],nightLinks:[],eveningHangouts:[],interactions:summary?[[juneEventNotes[day]?"Date-specific opportunities":"Daily notes","Calendar",/may |optional|depends|conditional|if /i.test(summary)?"Conditional":"Indexed",summary]]:[],priorities:[juneEventNotes[day]||"Check the daily schedule and current prerequisites."],verification:juneCalendarVerification};}
function juneDay(d){const x=juneCalendarData[d];if(!x)return null;const wc={Clear:"S",Cloudy:"C",Rain:"R",Thunder:"T","Rain/Thunder":"T"},sc={Available:"F",Unavailable:"R","Home only":"H",Conditional:"C"};return [wc[x.weather[1]]||"C",wc[x.weather[2]]||"C",sc[x.freeTime.day]||"R",sc[x.freeTime.night]||"R",x.interactions[0]?.[3]||""];}

const juneFusionForecasts={
2:"Use a Persona from the Magician Arcana: a recovery skill is added and stats increase.",
3:"A specific fusion material adds Null Poison.",
4:"No special material required: stats increase.",
7:"Use a Persona from the Hanged Man Arcana as a material: an Ice skill is added and stats increase.",
9:"Use Moon and Devil Arcana Personas as materials: Wind Boost is added.",
10:"No special material required: stats increase.",
12:"A specific fusion adds Null Ice.",
13:"Use the listed pair of Persona materials: Resist Ice is added and stats increase.",
14:"No special material required: stats increase.",
21:"No special material required: Social Link EXP bonus, stat increases and a recovery skill.",
24:"Skill change forecast.",
27:"Fuse a Persona from the Jester Arcana: stats increase and Social Link EXP bonus.",
28:"Use the listed Persona as a material: a Wind skill is added.",
30:"Use the listed pair of Persona materials: Bufula is added and stats increase."
};
for(const [day,forecast] of Object.entries(juneFusionForecasts))juneCalendarData["2011-06-"+String(day).padStart(2,"0")].fusionForecast=forecast;
const juneMissables={"4":["Current dungeon deadline"],"11":["Check the conditional phone invitation for the June 12 outing; the trigger date is source-disputed."],"12":["Conditional phone-invitation outing; only available if the call was accepted."],"17":["Courage-gated one-time interaction"]};
for(const [day,items] of Object.entries(juneMissables))juneCalendarData["2011-06-"+String(day).padStart(2,"0")].missables=items;

const juneEveningHangouts={
 1:[
  ["Chie","Shopping District","Optional evening hangout. Both TenSquare3's Social Activities Breakdown and per-link Optional Events index list this date; candidate, not guaranteed on Switch."]
 ],
 5:[
  ["Yukiko","Shopping District","Optional evening hangout. Both indexes list Yukiko; the per-link index also lists Chie as a separate candidate on this date."],
  ["Chie","Not specified by source","Per-link Optional Events index only; the Social Activities Breakdown does not list Chie on this date. Preserve as a source-list conflict, not a guaranteed appearance."]
 ],
 6:[
  ["Daisuke (Soccer)","Shopping District","Strength-route optional hangout. Both indexes list Daisuke; route depends on choosing the Soccer Club."],
  ["Kou (Basketball)","Not specified by source","Per-link Optional Events index lists the Basketball Club alternative on the same date. Available only on the Basketball Club route and subject to the guide's rank gate (below Rank 4 or above Rank 6)."]
 ],
 7:[
  ["Ai (Moon)","Shopping District","Optional evening hangout. Both indexes list Ai; the per-link index also lists Yosuke as a separate candidate on this date."],
  ["Yosuke","Not specified by source","Per-link Optional Events index only; the Social Activities Breakdown does not list Yosuke on this date. Preserve as a source-list conflict."]
 ],
 10:[
  ["Ayane (Music) / Yumi (Drama)","Shopping District","Sun-route optional hangout. Both indexes list the Sun link; choose the route matching the club. Yumi's route has the guide's below-Rank-4 or Rank-10-romance condition."],
  ["Yosuke","Not specified by source","Per-link Optional Events index only; this is a follow-up hangout and requires the previous hangout."],
  ["Yukiko","Not specified by source","Per-link Optional Events index only; the second hangout requires the previous hangout. The Social Activities Breakdown does not list Yukiko on this date."]
 ],
 12:[
  ["Yukiko","Shopping District","Optional evening hangout. Both indexes list Yukiko; the per-link index also lists a follow-up event requiring the previous hangout."],
  ["Chie","Not specified by source","Per-link Optional Events index only; follow-up requires the previous hangout. The Social Activities Breakdown does not list Chie on this date."]
 ],
 13:[
  ["Kanji","Not specified by source","Per-link Optional Events index only; the Social Activities Breakdown has no June 13 evening-hangout entry."],
  ["Daisuke (Soccer) / Kou (Basketball)","Not specified by source","Strength-route alternatives on the per-link index. Daisuke requires the Soccer Club; Kou requires the Basketball Club and is subject to the below-Rank-4 or above-Rank-6 gate."]
 ],
 15:[
  ["Chie","Shopping District","Optional evening hangout. Both indexes list Chie; the per-link index marks this as a follow-up requiring the previous hangout."]
 ],
 16:[
  ["Kanji","Not specified by source","Per-link Optional Events index only; this is a follow-up event requiring the previous hangout. The Social Activities Breakdown does not list this date."]
 ],
 20:[
  ["Kanji","Not specified by source","Per-link Optional Events index only; the Social Activities Breakdown does not list this date."]
 ],
 24:[
  ["Ayane (Music) / Yumi (Drama)","Not specified by source","Per-link Optional Events index only; Sun-route alternatives. Yumi's route has the guide's below-Rank-4 or Rank-10-romance condition. The Social Activities Breakdown does not list this date."]
 ],
 26:[
  ["Chie","Not specified by source","Per-link Optional Events index only; a separate Chariot optional-event entry. Do not merge with the other June 29 follow-up row."],
  ["Yukiko","Not specified by source","Per-link Optional Events index only; the Social Activities Breakdown does not list this date."],
  ["Naoki","Not specified by source","Per-link Optional Events index only; the Hanged Man hangout is listed before the June 29 Social Link rank-up. The Social Activities Breakdown does not list this date."]
 ],
 27:[
  ["Kanji","Not specified by source","Per-link Optional Events index only; the Social Activities Breakdown does not list this date."],
  ["Daisuke (Soccer)","Not specified by source","Strength-route follow-up on the Soccer Club path; the previous hangout is required."],
  ["Kou (Basketball)","Not specified by source","Strength-route follow-up on the Basketball Club path; the previous hangout and dungeon-clear condition apply, with the guide's rank gate."]
 ],
 28:[
  ["Yosuke","Not specified by source","Per-link Optional Events index only; the Social Activities Breakdown does not list this date."],
  ["Ai (Moon)","Not specified by source","Per-link Optional Events index only; subject to the guide's below-Rank-5 or above-Rank-6 gate. The Social Activities Breakdown does not list this date."]
 ],
 29:[
  ["Chie","Not specified by source","Per-link Optional Events index only; includes a separate Chariot hangout entry in addition to the follow-up sequence. The Social Activities Breakdown does not list this date."],
  ["Chie","Not specified by source","A second, separate Chariot Optional Events table also lists a June 29 evening hangout with a distinct “What” prompt. Keep it separate from the other June 29 follow-up sequence; the Social Activities Breakdown does not list this date."]
 ],
 30:[
  ["Kanji","Not specified by source","Per-link Optional Events index only; the Social Activities Breakdown does not list this date."]
 ]
};
for(const [day,rows] of Object.entries(juneEveningHangouts))juneCalendarData["2011-06-"+String(day).padStart(2,"0")].eveningHangouts=rows;
juneCalendarData["2011-06-11"].phoneInvitations=[["Priestess Arcana","Phone invitation for June 12","Zoel's chronological walkthrough places the call at home on June 11; the Golden calendar matrix marks Phone 1 on June 12. Accepting the call unlocks the conditional June 12 hangout."]];
juneCalendarData["2011-06-11"].invitationTriggers=[["Priestess Arcana","Phone invitation trigger and condition","The call is indexed on June 11 by the chronological walkthrough, while the Golden calendar matrix marks Phone 1 on June 12. Accept the call to unlock the June 12 outing; exact trigger timing remains disputed."]];
juneCalendarData["2011-06-12"].invitationTriggers=[["Conditional outing prerequisite","Accepted phone invitation","The June 12 outing is available only if the prior phone invitation was accepted. The datebook keeps the call date separate from the outing date."]];
juneCalendarData["2011-06-12"].optionalOutings=[["Priestess Arcana","Conditional invitation hangout","Available only if the June 11 phone invitation was accepted; the Golden calendar matrix instead marks Phone 1 on June 12. This is separate from the regular meeting list."]];
juneCalendarData["2011-06-01"].interactions[0][3]="Optional evening shopping with Dojima may be available if the current dungeon has been cleared. Separately, English Made Easy and Easy Origami have a disputed first-stock date (May 20 vs June 1); confirm actual bookstore stock. No second restock is established.";
juneCalendarData["2011-06-03"].interactions.push(["Quest 20: Please Feed the Cat","Samegawa Flood Plain → Avid Reader","Conditional","Quest 20 becomes available after Quest 18 is completed. Feed a fish to the cat and return to Avid Reader to receive The Punk's Way. The Switch walkthrough flags rain as a restriction; save Inaba Trout for Quest 32 if you still need it. This reward can be earned from the quest unlock onward, not only on June 11."]);
juneCalendarData["2011-06-11"].interactions[0][3]="New quests and bookstore restock: Forever Macho, 100 Ghost Stories and Catching Bugs. If Okina City is unlocked, check Croco Fur: TenSquare3's XBSX table lists Cleaning Uniform (¥14,800) today after accepting the Hospital Janitor job, but the detailed Vita costume guide says it is not in stock until June 19 and requires starting the hospital job and visiting the hospital at least once. The Vita checklist lists Agent Suit and Tsukesage today; the XBSX table puts Agent Set and Tsukesage on June 19, while the Vita Tsukesage entry says it is available as soon as Okina unlocks. Quest 31 opens today and needs the Cleaning Uniform later; do not treat early shopkeeper dialogue as proof of stock. Quest 20 can also be completed if its prerequisites are met, awarding The Punk's Way; this is not a June 11-only deadline. Some daytime and evening candidates depend on school and job state.";
juneCalendarData["2011-06-28"].interactions[0][3]="Yomenaido bookstore restock and fishing-related book opportunity: Short on Cash and Expert Fishing. Tanaka's June 26 Tuesday continuation is recorded as a separate TV Shopping interaction.";
juneCalendarData["2011-06-05"].interactions[0][3]="Sunday: new daytime route, several quests, TV shopping and store restock. TV Shopping offers Jingi Fundoshi + 2 Slimming Food (¥11,800) OR Inaba Trout + Amber Seema (¥2,980); choose one set only. The same offer airs through Tuesday, June 7. If using the fish bundle for Quest 20, Amber Seema can be used while saving Inaba Trout for Quest 32.";
juneCalendarData["2011-06-12"].interactions[0][3]="Phone invitation may arrive. Boxed-lunch cooking opportunity and Sunday TV shopping. TV Shopping offers Fire Suppressor + 2 Herbal Pill (¥4,980) OR Balm of Life + 4 Curse Paper (¥2,980); choose one set only. The same offer remains through Tuesday, June 14.";
juneCalendarData["2011-06-19"].interactions[0][3]="Sunday TV shopping and Croco Fur restock; evening is restricted. TenSquare3's XBSX table lists Agent Set (¥19,400), Tsukesage (¥19,800), Cool Trunks (¥9,800), Summer Trunks (¥9,800), Striped Bikini (¥24,980) and Trim Bikini (¥24,980) from today. The Vita checklist instead lists Agent Suit and Tsukesage from June 11; its detailed Tsukesage entry says it is available as soon as Okina unlocks. The detailed Vita Cleaning Uniform entry agrees with June 19 and requires starting the Hospital Janitor job and visiting the hospital at least once; the separate GameFAQs Item List says to work as Janitor once. TenSquare3 instead lists the uniform June 11 after accepting the job. Check the actual shop inventory and preserve the conflict. TV offers: Power Belt + 2 Herbal Pill (¥4,980) OR Huge Fish + 4 Ice Cube (¥9,800); choose one set only. The same offer remains through Tuesday, June 21; June 20 is the clearer continuation opportunity.";
juneCalendarData["2011-06-26"].interactions[0][3]="Sunday TV shopping and regular activities resume. Offers: Myth-like Sword + 2 Herbal Pill (¥9,800) OR 2 Purifying/Purified Salt + 2 Segaki Rice. Best-supported listing: 2 Purifying Salt + 2 Segaki Rice for ¥3,980 (GameFAQs XBSX Tanaka guide, GameFAQs Vita Activities, and Megami Tensei Wiki). SAMURAI GAMERS instead lists ¥3,900, while the Vita Activities table spells the item “Purified Salt.” Keep the source conflict visible; ¥3,980 / Purifying Salt is the stronger candidate, not direct Switch confirmation. Check the in-game offer. Choose one set only; the same program remains through Tuesday, June 28.";
const juneTanakaContinuationWindows={
 "2011-06-06":["June 5","June 7","The same June 5 bundles remain on the home TV if no set has been ordered; only one set can be purchased. This is the Monday continuation, not a new bundle. Evening is available."],
 "2011-06-07":["June 5","June 7","Final scheduled day for the June 5 offer. If no set has been ordered, choose one of the same two June 5 bundles from the home TV; only one set can be purchased."],
 "2011-06-13":["June 12","June 14","The same June 12 bundles remain on the home TV if no set has been ordered; only one set can be purchased. This is the Monday continuation, not a new bundle."],
 "2011-06-14":["June 12","June 14","Final scheduled day for the June 12 offer. The evening is restricted by the story schedule, so TV access is not guaranteed; if possible, order on June 12 or 13."],
 "2011-06-20":["June 19","June 21","The same June 19 bundles remain on the home TV if no set has been ordered; only one set can be purchased. This is the Monday continuation, not a new bundle."],
 "2011-06-21":["June 19","June 21","Final scheduled day for the June 19 offer. The investigation evening is story-occupied/home-only; do not assume the TV program can be selected. If possible, order on June 19 or 20."],
 "2011-06-27":["June 26","June 28","The same June 26 bundles remain on the home TV if no set has been ordered; only one set can be purchased. This is the Monday continuation, not a new bundle."],
 "2011-06-28":["June 26","June 28","Final scheduled day for the June 26 offer. If no set has been ordered, the same one-set choice remains on the home TV; no new bundle is offered."]
};
for(const [date,[start,end,detail]] of Object.entries(juneTanakaContinuationWindows))juneCalendarData[date].interactions.push(["TV Shopping · "+start+" offer window","At home · TV (evening)","Conditional",detail+" Tanaka's Amazing Commodities airs Sunday, Monday and Tuesday in Golden."]);
juneCalendarData["2011-06-04"].interactions[0][3]="Final day to rescue Kanji from Steamy Bathhouse. If Kanji is not rescued by the June 4 deadline, the story reaches a game-over condition. Evening is home-only; complete the current dungeon before the deadline.";
juneCalendarData["2011-06-04"].priorities=["Final day to rescue Kanji from Steamy Bathhouse by June 4; if already rescued, this deadline no longer applies. The evening is home-only."];
juneCalendarData["2011-06-04"].missables=["Kanji rescue deadline: clear Steamy Bathhouse by June 4 or reach a game-over condition."];
juneCalendarData["2011-06-11"].phoneInvitations=[["Yukiko","Phone invitation for the June 12 outing","Zoel's chronological walkthrough places the call at home on June 11; the Golden calendar matrix marks Phone 1 on June 12. Accept if the call appears; the exact trigger date remains disputed."]];
juneCalendarData["2011-06-11"].invitationTriggers=[["Yukiko","Phone invitation trigger and condition","The call is indexed on June 11 by Zoel, while the Golden calendar matrix marks Phone 1 on June 12. Accept the call to unlock the conditional June 12 outing; preserve the timing conflict."]];
juneCalendarData["2011-06-11"].missables=["Check for Yukiko's conditional phone invitation at home; Zoel places it June 11 while the Golden calendar marks Phone 1 on June 12. Accepting it is required for the June 12 outing."];
juneCalendarData["2011-06-12"].invitationTriggers=[["Yukiko outing prerequisite","Accepted phone invitation","The June 12 outing is available only if Yukiko's prior phone invitation was received and accepted. The call date remains disputed between June 11 and June 12."]];
juneCalendarData["2011-06-12"].optionalOutings=[["Yukiko","Conditional invitation outing","Available only if the prior phone invitation was received and accepted. Zoel places the call June 11; the Golden calendar matrix instead marks Phone 1 on June 12. This is separate from regular meetings and special day-off invitations."]];
juneCalendarData["2011-06-12"].missables=["Conditional Yukiko outing: only available if the disputed phone invitation was received and accepted; this is not a special day-off invite."];
juneCalendarData["2011-06-17"].interactions[0][3]="School campout occupies daytime and evening. “Eat it” requires Courage Rank 4 (Daring) for Chie/Yukiko points; later “Don't do this” requires Expression Rank 3 (Persuasive) for Expression. Zoel's PS4-listed/Vita-body guide calls the first choice “Let's eat”; Switch-listed GameFAQs and other Golden guides use “Eat it.”";
juneCalendarData["2011-06-17"].priorities=["School campout restricts ordinary free time. Courage Rank 4 (Daring) unlocks “Eat it” for Chie/Yukiko points; Expression Rank 3 (Persuasive) unlocks the later “Don't do this” choice for Expression."];
juneCalendarData["2011-06-17"].missables=["School campout choice pair: “Eat it” requires Courage Rank 4 (Daring) for Chie/Yukiko points; “Don't do this” requires Expression Rank 3 (Persuasive) for Expression. Zoel's PS4-listed/Vita-body guide uses “Let's eat” for the first choice; Switch-listed GameFAQs and other Golden guides use “Eat it.” These are conditional dialogue options, not separate Social Link events."];



const juneDailyMeetings={
"01":[["Priestess","Moon","Strength","Aeon"],["Devil","Chariot"],"Optional evening shopping interaction is separately indexed."],
"02":[["Sun"],["Justice","Tower","Devil"],"Rainy-day schedule; check outdoor-activity restrictions."],
"03":[[],["Hierophant","Devil"],"No standard daytime meetings listed; quest-based access remains separate."],
"04":[[],[],"No standard daytime meetings listed; evening is occupied by story events."],
"05":[["Magician","Chariot","Death","Jester","Aeon"],["Justice","Jester","Priestess","Chariot"],"Multiple candidates are rank- and route-dependent; the special daytime route and night meetings are separate."],
"06":[[],["Hierophant"],"Daytime is occupied by a fixed story event."],
"07":[[],["Justice","Moon","Magician"],"Daytime is occupied by a fixed school event."],
"08":[[],[],"Daytime is unavailable and evening is occupied by story events."],
"09":[["Priestess","Moon","Strength","Sun"],["Devil","Tower"],"New route unlocks and quest prerequisites affect individual candidates."],
"10":[["Jester"],["Justice","Devil","Sun","Jester","Priestess","Magician"],"The daytime and evening lists are separate; rank and job conditions apply."],
"11":[["Magician","Chariot","Emperor","Strength","Temperance","Aeon","Jester"],["Justice","Jester"],"The daily guide lists several daytime candidates and two evening candidates; a phone invitation for the following day is received at home tonight."],
"12":[["Aeon","Death"],["Hierophant","Priestess","Chariot"],"A date-specific invitation and boxed-lunch activity are separately indexed."],
"13":[["Magician","Priestess","Chariot","Sun","Temperance"],["Hierophant","Strength","Emperor"],"A room-entry story trigger for the following day is separate from the Social Link meeting list. No separate lunch invitation is verified for this date."],
"14":[["Sun"],[],"Evening is occupied by a fixed event."],
"15":[[],["Justice","Jester","Chariot"],"Daytime is occupied by a fixed event."],
"16":[[],["Hierophant","Devil","Tower","Emperor"],"Daytime is occupied by a fixed school event."],
"17":[[],[],"School campout occupies normal daytime and nighttime activity."],
"18":[[],[],"School campout continues; evening is home-only."],
"19":[["Aeon","Emperor","Death"],[],"Evening is occupied by a story event."],
"20":[["Magician","Chariot","Priestess","Sun","Temperance"],["Hierophant","Strength","Emperor"],"Rank and matching-Persona requirements can affect whether a meeting advances."],
"21":[["Sun"],[],"Evening is occupied by a story event."],
"22":[[],[],"Daytime and evening are occupied by story events."],
"23":[[],[],"Daytime and evening are occupied by story events."],
"24":[["Moon","Temperance"],["Justice","Devil","Sun"],"The daily guide lists a limited set of daytime and nighttime candidates; story progression may add non-slot errands."],
"25":[[],[],"The date is occupied by the rescue sequence; no regular meetings are listed."],
"26":[["Aeon","Death","Emperor","Jester","Magician"],["Justice","Jester","Priestess","Chariot","Hanged Man"],"Candidates remain conditional on rank, matching Persona, and prior quest progress."],
"27":[["Magician","Chariot","Priestess","Hanged Man","Sun","Temperance"],["Hierophant","Strength","Emperor"],"The guide lists a daytime set and a separate evening set."],
"28":[["Chariot","Priestess","Strength","Sun","Hanged Man","Jester"],["Justice","Tower","Jester","Moon","Magician"],"Quest progress and rank requirements may affect individual meetings."],
"29":[["Priestess","Emperor","Strength","Moon","Hanged Man","Aeon"],["Hierophant","Devil","Chariot"],"A boxed-lunch opportunity is separate from the meeting lists."],
"30":[["Magician","Chariot","Priestess","Emperor","Strength","Sun","Moon","Hanged Man"],["Hierophant","Devil","Tower"],"Classroom answer and rank/Persona conditions can affect progression."]
};
for(const [day,[dayArcana,nightArcana,note]] of Object.entries(juneDailyMeetings)){
 const record=juneCalendarData["2011-06-"+day];
 record.dayLinks=dayArcana.map(arc=>[arc+" Arcana","Daytime","Neoseeker daily walkthrough candidate; conditional, not guaranteed."]);
 record.nightLinks=nightArcana.map(arc=>[arc+" Arcana","Nighttime","Neoseeker daily walkthrough candidate; conditional, not guaranteed."]);
 record.availabilitySource="Neoseeker June daily walkthrough";
 record.availabilityNotes=note;
}


// Named candidates are mapped from Neoseeker's date-specific June meeting lists.
// Locations use independent Social Link location references; alternate club routes and
// source-level location differences remain explicit. A listed candidate is not guaranteed.
const juneNamedCandidateMap = {
  Magician: [
    ["Yosuke", "Classroom Building 2F (school days) / Junes or Shopping District North (days off)", "Magician route; exact day-off meeting point can vary. Evening listings are optional hangouts, not automatically rank-up events."]
  ],
  Priestess: [
    ["Yukiko", "Classroom Building 1F (school days) / Shopping District South (days off)", "Priestess route; rank progression depends on the current rank and a matching Persona."]
  ],
  Emperor: [
    ["Kanji", "Practice Building 1F (school days) / Shopping District North near Tatsumi Textiles (days off)", "Emperor link becomes available from June 9 after the schoolgirl introduction; rain and story state can affect availability."]
  ],
  Hierophant: [
    ["Dojima", "Dojima Residence · living room", "Night availability depends on whether Dojima is home; Nanako and Dojima compete for the same family evening."]
  ],
  Chariot: [
    ["Chie", "Yasogami High · school rooftop (school days) / Shopping District South (days off)", "Daytime Social Link candidate. Night listings are optional evening hangouts, not automatically rank-up events."]
  ],
  Justice: [
    ["Nanako", "Dojima Residence · living room", "Night availability varies with Dojima's schedule and story/dungeon state."]
  ],
  Strength: [
    ["Kou/Daisuke", "Yasogami High · Sports Field by the Emergency Exit on Tue/Thu/Sat when not raining; Classroom Building 2F for other school-day meetings / Shopping District North on days off", "Kou Ichijo is the Basketball route; Daisuke Nagase is the Soccer route. Only the character matching the player's joined club is available."]
  ],
  "Hanged Man": [
    ["Naoki", "Yasogami High · Classroom Building 1F (initial conversations) / Shopping District North near Konishi Liquor (later meetings)", "Requires the post-June-8 introduction and repeated conversations; the Social Link itself requires Understanding Rank 3."]
  ],
  Death: [
    ["Hisano", "Samegawa Flood Plain · Riverbank", "Sunday/holiday daytime route; requires Devil Social Link Rank 4 before the Death link can begin."]
  ],
  Temperance: [
    ["Eri", "South Shopping District · Bus Stop (Daycare job)", "Requires accepting the Daycare job; Monday, Friday and Saturday shifts. A meeting-list entry does not prove the job was accepted."]
  ],
  Devil: [
    ["Sayoko", "South Shopping District · Bus Stop (Hospital Janitor job)", "Requires accepting the Hospital Janitor job; Wednesday, Thursday and Friday night shifts. The Devil link begins after the required initial work progression."]
  ],
  Tower: [
    ["Shu", "South Shopping District · Bus Stop (Tutor job)", "Requires accepting the Tutor job; Tuesday, Thursday and Saturday night shifts. The Tower link is job-gated."]
  ],
  Sun: [
    ["Ayane/Yumi", "Yasogami High · Practice Building (floor differs across location references)", "Ayane Matsunaga is the Music route; Yumi Ozawa is the Drama route. Only the character matching the joined club is available. hXcHector lists Practice Building 1F; the Steam schedule lists 2F. Preserve the floor disagreement."]
  ],
  Moon: [
    ["Ai", "Yasogami High · Classroom Building 1F near the shoe lockers", "Requires Strength Social Link Rank 4 and Courage Rank 3 to begin; daytime cut-class invitations are conditional. Evening candidate listings are hangouts, not automatically rank-up events."]
  ],
  Jester: [
    ["Adachi", "Junes Department Store (daytime) / Shopping District South near the gas station (night)", "Jester availability changes by rank and story progression; day/night candidates are not interchangeable."]
  ],
  Aeon: [
    ["Marie", "Shopping District South · outside the Velvet Room", "Requires the Aeon link to be unlocked; poem/Velvet Room interactions and outdoor meeting candidates are distinct."]
  ]
};
function juneNamedMeetingRows(arcanas, date, slot) {
  const weekday = new Date(date + "T12:00:00Z").getUTCDay();
  const schoolDay = weekday >= 1 && weekday <= 5;
  return arcanas.flatMap(arcana => (juneNamedCandidateMap[arcana] || []).map(([name, location, condition]) => {
    let place = location;
    if (arcana === "Magician" && !schoolDay) place = "Junes Department Store / Shopping District North";
    if (arcana === "Priestess" && !schoolDay) place = "Shopping District South";
    if (arcana === "Chariot" && !schoolDay) place = "Shopping District South";
    if (arcana === "Strength" && !schoolDay) place = "Shopping District North";
    if (arcana === "Emperor" && !schoolDay) place = "Shopping District North near Tatsumi Textiles";
    if (arcana === "Jester") place = slot === "Daytime" ? "Junes Department Store" : "Shopping District South near the gas station";
    if (["Justice", "Hierophant"].includes(arcana)) place = "Dojima Residence · living room";
    if (["Devil", "Tower", "Temperance"].includes(arcana)) place = "South Shopping District · Bus Stop / relevant job site";
    if (arcana === "Sun") place = schoolDay ? "Yasogami High · Practice Building (1F/2F source disagreement)" : "Club-route availability is school-day dependent; no off-day location assumed";
    if (["Moon", "Magician", "Strength", "Sun", "Emperor"].includes(arcana) && slot === "Nighttime") place = "Central Shopping District · optional evening hangout (exact point not specified by the daily guide)";
    if (arcana === "Chariot" && slot === "Nighttime") place = "Shopping District South · optional evening hangout";
    if (arcana === "Priestess" && slot === "Nighttime") place = "Shopping District South · optional evening hangout";
    const kind = ["Magician", "Priestess", "Chariot", "Moon", "Strength", "Sun", "Emperor"].includes(arcana) && slot === "Nighttime"
      ? " Neoseeker lists an evening candidate; the Golden calendar describes party-member/school-friend appearances as evening hangouts, not necessarily a Social Link rank-up."
      : "";
    return [name, place, "Neoseeker June daily walkthrough candidate; conditional, not guaranteed. " + condition + kind];
  }));
}
for (const [day, [dayArcanas, nightArcanas]] of Object.entries(juneDailyMeetings)) {
  const date = "2011-06-" + day;
  const record = juneCalendarData[date];
  record.dayLinks = juneNamedMeetingRows(dayArcanas, date, "Daytime");
  record.nightLinks = juneNamedMeetingRows(nightArcanas, date, "Nighttime");
  record.availabilitySource = "Neoseeker June daily walkthrough; locations cross-referenced against hXcHector Social Links and Steam Community schedule (location caveats retained)";
  record.availabilityNotes += " Named candidates replace generic Arcana labels. Club routes remain alternatives; candidate lists are source-listed opportunities, not guaranteed appearances or confirmed rank-up availability.";
}
