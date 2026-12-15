// Source-backed reference data only. Never seed these values into player save state.
const socialProgressionSources={
 auditAi:{label:"Megami Tensei Wiki · Gameplay: Ai Ebihara",url:"https://megatenwiki.com/wiki/Gameplay:Ai_Ebihara",pointBasis:'Golden base CP; answer labels summarized, not verbatim.'},
 auditYosuke:{label:"Megami Tensei Wiki · Gameplay: Yosuke Hanamura",url:"https://megatenwiki.com/wiki/Gameplay:Yosuke_Hanamura",pointBasis:'Golden base CP; answer labels summarized, not verbatim.'},
 auditNaoto:{label:"Megami Tensei Wiki · Gameplay: Naoto Shirogane",url:"https://megatenwiki.com/wiki/Gameplay:Naoto_Shirogane",pointBasis:'Golden base CP; answer labels summarized, not verbatim.'},
 auditHisano:{label:"Megami Tensei Wiki · Gameplay: Hisano Kuroda",url:"https://megatenwiki.com/wiki/Gameplay:Hisano_Kuroda",pointBasis:'Golden base CP; answer labels summarized, not verbatim.'},
 auditMarie:{label:"Megami Tensei Wiki · Gameplay: Marie",url:"https://megatenwiki.com/wiki/Gameplay:Marie",pointBasis:'Golden base CP; answer labels summarized, not verbatim.'},
 auditSayoko:{label:"Megami Tensei Wiki · Gameplay: Sayoko Uehara",url:"https://megatenwiki.com/wiki/Gameplay:Sayoko_Uehara",pointBasis:'Golden base CP; answer labels summarized, not verbatim.'},
 auditDaisuke:{label:"Megami Tensei Wiki · Gameplay: Daisuke Nagase",url:"https://megatenwiki.com/wiki/Gameplay:Daisuke_Nagase",pointBasis:'Golden base CP; answer labels summarized, not verbatim.'},
 gamefaqs:{label:'GameFAQs · TenSquare3 · Social Links: Rank Up Events',url:'https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses',pointBasis:'Base CP before the matching-Arcana Persona multiplier.'},
 activityBreakdown:{label:'GameFAQs · TenSquare3 · Social Activities Breakdown',url:'https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-activities-breakdown',platform:'XBSX route-specific schedule; candidate dates only.'},
 rpgsite:{label:'RPG Site · Dojima Social Link guide',url:'https://www.rpgsite.net/feature/9839-persona-4-golden-dojima-hierophant-social-link-choices-unlock-guide',pointBasis:'Cross-check for the Expression requirement and dialogue wording.'},
 arcanafuse:{label:'ArcanaFuse · Nanako Social Link guide',url:'https://arcanafuse.com/p4-golden/social-links/nanako-dojima/',pointBasis:'Cross-check for Nanako rank labels, choices and the Expression gate.'},
 megatenwiki:{label:'Megami Tensei Wiki · P4G Gameplay rank-up tables',url:'https://megatenwiki.com/wiki/Social_Links',pointBasis:'Explicit Base Points before bonus multipliers.',platform:'P4G-labelled; individual pages do not identify a North American Switch build.',lineage:'Golden Social Link information is attributed to Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012; Japanese).',multiplierNote:'The generic mechanics page states 1.5x; preserve the separate TenSquare3 1.51x discrepancy.'}
 ,megatenwikiChie:{label:'Megami Tensei Wiki · Gameplay: Chie Satonaka',url:'https://megatenwiki.com/wiki/Gameplay:Chie_Satonaka',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiYukiko:{label:'Megami Tensei Wiki · Gameplay: Yukiko Amagi',url:'https://megatenwiki.com/wiki/Gameplay:Yukiko_Amagi',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiNaoto:{label:'Megami Tensei Wiki · Gameplay: Naoto Shirogane',url:'https://megatenwiki.com/wiki/Gameplay:Naoto_Shirogane',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiKanji:{label:'Megami Tensei Wiki · Gameplay: Kanji Tatsumi',url:'https://megatenwiki.com/wiki/Gameplay:Kanji_Tatsumi',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiKou:{label:'Megami Tensei Wiki · Gameplay: Kou Ichijo',url:'https://megatenwiki.com/wiki/Gameplay:Kou_Ichijo',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiDaisuke:{label:'Megami Tensei Wiki · Gameplay: Daisuke Nagase',url:'https://megatenwiki.com/wiki/Gameplay:Daisuke_Nagase',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiEri:{label:'Megami Tensei Wiki · Gameplay: Eri Minami',url:'https://megatenwiki.com/wiki/Gameplay:Eri_Minami',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiNaoki:{label:'Megami Tensei Wiki · Gameplay: Naoki Konishi',url:'https://megatenwiki.com/wiki/Gameplay:Naoki_Konishi',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiSayoko:{label:'Megami Tensei Wiki · Gameplay: Sayoko Uehara',url:'https://megatenwiki.com/wiki/Gameplay:Sayoko_Uehara',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiAdachi:{label:'Megami Tensei Wiki · Gameplay: Tohru Adachi',url:'https://megatenwiki.com/wiki/Gameplay:Tohru_Adachi',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiAyane:{label:'Megami Tensei Wiki · Gameplay: Ayane Matsunaga',url:'https://megatenwiki.com/wiki/Gameplay:Ayane_Matsunaga',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiYumi:{label:'Megami Tensei Wiki · Gameplay: Yumi Ozawa',url:'https://megatenwiki.com/wiki/Gameplay:Yumi_Ozawa',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiMarie:{label:'Megami Tensei Wiki · Gameplay: Marie',url:'https://megatenwiki.com/wiki/Gameplay:Marie',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiAi:{label:'Megami Tensei Wiki · Gameplay: Ai Ebihara',url:'https://megatenwiki.com/wiki/Gameplay:Ai_Ebihara',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
 ,megatenwikiShu:{label:'Megami Tensei Wiki · Gameplay: Shu Nakajima',url:'https://megatenwiki.com/wiki/Gameplay:Shu_Nakajima',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'},
 megatenwikiNanako:{label:'Megami Tensei Wiki · Gameplay: Nanako Dojima',url:'https://megatenwiki.com/wiki/Gameplay:Nanako_Dojima',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'},
 megatenwikiDojima:{label:'Megami Tensei Wiki · Gameplay: Ryotaro Dojima',url:'https://megatenwiki.com/wiki/Gameplay:Ryotaro_Dojima',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'},
 megatenwikiRise:{label:'Megami Tensei Wiki · Gameplay: Rise Kujikawa',url:'https://megatenwiki.com/wiki/Gameplay:Rise_Kujikawa',pointBasis:'P4G rank-up table; Base Points before multipliers.',platform:'P4G-labelled; the individual page does not identify a North American Switch build.',lineage:'Guidebook-derived English secondary evidence citing the Japanese Persona 4 The Golden: The Complete Guide (Dengeki Playstation Editorial Staff / Kadokawa, 2012); not independent guidebook corroboration.'}
};
const socialProgressionAnswers=[
 {"id":"moon-1-2-dec15","arcana":"Moon","character":"Ai","rankFrom":1,"rankTo":2,"kind":"dialogue","source":"auditAi","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"New stock at the shop","choices":[{"text":"Question the shopping","points":0},{"text":"Suggest returning","points":5},{"text":"Criticize complaining","points":0}]},{"text":"Coffee request","choices":[{"text":"Agree to buy","points":0},{"text":"Tell her to buy it","points":10},{"text":"Offer to share","points":5}]},{"text":"Automated clothing shops","choices":[{"text":"Agree","points":0},{"text":"Disagree","points":0}]}],"nextRankPoints":0},
 {"id":"moon-2-3-dec15","arcana":"Moon","character":"Ai","rankFrom":2,"rankTo":3,"kind":"dialogue","source":"auditAi","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Alternative activity","recommendedIndices":[1],"choices":[{"text":"Go shopping","points":5},{"text":"Relax together","points":5},{"text":"Question the outing","points":0}]},{"text":"Her comment about your luck","choices":[{"text":"Express appreciation","points":5},{"text":"Disagree slightly","points":10}]},{"text":"Reaction to her rejecting someone","recommendedIndices":[0,1],"choices":[{"text":"Encourage kindness","points":0},{"text":"Suggest talking","points":0},{"text":"Call her cruel","points":0,"reversesSocialLink":true},{"text":"Question judging by looks","points":0}]}],"reviewNote":"The wiki gives options 1 and 2 equal points in Q1; RPG Site favors option 2. Avoid Q3 option 3. If reversed, repairing the link requires Expression 3."},
 {"id":"moon-3-4-dec15","arcana":"Moon","character":"Ai","rankFrom":3,"rankTo":4,"kind":"dialogue","source":"auditAi","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Respond to classmates","recommendedIndices":[0],"choices":[{"text":"Intervene","points":0,"sideEffect":"Strength +5 CP"},{"text":"Ignore them","points":0,"sideEffect":"Strength +5 CP"}]},{"text":"Her response after you intervene","conditionNote":"After Q1 option 1; other-path Moon CP not established.","choices":[{"text":"Ask whether she heard","points":15},{"text":"Suggest leaving","points":15}]}],"reviewNote":"Q1 awards Strength points, not Moon points, in the wiki. RPG Site differs on the first choice's reward; intervene to retain the supported follow-up."},
 {"id":"moon-4-5-dec15","arcana":"Moon","character":"Ai","rankFrom":4,"rankTo":5,"kind":"dialogue","source":"auditAi","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Her thanks","choices":[{"text":"Ask what she means","points":5},{"text":"Acknowledge thanks","points":5},{"text":"Downplay your help","points":5}]},{"text":"Her confidence","recommendedIndices":[1],"choices":[{"text":"Discourage","points":0},{"text":"Encourage","points":5},{"text":"Unsure","points":0},{"text":"Remain silent","points":5}]},{"text":"Request for a favor","recommendedIndices":[0],"choices":[{"text":"Agree to help","points":0},{"text":"Refuse","points":0,"reversesSocialLink":true}]}],"reviewNote":"After agreeing, speak to your Strength club member about his preferences and return to Ai before the next rank. The second answer in Q3 reverses the link."},
 {"id":"moon-5-6-dec15","arcana":"Moon","character":"Ai","rankFrom":5,"rankTo":6,"kind":"dialogue","source":"auditAi","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Respond to her distress","choices":[{"text":"Encourage calm","points":0},{"text":"Invite her closer","points":0},{"text":"Offer to listen","points":0}]},{"text":"Respond to her self-doubt","choices":[{"text":"Point to her youth","points":0},{"text":"Say he does not know her","points":0},{"text":"Offer to confront him","points":0}]},{"text":"Initial dating choice","choices":[{"text":"Offer to date","points":0,"unlocksRelationship":"temporary dating","skipsPrompt":true},{"text":"Stay silent","points":0,"unlocksPrompt":true}]},{"text":"Follow-up dating choice","conditionNote":"Only if Q3 option 2.","choices":[{"text":"Accept","points":0,"unlocksRelationship":"temporary dating"},{"text":"Question the decision","points":0,"choiceNote":"Non-boyfriend route; keeps later options open"}]}],"reviewNote":"Choose Q3 option 2 then Q4 option 2 to keep the normal route open. The other route is a temporary dating branch. Neither is a CP optimization choice."},
 {"id":"magician-1-2-dec15","arcana":"Magician","character":"Yosuke","rankFrom":1,"rankTo":2,"kind":"dialogue","source":"auditYosuke","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"His reputation","choices":[{"text":"Show sympathy","points":15},{"text":"Ask if he is boasting","points":0},{"text":"Ask why he is known","points":5}]}]},
 {"id":"magician-2-3-dec15","arcana":"Magician","character":"Yosuke","rankFrom":2,"rankTo":3,"kind":"dialogue","source":"auditYosuke","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Comparison to Teddie","choices":[{"text":"Say Teddie resembles him","points":0},{"text":"Compliment Teddie","points":5},{"text":"Joke about being hairier","points":15}]},{"text":"Unwanted messages","choices":[{"text":"Suggest blocking","points":0},{"text":"Suggest changing address","points":0},{"text":"Accept the situation","points":0}]}]},
 {"id":"fortune-1-2-dec15","arcana":"Fortune","character":"Naoto","rankFrom":1,"rankTo":2,"kind":"dialogue","source":"auditNaoto","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Dismisses the situation as a prank","choices":[{"text":"Question it","points":0},{"text":"Express concern","points":0},{"text":"Say it is no fun","points":5}]},{"text":"After the interruption","choices":[{"text":"Ask what happened","points":0},{"text":"Ask about going home","points":0},{"text":"Mention the theft","points":0}]},{"text":"Value of possessions","choices":[{"text":"Advise caution","points":5},{"text":"Question motive","points":0},{"text":"Recall the card","points":10}]}],"reviewNote":"Source order and base values from the Golden table; alternate guide recommendations may differ."},
 {"id":"fortune-2-3-dec15","arcana":"Fortune","character":"Naoto","rankFrom":2,"rankTo":3,"kind":"dialogue","source":"auditNaoto","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Sealed letter","choices":[{"text":"Suggest a challenge","points":10},{"text":"Suggest a love letter","points":0},{"text":"Recall the card","points":5}]},{"text":"Whether to read the letter","choices":[{"text":"Ask about reading","points":0},{"text":"Speculate on sender","points":0},{"text":"Ask what to do","points":0}]}]},
 {"id":"fortune-3-4-dec15","arcana":"Fortune","character":"Naoto","rankFrom":3,"rankTo":4,"kind":"dialogue","source":"auditNaoto","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Another card","choices":[{"text":"Suggest a love letter","points":0},{"text":"Speculate on sender","points":0},{"text":"Recognize the card","points":10}]},{"text":"Waste of time","choices":[{"text":"Agree","points":0},{"text":"Ask why uneasy","points":0},{"text":"Suggest avoiding a challenge","points":0}]},{"text":"Cannot ignore it","conditionNote":"Wiki lists two scored options; warns that an additional third option reverses the link.","choices":[{"text":"Wish luck","points":5},{"text":"Offer to help","points":10}]}],"reviewNote":"Avoid Q3 option 3 if it appears. Its precise wording/CP is not established in the table."},
 {"id":"devil-3-4-dec15","arcana":"Devil","character":"Sayoko","rankFrom":3,"rankTo":4,"kind":"dialogue","source":"auditSayoko","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Question about your work","choices":[{"text":"Explain part-time work","points":0},{"text":"Mention school","points":0}]},{"text":"Departure","choices":[{"text":"Ask the reason for visiting","points":0},{"text":"Ask about clothing","points":0},{"text":"Suggest meeting again","points":0}]},{"text":"Request not to ask","choices":[{"text":"Agree","points":5},{"text":"Prefer not to know","points":5},{"text":"Say you cannot stay","points":5}]},{"text":"Patients","choices":[{"text":"Accept reality","points":0},{"text":"Value recovery","points":0},{"text":"Suggest a different job","points":0}]}]},
 {"id":"strength-3-4-dec15-soccer","arcana":"Strength","character":"Daisuke","rankFrom":3,"rankTo":4,"kind":"dialogue","source":"auditDaisuke","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"His opinion about dating","choices":[{"text":"Agree","points":5},{"text":"Disagree","points":0},{"text":"Call out his boasting","points":0}]}],"branch":"soccer","branchLabel":"Soccer club"},
 {"id":"death-2-3-dec15","arcana":"Death","character":"Hisano","rankFrom":2,"rankTo":3,"kind":"dialogue","source":"auditHisano","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"River memories","choices":[{"text":"Ask about memories","points":15},{"text":"Ask about the river","points":15}]},{"text":"Past happiness","choices":[{"text":"Express envy","points":15},{"text":"Ask about now","points":5}]},{"text":"Her self-judgment","choices":[{"text":"Disagree","points":15},{"text":"Option 2","points":15}]}],"reviewNote":"Meeting-based progression: CP choices do not determine rank-up.","meetingBased":true},
 {"id":"death-3-4-dec15","arcana":"Death","character":"Hisano","rankFrom":3,"rankTo":4,"kind":"dialogue","source":"auditHisano","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Memorial visit","choices":[{"text":"Ask about the term","points":5},{"text":"Express sympathy","points":5},{"text":"Encourage her","points":5}]},{"text":"Her view of death","choices":[{"text":"Agree","points":0},{"text":"Disagree","points":0},{"text":"Option 3","points":0}]},{"text":"Final question","choices":[{"text":"Option 1","points":0},{"text":"Option 2","points":0}]}],"reviewNote":"Meeting-based progression: CP choices do not determine rank-up.","meetingBased":true},
 {"id":"death-4-5-dec15","arcana":"Death","character":"Hisano","rankFrom":4,"rankTo":5,"kind":"dialogue","source":"auditHisano","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Whether her stories bore you","choices":[{"text":"Express interest","points":15},{"text":"Say you have time","points":15}]},{"text":"Topic about yourself","choices":[{"text":"School","points":15},{"text":"City","points":0},{"text":"Dating","points":15}]},{"text":"Final question","choices":[{"text":"Option 1","points":0},{"text":"Option 2","points":0},{"text":"Option 3","points":0}]}],"reviewNote":"Meeting-based progression: CP choices do not determine rank-up.","meetingBased":true},
 {"id":"death-5-6-dec15","arcana":"Death","character":"Hisano","rankFrom":5,"rankTo":6,"kind":"dialogue","source":"auditHisano","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Understanding indecision","choices":[{"text":"Understand","points":15},{"text":"Do not understand","points":15}]},{"text":"Letters","choices":[{"text":"Ask about content","points":0},{"text":"Comment on inconvenience","points":5}]}],"reviewNote":"Meeting-based progression: CP choices do not determine rank-up.","meetingBased":true},
 {"id":"death-6-7-dec15","arcana":"Death","character":"Hisano","rankFrom":6,"rankTo":7,"kind":"dialogue","source":"auditHisano","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"What to do with the letters","choices":[{"text":"Read","points":0},{"text":"Wait","points":0}]},{"text":"Her feelings","choices":[{"text":"Ask what she means","points":0},{"text":"Ask about her feelings","points":0}]},{"text":"Reaction to her account","choices":[{"text":"Describe it as cruel","points":0},{"text":"Express sympathy","points":0},{"text":"Stay silent","points":0}]}],"reviewNote":"Before this rank, obtain the first set of letters from Daidara. Any dialogue answer allows progression once the requirement is met.","meetingBased":true},
 {"id":"death-7-8-dec15","arcana":"Death","character":"Hisano","rankFrom":7,"rankTo":8,"kind":"dialogue","source":"auditHisano","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Acceptance","choices":[{"text":"Encourage patience","points":15},{"text":"Encourage perseverance","points":15}]}],"reviewNote":"Before this rank, obtain the second set of letters from Daidara. Any dialogue answer allows progression once the requirement is met.","meetingBased":true},
 {"id":"death-8-9-dec15","arcana":"Death","character":"Hisano","rankFrom":8,"rankTo":9,"kind":"dialogue","source":"auditHisano","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Understanding her feelings","choices":[{"text":"Relate","points":15},{"text":"Describe as selfish","points":15},{"text":"Say you do not understand","points":15}]},{"text":"Whether it is too late","choices":[{"text":"Agree","points":15},{"text":"Disagree","points":15}]}],"reviewNote":"Meeting-based progression: CP choices do not determine rank-up.","meetingBased":true},
 {"id":"death-9-10-dec15","arcana":"Death","character":"Hisano","rankFrom":9,"rankTo":10,"kind":"dialogue","source":"auditHisano","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Her decision","choices":[{"text":"Ask about the request","points":15},{"text":"Ask about her husband","points":15}]},{"text":"Her story","choices":[{"text":"Ask if it has ended","points":0},{"text":"Promise to treasure it","points":0}]},{"text":"Whether you love someone","choices":[{"text":"Yes","points":0},{"text":"No","points":0},{"text":"Unsure","points":0}]}],"reviewNote":"Meeting-based progression: CP choices do not determine rank-up.","meetingBased":true},
 {"id":"aeon-1-2-dec15","arcana":"Aeon","character":"Marie","rankFrom":1,"rankTo":2,"kind":"dialogue","source":"auditMarie","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Introducing Marie","choices":[{"text":"Acquaintance","points":0},{"text":"Friend","points":0},{"text":"Name","points":0}]},{"text":"Television","choices":[{"text":"Tease about wanting one","points":0},{"text":"Question access","points":0},{"text":"Ask about the program","points":0}]},{"text":"Her past","choices":[{"text":"Reassure","points":0},{"text":"Ask about memory","points":0}]},{"text":"Her name","choices":[{"text":"Sympathize","points":0},{"text":"Express surprise","points":0},{"text":"Ask about memory","points":0}]},{"text":"Familiar town","choices":[{"text":"Ask about residence","points":0},{"text":"Ask what else she remembers","points":0}]}]},
 {"id":"aeon-4-5-dec15","arcana":"Aeon","character":"Marie","rankFrom":4,"rankTo":5,"kind":"dialogue","source":"auditMarie","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Comment about age","choices":[{"text":"Understand","points":0},{"text":"Disagree","points":0}]},{"text":"Margaret's description","choices":[{"text":"Qualify","points":0},{"text":"Agree","points":0}]},{"text":"Word choice","choices":[{"text":"Mispronunciation","points":0},{"text":"Correction","points":0}]},{"text":"Her aspiration","choices":[{"text":"Option 1","points":0},{"text":"Option 2","points":0},{"text":"Option 3","points":0}]}],"unlockAfter":"2011-07-24","unlockType":"time-gate","reviewNote":"Guidebook-derived date gate; a separate intermediate visit is required before the following rank."},
 {"id":"aeon-5-6-dec15","arcana":"Aeon","character":"Marie","rankFrom":5,"rankTo":6,"kind":"dialogue","source":"auditMarie","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"What to do about memory","choices":[{"text":"Look for clues","points":0},{"text":"Unsure","points":0},{"text":"Suggest meditation","points":0}]},{"text":"Object clue","choices":[{"text":"Identify material","points":15},{"text":"Ask where sold","points":15}]},{"text":"Potential shop","choices":[{"text":"Textiles","points":0},{"text":"Tofu","points":0},{"text":"Junes","points":0}]},{"text":"Question about a date","choices":[{"text":"Deny","points":0},{"text":"Explain business","points":0},{"text":"Agree","points":0}]},{"text":"Request for help","choices":[{"text":"Ask if possible","points":0},{"text":"Welcome any help","points":0}]},{"text":"Her reaction","choices":[{"text":"Ask about memory","points":0},{"text":"Ask about discomfort","points":0}]}],"reviewNote":"Guidebook-derived base table lists both Q2 options as +15; other guides use different recommendation/threshold conventions."},
 {"id":"aeon-6-7-dec15","arcana":"Aeon","character":"Marie","rankFrom":6,"rankTo":7,"kind":"dialogue","source":"auditMarie","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Shopkeeper's assessment","choices":[{"text":"Age","points":0},{"text":"Unusual object","points":0}]},{"text":"Why collect such things","choices":[{"text":"Art","points":15},{"text":"Antiques","points":15}]},{"text":"Who might know","choices":[{"text":"Daidara","points":0},{"text":"Shiroku","points":0},{"text":"Aiya","points":0}]},{"text":"Unexpected comment","choices":[{"text":"Deny","points":0},{"text":"Ask in return","points":0}]},{"text":"Why you are there","choices":[{"text":"Question shopping","points":0},{"text":"Explain research","points":0}]},{"text":"Object inquiry","choices":[{"text":"Ask to learn","points":0},{"text":"Ask what is known","points":0}]},{"text":"Her discomfort","choices":[{"text":"Check on her","points":0},{"text":"Advise rest","points":0},{"text":"Ask about memory","points":0}]},{"text":"Fleeting recollection","choices":[{"text":"Calm down","points":0},{"text":"Try again","points":0},{"text":"Take it easy","points":0}]}],"reviewNote":"The wiki gives Q2 both +15; other guide recommendations differ. Keep the tables separate."},
 {"id":"aeon-7-8-dec15","arcana":"Aeon","character":"Marie","rankFrom":7,"rankTo":8,"kind":"dialogue","source":"auditMarie","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Her discomfort","choices":[{"text":"Ask about pain","points":0},{"text":"Ask about the object","points":0}]},{"text":"Whether to continue searching","choices":[{"text":"Encourage","points":0},{"text":"Question giving up","points":0},{"text":"Criticize","points":0}]}]},
 {"id":"aeon-8-9-dec15","arcana":"Aeon","character":"Marie","rankFrom":8,"rankTo":9,"kind":"dialogue","source":"auditMarie","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Remembering an outing","choices":[{"text":"Acknowledge memory","points":0},{"text":"Express surprise","points":0},{"text":"Name it a memory","points":0}]},{"text":"Making more memories","choices":[{"text":"Offer help","points":15},{"text":"Leave it to her","points":15},{"text":"Encourage remembering","points":15}]},{"text":"Reason for helping","choices":[{"text":"Romantic response","points":0,"unlocksPrompt":true,"choiceNote":"Opens Q4; romance path"},{"text":"Friendship response","points":0,"choiceNote":"Friendship path"}]},{"text":"Follow-up relationship choice","conditionNote":"Only after Q3 option 1.","choices":[{"text":"Hug","points":0,"unlocksRelationship":"romance"},{"text":"Do not hug","points":0}]}],"reviewNote":"A required intermediate visit occurs before the next rank. Do not choose relationship options for points alone."},
 {"id":"aeon-9-10-dec15-friendship","arcana":"Aeon","character":"Marie","rankFrom":9,"rankTo":10,"kind":"dialogue","source":"auditMarie","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Her gratitude","choices":[{"text":"Tease about thanks","points":15},{"text":"Say it was fun","points":15}]}],"routeVariant":"friendship","branchLabel":"Friendship route","reviewNote":"A separate required visit precedes this rank."},
 {"id":"aeon-9-10-dec15-romance","arcana":"Aeon","character":"Marie","rankFrom":9,"rankTo":10,"kind":"dialogue","source":"auditMarie","confidence":"single_source","pointUnit":"CP","audit20261215":true,"reviewedGateMapping":true,"wordingStyle":"summarized","prompts":[{"text":"Looking around the room","choices":[{"text":"Ask what is wrong","points":10},{"text":"Ask if bored","points":10},{"text":"Ask her not to look around","points":15}]},{"text":"Her gratitude","choices":[{"text":"Tease about thanks","points":15},{"text":"Say it was fun","points":15}]}],"routeVariant":"romance","branchLabel":"Romance route","reviewNote":"First-prompt CP differs in other guide evidence; these are the wiki base values."},
 {"id":"justice-1-2","arcana":"Justice","character":"Nanako","rankFrom":1,"rankTo":2,"kind":"dialogue","source":"megatenwikiNanako","sourceAlso":["arcanafuse"],"confidence":"single_source","pointUnit":"CP","nextRankPoints":15,"reviewedGateMapping":true,"reviewNote":"For the highest total, take the optional third prompt: Q1 option 2 → Q2 option 2 → Q3 option 3. That route earns 25 base CP; answering Q2 option 1 ends the question sequence with 20 base CP.","prompts":[{"text":"Q1 · She hesitates before asking something","choices":[{"text":"Ask what's wrong","points":5},{"text":"Go ahead and ask","points":10}]},{"text":"Q2 · Only child?","routeBestIndex":1,"choices":[{"text":"Yes — skips Q3","points":10,"skipsPrompt":"justice-1-2-q3"},{"text":"Nope — opens Q3","points":0,"unlocksPrompt":"justice-1-2-q3"}]},{"id":"justice-1-2-q3","text":"Q3 · Younger sister?","conditionNote":"Only appears after choosing option 2 in Q2.","choices":[{"text":"Say you do","points":0},{"text":"Say you don't","points":10},{"text":"I have you","points":15}]}]},
 {id:'priestess-3-4',arcana:'Priestess',character:'Yukiko',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'For some reason, an unusually pungent smell hangs in the air...',choices:[{text:"Let's Eat!",points:15,requires:{stat:'Courage',rank:3}},{text:"My stomach's kinda...",points:5},{text:'Did you taste it?',points:5}]},
  {text:'Yukiko looks sad...',choices:[{text:"There's always next time",points:10},{text:"This won't cut it",points:0},{text:'Can I toss this?',points:0}]},
  {text:"Umm... I'm sorry to drag you around...",choices:[{text:"It's okay",points:5},{text:"I'm having fun",points:10},{text:"Just don't feed me again",points:5}]}
 ]},
 {id:'hierophant-3-4',arcana:'Hierophant',character:'Dojima',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',sourceAlso:['rpgsite'],pointUnit:'CP',gate:{stat:'Expression',rank:3},prompts:[
  {text:"All we've got is instant, though. How do you take it?",choices:[{text:'Black',points:10},{text:'With cream',points:15},{text:'Cream and sugar',points:10},{text:'Surprise me',points:15}]},
  {text:"Go watch TV with Nanako. I'll bring it to you when it's ready.",choices:[{text:"You don't have to do that",points:10},{text:'Thank you',points:5}]}
 ]},
 {id:'chariot-2-3',arcana:'Chariot',character:'Chie',rankFrom:2,rankTo:3,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'But me, I totally lose it... Kinda funny, huh?',choices:[{text:"It's cute",points:15,requires:{stat:'Courage',rank:3}},{text:"It's very feminine",points:10},{text:"It's hilarious",points:5}]}
 ]},
 {id:'strength-3-4-basketball',arcana:'Strength',character:'Kou',branch:'basketball',branchLabel:'Basketball club',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'Just the other day I was greeting people at one of those high society gatherings. Can you imagine? Me, at one of those things?',choices:[{text:"It's hard to imagine",points:5},{text:'I can see that',points:5}]},
  {text:'Kou tries to sound cheerful...',choices:[{text:"That's good for you",points:5},{text:'Cheer up, man',points:5},{text:'......',points:0}]}
 ]},
 {id:'temperance-2-3',arcana:'Temperance',character:'Eri',rankFrom:2,rankTo:3,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'I guess he wants to see his father.',choices:[{text:'Probably',points:5},{text:"I don't know",points:5}]},
  {text:"*sigh* He's so inconsiderate...",choices:[{text:'Do you love Yuuta?',points:0},{text:'Do you love your husband?',points:0}]}
 ]},
 {id:'sun-3-4-music',arcana:'Sun',character:'Ayane',branch:'music',branchLabel:'Music club',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:"Shoot... I still can't play the part I was messing up last time.",choices:[{text:'Can you practice at home?',points:0},{text:'Can it wait until tomorrow?',points:0},{text:"Why don't you give up?",points:15,requires:{stat:'Courage',rank:3}}]},
  {text:"It'd be nice to be able to play outside, but I'd embarrass myself if I went alone...",choices:[{text:'Outside?',points:0,statGains:['Expression']},{text:'Want me to help out?',points:10,statGains:['Understanding','Expression']},{text:'Alright, follow me!',points:15,requires:{stat:'Courage',rank:3},statGains:['Expression']}]},
  {text:"Oh... I'm distracting you from your own practice, aren't I...",choices:[{text:'Yep.',points:0},{text:"No, you're not.",points:10,requires:{stat:'Understanding',rank:3}},{text:'Just hang in there',points:5,statGains:['Diligence']}],sceneStatGain:'Expression'}
 ]},
 {id:'jester-2-3',arcana:'Jester',character:'Adachi',rankFrom:2,rankTo:3,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:'Oh, uh, sorry for using you like that. You were a big help.',choices:[{text:"Why don't you come over for real?",points:5},{text:"You shouldn't lie to her",points:0}]},
  {text:"But Dojima-san's still at work, right? Does that mean it'll be just us? Isn't that weird?",choices:[{text:"I'm a good cook",points:10},{text:'Nanako will be happy',points:5}]},
  {text:'When I was in high school, I never gave cooking a single thought.',choices:[{text:'What did you do instead?',points:0},{text:'What kind of student were you?',points:0},{text:'I was a big...kelp?',points:0}]},
  {text:'But that works out when you\'re a student.',choices:[{text:'Is having a job hard?',points:0},{text:"You don't enjoy yourself now?",points:0}]}
 ]},
 {id:'magician-4-5',arcana:'Magician',character:'Yosuke',rankFrom:4,rankTo:5,kind:'dialogue',source:'gamefaqs',sourceAlso:['megatenwiki'],confidence:'single_source',pointUnit:'CP',prompts:[
  {text:'So...? You keep the goods under your futon?',choices:[{text:'Of Course',points:15},{text:'Huh?',points:10},{text:"What, don't you",points:5}]},
  {text:'So, you ever invited a girl in here?',choices:[{text:'I have',points:5},{text:"I haven't",points:5},{text:'I will soon',points:15}]}
 ]},
 {id:'priestess-4-5',arcana:'Priestess',character:'Yukiko',rankFrom:4,rankTo:5,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',prompts:[
  {text:'Then the furniture department. I want to look at the desks. Those and the lamps...',choices:[{text:"What's all this for?",points:5},{text:'Can you carry all that?',points:0}]},
  {text:'Those people are from some TV station. They wanted to cover the Amagi Inn...',choices:[{text:'Sounds good to me',points:0},{text:'You said no?',points:0}]},
  {text:"...I'd feel better about leaving.",choices:[{text:'Are you serious?',points:0},{text:"That's selfish",points:0}]}
 ]},
 {id:'hierophant-4-5',arcana:'Hierophant',character:'Dojima',rankFrom:4,rankTo:5,kind:'dialogue',source:'gamefaqs',sourceAlso:['rpgsite'],confidence:'single_source',pointUnit:'CP',gate:{stat:'Expression',rank:4},prompts:[
  {text:"Oh... Sorry, I wasn't talking about you.",choices:[{text:'Looking for something?',points:0},{text:'Can I help?',points:10},{text:'Working at home?',points:5}]},
  {text:"It's late. Go to sleep.",choices:[{text:'Are you okay?',points:10},{text:'What was that about?',points:5},{text:'But Nanako',points:10}]}
 ]},
 {id:'justice-3-4',arcana:'Justice',character:'Nanako',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',prompts:[
  {text:'Nanako is nodding her head cheerfully.',choices:[{text:'Why all these questions?',points:0},{text:'Is there anything else?',points:10}]},
  {text:'What happens to a person... when they die?',choices:[{text:'They disappear',points:0},{text:'They go to heaven',points:15},{text:"I don't know",points:5}]},
  {text:'Why do bad people do bad things?',choices:[{text:'They have no choice',points:0},{text:'Because they enjoy it',points:0},{text:"I don't know",points:5}]},
  {text:"Are bad people more important to Dad than I am?",choices:[{text:"That's not true",points:0},{text:"He's protecting everyone",points:0},{text:"He's protecting you",points:5}]}
 ]},
 {id:'strength-4-5-basketball',arcana:'Strength',character:'Kou',branch:'basketball',branchLabel:'Basketball club',rankFrom:4,rankTo:5,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',prompts:[
  {text:'Hey. Practice over already?',choices:[{text:"It's been over for hours",points:0},{text:"You've got some nerve",points:5},{text:'Something Wrong',points:5}]},
  {text:"But me, I'm feeling like I've sunk to the bottom of the ocean.",choices:[{text:'Get a grip, man',points:0},{text:'You just need a rest',points:5},{text:"Let's do something fun",points:5}]}
 ]},
 {id:'temperance-3-4',arcana:'Temperance',character:'Eri',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',prompts:[
  {text:"I should have known better than to try. We’re not related, so there’s nothing I can do about it…",choices:[{text:"So, Yuuta can't love you...",points:0},{text:"So, you can't love Yuuta?",points:0}]},
  {text:"Doesn't that make you feel better? Isn't that a wonderful idea?",choices:[{text:"You're right...",points:15},{text:"It's a boring idea",points:0},{text:"It's not a good idea",points:0}]},
  {text:'Honestly, though... I just want to go back to the city.',choices:[{text:"Why don't you go back?",points:0},{text:"Why don't you take Yuuta?",points:0},{text:'Just let it go',points:5}]},
  {text:"Please, don't tell Yuu-kun... Or the other mothers.",choices:[{text:"I won't",points:0},{text:'Why would I?',points:0}]}
 ]},
 {id:'sun-4-5-music',arcana:'Sun',character:'Ayane',branch:'music',branchLabel:'Music club',rankFrom:4,rankTo:5,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',classificationNote:'The scene-level “Talk to her” / “Leave her alone” choice is non-point progression, so it is intentionally excluded. This record contains the subsequent CP-bearing dialogue only.',prompts:[
  {text:"I can't... I can't do it...",choices:[{text:"Don't worry, you can do it",points:5,statGains:['Expression']},{text:'But who else is there?',points:0,statGains:['Courage']},{text:"It's okay to mess up",points:15,requires:{stat:'Understanding',rank:3}}]}
 ]},
 {id:'jester-3-4',arcana:'Jester',character:'Adachi',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',prompts:[
  {text:'I bet Dojima-san tells you all the time what a great help you are!',choices:[{text:'Yeah, he does',points:0},{text:'No',points:5}]},
  {text:"Wow! you're the best, Adachi-san!",choices:[{text:'That was a surprise',points:15},{text:'You like magic tricks?',points:10}]}
 ]},

 {id:'magician-5-6',arcana:'Magician',character:'Yosuke',rankFrom:5,rankTo:6,kind:'dialogue',source:'gamefaqs',sourceAlso:['megatenwiki'],confidence:'single_source',pointUnit:'CP',prompts:[
  {text:"But hey, I'm glad you were there! Thanks.",choices:[{text:'No problem',points:15},{text:'Tell me next time!',points:5},{text:'It was fun',points:10}]},
  {text:"So... there's no need to bother with outsiders.",choices:[{text:"You're right",points:10},{text:"Man, you're mature",points:15},{text:'No need to hold back',points:5}]}
 ]},
 {"id":"justice-4-5","arcana":"Justice","character":"Nanako","rankFrom":4,"rankTo":5,"kind":"dialogue","source":"megatenwikiNanako","sourceAlso":["arcanafuse"],"confidence":"single_source","pointUnit":"CP","nextRankPoints":50,"reviewedGateMapping":true,"reviewNote":"All three prompts are from this rank-up. Expression 5 is required for the following rank, not this one. Choice wording is summarized; option order follows the Golden table.","prompts":[{"text":"Q1 · Meaning of being real family","choices":[{"text":"Blood relationship","points":0},{"text":"Someone you love","points":15},{"text":"Someone always with you","points":10}]},{"text":"Q2 · Her concern about her father","choices":[{"text":"Did he say that?","points":15},{"text":"Deny it","points":0},{"text":"Remind her she has you","points":5}]},{"text":"Q3 · What should you do?","choices":[{"text":"Talk with her","points":10},{"text":"Put her to bed","points":0},{"text":"Listen to her talk","points":15,"requires":{"stat":"Understanding","rank":3}}]}]},
 {id:'jester-4-5',arcana:'Jester',character:'Adachi',rankFrom:4,rankTo:5,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',prompts:[
  {text:"Don't worry about that. We have to be efficient here.",choices:[{text:"You're right",points:15},{text:"She won't learn anything that way",points:0},{text:"Is that how you do your job, too?",points:0}]},
  {text:"What about you? Don't you have anything you want me to draw a flower on?",choices:[{text:'Nope, nothing',points:0},{text:"I don't want one",points:0}]},
  {text:"Eeesh. That's certainly going to put a damper on her choices.",choices:[{text:'What do you mean?',points:0},{text:'You take that back',points:0}]}
 ]},
 {id:'fool-3-4',arcana:'Fool',character:'Investigation team',rankFrom:3,rankTo:4,kind:'story',status:'story',note:'This link advances through story progression. No selectable dialogue-answer sequence is indexed here.'},
 {id:'magician-3-4',arcana:'Magician',character:'Yosuke',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',pointUnit:'CP',prompts:[
  {text:"Phew, I'm beat... I am not the complaints department...",choices:[{text:'That must be hard',points:5},{text:"Don't strain yourself",points:5},{text:"You're incredible",points:10}]},
  {text:'I have to do what I can...',choices:[{text:"That's the spirit!",points:5},{text:"Don't get too excited",points:0},{text:'What can you do',points:0}]}
 ]},
 {id:'justice-2-3',arcana:'Justice',character:'Nanako',rankFrom:2,rankTo:3,kind:'dialogue',status:'disputed',source:'gamefaqs',sourceAlso:['arcanafuse'],pointUnit:'CP',gateDisputed:'GameFAQs lists Expression 3 alongside this rank event. ArcanaFuse places the Expression 3 start gate at Rank 4. The exact scene-level gate is disputed; check the in-game rank-up prompt rather than treating it as certain.',prompts:[
  {text:"Dad'll be disappointed.",choices:[{text:"I'll go buy some",points:15},{text:"Let's go buy some together",points:15},{text:"He'll live",points:0}]},
  {text:'Nanako looks sad...',choices:[{text:'I am sorry',points:0},{text:'Hear her out',points:0,requires:{stat:'Expression',rank:3}},{text:"It's not Nanako's fault",points:15,requires:{stat:'Courage',rank:3}}]}
 ]},
 {id:'hermit-2-3',arcana:'Hermit',character:'Fox',rankFrom:2,rankTo:3,kind:'quest',status:'quest',note:'Quest-based progression through shrine requests. Use the accepted-quest tracker; reporting a completed request consumes a time slot. No dialogue-answer list is applicable.'},
 {id:'aeon-4-5',arcana:'Aeon',character:'Marie',rankFrom:4,rankTo:5,kind:'dialogue',source:'megatenwikiMarie',confidence:'single_source',pointUnit:'CP',nextRankPoints:15,matchingArcanaMultiplier:1.51,unlockAfter:'2011-07-24',unlockType:'time-gate',sourceNote:'P4G Gameplay: Marie. Aeon Rank 5 requires 15 points and the event is time-gated until July 24. All four prompts and ten selectable responses are retained, including the source’s summer wording variation. The time gate is separate from the CP threshold.' ,prompts:[{text:'You don\'t get tired of it?',choices:[{text:'It\'s fun.',points:10},{text:'It\'s pretty much my duty.',points:5},{text:'I skip it sometimes.',points:0}]},{text:'What are you guys doing? Out on a stroll?',choices:[{text:'I\'m showing her the school.',points:0},{text:'Come with us.',points:0}]},{text:'...I don\'t get it. Do Green and Red do that, too? (during summer, the source says green and black)',choices:[{text:'Of course.',points:0},{text:'You spend youth with everyone.',points:0}]},{text:'Face yourself...',choices:[{text:'Let it go.',points:0},{text:'Let\'s spend our youths.',points:0},{text:'Wondering about your \'true self\'?',points:0}]}]}

 ,
 {id:'lovers-1-2',arcana:'Lovers',character:'Rise',rankFrom:1,rankTo:2,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',candidateDate:'2011-08-07',nextRankPoints:10,matchingArcanaMultiplier:1.51,prompts:[
  {text:"But it's a little embarrassing to show up alone, you know?",choices:[{text:'Why?',points:5},{text:"So you don't eat out?",points:5},{text:'Just order a takeout',points:10}]}
 ],note:'August 7 is the route-specific candidate date in the XBSX Social Activities Breakdown; daytime Lovers availability is Fri/Sat/Sun and is not rainy-day or investigation-proof.'},
 {id:'lovers-2-3',arcana:'Lovers',character:'Rise',rankFrom:2,rankTo:3,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',candidateDate:'2011-08-09',nextRankPoints:20,matchingArcanaMultiplier:1.51,availabilityConflict:true,prompts:[
  {text:"It'll take time to get back, so let's walk around quick!",choices:[{text:'You come here often?',points:10},{text:"Can't you shop in Inaba...?",points:5},{text:"What are you looking for?",points:15}]}
 ],note:'The XBSX Social Activities Breakdown lists August 9, but the same guide says Lovers is normally available Friday/Saturday/Sunday. Treat the date as a schedule conflict/candidate, not guaranteed availability; verify in-game.'},
 {id:'lovers-3-4',arcana:'Lovers',character:'Rise',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',candidateDate:'2011-08-13',nextRankPoints:30,matchingArcanaMultiplier:1.51,prompts:[
  {text:'Rise is worried...',choices:[{text:'Yell',points:0},{text:'Call the Police',points:5},{text:'Grab her hand and run',points:15}]},
  {text:'Rise is desperate...',choices:[{text:'Go along with her',points:15},{text:'Deny it',points:0}]},
  {text:"I'm sorry... Lying about marrying you and all...",choices:[{text:"I don't mind",points:15},{text:'Lying is wrong',points:0},{text:'It... it was a lie?',points:10}]}
 ],note:'Base CP values; matching Lovers Persona multiplier is 1.51x per source guide.'},
 {id:'lovers-4-5',arcana:'Lovers',character:'Rise',rankFrom:4,rankTo:5,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',candidateDate:'2011-08-26',nextRankPoints:30,matchingArcanaMultiplier:1.51,prompts:[
  {text:"Senpai, have you ever thought that you're pushing yourself too far, or that you were just acting...?",choices:[{text:'All the time',points:15},{text:'Sometimes...',points:5},{text:'Not really',points:5}]},
  {text:"You're with me right now because I am Risette, yeah?",choices:[{text:"That's right",points:0},{text:'No',points:5},{text:"I don't know",points:15}]}
 ]},
 {id:'lovers-5-6',arcana:'Lovers',character:'Rise',rankFrom:5,rankTo:6,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',candidateDate:'2011-08-28',nextRankPoints:30,matchingArcanaMultiplier:1.51,prompts:[
  {text:'A fan letter came, you see...',choices:[{text:'Give it to her yourself',points:0},{text:'Does she even need them',points:0},{text:'Why so interested in her?',points:0}]},
  {text:'To think I trusted him... I feel betrayed!',choices:[{text:"That's not nice",points:0},{text:"He's worried about you",points:0},{text:"You're really quitting",points:0}]},
  {text:"I gave up on being Risette. I can't meet her expectations...",choices:[{text:'Having second thoughts?',points:5},{text:'This was your decision',points:0},{text:"She'll understand",points:5,requires:{stat:'Understanding',rank:5}}]},
  {text:"Doesn't that sound fun? H-How about it? Haha...ha...",choices:[{text:'Sounds great',points:5},{text:"If you're serious...",points:15},{text:"I can't decide that now",points:0}]}
 ],note:'The rank-up answer list is the same regardless of the later relationship route; route-specific choices begin in later ranks.'},
 {id:'emperor-3-4',arcana:'Emperor',character:'Kanji',rankFrom:3,rankTo:4,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',candidateDate:'2011-08-24',nextRankPoints:20,matchingArcanaMultiplier:1.51,prompts:[
  {text:'Uhh... When you met Ma at the Hospital... She say anything about me?',choices:[{text:'Plenty',points:10},{text:'Nothing in particular',points:5},{text:'I forgot',points:0}]},
  {text:"Oh, uhh... I'm gonna go now.",choices:[{text:"Violence isn't the answer",points:5},{text:"I'll go with you",points:15}]},
  {text:"Oh... Anyways, sorry 'bout dragging you into this...",choices:[{text:"Too bad that you didn't find it",points:0},{text:'That was boring',points:0},{text:"You're giving him a new one?",points:5}]}
 ]},
 {id:'justice-6-7',arcana:'Justice',character:'Nanako',rankFrom:6,rankTo:7,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',candidateDate:'2011-08-11',nextRankPoints:25,matchingArcanaMultiplier:1.51,prompts:[
  {text:"What's gotten into her...?",choices:[{text:"Let's go look for her",points:0,sideEffect:'Hierophant +10 CP'},{text:"Let's leave her alone",points:0}]},
  {text:"She'll listen to you...",choices:[{text:"That's not true",points:0},{text:'Why',points:0},{text:'Okay',points:0}]},
  {text:'Big bro...',choices:[{text:"Why'd you come here?",points:0},{text:"Let's go home",points:15},{text:"Your dad's worried",points:0}]},
  {text:"Is he going to throw me away, too...?",choices:[{text:"He hasn't forgotten you",points:0},{text:"He won't abandon you",points:0},{text:"Don't worry",points:0}]}
 ],note:'Candidate date is from the XBSX Social Activities Breakdown. The rank-up prompt contains a side reward to Hierophant on the first response; that is not a Justice CP value.'},
 {id:'death-1-2',arcana:'Death',character:'Hisano',rankFrom:1,rankTo:2,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',candidateDate:'2011-08-14',nextRankPoints:0,matchingArcanaMultiplier:1.51,prerequisites:['Devil rank 4'],prompts:[
  {text:'Haha, he was a handsome man.',choices:[{text:'Who are you talking about?',points:15},{text:"So he didn't look like me?",points:15},{text:'Stop staring at me',points:15}]},
  {text:'Do I look like Death to you?',choices:[{text:'Yes, you do',points:0},{text:"No, you don't",points:0},{text:'This is stupid',points:0}]}
 ],note:'Death link unlock requires Devil rank 4. The guide lists Death as Sunday availability, with Mon–Sat holiday availability; August 14 is a Sunday.'},
 {id:'temperance-6-7',arcana:'Temperance',character:'Eri',rankFrom:6,rankTo:7,kind:'dialogue',source:'gamefaqs',confidence:'single_source',pointUnit:'CP',candidateDate:'2011-08-01',nextRankPoints:30,matchingArcanaMultiplier:1.51,prompts:[
  {text:'You told her I liked Phoenix Ranger Featherman R, huh?',choices:[{text:'I might have',points:0},{text:"I didn't",points:0},{text:'Tell who?',points:0}]},
  {text:'I-In return for her gift!?',choices:[{text:'Anything would',points:0},{text:'Just be a good boy',points:0},{text:'Think of it yourself',points:0}]},
  {text:"I wonder if he's afraid of me.",choices:[{text:'Maybe',points:0},{text:"He's not afraid of you",points:5},{text:"You're both afraid",points:10}]},
  {text:'He must hate the fact I\'m here.',choices:[{text:"You can't help it.",points:0},{text:"That's not true",points:10}]}
 ],note:'Temperance unlock requires accepting the Daycare Job and working three separate occasions. The candidate date comes from the XBSX route schedule.'},
 {id:'star-3-4',arcana:'Star',character:'Teddie',rankFrom:3,rankTo:4,kind:'story',status:'automatic-dungeon-clear',candidateDate:'2011-08-02',trigger:{type:'dungeon-clear',dungeon:'Void Quest'},note:'Automatic story progression on clearing dungeon 4; no selectable CP-answer sequence applies. Do not treat this as optional hangout dialogue.'},
 {id:'magician-6-7',arcana:'Magician',character:'Yosuke',rankFrom:6,rankTo:7,kind:'dialogue',source:'megatenwiki',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,sourceNote:'P4G Gameplay table explicitly labels Base Points. Rank-level threshold is 30 points. The first prompt has option-level Understanding 3 and Expression 3 gates; both gated options are 0 CP. All three second-prompt choices tie at +15 CP.',prompts:[
  {text:'They started to badmouth Saki-senpai...',choices:[{text:'Shut up!',points:0},{text:'Calm down, man...',points:0,requires:{stat:'Understanding',rank:3}},{text:'I feel bad for Saki-senpai.',points:0,requires:{stat:'Expression',rank:3}}]},
  {text:"I just blurted out a buncha crap, huh?",choices:[{text:'You were just upset',points:15,unlocksPrompt:'magician-7-8-conditional-3'},{text:'Feel better now?',points:15},{text:'I know how it is.',points:15}]}
 ]},
 {id:'magician-7-8',arcana:'Magician',character:'Yosuke',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwiki',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,sourceNote:'P4G Gameplay table lists all responses in the main Rank 8 scene. The third prompt appears only if “You were just upset” was selected in the preceding Rank 7 event. All listed choices are 0 CP.',prompts:[
  {text:'But then...',choices:[{text:'She dumped you?',points:0},{text:'She died?',points:0}]},
  {text:"I'm sorry... Saki-senpai. I'm sorry... Protagonist.",choices:[{text:'Just take it slow.',points:0},{text:'I understand...',points:0},{text:"Don't apologize.",points:0}]},
  {id:'magician-7-8-conditional-3',text:'Conditional prompt: appears only after choosing “You were just upset” in the previous Rank 7 event.',condition:{type:'previous-answer',recordId:'magician-6-7',promptIndex:1,choiceText:'You were just upset'},choices:[{text:'Pat his head',points:0},{text:'Hug him',points:0},{text:'Leave him be',points:0}]}
 ]},
 {id:'magician-8-9',arcana:'Magician',character:'Yosuke',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwiki',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,sourceNote:'P4G Gameplay table explicitly labels Base Points. No option-level stat gate is listed for this transition; do not interpret that as proof that no unlisted gate exists.',prompts:[
  {text:'Yosuke is smiling sadly...',choices:[{text:'Cheer up.',points:5},{text:'Still sad about Saki-senpai?',points:0},{text:'Be a man. Stand up straight.',points:0}]},
  {text:"Just being born, living your life... Before you know it, you're already special to someone.",choices:[{text:"You're right.",points:15},{text:"That's not true.",points:10},{text:"I don't get it.",points:10}]}
 ]},
 {id:'magician-9-10',arcana:'Magician',character:'Yosuke',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwiki',confidence:'single_source',pointUnit:'CP',nextRankPoints:40,sourceNote:'P4G Gameplay Rank 10 rank-up section lists two selectable prompts, all with zero Base Points. The separate post-max-rank January Ultimate Persona event is excluded as non-rank-up progression.',prompts:[
  {text:"I like you for that, and I'm proud of you... But I guess I was jealous at the same time.",choices:[{text:"I didn't know.",points:0},{text:"It can't be helped.",points:0},{text:"'I guess?'",points:0}]},
  {text:'Will hitting Yosuke make you and him equal...?',choices:[{text:'All right, but you hit me first.',points:0},{text:"Then let's get equal!",points:0}]}
 ]},
 {id:'justice-7-8',arcana:'Justice',character:'Nanako',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwiki',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay table explicitly labels Base Points. Justice Rank 8 threshold is 30 points. All listed selectable responses are retained; no option-level stat gate is listed for this transition.',prompts:[
  {text:'What should I do...? The teacher will yell at me.',choices:[{text:"I'll help you look for it.",points:15},{text:'Nothing you can do now.',points:0}]},
  {text:"Why did Dad stop smiling...?",choices:[{text:"He's lonely, too.",points:15},{text:"Because you're lonely.",points:15}]}
 ]},
 {id:'justice-8-9',arcana:'Justice',character:'Nanako',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwiki',confidence:'single_source',pointUnit:'CP',nextRankPoints:50,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay table explicitly labels Base Points. Justice Rank 9 threshold is 50 points. All listed selectable responses are retained; no option-level stat gate is listed for this transition.',prompts:[
  {text:'Big bro... I love my Dad.',choices:[{text:'I know.',points:10},{text:'He loves you, too.',points:15},{text:'What about me?',points:0}]},
  {text:'...I feel sorry for him, losing someone he loves.',choices:[{text:'He still has you.',points:10},{text:"She's not lost.",points:10},{text:'I feel sorry for you, too.',points:10}]},
  {text:'What will you do...?',choices:[{text:'Talk to Nanako',points:10},{text:'Put her to bed',points:0},{text:'Play with her',points:15}]}
 ]},
 {id:'justice-9-10',arcana:'Justice',character:'Nanako',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwiki',confidence:'single_source',pointUnit:'CP',nextRankPoints:60,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay table explicitly labels Base Points. Justice Rank 10 threshold is 60 points. All listed selectable responses are retained; no option-level stat gate is listed for this transition.',prompts:[
  {text:'Big bro, can you make a salad?',choices:[{text:'Sure thing.',points:10},{text:'I think...',points:5},{text:'I eat salad for breakfast!',points:0}]},
  {text:"You're my family, too, so... Let's work hard together!",choices:[{text:"Don't strain yourself.",points:5},{text:"Let's do it.",points:15},{text:"But I'm not your Mom...",points:5}]}
 ]},

 {id:'chariot-7-8',arcana:'Chariot',character:'Chie',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiChie',confidence:'single_source',pointUnit:'CP',nextRankPoints:25,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Chie Satonaka. Rank 8 threshold: 25 points. The source lists one complete prompt and all three selectable responses.',prompts:[
  {text:'I feel like I missed the point...',choices:[{text:"There's still time.",points:5},{text:"That's the first step.",points:10},{text:"It's hard to face yourself.",points:10}]}
 ]},
 {id:'chariot-8-9',arcana:'Chariot',character:'Chie',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiChie',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,classificationNote:'The final prompt is a zero-CP friendship/romance decision. The source reports that the lunch-plan bonus is available only on the romance route. The page separately flags missing P4G winter friendship rank-up dialogue; the Rank 9→10 friendship/romance variants are therefore not ingested here.',sourceNote:'P4G Gameplay: Chie Satonaka. Rank 9 threshold: 30 points. All three prompts and all listed responses are retained.',prompts:[
  {text:"> Things aren't looking good...",choices:[{text:'Let Chie do her thing',points:0},{text:'Shield Chie',points:0},{text:'Fight with Chie',points:0}]},
  {text:'...Was that stupid of me?',choices:[{text:'It all turned out okay.',points:5},{text:'You protected that kid.',points:15},{text:'That was reckless.',points:0}]},
  {text:'> What should you do...?',choices:[{text:'Will you be my girlfriend?',points:0,unlocksRelationship:'romance'},{text:"I'm counting on you.",points:0}]}
 ]},
 {id:'priestess-7-8',arcana:'Priestess',character:'Yukiko',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiYukiko',confidence:'single_source',pointUnit:'CP',nextRankPoints:35,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Yukiko Amagi. Rank 8 threshold: 35 points. All listed responses in both prompts are retained. The page flags separate friendship/romance progression later and incomplete winter/optional-event coverage.',prompts:[
  {text:"I'm sorry, I have to go.",choices:[{text:'An interview?',points:0},{text:"You're going to be on TV?",points:0}]},
  {text:'W-Was I scary?',choices:[{text:'Yeah, you were.',points:0},{text:'You were cool.',points:15},{text:"You should've said more.",points:5}]}
 ]},
 {id:'priestess-8-9',arcana:'Priestess',character:'Yukiko',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiYukiko',confidence:'single_source',pointUnit:'CP',nextRankPoints:35,matchingArcanaMultiplier:1.51,classificationNote:'The second prompt includes the relationship decision that can unlock romance. The source states that Rank 10 has separate friendship and romance events; the page also flags uncertainty and omissions around P4G winter rank-up dialogue, so those Rank 9→10 variants are not ingested here.',sourceNote:'P4G Gameplay: Yukiko Amagi. Rank 9 threshold: 35 points. Both prompts and all selectable responses are retained.',prompts:[
  {text:'Are you going to wish for something too?',choices:[{text:'For everyone...',points:10},{text:'For me...',points:5},{text:'For you...',points:15},{text:"It's a secret.",points:0}]},
  {text:'I-Is it okay... for me to ask...?',choices:[{text:"You're my classmate.",points:0},{text:"You're my friend.",points:0},{text:'I really like you.',points:0,unlocksRelationship:'romance'}]}
 ]},
 {id:'fortune-7-8',arcana:'Fortune',character:'Naoto',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiNaoto',confidence:'single_source',pointUnit:'CP',nextRankPoints:35,matchingArcanaMultiplier:1.51,classificationNote:'The third prompt is conditional: it appears only when both romance flags are active. Prompt 2 choices that do not select Protect Naoto skip prompt 3. The source flags missing P4G winter friendship rank-up dialogue; Rank 9→10 friendship/romance variants are deferred.',sourceNote:'P4G Gameplay: Naoto Shirogane. Rank 8 threshold: 35 points. The romance-flag dependency and conditional third prompt are preserved explicitly.',prompts:[
  {text:'We may be able to catch him in the act.',choices:[{text:'You seem happy.',points:5},{text:'Don\'t put yourself at risk.',points:5},{text:'I feel kinda sad.',points:10}]},
  {text:'> The man brandished a knife!',choices:[{text:'Protect Naoto',points:0,setsRelationshipFlag:'romance-flag-2',unlocksPrompt:'fortune-7-8-conditional-3'},{text:'Run with Naoto',points:0,skipsPrompt:'fortune-7-8-conditional-3'},{text:'Fight back',points:0,skipsPrompt:'fortune-7-8-conditional-3'}]},
  {id:'fortune-7-8-conditional-3',text:'Conditional prompt (requires both romance flags): Why...!?',condition:{type:'relationship-flags',required:['romance-flag-1','romance-flag-2']},choices:[{text:'Because I love you.',points:0,unlocksRelationship:'romance'},{text:"Because we're friends.",points:0}]}
 ]},
 {id:'fortune-8-9',arcana:'Fortune',character:'Naoto',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiNaoto',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Naoto Shirogane. Rank 9 threshold: 20 points. Both prompts and all listed selectable responses are retained.',prompts:[
  {text:'A place I\'d be fond of...?',choices:[{text:'Somewhere bright?',points:0},{text:'Somewhere high.',points:10},{text:'Somewhere quiet.',points:0}]},
  {text:"Next, what I can't stand to do. There are several possibilities, but...",choices:[{text:'Cooking.',points:0},{text:'Exercising.',points:0},{text:'Throwing things away?',points:10}]}
 ]},
 {id:'emperor-6-7',arcana:'Emperor',character:'Kanji',rankFrom:6,rankTo:7,kind:'dialogue',source:'megatenwikiKanji',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,classificationNote:'Prompt 1 is conditional: it requires Nanako to be available and is unavailable starting in November. It is not an always-selectable prompt. Prompt 2 is listed separately and remains present.',sourceNote:'P4G Gameplay: Kanji Tatsumi. Rank 7 threshold: 20 points. Both prompts and all six selectable responses are retained.',prompts:[
  {text:'Conditional prompt (requires Nanako available; unavailable starting in November): That okay with you, big bro?',choices:[{text:"Don't call me 'bro.'",points:5},{text:'Yeah, go ahead.',points:10},{text:'I want to learn too.',points:15}]},
  {text:"There's something else I gotta confront too, ain't there?",choices:[{text:'Your weak heart.',points:0},{text:'Your past.',points:0},{text:"I'm drawing a blank.",points:0}]}
 ]},
 {id:'emperor-7-8',arcana:'Emperor',character:'Kanji',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiKanji',confidence:'single_source',pointUnit:'CP',nextRankPoints:25,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Kanji Tatsumi. Rank 8 threshold: 25 points. All three prompts and all eight listed responses are retained; option-level Courage, Knowledge and Expression gates are preserved.',prompts:[
  {text:'...Come with me.',choices:[{text:'On what charges?',points:0},{text:"Kanji didn't do anything.",points:15,requires:{stat:'Courage',rank:4}},{text:'You got a warrant?',points:15,requires:{stat:'Knowledge',rank:4}}]},
  {text:'Hmph, so you admit it. Not a shred of remorse, either.',choices:[{text:"It's a misunderstanding.",points:0},{text:'He was just being nice.',points:0}]},
  {text:"What a load of... There's no way you're getting me to believe that.",choices:[{text:'Believe it!',points:15,requires:{stat:'Expression',rank:4}},{text:'The truth is the truth.',points:5},{text:'Tell him, Kanji.',points:10}]}
 ]},
 {id:'emperor-8-9',arcana:'Emperor',character:'Kanji',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiKanji',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Kanji Tatsumi. Rank 9 threshold: 30 points. Both prompts and all six listed responses are retained.',classificationNote:'The same registered page explicitly states that the ordinary Rank 9→10 section has no prompts. No dialogue record is created for that transition; the separate post-max Ultimate Persona event remains outside dialogue optimization.',prompts:[
  {text:"It's the first time I went on my own... Well, I had a lot to tell him.",choices:[{text:'Tell him?',points:5},{text:"Why didn't you go before?",points:5},{text:'How was it?',points:10}]},
  {text:"As long as there's someone like that snot-nosed kid to accept me, I ain't afraid of nothing!",choices:[{text:'Good for you.',points:15},{text:'Find more of them.',points:5},{text:"Your 'own self'?",points:0}]}
 ]},
 {id:'strength-7-8-basketball',arcana:'Strength',character:'Kou',branch:'basketball',branchLabel:'Basketball club',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiKou',confidence:'single_source',pointUnit:'CP',nextRankPoints:25,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Kou Ichijo. Basketball branch; Rank 8 threshold: 25 points. All three prompts and all listed responses are retained.',prompts:[
  {text:"I'm kinda worried...",choices:[{text:'About what?',points:0},{text:"Let's catch up to him.",points:15}]},
  {text:'What are you two doing here?',choices:[{text:'You alright?',points:15},{text:'Find anything out?',points:15}]},
  {text:'I have no one...',choices:[{text:"That's not true.",points:0},{text:'What do you mean?',points:0}]}
 ]},
 {id:'strength-8-9-basketball',arcana:'Strength',character:'Kou',branch:'basketball',branchLabel:'Basketball club',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiKou',confidence:'single_source',pointUnit:'CP',nextRankPoints:35,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Kou Ichijo. Basketball branch; Rank 9 threshold: 35 points. All three prompts and all listed responses are retained.',prompts:[
  {text:"And now that I don't have to wear that mask anymore... I guess it's time to step off the stage.",choices:[{text:'You going to leave?',points:0},{text:'What do you mean?',points:0},{text:"Don't jump to conclusions.",points:5}]},
  {text:'...What do you think?',choices:[{text:'It was stored well?',points:0},{text:'The letter was swapped?',points:0},{text:'It Was written recently?',points:5}]},
  {text:"How 'bout you? Wanna go for a dip?",choices:[{text:'No way.',points:0},{text:'I better get home.',points:0}]}
 ]},
 {id:'strength-9-10-basketball',arcana:'Strength',character:'Kou',branch:'basketball',branchLabel:'Basketball club',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwikiKou',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Kou Ichijo. Basketball branch; Rank 10 threshold: 30 points. Both prompts and all listed responses are retained.',prompts:[
  {text:"Studying, lessons, and all that crap... I think I'm gonna keep doing it all.",choices:[{text:"Isn't that a bit much?",points:0},{text:'You can do it man.',points:0}]},
  {text:"D-Dude... We can't take this...!",choices:[{text:'Return it to Kou.',points:0},{text:'Accept it.',points:0}]}
 ]},
 {id:'strength-7-8-soccer',arcana:'Strength',character:'Daisuke',branch:'soccer',branchLabel:'Soccer club',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiDaisuke',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Daisuke Nagase. Soccer branch; Rank 8 threshold: 0 points. All three prompts and all listed responses are retained.',prompts:[
  {text:'> Their quarrel starts to escalate...',choices:[{text:'Stop them',points:5},{text:'Stay quiet and watch',points:0},{text:'Provoke them',points:0}]},
  {text:"You got that!? It's MY life! You guys have nothing to do with it!",choices:[{text:'Yes we do!',points:0},{text:'......',points:0}]},
  {text:'You can be pretty sincere when you want to, Daisuke.',choices:[{text:"That's his charm.",points:15},{text:'You think?',points:0}]}
 ]},
 {id:'strength-8-9-soccer',arcana:'Strength',character:'Daisuke',branch:'soccer',branchLabel:'Soccer club',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiDaisuke',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Daisuke Nagase. Soccer branch; Rank 9 threshold: 30 points. The source lists one prompt and all three responses; it separately states that the following rank has no prompts, so no Rank 9→10 answer record is inferred.',prompts:[
  {text:"I wonder if she's as stuck in the past as I am...",choices:[{text:'Could be.',points:10},{text:'Doubt it.',points:0},{text:"I don't know.",points:10}]}
 ]},
 {id:'temperance-7-8',arcana:'Temperance',character:'Eri',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiEri',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Eri Minami. Rank 8 threshold: 30 points. Both prompts and all six source-listed responses are retained.',prompts:[
  {text:'Oh, who is this? He seems a bit young to be your husband.',choices:[{text:"I'm a day care assistant.",points:0},{text:"I'm Protagonist.",points:0},{text:'Actually, I am her husband.',points:0}]},
  {text:'If only... If only he was a more studious child...',choices:[{text:"It's not his fault.",points:0},{text:"Grades aren't a factor.",points:0},{text:"It's your own fault.",points:0}]}
 ]},
 {id:'temperance-8-9',arcana:'Temperance',character:'Eri',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiEri',confidence:'single_source',pointUnit:'CP',nextRankPoints:15,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Eri Minami. Rank 9 threshold: 15 points. All four prompts and all nine listed responses are retained.',prompts:[
  {text:"I'm sorry about the other day. Were you hurt?",choices:[{text:"I'm fine.",points:15},{text:"I'm not that weak.",points:15}]},
  {text:'...Sor...ry...',choices:[{text:"Don't sweat it.",points:0},{text:"I can't hear you.",points:0},{text:'Hitting is bad, okay?',points:0}]},
  {text:"He's actually a sweet boy...",choices:[{text:'Yeah, he is.',points:15},{text:"You're a doting parent now.",points:15}]},
  {text:'...What took me so long, huh?',choices:[{text:'Yeah.',points:15},{text:"It's never too late.",points:15}]}
 ]},
 {id:'temperance-9-10',arcana:'Temperance',character:'Eri',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwikiEri',confidence:'single_source',pointUnit:'CP',nextRankPoints:65,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Eri Minami. Rank 10 threshold: 65 points. The source lists one prompt and both selectable responses.',prompts:[
  {text:"So, today's the last day he'll be here. When Yuuta's done with school we'll spend time together at the house.",choices:[{text:"It's for the best.",points:15},{text:"I'll be lonely here.",points:15}]}
 ]},
 {id:'hanged-man-7-8',arcana:'Hanged Man',character:'Naoki',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiNaoki',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Naoki Konishi. Rank 8 threshold: 20 points. Both prompts and all four listed responses are retained. Separate optional evening-hangout text omissions are outside this dialogue record.',prompts:[
  {text:"Ironic, isn't it...?",choices:[{text:"They're trying to be kind.",points:0},{text:"Charge 'em extra.",points:0}]},
  {text:'Yosuke-san sure is nosy. Oh wait, so are you...',choices:[{text:"Don't lump me in with him.",points:5},{text:"We can't just ignore you.",points:15}]}
 ]},
 {id:'hanged-man-8-9',arcana:'Hanged Man',character:'Naoki',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiNaoki',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Naoki Konishi. Rank 9 threshold: 30 points. All three prompts and all nine listed responses are retained.',prompts:[
  {text:"Because I wasn't able to cry like the actors on TV, I thought that maybe I didn't actually like Sis...",choices:[{text:"That's not true.",points:5},{text:'People are different.',points:15},{text:"You're just inept.",points:5}]},
  {text:"She must've wanted to live more, huh?",choices:[{text:"Yeah, I'm sure of it.",points:0},{text:"I don't know.",points:0},{text:'Live for her sake.',points:0}]},
  {text:'> Naoki is biting his lip...',choices:[{text:'It was out of your hands.',points:0},{text:'She can hear you.',points:5},{text:'Just let it all out, Naoki.',points:15}]}
 ]},
 {id:'hanged-man-9-10',arcana:'Hanged Man',character:'Naoki',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwikiNaoki',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Naoki Konishi. Rank 10 threshold: 30 points. The source lists one prompt and both selectable responses.',prompts:[
  {text:"It's all thanks to you.",choices:[{text:"I didn't do anything.",points:15},{text:"That's right. Be grateful.",points:5}]}
 ]},
 {id:'devil-8-9',arcana:'Devil',character:'Sayoko',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiSayoko',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Sayoko Uehara. Rank 9 threshold: 30 points. All four prompts and all twelve listed responses are retained; all are 0 Base Points.',prompts:[
  {text:"We're going to be needing this room, so can you get all your cleaning suppplies out of here?",choices:[{text:'Is there an emergency?',points:0},{text:'At this time of night?',points:0}]},
  {text:"I was just a little wobbly...",choices:[{text:'Overworking, I hear?',points:0},{text:"It's important to rest.",points:0}]},
  {text:'> What should you do...?',choices:[{text:'Physician, heal thyself.',points:0},{text:'Can you help anyone now?',points:0},{text:"Don't do it all yourself.",points:0}]},
  {text:"Otherwise... I'd never be able to face him again...",choices:[{text:"Would 'he' want that?",points:0},{text:"You're doing it for yourself.",points:0},{text:"You're just running away.",points:0}]}
 ]},
 {id:'devil-9-10',arcana:'Devil',character:'Sayoko',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwikiSayoko',confidence:'single_source',pointUnit:'CP',nextRankPoints:15,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Sayoko Uehara. Rank 10 threshold: 15 points. The source lists one prompt and both selectable responses, both 0 Base Points.',prompts:[
  {text:'I wanted to say goodbye.',choices:[{text:'Goodbye?',points:0},{text:'Take care...',points:0}]}
 ]},
 {id:'jester-5-6',arcana:'Jester',character:'Adachi',rankFrom:5,rankTo:6,kind:'dialogue',source:'megatenwikiAdachi',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,classificationNote:'This is the final player-initiated dialogue rank transition in the source. Ranks 7–10 are story progression and are not dialogue-answer optimization records.',sourceNote:'P4G Gameplay: Tohru Adachi. Rank 6 threshold: 30 points. All three prompts and all seven selectable responses are retained; all are 0 Base Points except the +15 choice in prompt 3.',prompts:[
  {text:"But I guess that's what it's like for a high schooler. Enjoy it while you can.",choices:[{text:'You slacking off again?',points:0},{text:"I'm busy enough, thanks.",points:0}]},
  {text:"But as long as he's here, I don't have to talk to her, so that's a relief.",choices:[{text:'Good for you.',points:0},{text:'Does it make you sad?',points:0},{text:'What a miserable old woman.',points:0}]},
  {text:"I like being alone. It's easy, and it lets me do whatever I want.",choices:[{text:"That's true.",points:15},{text:"But doesn't it get lonely?",points:0}]}
 ]}
 ,
 {id:'sun-6-7-music',arcana:'Sun',character:'Ayane',branch:'music',branchLabel:'Music club',rankFrom:6,rankTo:7,kind:'dialogue',source:'megatenwikiAyane',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ayane Matsunaga. Rank 7 threshold: 30 points. The page lists the initial zero-point response and both selectable responses to the subsequent Comfort her prompt; all are retained. The scene beat is not a separate selectable answer.',prompts:[
  {text:'The other members are remaining silent...',choices:[{text:'Stick up for Ayane',points:0,statGains:['Expression']},{text:'Keep quiet',points:0}]},
  {text:'Comfort her',choices:[{text:'Pat her on the head',points:0},{text:'Hold her',points:15,requires:{stat:'Courage',rank:3}}]}
 ]},
 {id:'sun-7-8-music',arcana:'Sun',character:'Ayane',branch:'music',branchLabel:'Music club',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiAyane',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ayane Matsunaga. Rank 8 threshold: 30 points. Both selectable responses are retained; choosing Reveal your feelings for her unlocks the romance route.',prompts:[
  {text:'What should you do...?',choices:[{text:'Reveal your feelings for her',points:15,unlocksRelationship:'romance'},{text:'Change the subject',points:0}]}
 ]},
 {id:'sun-8-9-music-romance',arcana:'Sun',character:'Ayane',branch:'music',branchLabel:'Music club · romance',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiAyane',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,relationship:'romance',sourceNote:'P4G Gameplay: Ayane Matsunaga. Rank 9 threshold: 20 points. This prompt is explicitly romance-only; the page states that the friendship route has no prompts for this rank. The source page has no Rank 10 prompt.',prompts:[
  {text:'Ayane looks at the ground nervously.',choices:[{text:'Wanna go grab some food?',points:10},{text:'Wanna go out and have fun?',points:5},{text:'Wanna come to my house?',points:15,requires:{stat:'Courage',rank:5}}]}
 ]},
 {id:'sun-6-7-drama',arcana:'Sun',character:'Yumi',branch:'drama',branchLabel:'Drama club',rankFrom:6,rankTo:7,kind:'dialogue',source:'megatenwikiYumi',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Yumi Ozawa. Rank 7 threshold: 30 points. All three listed responses are retained.',prompts:[
  {text:"... He's so stupid.",choices:[{text:"He's a great father.",points:0},{text:"He's a kind father.",points:15},{text:"He's a stupid father.",points:0}]}
 ]},
 {id:'sun-7-8-drama',arcana:'Sun',character:'Yumi',branch:'drama',branchLabel:'Drama club',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiYumi',confidence:'single_source',pointUnit:'CP',nextRankPoints:35,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Yumi Ozawa. Rank 8 threshold: 35 points. All three listed responses are retained.',prompts:[
  {text:"There's.... just somethings I just don't understand.",choices:[{text:'Gently encourage her.',points:15},{text:'Cry with her.',points:15},{text:'Remain silent.',points:0}]}
 ]},
 {id:'sun-8-9-drama',arcana:'Sun',character:'Yumi',branch:'drama',branchLabel:'Drama club',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiYumi',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Yumi Ozawa. Rank 9 threshold: 0 points. All three prompts and all nine listed responses are retained.',prompts:[
  {text:'Yumi is still standing there absentmindedly...',choices:[{text:"What's wrong?",points:0},{text:'Practice is over.',points:0},{text:"Let's walk home together.",points:0}]},
  {text:'Yumi clenches her teeth...',choices:[{text:'Gently call her name',points:0},{text:'Hold her close',points:0},{text:'Silently watch over her',points:0}]},
  {text:'What did they mean by "bear fruit"...?',choices:[{text:'Take your time and think.',points:15},{text:"Don't stress over it.",points:15},{text:'Do what you can.',points:5}]}
 ]},
 {id:'sun-9-10-drama',arcana:'Sun',character:'Yumi',branch:'drama',branchLabel:'Drama club',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwikiYumi',confidence:'single_source',pointUnit:'CP',nextRankPoints:25,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Yumi Ozawa. Rank 10 threshold: 25 points. The second prompt is conditional on selecting Hug her in the preceding prompt; all listed responses and the Courage 5 option gate are retained.',prompts:[
  {text:"I'll turn around, so if you're going to reject me, just leave the room. That way, I won't have to see you go...",choices:[{text:'Hug her.',points:0,unlocksRelationship:'romance',unlocksPrompt:'sun-9-10-drama-conditional-2'},{text:'Leave.',points:0}]},
  {text:'(Only if you selected "Hug her" on previous prompt) Picturing it... It\'s kind of embarrassing, huh?',condition:{type:'previous-answer',answerText:'Hug her.'},choices:[{text:'Is it?',points:0},{text:"What'd you imagine?",points:0},{text:"I haven't even begun.",points:0,requires:{stat:'Courage',rank:5}}]}
 ]}
 ,
 {id:'moon-6-7-boyfriend',arcana:'Moon',character:'Ai',branchLabel:'Boyfriend route',routeVariant:'boyfriend',rankFrom:6,rankTo:7,kind:'dialogue',source:'megatenwikiAi',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ai Ebihara, Rank 7 Boyfriend Route. All three prompts and all eight selectable responses are retained. The source says the third prompt repeats until the top response is selected; do not infer the route from player progress.',prompts:[
  {text:"Hey, why don't you pick out some clothes for me? What do you think I'd look good in?",choices:[{text:'Cute clothes.',points:15},{text:'Sexy clothes.',points:5},{text:'Casual clothes.',points:0}]},
  {text:"Isn't that right, Protagonist?",choices:[{text:'Yep.',points:5},{text:'We are?',points:0}]},
  {text:'...Do you think I\'m pretty?',choices:[{text:'Of course you are.',points:15},{text:'Not really.',points:0},{text:"What's wrong?",points:0}]}
 ]},
 {id:'moon-6-7-nonboyfriend',arcana:'Moon',character:'Ai',branchLabel:'Non-boyfriend route',routeVariant:'non-boyfriend',rankFrom:6,rankTo:7,kind:'dialogue',source:'megatenwikiAi',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ai Ebihara, Rank 7 Non-Boyfriend Route. Both prompts and all five selectable responses are retained. The source route is distinct from the Rank 6 Boyfriend Route; the app displays both route variants without inferring which one the player chose.',prompts:[
  {text:"I'm sorry. I don't mean to keep making you hang out with me...",choices:[{text:"I don't mind.",points:15},{text:'About time you said it.',points:5}]},
  {text:'I wonder why...',choices:[{text:"Because we're friends.",points:15},{text:'You have a crush on me.',points:15},{text:'Because I\'m special to you.',points:15}]}
 ]},
 {id:'moon-7-8-boyfriend',arcana:'Moon',character:'Ai',branchLabel:'Boyfriend route',routeVariant:'boyfriend',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiAi',confidence:'single_source',pointUnit:'CP',nextRankPoints:40,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ai Ebihara, Rank 8 Boyfriend Route. Both prompts and all four selectable responses are retained. The source says Ai repeats until the top response is selected for both prompts; this repeat behavior is documented, not used to infer player progress.',prompts:[
  {text:'Protagonist... Do you love me?',choices:[{text:'Of course...',points:15},{text:"What's wrong?",points:0}]},
  {text:'You need me, right?',choices:[{text:'Naturally...',points:15},{text:'Do I really have to say it?',points:0}]}
 ]},
 {id:'moon-7-8-nonboyfriend',arcana:'Moon',character:'Ai',branchLabel:'Non-boyfriend route',routeVariant:'non-boyfriend',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiAi',confidence:'single_source',pointUnit:'CP',nextRankPoints:40,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ai Ebihara, Rank 8 Non-Boyfriend Route. The single prompt and all three selectable responses are retained.',prompts:[
  {text:'He was just... a normal, good guy. I guess what I felt was kind of a fleeting thing.',choices:[{text:'Happens all the time.',points:15},{text:'You can be so cruel.',points:15},{text:'Are you okay with that?',points:0}]}
 ]},
 {id:'moon-8-9-boyfriend',arcana:'Moon',character:'Ai',branchLabel:'Boyfriend route',routeVariant:'boyfriend',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiAi',confidence:'single_source',pointUnit:'CP',nextRankPoints:40,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ai Ebihara, Rank 9 Boyfriend Route. All four prompts and all twelve selectable responses are retained. The final choice “We need time apart.” is source-listed as Broken, not as a numeric CP value; the UI labels it Broken rather than assigning it a CP amount.',prompts:[
  {text:'I think we need to... break up.',choices:[{text:'Why?',points:0},{text:"I don't want that.",points:0},{text:"You're being selfish.",points:0}]},
  {text:"I'm so worthless...",choices:[{text:"That's not true.",points:5},{text:"Then let's find your value.",points:5},{text:'You decide your own worth.',points:5}]},
  {text:"I'm sure you'll eventually hate me... and then you'll leave me.",choices:[{text:"I'm not going anywhere.",points:0},{text:'Well, that could happen...',points:0},{text:"You can't live in fear.",points:0}]},
  {text:'Is there a way... that we could just be friends?',choices:[{text:'Sure.',points:15},{text:'I knew the whole time.',points:15},{text:'We need time apart.',points:0,pointStatus:'broken'}]}
 ]},
 {id:'moon-8-9-nonboyfriend',arcana:'Moon',character:'Ai',branchLabel:'Non-boyfriend route',routeVariant:'non-boyfriend',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiAi',confidence:'single_source',pointUnit:'CP',nextRankPoints:40,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ai Ebihara, Rank 9 Non-Boyfriend Route. Both prompts and all five selectable responses are retained.',prompts:[
  {text:'Things don\'t look good... you feel Ai is in danger.',choices:[{text:'Help her',points:0},{text:'See what happens',points:0}]},
  {text:'Uh... Sorry, was that unnecessary?',choices:[{text:'Thank you.',points:15},{text:'Are you all right?',points:5},{text:'That was reckless of you...',points:10}]}
 ]},
 {id:'moon-9-10-boyfriend',arcana:'Moon',character:'Ai',branchLabel:'Boyfriend route',routeVariant:'boyfriend',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwikiAi',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ai Ebihara, Rank 10 Boyfriend Route. One prompt and all three selectable responses are retained; each is 0 Base CP.',prompts:[
  {text:"Still... I'm not good at being alone. I know it's a lot to ask, but... will you stay by my side?",choices:[{text:'Of course I will.',points:0},{text:"I'll do my best...",points:0},{text:"You're strong enough now.",points:0}]}
 ]},
 {id:'moon-9-10-nonboyfriend',arcana:'Moon',character:'Ai',branchLabel:'Non-boyfriend route',routeVariant:'non-boyfriend',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwikiAi',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Ai Ebihara, Rank 10 Non-Boyfriend Route. Both selectable responses are retained. Accept her unlocks genuine romance; neither choice awards Base CP.',prompts:[
  {text:'What will you do...?',choices:[{text:'Accept her',points:0,unlocksRelationship:'romance'},{text:'Reject her',points:0}]}
 ]},
 {id:'tower-7-8',arcana:'Tower',character:'Shu',rankFrom:7,rankTo:8,kind:'dialogue',source:'megatenwikiShu',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Shu Nakajima. Rank 8 threshold: 20 points. All three prompts and all eight selectable responses are retained. The separate post-Rank-8 visit scene required for progression is not a rank-up dialogue prompt and is excluded.',prompts:[
  {text:'Is it possible for anyone to be all those things. Do you know anyone like that?',choices:[{text:'I do.',points:0},{text:'Nope.',points:0},{text:'This guy.',points:10}]},
  {text:'...Every time I have that dream, the person gets one car closer to me.',choices:[{text:'You must be tired.',points:0},{text:'You must be possessed.',points:0}]},
  {text:'Shu suddenly looks tormented.',choices:[{text:"Ask what he's worried about",points:5},{text:'Cheer him up',points:10,requires:{stat:'Expression',rank:5}},{text:'Leave him alone',points:0}]}
 ]},
 {id:'tower-8-9',arcana:'Tower',character:'Shu',rankFrom:8,rankTo:9,kind:'dialogue',source:'megatenwikiShu',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Shu Nakajima. Rank 9 threshold: 20 points. All five prompts and all thirteen selectable responses are retained. The intervening Rank 8.5 visit scene is required story progression but is not a rank-up prompt.',prompts:[
  {text:'Today... is my birthday. I forgot...',choices:[{text:'Happy birthday.',points:0},{text:"Don't forget next time.",points:0}]},
  {text:'Shu looks sad...',choices:[{text:'Have a grand celebration',points:0},{text:'Have a modest celebration',points:0}]},
  {text:'First, you need...',choices:[{text:'Cake',points:0},{text:'Presents',points:0},{text:'Guests',points:0}]},
  {text:'Shu begins to sob...',choices:[{text:'Soothe him',points:0},{text:'Wait for him to calm down',points:0}]},
  {text:'Shu begins crying again...',choices:[{text:'Comfort him',points:0},{text:'Kindly reason with him',points:0,statGains:['Diligence +3']},{text:'Sternly scold him',points:0}]}
 ]},
 {id:'tower-9-10',arcana:'Tower',character:'Shu',rankFrom:9,rankTo:10,kind:'dialogue',source:'megatenwikiShu',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Shu Nakajima. Rank 10 threshold: 0 points. One prompt and both selectable responses are retained, both 0 Base CP.',prompts:[
  {text:"Thank you for recognizing... me. I wouldn't have been able to talk to Mom if you hadn't.",choices:[{text:"I'm proud of you.",points:0},{text:"No, it's all you.",points:0}]}
 ]},
 {
   "id": "hierophant-5-6",
   "arcana": "Hierophant",
   "character": "Dojima",
   "rankFrom": 5,
   "rankTo": 6,
   "kind": "dialogue",
   "source": "megatenwikiDojima",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "gate": {
     "stat": "Expression",
     "rank": 4
   },
   "sourceNote": "P4G Gameplay: Ryotaro Dojima. Rank 6 threshold is 30 points and requires Expression 4. Both listed prompts and every selectable response are retained; this is guidebook-derived secondary evidence.",
   "prompts": [
     {
       "text": "Let's stop there",
       "choices": [
         {
           "text": "Let's not.",
           "points": 5
         },
         {
           "text": "Even if it's about family?",
           "points": 5
         },
         {
           "text": "Then let's go outside.",
           "points": 10
         }
       ]
     },
     {
       "text": "I don't need a private life to do that. ...Nanako will understand.",
       "choices": [
         {
           "text": "You're right.",
           "points": 0
         },
         {
           "text": "Is this what she wants?",
           "points": 0
         },
         {
           "text": "That's just an excuse.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "hierophant-6-7",
   "arcana": "Hierophant",
   "character": "Dojima",
   "rankFrom": 6,
   "rankTo": 7,
   "kind": "dialogue",
   "source": "megatenwikiDojima",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 25,
   "sourceNote": "P4G Gameplay: Ryotaro Dojima. Rank 7 threshold is 25 points. The source lists one prompt and both selectable responses.",
   "prompts": [
     {
       "text": "I can do that anytime...",
       "choices": [
         {
           "text": "When's 'anytime'?",
           "points": 0
         },
         {
           "text": "This is more important, huh?",
           "points": 5
         }
       ]
     }
   ]
 },
 {
   "id": "hierophant-7-8",
   "arcana": "Hierophant",
   "character": "Dojima",
   "rankFrom": 7,
   "rankTo": 8,
   "kind": "dialogue",
   "source": "megatenwikiDojima",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 25,
   "sourceNote": "P4G Gameplay: Ryotaro Dojima. Rank 8 threshold is 25 points. The Courage 5 requirement belongs only to the individual +15 CP option, not the rank threshold.",
   "prompts": [
     {
       "text": "Sorry, but my hands are full here.",
       "choices": [
         {
           "text": "Working at home again?",
           "points": 0
         },
         {
           "text": "Buying a new car?",
           "points": 0
         },
         {
           "text": "Want some coffee?",
           "points": 10
         }
       ]
     },
     {
       "text": "Do you understand why?",
       "choices": [
         {
           "text": "Because of Nanako.",
           "points": 5
         },
         {
           "text": "Because her killer's loose.",
           "points": 5
         },
         {
           "text": "Because you're a coward.",
           "points": 15,
           "requires": {
             "stat": "Courage",
             "rank": 5
           }
         }
       ]
     }
   ]
 },
 {
   "id": "hierophant-8-9",
   "arcana": "Hierophant",
   "character": "Dojima",
   "rankFrom": 8,
   "rankTo": 9,
   "kind": "dialogue",
   "source": "megatenwikiDojima",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "sourceNote": "P4G Gameplay: Ryotaro Dojima. Rank 9 threshold is 30 points. Both listed prompts and every selectable response are retained.",
   "prompts": [
     {
       "text": "Er... Sorry about making you go along with this.",
       "choices": [
         {
           "text": "I don't mind.",
           "points": 5
         },
         {
           "text": "It was fun.",
           "points": 10
         },
         {
           "text": "Ask me next time.",
           "points": 5
         }
       ]
     },
     {
       "text": "That's why I used revenge as an excuse to not spend time with her...",
       "choices": [
         {
           "text": "Was it hard?",
           "points": 15
         },
         {
           "text": "Do you regret it now?",
           "points": 5
         },
         {
           "text": "You've stopped running?",
           "points": 10
         }
       ]
     }
   ]
 },
 {
   "id": "hierophant-9-10",
   "arcana": "Hierophant",
   "character": "Dojima",
   "rankFrom": 9,
   "rankTo": 10,
   "kind": "dialogue",
   "source": "megatenwikiDojima",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 40,
   "sourceNote": "P4G Gameplay: Ryotaro Dojima. Rank 10 threshold is 40 points. Both listed prompts and all six selectable responses are retained.",
   "prompts": [
     {
       "text": "This is your personal mug. Write your name on it later.",
       "choices": [
         {
           "text": "Thank you.",
           "points": 10
         },
         {
           "text": "What am I using now?",
           "points": 5
         },
         {
           "text": "My name? That's okay...",
           "points": 15
         }
       ]
     },
     {
       "text": "Sorry, but take care of Nanako.",
       "choices": [
         {
           "text": "Go get 'em.",
           "points": 15
         },
         {
           "text": "Be careful.",
           "points": 15
         },
         {
           "text": "Leave it to me.",
           "points": 15
         }
       ]
     }
   ]
 },
 {
   "id": "lovers-6-7",
   "arcana": "Lovers",
   "character": "Rise",
   "rankFrom": 6,
   "rankTo": 7,
   "kind": "dialogue",
   "source": "megatenwiki",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Rise Kujikawa. Rank 7 threshold is 30 points. All three listed prompts and all nine selectable responses are retained, including the Courage 5 option-level gate.",
   "prompts": [
     {
       "text": "Well, she's cute, so it's no surprise that she's getting work.",
       "choices": [
         {
           "text": "She's cute, huh?",
           "points": 0
         },
         {
           "text": "Jealous?",
           "points": 0
         },
         {
           "text": "That's good, isn't it?",
           "points": 0
         }
       ]
     },
     {
       "text": "You like having such a cute underclassman, right? I'm an ex-idol, after all.",
       "choices": [
         {
           "text": "I'm happy.",
           "points": 5
         },
         {
           "text": "I'm miserable.",
           "points": 0
         },
         {
           "text": "That part doesn't matter.",
           "points": 5
         }
       ]
     },
     {
       "text": "> Rise looks helpless...",
       "choices": [
         {
           "text": "Cheer her up",
           "points": 5
         },
         {
           "text": "Move closer to her",
           "points": 5
         },
         {
           "text": "Laugh it off",
           "points": 15,
           "requires": {
             "stat": "Courage",
             "rank": 5
           }
         }
       ]
     }
   ]
 },
 {
   "id": "lovers-7-8",
   "arcana": "Lovers",
   "character": "Rise",
   "rankFrom": 7,
   "rankTo": 8,
   "kind": "dialogue",
   "source": "megatenwiki",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Rise Kujikawa. Rank 8 threshold is 30 points. Both listed prompts and all four selectable responses are retained; the second prompt records the romance decision.",
   "prompts": [
     {
       "text": "Senpai... I... I don't know why I'm crying...",
       "choices": [
         {
           "text": "You mustn't cry!",
           "points": 0
         },
         {
           "text": "Cry all you want.",
           "points": 0
         }
       ]
     },
     {
       "text": "> ...You sense this is an important moment. There's no turning back.",
       "choices": [
         {
           "text": "Hold her",
           "points": 0,
           "unlocksRelationship": "romance"
         },
         {
           "text": "Stand there",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "lovers-8-9",
   "arcana": "Lovers",
   "character": "Rise",
   "rankFrom": 8,
   "rankTo": 9,
   "kind": "dialogue",
   "source": "megatenwiki",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Rise Kujikawa. Rank 9 threshold is 30 points. All three selectable responses are retained. The page states that friendship has no prompts at this rank; the listed prompt is for the romance route.",
   "prompts": [
     {
       "text": "And yet... I felt so angry about it... Why do you think that is...?",
       "choices": [
         {
           "text": "You regret leaving.",
           "points": 10
         },
         {
           "text": "You're selfish.",
           "points": 5
         },
         {
           "text": "\"Risette\" is Rise, too.",
           "points": 15
         }
       ]
     }
   ]
 },
 {
   "id": "lovers-9-10-romance",
   "arcana": "Lovers",
   "character": "Rise",
   "branchLabel": "Romance route",
   "routeVariant": "romance",
   "rankFrom": 9,
   "rankTo": 10,
   "kind": "dialogue",
   "source": "megatenwiki",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 45,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Rise Kujikawa, Rank 10 Romance. The source explicitly says there are no prompts in Rise's friendship route, only in romance. This record contains the complete listed romance prompt; the separate January post-max Ultimate Persona event is excluded.",
   "prompts": [
     {
       "text": "I'll ask the man himself! So--where do you hide them!?",
       "choices": [
         {
           "text": "What do you mean?",
           "points": 0
         },
         {
           "text": "You want to see?",
           "points": 0
         },
         {
           "text": "I don't have any.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "chariot-6-7",
   "arcana": "Chariot",
   "character": "Chie",
   "rankFrom": 6,
   "rankTo": 7,
   "kind": "dialogue",
   "source": "megatenwikiChie",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Chie Satonaka. Rank 7 threshold is 20 points. Both listed prompts and all five selectable responses are retained; no option-level stat gate is listed.",
   "prompts": [
     {
       "text": "> Things aren't looking good...",
       "choices": [
         {
           "text": "Hold Chie back",
           "points": 0,
           "requires": {
             "stat": "Courage",
             "rank": 4
           }
         },
         {
           "text": "Fight them yourself",
           "points": 0
         }
       ]
     },
     {
       "text": "I charged in by myself... Caused you trouble...",
       "choices": [
         {
           "text": "It's no trouble.",
           "points": 5
         },
         {
           "text": "I'm used to it.",
           "points": 0
         },
         {
           "text": "Just think next time.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "priestess-6-7",
   "arcana": "Priestess",
   "character": "Yukiko",
   "rankFrom": 6,
   "rankTo": 7,
   "kind": "dialogue",
   "source": "megatenwikiYukiko",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Yukiko Amagi. Rank 7 threshold is 30 points. Both listed prompts and all five selectable responses are retained.",
   "prompts": [
     {
       "text": "Once I leave this town... I won't be able to come here again, will I...?",
       "choices": [
         {
           "text": "You're not coming back?",
           "points": 0
         },
         {
           "text": "You're really leaving?",
           "points": 0
         }
       ]
     },
     {
       "text": "They all have the wrong idea... I'm really sorry...",
       "choices": [
         {
           "text": "It's okay.",
           "points": 5
         },
         {
           "text": "They're not mistaken.",
           "points": 15
         }
       ]
     }
   ]
 },
 {
   "id": "fortune-6-7",
   "arcana": "Fortune",
   "character": "Naoto",
   "rankFrom": 6,
   "rankTo": 7,
   "kind": "dialogue",
   "source": "megatenwikiNaoto",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 40,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoto Shirogane. Rank 7 threshold is 40 points. Both listed prompts and all six selectable responses are retained.",
   "prompts": [
     {
       "text": "Perhaps the minus part is important...",
       "choices": [
         {
           "text": "Maybe it's a math problem.",
           "points": 0
         },
         {
           "text": "Check the other cards again?",
           "points": 0
         },
         {
           "text": "Subtract '40' and '4'?",
           "points": 5
         }
       ]
     },
     {
       "text": "I feel that... I'm undergoing a change.",
       "choices": [
         {
           "text": "You'll still be you.",
           "points": 0
         },
         {
           "text": "People change.",
           "points": 0
         },
         {
           "text": "Don't be afraid.",
           "points": 10
         }
       ]
     }
   ]
 },
 {
   "id": "chariot-9-10-friendship",
   "arcana": "Chariot",
   "character": "Chie",
   "branchLabel": "Friendship route",
   "routeVariant": "friendship",
   "rankFrom": 9,
   "rankTo": 10,
   "kind": "dialogue",
   "source": "megatenwikiChie",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Chie Satonaka, ordinary Rank 10 Friendship event. The source lists one prompt and both selectable responses. The separate January post-max Ultimate Persona event is excluded; its friendship version is explicitly marked missing on the source page.",
   "prompts": [
     {
       "text": "I mean... we'll always be friends!",
       "choices": [
         {
           "text": "Of course.",
           "points": 0
         },
         {
           "text": "Maybe not always.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "chariot-9-10-romance",
   "arcana": "Chariot",
   "character": "Chie",
   "branchLabel": "Romance route",
   "routeVariant": "romance",
   "rankFrom": 9,
   "rankTo": 10,
   "kind": "dialogue",
   "source": "megatenwikiChie",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Chie Satonaka, ordinary Rank 10 Romance event. All four listed prompts and every selectable response are retained. The Hug her choice leads to the conditional fourth prompt. The separate January post-max Ultimate Persona event is excluded.",
   "prompts": [
     {
       "text": "Oh, w-well, how did the room you had back home look?",
       "choices": [
         {
           "text": "It was cleaner.",
           "points": 0
         },
         {
           "text": "It was messier.",
           "points": 10
         },
         {
           "text": "It was about the same.",
           "points": 5
         }
       ]
     },
     {
       "text": "I was thinking... maybe both of us together...",
       "choices": [
         {
           "text": "That sounds good.",
           "points": 15
         },
         {
           "text": "You're on your own.",
           "points": 0
         }
       ]
     },
     {
       "text": "> What should you do...?",
       "choices": [
         {
           "text": "Hug her",
           "points": 0,
           "unlocksPrompt": "chariot-9-10-romance-conditional-4"
         },
         {
           "text": "Do nothing",
           "points": 0,
           "skipsPrompt": "chariot-9-10-romance-conditional-4"
         }
       ]
     },
     {
       "id": "chariot-9-10-romance-conditional-4",
       "text": "Conditional prompt: Wh-What am I saying...?",
       "condition": {
         "type": "previous-answer",
         "required": "chariot-9-10-romance-conditional-4"
       },
       "choices": [
         {
           "text": "Don't worry about it.",
           "points": 0
         },
         {
           "text": "That's just like you.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "priestess-9-10-friendship",
   "arcana": "Priestess",
   "character": "Yukiko",
   "branchLabel": "Friendship route",
   "routeVariant": "friendship",
   "rankFrom": 9,
   "rankTo": 10,
   "kind": "dialogue",
   "source": "megatenwikiYukiko",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 40,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Yukiko Amagi, ordinary Rank 10 Friendship event. Both listed prompts and all five selectable responses are retained. The separate January post-max Ultimate Persona event is not part of this rank-up record.",
   "prompts": [
     {
       "text": "That's why... I'm going to stay here. By my own will.",
       "choices": [
         {
           "text": "That's good.",
           "points": 0
         },
         {
           "text": "Did you think it over?",
           "points": 0
         },
         {
           "text": "Good luck.",
           "points": 0
         }
       ]
     },
     {
       "text": "It's a charm from that shrine... To protect you.",
       "choices": [
         {
           "text": "Thank you.",
           "points": 15
         },
         {
           "text": "Relying on the gods?",
           "points": 5
         }
       ]
     }
   ]
 },
 {
   "id": "priestess-9-10-romance",
   "arcana": "Priestess",
   "character": "Yukiko",
   "branchLabel": "Romance route",
   "routeVariant": "romance",
   "rankFrom": 9,
   "rankTo": 10,
   "kind": "dialogue",
   "source": "megatenwikiYukiko",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 40,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Yukiko Amagi, ordinary Rank 10 Romance event. All three listed prompts and every selectable response are retained. The source's uncertainty about a romance version applies to the separate January post-max Ultimate Persona event, which is excluded here.",
   "prompts": [
     {
       "text": "Umm, sorry... I don't know what to talk about...",
       "choices": [
         {
           "text": "The futon good with you?",
           "points": 0
         },
         {
           "text": "The sofa good with you?",
           "points": 0
         },
         {
           "text": "The floor good with you?",
           "points": 0
         }
       ]
     },
     {
       "text": "That's why... I'm going to stay here. By my own will.",
       "choices": [
         {
           "text": "That's good.",
           "points": 0
         },
         {
           "text": "Did you think it over?",
           "points": 0
         },
         {
           "text": "Good luck.",
           "points": 0
         }
       ]
     },
     {
       "text": "It's a charm from that shrine... To protect you.",
       "choices": [
         {
           "text": "Thank you.",
           "points": 0
         },
         {
           "text": "You'll protect me?",
           "points": 15
         }
       ]
     }
   ]
 },
 {
   "id": "fortune-9-10-friendship",
   "arcana": "Fortune",
   "character": "Naoto",
   "branchLabel": "Friendship route",
   "routeVariant": "friendship",
   "rankFrom": 9,
   "rankTo": 10,
   "kind": "dialogue",
   "source": "megatenwikiNaoto",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 40,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoto Shirogane, ordinary Rank 10 Friendship event. Both listed prompts and all six selectable responses are retained. The separate January post-max Ultimate Persona event is excluded; the source flags its friendship dialogue as missing.",
   "prompts": [
     {
       "text": "What about you?",
       "choices": [
         {
           "text": "It was a cinch.",
           "points": 5
         },
         {
           "text": "It was exciting.",
           "points": 15
         },
         {
           "text": "I was about to give up.",
           "points": 5
         }
       ]
     },
     {
       "text": "Now you're my assistant, Senpai!",
       "choices": [
         {
           "text": "Leave it to me!",
           "points": 5
         },
         {
           "text": "I want to be your partner.",
           "points": 15
         },
         {
           "text": "You're MY assistant.",
           "points": 15
         }
       ]
     }
   ]
 },
 {
   "id": "fortune-9-10-romance",
   "arcana": "Fortune",
   "character": "Naoto",
   "branchLabel": "Romance route",
   "routeVariant": "romance",
   "rankFrom": 9,
   "rankTo": 10,
   "kind": "dialogue",
   "source": "megatenwikiNaoto",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 40,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoto Shirogane, ordinary Rank 10 Romance event. All listed responses are retained. The source notes that the second prompt's 'I like it higher.' option unlocks the girls uniform at Christmas. The separate January post-max Ultimate Persona event is excluded.",
   "prompts": [
     {
       "text": "Judging by the position of your TV, you regularly watch the Midnight Channel from...",
       "choices": [
         {
           "text": "Is it that interesting?",
           "points": 15
         },
         {
           "text": "Why don't you sit down?",
           "points": 10
         },
         {
           "text": "I can't relax...",
           "points": 5
         }
       ]
     },
     {
       "text": "D-Do you find the pitch of my voice strange?",
       "choices": [
         {
           "text": "Whatever you prefer.",
           "points": 0
         },
         {
           "text": "I like it higher.",
           "points": 0
         }
       ]
     }
   ]
 }
,
 {
   "id": "hierophant-2-3",
   "arcana": "Hierophant",
   "character": "Dojima",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiDojima",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Ryotaro Dojima. Rank 3 threshold is 20 points. Both listed prompts and all five selectable responses are retained; no option-level stat gate is listed.",
   "prompts": [
     {
       "text": "When is always, huh...?",
       "choices": [
         {
           "text": "Why not play with her?",
           "points": 0
         },
         {
           "text": "I feel sorry for her.",
           "points": 0
         },
         {
           "text": "Not good with kids?",
           "points": 0
         }
       ]
     },
     {
       "text": "Plus... I'm not fit to be her family...",
       "choices": [
         {
           "text": "Why?",
           "points": 0
         },
         {
           "text": "Fit or not, you're family.",
           "points": 10
         },
         {
           "text": "I don't get it.",
           "points": 10
         }
       ]
     }
   ]
 },
 {
   "id": "emperor-1-2",
   "arcana": "Emperor",
   "character": "Kanji",
   "rankFrom": 1,
   "rankTo": 2,
   "kind": "dialogue",
   "source": "megatenwikiKanji",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 0,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Kanji Tatsumi. The Rank 1 table lists three prompts and all nine selectable responses; every response is 0 Base Points. The separate Expression/availability requirements for initiating the link are not rank-transition option gates.",
   "prompts": [
     {
       "text": "Oh, you here to tell me off or somethin'?",
       "choices": [
         {
           "text": "Something like that.",
           "points": 0
         },
         {
           "text": "You're not far off.",
           "points": 0
         },
         {
           "text": "I'm just here to talk.",
           "points": 0
         }
       ]
     },
     {
       "text": "Senpai, you suspecting me!?",
       "choices": [
         {
           "text": "That's right.",
           "points": 0
         },
         {
           "text": "I want to believe in you.",
           "points": 0
         },
         {
           "text": "You heard me!",
           "points": 0
         }
       ]
     },
     {
       "text": "At this rate, I'll be causing trouble for you guys...",
       "choices": [
         {
           "text": "Everyone's like that.",
           "points": 0
         },
         {
           "text": "Don't worry about it.",
           "points": 0
         },
         {
           "text": "It's no trouble.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "emperor-2-3",
   "arcana": "Emperor",
   "character": "Kanji",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiKanji",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 10,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Kanji Tatsumi. Rank 3 threshold is 10 points. The listed lunch-plans bonus is a separate event bonus; all three selectable answers and their Base CP are retained.",
   "prompts": [
     {
       "text": "She's always apologizing for me. She's been sprouting more and more white hairs...",
       "choices": [
         {
           "text": "Apologize to her.",
           "points": 5
         },
         {
           "text": "You just need to change.",
           "points": 10
         },
         {
           "text": "That's what kids do.",
           "points": 5
         }
       ]
     }
   ]
 },
 {
   "id": "emperor-4-5",
   "arcana": "Emperor",
   "character": "Kanji",
   "rankFrom": 4,
   "rankTo": 5,
   "kind": "dialogue",
   "source": "megatenwikiKanji",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Kanji Tatsumi. Rank 5 threshold is 20 points. The Rank 5 section lists two prompts and all four selectable responses; the highest listed Base CP is +15.",
   "prompts": [
     {
       "text": "Er...",
       "choices": [
         {
           "text": "Just tell him the truth.",
           "points": 0
         },
         {
           "text": "This old man here made it.",
           "points": 0
         }
       ]
     },
     {
       "text": "Hah, he said I'm cool...",
       "choices": [
         {
           "text": "It was pretty amazing.",
           "points": 15
         },
         {
           "text": "Don't get cocky.",
           "points": 5
         }
       ]
     }
   ]
 },
 {
   "id": "emperor-5-6",
   "arcana": "Emperor",
   "character": "Kanji",
   "rankFrom": 5,
   "rankTo": 6,
   "kind": "dialogue",
   "source": "megatenwikiKanji",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Kanji Tatsumi. Rank 6 threshold is 30 points. The Rank 6 scene lists one prompt with three selectable responses, all 0 Base Points; the source also marks a lunch-plans bonus.",
   "prompts": [
     {
       "text": "Strange situation I got myself into, ain't it?",
       "choices": [
         {
           "text": "It's good for you.",
           "points": 0
         },
         {
           "text": "You're not happy?",
           "points": 0
         },
         {
           "text": "Looks like a pain...",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "chariot-5-6",
   "arcana": "Chariot",
   "character": "Chie",
   "rankFrom": 5,
   "rankTo": 6,
   "kind": "dialogue",
   "source": "megatenwikiChie",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Chie Satonaka. Rank 6 threshold is 30 points. Both listed prompts and all five selectable responses are retained; no option-level stat gate is listed.",
   "prompts": [
     {
       "text": "What cowards, ganging up on the weak like that!",
       "choices": [
         {
           "text": "Exactly.",
           "points": 10
         },
         {
           "text": "It's eat or be eaten.",
           "points": 0
         }
       ]
     },
     {
       "text": "We'll grab 'em and make them apologize! Right, Leader?",
       "choices": [
         {
           "text": "Of course.",
           "points": 10
         },
         {
           "text": "Let the police handle it.",
           "points": 0
         },
         {
           "text": "What a pain...",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "priestess-5-6",
   "arcana": "Priestess",
   "character": "Yukiko",
   "rankFrom": 5,
   "rankTo": 6,
   "kind": "dialogue",
   "source": "megatenwikiYukiko",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Yukiko Amagi. Rank 6 threshold is 20 points. All three listed prompts and all eight selectable responses are retained; no option-level stat gate is listed.",
   "prompts": [
     {
       "text": "I wrote down everything I need, so this shouldn't take that long.",
       "choices": [
         {
           "text": "What are you making?",
           "points": 0
         },
         {
           "text": "Gotten any better yet?",
           "points": 5
         }
       ]
     },
     {
       "text": "But it's not turning out quite like it does in the book, even though I'm following the directions.",
       "choices": [
         {
           "text": "Get someone to teach you.",
           "points": 0
         },
         {
           "text": "Keep practicing.",
           "points": 5
         },
         {
           "text": "Want me to teach you?",
           "points": 0
         }
       ]
     },
     {
       "text": "Are they that worried about my cooking...?",
       "choices": [
         {
           "text": "You're pretty bad.",
           "points": 0
         },
         {
           "text": "If you started a fire...",
           "points": 0
         },
         {
           "text": "They care about you.",
           "points": 10
         }
       ]
     }
   ]
 },
 {
   "id": "fortune-4-5",
   "arcana": "Fortune",
   "character": "Naoto",
   "rankFrom": 4,
   "rankTo": 5,
   "kind": "dialogue",
   "source": "megatenwikiNaoto",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 25,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoto Shirogane. Rank 5 threshold is 25 points. All four listed prompts and all eleven selectable responses are retained. The final prompt's 'You're on your own.' choice reverses the Social Link; it is a relationship decision, not a CP bonus.",
   "prompts": [
     {
       "text": "*sigh* What should I do...?",
       "choices": [
         {
           "text": "Soak it.",
           "points": 0
         },
         {
           "text": "Burn it.",
           "points": 5
         },
         {
           "text": "Eat it.",
           "points": 0
         }
       ]
     },
     {
       "text": "Eating letters with a red face...? This is...",
       "choices": [
         {
           "text": "A riddle.",
           "points": 0
         },
         {
           "text": "A mailbox.",
           "points": 5
         },
         {
           "text": "A goat.",
           "points": 0
         }
       ]
     },
     {
       "text": "Grampa had this? Why did he keep it...?",
       "choices": [
         {
           "text": "What was it?",
           "points": 0
         },
         {
           "text": "Good, you got it back.",
           "points": 5,
           "requires": {
             "stat": "Understanding",
             "rank": 5
           }
         }
       ]
     },
     {
       "text": "I, er... I think I'll let this play out... And, umm, if possible...",
       "choices": [
         {
           "text": "I guess I'll help.",
           "points": 5
         },
         {
           "text": "Let's do it.",
           "points": 10
         },
         {
           "text": "You're on your own.",
           "points": 0,
           "reversesRelationship": true
         }
       ]
     }
   ]
 },
 {
   "id": "fortune-5-6",
   "arcana": "Fortune",
   "character": "Naoto",
   "rankFrom": 5,
   "rankTo": 6,
   "kind": "dialogue",
   "source": "megatenwikiNaoto",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoto Shirogane. Rank 6 threshold is 30 points. All three prompts and all nine selectable responses are retained. 'I'm glad you're a girl.' sets Romance flag 1 (0 CP); this flag is distinct from Romance flag 2 in the later Rank 8 event and is required for its conditional prompt.",
   "prompts": [
     {
       "text": "Why you, though...?",
       "choices": [
         {
           "text": "Because I look reliable.",
           "points": 5
         },
         {
           "text": "Because we looked 'close.'",
           "points": 0
         },
         {
           "text": "Because I looked useless.",
           "points": 5
         }
       ]
     },
     {
       "text": "When the banks close, the fruit tree grows. By the large seven at the third is the spot I chose...",
       "choices": [
         {
           "text": "7 and 3 o'clock, maybe...?",
           "points": 0
         },
         {
           "text": "The phrasing is suspicious.",
           "points": 0
         },
         {
           "text": "The numbers are important.",
           "points": 10
         }
       ]
     },
     {
       "text": "......",
       "choices": [
         {
           "text": "I'm glad you're a girl.",
           "points": 0,
           "setsRelationshipFlag": "romance-flag-1"
         },
         {
           "text": "Your gender doesn't matter.",
           "points": 15
         },
         {
           "text": "Nothing you can do.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
  id:'hierophant-1-2',arcana:'Hierophant',character:'Dojima',rankFrom:1,rankTo:2,kind:'dialogue',source:'megatenwikiDojima',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,gate:{stat:'Expression',rank:2},
  sourceNote:'P4G Gameplay: Ryotaro Dojima. Rank 2 threshold is 0 points with an Expression Rank 2 gate. The Rank 1 event lists two prompts and all six selectable responses; all listed Base CP values are 0. The third choice in prompt 2 separately requires Courage Rank 3.',
  prompts:[
   {text:"Uhhh... Well, how's school?",choices:[{text:"It's fun.",points:0},{text:"Meh...",points:0},{text:"It's boring.",points:0}]},
   {text:"You know what I'm talking about, right?",choices:[{text:"Yes.",points:0},{text:"No.",points:0},{text:"Say it straight out.",points:0,requires:{stat:'Courage',rank:3}}]}
  ]
 },
 {
  id:'justice-5-6',arcana:'Justice',character:'Nanako',rankFrom:5,rankTo:6,kind:'dialogue',source:'megatenwikiNanako',confidence:'single_source',pointUnit:'CP',nextRankPoints:60,matchingArcanaMultiplier:1.51,gate:{stat:'Expression',rank:5},
  sourceNote:'P4G Gameplay: Nanako Dojima. Rank 6 threshold is 60 points with an Expression Rank 5 gate. Both listed prompts and all five selectable responses are retained; no option-level stat gate is listed.',
  prompts:[
   {text:"> Nanako looks like she's about to cry...",choices:[{text:"Ask what happened",points:0},{text:"Swear to it",points:5}]},
   {text:"He can't come, huh?",choices:[{text:"He'll come.",points:10},{text:"I don't know.",points:0},{text:"I'll ask him with you.",points:15}]}
  ]
 },
 {
  id:'chariot-1-2',arcana:'Chariot',character:'Chie',rankFrom:1,rankTo:2,kind:'dialogue',source:'megatenwikiChie',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,
  sourceNote:'P4G Gameplay: Chie Satonaka. Rank 2 threshold is 0 points. The Rank 1 event lists three prompts and all eight selectable responses; every listed Base CP value is 0.',
  prompts:[
   {text:"Oh, mornin'.",choices:[{text:"Morning.",points:0},{text:"You okay?",points:0},{text:"Did you sleep well?",points:0}]},
   {text:"I dunno, I guess that's what draws people to you, or something like that.",choices:[{text:"Was that a compliment?",points:0},{text:"Want me to bare it all?",points:0},{text:"Falling for me, huh?",points:0}]},
   {text:"You haven't yet asked Chie for her contact information.",choices:[{text:"Ask her straight out",points:0},{text:"Say it's for the investigation",points:0}]}
  ]
 },
 {
  id:'chariot-3-4',arcana:'Chariot',character:'Chie',rankFrom:3,rankTo:4,kind:'dialogue',source:'megatenwikiChie',sourceAlso:['gamefaqs'],pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,
  sourceNote:'Corrected destination-rank mapping: the rank 4 scene has two prompts, each with an optional Courage 3 response. Both registered Golden references agree on the base CP values; displayed music notes can conceal CP differences. The wiki lists 0 CP to enter rank 4 and 20 to enter rank 5; the GameFAQs row lists 20 for rank 4 (threshold convention differs). No Courage gate for the encounter itself.',
  prompts:[
   {text:'W-Well...',choices:[{text:'Exactly.',points:0},{text:'None of your business.',points:5},{text:'Quit bagging on her.',points:15,requires:{stat:'Courage',rank:3}}]},
   {text:'What should you do...?',choices:[{text:'Crack a joke',points:10},{text:'Badmouth Takeshi',points:5},{text:"Hold Chie's hand",points:15,requires:{stat:'Courage',rank:3}}]}
  ]
 },
 {
  id:'chariot-4-5',arcana:'Chariot',character:'Chie',rankFrom:4,rankTo:5,kind:'dialogue',source:'megatenwikiChie',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,
  sourceNote:'P4G Gameplay: Chie Satonaka. Rank 5 threshold is 20 points. Both listed prompts and all six selectable responses are retained; no option-level stat gate is listed.',
  prompts:[
   {text:'Mmmm... The meat and rice just flow through my veins...',choices:[{text:'Wolfing it down, huh?',points:5},{text:'Looks delicious.',points:10},{text:'You look so happy.',points:15}]},
   {text:"I hope she's not straining herself. Makes you worry, huh?",choices:[{text:"I'll look out for her.",points:15},{text:"Yukiko isn't that weak.",points:5},{text:'I worry more for you.',points:10,statGains:['Understanding']} ]}
  ]
 },
 {
  id:'priestess-1-2',arcana:'Priestess',character:'Yukiko',rankFrom:1,rankTo:2,kind:'dialogue',source:'megatenwikiYukiko',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,
  sourceNote:'P4G Gameplay: Yukiko Amagi. Rank 2 threshold is 0 points. The Rank 1 event lists two prompts and all five selectable responses; every listed Base CP value is 0.',
  prompts:[
   {text:'Do you think the culprit will come...?',choices:[{text:"I'm sure of it.",points:0},{text:'I doubt it.',points:0},{text:"No worries, I'll protect you.",points:0}]},
   {text:"You haven't yet asked Yukiko for her contact information.",choices:[{text:'Ask her straight out',points:0},{text:'Say it\'s for the investigation',points:0}]}
  ]
 },
 {
  id:'priestess-2-3',arcana:'Priestess',character:'Yukiko',rankFrom:2,rankTo:3,kind:'dialogue',source:'megatenwikiYukiko',confidence:'single_source',pointUnit:'CP',nextRankPoints:10,matchingArcanaMultiplier:1.51,
  sourceNote:'P4G Gameplay: Yukiko Amagi. Rank 3 threshold is 10 points. All three listed prompts and all eight selectable responses are retained; the first response in prompt 3 separately requires Courage Rank 4.',
  prompts:[
   {text:'Sensei recommended this book to me because it has details on a bunch of different job licenses...',choices:[{text:'Going to apply for one?',points:5},{text:'Sensei?',points:5}]},
   {text:'I was thinking something along the lines of an interior decorator... What do you think?',choices:[{text:'Sounds good.',points:10},{text:"What's that?",points:5},{text:'You decide.',points:0}]},
   {text:'W-Will you...?',choices:[{text:'Count me in!',points:15,requires:{stat:'Courage',rank:4}},{text:"I don't mind.",points:5},{text:"I dunno...",points:0}]}
  ]
 },
 {
  id:'hanged-man-1-2',arcana:'Hanged Man',character:'Naoki',rankFrom:1,rankTo:2,kind:'dialogue',source:'megatenwikiNaoki',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,startGate:{stat:'Understanding',rank:3},
  sourceNote:'P4G Gameplay: Naoki Konishi. Rank 2 threshold is 0 points. The Rank 1 event lists two prompts and all six selectable responses; every listed Base CP value is 0. Understanding Rank 3 is the separate Social Link start gate, not an option-level gate.',
  prompts:[
   {text:'> He expressed his gratitude...',choices:[{text:'No, thank you.',points:0},{text:'Thanks for what...?',points:0},{text:'It was a big help.',points:0}]},
   {text:'Um, I apologize for saying I hated you when I first met you.',choices:[{text:"I didn't mind.",points:0},{text:"You're usually more polite.",points:0},{text:'I was hurt.',points:0}]}
  ]
 },
 {
  id:'temperance-1-2',arcana:'Temperance',character:'Eri',rankFrom:1,rankTo:2,kind:'dialogue',source:'megatenwikiEri',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,startRequirement:'Work at the daycare once',
  sourceNote:'P4G Gameplay: Eri Minami. Rank 2 threshold is 0 points after the separate daycare-job start requirement. The Rank 1 event lists two prompts and all five selectable responses; every listed Base CP value is 0.',
  prompts:[
   {text:"I've been sitting here all this time...",choices:[{text:'Is something on your mind?',points:0},{text:'Are you feeling sick?',points:0}]},
   {text:"My husband is away, so... Heh... It's just the two of us, alone together in a dark house.",choices:[{text:'That sounds tough.',points:0},{text:"Yuuta's a good kid.",points:0},{text:'Just give it some time.',points:0}]}
  ]
 },
 {
  id:'devil-1-2',arcana:'Devil',character:'Sayoko',rankFrom:1,rankTo:2,kind:'dialogue',source:'megatenwikiSayoko',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,startRequirement:'Work at the hospital once',
  sourceNote:'P4G Gameplay: Sayoko Uehara. Rank 2 threshold is 0 points after the separate hospital-job start requirement. The Rank 1 event lists one prompt and all three selectable responses; every listed Base CP value is 0.',
  prompts:[
   {text:"Don't worry, no one'll see...",choices:[{text:'Stop it!',points:0},{text:"I'm not interested.",points:0},{text:'If you insist...',points:0}]}
  ]
 },
 {
  id:'tower-1-2',arcana:'Tower',character:'Shu',rankFrom:1,rankTo:2,kind:'dialogue',source:'megatenwikiShu',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,startRequirement:'Take the tutor job once',
  sourceNote:'P4G Gameplay: Shu Nakajima. Rank 2 threshold is 0 points after the separate tutor-job start requirement. The Rank 1 event lists two prompts and all six selectable responses; the Courage Rank 4 option gate and Diligence +3 stat gain are retained.',
  prompts:[
   {text:'If I think you\'re inadequate, I\'ll have you replaced immediately. Remember that.',choices:[{text:'Nice to meet you.',points:0},{text:"Don't worry about me.",points:0},{text:"Wow, you're a little prick.",points:0,requires:{stat:'Courage',rank:4}}]},
   {text:'> You feel confident that you should teach him:',choices:[{text:'Math',points:0},{text:'English',points:0},{text:'PE',points:0,statGains:['Diligence +3']} ]}
  ]
 },
 {
  id:'moon-1-2',arcana:'Moon',character:'Ai',rankFrom:1,rankTo:2,kind:'dialogue',source:'megatenwiki',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,
  sourceNote:'P4G Gameplay: Ai Ebihara. Rank 2 threshold is 0 points. The Rank 1 event lists three prompts and all six selectable responses; every listed Base CP value is 0. This is a common Rank 1 event before later relationship-route distinctions; no route is inferred.',
  prompts:[
   {text:'Just knowing everyone else is still stuck at school studying makes it feel great to be out here.',choices:[{text:"It's okay once in a while.",points:0},{text:"You shouldn't ditch class.",points:0}]},
   {text:'> Ai only seems to be concerned about her own shopping...',choices:[{text:'This is boring...',points:0},{text:"Alright, I'll come.",points:0}]},
   {text:'> Ai paid for everything with a gold card...',choices:[{text:'Got money to burn?',points:0},{text:'...Whose card is that?',points:0}]}
  ]
 },
 {
   "id": "strength-1-2-basketball",
   "arcana": "Strength",
   "character": "Kou",
   "branch": "basketball",
   "branchLabel": "Basketball club",
   "rankFrom": 1,
   "rankTo": 2,
   "kind": "dialogue",
   "source": "megatenwikiKou",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 0,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Kou Ichijo. The Rank 1 table lists all three prompts and eight selectable responses; all are 0 Base Points. This is the Basketball branch, separate from Soccer.",
   "prompts": [
     {
       "text": "Here, why don't you say something to the team?",
       "choices": [
         {
           "text": "Hi...",
           "points": 0
         },
         {
           "text": "Nice to meet you.",
           "points": 0
         },
         {
           "text": "I'm your new captain.",
           "points": 0
         }
       ]
     },
     {
       "text": "...You've played before, right?",
       "choices": [
         {
           "text": "I used to play all the time.",
           "points": 0
         },
         {
           "text": "A little.",
           "points": 0
         },
         {
           "text": "Nope, never.",
           "points": 0
         }
       ]
     },
     {
       "text": "I'll help you. Let's get this done and get outta here.",
       "choices": [
         {
           "text": "Help out",
           "points": 0
         },
         {
           "text": "Be an ass and leave",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "strength-2-3-basketball",
   "arcana": "Strength",
   "character": "Kou",
   "branch": "basketball",
   "branchLabel": "Basketball club",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiKou",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Kou Ichijo. The Rank 2 table lists all three prompts and eight selectable responses with Base CP. Target Rank 3 threshold is 30 points.",
   "prompts": [
     {
       "text": "Hey Protagonist, Aiya or Junes? You decide.",
       "choices": [
         {
           "text": "Aiya.",
           "points": 15
         },
         {
           "text": "Junes.",
           "points": 15
         },
         {
           "text": "Let's go home.",
           "points": 5
         }
       ]
     },
     {
       "text": "Well, I do like me some sweets...",
       "choices": [
         {
           "text": "I'm jealous.",
           "points": 5
         },
         {
           "text": "Not happy about it?",
           "points": 0
         },
         {
           "text": "Sounds like a pain...",
           "points": 0
         }
       ]
     },
     {
       "text": "You like sweets, Protagonist? Want me to get you some, too?",
       "choices": [
         {
           "text": "Sure.",
           "points": 5
         },
         {
           "text": "That's okay.",
           "points": 5
         }
       ]
     }
   ]
 },
 {
   "id": "strength-1-2-soccer",
   "arcana": "Strength",
   "character": "Daisuke",
   "branch": "soccer",
   "branchLabel": "Soccer club",
   "rankFrom": 1,
   "rankTo": 2,
   "kind": "dialogue",
   "source": "megatenwikiDaisuke",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 0,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Daisuke Nagase. The Rank 1 table lists both prompts and all six selectable responses; all are 0 Base Points. This is the Soccer branch, separate from Basketball.",
   "prompts": [
     {
       "text": "Here, why don't you say something to the team?",
       "choices": [
         {
           "text": "Hi...",
           "points": 0
         },
         {
           "text": "Nice to meet you.",
           "points": 0
         },
         {
           "text": "I'm your new captain.",
           "points": 0
         }
       ]
     },
     {
       "text": "You played much soccer before, Protagonist?",
       "choices": [
         {
           "text": "Plenty.",
           "points": 0
         },
         {
           "text": "A little.",
           "points": 0
         },
         {
           "text": "Not even once.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "strength-2-3-soccer",
   "arcana": "Strength",
   "character": "Daisuke",
   "branch": "soccer",
   "branchLabel": "Soccer club",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiDaisuke",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Daisuke Nagase. The Rank 2 table lists both prompts and all five selectable responses. The source separately states that the following Rank 3 event has no prompts; that no-prompt finding is not converted into dialogue. Target Rank 3 threshold is 20 points.",
   "prompts": [
     {
       "text": "Hey, Protagonist. Tear down the goals and clean up before you leave, alright?",
       "choices": [
         {
           "text": "Got it.",
           "points": 0,
           "statGains": [
             "Understanding +3"
           ]
         },
         {
           "text": "Why should I?",
           "points": 0
         }
       ]
     },
     {
       "text": "Still, it went pretty fast with three people.",
       "choices": [
         {
           "text": "Thanks for the help.",
           "points": 15
         },
         {
           "text": "I didn't ask you to do it.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "sun-1-2-music",
   "arcana": "Sun",
   "character": "Ayane",
   "branch": "music",
   "branchLabel": "Music club",
   "rankFrom": 1,
   "rankTo": 2,
   "kind": "dialogue",
   "source": "megatenwikiAyane",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 0,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Ayane Matsunaga. The Rank 1 table lists three prompts and all eight selectable responses; all are 0 Base Points. The Courage Rank 3 option gate and Understanding +3 stat gain are preserved separately. Music remains separate from Drama.",
   "prompts": [
     {
       "text": "So, Protagonist, have any experience with musical instruments?",
       "choices": [
         {
           "text": "I play all the time.",
           "points": 0
         },
         {
           "text": "Some...",
           "points": 0
         },
         {
           "text": "Never played in my life.",
           "points": 0
         }
       ]
     },
     {
       "text": "Do you have any questions, Senpai?",
       "choices": [
         {
           "text": "Where does the club play?",
           "points": 0
         },
         {
           "text": "Is there any drama here?",
           "points": 0
         },
         {
           "text": "Do you have a boyfriend?",
           "points": 0,
           "requires": {
             "stat": "Courage",
             "rank": 3
           }
         }
       ]
     },
     {
       "text": "> Cleanup looks like a big task for just one person...",
       "choices": [
         {
           "text": "Help out",
           "points": 0,
           "statGains": [
             "Understanding +3"
           ]
         },
         {
           "text": "Watch",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "sun-2-3-music",
   "arcana": "Sun",
   "character": "Ayane",
   "branch": "music",
   "branchLabel": "Music club",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiAyane",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 10,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Ayane Matsunaga. The Rank 2 table lists both prompts and all five selectable responses. Option-level Understanding Rank 3 gate and social-stat gains are retained; Ayane's social-stat gains are not affected by Social Link point modifiers. Target Rank 3 threshold is 10 points.",
   "prompts": [
     {
       "text": "I wish I had as much talent as you.",
       "choices": [
         {
           "text": "Effort is what matters.",
           "points": 5
         },
         {
           "text": "You do have talent.",
           "points": 10,
           "requires": {
             "stat": "Understanding",
             "rank": 3
           }
         },
         {
           "text": "Maybe you should give up.",
           "points": 0,
           "statGains": [
             "Courage +3"
           ]
         }
       ]
     },
     {
       "text": "> Cleanup looks like a big task for just one person...",
       "choices": [
         {
           "text": "Help out",
           "points": 10,
           "statGains": [
             "Understanding +3"
           ]
         },
         {
           "text": "Watch",
           "points": 5,
           "statGains": [
             "Diligence +3"
           ]
         }
       ]
     }
   ]
 },
 {
   "id": "sun-1-2-drama",
   "arcana": "Sun",
   "character": "Yumi",
   "branch": "drama",
   "branchLabel": "Drama club",
   "rankFrom": 1,
   "rankTo": 2,
   "kind": "dialogue",
   "source": "megatenwikiYumi",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 0,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Yumi Ozawa. The Rank 1 table lists both prompts and all six selectable responses; all are 0 Base Points. The Courage Rank 2 requirement remains an option-level gate. Drama remains separate from Music.",
   "prompts": [
     {
       "text": "Push the air out... Now, say \"Ahh\"!",
       "choices": [
         {
           "text": "Ahh...",
           "points": 0
         },
         {
           "text": "Argh!",
           "points": 0
         },
         {
           "text": "......",
           "points": 0
         }
       ]
     },
     {
       "text": "I'll see you next time. Come to practice, okay?",
       "choices": [
         {
           "text": "Okay.",
           "points": 0
         },
         {
           "text": "Yes, Ma'am!",
           "points": 0
         },
         {
           "text": "I want to quit.",
           "points": 0,
           "requires": {
             "stat": "Courage",
             "rank": 2
           }
         }
       ]
     }
   ]
 },
 {
   "id": "sun-2-3-drama",
   "arcana": "Sun",
   "character": "Yumi",
   "branch": "drama",
   "branchLabel": "Drama club",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiYumi",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 10,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Yumi Ozawa. The Rank 2 table lists all selectable responses and the source's answer-dependent prompt paths. The second prompt appears only after “What craze me is not...”; the third appears after either “What tempts me is not...” or “What taunts me is not...”. Preserve the branching rather than treating all three prompts as sequential. Target Rank 3 threshold is 10 points.",
   "prompts": [
     {
       "text": "The line began...",
       "choices": [
         {
           "text": "What tempts me is not...",
           "points": 0,
           "unlocksPrompt": "Prompt 3"
         },
         {
           "text": "What craze me is not...",
           "points": 0,
           "unlocksPrompt": "Prompt 2"
         },
         {
           "text": "What taunts me is not...",
           "points": 0,
           "unlocksPrompt": "Prompt 3"
         }
       ]
     },
     {
       "text": "Then it went...",
       "conditionNote": "Only appears after choosing “What craze me is not...” in the preceding prompt.",
       "choices": [
         {
           "text": "The light of the moon...",
           "points": 0
         },
         {
           "text": "The light of the star...",
           "points": 0
         },
         {
           "text": "The light in the sea...",
           "points": 0
         }
       ]
     },
     {
       "text": "...But I do want us to take it seriously, so give it a shot okay?",
       "conditionNote": "Only appears after choosing either “What tempts me is not...” or “What taunts me is not...” in the preceding prompt.",
       "choices": [
         {
           "text": "I'll give it my all!",
           "points": 15
         },
         {
           "text": "I'm not in the mood.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "jester-1-2",
   "arcana": "Jester",
   "character": "Adachi",
   "rankFrom": 1,
   "rankTo": 2,
   "kind": "dialogue",
   "source": "megatenwikiAdachi",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 0,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Tohru Adachi. The Jester Rank 1 event lists one prompt with both selectable responses, each 0 Base Points. Rank 2 threshold is 0 points. The source's later story-gated progression is not converted into ordinary dialogue ranks.",
   "prompts": [
     {
       "text": "It's not like the city at all.",
       "choices": [
         {
           "text": "You can say that again.",
           "points": 0
         },
         {
           "text": "It's not so bad.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "aeon-1-2",
   "arcana": "Aeon",
   "character": "Marie",
   "rankFrom": 1,
   "rankTo": 2,
   "kind": "dialogue",
   "source": "megatenwikiMarie",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 0,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Marie. The Aeon Rank 1 table lists all seven prompts and every selectable response, all at 0 Base Points. Rank 2 threshold is 0 points. Preserve the page's spoiler classification and keep this answer behind the existing deliberate reveal and identity safeguards.",
   "prompts": [
     {
       "text": "Y'know... I feel weird. It's like... nostalgic, for the smell and all.",
       "choices": [
         {
           "text": "Nostalgic?",
           "points": 0
         },
         {
           "text": "What smell?",
           "points": 0
         },
         {
           "text": "Because it's the countryside.",
           "points": 0
         }
       ]
     },
     {
       "text": "...You can't eat without money?",
       "choices": [
         {
           "text": "Want me to pay for it?",
           "points": 0
         },
         {
           "text": "We can come back later.",
           "points": 0
         },
         {
           "text": "You're kidding me, right?",
           "points": 0
         }
       ]
     },
     {
       "text": "What? What's going on here? Who's this!?",
       "choices": [
         {
           "text": "She's an acquaintance.",
           "points": 0
         },
         {
           "text": "She's a friend.",
           "points": 0
         },
         {
           "text": "She's my little sister.",
           "points": 0
         }
       ]
     },
     {
       "text": "...Is that okay?",
       "choices": [
         {
           "text": "There's no reason to decline.",
           "points": 0
         },
         {
           "text": "You should reserve yourself.",
           "points": 0
         },
         {
           "text": "That's great.",
           "points": 0
         }
       ]
     },
     {
       "text": "Hey, why's it called steak, anyway? Is it short for something?",
       "choices": [
         {
           "text": "It's short for 'Beefsteak.'",
           "points": 0
         },
         {
           "text": "It's short for 'Steak-out.'",
           "points": 0
         },
         {
           "text": "It's short for 'Steaaaaaaaaaak.'",
           "points": 0
         }
       ]
     },
     {
       "text": "...Your partner is a funny person.",
       "choices": [
         {
           "text": "That he is.",
           "points": 0
         },
         {
           "text": "He's just my friend.",
           "points": 0
         }
       ]
     },
     {
       "text": "Are there any other places we can go? I want to see more.",
       "choices": [
         {
           "text": "I'll show you around.",
           "points": 0
         },
         {
           "text": "You should go home now...",
           "points": 0
         },
         {
           "text": "Are you asking me to take you?",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "hanged-man-2-3",
   "arcana": "Hanged Man",
   "character": "Naoki",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiNaoki",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 0,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoki Konishi. The Hanged Man Rank 2 table lists both prompts and all seven selectable responses. Target Rank 3 threshold is 0 points. The Understanding Rank 3 requirement is a separate Social Link start gate, not a rank-up or option-level gate.",
   "prompts": [
     {
       "text": "I usually eat here a lot because it's so close to our place, but for some reason, I haven't eaten here recently.",
       "choices": [
         {
           "text": "Too busy?",
           "points": 5
         },
         {
           "text": "Tired of the food?",
           "points": 10
         },
         {
           "text": "Because of the murder?",
           "points": 5
         }
       ]
     },
     {
       "text": "I mean... What exactly is an admirable life, anyway?",
       "choices": [
         {
           "text": "Contributing to society.",
           "points": 5
         },
         {
           "text": "Making your parents happy.",
           "points": 10
         },
         {
           "text": "Leaving something behind.",
           "points": 0
         },
         {
           "text": "I don't know.",
           "points": 10
         }
       ]
     }
   ]
 },
 {
   "id": "tower-2-3",
   "arcana": "Tower",
   "character": "Shu",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiShu",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 10,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Shu Nakajima. The Tower Rank 2 table lists all three prompts and all eight selectable responses. Knowledge Rank 4 and Diligence Rank 5 are separate option-level gates; target Rank 3 threshold is 10 points.",
   "prompts": [
     {
       "text": "...If I get into a good college... Am I really set?",
       "choices": [
         {
           "text": "Of course.",
           "points": 0
         },
         {
           "text": "I don't know.",
           "points": 0
         },
         {
           "text": "I don't think so.",
           "points": 0
         }
       ]
     },
     {
       "text": "...Do you know what that means?",
       "choices": [
         {
           "text": "Sure I do.",
           "points": 5,
           "requires": {
             "stat": "Knowledge",
             "rank": 4
           }
         },
         {
           "text": "No, what?",
           "points": 0
         }
       ]
     },
     {
       "text": "Huh... Time's already up. We were still in the middle of that last question...",
       "choices": [
         {
           "text": "Wait until next time.",
           "points": 0
         },
         {
           "text": "I'll stay and help you.",
           "points": 5,
           "requires": {
             "stat": "Diligence",
             "rank": 5
           }
         }
       ]
     }
   ]
 },
 {
   "id": "strength-3-4-soccer-no-prompt",
   "arcana": "Strength",
   "character": "Daisuke",
   "branch": "soccer",
   "branchLabel": "Soccer club",
   "rankFrom": 3,
   "rankTo": 4,
   "kind": "no-prompt",
   "source": "megatenwikiDaisuke",
   "confidence": "single_source",
   "nextRankPoints": 10,
   "sourceNote": "P4G Gameplay: Daisuke Nagase. The page explicitly states that this rank has no prompts between the Rank 2 dialogue table and the Rank 4 table. Preserve this as a source-listed no-prompt finding, not an empty dialogue answer set. The target Rank 4 threshold is 10 points."
 },
 {
   "id": "hanged-man-3-4",
   "arcana": "Hanged Man",
   "character": "Naoki",
   "rankFrom": 3,
   "rankTo": 4,
   "kind": "dialogue",
   "source": "megatenwikiNaoki",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoki Konishi. Rank 4 threshold is 20 points. All two prompts and six responses are transcribed; the source's lunch-plan bonus is separate from dialogue Base CP.",
   "prompts": [
     {
       "text": "> Naoki is laughing like he's having a good time...",
       "choices": [
         {
           "text": "Ask him to tell another story",
           "points": 5
         },
         {
           "text": "Tell your own tale of failure",
           "points": 15
         },
         {
           "text": "Tell an American joke",
           "points": 5
         }
       ]
     },
     {
       "text": "> Naoki is biting his lip...",
       "choices": [
         {
           "text": "I'll go tell them off.",
           "points": 15
         },
         {
           "text": "You're not saying anything?",
           "points": 5
         },
         {
           "text": "Let the gossipers gossip.",
           "points": 15
         }
       ]
     }
   ]
 },
 {
   "id": "hanged-man-4-5",
   "arcana": "Hanged Man",
   "character": "Naoki",
   "rankFrom": 4,
   "rankTo": 5,
   "kind": "dialogue",
   "source": "megatenwikiNaoki",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoki Konishi. Rank 5 threshold is 20 points. The two source-listed prompts, all five choices and the Courage/Expression Rank 4 option-level requirements are preserved.",
   "prompts": [
     {
       "text": "> Naoki looks distressed...",
       "choices": [
         {
           "text": "Talk back to the lady ()",
           "points": 15,
           "requires": {
             "stat": "Courage",
             "rank": 4
           }
         },
         {
           "text": "Flatter the lady ()",
           "points": 15,
           "requires": {
             "stat": "Expression",
             "rank": 4
           }
         },
         {
           "text": "Keep quiet",
           "points": 0
         }
       ]
     },
     {
       "text": "I'm sorry... It's a little awkward to be around me, huh?",
       "choices": [
         {
           "text": "It's not your fault.",
           "points": 10
         },
         {
           "text": "Let's forget about it.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "hanged-man-5-6",
   "arcana": "Hanged Man",
   "character": "Naoki",
   "rankFrom": 5,
   "rankTo": 6,
   "kind": "dialogue",
   "source": "megatenwikiNaoki",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoki Konishi. Rank 6 threshold is 20 points. Both prompts and all five selectable responses are retained.",
   "prompts": [
     {
       "text": "......",
       "choices": [
         {
           "text": "That's a good idea.",
           "points": 15
         },
         {
           "text": "I don't know about that...",
           "points": 0
         }
       ]
     },
     {
       "text": "...I have to do it.",
       "choices": [
         {
           "text": "Good luck, Naoki.",
           "points": 0
         },
         {
           "text": "You've got other choices.",
           "points": 0
         },
         {
           "text": "You should think it over.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "hanged-man-6-7",
   "arcana": "Hanged Man",
   "character": "Naoki",
   "rankFrom": 6,
   "rankTo": 7,
   "kind": "dialogue",
   "source": "megatenwikiNaoki",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Naoki Konishi. Rank 7 threshold is 20 points. Both prompts and all six selectable responses are retained; the source's lunch-plan bonus is separate from dialogue Base CP.",
   "prompts": [
     {
       "text": "They got all suspicious of me suddenly. I wasn't expecting that at all.",
       "choices": [
         {
           "text": "I wouldn't have, either.",
           "points": 0
         },
         {
           "text": "Just forget about them.",
           "points": 0
         },
         {
           "text": "Don't worry them too much.",
           "points": 0
         }
       ]
     },
     {
       "text": "Am I really that pitiable...?",
       "choices": [
         {
           "text": "Yeah, you are.",
           "points": 0
         },
         {
           "text": "You're not the only one.",
           "points": 15
         },
         {
           "text": "I know what they mean.",
           "points": 5
         }
       ]
     }
   ]
 },
 {
   "id": "tower-3-4",
   "arcana": "Tower",
   "character": "Shu",
   "rankFrom": 3,
   "rankTo": 4,
   "kind": "dialogue",
   "source": "megatenwikiShu",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 30,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Shu Nakajima. Rank 4 threshold is 30 points. Both prompts and all six selectable responses are retained.",
   "prompts": [
     {
       "text": "What do you think of your school?",
       "choices": [
         {
           "text": "It's fun.",
           "points": 0
         },
         {
           "text": "It's strict.",
           "points": 5
         },
         {
           "text": "It's boring.",
           "points": 10
         }
       ]
     },
     {
       "text": "......",
       "choices": [
         {
           "text": "I'm a transfer student, too.",
           "points": 0
         },
         {
           "text": "Well, it is the countryside.",
           "points": 10
         },
         {
           "text": "Make friends with him.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "tower-4-5",
   "arcana": "Tower",
   "character": "Shu",
   "rankFrom": 4,
   "rankTo": 5,
   "kind": "dialogue",
   "source": "megatenwikiShu",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 15,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Shu Nakajima. Rank 5 threshold is 15 points. The two prompts and all five selectable responses are retained; Courage Rank 4 is an option-level gate and the source-listed Courage +3 gain is preserved.",
   "prompts": [
     {
       "text": "...They don't get what it means to learn at all.",
       "choices": [
         {
           "text": "That's just how it is.",
           "points": 5
         },
         {
           "text": "That's not true.",
           "points": 0
         }
       ]
     },
     {
       "text": "That place...",
       "choices": [
         {
           "text": "It's the law.",
           "points": 0
         },
         {
           "text": "You don't have to go.",
           "points": 0
         },
         {
           "text": "You're not the only one!",
           "points": 10,
           "requires": {
             "stat": "Courage",
             "rank": 4
           },
           "statGains": [
             "Courage +3"
           ]
         }
       ]
     }
   ]
 },
 {
   "id": "tower-5-6",
   "arcana": "Tower",
   "character": "Shu",
   "rankFrom": 5,
   "rankTo": 6,
   "kind": "dialogue",
   "source": "megatenwikiShu",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 25,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Shu Nakajima. Rank 6 threshold is 25 points. All three prompts and eight selectable responses are retained, including the Understanding +3 stat gain.",
   "prompts": [
     {
       "text": "Is there any bullying at your school?",
       "choices": [
         {
           "text": "Yes, there is.",
           "points": 0
         },
         {
           "text": "No, there isn't.",
           "points": 5
         },
         {
           "text": "Not that I know of...",
           "points": 0
         }
       ]
     },
     {
       "text": "Maybe that's not the same thing as bullying.",
       "choices": [
         {
           "text": "Just ignore them.",
           "points": 0
         },
         {
           "text": "Put some effort into it.",
           "points": 0
         },
         {
           "text": "Leave it to me.",
           "points": 10
         }
       ]
     },
     {
       "text": "It seems that I've been talking to you about things that really aren't relevant to my studies...",
       "choices": [
         {
           "text": "It's not like you.",
           "points": 5
         },
         {
           "text": "I don't mind.",
           "points": 5,
           "statGains": [
             "Understanding +3"
           ]
         }
       ]
     }
   ]
 },
 {
   "id": "tower-6-7",
   "arcana": "Tower",
   "character": "Shu",
   "rankFrom": 6,
   "rankTo": 7,
   "kind": "dialogue",
   "source": "megatenwikiShu",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 25,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Shu Nakajima. Rank 7 threshold is 25 points. All three prompts and seven selectable responses are retained.",
   "prompts": [
     {
       "text": "*sigh*",
       "choices": [
         {
           "text": "Were they a pain in the ass?",
           "points": 0
         },
         {
           "text": "Didn't you join in?",
           "points": 0
         }
       ]
     },
     {
       "text": "...They're all stupid.",
       "choices": [
         {
           "text": "You're just at that age.",
           "points": 0
         },
         {
           "text": "That's not true.",
           "points": 0
         }
       ]
     },
     {
       "text": "Um... You only come here because you're being paid to, right?",
       "choices": [
         {
           "text": "Of course.",
           "points": 0
         },
         {
           "text": "That's just one reason.",
           "points": 5
         },
         {
           "text": "That's not it.",
           "points": 15
         }
       ]
     }
   ]
 },
 {
   "id": "temperance-4-5",
   "arcana": "Temperance",
   "character": "Eri",
   "rankFrom": 4,
   "rankTo": 5,
   "kind": "dialogue",
   "source": "megatenwikiEri",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Eri Minami. Rank 5 threshold is 20 points. All four prompts and ten selectable responses are retained.",
   "prompts": [
     {
       "text": "I should have known better than to try. We're not related, so there's nothing I can do about it...",
       "choices": [
         {
           "text": "So, Yuuta can't love you?",
           "points": 0
         },
         {
           "text": "So, you can't love Yuuta?",
           "points": 0
         }
       ]
     },
     {
       "text": "Doesn't that make you feel better? Isn't that a wonderful idea?",
       "choices": [
         {
           "text": "You're right...",
           "points": 15
         },
         {
           "text": "It's a boring idea.",
           "points": 0
         },
         {
           "text": "It's not a good idea.",
           "points": 0
         }
       ]
     },
     {
       "text": "Honestly, though... I just want to go back to the city.",
       "choices": [
         {
           "text": "Why don't you go back?",
           "points": 0
         },
         {
           "text": "Why don't you take Yuuta?",
           "points": 0
         },
         {
           "text": "Just let it go.",
           "points": 5
         }
       ]
     },
     {
       "text": "Please, don't tell Yuu-kun... Or the other mothers.",
       "choices": [
         {
           "text": "I won't.",
           "points": 0
         },
         {
           "text": "Why would I?",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "temperance-5-6",
   "arcana": "Temperance",
   "character": "Eri",
   "rankFrom": 5,
   "rankTo": 6,
   "kind": "dialogue",
   "source": "megatenwikiEri",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 15,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Eri Minami. Rank 6 threshold is 15 points. Both prompts and all six selectable responses are retained; all listed Base CP values are zero.",
   "prompts": [
     {
       "text": "...Is she mad at me?",
       "choices": [
         {
           "text": "She's angry.",
           "points": 0
         },
         {
           "text": "She's not angry.",
           "points": 0
         },
         {
           "text": "Just apologize, Yuuta.",
           "points": 0
         }
       ]
     },
     {
       "text": "......",
       "choices": [
         {
           "text": "She doesn't hate you.",
           "points": 0
         },
         {
           "text": "Just give it time.",
           "points": 0
         },
         {
           "text": "Be a better kid, then.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "devil-4-5",
   "arcana": "Devil",
   "character": "Sayoko",
   "rankFrom": 4,
   "rankTo": 5,
   "kind": "dialogue",
   "source": "megatenwikiSayoko",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 15,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Sayoko Uehara. Rank 5 threshold is 15 points. All four prompts and eleven selectable responses are retained.",
   "prompts": [
     {
       "text": "Do you work here?",
       "choices": [
         {
           "text": "Only part-time...",
           "points": 0
         },
         {
           "text": "I'm a high school student.",
           "points": 0
         }
       ]
     },
     {
       "text": "But I won't be coming back here anymore...",
       "choices": [
         {
           "text": "What were you here for?",
           "points": 0
         },
         {
           "text": "Why are you wearing black?",
           "points": 0
         },
         {
           "text": "We should meet again.",
           "points": 0
         }
       ]
     },
     {
       "text": "...Don't ask what happened here.",
       "choices": [
         {
           "text": "...Okay.",
           "points": 5
         },
         {
           "text": "I'd rather not know.",
           "points": 5
         },
         {
           "text": "...I can't stay in here.",
           "points": 5
         }
       ]
     },
     {
       "text": "They only need me when they're my patients... In the end, they all leave me.",
       "choices": [
         {
           "text": "That's just how it is.",
           "points": 0
         },
         {
           "text": "It's good they get better.",
           "points": 0
         },
         {
           "text": "Why don't you switch jobs?",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "devil-5-6",
   "arcana": "Devil",
   "character": "Sayoko",
   "rankFrom": 5,
   "rankTo": 6,
   "kind": "dialogue",
   "source": "megatenwikiSayoko",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 20,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Sayoko Uehara. Rank 6 threshold is 20 points. All three prompts and seven selectable responses are retained; Understanding Rank 5 is an option-level requirement for one response.",
   "prompts": [
     {
       "text": "That was the first time anyone ever called me a slutty bitch to my face...",
       "choices": [
         {
           "text": "What happened?",
           "points": 0
         },
         {
           "text": "It's like a soap opera.",
           "points": 5
         }
       ]
     },
     {
       "text": "*sigh* The other nurses were just watching, with these stupid smirks on their faces.",
       "choices": [
         {
           "text": "That can't be helped.",
           "points": 0
         },
         {
           "text": "I wish I'd seen it.",
           "points": 0
         }
       ]
     },
     {
       "text": "What am I living for...?",
       "choices": [
         {
           "text": "Comfort her",
           "points": 15,
           "requires": {
             "stat": "Understanding",
             "rank": 5
           }
         },
         {
           "text": "Cheer her up",
           "points": 5
         },
         {
           "text": "Ignore her",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "devil-6-7",
   "arcana": "Devil",
   "character": "Sayoko",
   "rankFrom": 6,
   "rankTo": 7,
   "kind": "dialogue",
   "source": "megatenwikiSayoko",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 10,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Sayoko Uehara. Rank 7 threshold is 10 points. All three prompts and eight selectable responses are retained; the registered page lists the full Rank 6 event.",
   "prompts": [
     {
       "text": "> Sayoko isn't saying anything...",
       "choices": [
         {
           "text": "Did something happen?",
           "points": 0
         },
         {
           "text": "Are you not feeling well?",
           "points": 0
         },
         {
           "text": "Are we done here?",
           "points": 0
         }
       ]
     },
     {
       "text": "What am I doing...?",
       "choices": [
         {
           "text": "Don't blame yourself.",
           "points": 0
         },
         {
           "text": "It couldn't be helped.",
           "points": 0
         },
         {
           "text": "Think about what you did.",
           "points": 0
         }
       ]
     },
     {
       "text": "> Sayoko seems to be tormenting herself.",
       "choices": [
         {
           "text": "Watch her silently",
           "points": 0
         },
         {
           "text": "Say something to her",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "aeon-2-3",
   "arcana": "Aeon",
   "character": "Marie",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiMarie",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 10,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Marie. Aeon Rank 3 requires 10 points and the page notes this event is time-gated until May 1. All seven prompts and all eighteen selectable responses are retained. Summer-specific wording alternatives in the source are noted as platform/source variants and are not collapsed into one asserted scene.",
   "prompts": [
     {
       "text": "Hey, what do you do in the city?",
       "choices": [
         {
           "text": "Play around.",
           "points": 10
         },
         {
           "text": "Peoplewatch.",
           "points": 5
         },
         {
           "text": "There's nothing to do.",
           "points": 10
         }
       ]
     },
     {
       "text": "Chie, they might already have plans of their own. Don't just assume they can come along at a moment's notice.",
       "choices": [
         {
           "text": "I don't mind.",
           "points": 0
         },
         {
           "text": "If you want to.",
           "points": 0
         }
       ]
     },
     {
       "text": "> Chie is holding a green shirt...",
       "choices": [
         {
           "text": "I don't know.",
           "points": 0
         },
         {
           "text": "I think it's good.",
           "points": 0
         },
         {
           "text": "That's green, you know.",
           "points": 0
         }
       ]
     },
     {
       "text": "> Yukiko has a crimson skirt in her hands... (during summer, the source says a black skirt instead)",
       "choices": [
         {
           "text": "I don't know.",
           "points": 0
         },
         {
           "text": "I think it's good.",
           "points": 0
         },
         {
           "text": "That's an eye-catching color.",
           "points": 0
         }
       ]
     },
     {
       "text": "Why don't we all go together, then? The four of us!",
       "choices": [
         {
           "text": "Of course.",
           "points": 0
         },
         {
           "text": "If you want to.",
           "points": 0
         }
       ]
     },
     {
       "text": "Well... I don't really know. The meaning of friendship...? Hmmm...",
       "choices": [
         {
           "text": "There's meaning.",
           "points": 0
         },
         {
           "text": "You'll know once you have one.",
           "points": 0
         }
       ]
     },
     {
       "text": "Huh...? Me too?",
       "choices": [
         {
           "text": "Let's hurry.",
           "points": 10
         },
         {
           "text": "You're not going?",
           "points": 5
         },
         {
           "text": "It'll sell out.",
           "points": 0
         }
       ]
     }
   ]
 },
 {
   "id": "aeon-3-4",
   "arcana": "Aeon",
   "character": "Marie",
   "rankFrom": 3,
   "rankTo": 4,
   "kind": "dialogue",
   "source": "megatenwikiMarie",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 15,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Marie. Aeon Rank 4 requires 15 points and the page notes the later Rank 5 event is time-gated until July 24. All four prompts and ten selectable responses are retained, including the source's summer wording variation.",
   "prompts": [
     {
       "text": "You don't get tired of it?",
       "choices": [
         {
           "text": "It's fun.",
           "points": 10
         },
         {
           "text": "It's pretty much my duty.",
           "points": 5
         },
         {
           "text": "I skip it sometimes.",
           "points": 0
         }
       ]
     },
     {
       "text": "What are you guys doing? Out on a stroll?",
       "choices": [
         {
           "text": "I'm showing her the school.",
           "points": 0
         },
         {
           "text": "Come with us.",
           "points": 0
         }
       ]
     },
     {
       "text": "...I don't get it. Do Green and Red do that, too? (during summer, the source says green and black)",
       "choices": [
         {
           "text": "Of course.",
           "points": 0
         },
         {
           "text": "You spend youth with everyone.",
           "points": 0
         }
       ]
     },
     {
       "text": "Face yourself...",
       "choices": [
         {
           "text": "Let it go.",
           "points": 0
         },
         {
           "text": "Let's spend our youths.",
           "points": 0
         },
         {
           "text": "Wondering about your 'true self'?",
           "points": 0
         }
       ]
     }
   ]
 }
,
 {
   "id": "devil-2-3",
   "arcana": "Devil",
   "character": "Sayoko",
   "rankFrom": 2,
   "rankTo": 3,
   "kind": "dialogue",
   "source": "megatenwikiSayoko",
   "confidence": "single_source",
   "pointUnit": "CP",
   "nextRankPoints": 0,
   "matchingArcanaMultiplier": 1.51,
   "sourceNote": "P4G Gameplay: Sayoko Uehara. Devil Rank 3 threshold is 0 points. The Rank 2 source table lists one prompt and all three selectable responses with complete Base CP. Do not confuse this with the following Rank 3 table, whose third prompt has one blank Base CP cell and remains un-ingested as a complete transition.",
   "prompts": [
     {
       "text": "Would you like to study with me? Perhaps a subject that they don't teach in school, if you catch my drift...?",
       "choices": [
         {
           "text": "What do you mean?",
           "points": 5
         },
         {
           "text": "I'm not interested.",
           "points": 5
         },
         {
           "text": "Please, by all means.",
           "points": 0
         }
       ]
     }
   ]
 }
,
 // Newly transcribed complete mid-rank tables — registered P4G Gameplay pages.
 {id:'strength-5-6-basketball',arcana:'Strength',character:'Kou',branch:'basketball',branchLabel:'Basketball club',rankFrom:5,rankTo:6,kind:'dialogue',source:'megatenwikiKou',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Kou Ichijo. Basketball branch; target Rank 6 threshold: 20 points. Both prompts and all six selectable responses are retained, including all zero-point choices. The table explicitly labels Base Points.',prompts:[
  {text:'Hey. Practice over already?',choices:[{text:"It's been over for hours.",points:0},{text:"You've got some nerve...",points:5},{text:'Something wrong?',points:5}]},
  {text:"But me, I'm feeling like I've sunk to the bottom of the ocean.",choices:[{text:'Get a grip, man.',points:0},{text:'You just need a rest.',points:5},{text:"Let's go do something fun.",points:5}]}
 ]},
 {id:'strength-6-7-basketball',arcana:'Strength',character:'Kou',branch:'basketball',branchLabel:'Basketball club',rankFrom:6,rankTo:7,kind:'dialogue',source:'megatenwikiKou',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Kou Ichijo. Basketball branch; target Rank 7 threshold: 0 points. All three prompts and all eight selectable responses are retained, including zero-point options. The table explicitly labels Base Points.',prompts:[
  {text:"Hey, Protagonist, what's his problem? Is he sick or something?",choices:[{text:'You could say that...',points:0},{text:"It's something else.",points:0}]},
  {text:'Right?',choices:[{text:"You're right.",points:10},{text:'A real game? Impossible...',points:5},{text:'We gotta save Kou.',points:5}]},
  {text:'I got some dirt on a bunch of other guys too, so we should have no problem getting together a full team.',choices:[{text:"You're quite a strategist.",points:5},{text:"Isn't that blackmail...?",points:5},{text:'What about yourself?',points:5}]}
 ]},
 {id:'strength-4-5-soccer',arcana:'Strength',character:'Daisuke',branch:'soccer',branchLabel:'Soccer club',rankFrom:4,rankTo:5,kind:'dialogue',source:'megatenwikiDaisuke',confidence:'single_source',pointUnit:'CP',nextRankPoints:15,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Daisuke Nagase. Soccer branch; target Rank 5 threshold: 15 points. The sole prompt and all three selectable responses are retained, including zero-point choices. The table explicitly labels Base Points.',prompts:[
  {text:'Whatever... Girls are a pain in the ass, right, Protagonist?',choices:[{text:'Right on.',points:5},{text:"That's not true...",points:0},{text:'Quit showing off.',points:0}]}
 ]},
 {id:'strength-5-6-soccer',arcana:'Strength',character:'Daisuke',branch:'soccer',branchLabel:'Soccer club',rankFrom:5,rankTo:6,kind:'dialogue',source:'megatenwikiDaisuke',confidence:'single_source',pointUnit:'CP',nextRankPoints:10,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Daisuke Nagase. Soccer branch; target Rank 6 threshold: 10 points. The sole prompt and both selectable responses are retained. The Understanding 4 requirement is an option-level gate, separate from the rank threshold. The table explicitly labels Base Points.',prompts:[
  {text:'I have to do some family stuff today, though. Would next time be okay?',choices:[{text:'No problem.',points:5},{text:'Anything for you guys.',points:15,requires:{stat:'Understanding',rank:4}},{text:"Long as it's not a hassle...",points:0}]}
 ]},
 {id:'strength-6-7-soccer',arcana:'Strength',character:'Daisuke',branch:'soccer',branchLabel:'Soccer club',rankFrom:6,rankTo:7,kind:'dialogue',source:'megatenwikiDaisuke',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Daisuke Nagase. Soccer branch; target Rank 7 threshold: 20 points. All five prompts and all eleven selectable responses are retained, including zero-point options and the Expression +3 stat gain. The table explicitly labels Base Points.',prompts:[
  {text:'I have to do the class record today, so don\'t wait up for me.',choices:[{text:'If you say so.',points:0},{text:"It's okay, I'll wait.",points:0}]},
  {text:'Tell you what, we\'ll talk over mapo rice. My treat!',choices:[{text:'Sounds good.',points:5},{text:'You treated last time.',points:0,statGains:['Expression +3']}]},
  {text:'You think it could be related...?',choices:[{text:'Could be...',points:5},{text:'Maybe not...',points:0},{text:'What are we talking about?',points:0}]},
  {text:'What do you think?',choices:[{text:"We've got a problem.",points:5},{text:"It's Daisuke's problem.",points:0}]},
  {text:'> Kou is looking at you expectantly...',choices:[{text:'Count me in.',points:0},{text:'Count me out.',points:0}]}
 ]},
 {id:'sun-3-4-drama',arcana:'Sun',character:'Yumi',branch:'drama',branchLabel:'Drama club',rankFrom:3,rankTo:4,kind:'dialogue',source:'megatenwikiYumi',confidence:'single_source',pointUnit:'CP',nextRankPoints:0,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Yumi Ozawa. Drama branch; target Rank 4 threshold: 0 points. All three prompts and all six selectable responses are retained. The table explicitly labels Base Points.',prompts:[
  {text:'Huh...? Oh, er...what should I do? We\'re still..',choices:[{text:'Hurry, go see her.',points:0},{text:'Want me to come with you?',points:0}]},
  {text:'Wh-When did you get here!? Were you listening to me?',choices:[{text:'Yeah, I heard.',points:0},{text:'What are you talking about?',points:0}]},
  {text:'Yumi is trembling with anger...',choices:[{text:'Comfort her.',points:0},{text:'Don\'t say anything.',points:0}]}
 ]},
 {id:'sun-4-5-drama',arcana:'Sun',character:'Yumi',branch:'drama',branchLabel:'Drama club',rankFrom:4,rankTo:5,kind:'dialogue',source:'megatenwikiYumi',confidence:'single_source',pointUnit:'CP',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Yumi Ozawa. Drama branch; target Rank 5 threshold: 30 points. All three prompts and all eight selectable responses are retained, including zero-point choices. The table explicitly labels Base Points.',prompts:[
  {text:'...Was I wrong when I said that?',choices:[{text:'Yeah.',points:0},{text:'No.',points:5},{text:'It was how you said it.',points:5}]},
  {text:'...Anywhere but at home.',choices:[{text:'Is something wrong?',points:5},{text:'Your family will be worried?',points:0},{text:"I'll help.",points:5}]},
  {text:'Just forget about this, okay?',choices:[{text:'Okay.',points:5},{text:"I can't forget.",points:10}]}
 ]},
 {id:'sun-5-6-drama',arcana:'Sun',character:'Yumi',branch:'drama',branchLabel:'Drama club',rankFrom:5,rankTo:6,kind:'dialogue',source:'megatenwikiYumi',confidence:'single_source',pointUnit:'CP',nextRankPoints:40,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Yumi Ozawa. Drama branch; target Rank 6 threshold: 40 points. All four prompts and all eleven selectable responses are retained, including zero-point choices. The table explicitly labels Base Points.',prompts:[
  {text:'Protagonist-kun... Why are you...?',choices:[{text:'I was worried about you.',points:5},{text:'Just passing by.',points:5},{text:'I got hurt.',points:5}]},
  {text:"She's pushing herself too far. She's so stupid...",choices:[{text:'It must\'ve been tough.',points:0},{text:"She's your parent.",points:0},{text:'You should support her.',points:0}]},
  {text:"It's all because of my parents. They're both holding me back...",choices:[{text:"It can't be helped.",points:0},{text:'Stop acting like a child.',points:0},{text:'Take care of yourself, too.',points:5}]},
  {text:"It's not like you have anything to do with what's happening in my life.",choices:[{text:'Yes I do.',points:10},{text:"That's right I don't.",points:5}]}
 ]},
 {id:'sun-5-6-music',arcana:'Sun',character:'Ayane',branch:'music',branchLabel:'Music club',rankFrom:5,rankTo:6,kind:'dialogue',source:'megatenwikiAyane',confidence:'single_source',pointUnit:'CP',nextRankPoints:20,matchingArcanaMultiplier:1.51,classificationNote:'The source lists a scene-level “Talk to her” / “Leave her alone” choice before the CP-bearing dialogue. That scene choice is stored separately in sceneChoices and is not counted as a rank-point prompt. The CP-bearing prompt retains its three selectable responses and stat effects.',sceneChoices:[{text:'Talk to her',effect:'Scene progression; no Base CP listed'},{text:'Leave her alone',effect:'Scene progression; no Base CP listed'}],sourceNote:'P4G Gameplay: Ayane Matsunaga. Music branch; target Rank 6 threshold: 20 points. The subsequent CP-bearing prompt lists three responses: +5 with Expression +3, 0 with Courage +3, and +15 requiring Understanding 3. The table explicitly labels Base Points.',prompts:[
  {text:"I can't... I can't do it...",choices:[{text:"Don't worry, you can do it!",points:5,statGains:['Expression +3']},{text:'But who else is there?',points:0,statGains:['Courage +3']},{text:"It's okay to mess up.",points:15,requires:{stat:'Understanding',rank:3}}]}
 ]},
 {id:'emperor-9-10-no-prompt',arcana:'Emperor',character:'Kanji',rankFrom:9,rankTo:10,kind:'no-prompt',source:'megatenwikiKanji',confidence:'single_source',nextRankPoints:0,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Kanji Tatsumi. The page explicitly states “No prompts” after the ordinary Rank 9 event and before the Rank 10 section. Represent this as a source-listed no-prompt transition, not an empty dialogue record. Target Rank 10 threshold is 0 points. The separate post-max event is excluded.'},
{id:'strength-9-10-soccer-no-prompt',arcana:'Strength',character:'Daisuke',branch:'soccer',branchLabel:'Soccer club',rankFrom:9,rankTo:10,kind:'no-prompt',source:'megatenwikiDaisuke',confidence:'single_source',nextRankPoints:30,matchingArcanaMultiplier:1.51,sourceNote:'P4G Gameplay: Daisuke Nagase. The page explicitly states that the Soccer Rank 9 event has no prompts for the following rank-up. Represent this as a source-listed no-prompt transition, not an empty dialogue record. Target Rank 10 threshold is 30 points.'}
];
const socialProgressionTriggeredAnswers=[
 {id:'nanako-post-void-quest-omelette',character:'Nanako',arcana:'Justice',kind:'triggered-story',
  trigger:{type:'dungeon-clear',dungeon:'Void Quest',windowStart:'2011-08-01',windowEnd:'2011-08-12',description:'Appears after the player clears Void Quest; this is a game-state trigger, not a fixed calendar-date event.'},
  prompt:'What kind of omelette should you make?',
  choices:[
   {text:'Orthodox, ketchup flavored',effect:'Average relationship increase',best:false},
   {text:'Asian American, soy flavored',effect:'Most relationship points: +2 base; +3 with a matching Justice Persona',basePoints:2,matchingArcanaPoints:3,best:true},
   {text:'Herb filled, Provence style',effect:'Average relationship increase',best:false},
   {text:'Aromatic, Mediterranean style',effect:'Least relationship increase',best:false}
  ],
  bestAnswer:'Asian American, soy flavored',
  matchingPersona:{arcana:'Justice',multiplierAssumption:'The matching-Arcana bonus applies when a Justice Persona is in stock.'},
  confidence:'Cross-source answer; target-platform capture unavailable.',
  sourceIds:['zoelWalkthrough','neoseekerVoidQuest','nanakoWiki'],
  note:'The four relative outcome labels are from the Neoseeker Golden walkthrough. Zoel and the Nanako Social Link reference support +2 base / +3 with a matching Justice Persona for the best option. Exact point values for the other three options are not asserted.'
 }
];
const socialPlanSources={
 zoelWalkthrough:{label:'GameFAQs · Zoel Persona 4 Golden walkthrough',url:'https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387'},
 neoseekerVoidQuest:{label:'Neoseeker · Void Quest walkthrough',url:'https://www.neoseeker.com/p4golden/Void_Quest'},
 nanakoWiki:{label:'Megami Tensei Wiki · Nanako Social Link',url:'https://megamitensei.fandom.com/wiki/Social_Link/Nanako_Dojima'},
 adachi:{label:'Megami Tensei Wiki · Adachi Social Link',url:'https://www.megatenwiki.com/wiki/Gameplay%3ATohru_Adachi'},
 keyDates:{label:'PlayStation Trophies · Golden key dates',url:'https://www.playstationtrophies.org/game/persona-4-golden-ps4/guide/persona-4-golden-key-dates-list'},
 marie:{label:'Evergamer · Marie Social Link guide',url:'https://persona4revival.evergamer.com/marie-social-link'},
 nanako:{label:'ArcanaFuse · Nanako Social Link guide',url:'https://arcanafuse.com/p4-golden/social-links/nanako-dojima/'},
 dojima:{label:'Quest Compendium · Dojima Social Link',url:'https://questcompendium.com/guides/persona-4-golden/ryotaro-dojima/'},
 stats:{label:'Megami Tensei Wiki · Social Stats',url:'https://megatenwiki.com/wiki/Social_Stats'},
 jobs:{label:'Evergamer · Social Stats and jobs',url:'https://persona4revival.evergamer.com/social-stats'},
 level:{label:'LastWord on Gaming · Recommended boss levels',url:'https://lastwordongaming.com/2023/02/15/persona-4-golden-recommended-boss-level-guide/'},
 levelOverview:{label:'Evergamer · Golden boss level table',url:'https://persona4revival.evergamer.com/persona-4-bosses'},
 socialLinks:{label:'GameFAQs · Social Link rank requirements',url:'https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links'},
 party:{label:'GameFAQs · Social Link abilities',url:'https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/gameplay-mechanics'}
};
const socialProgressionDeadlineData=[
 {id:'jester-hard',arcana:'Jester',date:'2011-11-01',kind:'hard-cutoff',targetRank:6,confidence:'high',sourceIds:['adachi','keyDates'],reward:'Magatsu-Izanagi fusion key item'},
 {id:'aeon-conservative',arcana:'Aeon',date:'2011-12-22',kind:'conservative-target',confidence:'medium',sourceIds:['marie','keyDates'],reward:'Old Bamboo Comb · Kaguya fusion · Golden bonus route'},
 {id:'justice-lockout',arcana:'Justice',lockoutAfter:'2011-11-03',returns:'2012-01-23',kind:'temporary-story-lockout',confidence:'high',sourceIds:['nanako','keyDates']},
 {id:'hierophant-lockout',arcana:'Hierophant',lockoutAfter:'2011-11-02',returns:'2012-01-24',kind:'temporary-story-lockout',confidence:'high',sourceIds:['dojima','keyDates']},
 {id:'general-final-window',date:'2012-02-05',kind:'general-availability-window',confidence:'medium',sourceIds:['keyDates']}
];
const socialStatMilestones=[
 {stat:'Expression',rank:3,kind:'required-gate',confidence:'high',sourceIds:['dojima','nanako'],window:'Before the next family-link rank gate',identityArcanas:['Hierophant','Justice'],affects:[{arcana:'Hierophant',label:'Dojima rank 4 gate'},{arcana:'Justice',label:'Nanako rank 4 gate'}],genericLabel:'Family-link rank gate · names hidden until encounter confirmation',note:'Expression 3 is the next clear target for the currently tracked family-link ranks.'},
 {stat:'Knowledge',rank:3,kind:'required-gate',confidence:'high',sourceIds:['stats','socialLinks'],window:'Before starting the Velvet Room request',identityArcana:'Empress',affects:[{arcana:'Empress',label:'Margaret unlock'}],genericLabel:'Velvet Room Social Link unlock · identity details hidden',note:'This requirement applies once the associated encounter is confirmed.'},
 {stat:'Diligence',rank:3,kind:'required-gate',confidence:'high',sourceIds:['jobs'],window:'Before accepting the hospital job',affects:['Hospital job'],note:'The hospital job requires Diligence 3.'},
 {stat:'Courage',rank:3,kind:'recommended-target',confidence:'medium',sourceIds:['socialLinks','stats'],window:'Before the relevant dialogue choices and later link access',identityArcanas:['Chariot','Sun','Moon'],affects:[{arcana:'Chariot',label:'Chariot dialogue bonus'},{arcana:'Sun',label:'Sun dialogue bonus'},{arcana:'Moon',label:'Moon link access'}],genericLabel:'Dialogue bonus and later access target · details hidden until confirmation'},
 {stat:'Understanding',rank:3,kind:'disputed-requirement',confidence:'disputed',sourceIds:['stats','socialLinks'],window:'Before the relevant link introduction',identityArcana:'Hanged Man',affects:[{arcana:'Hanged Man',label:'Hanged Man introduction'}],genericLabel:'Disputed Social Link access requirement · identity details hidden',note:'Some guides list this gate and others do not. Do not treat it as universally mandatory.'},
 {stat:'Expression',rank:4,kind:'required-gate',confidence:'high',sourceIds:['dojima'],window:'Before the next Dojima rank gate',identityArcana:'Hierophant',minLinkRank:4,affects:[{arcana:'Hierophant',label:'Dojima rank 5 gate'}]},
 {stat:'Expression',rank:5,kind:'required-gate',confidence:'high',sourceIds:['nanako'],window:'Before the later Nanako rank gate',identityArcana:'Justice',minLinkRank:5,affects:[{arcana:'Justice',label:'Nanako rank 6 gate'}]},
 {stat:'Knowledge',rank:5,kind:'required-gate',confidence:'high',sourceIds:['socialLinks','keyDates'],targetDate:'2011-10-21',identityArcana:'Fortune',affects:[{arcana:'Fortune',label:'Fortune link unlock'}],genericLabel:'Later Social Link unlock · identity details hidden',note:'Reach this target by October 21; the exact date stays behind the seven-day boundary.'},
 {stat:'Courage',rank:5,kind:'required-gate',confidence:'high',sourceIds:['socialLinks','keyDates'],targetDate:'2011-10-21',identityArcana:'Fortune',affects:[{arcana:'Fortune',label:'Fortune link unlock'}],genericLabel:'Later Social Link unlock · identity details hidden',note:'Reach this target by October 21; the exact date stays behind the seven-day boundary.'},
 {stat:'Understanding',rank:5,kind:'optional-goal',confidence:'medium',sourceIds:['jobs','socialLinks'],window:'Before taking the optional Tutor job',identityArcana:'Tower',affects:[{arcana:'Tower',label:'Tower link via Tutor job'}],genericLabel:'Optional Tutor job goal · link details hidden',note:'Optional route, not a main-story requirement.'}
];
const protagonistLevelBands=[
 {stage:1,min:12,max:15,kind:'recommended-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:2,min:23,max:28,kind:'recommended-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:3,min:35,max:40,kind:'recommended-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:4,min:45,max:45,kind:'approximate-target',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:5,min:50,max:55,kind:'recommended-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:6,min:60,max:null,kind:'minimum-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:7,min:75,max:null,kind:'minimum-range',source:'level',sourceIds:['level','levelOverview'],confidence:'medium'},
 {stage:8,min:80,max:80,kind:'recommended-target',alternateBossLevel:90,source:'level',sourceIds:['level','levelOverview'],confidence:'medium'}
];
