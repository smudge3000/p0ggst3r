// INABA LOG — August 2011 Social Link candidate-to-answer reconciliation.
// Research-only audit. The runtime daybook remains in august-september-calendar.js;
// selectable answers remain in social-progression.js. Optional outings stay metadata-only.
const augustSocialLinkReadinessAudit={
 month:'2011-08',
 status:'reconciled_with_route_and_platform_limitations',
 scope:{
  datebookSource:'Neoseeker Persona 4 Golden August walkthrough',
  datebookDates:31,
  datebookCandidateLabels:'Arcana-only candidate rows; candidate availability is not a guaranteed appearance or rank-up',
  routeScheduleSource:'TenSquare3 GameFAQs Social Activities Breakdown (XBSX-labelled)',
  answerSource:'TenSquare3 GameFAQs Social Links Rank Up Events (XBSX-labelled)',
  platformConfidence:'Supplementary shared-Golden/XBSX evidence; not direct North American Nintendo Switch capture',
  method:'Intersected all August datebook candidate Arcana with the route-specific dated rank-up schedule. Only dated selectable rank-up events receive answer records; ordinary schedule candidates are not assigned invented rank answers.'
 },
 candidateArcanaUnion:['Magician','Chariot','Priestess','Temperance','Justice','Lovers','Strength','Emperor','Tower','Moon','Death','Aeon','Devil','Hierophant','Jester','Hanged Man','Sun'],
 rankUpCandidates:[
  {date:'2011-08-01',arcana:'Temperance',character:'Eri',rankFrom:6,rankTo:7,answerId:'temperance-6-7',progression:'dialogue',candidateSlot:'day',prerequisite:'Daycare Job accepted and worked on three separate occasions',statGate:'No separate social-stat gate listed for this rank-up',availability:'Candidate date in the route schedule; ordinary availability remains conditional on weather, job activation and current rank'},
  {date:'2011-08-02',arcana:'Star',character:'Teddie',rankFrom:3,rankTo:4,answerId:'star-3-4',progression:'automatic-dungeon-clear',candidateSlot:'story',prerequisite:'Clear Void Quest',statGate:'Not applicable',availability:'Automatic story progression; no free-time candidate or selectable answer'},
  {date:'2011-08-04',arcana:'Magician',character:'Yosuke',rankFrom:4,rankTo:5,answerId:'magician-4-5',progression:'dialogue',candidateSlot:'day',prerequisite:'Prior Magician rank',statGate:'No additional stat gate listed for this rank-up',availability:'Route-schedule rank-up date; candidate appearance is not guaranteed'},
  {date:'2011-08-07',arcana:'Lovers',character:'Rise',rankFrom:1,rankTo:2,answerId:'lovers-1-2',progression:'dialogue',candidateSlot:'day',prerequisite:'Lovers link activated; previous rank state',statGate:'No separate social-stat gate listed',availability:'Route-schedule rank-up date; candidate appearance is not guaranteed'},
  {date:'2011-08-09',arcana:'Lovers',character:'Rise',rankFrom:2,rankTo:3,answerId:'lovers-2-3',progression:'dialogue',candidateSlot:'day',prerequisite:'Prior Lovers rank',statGate:'No separate social-stat gate listed',availability:'CONFLICT: breakdown schedules this Tuesday, while its weekly availability table says Friday/Saturday/Sunday; preserve as conditional and verify in-game'},
  {date:'2011-08-11',arcana:'Justice',character:'Nanako',rankFrom:6,rankTo:7,answerId:'justice-6-7',progression:'dialogue',candidateSlot:'night',prerequisite:'Prior Justice rank and story/save state',statGate:'No separate social-stat gate listed for this rank-up',availability:'Route-schedule rank-up date; Nanako availability remains story/save dependent'},
  {date:'2011-08-13',arcana:'Lovers',character:'Rise',rankFrom:3,rankTo:4,answerId:'lovers-3-4',progression:'dialogue',candidateSlot:'day',prerequisite:'Prior Lovers rank and post-rescue free-time access',statGate:'No separate social-stat gate listed',availability:'Route-schedule rank-up date; rescue timing and free-time restrictions apply'},
  {date:'2011-08-14',arcana:'Death',character:'Hisano',rankFrom:1,rankTo:2,answerId:'death-1-2',progression:'dialogue',candidateSlot:'day',prerequisite:'Devil rank 4 to unlock Death',statGate:'No separate social-stat gate listed',availability:'Sunday candidate in the route schedule; link unlock prerequisite is mandatory'},
  {date:'2011-08-22',arcana:'Magician',character:'Yosuke',rankFrom:5,rankTo:6,answerId:'magician-5-6',progression:'dialogue',candidateSlot:'day',prerequisite:'Prior Magician rank and free-time access',statGate:'No additional stat gate listed for this rank-up',availability:'Route-schedule rank-up date; candidate appearance is not guaranteed'},
  {date:'2011-08-24',arcana:'Emperor',character:'Kanji',rankFrom:3,rankTo:4,answerId:'emperor-3-4',progression:'dialogue',candidateSlot:'day',prerequisite:'Prior Emperor rank and free-time access',statGate:'No separate social-stat gate listed',availability:'Route-schedule rank-up date; August homework branch can restrict evening, not daytime'},
  {date:'2011-08-26',arcana:'Lovers',character:'Rise',rankFrom:4,rankTo:5,answerId:'lovers-4-5',progression:'dialogue',candidateSlot:'day',prerequisite:'Prior Lovers rank and free-time access',statGate:'No separate social-stat gate listed',availability:'Route-schedule rank-up date; invitation and scooter outing are separate metadata-only candidates'},
  {date:'2011-08-28',arcana:'Lovers',character:'Rise',rankFrom:5,rankTo:6,answerId:'lovers-5-6',progression:'dialogue',candidateSlot:'day',prerequisite:'Prior Lovers rank and free-time access',statGate:'Understanding rank 5 is a conditional gate on one answer option, not a rank-up availability gate',availability:'Route-schedule rank-up date; candidate appearance is not guaranteed'}
 ],
 answerCoverage:{
  routeScheduleEntries:12,
  selectableDialogueRecords:11,
  automaticStoryRecords:1,
  owner:'data/social-progression.js',
  matchingArcana:'The answer owner stores base CP and the source guide 1.51x matching-Arcana multiplier separately; it does not pre-round adjusted CP.',
  knownAnswerGate:'Rise/Lovers 5→6 has an Understanding rank 5 condition on one answer choice; other listed August rank-up entries have no additional social-stat gate in the consulted source.',
  unknowns:'The schedule is one route example, not a universal save path. Do not infer current rank, accepted invitation, completed prerequisite or guaranteed appearance from the date alone.'
 },
 candidateOnlyArcana:{
  status:'reconciled_as_availability_candidates_not_august_rank_up_events_in_the_consulted_route',
  arcana:['Chariot','Priestess','Strength','Tower','Moon','Aeon','Devil','Hierophant','Jester','Hanged Man','Sun'],
  note:'These Arcana appear in the August daytime/evening candidate index, but the consulted XBSX route schedule lists no August selectable rank-up for them. They remain ordinary conditional candidate rows; no answer set is invented or attached to them.'
 },
 alternateClubRoutes:[
  {arcana:'Strength',routes:[{character:'Kou',club:'Basketball'},{character:'Daisuke',club:'Football'}],availability:'The XBSX rank-up guide says weekly availability is shared between both routes; its listed pattern is Tuesday/Thursday/Saturday, not rainy days and not the week before exams.',augustRankUp:'No August Strength rank-up appears in the route schedule.',answerHandling:'The rank-up answer scripts differ by club. The August datebook Arcana-only candidates do not identify the selected club; do not display either branch as an August rank-up answer.'},
  {arcana:'Sun',routes:[{character:'Ayane',club:'Music'},{character:'Yumi',club:'Drama'}],availability:'The XBSX rank-up guide says both Sun links share weekly availability; not available the week before exams.',augustRankUp:'No August Sun rank-up appears in the route schedule.',answerHandling:'The rank-up answer scripts differ by club. The August datebook Arcana-only candidates do not identify the selected club; do not display either branch as an August rank-up answer.'}
 ],
 exclusions:{
  optionalHangoutsAndOutings:'Metadata-only. No scene, dialogue, choices, actions, reactions or outcomes are copied into this audit.',
  fixedStoryAnswers:'August 20 festival answer notes and August 26/28/29 homework answers remain in their existing owners; the post-Void Quest omelette remains in the trigger-based owner.',
  platform:'No direct North American Switch capture is claimed.'
 }
};
if(typeof module!=='undefined')module.exports=augustSocialLinkReadinessAudit;
