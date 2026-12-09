// INABA LOG — October 2011 movie invitation and book-session evidence follow-up.
// Research-only metadata. No optional event scene, dialogue, character action or narrative outcome is recorded.
const octoberMovieBookSessionFollowup = {
  scope:{
    dates:["2011-10-01","2011-10-31"],
    status:"movie_invitation_trigger_partially_supported;_activity_index_date_not_reconciled;book_session_chronology_incomplete",
    changesCoverageLedger:false,
    targetPlatform:"North American Nintendo Switch",
    spoilerBoundary:"Only date, activity type, invitation-state labels, book chapter/session metadata, provenance and conflicts are recorded."
  },
  movieInvitation:{
    date:"2011-10-01",
    candidate:"Kanji movie invitation prompt",
    source:{
      name:"Neoseeker — Persona 4 Golden October walkthrough",
      url:"https://www.neoseeker.com/p4golden/October",
      claim:"The indexed October 1 entry says Kanji will text about watching a movie that day.",
      access:"search-indexed excerpt; direct page retrieval unavailable",
      platform:"Persona 4 Golden guide; platform unspecified"
    },
    corroboration:{
      name:"TenSquare3 — Movies & Dolls",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/movies-and-dolls",
      claim:"Lists the October movie title and Kanji as its favourite, but supplies monthly movie availability rather than an October 1 invitation trigger date.",
      access:"direct",
      platform:"XBSX-labelled shared Golden reference; not direct Switch capture"
    },
    activityIndexComparison:{
      source:"TenSquare3 — Social Links: Optional Events",
      url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-optional-events-base-values-and-responses",
      claim:"The October 12 entry in the per-Social-Link Optional Events index is a Study row. Separately, TenSquare3 Social Activities Breakdown / Movies indexes a Kanji movie outing candidate on October 12. These are distinct source tables and activity records; preserve the October 12 movie candidate without asserting that the October 1 text trigger led to it.",
      interpretation:"Do not relabel the October 12 Study marker as the October movie activity. The checked movie catalogue does not establish an October 12 outing date."
    },
    state:{
      trigger:"October 1 is a Neoseeker-listed candidate trigger for a Kanji movie text.",
      receipt:"The indexed wording supports a text/prompt being listed; no independent receipt record was found.",
      acceptance:"Not established by the movie catalogue or optional-activity index.",
      availability:"October movie is listed in the TenSquare3 catalogue; individual eligibility remains conditional on the game state and current dungeon-clear rule in the Vita Activities guide.",
      completion:"Not established.",
      confidence:"single selected-walkthrough trigger claim plus monthly movie-catalogue corroboration; no direct Switch capture"
    },
    unresolved:"The apparent October 1 trigger versus October 12 activity-index discrepancy is not resolved as two dates for the same movie event. The October 12 index row is explicitly Study; the movie resource is monthly-only. Preserve October 1 as the trigger candidate and do not invent an October 12 movie activity."
  },
  books:{
    farewellToMan:{
      chapters:2,
      price:"¥1,200",
      competingClaims:[
        {date:"2011-10-09",source:"GameFAQs Vita Item List",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/item-list",claim:"Bookstore acquisition date."},
        {date:"2011-10-10",source:"Megami Tensei Wiki — Farewell to Man",url:"https://www.megatenwiki.com/wiki/Farewell_to_Man",claim:"Golden Yomenaido availability begins October 10."},
        {date:"2011-10-12",source:"TenSquare3 Books Date Order and Sofa Order",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books",claim:"Both catalogue orderings list October 12; TenSquare3 October walkthrough and Privespa's October 12 daily chronology also list the title on that date."}
      ],
      reconciliation:"Preserve October 9/10/12 as competing first-stock/acquisition claims. The repeated October 12 evidence is stronger than a single route marker, but does not explain the Oct 9 Vita or Oct 10 Golden item-page entries. A selected-route October 12 book entry may be acquisition or reading unless its action is explicit."
    },
    catchingBugs:{
      chapters:3,
      price:"¥1,800",
      storeStartDate:"2011-06-11",
      sources:[
        {name:"TenSquare3 Books",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/books",claim:"Three-chapter book and listed bookstore chronology."},
        {name:"Megami Tensei Wiki — Catching Bugs",url:"https://www.megatenwiki.com/wiki/Catching_Bugs",claim:"Golden book profile confirms three chapters and bug-catching effect."},
        {name:"GameFAQs Vita walkthrough",url:"https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/walkthrough",claim:"October 7 selected-route entry records a completed Catching Bugs read."}
      ],
      reconciliation:"The October 7 completion marker is a selected-route result, not a complete chapter-by-chapter session chronology. Hyperspeed Reading permits two chapters per session; a three-chapter book still requires at least two sessions. The prior reading session/date and exact October session trail remain unestablished."
    }
  },
  sourcesAndLimitations:{
    privespaOctoberChronology:"https://privespa.org/p4g/story/10061120.html",
    privespaClaim:"Its October 12 chronology independently lists the bookstore new-release date for Farewell to Man; it does not establish an October 1 movie trigger.",
    switchEvidence:"No direct North American Nintendo Switch capture was found for the movie trigger or the disputed book dates."
  },
  coverage:{
    changesCoverageLedger:false,
    octoberStatus:"open",
    unresolvedCategories:["date-specific walkthrough candidate exhaustiveness","movie invitation trigger/receipt/acceptance/completion","book acquisition and reading-session chronology","ordinary shop stock","Daidara item-level dated inventory","Shiroku Pub item-level dated inventory","job acceptance and exact shift confirmation","full 13-category date-by-date closure"]
  }
};
if(typeof module!=="undefined") module.exports={octoberMovieBookSessionFollowup};
