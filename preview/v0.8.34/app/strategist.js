// Inaba Log strategist: derived recommendations, never writes to game saves.
function strategistActive(){return state.date>='2011-05-19'&&state.date<='2011-06-04'&&!state.rescued}
function strategistOpenQuests(){
 return quests.filter(q=>after(q[2])&&questVisible(q)&&!questExpired(q)&&!questComplete(q[0])&&questIdentityVisible(q));
}

function strategistCoverage(){
 const all=state.roster.flatMap(p=>trackedSkills(p));
 const has=(...names)=>names.some(n=>all.includes(n.toLowerCase()));
 const category=k=>(skillCategories[k]||[]).some(n=>has(n));
 const rows=[['Physical',category('Physical')],['Fire',category('Fire')],['Ice',category('Ice')],['Electric',category('Electric')],['Wind',category('Wind')],['Healing',has('Dia','Diarama','Media','Mediarama','Diarahan','Mediarahan')],['Ailment recovery',has('Patra','Me Patra','Amrita')],['Attack debuff',has('Tarunda','Matarunda','Debilitate')],['Defense debuff',has('Rakunda','Marakunda','Debilitate')],['SP recovery',has('Invigorate 1','Invigorate 2','Invigorate 3','Victory Cry')]];
 return {rows,recorded:state.roster.filter(p=>trackedSkills(p).length).length,total:state.roster.length};
}
function strategistBrief(){
 const visible=strategistOpenQuests(),ready=visible.filter(q=>questStatus(q[0])==='Collected');
 const potential=quests.filter(q=>after(q[2])&&questVisible(q)&&!questExpired(q)&&!questComplete(q[0])&&questStatus(q[0])==='Not started').length;
 const urgent=[],recommended=[],optional=[];
 if(strategistActive()&&rescueIdentityConfirmed()){const n=days(state.date,'2011-06-04');(n<=3?urgent:recommended).push(['Confirmed story deadline: '+n+' day(s) left','Reminder based on your explicitly confirmed encounter. Mark complete only after the in-game event.','Today']);}
 if(state.done?.spoilerEncounter1Reached&&Number(state.level)<24)recommended.push(['Review encounter preparation','Your tracked level is below the advisory Lv 24–27 range (Normal). Skills and supplies also matter.','Personas']);
 const due=milestones.filter(x=>x[1]==='Missable'&&x[0]>=state.date&&days(state.date,x[0])<=2&&!hasUnconfirmedCharacterReference([x[1],x[2],x[3]].join(' ')));
 for(const x of due)urgent.push(['Time-sensitive opportunity · '+dateLabel(x[0]),x[0]===state.date?safeIdentityText(x[2])+'. '+safeIdentityText(x[3]):'Check the missable radar; confirm availability in-game.','Missables']);
 const exp=visible.filter(q=>q[8]&&days(state.date,q[8])<=3);
 for(const q of exp)urgent.push(['Accepted quest deadline approaching','Check the journal and in-game conditions.','Quests']);
 if(ready.length)recommended.push([ready.length+' confirmed quest(s) ready to turn in',ready.slice(0,3).map(q=>'Q'+q[0]).join(', ')+' · based on your Collected statuses.','Quests']);
 if(answerRows(state.date).some(x=>!hasUnconfirmedCharacterReference(x.join(' '))))recommended.push(['Answers for today','School, cooking or homework solutions are indexed. Some activities are conditional.','Answers']);
 const socialToday=typeof dailyPlanSocialAnswerReferences==='function'?dailyPlanSocialAnswerReferences(state.date):[];
 if(socialToday.length)recommended.push(['Possible Social Link rank-up answers today',[...new Set(socialToday.map(x=>x.name))].join(', ')+' · schedule candidates only, not guaranteed appearances or rank-ups.','Social links']);
 const materialQuests=visible.filter(q=>['Accepted','Collected'].includes(questStatus(q[0]))&&questItemDependencies?.[q[0]]?.items?.length);
 if(materialQuests.length)recommended.push(['Review quest items before your next dungeon trip',materialQuests.length+' active request(s) have linked item routes and quantities. Check what you still need in your journal.','Preparation']);
 const c=cal[state.date];if(c&&state.style!=='Combat')recommended.push(['Check available activities',safeIdentityText(c[2])+' · availability can vary.','Social links']);
 if(!strategistActive()&&Number(state.stats.Expression)<3)recommended.push(['Consider Expression training','Useful for family links; choose an activity available today.','Attributes']);
 if(!strategistActive()&&Number(state.stats.Knowledge)<3&&state.style!=='Combat')recommended.push(['Consider studying','Useful for exams and future link requirements.','Attributes']);
 const cov=strategistCoverage();if(cov.recorded<cov.total||!cov.total)optional.push(['Record your Persona skills','This lets the roster analyzer distinguish recorded coverage from unknown skills.','Personas']);
 else if(cov.rows.some(x=>!x[1]))optional.push(['Review missing recorded skill coverage','Not every role is needed on the protagonist; party skills also help.','Personas']);
 if(potential)optional.push([potential+' potential quest opportunities','Names and details stay hidden until you accept a request and confirm any associated encounter.','Quests']);
 if(weatherFor(state.date)[0]==='Rain')optional.push(['Rainy-day options','Check shopping or studying when available.','Locations']);
 optional.push(['Save before risky encounters','Especially before encounters you have reached and confirmed.','My save']);
 return {urgent,recommended,optional};
}

