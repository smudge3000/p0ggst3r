// Research-only calendar date-universe definition for Persona 4 Golden.
// Loaded as a dependency for the late-calendar research datebook; it does not alter date progression or player save data.
// Calendar labels, actual date progression, route-dependent skips and activity-slot availability are separate concepts.
const calendarDateUniverse = {
  id: "p4g-calendar-date-universe-2011-04-11-to-2012-03-20",
  schemaVersion: 1,
  game: "Persona 4 Golden",
  target: {
    platform: "Nintendo Switch",
    region: "North America",
    applicability: "Golden gameplay calendar; Switch-port parity is supported at broad content level, not by direct date-by-date Switch capture."
  },
  calendarRange: {
    startDate: "2011-04-11",
    endDate: "2012-03-20",
    inclusiveCalendarDays: 345,
    definition: "Calendar-label envelope, not a claim that every date is visited as an independently playable day on every route."
  },
  dateSegments: [
    {
      id: "calendar-segment-2011-04-11-through-2012-02-14",
      startDate: "2011-04-11",
      endDate: "2012-02-14",
      inclusiveCalendarDays: 310,
      classification: "main_calendar_envelope",
      note: "Includes ordinary activity dates, story-occupied dates and internal conditional time-jump windows. Individual slots and whether a date is reached depend on story progression."
    },
    {
      id: "calendar-segment-valentines-transition-2012-02-15",
      startDate: "2012-02-15",
      endDate: "2012-02-15",
      inclusiveCalendarDays: 1,
      classification: "story_transition_date",
      note: "A story date after the Valentine's event; the game then advances to March 19. Do not treat it as a normal free-time day."
    },
    {
      id: "calendar-segment-fixed-time-skip-2012-02-16-through-2012-03-18",
      startDate: "2012-02-16",
      endDate: "2012-03-18",
      inclusiveCalendarDays: 32,
      classification: "fixed_time_skip_interval",
      note: "Calendar dates crossed by the post-Valentine fast-forward; not separate daily activity opportunities."
    },
    {
      id: "calendar-segment-packing-2012-03-19",
      startDate: "2012-03-19",
      endDate: "2012-03-19",
      inclusiveCalendarDays: 1,
      classification: "story_only_packing_date",
      note: "The departure-preparation/packing day after the time jump. Keep as a story-date record, not an ordinary daily-plan date."
    },
    {
      id: "calendar-segment-final-playable-day-2012-03-20",
      startDate: "2012-03-20",
      endDate: "2012-03-20",
      inclusiveCalendarDays: 1,
      classification: "final_playable_day",
      note: "Final day in Inaba; limited, route-dependent farewell and ending itinerary."
    }
  ],
  timeJumpTransitions: [
    {
      id: "time-jump-magatsu-clear-before-deadline",
      trigger: "Magatsu Inaba is cleared before 2011-12-24",
      earliestStartDate: "2011-12-08",
      latestPreDeadlineDate: "2011-12-23",
      destinationDateCandidates: ["2011-12-23", "2011-12-24"],
      classification: "route_dependent_skip",
      skippedDateRange: "Variable subset of 2011-12-09 through 2011-12-23",
      note: "Clearing Magatsu Inaba early skips the remaining conditional dates. Sources disagree whether the return date is December 23 or December 24; preserve both candidates pending direct target-build observation."
    },
    {
      id: "time-jump-winter-break-2011-12-26",
      trigger: "Rest in the protagonist's room after the December 26 event",
      fromDate: "2011-12-26",
      destinationDate: "2011-12-31",
      classification: "fixed_story_skip",
      skippedDateRange: "2011-12-27 through 2011-12-30",
      skippedCalendarDays: 4
    },
    {
      id: "time-jump-new-year-2012-01-03-to-04",
      trigger: "January 3 story sequence concludes",
      fromDate: "2012-01-03",
      destinationDate: "2012-01-04",
      classification: "story_progression",
      skippedCalendarDays: 0,
      note: "January 4 is reached and story-occupied."
    },
    {
      id: "time-jump-new-year-2012-01-04-to-06",
      trigger: "January 4 story visit sequence",
      fromDate: "2012-01-04",
      destinationDate: "2012-01-06",
      classification: "fixed_story_skip",
      skippedDateRange: "2012-01-05 through 2012-01-05",
      skippedCalendarDays: 1
    },
    {
      id: "time-jump-new-year-2012-01-06-to-09",
      trigger: "January 6 story visit sequence",
      fromDate: "2012-01-06",
      destinationDate: "2012-01-09",
      classification: "fixed_story_skip",
      skippedDateRange: "2012-01-07 through 2012-01-08",
      skippedCalendarDays: 2
    },
    {
      id: "time-jump-post-valentines-2012-02-15",
      trigger: "February 15 story transition after Valentine's Day",
      fromDate: "2012-02-15",
      destinationDate: "2012-03-19",
      classification: "fixed_story_skip",
      skippedDateRange: "2012-02-16 through 2012-03-18",
      skippedCalendarDays: 32
    }
  ],
  sourceOutliers: [
    {
      id: "calendar-source-outlier-2012-03-21",
      date: "2012-03-21",
      sourceId: "megaten-golden-calendar",
      classification: "listed_after_final_playable_day",
      treatment: "Exclude from the playable date denominator unless direct North American Switch evidence establishes a player-controlled day.",
      note: "The Japanese-guidebook-derived calendar page lists March 21 after marking March 20 as the start/end date of Yomotsu Hirasaka. Multiple English Golden walkthrough references identify March 20 as the last day in Inaba/final playable day. Preserve this as a source outlier, not an additional playable date."
    }
  ],
  currentApplicationProjection: {
    function: "coverageDates()",
    sourceFile: "app/coverage.js",
    inclusiveRangeStart: "2011-04-11",
    inclusiveRangeEnd: "2012-03-20",
    excludedBySkippedLateDate: "2012-02-15 through 2012-03-19",
    returnedDateCount: 311,
    interpretation: "Current regular-guidance projection only. It omits the February 15 story-transition date and March 19 packing date along with the 32-day fixed skip. It is not the full calendar-label universe and must not be described as the total number of playable dates.",
    implementationStatus: "Research finding only; no application code changed."
  },
  coveragePolicy: {
    calendarLabelDenominator: 345,
    ordinaryDailyGuidanceDates: "Not yet calculated. The route-inclusive date grid includes story-occupied and restricted dates; it is not a count of ordinary free-time days.",
    storyOnlyDateRecords: ["2012-02-15", "2012-03-19"],
    fixedSkipIntervals: ["2011-12-27/2011-12-30", "2012-01-05/2012-01-05", "2012-01-07/2012-01-08", "2012-02-16/2012-03-18"],
    matrixExpansion: "Use the 306-date route-inclusive grid x 13 categories = 3,978 potential cells. This is not 3,978 activity opportunities. Track category applicability separately from evidence status; skipped dates are not verified no-entry."
  },
  applicabilityModel: {
    modelVersion: 1,
    calendarLabelCount: 345,
    fixedSkippedDateCount: 39,
    routeInclusiveDateLabelCount: 306,
    calculation: "345 calendar labels minus 39 fixed skipped labels = 306 labels reachable on at least one supported route. The December early-clear branch can skip a variable subset of December 9–23; those labels remain in the route-inclusive research grid because they are reachable on a route that delays the clear.",
    fixedSkipIntervals: [
      { startDate: "2011-12-27", endDate: "2011-12-30", days: 4 },
      { startDate: "2012-01-05", endDate: "2012-01-05", days: 1 },
      { startDate: "2012-01-07", endDate: "2012-01-08", days: 2 },
      { startDate: "2012-02-16", endDate: "2012-03-18", days: 32 }
    ],
    routeDependentRanges: [
      { startDate: "2011-12-09", endDate: "2011-12-23", condition: "Magatsu Inaba has not yet been cleared", effect: "An early clear skips the remaining dates; source-reported destination is December 23 or 24." }
    ],
    storyOccupiedAndRestrictedWindows: [
      { startDate: "2011-12-03", endDate: "2011-12-07", state: "story_occupied" },
      { startDate: "2011-12-08", endDate: "2011-12-08", state: "ordinary_slots_resume" },
      { startDate: "2011-12-09", endDate: "2011-12-23", state: "route_conditional" },
      { startDate: "2011-12-24", endDate: "2011-12-24", state: "deadline_day_restricted" },
      { startDate: "2011-12-25", endDate: "2011-12-25", state: "story_occupied" },
      { startDate: "2011-12-26", endDate: "2011-12-26", state: "restricted_day_home_evening" },
      { startDate: "2011-12-31", endDate: "2011-12-31", state: "story_occupied" },
      { startDate: "2012-01-01", endDate: "2012-01-01", state: "special_event_restricted" },
      { startDate: "2012-01-02", endDate: "2012-01-02", state: "restricted_movement" },
      { startDate: "2012-01-03", endDate: "2012-01-04", state: "story_occupied" },
      { startDate: "2012-01-06", endDate: "2012-01-06", state: "story_occupied" },
      { startDate: "2012-01-09", endDate: "2012-01-09", state: "story_return_date" },
      { startDate: "2012-02-06", endDate: "2012-02-10", state: "exam_restricted" },
      { startDate: "2012-02-11", endDate: "2012-02-14", state: "late_story_and_event_window" },
      { startDate: "2012-02-15", endDate: "2012-02-15", state: "story_transition" },
      { startDate: "2012-03-19", endDate: "2012-03-19", state: "story_only_packing" },
      { startDate: "2012-03-20", endDate: "2012-03-20", state: "final_playable_day" }
    ],
    coverageGrid: {
      categoryCount: 13,
      routeInclusiveDateCount: 306,
      potentialDateCategoryCells: 3978,
      existingDateCount: 192,
      existingClassificationCount: 2496,
      additionalDateCount: 114,
      additionalPotentialCells: 1482,
      categoryApplicability: "Separate from evidence status. Assess whether each category's opportunity window exists, is restricted, conditional or not applicable on each date. Do not convert non-applicability into verified_no_entry.",
      statusPolicy: "Preserve the existing seven evidence classifications. Applicability is a separate dimension."
    },
    previousProjectionCorrection: "coverageDates() returns 311 labels by excluding February 15–March 19. It includes seven fixed skipped labels (December 27–30, January 5, January 7–8) and omits the two story dates February 15 and March 19. It is neither the route-inclusive date grid nor the ordinary free-time denominator."
  },
  provenance: {
    sourceIds: [
      "megaten-golden-calendar",
      "samurai-gamers-april",
      "neoseeker-february",
      "neoseeker-march",
      "zoel-gamefaqs-ps4",
      "rpgsite-switch-port",
      "slashgear-switch-port",
      "gamefaqsDecemberXbsx",
      "gamefaqsJanuaryXbsx",
      "gamefaqsSwitchListedVitaGuide",
      "neoseekerDecember"
    ],
    verificationStatus: "cross_source_supported_with_platform_and_date_scope_caveats",
    confidence: "high_for_calendar_envelope_and_December_and_February_transitions; medium_for_January_story_dates_due_to_platform_caveat_and_date_level_slot_applicability",
    platformNotes: "The target is North American Nintendo Switch. The GameFAQs Switch-listed RagingTasmanian walkthrough identifies itself in its body as a Vita guide; it is supplementary, not direct Switch observation. TenSquare3 December/January pages are XBSX-labelled shared Golden references. Switch-port reviews support broad content parity, not direct date-by-date capture.",
    lastChecked: "2026-12-02"
  }
};
