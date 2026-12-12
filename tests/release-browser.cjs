'use strict';
// Runs only on isolated loopback servers with synthetic saves, never the live site.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),https=require('node:https');
const candidate=path.resolve(__dirname,'..'),baseline=process.env.INABA_BASELINE_DIR?path.resolve(process.env.INABA_BASELINE_DIR):null;
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.png':'image/png','.webmanifest':'application/manifest+json'};
const cacheId=fs.readFileSync(path.join(candidate,'sw.js'),'utf8').match(/const CACHE='([^']+)'/)[1];
const key='inaba-log-v01',pages=['Today','Detailed planner','Library','Quick Reference','Preparation','My journey','Calendar','Coverage','Answers','Rescue Tracker','Missables','Combat','Field guide','Item finder','Bosses','Social links','Attributes','Quests','Books & jobs','Locations','Personas','Inventory','Tier lists','My save','Sources'];
let root=candidate;
const serve=(req,res)=>{try{let u=new URL(req.url,'http://127.0.0.1'),p=decodeURIComponent(u.pathname).replace(/^\/+/, '');if(!p||p.endsWith('/'))p+='index.html';const file=path.resolve(root,p);if(!file.startsWith(root+path.sep))throw Error('invalid path');const data=fs.readFileSync(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);}catch{res.writeHead(404);res.end();}};
const listen=s=>new Promise((resolve,reject)=>{s.once('error',reject);s.listen(0,'127.0.0.1',()=>resolve(s.address().port));});
const close=s=>new Promise(r=>s.close(r));
const ready=async p=>{await p.waitForSelector('body:not(.not-ready)');};
const nav=async(p,n)=>p.evaluate(n=>{page=n;render()},n);
const state=async p=>p.evaluate(()=>JSON.parse(JSON.stringify(state)));
const raw=async p=>p.evaluate(k=>localStorage.getItem(k),key);
async function testBrowser(engine,name,origin){const b=await engine.launch({headless:true});try{const ctx=await b.newContext({viewport:{width:1440,height:900},serviceWorkers:'block'});const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());p.setDefaultTimeout(15000);
 root=baseline||candidate;await p.goto(origin);await ready(p);const fixture=await p.evaluate(()=>({...initial,date:'2011-06-10',level:25,dark:true,club:'Basketball',culture:'Music',roster:[{name:'Sarasvati',level:19,favorite:true}],links:{...initial.links,Magician:4,Justice:4,Strength:3},quest:{6:'Completed'},inventory:{'Peach Seed':2},done:{bathhouseFloorReached:5},notes:'synthetic QA only',unknownFutureField:{preserve:123}}));await p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key,fixture]);await p.reload();await ready(p);const oldRaw=await raw(p),expected=JSON.parse(oldRaw);
 root=candidate;await p.reload();await ready(p);assert.equal(await raw(p),oldRaw,'startup must not write');assert.deepEqual(await state(p),expected,'upgrade must preserve all fields');assert.match(await p.locator('header').innerText(),/v0\.9\.0-rc4/);
 for(const n of pages){await nav(p,n);assert.ok((await p.locator('main').innerText()).trim(),n);}
 for(const t of ['Index','Roster','Build','Fusion','Levels']){await p.evaluate(t=>{page='Personas';personaTab=t;render()},t);assert.ok((await p.locator('main').innerText()).trim(),t);}
 assert.equal(await p.evaluate(()=>Object.values(personaFusionIngredientIndex).every(x=>!!p13Profile(x.name))),true);assert.deepEqual(await p.evaluate(()=>[rc2Data.party.length,rc2Data.social.length,Object.keys(rc2Data.quests).length]),[21,225,69]);
 await nav(p,'Calendar');await p.locator('button[data-act=p1CalMode][data-tab=Week]').click();await p.locator('button[data-act=p1CalShift][data-offset="1"]').click();assert.equal(await raw(p),oldRaw);assert.deepEqual(await state(p),expected);
 // Actual visible future preview contains weather but no dated discoveries, prompts, or event banners.
 await p.evaluate(()=>{page='Today';planPreviewDate='2011-07-02';render()});const previewEventDebug=await p.evaluate(()=>({savedDate:state.date,previewDate:planPreviewDate,events:[...document.querySelectorAll('.p14-event')].map(x=>x.innerText)}));assert.equal(previewEventDebug.events.length,0,JSON.stringify(previewEventDebug));assert.ok(!(await p.locator('main').innerText()).toLowerCase().includes('shoe locker'));assert.equal(await raw(p),oldRaw);
 assert.equal(await p.evaluate(()=>!socialPlanStatGuide().includes('Oct 21')&&!socialPlanDeadlineGuide().includes('Nov 1')&&!socialPlanDeadlineGuide().includes('Dec 22')),true);
 await p.evaluate(()=>{page='Personas';personaTab='Index';render()});await p.locator('#rc2PartyName').fill('Takehaya Susano-o');await p.locator('[data-party-lookup]').click();assert.match(await p.locator('main').innerText(),/No eligible matching form/);
 await nav(p,'Bosses');const boss=await p.evaluate(()=>p14BossData.find(x=>x.area===1&&x.date<=state.date&&x.kind==='Main').name);await p.locator('#p14BossQuery').fill(boss);await p.locator('button[data-act=p14BossLookup]').click();await p.locator('[data-p14-boss-defeated]').check();
 await nav(p,'Field guide');await p.locator('#rcArea').fill('2');await p.locator('#rcFloor').fill('3');await p.locator('button[data-act=rcConfirmFloor]').click();
 await nav(p,'My save');await p.locator('input[data-field=level]').fill('26');await p.locator('input[data-field=level]').press('Tab');const updated=await state(p);assert.equal(updated.level,26);assert.equal(updated.done['rc2:floor:2:3'],true);assert.deepEqual(updated.roster,expected.roster);assert.deepEqual(updated.unknownFutureField,expected.unknownFutureField);await p.reload();await ready(p);assert.deepEqual(await state(p),updated);assert.equal(await p.evaluate(()=>rcFloorOK(2,3)),true);await nav(p,'Bosses');assert.ok(await p.locator('[data-p14-boss-defeated]').isChecked());
 await p.setViewportSize({width:390,height:844});for(const n of ['Today','Calendar','Bosses','Personas','My save','Field guide','Item finder','Social links']){await nav(p,n);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=391),n+' overflows');}assert.ok(await p.locator('#nav').count());
 // Polish checks: verify real computed styles, touch targets and help page.
 await nav(p,'Today');
 assert.equal(await p.evaluate(()=>getComputedStyle(document.documentElement).colorScheme),'dark');
 assert.ok(await p.locator('.p1-arrows button').first().evaluate(el=>{const r=el.getBoundingClientRect();return r.width>=44&&r.height>=44;}),'date controls too small');
 await nav(p,'My save');
 assert.ok(await p.locator('[data-act=export]').evaluate(el=>el.getBoundingClientRect().height>=44),'backup control too small');
 const help=await ctx.newPage();await help.setViewportSize({width:390,height:844});await help.goto(new URL('lite.html',origin).href);
 assert.equal(await help.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(24, 26, 28)');
 assert.ok(await help.evaluate(()=>document.documentElement.scrollWidth<=391));await help.close();
 console.log('PASS '+name+': mobile polish, dark help and backup touch targets.');
 // Current-day plan summary must remain read-only and never leak to previews.
 await nav(p,'Today');
 const beforePlanRaw=await raw(p);
 assert.equal(await p.locator('.p1-today-weather').count(),1);assert.equal(await p.locator('.p1-quickref').count(),0);assert.match(await p.locator('.p11-coverage summary').innerText(),/Guide coverage and limitations/);assert.equal(await p.locator('.p13-activities').count(),0);
 assert.equal(await p.evaluate(()=>p1RescueLevelTarget({index:1})), '25');
 assert.equal(await p.evaluate(()=>currentDateCoverageGaps().some(x=>x[0]==='Encounter level guidance')),false);
 assert.equal(await raw(p),beforePlanRaw);
 const compactErrandProbe=await p.evaluate(()=>{
  const old=state.dailyActivities,d=state.date;
  try{
   state.dailyActivities={[d]:{'Free errands':{'errand|Shop':true}}};
   const el=document.createElement('div');el.innerHTML=p13Errands(d,'Shop; Fuse; Shop');
   const fold=el.querySelector('[data-completed-errands]');
   return {collapsed:!!fold&&!fold.open,checked:fold?.querySelectorAll('input:checked').length,pending:el.querySelectorAll('input:not(:checked)').length,summary:fold?.querySelector('summary').textContent};
  }finally{state.dailyActivities=old;}
 });
 assert.deepEqual(compactErrandProbe,{collapsed:true,checked:1,pending:1,summary:'Checked errands (1)'});
 const completionProbe=await p.evaluate(()=>{
  const old=state.dailyActivities,d=state.date;
  try{
   state.dailyActivities={[d]:{Afternoon:{'plan-task|Study':true},'Free errands':{'errand|Shop':true}}};
   return {done:p1PlannedTaskCheck(d,'Afternoon','Study').includes('Plan completed'),changed:p1PlannedTaskCheck(d,'Afternoon','Read').includes('Mark plan done'),past:p1PlannedTaskCheck('2011-06-09','Afternoon','Study'),errands:p1ErrandProgress(d,['Shop','Fuse','Shop']).includes('1 of 2'),preview:p1ErrandProgress('2011-06-09',['Shop'])};
  }finally{state.dailyActivities=old;}
 });
 assert.deepEqual(completionProbe,{done:true,changed:true,past:'',errands:true,preview:''});
 assert.equal(await raw(p),beforePlanRaw,'completion summaries must not write save data');
 const priorityProbe=await p.evaluate(()=>{
  const oldDate=state.date,oldDaily=state.dailyActivities;
  try{
   state.date='2011-06-07';state.dailyActivities={};
   const visible=p1TimeSensitive(state.date,null,true);
   const preview=p1TimeSensitive('2011-06-06',null,true);
   state.dailyActivities={'2011-06-05':{'Free errands':{'p14-tv-2011-06-05':true}}};
   const checked=p1TimeSensitive(state.date,null,true);
   return {visible:visible.includes('last listed day'),preview,checked:checked.includes('TV Shopping'),today:p1DeadlineCountdown('2011-06-04','2011-06-04'),tomorrow:p1DeadlineCountdown('2011-06-03','2011-06-04')};
  }finally{state.date=oldDate;state.dailyActivities=oldDaily;}
 });
 assert.deepEqual(priorityProbe,{visible:true,preview:'',checked:false,today:'Due today',tomorrow:'1 day remaining'});
 assert.equal(await raw(p),beforePlanRaw,'priority checks must not write save data');
 const summary=await p.evaluate(()=>{
  const oldSlots=state.slots,oldTab=p1Tab,oldPreview=planPreviewDate;
  const slot=['Afternoon','Evening'].find(x=>!p1Slot(state.date,x).restricted);
  if(!slot)throw Error('Expected at least one ordinary slot for the synthetic QA date');
  try{
   state.slots={...oldSlots,[state.date]:{...oldSlots?.[state.date],[slot]:{...oldSlots?.[state.date]?.[slot],task:'Synthetic plan <check>'}}};
   planPreviewDate='';p1Tab='Free errands';render();
   const row=document.querySelector('[data-slot-summary="'+slot+'"]');
   const result={count:document.querySelectorAll('[data-slot-summary]').length,planned:row?.classList.contains('has-plan'),note:row?.textContent.includes('Synthetic plan <check>'),escaped:!row?.querySelector('check')};
   planPreviewDate='2011-07-02';render();result.futureHidden=!document.querySelector('[data-slot-summary]')&&!document.querySelector('main').textContent.includes('Synthetic plan');
   return result;
  }finally{state.slots=oldSlots;p1Tab=oldTab;planPreviewDate=oldPreview;render();}
 });
 assert.deepEqual(summary,{count:2,planned:true,note:true,escaped:true,futureHidden:true});
 await p.locator('.p1-walkthrough [data-act=p1Tab][data-tab=Evening]').click();
 assert.equal(await p.locator('.p1-walkthrough [data-act=p1Tab][data-tab=Evening]').getAttribute('aria-pressed'),'true');
 assert.equal(await raw(p),beforePlanRaw,'viewing and switching slots must not write progress');
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=391),'slot overview overflows mobile');
 console.log('PASS '+name+': daily plan overview, escaped notes, read-only navigation and future privacy.');
 // Next-rank navigation uses the same confirmed current-rank gate and never writes save data.
 await nav(p,'Today');
 const socialBefore=await raw(p);
 const matchingProbe=await p.evaluate(()=>{
  const old=state.roster;
  try{
   state.roster=[{name:'Jack Frost'},{name:'Sarasvati'},{name:'Jack Frost'},{name:'Not a real Persona'}];
   const match=rcCurrentPersonaNote('Magician'),unknown=rcCurrentPersonaNote('__unknown__'),automatic=rcCurrentPersonaNote('Fool');
   const preview=p1RankJump('2011-07-02','Magician');
   state.roster=[{name:'Sarasvati'}];
   return {match,unknown,automatic,preview,missing:rcCurrentPersonaNote('Magician')};
  }finally{state.roster=old;}
 });
 assert.match(matchingProbe.match,/Matching Magician recorded: Jack Frost\./);assert.match(matchingProbe.missing,/No matching Magician Persona recorded/);assert.equal(matchingProbe.unknown,'');assert.equal(matchingProbe.automatic,'');assert.equal(matchingProbe.preview,'');
 const gateProbe=await p.evaluate(()=>({
  missing:rcGateSummary([],{Knowledge:2}),
  locked:rcGateSummary([{gate:{stat:'Knowledge',rank:3}}],{Knowledge:2}),
  met:rcGateSummary([{gate:{stat:'Knowledge',rank:3}}],{Knowledge:3}),
  disputed:rcGateSummary([{gate:{stat:'Knowledge',rank:3},gateDisputed:'source mismatch'}],{Knowledge:3}),
  conflict:rcGateSummary([{gate:{stat:'Knowledge',rank:3}},{gate:{stat:'Knowledge',rank:4}}],{Knowledge:3}),
  unknown:rcCurrentGateSummary('__unknown__')
 }));
 assert.match(gateProbe.missing,/check in game/);assert.match(gateProbe.locked,/stat not met/);assert.match(gateProbe.met,/stat met; check rank-up readiness/);assert.match(gateProbe.disputed,/disputed/);assert.match(gateProbe.conflict,/disputed/);assert.equal(gateProbe.unknown,'');
 const socialProbe=await p.evaluate(()=>{
  const arc='Magician',rank=Number(state.links[arc]);
  const allowed=p1RankJump(state.date,arc);
  const future=p1RankJump('2011-07-02',arc);
  const unknown=p1RankJump(state.date,'__unknown__');
  return {allowed:allowed.includes('data-act="p1RankJump"'),future,unknown,rank};
 });
 assert.equal(socialProbe.allowed,true);assert.equal(socialProbe.future,'');assert.equal(socialProbe.unknown,'');
 await p.evaluate(()=>{const mount=document.createElement('div');mount.id='qaRankJump';mount.innerHTML=p1RankJump(state.date,'Magician');document.querySelector('main').prepend(mount);});
 await p.locator('#qaRankJump [data-act=p1RankJump]').click();
 const rankCard=p.locator('[data-current-rank-arc=Magician]');
 assert.equal(await rankCard.count(),1);
 assert.ok((await rankCard.innerText()).includes('Recorded R'+socialProbe.rank+' → R'+(socialProbe.rank+1)));
 assert.equal(await p.evaluate(()=>document.activeElement?.dataset.currentRankArc),'Magician');
 assert.ok(await rankCard.locator('[data-act=rcSocial]').count(),'rank guidance should still require explicit disclosure');
 await rankCard.locator('[data-act=socialPersona]').click();
 assert.equal(await p.evaluate(()=>page),'Personas');assert.equal(await p.evaluate(()=>personaTab),'Index');assert.equal(await p.evaluate(()=>personaIndexArcana),'Magician');
 assert.equal(await raw(p),socialBefore,'rank and matching-Arcana navigation must be read-only');
 console.log('PASS '+name+': targeted rank reference and matching Arcana navigation.');
 // Roster profile shortcut selects the exact target and clears incompatible filters.
 const personaBefore=await raw(p);
 await p.evaluate(()=>{personaTab='Roster';page='Personas';personaIndexArcana='Magician';personaIndexLevel='1';personaIndexCoverage='summary';render();});
 const rosterCard=p.locator('[data-roster-index="0"]');
 assert.ok((await rosterCard.innerText()).includes('Sarasvati'));
 assert.ok(await rosterCard.locator('[data-field="roster.0.favorite"]').isChecked());
 await rosterCard.locator('[data-act=openPersonaProfile]').click();
 assert.equal(await p.evaluate(()=>personaIndexSelected),await p.evaluate(()=>p1PersonaMatch('Sarasvati').id));
 assert.ok((await p.locator('.persona-index-detail').innerText()).includes('Sarasvati'));
 assert.equal(await p.evaluate(()=>document.activeElement?.classList.contains('persona-index-detail')),true);
 assert.equal(await p.evaluate(()=>personaIndexLevel),'All');
 assert.equal(await p.evaluate(()=>personaIndexCoverage),'all');
 await p.evaluate(()=>{personaIndexQuery='__no_persona_match__';render();});
 assert.ok((await p.locator('.persona-index-detail').innerText()).includes('Sarasvati'));assert.ok(await p.locator('.persona-filter-context').count(),'selected profile remains independent of search filters');
 await p.evaluate(()=>{personaTab='Roster';render();});
 await p.locator('[data-roster-index="0"] [data-act=personaCoach]').click();
 assert.equal(await p.evaluate(()=>coachTarget),'Sarasvati');assert.equal(await p.evaluate(()=>personaTab),'Build');
 assert.equal(await raw(p),personaBefore,'profile and build navigation must not change the save');
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=391),'build view overflows mobile');
 console.log('PASS '+name+': roster shortcuts, exact profile selection and read-only build navigation.');
 // Combat filters and browsing an already confirmed floor are view-only.
 const combatBefore=await raw(p);
 await nav(p,'Combat');
 assert.ok(await p.locator('#enemyq').count());
 await p.evaluate(()=>{filters.q='__no_enemy_match__';filters.weak='Fire';render();});
 await p.locator('[data-act=p1ClearCombat]').click();
 assert.deepEqual(await p.evaluate(()=>[filters.q,filters.weak,filters.floor]),['','all','all']);
 assert.ok(await p.locator('.combat-match-count').count());
 await nav(p,'Field guide');
 await p.evaluate(()=>{rcArea=2;rcFloor=3;render();});
 const floor=p.locator('[data-act=rcBrowseFloor][data-area="2"][data-floor="3"]');
 assert.equal(await floor.count(),1);
 await floor.click();
 assert.equal(await floor.getAttribute('aria-pressed'),'true');
 assert.equal(await p.evaluate(()=>[rcArea,rcFloor].join(':')),'2:3');
 await p.evaluate(()=>{rcEnemyTerm='__no_enemy_match__';rcWeak='F';render();});
 await p.locator('[data-act=rcClearFloorFilters]').click();
 assert.deepEqual(await p.evaluate(()=>[rcEnemyTerm,rcWeak]),['','all']);
 assert.ok(await p.locator('.rc-weak-summary').count());
 assert.deepEqual(await p.evaluate(()=>{const d=document.createElement('div');d.innerHTML=rcWeakSummary('.w.....');const w=d.textContent;d.innerHTML=rcWeakSummary('.......');return [w,d.textContent];}),['Weak to: Fire','Weak to: No weakness recorded in this profile']);
 assert.equal(await raw(p),combatBefore,'combat lookups and confirmed-floor browsing must not write progress');
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=391),'field guide overflows mobile');
 console.log('PASS '+name+': combat filters, affinity summary and read-only confirmed-floor navigation.');





 if(baseline){root=baseline;await p.reload();await ready(p);assert.deepEqual(await state(p),updated,'rollback must preserve old and new fields');root=candidate;await p.reload();await ready(p);}
 await nav(p,'My save');const downloadPromise=p.waitForEvent('download');await p.locator('[data-act=export]').click();const download=await downloadPromise;assert.deepEqual(JSON.parse(fs.readFileSync(await download.path(),'utf8')),updated,'export must match saved state');
 const file={name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(expected))};await p.evaluate(()=>{window.__qaImportSeen=false;window.confirm=()=>{window.__qaImportSeen=true;return false;}});await p.locator('#importfile').setInputFiles(file);await p.waitForFunction(()=>window.__qaImportSeen);assert.deepEqual(await state(p),updated,'cancel must leave saved state unchanged');
 await p.evaluate(()=>{window.confirm=()=>true;});await p.locator('#importfile').setInputFiles(file);await p.waitForFunction(()=>state.level===25);assert.deepEqual(await state(p),expected);assert.deepEqual(JSON.parse(await raw(p)),expected);await p.reload();await ready(p);assert.deepEqual(await state(p),expected);
 await p.evaluate(k=>localStorage.setItem(k,'{bad JSON'),key);await p.reload();await ready(p);assert.equal(await p.evaluate(()=>storageWriteBlocked),true);await nav(p,'My save');await p.locator('input[data-field=level]').fill('27');await p.locator('input[data-field=level]').press('Tab');assert.equal(await raw(p),'{bad JSON');assert.match(await p.locator('#saveHealth').innerText(),/Protected/);assert.equal(await p.locator('#saveNotice').isVisible(),true);assert.deepEqual(errors,[]);await ctx.close();console.log('PASS '+name+': actual-origin save upgrade/reload/rollback, 25 pages, five Persona tabs, spoiler checks, 390px layout, invalid-save guard.');
 }finally{root=candidate;await b.close();}}
