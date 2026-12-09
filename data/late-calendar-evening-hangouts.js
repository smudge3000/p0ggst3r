// INABA LOG — late-calendar optional evening hangout candidates.
// Research-only positive-candidate extraction from TenSquare3's per-Social-Link table.
// NOT a date-by-date positive/negative availability audit; absence from this file means unknown.
// XBSX-labelled shared Golden reference; not direct North American Switch capture.
// Ordinary nighttime rank-up candidates, phone calls, day-off invitations and outings are separate.

const lateCalendarEveningHangoutGroups = [
  {character:"Yosuke",arcana:"Magician",groups:[
    {sequence:"A",dates:["12/09","12/13","12/16","12/20","12/23"]},
    {sequence:"B",dates:["12/13","12/16","12/20","12/23"],requiresPreviousEvent:true},
    {sequence:"A",dates:["01/13","01/17"]},
    {sequence:"B",dates:["01/17","01/24","01/27","01/31"],requiresPreviousEvent:true},
    {sequence:"C",dates:["01/24","01/27","01/31"],requiresPreviousEvent:true,requiresPreviousSequence:"B"},
    {sequence:"A",dates:["02/01","02/03"]},
    {sequence:"B",dates:["02/01","02/03"],relationshipCondition:"Rank 8/9/10 (Romance)"}
  ]},
  {character:"Yukiko",arcana:"Priestess",groups:[
    {sequence:"A",dates:["12/12","12/15","12/19","12/22"]},
    {sequence:"B",dates:["12/12","12/15","12/19","12/22"],requiresPreviousEvent:true},
    {sequence:"A",dates:["01/12","01/16","01/19","01/23","01/26","01/30"]},
    {sequence:"B",dates:["01/16","01/19","01/23","01/26","01/30"],requiresPreviousEvent:true},
    {sequence:"A",dates:["02/01","02/03"],relationshipCondition:"Below Rank 4, or Rank 10 (Romance)"},
    {sequence:"B",dates:["02/01","02/03"],relationshipCondition:"Rank 8/9/10 (Romance)"}
  ]},
  {character:"Chie",arcana:"Chariot",groups:[
    {sequence:"A",dates:["12/10","12/14","12/21"]},
    {sequence:"B",dates:["12/17","12/21"]},
    {sequence:"C",dates:["12/17","12/21"],relationshipCondition:"Rank 9/10 (Romance)"},
    {sequence:"A",dates:["01/13","01/15","01/18","01/27","01/29"]},
    {sequence:"B",dates:["01/15","01/18","01/29"],requiresPreviousEvent:true},
    {sequence:"C",dates:["01/25","01/29"]},
    {sequence:"A",dates:["02/01","02/05"]},
    {sequence:"B",dates:["02/01","02/05"],relationshipCondition:"Rank 9/10 (Romance)"}
  ]},
  {character:"Kanji",arcana:"Emperor",groups:[
    {sequence:"A",dates:["12/08","12/12","12/15","12/19","12/22"]},
    {sequence:"B",dates:["12/12","12/15","12/19","12/22"],requiresPreviousEvent:true},
    {sequence:"A",dates:["01/12","01/16","01/19","01/23","01/26","01/30"]},
    {sequence:"B",dates:["01/16","01/19","01/23","01/26","01/30"],requiresPreviousEvent:true},
    {sequence:"A",dates:["02/01","02/03"]}
  ]},
  {character:"Rise",arcana:"Lovers",groups:[
    {sequence:"A",dates:["12/08","12/12","12/15","12/22"],rankCondition:"Knowledge Rank 4"},
    {sequence:"B",dates:["12/12","12/15","12/22"],requiresPreviousEvent:true},
    {sequence:"C",dates:["12/12","12/15","12/22"],relationshipCondition:"Rank 8/9/10 (Romance)"},
    {sequence:"A",dates:["01/12","01/16","01/19","01/23","01/26","01/30"]},
    {sequence:"B",dates:["01/16","01/19","01/23","01/26","01/30"],requiresPreviousEvent:true},
    {sequence:"A",dates:["02/02","02/03"]},
    {sequence:"B",dates:["02/02","02/03"],relationshipCondition:"Rank 8/9/10 (Romance)"}
  ]},
  {character:"Naoto",arcana:"Fortune",groups:[
    {sequence:"A",dates:["12/10","12/14","12/21"]},
    {sequence:"B",dates:["12/17","12/21"]},
    {sequence:"C",dates:["12/17","12/21"],relationshipCondition:"Rank 9/10 (Romance)"},
    {sequence:"A",dates:["01/11","01/14","01/18","01/21","01/25","01/28"]},
    {sequence:"B",dates:["01/14","01/18","01/21","01/25","01/28"],requiresPreviousEvent:true},
    {sequence:"A",dates:["02/01","02/05"]},
    {sequence:"B",dates:["02/01","02/05"],relationshipCondition:"Rank 9/10 (Romance)"}
  ]},
  {character:"Daisuke",arcana:"Strength",route:"Football",groups:[
    {sequence:"A",dates:["12/12","12/19"],rankCondition:"Below Rank 7, or Rank 10"},
    {sequence:"A",dates:["01/16","01/23","01/30"],rankCondition:"Below Rank 7, or Rank 10"},
    {sequence:"A",dates:["02/02","02/04"],rankCondition:"Below Rank 7, or Rank 10",sourceDateAnomaly:"The source prints 03/01 in this February group; retained separately below, not normalized."}
  ]},
  {character:"Kou",arcana:"Strength",route:"Basketball",groups:[
    {sequence:"A",dates:["12/12"],rankCondition:"Below Rank 4, or Above Rank 9"},
    {sequence:"B",dates:["12/19"],rankCondition:"Below Rank 4, or Above Rank 9",requiresSkippedDate:"12/12"},
    {sequence:"A",dates:["01/16","01/23","01/30"],rankCondition:"Below Rank 4, or Above Rank 9"},
    {sequence:"A",dates:["02/02","02/04"],rankCondition:"Below Rank 4, or Above Rank 9",sourceDateAnomaly:"The source prints 03/01 in this February group; retained separately below, not normalized."}
  ]},
  {character:"Naoki",arcana:"Hanged Man",groups:[
    {sequence:"A",dates:["12/10","12/18"]},
    {sequence:"A",dates:["01/14","01/21","01/28"]},
    {sequence:"A",dates:["02/02","02/03","02/04"]}
  ]},
  {character:"Ai",arcana:"Moon",groups:[
    {sequence:"A",dates:["12/13"]},
    {sequence:"A",dates:["12/20"],rankCondition:"Below Rank 5"},
    {sequence:"B",dates:["12/20"],rankCondition:"Above Rank 6"},
    {sequence:"C",dates:["12/20"],relationshipCondition:"Rank 10 (Romance)"},
    {sequence:"A",dates:["01/10","01/17","01/24","01/31"]},
    {sequence:"A",dates:["02/01","02/03","02/04"]},
    {sequence:"B",dates:["02/01","02/03","02/04"],relationshipCondition:"Rank 10 (Romance)"}
  ]},
  {character:"Ayane",arcana:"Sun",route:"Music",groups:[
    {sequence:"A",dates:["12/09","12/16"]},
    {sequence:"A",dates:["01/13","01/20","01/27"]},
    {sequence:"A",dates:["02/02","02/03","02/04"]},
    {sequence:"B",dates:["02/02","02/03","02/04"],relationshipCondition:"Rank 9/10 (Romance)"}
  ]},
  {character:"Yumi",arcana:"Sun",route:"Drama",groups:[
    {sequence:"A",dates:["12/09"],relationshipCondition:"Below Rank 4, or Rank 10 (Romance)"},
    {sequence:"A",dates:["12/16"],relationshipCondition:"Below Rank 4, or Rank 10 (Platonic)"},
    {sequence:"B",dates:["12/16"],relationshipCondition:"Rank 10 (Romance)"},
    {sequence:"A",dates:["01/13","01/20","01/27"],relationshipCondition:"Below Rank 4, or Rank 10 (Romance)"},
    {sequence:"A",dates:["02/02","02/03","02/04"],relationshipCondition:"Below Rank 4, or Rank 10 (Platonic)"},
    {sequence:"B",dates:["02/02","02/03","02/04"],relationshipCondition:"Rank 10 (Romance)"}
  ]}
];

