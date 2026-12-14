// Read-only audit of the current app datasets. Counts measure indexed records, not correctness or playthrough completion.
function coverageDates(){
 return calendarCoverageAllDates();
}
function coverageAudit(){
 const ds=coverageDates(),slotDays=ds.filter(d=>scheduleDay(d)).length,legacyDays=ds.filter(d=>cal[d]).length;
 const juneHangouts=Object.values(juneCalendarData).reduce((n,x)=>n+(x.eveningHangouts?.length||0),0),julyHangouts=Object.values(julyCalendarData).reduce((n,x)=>n+(x.eveningHangouts?.length||0),0);
 const augustDayCandidates=Object.values(augustCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),augustNightCandidates=Object.values(augustCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0),septemberDayCandidates=Object.values(septemberCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),septemberNightCandidates=Object.values(septemberCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0);
 const octoberDayCandidates=Object.values(octoberCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),octoberNightCandidates=Object.values(octoberCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0),novemberDayCandidates=Object.values(novemberCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),novemberNightCandidates=Object.values(novemberCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0);
 const juneDayCandidates=Object.values(juneCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),juneNightCandidates=Object.values(juneCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0),julyDayCandidates=Object.values(julyCalendarData).reduce((n,x)=>n+(x.dayLinks?.length||0),0),julyNightCandidates=Object.values(julyCalendarData).reduce((n,x)=>n+(x.nightLinks?.length||0),0),studyActivities=Object.values(julyCalendarData).reduce((n,x)=>n+(x.studyActivities?.length||0),0),junePhoneInvites=Object.values(juneCalendarData).reduce((n,x)=>n+(x.phoneInvitations?.length||0),0),julyPhoneInvites=Object.values(julyCalendarData).reduce((n,x)=>n+(x.phoneInvitations?.length||0),0),julyDayOffInvites=Object.values(julyCalendarData).reduce((n,x)=>n+(x.dayOffInvites?.length||0),0);
 const weatherDays=ds.filter(d=>weatherFor(d).every(w=>w&&!/not indexed|unknown/i.test(w))).length;
 const profiles=Object.values(personaFusionIngredientIndex).map(p=>p13Profile(p.name)).filter(Boolean);
 const learnRows=profiles.reduce((n,p)=>n+(p.learnset?.length||0),0);
 return [
 {group:'Daily life',name:'May 23–31 day/night activity index',status:'Indexed',count:Object.keys(mayCalendarData).length+' / 9 dates',detail:'Nine day/night records with weather, one-off interactions, conditions and per-date source verification. Separate early-calendar records cover April 11–May 22; those are partial and not a complete meeting roster.',page:'Calendar'},
 {group:'Daily life',name:'June day/night activity index',status:'Indexed',count:Object.keys(juneCalendarData).length+' / 30 dates',detail:'Thirty date records with three-slot weather, daytime/evening restrictions, daily notes, '+juneHangouts+' optional evening hangout route entries, '+juneDayCandidates+' daytime and '+juneNightCandidates+' nighttime Arcana candidates sourced from the Neoseeker daily walkthrough, plus '+junePhoneInvites+' phone-invitation trigger. Candidate lists are research-supported route examples, not guarantees.',page:'Calendar'},
 {group:'Daily life',name:'July day/night activity index',status:'Indexed',count:Object.keys(julyCalendarData).length+' / 31 dates',detail:'Thirty-one date records with three-slot weather, exam and fixed-event restrictions, conditional dungeon-clear evenings, '+julyHangouts+' optional evening hangout route entries, '+julyDayCandidates+' daytime and '+julyNightCandidates+' nighttime Arcana candidates, '+studyActivities+' study activities, '+julyPhoneInvites+' phone-invitation triggers and '+julyDayOffInvites+' day-off invitation records. Candidate lists are research-supported route examples, not guarantees.',page:'Calendar'},
 {group:'Daily life',name:'August day/night activity index',status:'Indexed',count:Object.keys(augustCalendarData).length+' / 31 dates',detail:'August datebook with three-slot weather, conditional summer-school/work and homework branches, fixed festival events, '+augustDayCandidates+' daytime and '+augustNightCandidates+' nighttime Neoseeker Arcana candidates, and source-comparison notes. Candidate lists are not guaranteed.',page:'Calendar'},
 {group:'Daily life',name:'September day/night activity index',status:'Indexed',count:Object.keys(septemberCalendarData).length+' / 30 dates',detail:'September datebook with three-slot weather, school-trip and investigation restrictions, conditional dungeon-clear availability, '+septemberDayCandidates+' daytime and '+septemberNightCandidates+' nighttime Neoseeker Arcana candidates, and source-comparison notes. Candidate lists are not guaranteed.',page:'Calendar'},
 {group:'Daily life',name:'October day/night activity index',status:'Indexed',count:Object.keys(octoberCalendarData).length+' / 31 dates',detail:'October datebook with three-slot weather, time-limited event and deadline notes, exam restrictions and results, conditional invitations, festival preparation, one-time checkpoints, '+octoberDayCandidates+' daytime and '+octoberNightCandidates+' nighttime Neoseeker Arcana candidates, and quest/weather source comparisons. Candidate lists are not guaranteed.',page:'Calendar'},
 {group:'Daily life',name:'November day/night activity index',status:'Indexed',count:Object.keys(novemberCalendarData).length+' / 30 dates',detail:'November datebook with three-slot weather, conditional time-limited quest reminders, fixed investigation and exam restrictions, optional visit/invitation notes, '+novemberDayCandidates+' daytime and '+novemberNightCandidates+' nighttime Neoseeker Arcana candidates, and source comparisons. Candidate lists are not guaranteed.',page:'Calendar'},
 {group:'Daily life',name:'Calendar time slots',status:'Partial',count:slotDays+' / '+ds.length+' research-universe dates',detail:legacyDays+' legacy activity summaries plus date-specific records. The denominator uses the same playable-date research universe as the category audit. Candidate schedules and exceptions are not exhaustive.',page:'Calendar'},
 {group:'Daily life',name:'Weather',status:'Partial',count:weatherDays+' / '+ds.length+' research-universe dates with indexed weather',detail:'Indexed slots are not an independent accuracy check; preserve source disputes and conditional restrictions.',page:'Calendar'},
 {group:'Daily life',name:'School, exams, cooking & homework',status:'Indexed',count:schoolAnswers.length+' answer records',detail:'Cross-check option positions, recipes, dates and conditional questions.',page:'Answers'},
 {group:'Daily life',name:'Social link directory',status:'Indexed',count:linkDirectory.length+' Arcana',detail:'Usual weekly schedule, rank, weather and quest-based access reference; Dated and partial availability references across April–February are routed through the shared planner adapter; ordinary meetings end before the final calendar segment.',page:'Social links'},
 {group:'Daily life',name:'Social link choices',status:'Partial',count:rc2Data.social.length+' indexed rank slots · '+Object.values(rankChoices).reduce((n,r)=>n+Object.keys(r).length,0)+' target-rank sets (legacy index)',detail:Object.keys(rc2Data.wording).length+' recovered wording records. Rank slots include branches and non-dialogue progression. Wording and numeric vectors are not interchangeable; current-rank, date and branch guards apply. Optional hangouts and exact dialogue coverage remain incomplete.',page:'Social links'},
 {group:'Daily life',name:'Quests',status:'Partial',count:quests.length+' quest records',detail:Object.keys(rc2Data.quests).length+' lifecycle records. All IDs have a lifecycle record; that does not verify every acceptance date, gate, hand-in, reward, or item source.',page:'Quests'},
 {group:'Daily life',name:'Books & part-time jobs',status:'Partial',count:books.length+' book entries · 6 job summaries',detail:'32-book collection with chapters, prices and acquisition notes; audit disputed release dates, exact stat gains and work outcomes.',page:'Books & jobs'},
 {group:'Daily life',name:'Activities & shopping',status:'Partial',count:'Location and activity notes',detail:'Free errands, Aiya, fishing, gardening, bugs, scooter, cinema, vending and shopping stock / prices.',page:'Locations'},
 {group:'TV World',name:'Enemies & floors',status:'Partial',count:rcData.enemies.length+' recovered enemy rows',detail:'Ordinary enemy reference and explicit reached-area/floor checks. Counts describe recovered rows, not complete or independently verified spawn and affinity coverage.',page:'Combat'},
 {group:'TV World',name:'Bathhouse floor loot',status:'Indexed',count:bathhouseFloors.length+' floor records',detail:'Common and rainy-day Shadows, normal chests and rare chests for floors 1–10. Floor 11 boss encounter is documented separately.',page:'Combat'},
 {group:'TV World',name:'Bosses & level guidance',status:'Partial',count:p14BossData.length+' indexed encounter records',detail:'Encounter identity and tactics remain confirmation-gated. Recommended levels and tactics are provisional; validate on the target game version.',page:'Bosses'},
 {group:'TV World',name:'Equipment & materials',status:'Partial',count:rcData.gear.length+' gear · '+rcData.materials.length+' material · '+rcData.cons.length+' consumable rows',detail:'Recovered references; drop locations, prerequisites, prices, effects, and acquisition routes still need record-level verification. Counts are not collection completeness.',page:'Inventory'},
 {group:'Velvet Room',name:'Persona compendium',status:'Partial',count:profiles.length+' standalone profiles · '+rc2Data.party.length+' party forms',detail:personaIndexData.length+' original detailed profiles plus '+Object.keys(rc2Data.profiles).length+' recovered research profiles. All standalone identities have a profile lookup; recovered records lack some standardized field-level provenance, acquisition and inheritance details. Party forms are separate from fusion ingredients.',page:'Personas'},
 {group:'Velvet Room',name:'Fusion recipes',status:'Partial',count:Object.values(personaFusionRecipes).reduce((n,r)=>n+r.length,0)+' normal recipes · '+personaSpecialFusionRecipes.length+' fixed specials · '+Object.keys(personaFusionIngredientIndex).length+' ingredients',detail:'The integrated two-Persona matrix covers normal results in base levels 1–40. Additional recipes remain documented in the research archive, not imported into this matrix. Triangle Spread and full high-level recipe coverage are pending; formula disagreements remain documented.',page:'Personas'},
 {group:'Velvet Room',name:'Skills & inheritance',status:'Partial',count:personaSkillCatalog.length+' structured skill definitions · '+learnRows+' natural learnset rows',detail:'Natural learnsets include original and recovered profiles. The structured skill catalog does not necessarily cover every later skill. Inheritance disagreements and incomplete skill-card acquisition remain.',page:'Tier lists'},
 {group:'Velvet Room',name:'Compendium & card collection',status:'Partial',count:'Standalone profile lookup and tracked roster; card collection incomplete',detail:'Profile lookup and the player-recorded roster are available. A complete compendium ownership tracker and skill-card acquisition database are not integrated.',page:'Personas'},
 {group:'Completion',name:'Achievements & endings',status:'Not indexed',count:'No dedicated achievement database',detail:'Spoiler-safe achievement tracker, route-dependent requirements and missable collections.',page:'Missables'},
 {group:'Completion',name:'Data quality & verification',status:'Needs audit',count:'Record counts are not accuracy checks',detail:'Verify Golden-specific data against reliable sources and in-game checks; test desktop, iPhone and offline behavior.',page:'Sources'}
 ];
}
// Daily diagnostics measure usable current references, not the old May-only strategist or legacy answer table.
function dateCoverageGaps(){
 const d=state.date,rows=[];
 if(p14IsSkipped(d))return [['Calendar route','This date is outside the standard regular play period. Check the game date.','Calendar']];
 const slots=['Afternoon','Evening'],record=dailyPlanRecord(d),open=slots.filter(slot=>!p1Slot(d,slot).restricted);
 const unknown=slots.filter(slot=>/not fully indexed|not indexed|unknown/i.test(p1Slot(d,slot).status));
 if(unknown.length)rows.push(['Time-slot coverage',unknown.join(' and ')+' availability is not fully indexed. Verify the game prompt.','Calendar']);
 if(weatherFor(d).some(w=>!w||/not indexed|unknown|not independently verified/i.test(w)))rows.push(['Weather','One or both weather slots are missing.','Calendar']);
 if(!record&&!cal[d]&&!scheduleDay(d)?.[4]&&!p14DayMeta[d])rows.push(['Daily events & opportunities','No specific event note is indexed; that does not prove there is nothing to do.','Calendar']);
 const candidates=[...new Map(open.flatMap(slot=>plannerSocialCandidates(d,slot)).filter(l=>l.rank>0&&l.rank<10&&!l.hangout).map(l=>[l.arc,l])).values()];
 const missing=[],partial=[],branch=[];
 for(const l of candidates){
  const z=rc2Rank(l.arc,l.rank);
  if(!z){
   if(rc2Data.social.some(x=>x.arc===l.arc&&x.rank===l.rank&&x.branch)){branch.push(l.arc);continue;}
   missing.push(l.arc);continue;
  }
  if(['Automatic metadata','Gated metadata','Request requirement','Explicit no prompt'].includes(z.kind))continue;
  const gate=rcRankDateGate(z);
  if(gate&&d<gate)continue; // date protection is not a data gap
  const records=rcRankRecords(z);
  const hasReference=!!(z.v||z.ordinal||records.some(r=>r.kind==='dialogue'&&r.prompts?.length));
  if(!hasReference)missing.push(l.arc);
  else if(z.kind==='Partial / conflicting'||z.caution||records.some(r=>r.reviewPartial||r.status==='disputed'))partial.push(l.arc);
 }
 if(missing.length)rows.push(['Next-rank reference gap',missing.join(', ')+' — no usable rank reference indexed for these scheduled candidates.','Social links']);
 if(partial.length)rows.push(['Conditional rank references',partial.join(', ')+' — indexed, but some choices or conditions remain disputed or incomplete. Match the actual prompt.','Social links']);
 if(branch.length)rows.push(['Club selection needed',branch.join(', ')+' — select your club in My save to load the matching rank reference.','My save']);
 const opened=p14BossData.filter(b=>p14BossRevealed.has(b.id)&&b.date<=d),fight=opened.find(b=>b.id===p14BossSelected);
 if(fight&&(!Number.isFinite(Number(fight.lv))||Number(fight.lv)<=0))rows.push(['Selected encounter level','This revealed fight has no verified enemy level. Its other indexed tactics may still be useful.','Bosses']);
 const missingSchedules=open.filter(slot=>{const e=plannerSocialEvidence(d,slot);return !e.complete;});
 if(d<'2012-02-06'&&missingSchedules.length)rows.push(['Partial daily meeting coverage',missingSchedules.join(' and ')+' — dated evidence is partial or missing. Routine estimates are conditional, not guaranteed meetings.','Social links']);
 return rows;
}
function coverageRow(title,desc,pageName){
 return '<div class="coverage-audit-row"><div><b>'+esc(title)+'</b><p class="small">'+esc(desc)+'</p></div><button data-go="'+esc(pageName)+'">Open →</button></div>';
}
function dailyGapCard(){
 const gaps=dateCoverageGaps();
 const unrecorded=state.roster.filter(p=>!trackedSkills(p).length).length;
 const ready=quests.filter(q=>questVisible(q)&&!questExpired(q)&&questStatus(q[0])==='Collected').length;
 const accepted=quests.filter(q=>questVisible(q)&&!questExpired(q)&&questStatus(q[0])==='Accepted').length;
 const ownedBooks=books.filter(b=>state.books[b[1]]==='Owned').length;
 return card('What is missing today?', '<p class="small">Guide data gaps for '+esc(dateLabel(state.date))+' — not a list of things you forgot to do.</p>'+gaps.map(([n,d,p])=>coverageRow(n,d,p)).join('')+
 '<details><summary>My tracked progress · separate from guide gaps</summary>'+coverageRow('Quests',ready+' collected / ready to report · '+accepted+' accepted (tracked statuses)','Quests')+coverageRow('Books',ownedBooks+' marked owned but unread','Books & jobs')+coverageRow('Persona skills',state.roster.length?unrecorded+' roster entries with no recorded skills':'No Personas recorded yet','Personas')+'</details>','full');
}
function coverageHome(){
 const rows=coverageAudit(),partial=rows.filter(r=>r.status==='Partial').length,missing=rows.filter(r=>r.status==='Not indexed').length;
 return card('Guide coverage & development', '<p class="small">A live inventory of our reference data, not your game completion percentage.</p><div class="coverage-summary"><div><b>'+rows.length+'</b><span>Content areas</span></div><div><b>'+partial+'</b><span>Partial</span></div><div><b>'+missing+'</b><span>Not indexed</span></div></div>'+
 '<details><summary>See counts & upcoming content</summary>'+rows.map(r=>'<div class="coverage-audit-row"><div><b>'+esc(r.name)+'</b><p class="small">'+esc(r.count)+'</p></div><span class="coverage-state">'+esc(r.status)+'</span></div>').join('')+'</details><button data-go="Coverage">Open full coverage roadmap →</button>','full');
}
function coveragePage(){
 const rows=coverageAudit(),calendarSummary=calendarCoverageAuditSummary();
 const calendarRows=calendarCoverageCategoryDefinitions.map(([key,label])=>{
  const x=calendarSummary.byCategory[key];
  return [label,x.not_researched,x.indexed_unverified,x.conditional_entry,x.source_conflict,x.save_dependent,x.source_cross_checked,x.verified_no_entry];
 });
 const calendarCard=card('Calendar completeness · '+calendarSummary.dateCount+' dates',
  '<p class="small">April 11, 2011–March 20, 2012. This is the full-game research date universe ('+calendarSummary.dateCount+' indexed dates). Counts describe research/indexing states, not gameplay completion. Browse an individual date in Daily Plan for its source notes.</p>'+
  tbl(['Category','Not researched','Indexed · unverified','Conditional','Source conflict','Save-dependent','Cross-checked','Verified no entry'],calendarRows)+
  '<p class="small">An empty field is not a verified absence. Verified-no-entry counts appear only where the consulted sources explicitly support that conclusion.</p><button data-go="Today">Browse dates in Today →</button>');
 return heading('Reference / development','Content coverage','Counts are calculated from the current app data. Indexed does not mean complete or verified.')+
 dailyGapCard()+calendarCard+['Daily life','TV World','Velvet Room','Completion'].map(g=>card(esc(g),rows.filter(r=>r.group===g).map(r=>'<section class="coverage-audit-entry"><div class="row"><b>'+esc(r.name)+'</b><span class="coverage-state">'+esc(r.status)+'</span></div><p>'+esc(r.count)+'</p><p class="small">'+esc(r.detail)+'</p><button data-go="'+esc(r.page)+'">Open reference →</button></section>').join(''))).join('')+
 card('How to read this','<p><b>Indexed:</b> a broad reference list exists; factual audit still pending. <b>Partial:</b> only some fields or records are present. <b>Not indexed:</b> no dedicated database yet. <b>Needs audit:</b> validation remains. No overall percentage is estimated because most game-wide totals are not yet verified.</p>');
}
