// INABA LOG — October 2011 Tanaka broadcast date conflict follow-up.
// Research-only inventory metadata. No player purchase or delivery state is inferred.
const octoberTanakaDateConflictFollowup = {
  scope:{
    dates:["2011-10-30","2011-10-31"],
    status:"new_independent_october31_evidence_conflicts_with_october30_tables",
    changesCoverageLedger:false,
    targetPlatform:"North American Nintendo Switch",
    spoilerBoundary:"Only date, bundle contents, price, source and schedule interpretation are recorded."
  },
  sharedBundleEvidence:{
    combo1:{items:["Ryugu Stone x1","Diet Food x2"],price:"¥14,000"},
    combo2:{items:["Bead Melon x1","Scapegoat Eggplant x1"],price:"¥9,800"},
    note:"The bundle contents and prices match across the reviewed October 30 and October 31 references. The unresolved dimension is the broadcast/offer date, not the item pair."
  },
  dateClaims:[
    {
      date:"2011-10-30",
      sources:[
        {name:"TenSquare3 — Tanaka's Amazing Commodities",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/tanakas-amazing-commodities",claim:"Lists both bundles on 10/30.",platform:"XBSX-labelled shared Golden reference"},
        {name:"Megami Tensei Wiki Fandom — Tanaka's Amazing Commodities",url:"https://megamitensei.fandom.com/wiki/Tanaka%27s_Amazing_Commodities",claim:"Search-indexed table lists both bundles on October 30.",platform:"Persona 4 Golden wiki; direct page retrieval unavailable"},
        {name:"Guias y Juegos — Tanaka's Amazing Commodities schedule",url:"https://guiasyjuegos.com/complete-el-calendario-de-productos-de-amazing-commodities-de-tanaka-para-persona-4-golden/",claim:"Search-indexed Spanish-language schedule lists both bundles on 30/10.",platform:"Translated/secondary guide; relationship to source tables not established"}
      ],
      status:"multiple_reference_date_claim"
    },
    {
      date:"2011-10-31",
      sources:[
        {name:"Megami Tensei Wiki — Tanaka table",url:"https://www.megatenwiki.com/wiki/Tanaka%27s_Amazing_Commodities",claim:"The current Golden Tanaka table lists both matching bundles on October 31.",platform:"Persona 4 Golden reference; direct page indexed"},
        {name:"Game8 — Tanaka Amazing Commodities item list",url:"https://game8.jp/p4/787642",claim:"Lists both matching bundles as starting October 31; its mechanics section says the program is available Sundays, which makes this Monday holiday date noteworthy.",platform:"Japanese Golden guide"},
        {name:"Game8 — October schedule",url:"https://game8.jp/p4/784988",claim:"Lists Tanaka TV Shopping on October 31, the compensatory holiday.",platform:"Japanese Golden guide"},
        {name:"AppMedia — October schedule",url:"https://appmedia.jp/p4g/76402300",claim:"Search-indexed October 31 entry lists the matching Tanaka bundles.",platform:"Japanese Golden guide; direct page retrieval unavailable"},
        {name:"TenSquare3 — Loot/Materials",url:"https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/loot-materials",claim:"Lists Ryugu Stone as a Tanaka item priced ¥14,000 with date 10/31; this is a separate section of the same TenSquare3 guide, not independent corroboration.",platform:"XBSX-labelled shared Golden reference"}
      ],
      status:"multiple_reference_date_claim_with_same_guide_internal_support"
    }
  ],
  reconciliation:{
    conclusion:"Do not retain the earlier claim that October 30 is single-source. October 30 is listed by TenSquare3 and an indexed Fandom table; October 31 is listed by the current Megami Tensei Wiki Golden table, Game8 and AppMedia. The two dates may reflect differing date conventions or source transcription, but the reviewed sources do not explain the discrepancy.",
    recommendation:"Preserve October 30 and October 31 as competing broadcast/offer dates. Do not duplicate the two bundles as separate broadcasts, and do not select one date as settled for Switch.",
    existingRecords:"Supersedes only the prior 'Oct 30 single-source' confidence note in data/october-category-crosscheck.js and data/october-shop-book-optional-metadata-followup.js. It does not alter the item pair or coverage ledger."
  }
};
