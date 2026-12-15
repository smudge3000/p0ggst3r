let socialAnswerQuery='',socialAnswerArcana='All',socialAnswerRank='Next rank';
function socialProgressionIdentityVisible(r){
 if(r.branch==='basketball'&&state.club!=='Basketball')return false;
 if(r.branch==='soccer'&&!(state.club==='Soccer'&&Number(state.links?.Strength||0)>0))return false;
 if(r.branch==='music'&&state.culture!=='Music')return false;
 if(r.branch==='drama'&&!(state.culture==='Drama'&&Number(state.links?.Sun||0)>0))return false;
 if(r.branch==='basketball'&&!(state.club==='Basketball'&&Number(state.links?.Strength||0)>0))return false;
 if(r.branch==='music'&&!(state.culture==='Music'&&Number(state.links?.Sun||0)>0))return false;
 return identityIsConfirmed({name:r.character,type:'social',arcana:r.arcana});
}
function socialProgressionRankAvailable(r){return Number(r.rankTo)<=Number(state.links?.[r.arcana]||0)+1}
function socialProgressionPromptHtml(prompt){
 const choices=prompt.choices||[],available=choices.filter(c=>!c.requires||Number(state.stats?.[c.requires.stat]||0)>=c.requires.rank),maxAvailable=available.length?Math.max(...available.map(c=>Number(c.points)||0)):null,bestCount=maxAvailable===null?0:available.filter(c=>(Number(c.points)||0)===maxAvailable&&maxAvailable>0).length;
 const condition=prompt.condition?.type==='relationship-flags'?'<p class="small"><b>Conditional prompt:</b> Requires '+(prompt.condition.required||[]).map(esc).join(' + ')+'. All listed flags must be set.':prompt.condition?.type==='previous-answer'?'<p class="small"><b>Conditional prompt:</b> Appears only after the specified previous answer.':prompt.conditionNote?'<p class="small"><b>Conditional prompt:</b> '+esc(prompt.conditionNote):'';
 return '<div class="answer-entry"><b>'+esc(prompt.text)+'</b>'+condition+choices.map((c,idx)=>{
  const locked=!!c.requires&&Number(state.stats?.[c.requires.stat]||0)<c.requires.rank,points=Number(c.points)||0,best=!locked&&maxAvailable!==null&&points===maxAvailable&&maxAvailable>0;
  const lockedLabel=locked&&maxAvailable!==null&&points>maxAvailable?'Highest-point option · locked':locked&&maxAvailable!==null&&points===maxAvailable&&points>0?'Ties best available · locked':'Locked option';
  const bestLabel=best?(bestCount>1?'Tied best available':'Best available'):'';
  const recommendation=Number.isInteger(prompt.routeBestIndex)?(idx===prompt.routeBestIndex?'Best total route':'Alternative route'):c.sideEffect?'Bonus: '+c.sideEffect:best?bestLabel:maxAvailable===0?'Any available answer':'Alternative';
  const requirement=c.requires?' · Requires '+esc(c.requires.stat)+' '+esc(c.requires.rank):'',gain=c.statGains?.length?' · Stat gain: '+esc(c.statGains.join(', ')):'',relationship=c.unlocksRelationship?' · Unlocks '+esc(c.unlocksRelationship):'',relationshipFlag=c.setsRelationshipFlag?' · Sets '+esc(c.setsRelationshipFlag):'',reversal=c.reversesRelationship?' · Reverses Social Link':'',conditional=c.unlocksPrompt?' · Shows conditional prompt':c.skipsPrompt?' · Skips conditional prompt':'';
  const pointLabel=c.pointStatus==='broken'?'Broken':'+'+esc(c.points)+' CP';
  return '<div class="row"><span>'+(Number.isInteger(prompt.routeBestIndex)||prompt.conditionNote||/^Q\d+ ·/.test(prompt.text)?'Option '+(idx+1)+' · ':'')+esc(c.text)+(requirement?'<span class="small">'+requirement+'</span>':'')+(gain?'<span class="small">'+gain+'</span>':'')+(relationship?'<span class="small">'+relationship+'</span>':'')+(relationshipFlag?'<span class="small">'+relationshipFlag+'</span>':'')+(reversal?'<span class="small">'+reversal+'</span>':'')+(conditional?'<span class="small">'+conditional+'</span>':'')+'</span><b>'+(locked?lockedLabel:esc(recommendation))+' · '+pointLabel+'</b></div>';
 }).join('')+(prompt.sceneStatGain?'<p class="small">Scene stat gain: '+esc(prompt.sceneStatGain)+'</p>':'')+'</div>';
}
// Batch 5: player-facing review overlay. Raw guide records remain unchanged for audit.
// A source's outgoing points/requirement column is not the gate for the scene on that row.
function socialProgressionReviewedRecord(r){
 if(!r||r.reviewedGateMapping)return r;
 const reviews={
  'justice-2-3':{gate:undefined,gateDisputed:'Expression 3 is listed for the following rank in the outgoing-threshold column; the current transition has no corroborated entrance gate. Individual answers have separate requirements; sources disagree on one choice. Check the in-game option.'},
  'justice-3-4':{gate:{stat:'Expression',rank:3},reviewNote:'Multiple Golden guides identify this as an incoming rank gate, separate from dialogue-choice requirements. Verify the in-game rank-up prompt.'},
  'justice-4-5':{gate:undefined,reviewNote:'This transition has no additional entrance stat gate. Expression 5 applies to the following transition.'},
  'justice-5-6':{gate:{stat:'Expression',rank:5},reviewNote:'Multiple Golden guides support the incoming rank gate; it is not a requirement for the preceding transition.'},
  'hierophant-5-6':{gate:undefined,gateDisputed:'The guidebook-derived wiki places Expression 4 at the destination rank; other Golden guides place it at the preceding transition. No additional gate is asserted here. Verify the actual rank-up prompt.'},
  'aeon-2-3':{unlockAfter:'2011-05-01',unlockType:'time-gate',reviewNote:'Guidebook-derived date gate; confirm availability in game. Date alone does not guarantee rank-up.'}
 };
 const review=reviews[r.id];if(!review)return r;
 return {...r,...review,reviewedGateMapping:true};
}
function socialProgressionRecordHtml(r){
 r=socialProgressionReviewedRecord(r);
 const rank='Rank '+r.rankFrom+' → '+r.rankTo,displayName=r.branchLabel?r.branchLabel+' · '+r.character:r.character;
 if(r.unlockAfter){
  if(spoilerFar(r.unlockAfter))return '<details class="fusion-recipe"><summary>'+esc(displayName)+' · '+esc(r.arcana)+' · '+rank+'</summary><p class="small">Future rank details hidden until within seven in-game days.</p></details>';
  if(state.date<r.unlockAfter)return '<details class="fusion-recipe"><summary>'+esc(displayName)+' · '+esc(r.arcana)+' · '+rank+'</summary><p>'+(r.unlockType==='time-gate'?'Time-gated. ':'Story-gated. ')+'This rank becomes available after '+esc(dateLabel(r.unlockAfter))+'. '+(r.kind==='dialogue'?'Answer details remain hidden until the date gate is reached.':'No dialogue answer is indexed because the scene is a story decision, not point optimization.')+'</p></details>';
 }
 const label=r.status==='disputed'?'Source disagreement':r.kind==='dialogue'?'Dialogue answers':r.kind==='no-prompt'?'No prompts (source-listed)':r.kind==='story'?'Story progression':r.kind==='quest'?'Quest-based progression':'Not indexed yet';
 const sourceIds=[r.source,...(r.sourceAlso||[])].filter(Boolean),sourceLinks=sourceIds.map(id=>'<a href="'+esc(socialProgressionSources[id].url)+'" target="_blank" rel="noopener noreferrer">'+esc(socialProgressionSources[id].label)+'</a>').join(' '),sourceMetadata=sourceIds.map(id=>{const source=socialProgressionSources[id],details=[source.lineage,source.platform].filter(Boolean);return details.length?'<p class="small"><b>Source lineage / platform:</b> '+esc(details.join(' '))+'</p>':''}).join('');
 let body='';
 if(r.kind==='dialogue'){
  const dispute=r.gateDisputed?'<p class="small"><b>Disputed gate:</b> '+esc(r.gateDisputed)+'</p>':'',gate=r.gate?'<p class="small"><b>Rank gate:</b> Requires '+esc(r.gate.stat)+' '+esc(r.gate.rank)+'.</p>':'',startGate=r.startGate?'<p class="small"><b>Social Link start gate:</b> Requires '+esc(r.startGate.stat)+' '+esc(r.startGate.rank)+'.</p>':'',startRequirement=r.startRequirement?'<p class="small"><b>Social Link start requirement:</b> '+esc(r.startRequirement)+'.</p>':'';
  const personaNote=r.pointUnit==='CP'?'<p class="small"><b>Matching Persona:</b> Values shown are base CP. Archived TenSquare3 evidence reports 1.51×; the archived Megami Tensei Wiki attribution reports 1.5×. Exact multiplier and rounding are unresolved; neither is a settled universal rule.</p>':'';
  const confidenceNote=r.confidence?'<p class="small"><b>CP confidence:</b> '+(r.confidence==='single_source'?'Single-source CP evidence; independent CP corroboration is not established.':'Cross-checked CP evidence')+'</p>':'';
  const classificationNote=(r.reviewNote?'<p class="small">'+esc(r.reviewNote)+'</p>':'')+(r.classificationNote?'<p class="small">'+esc(r.classificationNote)+'</p>':'')+(r.sourceNote?'<p class="small"><b>Source note:</b> '+esc(r.sourceNote)+'</p>':'');
  body=dispute+gate+startGate+startRequirement+personaNote+confidenceNote+classificationNote+r.prompts.map(socialProgressionPromptHtml).join('')+'<p class="small">Optimal answers do not guarantee an immediate rank-up. Hidden relationship points, other activities and rank thresholds still matter.</p>';
 }else body='<p>'+esc(r.note||r.sourceNote||(r.kind==='no-prompt'?'The registered source explicitly lists no prompts for this transition.':'No verified dialogue-answer data is indexed for this rank yet.'))+'</p>';
 return '<details class="fusion-recipe"><summary><span><b>'+esc(displayName)+'</b> · '+esc(r.arcana)+'</span><span>'+esc(rank)+' · '+esc(label)+'</span></summary><div class="social-answer-body">'+body+(sourceLinks?'<p class="small">Sources: '+sourceLinks+'</p>':'')+sourceMetadata+'</div></details>';
}
function socialProgressionPage(){
 const visible=socialProgressionAnswers.map(socialProgressionReviewedRecord).filter(r=>socialProgressionIdentityVisible(r)&&socialProgressionRankAvailable(r)&&(!r.unlockAfter||r.unlockAfter<=state.date)),arcanaOptions=['All',...new Set(visible.map(r=>r.arcana))],selected=socialAnswerArcana==='All'?visible:visible.filter(r=>r.arcana===socialAnswerArcana);
 const rankOptions=['Next rank','All ranks',...new Set(selected.map(r=>'Rank '+r.rankTo))];
 if(!rankOptions.includes(socialAnswerRank))socialAnswerRank='Next rank';
 const query=socialAnswerQuery.trim().toLowerCase();
 const matches=selected.filter(r=>{
  if(socialAnswerRank==='Next rank'&&(!socialProgressionRankAvailable(r)||Number(r.rankTo)!==Number(state.links?.[r.arcana]||0)+1))return false;
  if(socialAnswerRank.startsWith('Rank ')&&Number(r.rankTo)!==Number(socialAnswerRank.slice(5)))return false;
  const searchable=[r.character,r.arcana,r.branchLabel||'',r.kind,'rank '+r.rankFrom,'rank '+r.rankTo,...(r.prompts||[]).flatMap(p=>[p.text,...p.choices.map(c=>c.text)])].join(' ').toLowerCase();
  return !query||searchable.includes(query);
 });
 const missingBranch=(Number(state.links?.Strength||0)>0&&state.club==='Unknown')||(Number(state.links?.Sun||0)>0&&state.culture==='Unknown');
 const empty=missingBranch?'Set your sports and cultural club in My Save to reveal the matching branch answers.':'No matching, encounter-confirmed answer records. Missing records are not evidence that a link or activity is unavailable.';
 const arcanaSelect='<select id="socialAnswerArcana">'+opt(arcanaOptions,socialAnswerArcana)+'</select>',rankSelect='<select id="socialAnswerRank">'+opt(rankOptions,socialAnswerRank)+'</select>';
 return heading('Daily life','Social Link answers','Find the next rank-up dialogue without mixing club branches or exposing unconfirmed details.')+
 card('Find a rank-up answer','<label class="small" for="socialAnswerQuery">Search character, Arcana, rank, prompt or answer</label><input id="socialAnswerQuery" type="search" placeholder="e.g. Yukiko, Priestess, Rank 4, Courage..." value="'+esc(socialAnswerQuery)+'"><div class="bar"><label class="small">Arcana '+arcanaSelect+'</label><label class="small">Rank '+rankSelect+'</label></div><div class="bar"><label class="small">Sports club '+select('club',['Unknown','Basketball','Soccer'],state.club)+'</label><label class="small">Cultural club '+select('culture',['Unknown','Music','Drama'],state.culture)+'</label></div><p class="small">'+matches.length+' matching records. The default view follows each tracked link’s next rank. Only reached ranks and the next tracked rank can be browsed. Date-gated prompts remain hidden until reached.</p>')+
 card('Rank-up answers',matches.length?matches.map(socialProgressionRecordHtml).join(''):'<p>'+empty+'</p>','full')+
 card('How to read these answers','<ul><li>CP values are source-listed base relationship points. Matching Arcana may increase points; archived TenSquare3 reports 1.51× and wiki attribution reports 1.5×. Exact multiplier and rounding remain unresolved.</li><li>Stat-locked best answers remain visible beside viable alternatives.</li><li>Dialogue answers are distinct from story decisions, quest progression, optional hangouts and non-point choices.</li><li>Best available answers do not guarantee a rank-up. Hidden points and other activities can still affect readiness.</li></ul>');
}

