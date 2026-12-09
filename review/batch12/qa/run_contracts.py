from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parent.parent/'repo'
html=(root/'index.html').read_text()
html=re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(root/m[1]).read_text()+'\n</script>',html)
mock="<script>window.__testStore=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>__testStore.get(k)??null,setItem:(k,v)=>__testStore.set(k,String(v)),removeItem:k=>__testStore.delete(k)}});window.confirm=()=>true;</script>"
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); page=b.new_page(viewport={'width':1440,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html.replace('<head>','<head>'+mock,1),wait_until='domcontentloaded');page.wait_for_selector('body:not(.not-ready)');
 print(json.dumps(page.evaluate('''()=>({calendar:calendarCoverageAuditSummary().byStatus,profiles:Object.values(personaFusionIngredientIndex).filter(x=>p13Profile(x.name)).length,profileSample:Object.keys(p13Profile(Object.values(personaFusionIngredientIndex).find(x=>x.level>40).name)),learnRows:Object.values(personaFusionIngredientIndex).reduce((n,x)=>n+(p13Profile(x.name)?.learnset?.length||0),0),skillCatalog:personaSkillCatalog.length,rankSlots:rc2Data.social.length,wordingCount:Object.keys(rc2Data.wording).length,normalPairs:Object.values(personaFusionRecipes).reduce((n,x)=>n+x.length,0),normalTargets:Object.keys(personaFusionRecipes).length,special:personaSpecialFusionRecipes.length,quests:quests.length,questLifecycle:Object.keys(rc2Data.quests).length,coverage:coverageAudit().filter(x=>x.group==='Velvet Room').map(x=>({name:x.name,count:x.count})),enemy:rcData.enemies.length,boss:p14BossData.length,gear:rcData.gear.length,cons:rcData.cons.length,mat:rcData.materials.length})'''),indent=2))
 if '--tests' in sys.argv:
  for file in ['release-contract.js','release-supplement.js','release-reconciliation.js','release-research.js','release-batch6.js','release-batch7.js','release-batch8.js','release-batch9.js','release-batch10.js','release-batch11.js','release-batch12.js']:
   if not (root/'tests'/file).exists():continue
   r=page.evaluate((root/'tests'/file).read_text()); print(file,sum(x['ok'] for x in r),'/',len(r)); print('failures:',[x['label'] for x in r if not x['ok']]); (Path(__file__).resolve().parent/(file+'.json')).write_text(json.dumps(r,indent=2))
 print('page errors',errors); b.close()
