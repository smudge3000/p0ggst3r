from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys
root=Path(__file__).resolve().parent.parent/'repo'
html=(root/'index.html').read_text();html=re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(root/m[1]).read_text()+'\n</script>',html)
mock="<script>window.__testStore=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>__testStore.get(k)??null,setItem:(k,v)=>__testStore.set(k,String(v)),removeItem:k=>__testStore.delete(k)}});window.confirm=()=>true;</script>"
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1440,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html.replace('<head>','<head>'+mock,1),wait_until='domcontentloaded');page.wait_for_selector('body:not(.not-ready)');
 r=page.evaluate((root.parent/'qa'/'sweep.js').read_text());(root.parent/'qa'/((sys.argv[1] if len(sys.argv)>1 else 'initial')+'-sweep-private.json')).write_text(json.dumps(r,indent=2)); print(json.dumps({**r,'pageErrors':errors},indent=2)[:10000]);b.close()
