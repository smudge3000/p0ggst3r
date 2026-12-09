from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parent.parent/'repo'
html=(root/'index.html').read_text();html=re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(root/m[1]).read_text()+'\n</script>',html)
mock="<script>window.__testStore=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>__testStore.get(k)??null,setItem:(k,v)=>__testStore.set(k,String(v)),removeItem:k=>__testStore.delete(k)}});window.confirm=()=>true;</script>"
with sync_playwright() as p:
 print('WebKit executable installed:',Path(p.webkit.executable_path).exists());b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);ctx=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,accept_downloads=True);page=ctx.new_page();page.set_default_timeout(4000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html.replace('<head>','<head>'+mock,1),wait_until='domcontentloaded');page.wait_for_selector('body:not(.not-ready)')
 def check(label,fn):
  try: assert fn();print('PASS',label)
  except Exception as e: print('FAIL',label,repr(e))
 def nav(name):
  if not page.locator('#nav').is_visible() or page.locator('#nav').get_attribute('aria-hidden')=='true': page.locator('#menuToggle').tap()
  page.locator(f'#nav [data-go="{name}"]').tap();return page.locator('main').inner_text().strip()!=''
 check('touch menu opens and closes',lambda: (page.locator('#menuToggle').tap(),page.locator('#menuToggle').get_attribute('aria-expanded')=='true',page.locator('#menuToggle').tap(),page.locator('#menuToggle').get_attribute('aria-expanded')=='false')[1::2]==(True,True))
 for name in ['Calendar','Library','Personas','Inventory','My save','Today']:
  check('touch navigation and 390px overflow '+name,lambda name=name:nav(name) and page.evaluate('document.documentElement.scrollWidth<=391'))
 check('read-only calendar taps do not write saved bytes',lambda: nav('Calendar') and page.evaluate('''()=>{window.__before=localStorage.getItem(key);return true}''') and (page.locator('[data-act=p1CalMode][data-tab=Week]').tap() is None) and (page.locator('[data-act=p1CalShift][data-offset="1"]').tap() is None) and page.evaluate('localStorage.getItem(key)===window.__before'))
 nav('My save');fixture=page.evaluate('''()=>({...cloneInitial(),level:25,notes:'Batch 7 synthetic import only',unknownFutureField:{preserve:123}})''');raw=json.dumps(fixture).encode();file={'name':'synthetic.json','mimeType':'application/json','buffer':raw}
 def cancel():
  page.evaluate('''()=>{window.__before=localStorage.getItem(key);window.__importSeen=false;window.confirm=()=>{window.__importSeen=true;return false}}''');page.locator('#importfile').set_input_files(file);page.wait_for_function('window.__importSeen');return page.evaluate('localStorage.getItem(key)===window.__before')
 check('import cancel preserves synthetic bytes',cancel)
 def imp():
  page.evaluate('window.confirm=()=>true');page.locator('#importfile').set_input_files(file);page.wait_for_function('state.level===25');return page.evaluate('''()=>state.unknownFutureField.preserve===123&&JSON.parse(localStorage.getItem(key)).level===25''')
 check('real file input imports synthetic save and retains unknown fields',imp)
 def exp():
  with page.expect_download(timeout=5000) as d: page.locator('[data-act=export]').tap()
  return json.loads(d.value.path().read_text())==page.evaluate('JSON.parse(JSON.stringify(state))')
 check('actual browser download bytes match current state',exp)
 def invalid_import():
  page.evaluate("()=>{window.__invalidAlert=false;window.__invalidBefore=localStorage.getItem(key);window.alert=()=>{window.__invalidAlert=true};window.confirm=()=>true}")
  bad={**fixture,'roster':[{}]};page.locator('#importfile').set_input_files({'name':'invalid.json','mimeType':'application/json','buffer':json.dumps(bad).encode()});page.wait_for_function('window.__invalidAlert');return page.evaluate('localStorage.getItem(key)===window.__invalidBefore&&state.unknownFutureField.preserve===123')
 check('malformed roster file rejected without overwriting stored save',invalid_import)
 def rejected_quantity_file():
  page.evaluate("()=>{window.__invalidAlert=false;window.__invalidBefore=localStorage.getItem(key);window.alert=()=>{window.__invalidAlert=true};window.confirm=()=>true}")
  bad={**fixture,'inventory':{'Goho-M':{'toString':None}}};page.locator('#importfile').set_input_files({'name':'bad-quantity.json','mimeType':'application/json','buffer':json.dumps(bad).encode()});page.wait_for_function('window.__invalidAlert');return page.evaluate('localStorage.getItem(key)===window.__invalidBefore&&state.level===25')
 check('Malformed quantity import leaves prior save intact',rejected_quantity_file)
 def failed_write():
  page.evaluate("()=>{window.__invalidAlert=false;window.__invalidBefore=localStorage.getItem(key);window.__oldWrite=localStorage.setItem;localStorage.setItem=()=>{throw Error('synthetic quota failure')};window.alert=()=>{window.__invalidAlert=true};window.confirm=()=>true}")
  changed={**fixture,'level':26};page.locator('#importfile').set_input_files({'name':'failed-write.json','mimeType':'application/json','buffer':json.dumps(changed).encode()});page.wait_for_function('window.__invalidAlert');result=page.evaluate('localStorage.getItem(key)===window.__invalidBefore&&state.level===25&&!storageOK');page.evaluate('localStorage.setItem=window.__oldWrite');return result
 check('Failed persistence cannot announce a completed replacement',failed_write)
 def protected_raw():
  page.evaluate("()=>{window.__invalidAlert=false;window.__oldWrite=localStorage.setItem;localStorage.setItem(key,'{synthetic bad JSON');invalidSaveRaw='{synthetic bad JSON';storageWriteBlocked=true;localStorage.setItem=()=>{throw Error('synthetic quota failure')};window.alert=()=>{window.__invalidAlert=true};window.confirm=()=>true}")
  page.locator('#importfile').set_input_files(file);page.wait_for_function('window.__invalidAlert');result=page.evaluate("storageWriteBlocked&&invalidSaveRaw==='{synthetic bad JSON'&&localStorage.getItem(key)===invalidSaveRaw");page.evaluate('localStorage.setItem=window.__oldWrite');
  with page.expect_download(timeout=5000) as d: page.locator('[data-act=export]').tap()
  return result and d.value.path().read_text()=='{synthetic bad JSON'
 check('Failed recovery preserves protected raw bytes for export',protected_raw)
 def working_export():
  page.evaluate('change(()=>state.level=27)');raw=page.evaluate('localStorage.getItem(key)');
  with page.expect_download(timeout=5000) as d: page.locator('[data-act=exportSession]').tap()
  download=d.value;return download.suggested_filename=='inaba-working-session.json' and json.loads(download.path().read_text())==page.evaluate('JSON.parse(JSON.stringify(state))') and page.evaluate('localStorage.getItem(key)')==raw
 check('Separate working-session download preserves protected original bytes',working_export)
 print('Page errors:',errors);b.close()
