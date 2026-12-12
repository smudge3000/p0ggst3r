// Regression contracts for the RC4 reconciliation patch. Synthetic state only.
() => {
 const out=[],q=s=>document.querySelector(s),text=()=>q('main').innerText,has=s=>text().toLowerCase().includes(s.toLowerCase()),click=s=>{if(!q(s))throw Error('Missing '+s);q(s).click()},raw=()=>localStorage.getItem('inaba-log-v01');
 const check=(label,ok)=>out.push({group:'reconciliation',label,ok:!!ok});
 function reset(date,extra={}){state={...cloneInitial(),date,level:25,...extra};rcClearSession();homeTab='Plan';p1CalendarMode='Month';filters.dungeon='Castle';filters.q='';go('Today');}
 const rejects=patch=>{try{checkedSave({...cloneInitial(),...patch});return false}catch{return true}};
 reset('2011-05-23');const stored=raw();go('Detailed planner');check('Detailed planner seven-day drawer remains present',!!q('#plan-outlook'));q('#plan-outlook').open=true;
 check('Seven-day outlook contains weather and no future exact title',q('#plan-outlook').innerText.includes('afternoon')&&!q('#plan-outlook').innerText.includes(milestones[0][2]));
 click('#plan-outlook [data-act=p1OpenDate][data-date="2011-05-29"]');check('Outlook link opens safe read-only future day',has('future date')&&has('weather')&&!q('.p1-walkthrough')&&!q('.p14-event')&&state.date==='2011-05-23');
 click('main [data-go=Calendar]');check('Calendar opens selected preview date and month',p1Selected==='2011-05-29'&&p1Month==='2011-05'&&!!q('[data-act=p1CalSelect][data-date="2011-05-29"][aria-pressed=true]'));
 check('Planner/calendar navigation does not change persisted bytes',raw()===stored&&state.date==='2011-05-23');
 go('Missables');check('Optional reminder within seven days shows route logistics without event outcomes',has('May 29')&&has('Strength-club · day-off invitation')&&!has(milestones[0][2]));
 reset('2011-05-21');go('Missables');check('Optional reminder eight days away is not visible',!has('May 29')&&!has(milestones[0][2]));
 reset('2011-05-23');check('Quick reference reminder masks exact future title',!deadlineRows(false).some(x=>x.join(' ').includes(milestones[0][2]))&&deadlineRows(false).some(x=>x.join(' ').includes('Potential optional opportunity')));
 reset('2011-04-11');go('Combat');check('Fresh playthrough hides ordinary enemy details',has('No reached area yet')&&!q('[data-dungeon]'));
 const early=shadows.find(x=>x[0]==='Castle');check('Global search cannot expose an unreached enemy',!searchPage(early[1]).includes('data-hit="Combat"'));
 reset('2011-04-20');go('Combat');check('First reached area does not list future area selector',!!q('[data-dungeon=Castle]')&&!q('[data-dungeon=Bathhouse]'));
 reset('2011-06-10');go('Combat');click('[data-dungeon=Bathhouse]');check('Eligible ordinary reference available without a Seen flag',has('HP')&&has('Lv')&&!q('[data-seen]'));
 check('Malformed nested time slot rejected',rejects({slots:{'2011-05-23':{Afternoon:null}}}));
 check('Malformed date-keyed preparation rejected',rejects({prep:{'2011-05-23':false}}));
 check('Unknown backup fields preserved',checkedSave({...cloneInitial(),futureQA:{preserve:123}}).futureQA.preserve===123);
 return out;
}
