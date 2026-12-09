// PRIVATE synthetic fixtures; complements the unchanged historical smoke suite.
() => {
 const results=[],check=(label,ok)=>results.push({group:'batch7',label,ok:!!ok}),q=s=>document.querySelector(s),text=()=>q('main').textContent;
 const reset=(date,extra={})=>{state={...cloneInitial(),date,level:25,...extra};rcClearSession();timelineReveal=false;answerMode='Through today';answerFilter='All';answerQuery='';answerReveal=false;p1Tab='Free errands';go('Today');};
 const routes=['Today','Detailed planner','Answers','Calendar','Quick Reference','Coverage','Missables','Library','Sources'];
 let leaks=0;for(const a of schoolAnswers.filter(optionalHomeworkRow)){reset(a[0]);for(const route of routes){go(route);if([a[4],a[5]].some(t=>String(t).length>8&&text().toLowerCase().includes(String(t).toLowerCase())))leaks++;}}
 check('All three optional homework records stay metadata-only across nine routes',leaks===0);
 check('Separate fields of explicitly optional legacy event not exposed',!dailyPlanEventRows([['Optional homework','private fixture A','private fixture B','private fixture C']]).includes('private fixture')&&!dailyPlanCompactEventRows([['Phone invitation','private fixture A','private fixture B','private fixture C']]).includes('private fixture'));
 check('Reviewed neutral optional labels retained',legacyOptionalMetadata('Beach outing and homework choice').includes('Beach outing and homework choice')&&legacyOptionalMetadata('Strength-club phone invitation private fixture').includes('Strength-club phone invitation')&&!legacyOptionalMetadata('Strength-club phone invitation private fixture').includes('private fixture'));
 const slot='Afternoon free time is available in the Golden calendar, but Neoseeker lists no ordinary daytime Social Link meetings.';
 check('Independent nonoptional slot fact preserved in mixed record',legacyOptionalMetadata(slot+' Scooter private fixture').startsWith(slot)&&!legacyOptionalMetadata(slot+' Scooter private fixture').includes('private fixture'));
 reset('2011-05-20');go('Detailed planner');const future=quests.filter(x=>x[2]>state.date&&days(state.date,x[2])<=7);let html=questCalendarOpportunityHtml(state.date);
 check('Legacy planner retains aggregate upcoming-request notice',future.length>0&&html.includes('possible upcoming request-board check(s)'));
 check('Legacy planner masks future quest titles and objectives',future.every(x=>!html.includes(esc(x[1]))&&!html.includes(esc(x[4]))));
 timelineReveal=true;html=questCalendarOpportunityHtml(state.date);check('Obsolete reveal flag cannot expose future quest details',future.every(x=>!html.includes(esc(x[1]))&&!html.includes(esc(x[4]))));timelineReveal=false;
 check('Far-future quest projection remains empty',!questCalendarOpportunityHtml(p12Shift(state.date,8)).includes('possible upcoming request-board'));
 const skill=[...document.querySelectorAll('main button')].find(b=>b.textContent==='Skills');if(skill)skill.click();check('Legacy Skills shortcut routes to working Builds tab',!!skill&&page==='Personas'&&personaTab==='Build'&&text().trim()!==''&&text().trim()!=='undefined');
 reset('2011-06-10');go('Answers');const n=q('.answer-value');check('Normal reached answer initially displayed',!!n&&!n.closest('details'));
 q('#answerReveal').click();const disclosure=q('.answer-disclosure'),value=disclosure?.querySelector('.answer-value');check('Reveal checkbox closes individual normal answers',!!value&&!disclosure.open&&!disclosure.parentElement.innerText.includes(value.textContent)&&(typeof value.checkVisibility!=='function'||!value.checkVisibility({contentVisibilityAuto:true})));
 disclosure?.querySelector('summary')?.click();check('Native reveal opens only selected answer',!!disclosure?.open&&disclosure.parentElement.innerText.includes(value.textContent)&&(typeof value.checkVisibility!=='function'||value.checkVisibility({contentVisibilityAuto:true}))&&[...document.querySelectorAll('.answer-disclosure[open]')].length===1);
 q('#answerReveal').click();check('Unchecking reveal returns ordinary answers',!q('.answer-disclosure')&&!!q('.answer-value'));
 reset('2011-08-29');go('Answers');q('#answerReveal').click();const optional=[...document.querySelectorAll('.answer-entry')].filter(e=>e.textContent.includes('Optional homework'));check('Reveal checkbox never exposes optional homework',optional.length===3&&optional.every(e=>!e.querySelector('.answer-value,details')&&e.textContent.includes('Metadata only')&&schoolAnswers.filter(optionalHomeworkRow).every(a=>![a[4],a[5]].some(t=>String(t).length>8&&e.textContent.includes(t)))));
 const invalid=x=>{try{checkedSave({...cloneInitial(),roster:[x]});return false;}catch{return true;}};
 check('Malformed roster names rejected before loading or importing',[{}, {name:42},{name:'  '}].every(invalid));
 const valid=checkedSave({...cloneInitial(),roster:[{name:'QA fixture',unknownField:42}],unknownFutureField:{preserve:1}});
 check('Legacy roster with valid name and unknown fields remains compatible',valid.roster[0].unknownField===42&&valid.unknownFutureField.preserve===1);
 reset('2011-06-10');p14PromptConfirmed.add('synthetic-session');planPreviewDate='2011-06-11';render();const set=q('[data-act=setCalendarDate]');if(set)set.click();check('Confirmed game-date change clears transient prompt confirmations',!!set&&state.date==='2011-06-11'&&p14PromptConfirmed.size===0&&!planPreviewDate);
 return results;
}
