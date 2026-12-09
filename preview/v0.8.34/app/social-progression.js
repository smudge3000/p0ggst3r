let socialAnswerQuery='',socialAnswerArcana='All',socialAnswerRank='Next rank';
function socialProgressionIdentityVisible(r){
 if(r.branch==='basketball'&&state.club!=='Basketball')return false;
 if(r.branch==='music'&&state.culture!=='Music')return false;
 if(r.branch==='basketball'&&!(state.club==='Basketball'&&Number(state.links?.Strength||0)>0))return false;
 if(r.branch==='music'&&!(state.culture==='Music'&&Number(state.links?.Sun||0)>0))return false;
 return identityIsConfirmed({name:r.character,type:'social',arcana:r.arcana});
}
function socialProgressionRankAvailable(r){return Number(r.rankTo)<=Number(state.links?.[r.arcana]||0)+1}
function socialProgressionPromptHtml(prompt){
 const choices=prompt.choices||[],available=choices.filter(c=>!c.requires||Number(state.stats?.[c.requires.stat]||0)>=c.requires.rank),maxAvailable=available.length?Math.max(...available.map(c=>Number(c.points)||0)):null,bestCount=maxAvailable===null?0:available.filter(c=>(Number(c.points)||0)===maxAvailable&&maxAvailable>0).length;
 return '<div class="answer-entry"><b>'+esc(prompt.text)+'</b>'+choices.map(c=>{
  const locked=!!c.requires&&Number(state.stats?.[c.requires.stat]||0)<c.requires.rank,points=Number(c.points)||0,best=!locked&&maxAvailable!==null&&points===maxAvailable&&maxAvailable>0;
  const lockedLabel=locked&&maxAvailable!==null&&points>maxAvailable?'Highest-point option · locked':locked&&maxAvailable!==null&&points===maxAvailable&&points>0?'Ties best available · locked':'Locked option';
  const bestLabel=best?(bestCount>1?'Tied best available':'Best available'):'';
  const requirement=c.requires?' · Requires '+esc(c.requires.stat)+' '+esc(c.requires.rank):'',gain=c.statGains?.length?' · Stat gain: '+esc(c.statGains.join(', ')):'';
  return '<div class="row"><span>'+esc(c.text)+(requirement?'<span class="small">'+requirement+'</span>':'')+(gain?'<span class="small">'+gain+'</span>':'')+'</span><b>'+(locked?lockedLabel:best?bestLabel:'Alternative')+' · +'+esc(c.points)+' CP</b></div>';
 }).join('')+(prompt.sceneStatGain?'<p class="small">Scene stat gain: '+esc(prompt.sceneStatGain)+'</p>':'')+'</div>';
}
function socialProgressionRecordHtml(r){
 const rank='Rank '+r.rankFrom+' → '+r.rankTo,displayName=r.branchLabel?r.branchLabel+' · '+r.character:r.character;
 if(r.unlockAfter){
  if(spoilerFar(r.unlockAfter))return '<details class="fusion-recipe"><summary>'+esc(displayName)+' · '+esc(r.arcana)+' · '+rank+'</summary><p class="small">Future rank details hidden until within seven in-game days.</p></details>';
  if(state.date<r.unlockAfter)return '<details class="fusion-recipe"><summary>'+esc(displayName)+' · '+esc(r.arcana)+' · '+rank+'</summary><p>Story-gated. This rank becomes available after '+esc(dateLabel(r.unlockAfter))+'. No dialogue answer is indexed because the scene is a story decision, not point optimization.</p></details>';
 }
 const label=r.status==='disputed'?'Source disagreement':r.kind==='dialogue'?'Dialogue answers':r.kind==='story'?'Story progression':r.kind==='quest'?'Quest-based progression':'Not indexed yet';
 const sourceIds=[r.source,...(r.sourceAlso||[])].filter(Boolean),sourceLinks=sourceIds.map(id=>'<a href="'+esc(socialProgressionSources[id].url)+'" target="_blank" rel="noopener noreferrer">'+esc(socialProgressionSources[id].label)+'</a>').join(' ');
 let body='';
 if(r.kind==='dialogue'){
  const dispute=r.gateDisputed?'<p class="small"><b>Disputed gate:</b> '+esc(r.gateDisputed)+'</p>':'',gate=r.gate?'<p class="small"><b>Rank gate:</b> Requires '+esc(r.gate.stat)+' '+esc(r.gate.rank)+'.</p>':'';
  const personaNote=r.pointUnit==='CP'?'<p class="small"><b>Matching Persona:</b> Carry a Persona matching '+esc(r.arcana)+' for the 1.51× relationship-point multiplier. Values shown are base CP before that multiplier.</p>':'';
  const confidenceNote=r.confidence?'<p class="small"><b>CP confidence:</b> '+(r.confidence==='single_source'?'Single source; GameFAQs TenSquare3. Independent CP cross-check not yet recorded.':'Cross-checked')+'</p>':'';
  const classificationNote=r.classificationNote?'<p class="small">'+esc(r.classificationNote)+'</p>':'';
  body=dispute+gate+personaNote+confidenceNote+classificationNote+r.prompts.map(socialProgressionPromptHtml).join('')+'<p class="small">Optimal answers do not guarantee an immediate rank-up. Hidden relationship points, other activities and rank thresholds still matter.</p>';
 }else body='<p>'+esc(r.note||'No verified dialogue-answer data is indexed for this rank yet.')+'</p>';
 return '<details class="fusion-recipe"><summary><span><b>'+esc(displayName)+'</b> · '+esc(r.arcana)+'</span><span>'+esc(rank)+' · '+esc(label)+'</span></summary><div class="social-answer-body">'+body+(sourceLinks?'<p class="small">Sources: '+sourceLinks+'</p>':'')+'</div></details>';
}
function socialProgressionPage(){
 const visible=socialProgressionAnswers.filter(socialProgressionIdentityVisible),arcanaOptions=['All',...new Set(visible.map(r=>r.arcana))],selected=socialAnswerArcana==='All'?visible:visible.filter(r=>r.arcana===socialAnswerArcana);
 const rankOptions=['Next rank','All available',...new Set(selected.filter(socialProgressionRankAvailable).map(r=>'Rank '+r.rankTo))];
 if(!rankOptions.includes(socialAnswerRank))socialAnswerRank='Next rank';
 const query=socialAnswerQuery.trim().toLowerCase();
 const matches=selected.filter(r=>{
  if(!socialProgressionRankAvailable(r))return false;
  if(socialAnswerRank==='Next rank'&&Number(r.rankTo)!==Number(state.links?.[r.arcana]||0)+1)return false;
  if(socialAnswerRank.startsWith('Rank ')&&Number(r.rankTo)!==Number(socialAnswerRank.slice(5)))return false;
  const searchable=[r.character,r.arcana,r.branchLabel||'',r.kind,'rank '+r.rankFrom,'rank '+r.rankTo,...(r.prompts||[]).flatMap(p=>[p.text,...p.choices.map(c=>c.text)])].join(' ').toLowerCase();
  return !query||searchable.includes(query);
 });
 const missingBranch=(Number(state.links?.Strength||0)>0&&state.club==='Unknown')||(Number(state.links?.Sun||0)>0&&state.culture==='Unknown');
 const empty=missingBranch?'Set your sports and cultural club in My Save to reveal the matching branch answers.':'No matching, encounter-confirmed answer records. Missing records are not evidence that a link or activity is unavailable.';
 const arcanaSelect='<select id="socialAnswerArcana">'+opt(arcanaOptions,socialAnswerArcana)+'</select>',rankSelect='<select id="socialAnswerRank">'+opt(rankOptions,socialAnswerRank)+'</select>';
 return heading('Daily life','Social Link answers','Find the next rank-up dialogue without mixing club branches or exposing unconfirmed details.')+
 card('Find a rank-up answer','<label class="small" for="socialAnswerQuery">Search character, Arcana, rank, prompt or answer</label><input id="socialAnswerQuery" type="search" placeholder="e.g. Yukiko, Priestess, Rank 4, Courage..." value="'+esc(socialAnswerQuery)+'"><div class="bar"><label class="small">Arcana '+arcanaSelect+'</label><label class="small">Rank '+rankSelect+'</label></div><div class="bar"><label class="small">Sports club '+select('club',['Unknown','Basketball','Soccer'],state.club)+'</label><label class="small">Cultural club '+select('culture',['Unknown','Music','Drama'],state.culture)+'</label></div><p class="small">'+matches.length+' matching records. The default view follows each tracked link’s next rank. Later rank records appear as you update your tracked progress; no character’s future details are shown beyond the next rank.</p>')+
 card('Next-rank answers',matches.length?matches.map(socialProgressionRecordHtml).join(''):'<p>'+empty+'</p>','full')+
 card('How to read these answers','<ul><li>CP values are source-listed base relationship points; a matching Arcana Persona applies a separate 1.51× multiplier.</li><li>Stat-locked best answers remain visible beside viable alternatives.</li><li>Dialogue answers are distinct from story decisions, quest progression, optional hangouts and non-point choices.</li><li>Best available answers do not guarantee a rank-up. Hidden points and other activities can still affect readiness.</li></ul>');
}