async function contracts(engine,name,origin){root=candidate;const b=await engine.launch({headless:true});try{const ctx=await b.newContext({viewport:{width:1440,height:900},serviceWorkers:'block'});const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{window.confirm=()=>true;});await p.goto(origin);await ready(p);const results=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-contract.js'),'utf8')+')()');const failed=results.filter(x=>!x.ok);console.log(name+' release contracts: '+(results.length-failed.length)+'/'+results.length);assert.deepEqual(failed,[]);assert.equal(results.length,90);const extra=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-supplement.js'),'utf8')+')()');console.log(name+' reconciliation: '+extra.filter(x=>x.ok).length+'/'+extra.length);assert.equal(extra.length,15);assert.deepEqual(extra.filter(x=>!x.ok),[]);const exact=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-reconciliation.js'),'utf8')+')()');console.log(name+' exact reconciliation: '+exact.filter(x=>x.ok).length+'/'+exact.length);assert.equal(exact.length,35);assert.deepEqual(exact.filter(x=>!x.ok),[]);const research=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-research.js'),'utf8')+')()');console.log(name+' research integrity: '+research.filter(x=>x.ok).length+'/'+research.length);assert.equal(research.length,29);assert.deepEqual(research.filter(x=>!x.ok),[]);const batch6=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-batch6.js'),'utf8')+')()');console.log(name+' Batch 6: '+batch6.filter(x=>x.ok).length+'/'+batch6.length);assert.equal(batch6.length,17);assert.deepEqual(batch6.filter(x=>!x.ok),[]);const batch7=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-batch7.js'),'utf8')+')()');console.log(name+' Batch 7: '+batch7.filter(x=>x.ok).length+'/'+batch7.length);assert.equal(batch7.length,17);assert.deepEqual(batch7.filter(x=>!x.ok),[]);const batch8=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-batch8.js'),'utf8')+')()');console.log(name+' Batch 8: '+batch8.filter(x=>x.ok).length+'/'+batch8.length);assert.equal(batch8.length,29);assert.deepEqual(batch8.filter(x=>!x.ok),[]);const batch9=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-batch9.js'),'utf8')+')()');console.log(name+' Batch 9: '+batch9.filter(x=>x.ok).length+'/'+batch9.length);assert.equal(batch9.length,40);assert.deepEqual(batch9.filter(x=>!x.ok),[]);const batch10=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-batch10.js'),'utf8')+')()');console.log(name+' Batch 10: '+batch10.filter(x=>x.ok).length+'/'+batch10.length);assert.equal(batch10.length,30);assert.deepEqual(batch10.filter(x=>!x.ok),[]);const batch11=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-batch11.js'),'utf8')+')()');console.log(name+' Batch 11: '+batch11.filter(x=>x.ok).length+'/'+batch11.length);assert.equal(batch11.length,28);assert.deepEqual(batch11.filter(x=>!x.ok),[]);const batch12=await p.evaluate('('+fs.readFileSync(path.join(candidate,'tests/release-batch12.js'),'utf8')+')()');console.log(name+' Batch 12: '+batch12.filter(x=>x.ok).length+'/'+batch12.length);assert.equal(batch12.length,13);assert.deepEqual(batch12.filter(x=>!x.ok),[]);assert.deepEqual(errors,[]);await ctx.close();}finally{await b.close();}}
async function offline(origin){root=candidate;const b=await chromium.launch({headless:true,args:['--ignore-certificate-errors']});try{const ctx=await b.newContext({ignoreHTTPSErrors:true,serviceWorkers:'allow'});const p=await ctx.newPage();p.on('dialog',d=>d.accept());const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(origin);await ready(p);await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});const cached=await p.evaluate(async id=>{const keys=await caches.keys(),name=keys.find(x=>x==='inaba-release:'+new URL(navigator.serviceWorker.controller.scriptURL).pathname.replace(/sw\.js$/,'')+':'+id);return {name,urls:name?(await (await caches.open(name)).keys()).map(x=>x.url):[]};},cacheId);assert.ok(cached.name);assert.ok(cached.urls.some(u=>u.endsWith('/index.html')));assert.ok(cached.urls.some(u=>u.endsWith('/data/social-progression.js')));await nav(p,'My save');await p.waitForFunction(()=>document.querySelector('#offlineHealth')?.textContent.includes('Offline guide cache verified.'));assert.match(await p.locator('#saveHealth').innerText(),/no write verified this session/);await p.locator('input[data-field=level]').fill('5');await p.locator('input[data-field=level]').press('Tab');assert.match(await p.locator('#saveHealth').innerText(),/Saved to this browser/);await ctx.setOffline(true);await p.reload({waitUntil:'load'});await ready(p);assert.equal((await state(p)).level,5);await nav(p,'My save');await p.waitForFunction(()=>document.querySelector('#offlineHealth')?.textContent.includes('Offline guide cache verified.'));await nav(p,'Personas');assert.ok((await p.locator('main').innerText()).trim());assert.deepEqual(errors,[]);await ctx.close();console.log('PASS Chromium: actual HTTPS service worker install/control and offline reload with saved progress.');}finally{await b.close();}}


