// INABA LOG — full-game evening hangout research extension.
// Research-only: not loaded by the application and never written to player saves.
// This file adds the previously un-audited early-calendar per-Social-Link candidates.
// Candidate dates are source-indexed possibilities, not guaranteed appearances.
// Source: TenSquare3, Social Links - Optional Events (XBSX-labelled shared Golden reference).
// Preserve route, prior-event and relationship/rank conditions; evening events occupy the evening slot.

const earlyCalendarEveningHangoutGroups = [
  {
    character: "Yosuke",
    arcana: "Magician",
    groups: [
      { sequence: "A", dates: ["04/19", "04/22", "04/29"] },
      { sequence: "A", dates: ["05/03", "05/20", "05/24", "05/27", "05/31"] },
      { sequence: "B", dates: ["05/20", "05/24", "05/27", "05/31"], requiresPreviousEvent: true }
    ]
  },
  {
    character: "Yukiko",
    arcana: "Priestess",
    groups: [
      { sequence: "A", dates: ["05/20", "05/27", "05/29"] },
      { sequence: "B", dates: ["05/27", "05/29"], requiresPreviousEvent: true }
    ]
  },
  {
    character: "Chie",
    arcana: "Chariot",
    groups: [
      { sequence: "A", dates: ["04/20", "04/24"] },
      { sequence: "A", dates: ["05/01", "05/04", "05/25", "05/29"] },
      { sequence: "B", dates: ["05/04", "05/25", "05/29"], requiresPreviousEvent: true }
    ]
  },
  {
    character: "Daisuke",
    arcana: "Strength",
    route: "Football",
    groups: [
      { sequence: "A", dates: ["04/25"] },
      { sequence: "A", dates: ["05/02", "05/23", "05/30"] }
    ]
  },
  {
    character: "Kou",
    arcana: "Strength",
    route: "Basketball",
    groups: [
      { sequence: "A", dates: ["04/25"], rankCondition: "Below Rank 4, or Above Rank 6" },
      { sequence: "A", dates: ["05/02", "05/23", "05/30"], rankCondition: "Below Rank 4, or Above Rank 6" }
    ]
  },
  {
    character: "Ai",
    arcana: "Moon",
    groups: [
      { sequence: "A", dates: ["05/24", "05/31"] }
    ]
  },
  {
    character: "Ayane",
    arcana: "Sun",
    route: "Music",
    groups: [
      { sequence: "A", dates: ["05/20", "05/27"] }
    ]
  },
  {
    character: "Yumi",
    arcana: "Sun",
    route: "Drama",
    relationshipCondition: "Below Rank 4, or Rank 10 (Romance)",
    groups: [
      { sequence: "A", dates: ["05/20", "05/27"] }
    ]
  }
];

const earlyCalendarEveningHangoutCandidates = (() => {
  const out = {};
  earlyCalendarEveningHangoutGroups.forEach(link => link.groups.forEach(group => group.dates.forEach(mmdd => {
    const [month, day] = mmdd.split("/");
    const date = "2011-" + month + "-" + day;
    (out[date] ||= []).push({
      character: link.character,
      arcana: link.arcana,
      route: link.route || "shared",
      sequence: group.sequence,
      requiresPreviousEvent: !!group.requiresPreviousEvent,
      rankCondition: group.rankCondition || null,
      relationshipCondition: link.relationshipCondition || null,
      timeSlot: "evening",
      candidateOnly: true
    });
  })));
  return out;
})();

const earlyCalendarEveningHangoutAudit = Object.fromEntries(
  Object.entries(earlyCalendarEveningHangoutCandidates).map(([date, candidates]) => [
    date,
    {
      status: "indexed_unverified",
      applicability: "conditional",
      value: candidates,
      candidateListIsExhaustive: false,
      detail: "TenSquare3's per-Social-Link Optional Events table indexes these character/date/sequence candidates. They are not guaranteed appearances. Preserve prior-event, route, rank and relationship conditions; taking an optional hangout occupies the evening slot. Ordinary nighttime Social Link rank-up candidates are separate.",
      sources: ["tenSquareOptionalEvents"]
    }
  ])
);

if (typeof module !== "undefined") {
  module.exports = {
    earlyCalendarEveningHangoutGroups,
    earlyCalendarEveningHangoutCandidates,
    earlyCalendarEveningHangoutAudit
  };
}
