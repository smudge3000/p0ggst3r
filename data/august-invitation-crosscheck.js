// INABA LOG — August invitation and homework-event cross-reference.
// Research-only source comparison. This does not alter date/category aggregate statuses.
const augustInvitationCrosscheck = [
  {
    date:"2011-08-05",
    topic:"Naoki invitation and optional evening hangouts",
    tenSquareClaims:[
      {type:"phone_call",character:"Naoki",condition:"Accept Naoki's Invite",source:"TenSquare3 Optional Events"},
      {type:"evening_hangout",characters:["Daisuke","Kou"],condition:"No condition on first sequence; follow-up explicitly See Previous Hangout",source:"TenSquare3 Optional Events"}
    ],
    independentCalendarClaim:{source:"Persona 4 Wiki August 2011 calendar",url:"https://persona4.fandom.com/wiki/August_2011",claim:"Naoki Konishi calls the protagonist to hang out on August 5 and the invitation awards Hanged Man and Emperor points."},
    conclusion:"The independent month calendar corroborates a dated Naoki call on August 5, while TenSquare separately records the phone-call response condition. Do not treat the phone call itself as proof that the player accepted or completed the daytime outing. The same date's Strength evening-hangout candidates are a separate activity."
  },
  {
    date:"2011-08-08",
    topic:"Ai invitation and optional evening hangout",
    tenSquareClaims:[
      {type:"phone_call",character:"Ai",condition:"Accept Ai's Invite",source:"TenSquare3 Optional Events"},
      {type:"evening_hangout",character:"Dojima",condition:"Sequence B/C follow-ups require the previous sequence",source:"TenSquare3 Optional Events"}
    ],
    independentCalendarClaim:{source:"Persona 4 Wiki August 2011 calendar",url:"https://persona4.fandom.com/wiki/August_2011",claim:"Ai Ebihara calls to hang out; if declined, the player may still make a Social Link with Chie, Yukiko or Eri."},
    conclusion:"Both sources place an Ai phone invitation on August 8. The fallback options are described by the month calendar, while the TenSquare table specifies the acceptance condition. This does not establish message receipt separately from the call, or prove the outing was accepted/completed."
  },
  {
    date:"2011-08-10",
    topic:"Strength invitation and Nanako response",
    tenSquareClaims:[
      {type:"phone_call",character:"Kou / Strength",condition:"Accept Strength's Invite",source:"TenSquare3 Optional Events"},
      {type:"phone_call",character:"Nanako / Justice",condition:"Below Rank 4 or Above Rank 7",source:"TenSquare3 Optional Events"}
    ],
    independentCalendarClaim:{source:"Persona 4 Wiki August 2011 calendar",url:"https://persona4.fandom.com/wiki/August_2011",claim:"Kou calls the protagonist to come to the room; the visit awards The O-Cha Way book and Strength/Justice points."},
    conclusion:"The month calendar corroborates a Kou/Strength home invitation on August 10 and identifies The O-Cha Way as a reward. TenSquare's table separately lists a Nanako phone-call row on the same date with a rank condition. Keep the two characters' invitation claims distinct; do not collapse them into one call or one outing."
  },
  {
    date:"2011-08-21",
    topic:"Romance-dependent phone-call rows",
    tenSquareClaims:[
      {type:"phone_call",characters:["Chie","Yukiko","Rise","Naoto"],condition:"Character-specific relationship/romance thresholds and reject-all option are listed in separate per-link rows",source:"TenSquare3 Optional Events"}
    ],
    independentCalendarClaim:{source:"Persona 4 Wiki August 2011 calendar",url:"https://persona4.fandom.com/wiki/August_2011",claim:"Ai calls to hang out and the player may receive the Sun Social Link instead; both alternatives can award The Divine Way book, with different Social Link points."},
    conclusion:"The sources describe multiple August 21 invitation systems: romance-dependent phone-call rows in TenSquare and an Ai-versus-Sun day-off invite with a book reward in the month calendar. They must remain separate by character, trigger and activity. Exact message/receipt/acceptance mechanics are not fully established by these summary claims."
  },
  {
    date:"2011-08-23",
    topic:"Nanako homework invitation chain",
    tenSquareClaims:[
      {date:"2011-08-23",type:"story_event",claim:"Accept Homework Invitation; response is recorded."},
      {date:"2011-08-24",type:"story_event",claim:"Homework event with Yosuke / Magician."},
      {date:"2011-08-25",type:"story_event",claim:"Homework event with Chie and Yukiko."},
      {date:"2011-08-26",type:"story_event",claim:"Homework event with a response choice."},
      {date:"2011-08-27",type:"story_event",claim:"Homework event with Kanji and Rise."},
      {date:"2011-08-28",type:"story_event",claim:"Homework event with a response choice."},
      {date:"2011-08-29",type:"story_event",claim:"Final homework night in the month route."}
    ],
    independentCalendarClaim:{source:"Persona 4 Wiki August 2011 calendar",url:"https://persona4.fandom.com/wiki/August_2011",claim:"The player is asked to help Nanako with homework on August 23; declining that day prevents helping on subsequent nights, followed by dated homework events August 24–29."},
    conclusion:"The independent month calendar clarifies the sequence as an August 23 invitation decision followed by a multi-night event window. TenSquare's per-link table distributes the accepted homework events and character point awards across later dates. Keep the initial invitation/decision separate from each completed homework night; do not infer a separate phone-message receipt stage from the table."
  }
];
if(typeof module!=="undefined") module.exports={augustInvitationCrosscheck};