async function remindersProbe(engine,name,origin){
 const b=await engine.launch({headless:true});try{
 const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(origin);await ready(p);
 await p.evaluate(()=>{state.date='2011-06-30';state.club='Basketball';state.culture='Music';page='Today';planPreviewDate='';render();});
 const before=await raw(p),prior=await state(p),box=p.locator('.p10-optional-window');
 const openUpcoming=async()=>{const fold=box.locator('[data-upcoming-reminders]');if(await fold.count()&&!(await fold.evaluate(e=>e.open)))await fold.locator('summary').click();};
 assert.equal(await box.locator('[data-upcoming-reminders]').evaluate(e=>e.open),false);await openUpcoming();
 const text=await box.innerText();
 assert.match(text,/Kanji · evening hangout/);assert.match(text,/Exact meeting location not indexed/);
 assert.match(text,/Yosuke · movie invitation text/);assert.match(text,/Enter your room/);
 assert.match(text,/Sun Arcana · phone invitation/);assert.match(text,/Strength \/ Sun · day-off invitation/);
 assert.match(text,/Naoki · evening hangout/);assert.match(text,/Yukiko · evening hangout/);
 assert.doesNotMatch(text,/Potential optional opportunity|Indexed conditional metadata|July 16|Dumminator|level\/stat bonus/);
 const dates=await box.locator('[data-reminder-date]').evaluateAll(xs=>xs.map(e=>e.dataset.reminderDate));assert.ok(dates.every(x=>x>='2011-06-30'&&x<='2011-07-07'));
 assert.equal(await raw(p),before);assert.deepEqual(await state(p),prior);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 for(const screen of ['Missables','Quick Reference','Calendar','Detailed planner']){await nav(p,screen);assert.match(await p.locator('main').textContent(),/Kanji · evening hangout/,screen);assert.equal(await raw(p),before);assert.deepEqual(await state(p),prior);}
 await nav(p,'Today');
 await p.evaluate(()=>{state.date='2011-07-07';render();});await openUpcoming();assert.doesNotMatch(await box.innerText(),/Strength Arcana · phone invitation/);
 await p.evaluate(()=>{state.date='2011-07-08';render();});await openUpcoming();assert.match(await box.innerText(),/Enter your bedroom before evening activity/);
 await p.evaluate(()=>{state.date='2011-06-25';render();});await openUpcoming();assert.doesNotMatch(await box.locator('[data-reminder-date="2011-07-02"]').innerText(),/July 3|Jul 3/);
 await p.evaluate(()=>{state.date='2011-05-23';state.club='Basketball';render();});await openUpcoming();assert.match(await box.innerText(),/Kou at Rank 4 or higher/);assert.match(await box.innerText(),/Strength-club · day-off invitation/);assert.doesNotMatch(await box.innerText(),/Witch Detective|choose 'Sure'/);
 await p.evaluate(()=>{state.club='Soccer';render();});await openUpcoming();assert.match(await box.innerText(),/rank gate for Daisuke/);assert.doesNotMatch(await box.innerText(),/Kou at Rank 4 or higher/);
 assert.deepEqual(errors,[]);await ctx.close();console.log('PASS '+name+': actionable mobile optional reminders, date boundaries, no save writes.');
 }finally{await b.close();}
}

