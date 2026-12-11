// PRIVATE synthetic fixtures, additional current contracts; do not replace historical assertions.
() => {
 const results=[],check=(label,ok)=>results.push({group:'batch8',label,ok:!!ok}),q=s=>document.querySelector(s),text=()=>q('main').textContent;
 const reset=(date,extra={})=>{state={...cloneInitial(),date,level:25,...extra};rcClearSession();timelineReveal=false;go('Today');};
 const rejects=x=>{try{checkedSave({...cloneInitial(),...x});return false;}catch{return true;}};
 check('Inventory rejects object quantity before rendering',rejects({inventory:{'Goho-M':{toString:null}}}));
 check('Inventory rejects nonnumeric attribute-like strings',rejects({inventory:{'Goho-M':'7" data-qa-injected="true'}}));
 check('Inventory rejects negative, fractional, and boolean quantities',[-1,1.2,true].every(v=>rejects({inventory:{'Goho-M':v}})));
 const compatible=checkedSave({...cloneInitial(),inventory:{A:null,B:'',C:0,D:'0',E:'7',F:7},futureExtra:{nested:{retain:'yes'}}});
 check('Legacy quantities and unknown extension fields remain byte-equivalent in value',JSON.stringify(compatible.inventory)===JSON.stringify({A:null,B:'',C:0,D:'0',E:'7',F:7})&&compatible.futureExtra.nested.retain==='yes');
 check('Malformed known fields rejected while extension fields preserved',rejects({notes:{toString:null}})&&rejects({links:{Magician:{toString:null}}})&&rejects({roster:[{name:'QA',skillNotes:{toString:null}}]}));
 reset('2011-04-11');go('Inventory');check('Unreached quest equipment rows and quantity explanations absent',!q('main [data-quest-id="66"]')&&!q('main [data-quest-id="33"]')&&!text().includes('Silver Lump +1 (5 total)')&&text().includes('reached, accepted or collected'));
 // Simulate an active request without exposing any other request mapping.
 const target=quests.find(x=>x[0]===33);reset(target[2],{quest:{33:'Accepted'}});go('Inventory');check('Reached accepted quest retains its equipment route and original extra quantity',!!q('main [data-quest-id="33"]')&&text().includes('Silver Lump +1 (5 total)')&&!q('main [data-quest-id="66"]'));
 state.quest[33]='Completed';render();check('Completed request omitted from active equipment route',!q('main [data-quest-id="33"]'));
 state.quest[33]='Accepted';state.date='2011-04-11';render();check('Rewound date masks formerly accepted future equipment route',!q('main [data-quest-id="33"]'));
 reset('2011-04-11',{inventory:{'Goho-M':0,'Revival Bead':null}});go('Inventory');check('Zero inventory remains visible and unknown remains blank',q('[data-field="inventory.Goho-M"]').value==='0'&&q('[data-field="inventory.Revival Bead"]').value==='');
 const edit=v=>{let el=q('[data-field="inventory.Goho-M"]');el.value=v;el.dispatchEvent(new Event('change',{bubbles:true}));};
 const previousAlert=window.alert;let alerts=0;window.alert=()=>{alerts++};edit('-1');edit('1.5');window.alert=previousAlert;
 check('Invalid quantity editing cannot create a save rejected on next reload',alerts===2&&state.inventory['Goho-M']===0);
 edit('7');check('Whole quantity editing persists valid data',state.inventory['Goho-M']===7&&checkedSave(JSON.parse(localStorage.getItem(key))).inventory['Goho-M']===7);
 edit('');check('Clearing quantity records unknown not zero',state.inventory['Goho-M']===null&&q('[data-field="inventory.Goho-M"]').value==='');
 // The escape is defense in depth even if an in-memory malformed value bypasses import validation.
 state.inventory['Goho-M']='7" data-qa-injected="true';render();check('Inventory escapes attributes even for malformed in-memory values',!q('[data-qa-injected]'));
 let leaks=0,projected=0;for(const d of Object.keys(earlyCalendarResearchDates)){reset(d);const records=[...(rcEarly(d)?.events||[]),...(rcEarly(d)?.books||[]),...(rcEarly(d)?.shopStock||[])].filter(t=>typeof t==='string'&&t.length>35&&legacyOptionalMetadata(t)!==t);projected+=records.length;leaks+=records.filter(t=>text().includes(t)).length;}
 check('Early datebook recognized optional records no longer expose exact detail',projected>=3&&leaks===0);
 const optional=milestones.filter(x=>x[1]==='Missable');check('All optional milestone projections preserve neutral metadata only',optional.length>0&&optional.every(x=>['Potential optional opportunity','Phone invitation','Optional book / event opportunity'].includes(milestoneDisplay(x)[0])&&milestoneDisplay(x)[1].includes('Metadata only')&&!milestoneDisplay(x).includes(x[3])));
 const phone=optional.find(x=>/phone invitation/i.test(x[2]));check('Phone milestone retains category inside the boundary without exact trigger',!!phone&&milestoneDisplay(phone)[0]==='Phone invitation'&&!milestoneDisplay(phone)[1].includes(phone[3]));
 const deadline=milestones.find(x=>x[1]==='Deadline');check('Independent deadline metadata not erased',milestoneDisplay(deadline)[0]===deadline[2]&&milestoneDisplay(deadline)[1]===deadline[3]);
 reset('2011-11-12');const q55=quests.find(x=>x[0]===55);check('Q55 conflicting Q42/Q47 prerequisite is disclosed without enforcing either source as a universal gate',questLock(q55)===''&&questPrerequisiteText(q55).includes('Quest 42')&&questPrerequisiteText(q55).includes('Quest 47'));
 reset('2012-01-23');const questCaveatHtml=[38,55,56,57,58,68].map(id=>questAccessSummaryHtml(quests.find(x=>x[0]===id))).join(' ');check('Quest Journal availability evidence surfaces existing Q38/Q55–58/Q68 source caveats',questCaveatHtml.includes('July 24 alternative remains unresolved')&&questCaveatHtml.includes('Quest 42 is the current working value')&&questCaveatHtml.includes('RPG Site says Q1')&&questCaveatHtml.includes('Fire Signal x3')&&questCaveatHtml.includes('Vita-labelled references list Q19')&&questCaveatHtml.includes('January 18')&&questCaveatHtml.includes('January 19'));

 reset('2011-06-10',{links:{...initial.links,Justice:3}});const refs=dailyPlanSocialAnswerReferences(state.date);go('Detailed planner');check('Legacy planner rank reference directs to confirmation rather than embedding dialogue',refs.length>0&&text().includes('confirm the actual current rank-up prompt')&&refs.every(x=>!x.answer.prompts?.some(p=>String(p.text||'').length>20&&text().includes(p.text))));
 reset('2011-05-28');let html=dailyPlanDatebookContent(state.date);check('May phone date retains separate metadata categories',html.includes('Phone invitations')&&html.includes('Invitation conditions')&&html.includes('Optional-event metadata only'));
 reset('2011-05-29');html=dailyPlanDatebookContent(state.date);check('May day-off date retains category distinctions without restoring exact outcome', ['Phone invitations','Special day-off invitations','Invitation conditions','Other optional outings'].every(x=>html.includes(x))&&html.includes('Optional-event metadata only'));
 reset('2011-07-02');html=dailyPlanDatebookContent(state.date);check('July evening and phone records retain conditional metadata',html.includes('Optional evening hangouts')&&html.includes('Phone invitations')&&html.includes('Invitation conditions')&&html.includes('Optional-event metadata only'));
 reset('2011-07-15');html=dailyPlanDatebookContent(state.date);check('July route-specific invitation retains category not dialogue',html.includes('Phone invitations')&&html.includes('Invitation conditions')&&html.includes('Optional-event metadata only'));
 reset('2011-08-29');html=dailyPlanDatebookContent(state.date);check('Homework metadata stays protected in legacy planner',!html.includes('It stopped raining by then')&&html.includes('metadata only'));
 reset('2011-07-23');check('Beyond-seven datebook does not disclose later optional categories',!dailyPlanDatebookContent('2011-07-31').includes('Optional evening hangouts')&&dailyPlanDatebookContent('2011-07-31').includes('SPOILER ZONE'));
 const grouped=milestones.find(x=>x[0]==='2011-11-16');check('Archived disputed quest group is projected as recommended, not a confirmed deadline',milestoneKind(grouped)==='Recommended target'&&milestoneDisplay(grouped)[1].includes('not a confirmed universal hard expiry')&&[30,35,36,43,52].every(id=>questDeadlineGuidance[id].kind==='recommended'));
 const q34=quests.find(x=>x[0]===34);reset(q34[2],{quest:{34:'Accepted'}});go('Inventory');check('Reached material route retains archived quantity disagreement',!!q('main [data-quest-id="34"]')&&text().includes('Golden-specific sources support five')&&text().includes('lists ten')&&questPracticalGuidance[34].caveat.includes('five'));
 // Browser runner and mobile probe separately exercise actual import failure and download behavior.
 return results;
}
