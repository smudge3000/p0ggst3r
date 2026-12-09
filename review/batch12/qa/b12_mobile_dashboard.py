from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parent.parent/'repo'
html=(root/'index.html').read_text();html=re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(root/m[1]).read_text()+'\n</script>',html)
mock="<script>window.__testStore=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>__testStore.get(k)??null,setItem:(k,v)=>__testStore.set(k,String(v)),removeItem:k=>__testStore.delete(k)}});window.confirm=()=>true;</script>"
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);ctx=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);pg=ctx.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_content(html.replace('<head>','<head>'+mock,1),wait_until='domcontentloaded');pg.wait_for_selector('body:not(.not-ready)')
 pg.evaluate("()=>{state={...cloneInitial(),date:'2011-06-01',links:{...initial.links,Priestess:3,Chariot:3,Magician:3}};rcClearSession();go('Today')}")
 pg.locator('#menuToggle').tap();pg.locator('#nav [data-go="Social links"]').tap();table=pg.locator('.social-directory-table');assert table.is_visible();print('PASS Touch navigation to Social Links')
 info=pg.evaluate('''()=>{let row=[...document.querySelectorAll('.social-directory-row')].find(x=>x.querySelector('[data-field="links.Priestess"]')),cells=[...row.children],rects=cells.map(x=>x.getBoundingClientRect());return {stacked:rects.every((r,i)=>!i||r.top>=rects[i-1].bottom-1),labels:cells.map(x=>getComputedStyle(x,'::before').content),width:document.documentElement.scrollWidth,view:window.innerWidth}}''');assert info['stacked'] and all('none'!=x for x in info['labels']) and info['width']<=info['view']+1;print('PASS 390px dashboard cells stack, each has a visible label, no page overflow')
 # Touch filter control; filter should not change stored progress.
 before=pg.evaluate('localStorage.getItem(key)');pg.locator('#socialDirectoryFilter').select_option('tracked');assert pg.locator('.social-directory-row').count()>=1 and pg.evaluate('localStorage.getItem(key)')==before;print('PASS Filtering tracked links preserves stored progress')
 assert not errors;print('Page errors:',errors);b.close()
