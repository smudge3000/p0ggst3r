// INABA LOG — October 2011 cross-category evidence follow-up.
// Research-only. Does not change calendar-coverage-audit.js classifications or aggregate totals.
const octoberCategoryCrosscheck = [
  {
    dateRange:["2011-10-02","2011-10-30"],
    category:"shop_stock_and_tv_shopping",
    finding:"five_Tanaka_broadcast_dates_cross_checked",
    broadcastDates:[
      {date:"2011-10-02",offers:"Peach Battlesuit bundle; Red Goldfish and bait bundle",prices:["¥29,800","¥9,800"],sources:["TenSquare3 Tanaka guide","Megami Tensei Wiki Tanaka guide"]},
      {date:"2011-10-09",offers:"Nice Shoes bundle; Huge Fish and Dry Ice bundle",prices:["¥28,800","¥19,800"],sources:["TenSquare3 Tanaka guide","Megami Tensei Wiki Tanaka guide"]},
      {date:"2011-10-16",offers:"Red Battlesuit bundle; Physical Mirror and Magic Mirror bundle",prices:["¥29,800","¥19,800"],sources:["TenSquare3 Tanaka guide","Megami Tensei Wiki Tanaka guide"]},
      {date:"2011-10-23",offers:"Pure Assassin bundle; Chest Key and Prize Sticker bundle",prices:["¥29,800","¥6,800"],sources:["TenSquare3 Tanaka guide","Megami Tensei Wiki Tanaka guide"]},
      {date:"2011-10-30",offers:"Ryugu Stone bundle; Bead Melon and Scapegoat Eggplant bundle",prices:["¥14,000","¥9,800"],sources:["TenSquare3 Tanaka guide"]}
    ],
    evidence:[
      {source:"TenSquare3 Tanaka's Amazing Commodities",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities",claim:"Lists all five October broadcast dates and both offer combinations for each."},
      {source:"Megami Tensei Wiki Tanaka's Amazing Commodities",url:"https://megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities",claim:"Independently lists October 2, 9, 16 and 23 offer pairs; its currently indexed list does not include October 30."},
      {source:"Neoseeker October walkthrough",url:"https://www.neoseeker.com/p4golden/October",claim:"October 2 Neoseeker indexed section and both TenSquare3 Tanaka resource/daily tables label the Red Goldfish bundle add-on as Bread Crumbs x10; the Megami Tensei Wiki Tanaka table labels it Bait x10."}
    ],
    conclusion:"October 2/9/16/23 stock dates and offers are cross-listed by TenSquare3 and the Tanaka wiki. October 30 appears in TenSquare3 but not the wiki's current list, so retain it as single-source/indexed evidence rather than promote it to cross-checked. The October 2 second-item label differs between TenSquare3 (resource and daily tables: Bread Crumbs) and Megami Tensei Wiki (Tanaka table: Bait); preserve the source-specific conflict."
  },
  {
    date:"2011-10-09",
    category:"books",
    finding:"one_new_bookstore_acquisition_date_cross_checked",
    evidence:[
      {source:"GameFAQs Vita Item List",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list",claim:"Lists Farewell to Man as a bookstore acquisition on October 9."},
      {source:"TenSquare3 October walkthrough",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/october",claim:"Its October guide checklist records the book among the acquired/completed book records."}
    ],
    conclusion:"October 9 is supported as the dated bookstore acquisition for Farewell to Man. This single dated book entry does not establish that every other October date has no book-related action; reading owned books and new bookstore stock remain separate."
  },
  {
    dateRange:["2011-10-01","2011-10-31"],
    category:"job_shifts",
    finding:"weekday_and_weather_schedule_candidates_derived_not_save_confirmed",
    candidateShiftDates:{
      "day_care_monday":["2011-10-03","2011-10-10","2011-10-17","2011-10-24","2011-10-31"],
      "day_care_friday":["2011-10-07","2011-10-14","2011-10-21","2011-10-28"],
      "day_care_saturday":["2011-10-01","2011-10-08","2011-10-15","2011-10-22","2011-10-29"],
      "hospital_janitor_wednesday":["2011-10-05","2011-10-12","2011-10-19","2011-10-26"],
      "hospital_janitor_thursday":["2011-10-06","2011-10-13","2011-10-20","2011-10-27"],
      "hospital_janitor_friday":["2011-10-07","2011-10-14","2011-10-21","2011-10-28"],
      "tutor_tuesday":["2011-10-04","2011-10-11","2011-10-18","2011-10-25"],
      "tutor_thursday":["2011-10-06","2011-10-13","2011-10-20","2011-10-27"],
      "tutor_saturday":["2011-10-01","2011-10-08","2011-10-15","2011-10-22","2011-10-29"]
    },
    evidence:[
      {source:"Quest Compendium part-time jobs",url:"https://questcompendium.com/guides/persona-4-golden/part-time-jobs/",claim:"Day Care works Monday/Friday/Saturday in good weather; Hospital Janitor works Wednesday/Thursday/Friday nights; Tutor works Tuesday/Thursday/Saturday nights."},
      {source:"RPG Site part-time jobs",url:"https://www.rpgsite.net/feature/9822-persona-4-golden-part-time-jobs-every-job-requirements-rewards",claim:"Independently lists the same weekday patterns and the rain restriction for Day Care; also records job-specific stat prerequisites."},
      {source:"Golden calendar",url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",claim:"Provides date-specific three-period weather and fixed-event/time-slot restrictions."}
    ],
    conclusion:"The weekday candidate sets are derived from the published job schedules and October 2011 weekdays, not observed shift completions. Day Care candidates must be filtered for rain and all jobs must be filtered for story-occupied slots, job acceptance, stat gates and any special event. Pub Dishwasher is an any-night candidate but remains subject to story/time-slot availability. Do not mark each candidate date as a confirmed workable shift."
  },
  {
    dateRange:["2011-10-01","2011-10-31"],
    category:"optional_scooter_rides_and_outings",
    finding:"three_date_candidate_subset_preserved",
    candidateDates:["2011-10-02","2011-10-03","2011-10-26"],
    evidence:[
      {source:"Neoseeker October walkthrough",url:"https://www.neoseeker.com/p4golden/October",claim:"Indexed date sections list scooter availability candidates on October 2, October 3 and October 26."},
      {source:"Golden calendar",url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",claim:"Its ride markers are conditional on the current dungeon being cleared and are distinct from ordinary Social Link appointments."}
    ],
    conclusion:"Retain these as guide-listed ride candidates only. The date-specific invitation trigger, receipt, acceptance, actual ride availability and completion must remain separate states. The current evidence does not establish an exhaustive list of all possible October outings."
  },
  {
    dateRange:["2011-10-01","2011-10-31"],
    category:"fusion_forecasts",
    finding:"date_indexed_forecasts_already_present_in_canonical_datebook_and_calendar",
    evidence:[
      {source:"Golden calendar",url:"https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden",claim:"Lists October forecasts on October 1, 3, 4, 5, 8, 11, 12, 16, 21, 22, 23, 25, 26 and 31."},
      {source:"TenSquare3 Daily Fusion Forecast",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/daily-fusion-forecast",claim:"Provides a separate date-indexed forecast table; retain Persona/material requirements and guide platform caveat."}
    ],
    conclusion:"Reuse the existing canonical October forecast rows rather than duplicate or reclassify them in this supplement. A forecast is conditional on the specified Persona/material action; no forecast entry is not evidence that Velvet Room fusion is unavailable."
  }
];
if(typeof module!=="undefined") module.exports={octoberCategoryCrosscheck};