async function practicalReferenceProbe(engine,name,origin){
 const b=await engine.launch({headless:true});try{
 const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(origin);await ready(p);
 await p.evaluate(()=>{state.date='2011-07-17';state.links.Emperor=1;state.links.Empress=1;state.stats.Knowledge=2;state.quest[18]='Collected';state.quest[20]='Accepted';page='Books & jobs';render();});
 const before=await raw(p),prior=await state(p);
 let content=await p.locator('main').textContent();assert.match(content,/conditional group study after the July 15 bedroom phone trigger/);assert.doesNotMatch(content,/allergic to math|Choose Sure then Thanks/);assert.match(content,/Understanding application requirement is disputed/);assert.match(content,/Sources disagree on Understanding Rank 2, Rank 3 or no stated gate/);assert.match(content,/Knowledge Rank 2 · your rank 2 · listed stat met/);await p.locator('[data-act=p1BookFilter][data-filter=Owned]').click();assert.equal(await p.locator('[data-filter=Owned]').getAttribute('aria-pressed'),'true');assert.doesNotMatch(await p.locator('main').textContent(),/conditional group study after the July 15 bedroom phone trigger/);await p.locator('[data-act=p1BookFilter][data-filter=All]').click();assert.match(await p.locator('main').textContent(),/conditional group study after the July 15 bedroom phone trigger/);
 await nav(p,'Quests');await p.evaluate(()=>{questTab='All';render();});content=await p.locator('main').textContent();assert.match(content,/Next step:/);assert.match(content,/Return to the giver/);
 await nav(p,'Social links');content=await p.locator('main').textContent();assert.match(content,/Initial stat gate: Knowledge 3 · your rank 2/);
 const option=await p.evaluate(()=>p13ActivityRow({name:'Translation',place:'Home',benefit:'Expression',cost:'1 slot',gate:'Knowledge rank 3',met:false},state.date,'Evening'));assert.match(option,/Your Knowledge: Rank 2 \/ required 3/);
 assert.equal(await raw(p),before);assert.deepEqual(await state(p),prior);assert.deepEqual(errors,[]);await ctx.close();console.log('PASS '+name+': practical book routes, quest steps, saved-stat comparison and read-only reference.');
 }finally{await b.close();}
}
async function gitSyncProbe(origin){
 const b=await chromium.launch({headless:true});try{
 const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();p.on('dialog',d=>d.accept());await p.goto(origin);await ready(p);
 await p.evaluate(()=>{
  window.qaCloud=null;window.qaWrites=0;window.qaPrivate=true;window.qaSha=0;
  window.qaRemoteLevel=level=>{const x=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(qaCloud.content),c=>c.charCodeAt(0))));x.level=level;const bytes=new TextEncoder().encode(JSON.stringify(x));qaCloud={...qaCloud,size:bytes.length,content:btoa(String.fromCharCode(...bytes)),sha:(++qaSha).toString(16).padStart(40,'0')};};
  window.fetch=async(url,o={})=>{
   if(!url.startsWith('https://api.github.com/repos/smudge3000/p0ggst3r-save')||!o.headers.Authorization?.startsWith('Bearer github_pat_'))throw Error('Unexpected request');
   const resp=(v,status=200)=>new Response(JSON.stringify(v),{status});
   if(url.endsWith('p0ggst3r-save'))return resp({private:qaPrivate,visibility:qaPrivate?'private':'public',full_name:'smudge3000/p0ggst3r-save',default_branch:'main',id:123});
   if(url.includes('/contents?'))return resp([{name:'README.md'}]);
   if(o.method==='PUT'){const x=JSON.parse(o.body);if(qaCloud&&x.sha!==qaCloud.sha||!qaCloud&&x.sha)return resp({},409);qaWrites++;const bytes=Uint8Array.from(atob(x.content),c=>c.charCodeAt(0));qaCloud={type:'file',encoding:'base64',size:bytes.length,sha:(++qaSha).toString(16).padStart(40,'0'),content:x.content};return resp({content:{sha:qaCloud.sha}});}
   return qaCloud?resp(qaCloud):resp({},404);
  };
 });
 const status=txt=>p.waitForFunction(t=>document.querySelector('#gitSyncStatus')?.textContent.includes(t),txt);
 await nav(p,'My save');await p.locator('#gitSyncToken').fill('github_pat_SYNTHETIC_ONLY_NOT_A_REAL_TOKEN');await p.locator('[data-sync-action=connect]').click();await status('No cloud save yet');assert.equal(await p.evaluate(()=>qaWrites),0);
 await p.locator('[data-sync-action=upload]').click();await status('Synced with');assert.equal(await p.evaluate(()=>qaWrites),1);assert.ok(!(await raw(p)||'').includes('github_pat_'));
 await p.evaluate(()=>change(()=>state.level=6));await p.waitForFunction(()=>qaWrites===2);await status('Synced with');
 await p.evaluate(()=>qaRemoteLevel(8));await p.locator('[data-sync-action=check]').click();await p.waitForFunction(()=>state.level===8);await status('Synced with');assert.equal(await p.evaluate(()=>qaWrites),2);
 await p.evaluate(()=>{change(()=>state.level=9);qaRemoteLevel(10);});await p.locator('[data-sync-action=check]').click();await status('Both devices changed');assert.equal((await state(p)).level,9);assert.equal(await p.evaluate(()=>qaWrites),2);
 await p.locator('[data-sync-action=download]').click();await p.waitForFunction(()=>state.level===10);await status('Synced with');assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('inaba-git-sync-v1:'+location.pathname+':recovery')).level),9);
 await p.evaluate(()=>{qaPrivate=false;change(()=>state.level=11);});await p.locator('[data-sync-action=check]').click();await status('Sync refused');assert.equal(await p.evaluate(()=>qaWrites),2);assert.equal((await state(p)).level,11);
 await p.locator('[data-sync-action=disconnect]').click();assert.equal(await p.evaluate(()=>sessionStorage.getItem('inaba-git-sync-v1:'+location.pathname+':token')),null);assert.equal((await state(p)).level,11);
 await ctx.close();console.log('PASS: synthetic GitHub sync consent, automatic writes, remote adoption, conflict recovery and public-repo refusal.');
 }finally{await b.close();}
}

(async()=>{const s=http.createServer(serve);let tls;try{const port=await listen(s);for(const [engine,name] of [[chromium,'Chromium'],[webkit,'WebKit']]){await testBrowser(engine,name,`http://127.0.0.1:${port}/`);await contracts(engine,name,`http://127.0.0.1:${port}/`);await remindersProbe(engine,name,`http://127.0.0.1:${port}/`);await practicalReferenceProbe(engine,name,`http://127.0.0.1:${port}/`);}await gitSyncProbe(`http://127.0.0.1:${port}/`);if(!process.env.INABA_TLS_KEY||!process.env.INABA_TLS_CERT)throw Error('TLS key and certificate required for offline QA');tls=https.createServer({key:fs.readFileSync(process.env.INABA_TLS_KEY),cert:fs.readFileSync(process.env.INABA_TLS_CERT)},serve);await offline(`https://127.0.0.1:${await listen(tls)}/`);}finally{await close(s);if(tls)await close(tls);}})().catch(e=>{console.error(e);process.exitCode=1});