function socialProgressionFinderHtml(){
 const visible=socialProgressionAnswers.filter(socialProgressionIdentityVisible),arcanaOptions=['All',...new Set(visible.map(r=>r.arcana))],selected=socialAnswerArcana==='All'?visible:visible.filter(r=>r.arcana===socialAnswerArcana);
 const rankOptions=['Next rank','All available',...new Set(selected.filter(socialProgressionRankAvailable).map(r=>'Rank '+r.rankTo))];
 if(!rankOptions.includes(socialAnswerRank))socialAnswerRank='Next rank';
 const query=socialAnswerQuery.trim().toLowerCase();
 const matches=selected.filter(r=>{
  if(!socialProgressionRankAvailable(r))return false;
  if(socialAnswerRank==='Next rank'&&Number(r.rankTo)!==Number(state.links?.[r.arcana]||0)+1)return false;
  if(socialAnswerRank.startsWith('Rank ')&&Number(r.rankTo)!==Number(socialAnswerRank.slice(5)))return false;
  const searchable=[r.character,r.arcana,r.branchLabel||'',r.kind,'rank '+r.rankFrom,'rank '+r.rankTo,...(r.prompts||[]).flatMap(p=>[p.text,...p.choices.map(c=>c.text)])].join(' ').toLowerCase();
  return !query||searchable.includes(query);
 });
 const missingBranch=(Number(state.links?.Strength||0)>0&&state.club==='Unknown')||(Number(state.links?.Sun||0)>0&&state.culture==='Unknown');
 const empty=missingBranch?'Set your sports and cultural club in My Save to reveal the matching branch answers.':'No matching, encounter-confirmed answer records. Missing records are not evidence that a link or activity is unavailable.';
 const arcanaSelect='<select id="socialAnswerArcana">'+opt(arcanaOptions,socialAnswerArcana)+'</select>',rankSelect='<select id="socialAnswerRank">'+opt(rankOptions,socialAnswerRank)+'</select>';
 return '<details class="social-answer-finder"><summary>Full Social Link answer finder · '+matches.length+' matches</summary>'+card('Find a rank-up answer','<label class="small" for="socialAnswerQuery">Search character, Arcana, rank, prompt or answer</label><input id="socialAnswerQuery" type="search" placeholder="Search names, rank or answer…" value="'+esc(socialAnswerQuery)+'"><div class="bar"><label class="small">Arcana '+arcanaSelect+'</label><label class="small">Rank '+rankSelect+'</label></div><div class="bar"><label class="small">Sports club '+select('club',['Unknown','Basketball','Soccer'],state.club)+'</label><label class="small">Cultural club '+select('culture',['Unknown','Drama','Music'],state.culture)+'</label></div><p class="small">'+matches.length+' matching records. The default view follows each tracked link’s next rank. Later rank records appear as you update your tracked progress; no character’s future details are shown beyond the next rank.</p>')+card('Next-rank answers',matches.length?matches.map(socialProgressionRecordHtml).join(''):'<p>'+empty+'</p>','full')+card('How to read these answers','<ul><li>CP values are source-listed base relationship points; a matching Arcana Persona applies a separate 1.51× multiplier.</li><li>Stat-locked best answers remain visible beside viable alternatives.</li><li>Dialogue answers are distinct from story decisions, quest progression, optional hangouts and non-point choices.</li><li>Best available answers do not guarantee a rank-up. Hidden points and other activities can still affect readiness.</li></ul>')+'</details>';
}
