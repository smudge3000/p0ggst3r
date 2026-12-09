// INABA LOG — May 23–31, 2011 day/night activity index for Persona 4 Golden.
// Activity descriptions are original summaries. Availability is conditional where noted; see SOURCES.md.
const mayCalendarSources = {
  goldenCalendar: "megaten-golden-calendar",
  zoelWalkthrough: "zoel-gamefaqs-golden",
  samuraiMay: "samurai-gamers-may",
  socialActivities: "tensquare3-social-activities",
  keyDates: "playstationtrophies-key-dates",
  boxedLunches: "tensquare3-boxed-lunches",
  neoseekerMay: "neoseeker-may-daily-walkthrough",
  megatenJobs: "megatenwiki-part-time-jobs",
  rpgSiteJobs: "rpgsite-part-time-jobs"
};
const mayCalendarVerification = {
  weather: "cross-checked",
  dailyEvents: "cross-checked",
  socialLinks: "source-supported",
  sources: ["goldenCalendar","samuraiMay","zoelWalkthrough","socialActivities","keyDates"],
  guidePolicy: "Neoseeker is the default route-oriented day-by-day guide; Zoel is a second opinion for chronological details and alternate availability. Neither is universally authoritative. Keep their candidate lists distinct; in-game observation takes precedence.",
  dateNotes: {
    "2011-05-23": { labels: ["Both guides list it", "Check in-game"], note: "Candidate names broadly align, but Yosuke’s May 23 location conflicts: Zoel lists Junes while general weekday location references say Classroom Building 2F. Keep both claims visible; individual availability still depends on the save." },
    "2011-05-24": { labels: ["Guide disagreement", "Check in-game"], note: "The Golden calendar lists an additional nighttime Sun-Arcana opportunity that Zoel omits. Retain it as an alternate-source candidate, not a guaranteed appearance." },
    "2011-05-25": { labels: ["Guide disagreement", "Conditional", "Check in-game"], note: "Neoseeker lists three new night jobs (Pub Dishwasher, Hospital Janitor and Tutor), while Zoel lists Hospital Janitor and Tutor only. The current job note had omitted Pub Dishwasher and incorrectly grouped the already-existing Origami Crane Folder with new night jobs. Pub Dishwasher is at Shiroku Pub; its Understanding gate differs across references (Rank 2 in Megami Tensei Wiki, Reliable/Rank 3 in Neoseeker, and no gate stated by RPG Site). Hospital Janitor requires Diligence Rank 3 and Tutor requires Understanding Rank 5 in the cross-checked job table. Treat job applications, actual shifts, and job-linked Social Link progress as separate steps; check the in-game job prompt." },
    "2011-05-26": { labels: ["Conditional", "Check in-game"], note: "The classroom answer is fixed; night access and job-linked availability depend on the accepted job, completed shifts, and evening permission." },
    "2011-05-27": { labels: ["Guide disagreement", "Check in-game"], note: "Daytime and nighttime candidate lists differ. Do not list Shu on Friday May 27: both date-specific walkthrough lists omit him and the Tutor job/Tower link runs Tuesday, Thursday and Saturday nights. The fixed-date link's rank can also change its available time window." },
    "2011-05-28": { labels: ["Guide disagreement", "Check in-game"], note: "Some sources list an additional daytime Aeon-Arcana opportunity. Treat it as an alternate candidate, not a universal schedule." },
    "2011-05-29": { labels: ["Conditional", "Guide disagreement", "Check in-game"], note: "The Strength-Arcana day-off invitation depends on the prior phone call and route/rank conditions. Guides word the dialogue choice differently; follow the actual in-game prompt. Some sources also list an additional daytime Aeon-Arcana opportunity." },
    "2011-05-30": { labels: ["Guide disagreement", "Check in-game"], note: "The Jester-Arcana opportunity differs across guides and is rank-dependent. Do not assume a specific time slot." },
    "2011-05-31": { labels: ["Guide disagreement", "Check in-game"], note: "Some nighttime candidate lists differ. Keep alternate guide candidates separate rather than combining them into a guaranteed schedule." }
  },
  note: "Day/night candidates are source-supported, not guaranteed. Neoseeker and Zoel remain distinct walkthrough references; the Golden calendar is supporting evidence for weather, fixed events and its separate availability matrix. Resolve disagreements further only when a deadline, missable, unlock, prerequisite or major planning decision is affected. Otherwise document the difference and check in-game."
};
const mayCalendarData = {
  "2011-05-23": {
    weekday:"Monday", weather:["Rain","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","Junes (Zoel Vita) / Classroom Building 2F (weekday location references)","May 23 location conflict: Zoel’s Vita daybook lists Junes, while general P4G weekday location guides place Yosuke in Classroom Building 2F. Keep both source claims visible and check in-game; neither is direct North American Switch observation."],
      ["Chie","School roof","Schedule candidate; school availability can vary."],
      ["Yukiko","School lobby","Schedule candidate; clear the current dungeon if required."],
      ["Ayane/Yumi","Practice Building 1F (hXcHector) / 2F (Steam schedule)","Sun route: Ayane is the Music Club route; Yumi is the Drama Club route. Only the character matching the joined club is available. Preserve the Practice Building floor disagreement rather than choosing one."],
      ["Eri","Bus stop","Day-care route; requires the job and suitable schedule."],
      ["Margaret","Velvet Room","Requires Empress link already unlocked."],
      ["Fox","Tatsuhime Shrine","Can accept/report requests; rain is favourable for Fox availability."]
    ],
    nightLinks:[["Nanako","Dojima residence","Justice link; check rank and family schedule."],["Kou/Daisuke","Strength route · nighttime candidate","Neoseeker lists a nighttime Strength candidate on May 23; compare with club-route progression and check availability in-game."]],
    eveningHangouts:[["Kou/Daisuke","Shopping District (exact sub-area not specified)","Optional Strength-route evening hangout. Only the character matching the joined club applies: Daisuke (Football/Soccer) or Kou (Basketball). The TenSquare3 per-link table lists both route variants; its Basketball entry gives a below-Rank-4 or above-Rank-6 condition, while the Football entry lists no rank gate. The separate Social Activities index lists Daisuke only."]],
    interactions:[
      ["Potential day-care shift","Afternoon · Day Care","Conditional","Monday is an eligible Day Care Assistant workday. If the job has been accepted, the afternoon is not rainy (the morning is rainy, then weather clears), so a shift may be available. Job acceptance and a completed shift are separate from Eri’s Social Link."],
      ["Quest 18 · Book Exchange","After school","Available","Speak to the reader near the bookstore in South Shopping District. The request asks for a Peach Seed; obtain it from a dungeon chest."],
      ["Fridge · Ham","Evening at home","Available","Check the fridge. This is a small home interaction, not a cooking event."]
    ],
    priorities:["Pick up Quest 18 if you have not already.","If you want the optional Daisuke evening hangout, compare it with Nanako or home time before choosing."]
  },
  "2011-05-24": {
    weekday:"Tuesday", weather:["Cloudy","Clear","Clear"], freeTime:{day:"Available",night:"Available"}, fox:"Bad",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Chie","School roof","Schedule candidate."],["Yukiko","School lobby","Schedule candidate."],
      ["Kou/Daisuke","Sports Field (Emergency Exit; Tuesday/Thursday/Saturday when dry)","Strength route: Kou is the Basketball Club character; Daisuke is the Soccer Club character. Only the joined-club character is available. The general location guide also lists Classroom Building 2F for other school-day meetings."],
      ["Ayane/Yumi","Practice Building 1F (hXcHector) / 2F (Steam schedule)","Sun route: Ayane is the Music Club route; Yumi is the Drama Club route. Only the character matching the joined club is available. Preserve the Practice Building floor disagreement rather than choosing one."],["Margaret","Velvet Room","Requires Empress link unlocked."],
      ["Fox","Tatsuhime Shrine","Fox requests may be handled, but the Fox mood is Bad today."]
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link; check current rank and family availability."],["Sun club members","Shopping district","The Golden calendar matrix lists a night opportunity, while Zoel’s date walkthrough omits it; retain as a review candidate, not a confirmed appearance."]],
    eveningHangouts:[["Yosuke","Shopping District (exact sub-area not specified)","Optional evening hangout listed in TenSquare3’s per-link event index. A second follow-up event is listed for this date only after the previous hangout; this is separate from regular nighttime Social Link candidates."],["Ai","Shopping District (exact sub-area not specified)","Optional Moon-route evening hangout listed in TenSquare3’s per-link Optional Events index. The separate Social Activities Breakdown has no May 24 entry, so preserve the source-list difference."]],
    interactions:[
      ["Boxed lunch · Sweet & Sour Pork","Evening at home","Conditional","Only if Kanji has been rescued and the cooking event is available. Correct choice: potato starch. Chie and Nagase are listed as liking this lunch."],
      ["Fusion forecast · Andras","Velvet Room","Conditional","Use Andras as a fusion ingredient. SAMURAI GAMERS describes the result as a Wind skill, while the Golden Calendar specifies Resist Wind; preserve the source wording conflict and verify the in-game forecast before relying on the exact skill."]
    ],
    priorities:["If Kanji is not rescued, do not plan around the boxed-lunch event; it is not available in the user's current save state."]
  },
  "2011-05-25": {
    weekday:"Wednesday", weather:["Clear","Clear","Clear"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yukiko","School lobby","Schedule candidate."],["Adachi","South Shopping District","Neoseeker lists a daytime Jester candidate; the Golden Calendar makes Jester timing rank-dependent, so check the actual window in-game."],["Marie","Velvet Room","Neoseeker lists a daytime Aeon candidate; requires Marie’s link to be available on this save."],["Kou/Daisuke","Classroom Building 2F","Strength route: Kou is the Basketball Club character; Daisuke is the Soccer Club character. Only the joined-club character is available. The field location is listed for Tuesday/Thursday/Saturday when dry."],
      ["Ai","School lobby","Moon link; requires the school-lobby introduction / prerequisites."],
      ["Ayane/Yumi","Practice Building 1F (hXcHector) / 2F (Steam schedule)","Sun route: Ayane is the Music Club route; Yumi is the Drama Club route. Only the character matching the joined club is available. Preserve the Practice Building floor disagreement rather than choosing one."],["Margaret","Velvet Room","Requires Empress link unlocked."],
      ["Fox","Tatsuhime Shrine","Fox request activity."]
    ],
    nightLinks:[["Nanako","Dojima residence","Justice link."],["Adachi","South Shopping District","Jester is listed as a nighttime opportunity on this date; exact timing remains rank-dependent."],["Chie","Location not specified in Neoseeker excerpt · Chariot route","Neoseeker lists Chie as a nighttime candidate; this is a source-specific availability candidate, not a guarantee."],["Sayoko","Location not specified in Neoseeker excerpt · Devil route","Neoseeker lists Sayoko at night; requires the Hospital Janitor job and the relevant shift/link prerequisites."]],
    eveningHangouts:[["Chie","Shopping District (exact sub-area not specified)","Optional evening hangout; both TenSquare3’s Social Activities Breakdown and per-link Optional Events index list May 25. This is separate from Neoseeker’s nighttime Chariot candidate."]],
    interactions:[
      ["New night jobs posted","After school · Shopping District bulletin board / Shiroku Pub at night","Available","Three new night jobs are listed: Pub Dishwasher at Shiroku Pub (Understanding requirement disputed: Rank 2 in Megami Tensei Wiki, Reliable/Rank 3 in Neoseeker, and no gate stated by RPG Site), Hospital Janitor via the bus stop (Diligence Rank 3 / Strong; Devil link), and Tutor via the bus stop (Understanding Rank 5 / Saintly; Tower link). Zoel's Vita walkthrough lists the Hospital Janitor and Tutor but omits Pub Dishwasher. Origami Crane Folder is a pre-existing work-table job, not one of the new night jobs. Applying/accepting a job is separate from completing shifts and meeting Social Link prerequisites. Steam’s P4G Social Links guide and Zoel’s Vita Social Link section say the Hospital Janitor job must be worked twice before Sayoko’s Devil link begins. Neoseeker’s dedicated Sayoko page instead says the link starts on the first day. Preserve this source disagreement; do not mark the first shift as confirmed link activation without in-game confirmation."],
      ["Ai day-off invitation","After school / phone","Conditional","A day-off invitation from Ai is listed for this date; it depends on the relevant introduction and whether the invitation is received."],
      ["Fusion forecast · Aeon","Velvet Room","Conditional","Fuse an Aeon Persona for the Agilao forecast effect."]
    ],
    priorities:["Visit the north Shopping District bulletin board and accept any jobs you want to use; the job is the prerequisite for its associated link."]
  },
  "2011-05-26": {
    weekday:"Thursday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Good",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","School 2F","Schedule candidate; school location."],["Chie","School roof","Schedule candidate."],
      ["Yukiko","School lobby","Schedule candidate."],["Ai","School lobby","Moon link; depends on introduction and rank."],
      ["Kou/Daisuke","Sports Field (Emergency Exit; Tuesday/Thursday/Saturday when dry)","Strength route: Kou is the Basketball Club character; Daisuke is the Soccer Club character. Only the joined-club character is available. The general location guide also lists Classroom Building 2F for other school-day meetings."],["Ayane/Yumi","Practice Building 1F (hXcHector) / 2F (Steam schedule)","Sun route: Ayane is the Music Club route; Yumi is the Drama Club route. Only the character matching the joined club is available. Preserve the Practice Building floor disagreement rather than choosing one."],
      ["Margaret","Velvet Room","Requires Empress link unlocked."],["Fox","Tatsuhime Shrine","Fox request activity; Good mood reduces SP recovery cost."]
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link."],["Sayoko","Hospital","Devil link is listed after the second hospital shift; job prerequisite applies."],["Shu","Tutor route","Tower link through the Tutor job; accept/work the job first."]],
    interactions:[
      ["Classroom answer","Morning class","Available","Answer: Attendance logs. Raises Expression and gives a relationship boost with Yosuke."],
      ["Nighttime access unlock","Evening · Dojima residence","Conditional","Accept at least one night job from the bulletin board first, then speak to Dojima to unlock going out on nights he is home. Merely seeing a job posting is not enough; accepting the job is the trigger. This does not mean a shift has been worked. Devil and Tower link activation have their own job/shift prerequisites."]
    ],
    priorities:["Take the classroom answer for the Expression increase and Yosuke relationship points.","If you accepted a night job, this is a good date to check Dojima's permission / evening access."]
  },
  "2011-05-27": {
    weekday:"Friday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Ai","School lobby","Moon link; school schedule."],["Eri","Bus stop","Temperance link; day-care job required."],["Adachi","South Shopping District","Neoseeker lists a daytime Jester candidate; rank and time window are save-dependent."],
      ["Margaret","Velvet Room","Requires Empress link unlocked."],["Fox","Tatsuhime Shrine","Fox request activity."],
    ],
    nightLinks:[["Nanako","Dojima residence","Justice link."],["Sayoko","Hospital","Requires Hospital Janitor job and sufficient shifts."],["Adachi","South Shopping District","Jester is a rank-dependent night opportunity in the Golden calendar matrix; confirm your current rank’s window in-game."],["Ayane/Yumi","Sun route","Neoseeker lists the joined-club Sun candidate at night; TenSquare3 separately lists an Ayane evening hangout. Keep the two source records distinct."],["Yukiko","Location not specified in Neoseeker excerpt · Priestess route","Neoseeker lists a nighttime Priestess candidate; verify current rank and availability."],["Yosuke","Location not specified in Neoseeker excerpt · Magician route","Neoseeker lists a nighttime Magician candidate; verify in-game availability."]],
    eveningHangouts:[["Yosuke","Shopping District (exact sub-area not specified)","Optional evening hangout listed in TenSquare3’s per-link event index. A follow-up event requires the previous Yosuke hangout."],["Yukiko","Shopping District (exact sub-area not specified)","Optional evening hangout listed in TenSquare3’s per-link event index. A follow-up event requires the previous Yukiko hangout."],["Ayane/Yumi","Shopping District (exact sub-area not specified)","Optional Sun-route evening hangout. Ayane is the Music Club route; Yumi is the Drama Club route. Only the joined-club character applies. TenSquare3 lists Ayane without a rank gate and Yumi below Rank 4 or Rank 10 (romance). The separate Social Activities index lists Ayane only."]],
    interactions:[
      ["Potential day-care shift","Afternoon · Day Care","Conditional","Friday is an eligible Day Care Assistant workday. If the job has been accepted, the cloudy afternoon is non-rainy, so a shift may be available. Job acceptance and a completed shift are separate from Eri’s Social Link."],
    ],
    priorities:["Check Adachi if you are pursuing Jester; the date is specifically listed, but his rank controls the time window."]
  },
  "2011-05-28": {
    weekday:"Saturday", weather:["Rain","Clear","Clear"], freeTime:{day:"Available",night:"Available"}, fox:"Bad",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","School 2F","Schedule candidate."],["Chie","School roof","Schedule candidate."],
      ["Yukiko","School lobby","Schedule candidate."],["Marie","Velvet Room","Neoseeker lists a daytime Aeon candidate; check Marie’s link availability."],["Kou/Daisuke","Sports Field / Strength route","Neoseeker lists the joined-club Strength candidate on Saturday; route and weather conditions apply."],["Eri","Bus stop","Temperance/day-care route."],
      ["Margaret","Velvet Room","Requires Empress link unlocked."],["Fox","Tatsuhime Shrine","Fox requests; mood is Bad today."],
      
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link; TenSquare3 lists a Rank 3 milestone on May 28, conditional on your current progress."],["Shu","Tutor route","Requires Tutor job."]],
    phoneInvitations:[["Strength-club phone invitation (Daisuke/Kou route)","Evening at home · May 28","Conditional; may invite the player to May 29","Zoel's Vita guide specifically names Daisuke; the GameFAQs Vita/XBSX guide describes a Strength call from Daisuke or Kou depending on the club route. Accepting the call is the trigger, not the May 29 outing or the Golden Calendar special invite."]],
    invitationTriggers:[["Strength-club call eligibility","May 28 evening","Source conflict · route/rank/dungeon dependent","Zoel's Vita guide says Daisuke's call is random and does not occur above Strength Rank 4. GameFAQs Vita/XBSX sources distinguish Kou/Basketball (no call at Rank 4 or higher) from Daisuke/Soccer (no route-specific Rank 4 gate, but no call if maxed). The Vita/XBSX guide also requires the Steamy Bathhouse cleared before the May 29 outing. Preserve the differing route/rank rules; do not collapse them into one gate."]],
    interactions:[
      ["Potential day-care shift","Afternoon · Day Care","Conditional","Saturday is an eligible Day Care Assistant workday. The morning is rainy but the afternoon is clear; if the job has been accepted, the afternoon shift is weather-eligible. Job acceptance and a completed shift are separate from Eri’s Social Link."],
      ["Potential night job shifts","Evening","Conditional","Pub Dishwasher can be worked any night if accepted. Tutor is available Tuesday/Thursday/Saturday if accepted and Understanding is Rank 5. Hospital Janitor is Wednesday/Thursday/Friday, so it is not a Saturday shift. Job acceptance and actual work are separate; no shift is assumed."],
      ["Fusion forecast · King Frost","Velvet Room","Conditional","Fuse King Frost to receive Growth 1."]
    ],
    priorities:["If Daisuke/Kou calls, accept the invitation if you want the optional May 29 outing and Witch Detective book opportunity."]
  },
  "2011-05-29": {
    weekday:"Sunday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","Junes","Schedule candidate."],["Marie","Velvet Room","Neoseeker lists a daytime Aeon candidate; check Marie’s link availability."],["Margaret","Velvet Room","Requires Empress link unlocked."],
      ["Fox","Tatsuhime Shrine","Fox request activity."]
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link."],["Yukiko","Location not specified in Neoseeker excerpt · Priestess route","Neoseeker lists a nighttime Priestess candidate; TenSquare3 separately lists an optional evening hangout. Check availability and avoid double-counting."],["Chie","Location not specified in Neoseeker excerpt · Chariot route","Neoseeker lists a nighttime Chariot candidate; treat as a source-specific candidate, not a guaranteed appearance."]],
    phoneInvitations:[["Strength Phone1 date marker (Golden Calendar)","May 29 · call target/date not specified","Indexed marker only","The Golden Calendar legend defines Phone1 as a call from that Social Link and places the Strength marker on May 29; Zoel's Vita guide places Daisuke's call on May 28 evening. These may be the same trigger recorded on different dates or separate route events; the sources do not establish the relationship. Preserve a date/source conflict, not a second confirmed call."]],
    invitationTriggers:[["Golden Calendar Strength Phone1 marker","May 29","Target unresolved","The Golden Calendar's Phone1 marker is distinct from its Special Chariot/Strength invite, but its relationship to Zoel's May 28 Daisuke call is unresolved. Do not infer a second confirmed call or assign a target date."]],
    dayOffInvites:[["Strength-club day-off outing · Witch Detective","May 29 daytime · meeting point not specified by the guides","Requires accepted May 28 call and Steamy Bathhouse cleared","If the May 28 call was received and accepted, the Strength-club outing can occur. The Golden Calendar choice table says choose 'Sure' then 'Thanks' to receive Witch Detective. Route-specific call rank gates conflict across Zoel's Vita guide and GameFAQs Vita/XBSX sources; hXcHector additionally says Kanji must be rescued before May 29, while the consulted Vita/XBSX book guides do not state that as a book prerequisite. Preserve this Kanji-gate conflict; see the May 28 invitation trigger. This is the accepted activity, not the phone call itself."]],
    optionalOutings:[["Special Chariot / Strength invitation","May 29 daytime · Golden Calendar special invite","Only if Kanji has been rescued","The Golden Calendar lists +10 points each for Chariot and Strength, conditional on Kanji having been rescued. Keep this separate from the May 28 phone trigger and the Witch Detective day-off outing. The sources do not establish whether it uses the same time slot; do not double-count it as a second guaranteed appointment."]],
    missables:["Witch Detective book — missable reward from the May 29 Strength-club outing; requires the accepted May 28 call and Steamy Bathhouse cleared. Choose 'Sure' then 'Thanks' per the Golden Calendar. hXcHector says Kanji must be rescued before May 29 for the book; GameFAQs Vita/XBSX book guides instead list the accepted Strength call, Steamy Bathhouse clear and route-specific rank gates. The Golden Calendar separately makes its Chariot/Strength special invite Kanji-dependent. Preserve the disagreement; do not treat the special-invite gate as proof of the book gate."],
    eveningHangouts:[["Yukiko","Shopping District (exact sub-area not specified)","Optional evening hangout listed in both TenSquare3’s Social Activities Breakdown and per-link Optional Events index; a follow-up event requires the previous Yukiko hangout."],["Chie","Shopping District (exact sub-area not specified)","Optional evening hangout listed in TenSquare3’s per-link Optional Events index; a follow-up event requires the previous Chie hangout. The separate Social Activities index lists Yukiko only."]],
    interactions:[
      ["Potential night job shift","Evening","Conditional","Pub Dishwasher is available any night if accepted. Tutor runs Tuesday/Thursday/Saturday and Hospital Janitor Wednesday/Thursday/Friday, so neither is a Sunday shift. No job acceptance or completed shift is assumed."],
      ["TV Shopping","At home / Sunday–Tuesday","Available","Tanaka’s May 29 program remains available through Tuesday, May 31. Choose only one set: Adios Shoes ×1 + Slimming Food ×2 for ¥5,980, or Medical Kit ×1 + Medicine ×4 for ¥2,980. SAMURAI GAMERS and the Golden-specific Tanaka page agree on the offers; the Tanaka page specifies the Sunday–Tuesday order window."]
    ],
    priorities:["If Kanji is still not rescued, the Golden Calendar Chariot/Strength special invite is unavailable; hXcHector also claims the Witch Detective book requires Kanji rescued, which conflicts with other book guides.","If the May 28 Daisuke/Kou call was accepted and the Steamy Bathhouse is cleared, prioritize the conditional outing if you want the missable Witch Detective book."]
  },
  "2011-05-30": {
    weekday:"Monday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Good",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Yosuke","School 2F","Magician link; a rank-up is listed as possible on this date. TenSquare3’s rank schedule lists Magician Rank 3 on May 30; your save’s prior progress determines whether it ranks up."],
      ["Chie","School roof","Schedule candidate."],["Yukiko","School lobby","Schedule candidate."],
      ["Eri","Bus stop","Temperance/day-care route."],["Adachi","South Shopping District","Neoseeker lists a daytime Jester candidate; the Golden Calendar notes that Jester timing varies by rank, so check the actual window in-game."],["Margaret","Velvet Room","Requires Empress link unlocked."],
      ["Fox","Tatsuhime Shrine","Fox request activity; Good mood reduces SP recovery cost."],
      
    ],
    nightLinks:[["Nanako","Dojima residence","Justice link."],["Adachi","South Shopping District","Neoseeker also lists a nighttime Jester candidate. Day/night availability changes by rank; do not assume both slots are simultaneously available."],["Kou/Daisuke","Strength route · nighttime candidate","Neoseeker lists a nighttime Strength candidate; compare with club-route progression and check in-game availability."]],
    eveningHangouts:[["Kou/Daisuke","Shopping District (exact sub-area not specified)","Optional Strength-route evening hangout listed in TenSquare3’s per-link event index for both club variants. Only the character matching the joined club applies: Daisuke (Football/Soccer) or Kou (Basketball). The Basketball entry lists a below-Rank-4 or above-Rank-6 condition; the Football entry lists no rank gate. This event is separate from the regular nighttime Strength candidate."]],
    interactions:[
      ["Potential day-care shift","Afternoon · Day Care","Conditional","Monday is an eligible Day Care Assistant workday. The afternoon is cloudy rather than rainy; if the job has been accepted, a shift may be available. This is separate from the expired-milk evening choice."],
      ["Potential night job shift","Evening","Conditional","Pub Dishwasher is available any night if accepted. Hospital Janitor runs Wednesday/Thursday/Friday and Tutor runs Tuesday/Thursday/Saturday, so neither is a Monday shift. The expired-milk fridge action also consumes the evening; choose between it and working or a Social Link."],
      ["TV Shopping · May 29 offer window","At home · TV","Conditional","Tanaka’s May 29 program remains available through Tuesday, May 31. If you have not already ordered, choose one set before the program ends: Adios Shoes ×1 + Slimming Food ×2 for ¥5,980, or Medical Kit ×1 + Medicine ×4 for ¥2,980. This is the same May 29 offer window, not a new Monday restock or a second order."],
      ["Adachi fixed-date opportunity","Time varies by Jester rank","Conditional","Neoseeker lists Adachi in both daytime and nighttime candidate lists, while the Golden Calendar says Jester availability changes with rank. This is a source-specific candidate conflict, not proof that both slots are open; check in-game."],
      ["School lesson","Morning class","Available","Knowledge increases; no special answer choice is indexed for this lesson."],
      ["Fridge · expired milk","Evening at home","Available","Eating it raises Courage and consumes the evening, so it replaces other night activities."]
    ],
    missables:["Time-limited fridge opportunity · expired milk — GameFAQs Activities (Vita) lists May 30 only; Megami Tensei Wiki (Fandom) Refrigerator page lists May 30–June 1. Eating it raises Courage but uses the evening. Preserve the disputed availability window; this is not the Witch Detective book missable."],
    priorities:["If you have not ordered Tanaka's May 29 set, today remains in the Sunday–Tuesday order window.","Choose between the expired milk's Courage increase and an evening Social Link / job; eating it uses the evening."]
  },
  "2011-05-31": {
    weekday:"Tuesday", weather:["Cloudy","Cloudy","Cloudy"], freeTime:{day:"Available",night:"Available"}, fox:"Normal",
    verification: mayCalendarVerification,
    dayLinks:[
      ["Chie","School roof","Schedule candidate."],["Yukiko","School lobby","Schedule candidate; TenSquare3 lists a Priestess Rank 4 milestone on May 31, conditional on your current link progress."],
      ["Kou/Daisuke","Sports Field (Emergency Exit; Tuesday/Thursday/Saturday when dry)","Strength route: Kou is the Basketball Club character; Daisuke is the Soccer Club character. Only the joined-club character is available. The general location guide also lists Classroom Building 2F for other school-day meetings."],["Ayane/Yumi","Practice Building 1F (hXcHector) / 2F (Steam schedule)","Sun route: Ayane is the Music Club route; Yumi is the Drama Club route. Only the character matching the joined club is available. Preserve the Practice Building floor disagreement rather than choosing one."],
      ["Margaret","Velvet Room","Requires Empress link unlocked."],["Fox","Tatsuhime Shrine","Fox request activity."]
    ],
    nightLinks:[["Dojima","Dojima residence","Hierophant link."],["Shu","Tutor route","Requires Tutor job."],["Ai","Location not specified in Neoseeker excerpt · Moon route","Neoseeker lists Ai as a nighttime candidate; TenSquare3 separately lists an optional evening hangout, so retain both source labels and check in-game."],["Yosuke","Location not specified in Neoseeker excerpt · Magician route","Neoseeker lists a nighttime Magician candidate; verify rank and availability in-game."]],
    eveningHangouts:[["Ai","Shopping District (exact sub-area not specified)","Optional evening hangout listed in TenSquare3’s Social Activities Breakdown."],["Yosuke","Shopping District (exact sub-area not specified)","Optional evening hangout listed in TenSquare3’s per-link Optional Events index. A follow-up event requires the previous Yosuke hangout; the separate Social Activities index lists Ai only."]],
    interactions:[
      ["Potential night job shifts","Evening","Conditional","Pub Dishwasher is available any night if accepted. Tutor is available Tuesday/Thursday/Saturday if accepted and Understanding is Rank 5. Hospital Janitor is Wednesday/Thursday/Friday, so it is not a Tuesday shift. Job acceptance and actual work are separate; no shift is assumed."],
      ["Boxed lunch · Yakiniku Bento","Evening at home","Conditional","Only if Kanji has been rescued and the cooking event is available. Correct choice: use soy sauce. Chie and Nagase are listed as liking this lunch."],
      ["Fusion forecast · Shiisaa","Velvet Room","Conditional","Use Shiisaa as a fusion ingredient for the forecast stat / bonus-EXP effect."],
      ["TV Shopping · May 29 offer window","At home · TV","Conditional","Tanaka’s May 29 program remains available through Tuesday, May 31. If you have not already ordered, choose one set before the program ends: Adios Shoes ×1 + Slimming Food ×2 for ¥5,980, or Medical Kit ×1 + Medicine ×4 for ¥2,980. This is the final day of the same May 29 offer window, not a new Tuesday restock or a second order."]
    ],
    priorities:["If you have not ordered the May 29 Tanaka set, May 31 is the final order day.","If Kanji is not rescued, the Yakiniku cooking event is unavailable in the current save state."]
  }
};
