// Original compact factual index; source links in SOURCES.md.
// July: afternoon weather/evening weather; slot codes F=free, R=restricted, H=home only, C=conditional.
// General weekday schedules are NOT guarantees: story, school breaks, rank and weather can override.
const julyFacts=[
['R','R','F','F',''],['C','C','F','F',''],['C','C','F','F','TV shopping; invitation if eligible'],
['S','S','F','F','Check fridge'],['C','C','F','F',''],['C','C','F','F','Cooking opportunity'],['C','C','F','F',''],
['R','R','F','F',''],['R','R','F','H','Rescue deadline'],['S','S','R','R','Fixed events'],
['C','C','R','F','TV shopping; check fridge; new shop items'],['T','C','F','F','Optional boss; cooking; new shop items'],['C','C','F','F',''],['S','S','F','F','Cooking opportunity'],
['S','S','F','F','Enter bedroom for possible invitation; bookstore restock'],['R','C','F','F',''],['C','C','F','F','Book invitation if eligible; TV shopping'],['S','S','F','F','Holiday; check fridge'],
['C','C','R','R','Exams'],['C','C','R','R','Exams'],['C','C','R','R','Exams'],['C','C','R','R','Exams'],['C','C','R','H','Final exam day'],
['C','C','F','F','TV shopping'],['C','C','F','F','Exam results; check fridge'],['R','R','F','H','Fixed evening event'],['C','C','F','F','Investigation'],['C','C','F','F','Investigation'],
['C','C','F','C','New dungeon may become accessible'],['S','S','F','C',''],['S','S','F','C','TV shopping']
];
const julyWeatherNames={R:'Rain',C:'Cloudy',S:'Clear',T:'Rain/Thunder'};
const slotLabels={F:'Free (conditions apply)',R:'No free time',H:'Home only',C:'Conditional: unavailable on dungeon-clear day',...extraSlotLabels};
const linkDirectory=[
['Fool','Investigation team','2011-04-17','Story',[],null,'Automatic','Advances through story'],
['Magician','Yosuke','2011-04-16','Day',[1,4,6,0],false,'Classroom 2F / Junes','Automatic start; school breaks alter days'],
['Priestess','Yukiko','2011-05-17','Day',[1,2,3,4],false,'Classroom 1F / south shopping district','Automatic start; holidays alter days'],
['Empress','Margaret','2011-05-19','Quest',[],null,'Velvet Room','Knowledge 3; fulfill fusion requests','Knowledge',3],
['Emperor','Kanji','2011-06-09','Day',[3,4,6,0],false,'Practice building 1F / north shopping district','Speak to girl on classroom 2F, then Kanji'],
['Hierophant','Dojima','2011-05-06','Variable night',[],null,'Living room','Availability depends on story and dungeon; Expression gates'],
['Lovers','Rise','2011-07-23','Day',[5,6,0],false,'Classroom 1F / south shopping district','Automatic start'],
['Chariot','Chie','2011-04-18','Day',[1,2,4,6],false,'School roof / north shopping district','Automatic start'],
['Justice','Nanako','2011-05-03','Variable night',[],null,'Living room','Availability depends on story and dungeon; Expression gates'],
['Hermit','Fox','2011-05-05','Quest',[],null,'Shrine','Complete ema requests; reporting can spend time'],
['Fortune','Naoto','2011-10-21','Day',[1,2,3,6],null,'Classroom 1F / floodplain','Knowledge 5 and Courage 5; seek man in black','Knowledge',5],
['Strength','Kou/Daisuke','2011-04-19','Day',[2,4,6],false,'School gym entrance','Join basketball or soccer; school and exams affect schedule'],
['Hanged Man','Naoki','2011-06-10','Day',[1,2,3,4],false,'North shopping district','Talk on three occasions; Understanding 3','Understanding',3],
['Death','Hisano','2011-06-05','Day',[0],false,'Riverbank','Devil rank 4; Sundays and holidays'],
['Temperance','Eri','2011-04-25','Day',[1,5,6],false,'South shopping district bus stop','Work at daycare twice'],
['Devil','Sayoko','2011-05-26','Night',[3,4,5],true,'South shopping district bus stop','Work at hospital twice; Diligence 3','Diligence',3],
['Tower','Shu','2011-05-26','Night',[2,4,6],true,'South shopping district bus stop','Tutor job; Understanding 5','Understanding',5],
['Star','Teddie','2011-06-24','Story',[],null,'Automatic','Advances through story'],
['Moon','Ai','2011-04-26','Day',[3,4,5],false,'Classroom 1F','Strength rank 4; Courage 3; accept invitation','Courage',3],
['Sun','Ayane/Yumi','2011-04-25','Day',[1,2,4],true,'Practice building 1F','Join music or drama; exams and breaks affect schedule'],
['Judgement','Story link','2011-12-03','Story',[],null,'Automatic','Advances through story'],
['Jester','Adachi','2011-05-13','Special',[],null,'Junes by day / south shopping district by night','Rank 6 by November 1; fixed dates'],
['Aeon','Marie','2011-04-18','Day',[3,6,0],false,'Velvet Room entrance','Talk to Marie; holidays and December affect schedule']
];
const jesterDates=new Set(Object.entries({5:[13,20,23,25,27,30],6:[5,10,11,15,26,28],7:[2,4,5,12,14,24,25],8:[23,25],9:[1,19,20,21,23,24,27,30],10:[6,12,21,24,26],11:[1]}).flatMap(([m,ds])=>ds.map(d=>'2011-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'))));
const thirdShadows=[
['Creation Relic',27,159,'Electric','1-4','Resists Physical/Wind'],['Miss Gene',27,186,'Electric','1-4','Resists Fire/Ice'],['Rainy Sister 3',28,80,'Ice','1-2,7-10','Rain only; absorbs Physical/Fire/Electric/Wind'],['Death Seeker',28,310,'Light','1-4','Null Dark'],['Soul Dancer',28,180,'','1-4',''],['Idle Basalt',29,195,'Fire,Electric','1-4','Null Physical'],['Persistent Fuzz',29,150,'','1-6','Reflects four elements; null Light/Dark'],['Sonic Raven',29,210,'Electric','1-6','Absorbs Wind'],['Rain Wheel',30,50,'Electric','3-4,7-10','Rain only; absorbs Physical/Fire/Ice/Wind'],['Sky Balance',30,218,'','9-10','Reflects Electric/Wind; null Physical'],['Liberating Idol',31,265,'Fire,Wind','3-10','Reflects Light'],['Venus Eagle',31,216,'Ice','2-8,10','Resists Wind'],['Silver Dice',31,250,'','5-8,10','Resists Physical'],['Forgotten Hablerie',31,220,'Electric','5-10','Null Fire'],['Rainy Brother 3',32,99,'Wind','5-6','Rain only; absorbs Physical/Fire/Ice/Electric'],['Killing Hand',32,208,'Physical','5-10',''],['Enslaved Beast',32,250,'Electric','3-10','Resists Ice'],['Blooming Bambino',33,260,'','5-9','Absorbs Ice'],['Adamant Beetle',33,140,'','7-10','Reflects Physical'],['Large Basalt',33,200,'Light,Dark','7-8','Resists Physical'],['Rain Leg Musha',34,265,'','5-6,9-10','Rain only; resists four elements'],['Champion Knight',34,265,'','5-10','Resists Physical'],['Mighty Cyclops',35,220,'Ice','7-10','Null Fire'],['Arcane Turret',35,546,'','7-10',''],['Treasure Hand',30,400,'','Any','Null Fire/Ice/Wind; rare']
];
function julyDay(d){return d.startsWith('2011-07-')?julyFacts[Number(d.slice(-2))-1]:null}
function expandedWeather(d){const j=juneCalendarData?.[d];if(j)return [j.weather[1],j.weather[2]];const r=julyDay(d);return r?[julyWeatherNames[r[0]],julyWeatherNames[r[1]]]:null}
function scheduleDay(d){return juneDay(d)||julyDay(d)||laterDay(d)}
function slotStatus(d,slot){const r=scheduleDay(d);return skippedLateDate(d)?'R':r?r[slot==='Afternoon'?2:3]:null}
function freeTime(d,slot){const may=mayCalendarData?.[d]?.freeTime?.[slot];if(may)return may;const code=slotStatus(d,slot==='day'?'Afternoon':'Evening');return code?slotLabels[code]||'Not indexed':'Not indexed'}
function linkStatus(l,d){
 const [arc,name,start,time,daysList,rain,loc,req,stat,min]=l;
 const rank=Number(state.links?.[arc]||0);
 if(d<start)return 'Not yet indexed as unlocked';
 if(rank>=10)return 'Maxed';
 if(skippedLateDate(d))return 'No regular playable day';
 if(d>='2012-02-06'&&time!=='Story')return 'Regular link period ended';
 if(time==='Story')return 'Story progression';
 if(arc==='Jester'&&rank>=6)return 'Story progression';
 if(time==='Quest')return rank===0?'Check unlock / quest':'Quest-based';
 if(arc==='Jester'){
  if(!jesterDates.has(d))return 'Not scheduled';
  if(d==='2011-06-15'&&!(rank>=2&&rank<=4))return 'Night only; check rank';
  const slot=rank>=2&&rank<=4?'Evening':'Afternoon',code=slotStatus(d,slot);if(['R','H','I'].includes(code))return 'Restricted slot';if(code==='C')return 'Conditional: dungeon-clear state';
  return 'Check '+slot.toLowerCase()+' · fixed date';
 }
 const slot=time==='Day'?'Afternoon':'Evening';
 const slotCode=slotStatus(d,slot);
 if(stat&&rank===0&&Number(state.stats?.[stat]||0)<min)return 'Unlock requirement unmet';
 if(arc==='Fortune'&&rank===0&&Number(state.stats?.Courage||0)<5)return 'Unlock requirement unmet';
 if(rank===0&&((arc==='Moon'&&Number(state.links?.Strength||0)<4)||(arc==='Death'&&Number(state.links?.Devil||0)<4)))return 'Unlock requirement unmet';
 if(time==='Variable night')return 'Check at home';
 if(['Strength','Sun','Moon','Hanged Man'].includes(arc)&&d>='2011-07-26'&&d<='2011-08-31'&&!(arc==='Sun'&&d==='2011-07-26'))return 'School break';
 if(['R','H','I'].includes(slotCode))return 'Restricted slot';
 const dow=new Date(d+'T12:00:00Z').getUTCDay();
 if((arc==='Sun'||arc==='Strength')&&d>='2011-07-12'&&d<='2011-07-23')return 'Exam break';
 if(rain===false&&/rain|thunder/i.test(weatherFor(d)[slot==='Afternoon'?0:1]))return 'Usually unavailable in rain';
 if(slotCode==='C')return 'Conditional: dungeon-clear state';
 if(arc==='Aeon'&&d>='2011-12-08'&&d<='2011-12-22')return 'Check daytime · December';
 if(!daysList.includes(dow)&&!(arc==='Death'&&d==='2011-07-18'))return 'Outside usual schedule';
 return rank===0?'Check unlock / schedule':'Possible today';
}
function directoryAvailabilityStatus(l,d){
 const status=linkStatus(l,d),record=juneCalendarData?.[d]||julyCalendarData?.[d];
 if(!record?.availabilitySource)return status;
 const arc=l[0]+' Arcana',day=(record.dayLinks||[]).some(x=>x[0]===arc),night=(record.nightLinks||[]).some(x=>x[0]===arc);
 const listed=day&&night?'Daily guide: daytime and nighttime':day?'Daily guide: daytime':night?'Daily guide: nighttime':'Not listed in daily guide';
 return listed+' · weekly estimate: '+status;
}
function dayLinkRows(d){return linkDirectory.filter(l=>d>=l[2]).map(l=>[l,linkStatus(l,d)]).filter(([l,s])=>/Possible today|Check afternoon|Check evening|Check at home|Check daytime|Check unlock \/ schedule/.test(s))}
function dailyScheduleCard(d){
 const indexed=juneCalendarData?.[d]||julyCalendarData?.[d]||augustCalendarData?.[d]||septemberCalendarData?.[d]||octoberCalendarData?.[d]||novemberCalendarData?.[d];
 if(indexed){
  const visible=items=>(items||[]).filter(identityCandidateVisible);
  const rows=items=>{const shown=visible(items);return shown.length?shown.map(x=>'<div class="row"><span><b>'+esc(x[0])+'</b><br><span class="small">'+esc(x[1])+'</span><br><span class="small">'+esc(safeIdentityText(x[2]||''))+'</span></span></div>').join(''):'<p class="small">No encounter-confirmed candidates to display. Guide-sourced character details remain hidden until you confirm meeting the person.</p>'};
  return card('Daily availability · '+dateLabel(d),'<p><b>Weather:</b> '+esc(indexed.weather.join(' · '))+'</p><p><b>Free time:</b> Day '+esc(indexed.freeTime.day)+' · Night '+esc(indexed.freeTime.night)+'</p><p><b>Daily source:</b> '+esc(safeIdentityText(indexed.availabilitySource||'Source not specified'))+'</p><p><b>Source status:</b> '+esc(safeIdentityText(indexed.availabilityNotes||'Candidate schedules are conditional; confirm in-game.'))+'</p><h3>Daytime candidates</h3>'+rows(indexed.dayLinks)+'<h3>Nighttime candidates</h3>'+rows(indexed.nightLinks)+(indexed.studyActivities?.length?'<h3>Study opportunities</h3>'+rows(indexed.studyActivities.filter(x=>!protectedStudyMetadata(x,d)))+(indexed.studyActivities.some(x=>protectedStudyMetadata(x,d))?'<p class="small study-schedule-metadata">Indexed group study opportunity · metadata only. Check actual eligibility and time cost; participants, choices and outcomes stay protected.</p>':''):'')+'<p class="small">Only encounters you have explicitly confirmed are shown. Dates and walkthroughs do not count as encounter confirmation.</p>');
 }
 const candidates=dayLinkRows(d).filter(([l])=>identityIsConfirmed({name:l[1],type:'social',arcana:l[0]}));
 const r=scheduleDay(d),slots=r?'<p><b>Free time:</b> Day '+esc(slotLabels[r[2]])+' · Night '+esc(slotLabels[r[3]])+'</p>'+(r[4]?'<p>'+esc(safeIdentityText(r[4]))+'</p>':''):'<p class="small">Exact time-slot restrictions are not indexed for this date.</p>';
 return card('Daily availability · '+dateLabel(d),'<p><b>Weather:</b> '+esc(weatherFor(d).join(' · '))+'</p>'+slots+'<p><b>Encounter-confirmed Social Links:</b> '+(candidates.length?candidates.map(([l,s])=>esc(l[1])+' ('+esc(s)+')').join(' · '):'None to display yet')+'</p><p class="small">Guide-sourced candidates stay hidden until you confirm meeting the corresponding person. A calendar date alone never confirms an encounter.</p>');
}
let socialDirectoryQuery='',socialDirectoryFilter='tracked';
function socialPlanFindDatedCandidate(arcana,character,rank){
 if(Number(rank)<=0||Number(rank)>=10||typeof monthlyCandidateRows!=='function')return null;
 const branch=arcana==='Strength'?state.club:arcana==='Sun'?state.culture:'';
 if(arcana==='Strength'&&!['Basketball','Soccer'].includes(branch))return null;
 if(arcana==='Sun'&&!['Music','Drama'].includes(branch))return null;
 const start=new Date(state.date+'T12:00:00Z');
 for(let offset=0;offset<=7;offset++){
  const d=new Date(start);d.setUTCDate(d.getUTCDate()+offset);
  const date=d.toISOString().slice(0,10);
  if(date<'2011-04-11'||date>'2012-03-20'||spoilerFar(date))continue;
  for(const [slot,slotName] of [['day','Afternoon'],['night','Evening']]){
   if(p1Slot(date,slotName).restricted)continue;
   const candidate=monthlyCandidateRows(date,slot).find(row=>String(row?.[0]||'').toLowerCase()===String(character||'').toLowerCase()&&identityCandidateVisible(row,date));
   if(candidate)return {date,slot:slotName,branch};
  }
 }
 return null;
}
// Shared manual rank editor: the save is the single source of truth.
function socialRankTrackerCard(compact=false){
 const known=new Set(['Yosuke','Chie','Yukiko','Nanako','Dojima','Marie','Adachi','Margaret','Kanji','Eri']);
 const rows=linkDirectory.map(([arc,name])=>{
  const raw=Number(state.links?.[arc]||0),rank=Number.isInteger(raw)&&raw>=0&&raw<=10?raw:0;
  const confirmed=identityIsConfirmed({name,type:'social',arcana:arc});
  const visible=confirmed||known.has(name)||['Strength','Sun','Fool','Hermit'].includes(arc);
  let display=visible?name:arc+' Arcana';
  if(arc==='Strength')display=state.club==='Basketball'?'Kou':state.club==='Soccer'?'Daisuke':'Kou / Daisuke';
  if(arc==='Sun')display=state.culture==='Music'?'Ayane':state.culture==='Drama'?'Yumi':'Ayane / Yumi';
  return {arc,display,rank};
 });
 const started=rows.filter(r=>r.rank>0),maxed=started.filter(r=>r.rank===10),unstarted=rows.filter(r=>r.rank===0);
 const row=r=>'<label class="rank-track-row"><span class="rank-track-name"><b>'+esc(r.display)+'</b><span class="small">'+esc(r.arc)+(r.rank===10?' · MAX':'')+'</span><span class="meter" aria-hidden="true"><i style="width:'+r.rank*10+'%"></i></span></span><select data-field="links.'+esc(r.arc)+'" aria-label="'+esc(r.arc)+' current rank">'+Array.from({length:11},(_,i)=>'<option value="'+i+'" '+(i===r.rank?'selected':'')+'>'+(i===0?'Not started':i===10?'10 · MAX':'Rank '+i)+'</option>').join('')+'</select></label>';
 const group=(title,list)=>list.length?'<h3 class="rank-track-heading">'+title+' <span class="small">· '+list.length+'</span></h3><div class="rank-track-grid">'+list.map(row).join('')+'</div>':'';
 return card('Social Link ranks','<div class="rank-track-summary"><span><b>'+started.length+' / '+rows.length+'</b> started</span><span><b>'+maxed.length+'</b> maxed</span></div><p class="small">Set the rank shown in your game. Changes save automatically; rank 0 means not started. Entering a positive rank confirms that link.</p>'+group('In progress',started.filter(r=>r.rank<10))+group('Maxed',maxed)+(compact?(!started.length?'<p>No ranks recorded yet.</p>':'')+'<div class="bar"><button data-go="Social links">View &amp; edit all '+rows.length+' links →</button></div>':group('Not started',unstarted)),'full rank-tracker-card');
}
function socialDirectoryPage(){
 const knownNames=new Set(['Yosuke','Chie','Yukiko','Nanako','Dojima','Marie','Adachi','Margaret','Kanji','Eri'].map(n=>n.toLowerCase()));
 const rows=linkDirectory.filter(([arc,n])=>identityIsConfirmed({name:n,type:'social',arcana:arc})||knownNames.has(String(n).toLowerCase()));
 const query=socialDirectoryQuery.trim().toLowerCase();
 const matches=rows.filter(([arc,n])=>{
  if(query&&![arc,n].join(' ').toLowerCase().includes(query))return false;
  const rank=Number(state.links?.[arc]||0),status=linkStatus([arc,n,...linkDirectory.find(x=>x[0]===arc&&x[1]===n)?.slice(2)||[]],state.date);
  if(socialDirectoryFilter==='tracked')return rank>0;
  if(socialDirectoryFilter==='available')return /Possible today|Check afternoon|Check evening|Check at home|Check daytime|Story progression/.test(status);
  if(socialDirectoryFilter==='upcoming')return status==='Not yet indexed as unlocked';
  if(socialDirectoryFilter==='conditional')return /Conditional|Restricted|Unlock requirement unmet|Check unlock|rain|School break|Exam break/.test(status);
  return true;
 });
 const confirmedRows=matches.filter(([arc,n])=>identityIsConfirmed({name:n,type:'social',arcana:arc}));
 const knownOnlyRows=matches.filter(([arc,n])=>!identityIsConfirmed({name:n,type:'social',arcana:arc}));
 const dayNames=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
 const header='<div class="social-directory-head" role="row"><div role="columnheader">Social Link</div><div role="columnheader">Rank &amp; Persona</div><div role="columnheader">Availability &amp; requirements</div><div role="columnheader">Choices / answers</div></div>';
 const nameOnly=([arc,n])=>'<div class="social-directory-row social-directory-locked" role="row"><div class="social-directory-cell" role="cell" data-label="Social Link"><b><span data-visible-identity-name="true">'+esc(n)+'</span></b><span class="pill">'+esc(arc)+'</span></div><div class="social-directory-cell" role="cell" data-label="Rank & Persona"><span class="small">Not tracked yet</span></div><div class="social-directory-cell" role="cell" data-label="Availability & requirements"><span class="small">Confirm your encounter to unlock personal schedule and route details.</span></div><div class="social-directory-cell social-directory-answers" role="cell" data-label="Choices / answers"><span class="small">Answers appear after encounter confirmation.</span></div></div>';
 const confirmedCards=confirmedRows.map(l=>{
  const [arc,n,start,time,daysList,rain,loc,req,stat,min]=l;
  const rank=Number(state.links[arc]||0),futureHidden=spoilerFar(start),status=futureHidden?'Future availability hidden until within seven days.':linkStatus(l,state.date);
  const scheduleText=futureHidden?'Hidden until within seven days':(Array.isArray(daysList)&&daysList.length?daysList.map(d=>dayNames[d]).join(', '):time);
  const locationText=futureHidden?'Hidden until within seven days':safeIdentityText(loc,'Location details hidden until encounter confirmation.');
  const sensitiveRoute=/\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June|July|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\b|\b(?:girl|boy|man|woman|stranger|unknown person)\b/i.test(req||'');
  const reachedLogistics=start<=state.date&&['Emperor','Fortune'].includes(arc)&&!hasUnconfirmedCharacterReference(req);const routeText=futureHidden||(sensitiveRoute&&!reachedLogistics)||hasUnconfirmedCharacterReference(req)?'Additional route details are kept out of view until the relevant date or encounter.':safeIdentityText(req,'Additional route details hidden until encounter confirmation.');
  const rainText=futureHidden?'':rain===true?'Can meet in rain':rain===false?'Usually unavailable in rain':'Weather / condition-dependent';
  const matched=state.roster.filter(p=>p.arcana===arc).map(p=>esc(p.name)+' · Lv '+esc(p.level)).join(', '),personaMatches=(matched?'<p class="small"><b>Matching Personas recorded:</b> '+matched+'</p><p class="small">Carry a Persona matching '+esc(arc)+' when meeting this person for a potential relationship-point bonus (archived sources report 1.51× / 1.5×; exact multiplier and rounding disputed). Your roster does not confirm which Persona is currently equipped.</p>':'<p class="small">No matching Persona is recorded in your roster. Check the Persona Index if you want to prepare for a possible matching-Arcana relationship-point bonus; exact multiplier and rounding disputed.</p>')+'<button class="small-button" data-act="socialPersona" data-arcana="'+esc(arc)+'">Browse '+esc(arc)+' Personas →</button>';
  const branchRequired=arc==='Strength'?'sports club':arc==='Sun'?'cultural club':'';
  const branchValue=arc==='Strength'?state.club:arc==='Sun'?state.culture:'';
  const branchMatch=r=>!r.branch||(r.branch==='basketball'&&state.club==='Basketball')||(r.branch==='soccer'&&state.club==='Soccer')||(r.branch==='music'&&state.culture==='Music')||(r.branch==='drama'&&state.culture==='Drama');
  const nextAnswers=rank<10&&!rc2Has(arc,rank)?socialProgressionAnswers.filter(r=>r.arcana===arc&&r.kind==='dialogue'&&Number(r.rankFrom)===rank&&socialProgressionIdentityVisible(r)&&socialProgressionRankAvailable(r)&&branchMatch(r)):[];
  const answerHtml=rank>=10?'<span class="small">Link maxed.</span>':rc2Has(arc,rank)?'<span class="small">Use the corrected current-rank panel above.</span>':nextAnswers.length?nextAnswers.map(socialProgressionRecordHtml).join(''):(branchRequired&&!branchValue||branchRequired&&branchValue==='Unknown')?'<span class="small">Set your '+branchRequired+' in My Save to show the correct answer branch.</span>':'<span class="small">No selectable dialogue record indexed for this next rank. Story / quest progression and missing records are kept separate.</span>';
  const datedCandidate=rank>0&&rank<10?socialPlanFindDatedCandidate(arc,n,rank):null;
  const candidateDate=datedCandidate?.date||'',candidateSlot=datedCandidate?.slot||'',candidateBranch=datedCandidate?.branch||'',candidateTitle=n+' Social Link · Rank '+(rank+1)+' candidate',candidateIdentity=candidateDate?socialPlanActivityIdentity(arc,candidateBranch,rank+1,candidateDate,candidateSlot):'',candidateTask=String(state.slots?.[candidateDate]?.[candidateSlot]?.task||''),candidatePlans=state.slots?.[candidateDate]?.[candidateSlot]?.socialPlans,structuredAlready=Array.isArray(candidatePlans)&&candidatePlans.some(x=>x&&x.id===candidateIdentity),legacyAlready=candidateTask.toLowerCase().includes(candidateTitle.toLowerCase()),canAddCandidate=!!datedCandidate&&candidateDate>=state.date&&!spoilerFar(candidateDate),alreadyPlanned=canAddCandidate&&(structuredAlready||legacyAlready);
  const addCandidate=canAddCandidate?(alreadyPlanned?'<button class="small-button" data-act="openPlannedSocial" data-plan-date="'+esc(candidateDate)+'" data-plan-slot="'+candidateSlot+'" data-plan-title="'+esc(candidateTitle)+'" data-social-id="'+esc(candidateIdentity)+'" data-social-arcana="'+esc(arc)+'" data-social-branch="'+esc(candidateBranch)+'" data-social-rank="'+(rank+1)+'" data-social-character="'+esc(n)+'">Already in Daily Plan · Open →</button>':'<button class="small-button" data-act="addplanactivity" data-plan-date="'+esc(candidateDate)+'" data-plan-slot="'+candidateSlot+'" data-plan-title="'+esc(candidateTitle)+'" data-social-id="'+esc(candidateIdentity)+'" data-social-arcana="'+esc(arc)+'" data-social-branch="'+esc(candidateBranch)+'" data-social-rank="'+(rank+1)+'" data-social-character="'+esc(n)+'">Add candidate to Daily Plan · '+esc(dateLabel(candidateDate))+' →</button>')+'<p class="small">Planning adds a structured note only; it does not confirm availability or a rank-up, or mark attendance as completed.</p>':'';
  const requirement=nextAnswers.find(x=>Number.isFinite(Number(x.nextRankPoints)))?.nextRankPoints;
  const requirementHtml=rank<10?'<p class="small"><b>Next-rank dialogue target:</b> '+(requirement!==undefined?esc(requirement)+' base points indexed for this rank':'Not recorded for the next rank in the indexed dialogue set')+'</p>':'';
  const progress='<div class="social-rank-progress"><b>Rank '+rank+' / 10</b><div class="meter" role="progressbar" aria-label="'+esc(n)+' Social Link rank progress" aria-valuemin="0" aria-valuemax="10" aria-valuenow="'+rank+'"><i style="width:'+rank*10+'%"></i></div><label class="small">Update after playing '+select('links.'+arc,Array.from({length:11},(_,i)=>i),rank)+'</label></div>';
  const timing=futureHidden?'Hidden until within seven days':esc(time)+' · Starts '+esc(dateLabel(start))+' · '+esc(scheduleText);
  const gateRows=[];if(!futureHidden&&stat)gateRows.push([stat,min]);if(!futureHidden&&arc==='Fortune')gateRows.push(['Courage',5]);const gate=gateRows.map(([name,target])=>{const current=Number(state.stats?.[name]||1);return '<p class="small"><b>Initial stat gate:</b> '+esc(name)+' '+esc(target)+' · your rank '+current+' · '+(rank>0?'link already started':current>=target?'stat met':'raise before unlocking')+'</p>';}).join('')+(!futureHidden&&rank===0&&['Moon','Death'].includes(arc)?'<p class="small"><b>Prerequisite link:</b> '+(arc==='Moon'?'Strength':'Devil')+' Rank 4 · your rank '+Number(state.links?.[arc==='Moon'?'Strength':'Devil']||0)+'</p>':'');
  return '<div class="social-directory-row" role="row"><div class="social-directory-cell" role="cell" data-label="Social Link"><b>'+esc(n)+'</b><span class="pill">'+esc(arc)+'</span></div><div class="social-directory-cell" role="cell" data-label="Rank & Persona">'+progress+personaMatches+'</div><div class="social-directory-cell" role="cell" data-label="Availability & requirements"><b>'+esc(status)+'</b><p class="small">'+timing+'</p><p>'+esc(locationText)+'</p>'+(rainText?'<p class="small">'+esc(rainText)+'</p>':'')+gate+'<p class="small">'+esc(routeText)+'</p></div><div class="social-directory-cell social-directory-answers" role="cell" data-label="Choices / answers">'+requirementHtml+answerHtml+addCandidate+'</div></div>';
 });
 const directory=confirmedCards.concat(knownOnlyRows.map(nameOnly));
 return heading('Daily life','Social Links','A practical dashboard for your tracked ranks, availability and next-rank dialogue. Update ranks after you play; suggestions never change your save automatically.')+
 socialRankTrackerCard()+card('Find a Social Link','<div class="bar"><label class="small" for="socialDirectoryQuery">Search by character or Arcana</label><input id="socialDirectoryQuery" type="search" placeholder="Search names or Arcana…" value="'+esc(socialDirectoryQuery)+'"><label class="small" for="socialDirectoryFilter">Show</label><select id="socialDirectoryFilter">'+[['all','All links'],['tracked','Tracked'],['available','Available / check today'],['upcoming','Upcoming / not yet unlocked'],['conditional','Conditional / restricted']].map(([v,l])=>'<option value="'+v+'" '+(socialDirectoryFilter===v?'selected':'')+'>'+l+'</option>').join('')+'</select></div><div class="social-directory-summary"><b>'+confirmedRows.length+' tracked / encounter-confirmed</b><span class="small">'+rows.length+' visible names · rank and schedule details remain encounter-gated</span></div><p class="small">Ranks are editable in the tracker above. The answers column shows only indexed answers for the next rank and the selected club branch. A best answer does not guarantee a rank-up.</p>')+
 card('Link details & next-rank answers','<div class="social-directory-table" role="table" aria-label="Social Link progress and next-rank answers">'+header+(directory.length?directory.join(''):'<p class="small">No links match this filter. Set a rank above or choose All links.</p>')+'</div>','full')+
 socialProgressionFinderHtml()+card('Weekly schedule estimates & schedule notes','<p class="small">Weekly schedules and date-specific candidates are estimates, not guaranteed appearances. Check the actual in-game schedule, story restrictions, weather and prerequisites. Future date details remain hidden beyond the seven-day boundary.</p><button data-go="Calendar">Open calendar →</button>')+
 '<p class="small">Name visibility does not confirm an encounter. The rank tracker accepts manual progress for every Arcana; detailed schedules remain encounter-gated. No hidden relationship points or rank-up readiness are inferred.</p>';
}


function dungeonAvailable(d){return d==='Marukyu'?state.date>='2011-06-25'&&!!state.done?.spoilerThirdDungeonReached:true}
