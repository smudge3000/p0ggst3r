// Executed in an isolated browser page containing ONLY synthetic progress.
// Assert current behavior, not markup from the retired v0.8.37 dashboard.
() => {
 const results=[]; let group='';
 const check=(label,condition)=>{results.push({group,label,ok:!!condition});};
 const test=(name,fn)=>{group=name;try{fn();}catch(e){results.push({group,label:'Group execution: '+e.message,ok:false});}};
 const $q=s=>document.querySelector(s), main=()=>$q('main'), text=()=>main().innerText, markup=()=>main().innerHTML;
 const click=s=>{const el=$q(s);if(!el)throw Error('Missing control: '+s);el.click();};
 const value=(s,v)=>{const el=$q(s);if(!el)throw Error('Missing input: '+s);el.value=v;};
 const selectValue=(s,v)=>{value(s,v);$q(s).dispatchEvent(new Event('change',{bubbles:true}));};
 const open=n=>{go(n);};
 const keyValue=()=>localStorage.getItem('inaba-log-v01');
 function fixture(date='2011-06-10',extra={}){
  state={...cloneInitial(),date,level:25,...extra};rcClearSession();p1Tab='Free errands';p1CalendarMode='Month';homeTab='Plan';personaTab='Roster';p12Band=null;coachTarget='Sarasvati';answerMode='Today';answerQuery='';answerFilter='All';questTab='All';history=[];open('Today');
 }
 const h=(t)=>text().toLowerCase().includes(String(t).toLowerCase());
 test('calendar',()=>{
  fixture('2011-05-26');open('Calendar');
  const stored=keyValue();check('Month has 31 selectable in-range date labels',main().querySelectorAll('[data-act=p1CalSelect]:not(:disabled)').length===31);
  click('[data-act=p1CalSelect][data-date="2011-05-31"]');check('Unreached date only weather, no answers or daily markers',h('future preview')&&!h('Use soy sauce')&&!$q('.p13-calendar-detail'));
  click('[data-act=p1OpenDate]');check('Future day guide weather only and read-only',h('date preview')&&h('future date')&&!$q('.p1-walkthrough')&&!$q('.p14-event')&&state.date==='2011-05-26');
  click('[data-act=p1ReturnToday]');check('Returning restores saved date and answer',h('Attendance logs')&&state.date==='2011-05-26');
  open('Calendar');click('[data-act=p1CalToday]');click('[data-act=p1CalMode][data-tab=Week]');
  const before=p12Week;click('[data-act=p1CalShift][data-offset="1"]');check('Weekly arrows advance exactly seven days across month',days(before,p12Week)===7&&main().querySelectorAll('[data-act=p1CalSelect]').length===7);
  const week=p12Week;const d=main().querySelector('[data-act=p1CalSelect]:not(:disabled)').dataset.date;click('[data-act=p1CalSelect][data-date="'+d+'"]');check('Selection does not shift displayed week',week===p12Week&&p1Selected===d);
  check('All calendar browsing leaves state and persistent bytes unchanged',state.date==='2011-05-26'&&keyValue()===stored);
  fixture('2012-03-20');open('Calendar');click('[data-act=p1CalMode][data-tab=Week]');const last=p12Week;click('[data-act=p1CalShift][data-offset="1"]');check('Final week cannot advance past the last playable date',p12Week===last&&p1Selected<='2012-03-20');
  check('Out-of-range cells disabled',Array.from(main().querySelectorAll('[data-act=p1CalSelect]')).filter(x=>x.dataset.date>'2012-03-20').every(x=>x.disabled));
  fixture('2011-04-11');open('Calendar');click('[data-act=p1CalMode][data-tab=Week]');const first=p12Week;click('[data-act=p1CalShift][data-offset="-1"]');check('First week bounded',p12Week===first);
  fixture('2011-06-10');open('Calendar');check('Reached date includes planning detail',!!$q('.p13-calendar-detail')&&h('Afternoon')&&h('Evening')&&!!$q('[data-act=p1OpenDate]'));
  fixture('2011-07-20');check('Exam day restricts ordinary activity',p1Slot(state.date,'Afternoon').restricted||/restricted|no free time/i.test(p1Slot(state.date,'Afternoon').status));
 });
 test('today',()=>{
  fixture('2011-06-08');check('Reached classroom answer retained',h('balance beam')&&h('answer'));
  fixture('2011-08-28');check('Optional homework remains metadata-only even when reached',h('optional homework')&&h('metadata only')&&!h('platypus venom')&&!$q('[data-act=p14Prompt]'));check('No raw homework prompt or answer in reached Today DOM',!markup().toLowerCase().includes('platypus venom')&&!markup().toLowerCase().includes('male platypus'));
  fixture('2011-06-10',{links:{...initial.links,Justice:4,Magician:3,Hierophant:3},slots:{'2011-06-10':{Evening:{task:'Synthetic plan note',done:true}}}});check('Compact Today includes walkthrough, weather, reminders and explicit tabs',!!$q('.p1-walkthrough')&&!!$q('.p1-weather')&&!!$q('[data-act=p1Tab][data-tab=Evening]'));
  click('[data-act=p1Tab][data-tab=Evening]');check('Saved note survives changing tabs',state.slots['2011-06-10'].Evening.task==='Synthetic plan note'&&state.slots['2011-06-10'].Evening.done===true);
  const note=keyValue();click('[data-act=p1Shift][data-offset="1"]');check('Future browsing has no activity controls or save writes',!$q('.p1-walkthrough')&&keyValue()===note&&state.date==='2011-06-10');click('[data-act=p1ReturnToday]');
  fixture('2011-06-01',{links:{...initial.links,Priestess:3,Chariot:3,Justice:3}});click('[data-act=p1Tab][data-tab=Afternoon]');check('Eligible link candidates shown without toggle',!!$q('.p13-links')&&!h('known social link candidates'));
  fixture('2011-06-02');const choices=p13Activities(state.date,'Afternoon');check('Rainy-day activity restrictions and Aiya alternatives',choices.some(x=>/Mega Beef Bowl/i.test(x.name))&&!choices.some(x=>/Mabo tofu|Chow mein|Steak bowl/i.test(x.name)));
  fixture('2011-07-12');check('July reached guide present and indexed cooking available if eligible',!!$q('.p1-walkthrough')&&!!p13Overlay[state.date]);
  for(const d of ['2011-08-12','2011-09-11','2011-10-12','2011-11-01','2011-12-10','2012-01-16','2012-02-01','2012-03-20']){fixture(d);check('Reached monthly page renders '+d,!!main().querySelector('h1')&&text().length>50);}
  fixture('2012-03-01');check('Skipped date does not imply playable slot',h('no ordinary playable activity')&&!$q('.p1-walkthrough'));
 });
 test('legacy-planner',()=>{
  fixture('2011-05-26');check('Detailed planner remains linked from Today',!!$q('[data-go="Detailed planner"]'));click('[data-go="Detailed planner"]');check('Legacy planner renders original checklist and support sections',h('activity checklist')&&markup().includes('daily-plan-reference-grid')&&!!$q('#plan-datebook')&&!!$q('#plan-progress')&&!!$q('#plan-outlook'));
  check('Legacy planner provides actual save-based slot editor and plan actions',!!$q('[data-plan-check]')&&!!$q('[data-field^="slots."]'));
  for(const d of ['2011-06-01','2011-07-12','2011-08-23','2011-09-02','2011-10-12','2011-11-01']){fixture(d);open('Detailed planner');check('Older datebook and source details accessible '+d,h('activity checklist')&&!!$q('#plan-datebook'));}
  open('Library');check('Coverage and guide tools remain navigable',!!$q('[data-go="Coverage"]')&&!!$q('[data-go="Quick Reference"]')&&!!$q('[data-go="Combat"]')&&!!$q('[data-go="Personas"]'));open('Coverage');check('Coverage separates guide evidence from progress',text().length>150&&h('coverage'));
  fixture('2011-05-26');open('Preparation');check('Preparation checklist persists and unknown supply quantity distinct',!!$q('input[data-field="prep.2011-05-26.hp"]')&&h('Not recorded'));click('input[data-field="prep.2011-05-26.hp"]');check('Preparation does not mark inventory or quest ownership',state.prep['2011-05-26'].hp===true&&Object.keys(state.inventory).length===0&&Object.keys(state.quest).length===0);
 });
 test('combat',()=>{
  fixture('2011-06-10');state.floor=10;open('Field guide');check('Floor data hidden until explicit floor confirmation',!$q('.rc-card h3')&&!h('Treasure chest candidates'));
  value('#rcArea','2');value('#rcFloor','3');click('[data-act=rcConfirmFloor]');check('Only explicit floor confirmed, not floor tracker or adjacent floor',rcFloorOK(2,3)&&!rcFloorOK(2,2)&&!rcFloorOK(2,4)&&state.floor===10&&state.done['rc2:floor:2:3']===true);
  check('Reached floor has candidate enemy and treasure reference',h('Ordinary & rare enemy candidates')&&h('Treasure chest candidates')&&h('HP')&&h('Lv'));
  const snapshot=JSON.stringify(state.done);value('#rcArea','9');value('#rcFloor','1');click('[data-act=rcConfirmFloor]');check('Future floor cannot be confirmed early',JSON.stringify(state.done)===snapshot&&!rcAreaConfirmed(9));
  fixture('2011-06-10');open('Bosses');check('Boss tactics not displayed before lookup',!$q('.p14-boss-card'));
  const boss=p14BossData.find(x=>x.area===1&&x.kind==='Main'&&x.date<=state.date);value('#p14BossQuery',boss.name);click('[data-act=p14BossLookup]');check('Confirmed boss gets stats/affinities and independent flags',!!$q('.p14-boss-card')&&!!$q('.p14-boss-stats')&&h('Enemy level')&&p14BossRevealed.has(boss.id)&&!p14BossDefeated.has(boss.id));
  check('Optional and future encounter details remain unconfirmed',p14BossData.filter(x=>x.id!==boss.id).every(x=>!p14BossRevealed.has(x.id)));
  const future=p14BossData.find(x=>x.date>state.date);value('#p14BossQuery',future.name);click('[data-act=p14BossLookup]');check('Future boss lookup cannot reveal stats or set flag',!p14BossRevealed.has(future.id)&&h('No eligible matching encounter'));
  fixture('2011-06-25',{done:{spoilerThirdDungeonReached:true}});filters.dungeon='Marukyu';open('Combat');check('Reached area ordinary enemy reference works independently of Seen',dungeonAvailable('Marukyu')&&h('HP')&&h('Lv')&&!markup().includes('data-seen='));
 });
 test('answers-quests',()=>{
  fixture('2011-05-26');open('Answers');check('Reached answer finder only offers reached answers',h('Attendance logs')&&!h('Sphenopalatine')&&!$q('#answerFuture'));
  answerMode='Through today';answerQuery='Brain freeze';render();check('Keyword search cannot reveal unreached answers',!h('Sphenopalatine'));
  fixture('2011-06-10',{quest:{6:'Completed',20:'Accepted'}});open('Quests');check('Quest journal retains 69 unique IDs, filters future titles',quests.length===69&&new Set(quests.map(q=>q[0])).size===69&&quests.filter(q=>q[2]>state.date).every(q=>!questIdentityVisible(q)));
  const q=quests.find(x=>x[0]===20);check('Reached accepted quest lifecycle reachable',!!rc2QuestLifecycle(q)&&h('Research-backed quest lifecycle'));
  check('Quest lifecycle does not automatically complete request',state.quest[20]==='Accepted'&&rc2Data.quests[20]);
  open('Missables');check('Missable radar carries pending request and only reached reminders',h('Pending requests')&&h('Q20')&&!h('Dec 24'));
  open('Quick Reference');check('Mechanics and legacy reference page accessible',h('Practical game mechanics')&&text().length>300);
 });
 test('personas',()=>{
  fixture();open('Personas');personaTab='Index';render();check('Complete 205 standalone reference profiles without story-only suggestions',Object.values(personaFusionIngredientIndex).every(x=>!!p13Profile(x.name))&&main().querySelectorAll('option').length>0);
  check('Party forms require explicit eligible lookup',rc2Data.party.length===21&&!!$q('#rc2PartyName'));value('#rc2PartyName',rc2Data.party.find(x=>x.form===3).name);click('[data-party-lookup]');check('Unreached evolution not exposed',h('No eligible matching form'));
  personaTab='Levels';render();check('Current level defaults to role-based shortlist, not universal ranking',Number($q('#p12Band').value)===2&&h('not a universal power ranking')&&!!$q('.p13-tier-card'));
  selectValue('#p12Band','5');check('Explicit band selection does not change saved level',state.level===25&&Number($q('#p12Band').value)===5&&h('Browsing another level band'));
  const target=$q('.p13-tier-card button[data-act=personaCoach]')?.dataset.target;if(target)click('.p13-tier-card button[data-act=personaCoach]');check('Build coach opens correct Persona and natural learnset',target&&coachTarget===target&&personaTab==='Build'&&h(target)&&h('Natural'));
 });
 test('social',()=>{
  const tracked={...initial.links,Magician:3,Priestess:3,Hierophant:3,Chariot:2,Justice:2,Hermit:2,Strength:3,Temperance:2,Sun:3,Jester:2,Aeon:4};
  fixture('2011-06-10',{links:tracked,club:'Basketball',culture:'Music',stats:{Knowledge:2,Courage:2,Expression:2,Understanding:2,Diligence:2}});open('Social links');
  check('225 transition inventory retained',rc2Data.social.length===225&&Object.keys(rc2Data.wording).length>=51);
  check('Current-rank reference requires disclosure',!!$q('[data-act=rcSocial][data-arc=Magician]')&&!rcSocialOpen.has('Magician|3'));click('[data-act=rcSocial][data-arc=Magician]');check('Current rank only and CP scale stated',h('R3 → R4')&&h('Base CP')&&h('1.51×')&&h('No guaranteed rank readiness'));
  check('Selected club branch only',rc2Rank('Strength',3)?.branch==='basketball'&&rc2Rank('Sun',3)?.branch==='music');state.club='Soccer';state.culture='Drama';render();check('Alternate club branch used without showing both',rc2Rank('Strength',3)?.branch==='soccer'&&rc2Rank('Sun',3)?.branch==='drama');
  state.club='Unknown';state.culture='Unknown';render();check('Unknown branches are not guessed',!rc2Rank('Strength',3)&&!rc2Rank('Sun',3));
  state.links.Hierophant=4;rcSocialOpen.add('Hierophant|4');render();check('Rank-level gate from matching source record shown',rcSocialInfo('Hierophant').includes('Rank gate:')||rcSocialInfo('Hierophant').includes('Requires Expression'));
  check('Future date-gated answers remain protected',!rcSocialInfo('Aeon').includes('Matching stored prompt wording'));
  state.links.Magician=4;render();check('Rank change invalidates old expanded prompt',!rcSocialOpen.has('Magician|4')&&rcSocialInfo('Magician').includes('R4 → R5'));
 });
 test('rescue',()=>{
  fixture('2011-05-19');open('Rescue Tracker');check('Unreached deadlines hidden',!h('Jun 4')&&!h('Dec 24'));
  state.done.spoilerEncounter1Reached=true;render();check('Reached objective can display deadline more than seven days ahead',h('Jun 4')&&!h('Dec 24')&&!!$q('[data-rescue-stage=preparation]'));
  click('[data-rescue-stage=preparation]');check('Rescue stage saves independently',state.rescueProgress['2011-06-04'].preparation===true&&!rescueProgressFor('2011-06-04').rescued);
  fixture('2011-12-14',{rescueProgress:{'2011-12-24':{preparation:true}}});open('Rescue Tracker');check('December earlier recommendation not prematurely revealed',h('Dec 24')&&!h('Dec 22'));
  fixture('2011-12-15',{rescueProgress:{'2011-12-24':{preparation:true}}});open('Rescue Tracker');check('December 22 recommendation distinct from absolute deadline at seven days',h('Dec 22')&&h('Dec 24')&&h('not a second hard deadline'));
 });
 test('navigation',()=>{
  fixture();open('Library');for(const n of ['Coverage','Sources','Combat','Bosses','Personas','Inventory','Quests','Item finder','Field guide'])check('Library link '+n,!!$q('[data-go="'+n+'"]'));
  click('[data-go=Personas]');check('Persona link works',page==='Personas');click('#bottomnav [data-go=Today]');check('Today direct navigation and active accessibility marker',page==='Today'&&$q('#bottomnav [data-go=Today]')?.getAttribute('aria-current')==='page');
 });
 return results;
}
