// Factual schedule flags; original event labels, no story dialogue.
// Source: Megami Tensei Wiki Golden calendar, August 2011–March 2012.
// F free, R restricted, H living room, C conditional, I restricted investigation, W homework-dependent, D December clear-dependent.
const laterMonths={
 '2011-08':{w:'CC SS SS SS SS TT SS SS SS SS RR RR CC RR CC CC CC CC SS SS SS SS SS SS RC SS RC CC RC SS SS',s:'FC FC FC FC FC FC FC FC FC FC FC FH FR FF RR RR RR RR RH RR RR FF RW FW FW FW FW FW WW RR RR',e:{4:'Bookstore restock',12:'Rescue deadline',13:'Optional encounter available',15:'Summer school or Junes work',16:'Summer school or Junes work',17:'Summer school or Junes work',18:'Summer school or Junes work',19:'Summer school or Junes work',20:'Summer festival',21:'Summer festival; possible book reward',23:'Homework choice',24:'Homework; bookstore restock',25:'Homework',26:'Homework / possible invitation',27:'Homework',28:'Homework / possible invitation',29:'Finish summer homework',30:'Fireworks'}},
 '2011-09':{w:'SS TC SS SS SS RC SS SS SS SS CC CC SS RR RR SS SS SS CC SS CC CC CC CC CC TT SS CC CC CC',s:'RF FF FF FF FF FF FH RR RR RR FF FR FF FH RH FF FC FC FC FC FC FC FC FC FC FC FC FC FC FC',e:{1:'School resumes',4:'Possible invitation / cooking',7:'Restricted evening',8:'Class trip',9:'Class trip',10:'Class trip',12:'Clothing store restock',14:'Investigation',15:'Investigation',16:'Gather information',17:'Earliest new dungeon access',20:'Bookstore restock',21:'Cooking',25:'Conditional invitation',26:'Conditional cooking',29:'Conditional cooking'}},
 '2011-10':{w:'RR SS SC RR RR CC CC CS CC SS CS RC CC CC CC SS SS SS SS CC SS RS SS CC TS SS CC CC SS SS SS',s:'FC FC FC FC FH RF RF RF RF RF RF FF FF RR RR FF RR RR RR FR FF FF FF FF FF FF RF RH RH RR IR',e:{5:'Rescue deadline',12:'Optional encounter; shops restock; cooking',14:'Midterms',15:'Midterms',16:'Possible group invitation',17:'Midterms',18:'Midterms',19:'Midterms',20:'Final midterm day',22:'New link can become available',24:'Exam results',25:'Cooking',29:'Culture festival',30:'Culture festival',31:'Optional Halloween event'}},
 '2011-11':{w:'CC CC RC RR RR CC SS SS SS CC TR SS SS SS SS CC CC RR RR RR CC CC CC CC CC CC CC CC CC CC',s:'FF FF FF FR RR FF FF FF FF FF FF FF FF FF FF FF FF FF FF FH RF FF FF FF FF FF FF RR RR RR',e:{1:'Jester target; bookstore restock; cooking',4:'Investigation',5:'Investigation',6:'Earliest new dungeon access',20:'Rescue deadline',22:'Optional encounter; possible invitation',23:'Holiday / possible invitation',28:'Finals',29:'Finals',30:'Finals'}},
 '2011-12':{w:'CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CC CR CC CC CC CC CC',s:'RR RR RH RH IH RH RH FF DD DD DD DD DD DD DD DD DD DD DD DD DD DD DD DR RR RH RR RR RR RR RR',e:{1:'Finals',2:'Finals',3:'Final exam day; make a separate save',5:'Important decisions; keep a separate save',8:'Exam results; new dungeon access',22:'Recommended dungeon-clear target',23:'Conditional unlock deadline',24:'Rescue deadline',25:'Holiday event',27:'Winter break begins',31:'New Year’s Eve'}},
 '2012-01':{w:'NN NN NN NN NN NN NN NN NN NN CC CC NN CC CC NN NN NN CC NN CC NN CC CC CC NN NN CC CC CC NN',s:'RH IH RH RR RR RR RR RR RR FF FF FF FF FF FF FF FF FF FF RF FF RF FF FF FF FF FF FW FW FF FF',e:{1:'New Year shrine visit',2:'Restricted greetings; visit Velvet Room if eligible',9:'Winter break ends',10:'Winter activities / quests',11:'Cooking',16:'Cooking',23:'Cooking',26:'Cooking',28:'Optional homework support',29:'Optional homework support'}},
 '2012-02':{w:'NN CC NN CC NN CC CC CC CC NN NN NN NN SS',s:'FF FF FF FW FF RR RR RR RR RH RR RH IR RR',e:{1:'Cooking',4:'Optional homework support',5:'Regular link completion target',6:'Exams',7:'Exams',8:'Exams',9:'Exams',10:'Final exam day',11:'Ski trip',12:'Ski trip',13:'Conditional special access',14:'Exam results / holiday event'}},
 '2012-03':{w:'SS',s:'IR',first:20,e:{20:'Important final-day decisions; keep a separate save'}}
};
const laterWeather={C:'Cloudy',S:'Clear',R:'Rain',T:'Rain/Thunder',N:'Snow'};
const extraSchedule={};
for(const [month,rec] of Object.entries(laterMonths)){
 const ws=rec.w.split(' '),ss=rec.s.split(' ');
 if(ws.length!==ss.length)throw Error('Calendar row mismatch: '+month);
 ss.forEach((s,i)=>{const n=i+(rec.first||1);extraSchedule[month+'-'+String(n).padStart(2,'0')]=[ws[i][0],ws[i][1],s[0],s[1],rec.e[n]||'']});
}
function laterDay(d){return extraSchedule[d]||null}
function laterWeatherFor(d){const r=laterDay(d);return r?[laterWeather[r[0]],laterWeather[r[1]]]:null}
const extraSlotLabels={I:'Restricted movement / conditional event',W:'Conditional: homework can occupy this slot',D:'Conditional: only before December dungeon clear'};
function skippedLateDate(d){return d>'2012-02-14'&&d<'2012-03-20'}
// Rank-up choice positions, not game dialogue. A=1st, B=2nd, C=3rd.
// Conditions retain the source's named social-stat rank rather than guessing numeric levels.
// These are recommended choices for reaching the TARGET rank (not current rank).
const rankChoices={
 Emperor:{2:['B'],3:['Any','Any','Any'],4:['A','B','C'],5:['Any','A'],6:['Any'],7:['C','Any'],8:['C','Any','C'],9:['C','B (source uncertain on A)'],10:['No dialogue choices']},
 Jester:{2:['Any','Any','B'],3:['A','A','Any','Any'],4:['B','A'],5:['A','Any','Any'],6:['Any','Any','A']},
 Aeon:{2:['Any','Any','Any','Any','Any'],3:['Any','Any','Any','Any','Any','Any','A or B'],4:['A or B','Any','Any'],5:['Requires further story progress','Any','Any','Any','Any'],6:['Any','Any','Any','Any','Any','Any'],7:['Any','Any','Any','Any','Any','Any','Any','Any'],8:['Any','Any'],9:['Any','Any','B for friendship; A to continue','If previous A: A for romance; B for friendship'],10:['Friendship: B','Romance: any choice']},
 Magician:{2:['A'],3:['C','Any'],4:['C','A'],5:['A or B','C'],6:['A','A'],7:['Any','Any (source uncertain)'],8:['Any','Any','Any (source uncertain)'],9:['A','A'],10:['Any','Any']},
 Priestess:{2:['A','A'],3:['A','A','A if Courage Daring; otherwise B or C'],4:['A if Courage Brave; otherwise B or C','A','B'],5:['A','Any','Any'],6:['B','B','C'],7:['Any','Any (source uncertain)'],8:['Any','B'],9:['A or C','A or B for friendship; C for romance'],10:['Friendship: any choices','Romance: any choices']},
 Chariot:{2:['A','A'],3:['A if Courage Brave; otherwise B'],4:['C if Courage Brave; otherwise B','C if available; otherwise A'],5:['B or C','A or C'],6:['A','A'],7:['Any available option','A'],8:['B'],9:['Any','B','B for friendship; A for romance'],10:['Friendship: any choice','Romance: B, A, Any, Any']},
 Hierophant:{2:['Requires Expression Eloquent','C','C','A'],3:['Any','B or C'],4:['Requires Expression Persuasive','B','A'],5:['Requires Expression Touching','B','A or C'],6:['C','Any'],7:['B'],8:['C','C if Courage Heroic; otherwise A or B'],9:['B','A'],10:['A or C','Any']},
 Justice:{2:['B','A (skips next question); if B, choose C in follow-up'],3:['A or B','C if Courage Brave; otherwise either'],4:['Requires Expression Persuasive','B','B','C','C'],5:['B','A','C if Understanding Generous; otherwise A'],6:['Requires Expression Enthralling','B','C'],7:['Any','Any','B','Any'],8:['A','Any'],9:['B','Any','C'],10:['A','B']}
};
function rankChoiceCard(arc,rank){
 const target=Number(rank)+1,rows=rankChoices[arc]?.[target];
 if(!rows||target>10)return '';
 if(arc==='Aeon'&&target===5&&state.date<'2011-07-24')return '<p class="small">Rank 5 requires further story progress.</p>';
 let q=0;
 return '<details class="rank-answer"><summary>Reveal choices for rank '+target+'</summary><p class="small">A = first option, B = second, C = third. Use the matching Arcana where applicable. Option lists can vary with stats; if choices differ, verify against the source.</p>'+rows.map(v=>/^(Requires|A gate applies)/.test(v)?'<p class="small">'+esc(v)+'</p>':'<div class="row"><span>Choice '+(++q)+'</span><b>'+esc(v)+'</b></div>').join('')+'<p class="small">Source: <a href="https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links" target="_blank" rel="noopener noreferrer">Golden rank-up reference</a> (external spoilers).</p></details>';
}
