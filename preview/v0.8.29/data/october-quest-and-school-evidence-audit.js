// INABA LOG — October 2011 quest and school-answer evidence audit.
// Research-only. Hangout content is excluded; no scene or narrative summaries.
// This supplement records source dates, prerequisites, rewards and conflicts without changing grid classifications.
const octoberQuestAndSchoolEvidenceAudit = [
  {
    dateRange:["2011-10-01","2011-10-31"],
    category:"quest_date_and_prerequisite_reconciliation",
    finding:"quest_46_to_53_date_conflicts_and_dependencies_preserved",
    records:[
      {quest:46,dates:[{date:"2011-09-28",source:"RPG Site Quest Guide",url:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards",claim:"Available September 28 after Quest 28."},{date:"2011-10-12",source:"Neoseeker October walkthrough",url:"https://www.neoseeker.com/p4golden/October",claim:"October 12 daily section repeats Quest 46 among available quests."}],prerequisite:"Quest 28",reward:"Bead",status:"date_conflict; September 28 is the explicit quest-guide availability date; October 12 repeat may be a reminder or route-dependent re-listing, not a second quest."},
      {quest:47,dates:[{date:"2011-10-12",source:"RPG Site Quest Guide",claim:"Available October 12; access to Okina City."},{date:"2011-10-13",source:"Megami Tensei Wiki Golden calendar",url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",claim:"Calendar lists Quest 47 on October 13."},{date:"2011-10-13_or_later",source:"Game8 October schedule",url:"https://game8.jp/p4/784988",claim:"Quest 37 completion and October 13 onward are listed as conditions."}],prerequisite:"Okina City access / Quest 37 condition differs by source",reward:"Disco Fan (RPG Site) / Juli Fan (older quest guide naming discrepancy)",status:"date_and_reward_label_conflict; do not normalize without item-catalogue reconciliation."},
      {quest:48,dates:[{date:"2011-10-08",source:"RPG Site Quest Guide",claim:"Available October 8."},{date:"2011-10-12",source:"Megami Tensei Wiki Golden calendar",claim:"Calendar groups Quests 48–50 on October 12."},{date:"2011-10-12_or_later",source:"Game8 October schedule",claim:"October 12 onward."}],prerequisite:"No prerequisite stated in RPG Site entry",reward:"35,000 yen",status:"date_conflict; retain October 8 and October 12+ claims."},
      {quest:49,dates:[{date:"2011-10-08",source:"RPG Site Quest Guide",claim:"Available October 8."},{date:"2011-10-12",source:"Megami Tensei Wiki Golden calendar",claim:"Calendar groups Quests 48–50 on October 12."},{date:"2011-10-12_or_later",source:"Game8 October schedule",claim:"October 12 onward."}],prerequisite:"No prerequisite stated in RPG Site entry",reward:"Understanding and Diligence increase",status:"date_conflict; retain October 8 and October 12+ claims."},
      {quest:50,dates:[{date:"2011-10-08",source:"RPG Site Quest Guide",claim:"Available October 8."},{date:"2011-10-12",source:"Megami Tensei Wiki Golden calendar",claim:"Calendar groups Quests 48–50 on October 12."},{date:"2011-10-12_or_later",source:"Game8 October schedule",claim:"October 12 onward."}],prerequisite:"No prerequisite stated in RPG Site entry",reward:"3 Physical Mirror",status:"date_conflict; retain October 8 and October 12+ claims."},
      {quest:51,dates:[{date:"2011-10-09",source:"RPG Site Quest Guide",claim:"Available October 9 after Quest 24."},{date:"2011-10-13",source:"Megami Tensei Wiki Golden calendar",claim:"Calendar lists Quest 51 on October 13."},{date:"2011-10-13_or_later",source:"Game8 October schedule",claim:"Quest 24 completion and October 13 onward."}],prerequisite:"Quest 24",reward:"40,000 yen",status:"date_conflict; Quest 24 gate agrees, date does not."},
      {quest:52,dates:[{date:"2011-10-09",source:"RPG Site Quest Guide",claim:"Available October 9 after Quest 28."},{date:"2011-10-13",source:"Megami Tensei Wiki Golden calendar",claim:"Calendar lists Quest 52 on October 13."},{date:"2011-10-13_to_11-23",source:"Game8 October schedule",claim:"Quest 36 completion and October 13–November 23 window."}],prerequisite:"Quest 28 (RPG Site) versus Quest 36 (Game8); do not collapse.",reward:"Chain Bead / Bead Chain label variant",status:"prerequisite_and_date_conflict; preserve both quest gates."},
      {quest:53,dates:[{date:"2011-10-31",source:"RPG Site Quest Guide",claim:"Available October 31 after Quest 52."},{date:"2011-10-31",source:"Megami Tensei Wiki Golden calendar",claim:"Quest 53 listed on October 31."},{date:"2011-10-31_to_11-23",source:"Game8 October schedule",claim:"Requires Quests 43 and 52; available October 31–November 23."}],prerequisite:"Quest 52 (RPG Site); Quests 43 and 52 (Game8)",reward:"3 Super Sonic",status:"date_cross_checked; prerequisite detail conflict remains."}
    ],
    sourceNotes:[
      {source:"RPG Site Persona 4 Golden Quest Guide",url:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards",claim:"Quest-specific date, prerequisite, location, reward and item-drop references; dated June 17, 2020."},
      {source:"Megami Tensei Wiki Golden Calendar",url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",claim:"October 12 groups Quests 48–50; October 13 lists 47, 51 and 52; October 31 lists 53. Page warns it is based on the Japanese guidebook and may contain date errors."},
      {source:"Game8 October schedule",url:"https://game8.jp/p4/784988",claim:"Japanese schedule gives October 13 onward conditions for 47, 51 and 52, with Quest 36 prerequisite for 52 and Quest 43 plus 52 for 53."},
      {source:"Neoseeker October walkthrough",url:"https://www.neoseeker.com/p4golden/October",claim:"October 12 section repeats Quest 46 and lists Quests 47–50; indexed excerpt only."}
    ],
    conclusion:"The October quest date list is not fully reconciled. Quest 46 is already explicitly available September 28 in RPG Site; its October 12 Neoseeker mention is retained as a repeat/route note, not a second quest. Quests 48–50 have October 8 versus October 12+ dates; 51–52 have October 9 versus October 13+ dates. Quest 47 also has October 12 versus October 13+ evidence and a reward-name mismatch. Quest 52 prerequisites differ (Quest 28 versus Quest 36). Quest 53 is consistently dated October 31, but the additional Quest 43 gate is source-specific. Keep all conflicts visible and check the in-game quest board; no aggregate cell is reclassified."
  },
  {
    dateRange:["2011-10-04","2011-10-20"],
    category:"classroom_answers_and_midterm_answers",
    finding:"october_regular_class_and_exam_answers_cross_checked",
    records:[
      {date:"2011-10-04",answer:"Tug of war",type:"classroom"},
      {date:"2011-10-05",answer:"The right edge",type:"classroom"},
      {date:"2011-10-08",answer:"Chicken",type:"classroom"},
      {date:"2011-10-11",answer:"Glass jars",type:"classroom"},
      {date:"2011-10-12",answer:"Turnips",type:"classroom"},
      {date:"2011-10-13",answer:"Ojisan",type:"classroom"},
      {date:"2011-10-14",answers:["Throat","The right edge"],type:"midterm"},
      {date:"2011-10-15",answers:["40 minutes","All of the above"],type:"midterm"},
      {date:"2011-10-17",answers:["Black and white bears","Ostrich"],type:"midterm"},
      {date:"2011-10-18",answers:["Math Girl","Glass jars"],type:"midterm"},
      {date:"2011-10-19",answers:["Fall","Plant resin"],type:"midterm"}
    ],
    evidence:[
      {source:"RPG Site classroom and exam answer guide",url:"https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions",claim:"Lists October 4–13 classroom answers and October 14–19 midterm answers."},
      {source:"VGKAMI classroom answer guide",url:"https://vgkami.com/persona-4-golden-complete-classroom-answers-guide/",claim:"Independently lists the same October classroom and midterm answer sequence."},
      {source:"GameFAQs 100% Guide (Vita)",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/walkthrough",claim:"Date-by-date October walkthrough provides a further guide cross-check; guide body identifies Vita."}
    ],
    conclusion:"October 4–13 classroom answers and October 14–19 midterm answers are cross-listed by RPG Site and VGKAMI. These are reusable school-answer facts, separate from free-time availability. The October 20 final exam day is a fixed school event; no new question/answer row is asserted here. No hangout content is included."
  },
  {
    date:"2011-10-09",
    category:"book_acquisition",
    finding:"farewell_to_man_bookstore_date_confirmed_by_vita_item_list",
    evidence:[{source:"GameFAQs 100% Guide (Vita), Item List",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list",claim:"Book list identifies Farewell to Man, price 1,200 yen, obtained at the bookstore on October 9."}],
    conclusion:"Retain October 9 as the sourced acquisition date and 1,200 yen as the listed price. The source is explicitly a Vita guide; it is not direct North American Switch capture. This is an acquisition record, not a reading-session schedule."
  },
  {
    dateRange:["2011-10-01","2011-10-31"],
    category:"research_completion_boundary",
    finding:"october_not_ready_to_close",
    openWork:["date-by-date walkthrough source and access audit for all 31 dates","full Social Link candidate and rank progression reconciliation","all books and reading-session dates, including quest/event rewards","daily job candidate filtering against exact weather and story slots","all TV-shopping and Tanaka offers, with item-level discrepancies","all scooter and outing candidates with trigger/receipt/acceptance/completion separation","complete missable and unique reward/equipment audit","all 13 categories reconciled to the 3,978-cell source ledger without unsupported status changes"],
    conclusion:"This batch strengthens quest, classroom, exam and book evidence but does not complete October. No November–March expansion is claimed in this file; finish October date-by-date before advancing."
  }
];
if(typeof module!=="undefined") module.exports={octoberQuestAndSchoolEvidenceAudit};