const lateCalendarEveningHangoutCandidates = (() => {
  const out = {};
  lateCalendarEveningHangoutGroups.forEach(link => link.groups.forEach(group => group.dates.forEach(mmdd => {
    const [month,day]=mmdd.split("/");
    const year=month==="02"||month==="01"? "2012":"2011";
    const date=year+"-"+month+"-"+day;
    (out[date] ||= []).push({
      character:link.character,arcana:link.arcana,route:link.route||"shared",
      sequence:group.sequence,requiresPreviousEvent:!!group.requiresPreviousEvent,
      requiresPreviousSequence:group.requiresPreviousSequence||null,
      requiresSkippedDate:group.requiresSkippedDate||null,
      rankCondition:group.rankCondition||null,
      relationshipCondition:group.relationshipCondition||null,
      timeSlot:"evening",candidateOnly:true
    });
  })));
  return out;
})();

// The malformed 03/01 date is retained as a source anomaly, not a playable-date assertion.
const lateCalendarEveningHangoutSourceAnomalies = [{
  character:"Daisuke / Kou",arcana:"Strength",route:"Football / Basketball",
  rawDate:"03/01",sourceContext:"Appears in both February Strength route tables before the 02/02 and 02/04 entries",
  sourceRows:[
    {character:"Daisuke",route:"Football",rawDates:["03/01","02/02","02/04"],rankCondition:"Below Rank 7, or Rank 10",previousEventRequirement:"not_listed"},
    {character:"Kou",route:"Basketball",rawDates:["03/01","02/02","02/04"],rankCondition:"Below Rank 4, or Above Rank 9",previousEventRequirement:"not_listed"}
  ],
  status:"source_conflict",normalizedDate:null,
  detail:"The TenSquare3 page prints 03/01 in both the Daisuke/Football and Kou/Basketball Strength tables, immediately before 02/02 and 02/04, but supplies no correction or independent date resolution. The two rows have distinct rank gates and neither prints a previous-hangout requirement. Do not normalize to March 1 or silently replace with February 1 without independent evidence."
}];

const lateCalendarEveningHangoutAudit = Object.fromEntries(
  Object.entries(lateCalendarEveningHangoutCandidates).map(([date,candidates])=>[
    date,{
      status:"indexed_unverified",applicability:"conditional",value:candidates,
      candidateListIsExhaustive:false,
      detail:"Positive candidate rows transcribed from TenSquare3's per-Social-Link Optional Events tables. Conditions and sequence requirements are preserved. This does not establish all eligible dates, universal availability, or negative findings; ordinary nighttime rank-up candidates are separate.",
      sources:["tenSquareOptionalEvents"]
    }
  ])
);

if(typeof module!=="undefined") module.exports={
  lateCalendarEveningHangoutGroups,lateCalendarEveningHangoutCandidates,
  lateCalendarEveningHangoutAudit,lateCalendarEveningHangoutSourceAnomalies
};