function socialProgressionFinderHtml(){
 const visible=socialProgressionAnswers.map(socialProgressionReviewedRecord).filter(r=>socialProgressionIdentityVisible(r)&&socialProgressionRankAvailable(r)&&(!r.unlockAfter||r.unlockAfter<=state.date)),arcanaOptions=['All',...new Set(visible.map(r=>r.arcana))],selected=socialAnswerArcana==='All'?visible:visible.filter(r=>r.arcana===socialAnswerArcana);
 const rankOptions=['Next rank','All ranks',...new Set(selected.map(r=>'Rank '+r.rankTo))];
 if(!rankOptions.includes(socialAnswerRank))socialAnswerRank='Next rank';
 const query=socialAnswerQuery.trim().toLowerCase();
 const matches=selected.filter(r=>{
  if(socialAnswerRank==='Next rank'&&(!socialProgressionRankAvailable(r)||Number(r.rankTo)!==Number(state.links?.[r.arcana]||0)+1))return false;
  if(socialAnswerRank.startsWith('Rank ')&&Number(r.rankTo)!==Number(socialAnswerRank.slice(5)))return false;
  const searchable=[r.character,r.arcana,r.branchLabel||'',r.kind,'rank '+r.rankFrom,'rank '+r.rankTo,...(r.prompts||[]).flatMap(p=>[p.text,...p.choices.map(c=>c.text)])].join(' ').toLowerCase();
  return !query||searchable.includes(query);
 });
 const missingBranch=(Number(state.links?.Strength||0)>0&&state.club==='Unknown')||(Number(state.links?.Sun||0)>0&&state.culture==='Unknown');
 const empty=missingBranch?'Set your sports and cultural club in My Save to reveal the matching branch answers.':'No matching, encounter-confirmed answer records. Missing records are not evidence that a link or activity is unavailable.';
 const arcanaSelect='<select id="socialAnswerArcana">'+opt(arcanaOptions,socialAnswerArcana)+'</select>',rankSelect='<select id="socialAnswerRank">'+opt(rankOptions,socialAnswerRank)+'</select>';
 return '<details class="social-answer-finder"><summary>Full Social Link answer finder · '+matches.length+' matches</summary>'+card('Find a rank-up answer','<label class="small" for="socialAnswerQuery">Search character, Arcana, rank, prompt or answer</label><input id="socialAnswerQuery" type="search" placeholder="Search names, rank or answer…" value="'+esc(socialAnswerQuery)+'"><div class="bar"><label class="small">Arcana '+arcanaSelect+'</label><label class="small">Rank '+rankSelect+'</label></div><div class="bar"><label class="small">Sports club '+select('club',['Unknown','Basketball','Soccer'],state.club)+'</label><label class="small">Cultural club '+select('culture',['Unknown','Drama','Music'],state.culture)+'</label></div><p class="small">'+matches.length+' matching records. The default view follows each tracked link’s next rank. Only reached ranks and the next tracked rank can be browsed. Date-gated prompts remain hidden until reached.</p>')+card('Rank-up answers',matches.length?matches.map(socialProgressionRecordHtml).join(''):'<p>'+empty+'</p>','full')+card('How to read these answers','<ul><li>CP values are source-listed base relationship points. Matching Arcana may increase points; archived TenSquare3 reports 1.51× and wiki attribution reports 1.5×. Exact multiplier and rounding remain unresolved.</li><li>Stat-locked best answers remain visible beside viable alternatives.</li><li>Dialogue answers are distinct from story decisions, quest progression, optional hangouts and non-point choices.</li><li>Best available answers do not guarantee a rank-up. Hidden points and other activities can still affect readiness.</li></ul>')+'</details>';
}
