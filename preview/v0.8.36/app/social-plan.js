// Daily Plan progression references. Derived from reference data + the user's existing save; never writes progress.
function socialPlanArcanaConfirmed(arcana){
 const link=(linkDirectory||[]).find(row=>row[0]===arcana);
 return !!link&&identityIsConfirmed({name:link[1],type:'social',arcana});
}
function socialPlanMilestoneVisible(m){
 if(m.targetDate&&spoilerFar(m.targetDate))return false;
 if(m.minLinkRank&&Number(state.links?.[m.identityArcana]||0)<m.minLinkRank)return false;
 return true;
}
function socialPlanMilestoneLabel(m){
 const identityArcana=m.identityArcana;
 if(identityArcana&&!socialPlanArcanaConfirmed(identityArcana)){const link=(linkDirectory||[]).find(row=>row[0]===identityArcana);return (link?link[1]+' · ':'')+(m.genericLabel||'Encounter-specific link gate · details hidden');}
 if(m.identityArcanas?.length){
  const known=m.identityArcanas.filter(socialPlanArcanaConfirmed);
  if(!known.length){const names=(m.identityArcanas||[]).map(arc=>(linkDirectory||[]).find(row=>row[0]===arc)?.[1]).filter(Boolean);return (names.length?names.join(' / ')+' · ':'')+(m.genericLabel||'Dialogue or access milestone · encounter details hidden');}
  return m.affects.filter(x=>!x.arcana||known.includes(x.arcana)).map(x=>x.label).join(' · ')||m.genericLabel;
 }
 return m.affects?.map(x=>typeof x==='string'?x:x.label).join(' · ')||m.genericLabel||'Progression target';
}
function socialPlanStatGuide(){
 const stats=['Knowledge','Courage','Expression','Understanding','Diligence'];
 const cards=stats.map(stat=>{
  const rank=Math.max(1,Math.min(5,Number(state.stats?.[stat])||1));
  const rows=socialStatMilestones.filter(m=>m.stat===stat&&socialPlanMilestoneVisible(m));
  const items=rows.map(m=>{
   const left=Math.max(0,m.rank-rank),status=left===0?'Target met':left+' rank'+(left===1?'':'s')+' to target';
   const kind=({'required-gate':'Required gate','recommended-target':'Recommended target','optional-goal':'Optional goal','disputed-requirement':'Disputed requirement'})[m.kind]||'Reference';
   const window=m.targetDate?'By '+dateLabel(m.targetDate):m.window||'When the next relevant rank is available';
   return '<article class="daily-plan-entry"><div class="row"><b>'+esc(kind)+' · Rank '+m.rank+'</b><span class="pill">'+esc(status)+'</span></div><p>'+esc(socialPlanMilestoneLabel(m))+'</p><p class="small">'+esc(window)+(m.note?' · '+m.note:'')+'</p></article>';
  }).join('');
  return '<section class="social-plan-stat"><div class="row"><b>'+esc(stat)+'</b><span class="pill">Rank '+rank+' / 5</span></div>'+ (items||'<p class="small">No additional milestone is currently visible. Later or encounter-specific targets remain behind the date and encounter safeguards.</p>')+'</section>';
 }).join('');
 return '<div class="social-plan-stats">'+cards+'</div><p class="small">Progress uses your saved stat ranks. These are target ranks, not guaranteed daily gains; activities award different amounts and rank-ups depend on accumulated points.</p><p class="small">Sources: '+socialPlanSourceLinks(['stats','jobs'])+'</p>';
}
function socialPlanSourceLinks(ids){
 return (ids||[]).map(id=>socialPlanSources[id]).filter(Boolean).map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.label)+'</a>').join(' · ');
}
function socialPlanDeadlineDescription(r){
 const date=r.date||r.lockoutAfter;
 if(r.kind==='hard-cutoff'){
  if(spoilerFar(date))return 'Hard continuation cutoff · date and reward details unlock within seven in-game days.';
  if(state.date>r.date)return Number(state.links?.[r.arcana]||0)>=r.targetRank?'The cutoff date has passed, but your tracked link rank meets the Rank '+r.targetRank+' continuation requirement. The max-rank reward enables Magatsu-Izanagi fusion.':'The cutoff date has passed. If Rank '+r.targetRank+' was not reached by then, the remaining link progression is locked.';
  return 'Reach Rank '+r.targetRank+' by '+dateLabel(r.date)+' to keep the remaining link progression available. Max rank grants the key item used to fuse Magatsu-Izanagi.';
 }
 if(r.kind==='conservative-target'){
  if(spoilerFar(date))return 'Conservative completion target · date and route reward details unlock within seven in-game days.';
  if(state.date>r.date&&Number(state.links?.[r.arcana]||0)>=10)return 'Your tracked link is already maxed, so no further completion action is needed. The conservative target was December 22; sources differ on the final cutoff. The Old Bamboo Comb enables Kaguya fusion and the Golden bonus route.';
  if(state.date>r.date)return 'The conservative target has passed, but sources disagree on the final cutoff. Do not treat this date alone as proof the link is unavailable; check your current story progression.';
  return 'Aim to reach max rank by '+dateLabel(r.date)+'. This is a conservative target, not a universally confirmed hard cutoff. The reward enables Kaguya fusion and unlocks the Golden bonus route.';
 }
 if(r.kind==='temporary-story-lockout'){
  const lockoutPassed=state.date>r.lockoutAfter;
  const lockoutNear=!spoilerFar(r.lockoutAfter);
  const returnNear=!spoilerFar(r.returns);
  if(!lockoutPassed&&!lockoutNear)return 'Temporary story interruption · dates and return details unlock within seven in-game days.';
  if(state.date>=r.returns)return 'The temporary story lockout ended; this link returned in Golden on '+dateLabel(r.returns)+'. Normal schedules and prerequisites still apply.';
  const startText='Temporarily unavailable after '+dateLabel(r.lockoutAfter)+'.';
  return startText+(returnNear?' Returns in Golden on '+dateLabel(r.returns)+'.':' The January return date remains hidden until it is within seven in-game days.');
 }
 if(r.kind==='general-availability-window'){
  if(spoilerFar(r.date))return 'Broad final availability window · date unlocks within seven in-game days. Individual schedules and prerequisites still apply.';
  return state.date>r.date?'The broad final availability window ('+dateLabel(r.date)+') has passed. Individual link status still depends on its rank, story progression and prerequisites.':'Broad final availability window: '+dateLabel(r.date)+'. This is not a guarantee that every optional link is available or completable on that date.';
 }
 return 'Availability details are not indexed.';
}
function socialPlanDeadlineGuide(){
 const rows=socialProgressionDeadlineData.map(r=>{
  const confirmed=r.arcana?socialPlanArcanaConfirmed(r.arcana):true;
  const link=(linkDirectory||[]).find(row=>row[0]===r.arcana);
  const title=link?link[1]+' · '+r.arcana+' Arcana':r.arcana?r.arcana+' Arcana priority':'General Social Link window';
  const kind=({'hard-cutoff':'Hard continuation cutoff','temporary-story-lockout':'Temporary story lockout','conservative-target':'Conservative recommended target','general-availability-window':'General final availability window'})[r.kind]||'Reference';
  const hidden=!!r.arcana&&!confirmed;
  const body=hidden?'Character-specific deadline and reward details remain hidden until encounter confirmation.':socialPlanDeadlineDescription(r);
  const allDates=[r.date,r.lockoutAfter,r.returns].filter(Boolean),datesSafe=!allDates.some(d=>spoilerFar(d)),sources=(!hidden&&datesSafe)?socialPlanSourceLinks(r.sourceIds):'';
  return '<article class="daily-plan-entry"><div class="row"><b>'+esc(hidden?'Social Link priority':title)+'</b><span class="pill">'+esc(kind)+'</span></div><p>'+esc(body)+'</p><p class="small">Confidence: '+esc(r.confidence||'not rated')+' · Source-backed guidance; check your in-game schedule and prerequisites.</p>'+(sources?'<p class="small">Sources: '+sources+'</p>':'')+'</article>';
 }).join('');
 return '<div>'+rows+'</div><p class="small">Party-member links can unlock follow-up attacks, recovery and survival assists, Persona evolution and ultimate Persona fusion rewards. Their practical value is separate from whether a particular date is available.</p>';
}
function socialPlanLevelRange(band){
 if(band.max===null)return 'Lv '+band.min+'+';
 if(band.min===band.max)return 'Around Lv '+band.min;
 return 'Lv '+band.min+'–'+band.max;
}
function socialPlanLevelGuide(){
 const flags=protagonistLevelBands.map((band,i)=>!!state.done?.[i===0?'spoilerEncounter1Reached':i===1?'spoilerEncounter2Reached':'spoilerEncounter'+(i+1)+'Reached']);
 let reached=0;while(reached<flags.length&&flags[reached])reached++;
 if(reached===0){
  return '<p class="small">No encounter-specific level range is shown until you explicitly confirm reaching the first major encounter. Date and player level never unlock this guide.</p>'+check('spoilerEncounter1Reached','I have reached the first major encounter');
 }
 const current=protagonistLevelBands[reached-1],next=protagonistLevelBands[reached],level=Math.max(1,Number(state.level)||1);
 let status='';
 if(current.max!==null&&level>current.max)status='<p class="weak">You are already above this recommended range. More grinding for this encounter is unnecessary.</p>';
 else if(level<current.min)status='<p class="small">Below the broad suggested range. Consider equipment, skills and party condition before deciding whether more experience would help.</p>';
 else if(current.max===null)status='<p class="weak">At or above this suggested threshold. More grinding for this progression window is unnecessary.</p>';
 else status='<p class="weak">Within the broad suggested range. Preparation still matters more than matching a number exactly.</p>';
 let html='<div class="row"><b>Current confirmed encounter · '+reached+'</b><span class="pill">'+esc(socialPlanLevelRange(current))+'</span></div><p class="small">Your saved level: '+level+'. These ranges are advisory, not mandatory gates.</p>'+status;
 if(current.alternateBossLevel)html+='<p class="small">One guide lists the encounter level around Lv '+current.alternateBossLevel+'.</p>';
 if(next)html+='<div class="row"><b>Next broad progression window</b><span class="pill">'+esc(socialPlanLevelRange(next))+'</span></div>'+(next.alternateBossLevel?'<p class="small">One guide lists the encounter level around Lv '+next.alternateBossLevel+'.</p>':'')+check('spoilerEncounter'+(reached+1)+'Reached','I have reached the next major encounter');
 else html+='<p class="small">All indexed progression bands have an explicit encounter confirmation.</p>';
 html+='<p class="small">Only the current confirmed band and the next broad range are shown. No boss, dungeon, mechanic or later encounter name is inferred from your date or level.</p><p class="small">Source: '+socialPlanSourceLinks(['level','levelOverview'])+'</p>';
 return html;
}
function socialPlanProgressionPanels(){
 return '<section class="daily-plan-section daily-plan-progression"><h3>Progression reference</h3><p class="small">Optional planning references based on your saved ranks and explicit encounter confirmations. Open only what you need.</p><details class="daily-plan-accordion"><summary>Social Link priorities and deadlines</summary><div class="daily-plan-subsection">'+socialPlanDeadlineGuide()+'</div></details><details class="daily-plan-accordion"><summary>Social-stat milestones</summary><div class="daily-plan-subsection">'+socialPlanStatGuide()+'</div></details><details class="daily-plan-accordion"><summary>Protagonist level readiness</summary><div class="daily-plan-subsection">'+socialPlanLevelGuide()+'</div></details></section>';
}