function strategistBriefCard(){
 const b=strategistBrief();
 const ordered=[...b.urgent.map(r=>['Time-sensitive',r]),...b.recommended.map(r=>['Recommended',r]),...b.optional.map(r=>['Optional',r])];
 const row=([kind,[title,why,page]])=>'<article class="brief-compact-item"><div><span class="eyebrow">'+kind+'</span><b>'+esc(title)+'</b><details><summary>Why this?</summary><p>'+esc(why)+'</p></details></div><button data-go="'+esc(page)+'">Open →</button></article>';
 const visible=ordered.slice(0,2),remaining=ordered.slice(2);
 const main=visible.length?'<div class="brief-compact-list">'+visible.map(row).join('')+'</div>':'<p class="small">No save-based action is currently indexed.</p>';
 const more=remaining.length?'<details class="brief-more"><summary>More suggestions · '+remaining.length+'</summary><div class="brief-compact-list">'+remaining.map(row).join('')+'</div></details>':'';
 return card('What should I do next?', '<p class="small">Your top save-based actions. Open “Why this?” for context.</p>'+main+more+'<button class="primary" data-act="suggestplan">Fill empty plan slots →</button><p class="small">Only empty slots are filled; confirm suggestions in-game.</p>','full');
}
function strategistFillPlan(){
 const c=cal[state.date];const active=strategistActive();
 const day=state.slots?.[state.date]||{};
 const unavailable=t=>/unavailable|no free|home only|scheduled event/i.test(t||'');
 // Avoid filling any time slot if availability is not indexed or explicitly restricted.
 const can=(slot,i)=>slotStatus(state.date,slot)?slotStatus(state.date,slot)==='F':c&&!unavailable(c[i]);
 const suggestions={Afternoon:can('Afternoon',2)?(active?'Prepare for / clear current dungeon':'Check available social links or activities'):null,Evening:can('Evening',3)?'Check available evening activity or study':null};
 let count=0;for(const slot of ['Afternoon','Evening']){const old=day[slot]||{};if(suggestions[slot]&&!old.done&&!String(old.task||'').trim()){setPath('slots.'+state.date+'.'+slot+'.task',suggestions[slot]);count++}}
 return count;
}
function strategistModes(){
 const modes=[['Daily life','Answers, errands and activities','Today','☀'],['Battle','Enemy weakness lookup','Combat','⚔'],['Dungeon','Preparation and quest materials','Preparation','▣'],['Velvet Room','Personas, fusion and skills','Personas','♧'],['Shopping','Supplies and tracked inventory','Inventory','¥'],['Completion','Quests and milestones','Quests','✓']];
 return card('What are you doing?', '<div class="mode-grid">'+modes.map(([title,desc,p,icon])=>'<button class="mode-tile" data-go="'+p+'"><span class="mode-icon" aria-hidden="true">'+icon+'</span><b>'+title+'</b><span class="small">'+desc+'</span></button>').join('')+'</div>','full');
}
function strategistCoverageCard(){
 const c=strategistCoverage();return card('Roster coverage','<p class="small">'+c.recorded+'/'+c.total+' Personas have recorded skills. Unrecorded skills and party member skills are not evaluated.</p><div class="coverage-grid">'+c.rows.map(([n,ok])=>'<div><span aria-hidden="true">'+(ok?'✓':'○')+'</span> '+esc(n)+'<br><span class="small">'+(ok?'Recorded':'Not recorded')+'</span></div>').join('')+'</div><button data-go="Personas">Record skills / open Skill Coach →</button>');
}
const prepTasks=[['hp','Restore party HP and SP'],['supplies','Review recovery items and Goho-M'],['register','Register valuable Personas'],['coverage','Check elemental and support coverage'],['materials','Review accepted material quests'],['save','Save before risky encounters'],['return','Review quest materials before leaving']];
function strategistPrep(){
 const prep=state.prep?.[state.date]||{},done=prepTasks.filter(([k])=>prep[k]).length;
 const mat=strategistOpenQuests().filter(q=>['Accepted','Collected'].includes(questStatus(q[0]))&&questIdentityVisible(q)&&(/dungeon|castle|bathhouse|retain|fitting board|suspicious pole/i.test(q[4])||questItemDependencies?.[q[0]]?.items?.length));
 const supplies=['Goho-M','Revival Bead','SP items','HP items'].map(k=>[k,state.inventory?.[k]]);
 return heading('TV World','Dungeon preparation','Your tracked save · confirm actual supplies and dungeon access in-game.')+'<div class="grid">'+readiness()+card('Preparation checklist','<div class="big">'+done+'/'+prepTasks.length+'</div><progress value="'+done+'" max="'+prepTasks.length+'" style="width:100%"></progress>'+prepTasks.map(([k,n])=>'<label class="check"><input type="checkbox" data-field="prep.'+state.date+'.'+k+'" '+(prep[k]?'checked':'')+'>'+esc(n)+'</label>').join('')+'<p class="small">Checklist resets naturally on a new in-game date; stored separately from your plan.</p>')+card('Quest material radar',mat.length?mat.map(q=>'<div class="brief-item"><div><b>Q'+q[0]+' · '+esc(q[1])+'</b><p class="small">'+esc(questStatus(q[0]))+' · '+esc(q[4])+'</p>'+questItemDependencySummaryHtml(q)+'</div></div>').join('')+'<button data-go="Quests">Quest journal →</button>':'<p>No accepted material quests match the current index. Check the journal before entering.</p><button data-go="Quests">Quest journal →</button>')+card('Supplies',supplies.map(([k,v])=>'<div class="row"><span>'+esc(k)+'</span><b>'+esc(v??'Unknown')+'</b></div>').join('')+'<button data-go="Inventory">Update inventory →</button>')+strategistCoverageCard()+card('Battle lookup','<p>Search by enemy or weakness. The first three dungeons have indexed enemies; later ones remain pending.</p><button data-go="Combat">Enemy database →</button><button data-go="Bosses">Boss guides →</button>')+'</div>';
}
function strategistJournal(){
 const completed=quests.filter(q=>questComplete(q[0])).length;
 const maxed=Object.values(state.links||{}).filter(n=>Number(n)===10).length;
 const booksRead=Object.values(state.books||{}).filter(n=>n==='Read').length;
 const log=Array.isArray(state.journal)?state.journal:[];
 const plans=Object.entries(state.slots||{}).sort((a,b)=>b[0].localeCompare(a[0])).filter(([d])=>d<=state.date).slice(0,7);
 return heading('Progress','My journey','Your personal playthrough journal, saved on this device.')+'<div class="grid three">'+card('Quests','<div class="big">'+completed+'/69</div>')+card('Maxed links','<div class="big">'+maxed+'</div>')+card('Books read','<div class="big">'+booksRead+'</div>')+'</div><div class="grid">'+card('New memory','<textarea id="journalEntry" placeholder="A memorable moment, build, or discovery…"></textarea><button class="primary" data-act="addjournal">Add to '+esc(dateLabel(state.date))+'</button>')+card('Memories',log.length?log.map((j,i)=>'<div class="brief-item"><div><b>'+esc(dateLabel(j.date))+'</b><p style="white-space:pre-wrap">'+esc(j.text)+'</p></div><button data-act="deletejournal" data-index="'+i+'">Remove</button></div>').join(''):'<p>No entries yet.</p>')+card('Recent daily plans',plans.map(([d,p])=>'<div class="brief-item"><div><b>'+esc(dateLabel(d))+'</b>'+['Afternoon','Evening'].map(k=>'<p class="small">'+(p[k]?.done?'✓ ':'○ ')+k+': '+esc(p[k]?.task||'Not planned')+'</p>').join('')+'</div></div>').join('')||'<p>No daily plans recorded yet.</p>')+'</div>';
}
