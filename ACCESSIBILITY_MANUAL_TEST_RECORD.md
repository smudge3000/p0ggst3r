# Manual iPhone usability record

**Project:** Inaba Log / v0.8.30 candidate  
**Use case:** One user's personal guide, primarily in iPhone Safari  
**Current candidate:** v0.8.30 is unpublished and not currently accessible from the iPhone  
**Overall record status:** OPEN — iPhone touch/layout session NOT RUN

This record is intentionally scoped to the actual personal-use workflow. The goal is to confirm that the guide is comfortable and practical to use on the user's iPhone. It is not a multi-platform accessibility certification exercise.

## 1. Current test status

| Check | Status | Notes |
|---|---|---|
| iPhone Safari touch/layout, VoiceOver off | NOT RUN | Required practical session; wait for authorized exact v0.8.30 candidate access |
| Optional iPhone VoiceOver + Safari | NOT RUN | Retained for reference only; not a required acceptance gate |
| Android device testing | BLOCKED / NOT IN SCOPE | No Android device; not required for this personal-use target |
| Desktop keyboard/screen-reader testing | BLOCKED / NOT IN SCOPE | No desktop test environment; not required for this personal-use target |
| Large-text / browser zoom checks | NOT REQUIRED | Not part of the user's requested acceptance target |
| Exact 320 CSS px reflow check | NOT REQUIRED | Not part of the user's requested acceptance target |

Do not mark an unperformed session PASS. A blocked or optional test must not be represented as a failure of the personal-use workflow.

## 2. Candidate access rule

The v0.8.30 candidate is unpublished. The CI browser preview is temporary and local to the Actions runner, so it cannot be opened on the user's iPhone. The published v0.8.29 preview is not equivalent and must not be used as acceptance evidence for v0.8.30.

Do not publish or deploy v0.8.30 without explicit authorization. Until an authorized exact-candidate access method exists, the iPhone touch/layout session remains NOT RUN.

## 3. Required practical session — iPhone Safari, VoiceOver off

Complete this only when the exact v0.8.30 candidate is available through an authorized test URL.

### Session details

| Field | Record |
|---|---|
| Session ID | |
| Date and local time | |
| iPhone model | |
| iOS version | |
| Safari version | |
| Candidate URL and commit | |
| Network state | |
| Orientation(s) tested | |
| Result | NOT RUN |

### Checklist

| ID | Action | Expected result | Status | Notes |
|---|---|---|---|---|
| IP01 | Open the guide in Safari and navigate between the main sections | Pages/views load correctly; navigation is understandable | NOT RUN | |
| IP02 | Open and close the navigation drawer/menu | Opens and closes reliably with touch; no accidental activation | NOT RUN | |
| IP03 | Tap each main destination | Correct destination opens and navigation remains usable | NOT RUN | |
| IP04 | Scroll long pages, lists and tables | Content remains reachable; scrolling does not jump or get trapped | NOT RUN | |
| IP05 | Use the guide in portrait orientation | Important information and controls remain visible and usable | NOT RUN | |
| IP06 | Rotate to landscape and continue using it | Layout remains understandable; no critical controls are clipped | NOT RUN | |
| IP07 | Review dark-mode pages, cards, tables and form controls | Text, boundaries and selected states are comfortable to distinguish | NOT RUN | |
| IP08 | Use the most important planning interactions and checkboxes | Controls are easy to tap; state changes are clear and persist as designed | NOT RUN | |
| IP09 | Use browser back/forward after changing sections | Navigation remains consistent and does not lose the user unexpectedly | NOT RUN | |
| IP10 | Reload the page and revisit a few key sections | Guide loads reliably; offline behavior is recorded if tested | NOT RUN | |

### Session conclusion

- Result: NOT RUN
- Passed:
- Failed:
- Defects:
- Retests required:
- Notes:

## 4. Optional reference session — VoiceOver + Safari

This session is optional and is not a release/readiness gate for the current personal-use target. If the user later wants it, record the iPhone/iOS/Safari versions, exact candidate URL and actual spoken output while opening the menu, navigating its destinations, identifying the current section and closing the menu. Leave this section NOT RUN unless performed.

**Status: NOT RUN — optional, not required.**

## 5. Defect log

| Defect ID | Session ID | Severity | Steps to reproduce | Expected | Actual | Evidence | Retest |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## 6. Overall disposition

The manual record remains **OPEN** until the practical iPhone touch/layout session is performed on the exact v0.8.30 candidate and any discovered defects are retested. This is a record of outstanding personal-device validation, not a broad accessibility certification gate.

Automated evidence remains separate. On the previous candidate checkpoint, Actions #2866 passed 1,142/1,142 smoke checks, isolated preview integrity (24 scripts / 30 offline assets), automated desktop/mobile browser QA, offline reload and zero browser errors. That does not substitute for the iPhone session above.

