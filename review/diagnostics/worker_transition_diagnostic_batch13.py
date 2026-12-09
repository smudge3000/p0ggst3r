"""Independent private QA: exact Batch 11 -> Batch 12 -> Batch 11 worker transitions.
Run only on an allowed isolated loopback HTTPS origin, with disposable synthetic saves.
No simulated storage, forced worker activation, cache deletion, or live-site access.
Requires Python Playwright, installed Chromium, and a local test certificate/key.
"""
import argparse, hashlib, json, re, ssl, threading, time
from pathlib import Path
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
KEY = 'inaba-log-v01'
SCOPE = '/inaba-qa/'
PREFIX = 'inaba-release:' + SCOPE + ':'
MIME = {'.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.png': 'image/png', '.webmanifest': 'application/manifest+json'}

def release(root):
    sw = (root / 'sw.js').read_text()
    cache_id = re.search(r"const CACHE='([^']+)'", sw).group(1)
    assets = re.findall(r"'([^']+)'", re.search(r'const ASSETS=\[(.*?)\];', sw, re.S).group(1))
    expected = {SCOPE + a.removeprefix('./'): hashlib.sha256((root / ('index.html' if a == './' else a.removeprefix('./'))).read_bytes()).hexdigest() for a in assets}
    return {'cache': PREFIX + cache_id, 'assets': expected, 'root': root}

def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--parent', type=Path, default=ROOT/'parent')
    args.add_argument('--candidate', type=Path, default=ROOT/'repo')
    args.add_argument('--tls-key', type=Path, required=True)
    args.add_argument('--tls-cert', type=Path, required=True)
    args.add_argument('--chromium-executable', default=None, help='Optional authorized installed executable; no policy override')
    opts = args.parse_args()
    old, new = release(opts.parent.resolve()), release(opts.candidate.resolve())
    assert old['cache'].endswith('release-12') and new['cache'].endswith('release-13'), 'Use exact Batch 11 and Batch 12 candidates'
    assert old['assets'].keys() == new['assets'].keys()
    active = {'root': old['root']}
    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            u = unquote(urlsplit(self.path).path)
            if u == '/qa-monitor/':
                body=b'<!doctype html><title>Private worker QA monitor</title>'; self.send_response(200); self.send_header('Content-Type','text/html; charset=utf-8'); self.send_header('Cache-Control','no-store'); self.send_header('Content-Length',str(len(body))); self.end_headers(); self.wfile.write(body); return
            if not u.startswith(SCOPE):
                self.send_error(404); return
            root = active['root']
            target = (root / (u[len(SCOPE):] or 'index.html')).resolve()
            if root not in target.parents or not target.is_file():
                self.send_error(404); return
            body = target.read_bytes()
            self.send_response(200); self.send_header('Content-Type', MIME.get(target.suffix,'application/octet-stream')); self.send_header('Cache-Control','no-store'); self.send_header('Content-Length',str(len(body))); self.end_headers(); self.wfile.write(body)
        def log_message(self, fmt, *args): print('HTTP SERVER', fmt % args, flush=True)
    server = ThreadingHTTPServer(('127.0.0.1',0), Handler)
    tls = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER); tls.load_cert_chain(str(opts.tls_cert), str(opts.tls_key)); server.socket = tls.wrap_socket(server.socket, server_side=True)
    threading.Thread(target=server.serve_forever,daemon=True).start()
    origin = f'https://127.0.0.1:{server.server_port}{SCOPE}'
    completed = []
    def ok(label): completed.append(label); print('PASS',label,flush=True)
    try:
        with sync_playwright() as p:
            kwargs = {'headless': True}
            if opts.chromium_executable: kwargs['executable_path'] = opts.chromium_executable
            browser = p.chromium.launch(**kwargs)
            try:
                # The runner installs the disposable QA root CA into its trust store.
                # Keep normal TLS verification enabled; do not bypass certificate errors.
                ctx = browser.new_context(service_workers='allow', viewport={'width':390,'height':844})
                ctx.add_init_script('''(()=>{const sw=navigator.serviceWorker;if(!sw)return;const p=Object.getPrototypeOf(sw),original=p.register;p.register=function(...args){console.log('SW_REGISTER_CALL',JSON.stringify(args));const result=original.apply(this,args);result.then(r=>console.log('SW_REGISTER_RESOLVED',r.scope,r.active?.state)).catch(e=>console.log('SW_REGISTER_REJECTED',e.name,e.message,e.stack));return result;};})();''')
                print('PARENT SW SOURCE', (old['root']/'sw.js').read_text(), flush=True)
                print('CANDIDATE SW SOURCE', (new['root']/'sw.js').read_text(), flush=True)
                ctx.on('serviceworker', lambda w: (print('SERVICE_WORKER_TARGET',w.url,flush=True), w.on('console',lambda m: print('SERVICE_WORKER_CONSOLE',m.type,m.text,flush=True)), w.on('close',lambda: print('SERVICE_WORKER_TARGET_CLOSED',w.url,flush=True))))
                monitor = ctx.new_page(); monitor.goto(origin.replace(SCOPE,'/qa-monitor/')); assert not monitor.evaluate('()=>!!navigator.serviceWorker.controller')
                def load():
                    pg = ctx.new_page(); pg.on('dialog',lambda d:d.accept()); pg.set_default_timeout(20000)
                    cdp = ctx.new_cdp_session(pg); cdp.send('Network.enable'); cdp.send('Log.enable')
                    cdp.on('Network.requestWillBeSent',lambda e: print('CDP_REQUEST',json.dumps({k:e.get(k) for k in ('requestId','type','documentURL','request')} ,sort_keys=True),flush=True) if 'sw.js' in e.get('request',{}).get('url','') else None)
                    cdp.on('Network.responseReceived',lambda e: print('CDP_RESPONSE',json.dumps({k:e.get(k) for k in ('requestId','type','response')},sort_keys=True),flush=True) if 'sw.js' in e.get('response',{}).get('url','') else None)
                    cdp.on('Network.loadingFailed',lambda e: print('CDP_LOADING_FAILED',json.dumps(e,sort_keys=True),flush=True))
                    cdp.on('Log.entryAdded',lambda e: print('CDP_LOG_ENTRY',json.dumps(e,sort_keys=True),flush=True))
                    pg.on('dialog',lambda d:d.accept()); pg.set_default_timeout(20000)
                    pg.on('console',lambda m: print('BROWSER CONSOLE',m.type,m.text,flush=True))
                    pg.on('pageerror',lambda e: print('BROWSER PAGEERROR',str(e),flush=True))
                    pg.on('requestfailed',lambda r: print('BROWSER REQUEST_FAILED',r.url,r.failure,flush=True))
                    pg.on('response',lambda r: print('BROWSER RESPONSE',r.status,r.url,r.headers.get('content-type','')) if '/sw.js' in r.url or r.status>=400 else None)
                    pg.goto(origin); pg.wait_for_selector('body:not(.not-ready)')
                    probe=pg.evaluate('''async()=>({href:location.href,protocol:location.protocol,isSecureContext,readyState:document.readyState,serviceWorkerSupported:'serviceWorker' in navigator,controller:navigator.serviceWorker?.controller?.scriptURL||null,registrations:(await navigator.serviceWorker?.getRegistrations?.()||[]).map(r=>({scope:r.scope,active:r.active?.state,installing:r.installing?.state,waiting:r.waiting?.state})),swFetch:await fetch('./sw.js').then(async r=>({status:r.status,type:r.headers.get('content-type'),url:r.url,bytes:(await r.text()).length})).catch(e=>({error:String(e)})),registrationSource:[...document.scripts].map(x=>x.textContent).filter(x=>x.includes('serviceWorker')).map(x=>x.slice(-500))})''')
                    print('PAGE DIAGNOSTIC',json.dumps(probe,sort_keys=True),flush=True); return pg
                def raw(pg): return pg.evaluate('(k)=>localStorage.getItem(k)',KEY)
                def expect_release(pg, rel):
                    pre=pg.evaluate('''async()=>({controller:navigator.serviceWorker.controller?.scriptURL||null,registrations:(await navigator.serviceWorker.getRegistrations()).map(r=>({scope:r.scope,active:r.active?.state,installing:r.installing?.state,waiting:r.waiting?.state}))})''')
                    print('PRE-WAIT WORKER STATE',json.dumps(pre,sort_keys=True),flush=True)
                    deadline=time.monotonic()+30; ready=False
                    while time.monotonic()<deadline:
                        ready=pg.evaluate('''async ({cache,prefix})=>{const r=await navigator.serviceWorker.getRegistration();const keys=await caches.keys();return !!navigator.serviceWorker.controller && r?.active?.state==='activated' && keys.includes(cache) && !keys.some(k=>k.startsWith(prefix)&&k!==cache)}''',{'cache':rel['cache'],'prefix':PREFIX})
                        if ready: break
                        time.sleep(.2)
                    assert ready, 'Expected worker did not become active with its exact cache'
                    post=pg.evaluate('''async()=>({controller:navigator.serviceWorker.controller?.scriptURL||null,registrations:(await navigator.serviceWorker.getRegistrations()).map(r=>({scope:r.scope,active:r.active?.state,installing:r.installing?.state,waiting:r.waiting?.state}))})''')
                    print('POST-WAIT WORKER STATE',json.dumps(post,sort_keys=True),flush=True)
                    pg.reload(); pg.wait_for_selector('body:not(.not-ready)')
                    debug = pg.evaluate('''async ({cache})=>{const c=await caches.open(cache);const regs=await navigator.serviceWorker.getRegistrations();return {cacheNames:await caches.keys(),selectedCacheKeys:(await c.keys()).map(r=>r.url),registration:regs.map(r=>({scope:r.scope,activeState:r.active?.state,activeScript:r.active?.scriptURL,waitingState:r.waiting?.state,installingState:r.installing?.state})),controller:navigator.serviceWorker.controller?.scriptURL||null,controllerState:navigator.serviceWorker.controller?.state||null}}''',{'cache':rel['cache']})
                    print('CACHE DEBUG', json.dumps(debug, sort_keys=True), flush=True)
                    actual = pg.evaluate('''async ({cache})=>{const c=await caches.open(cache);const out={};for(const r of await c.keys()){const v=await c.match(r);const h=await crypto.subtle.digest('SHA-256',await v.arrayBuffer());out[new URL(r.url).pathname]=Array.from(new Uint8Array(h),x=>x.toString(16).padStart(2,'0')).join('')}return out}''',{'cache':rel['cache']})
                    missing = sorted(set(rel['assets']) - set(actual))
                    unexpected = sorted(set(actual) - set(rel['assets']))
                    mismatched = sorted(k for k in set(actual) & set(rel['assets']) if actual[k] != rel['assets'][k])
                    print('CACHE DIAGNOSTIC expected_count=', len(rel['assets']), 'actual_count=', len(actual), flush=True)
                    for path in missing: print('CACHE MISSING', path, 'expected_sha256=', rel['assets'][path], flush=True)
                    for path in unexpected: print('CACHE UNEXPECTED', path, 'actual_sha256=', actual[path], flush=True)
                    for path in mismatched: print('CACHE HASH_MISMATCH', path, 'expected_sha256=', rel['assets'][path], 'actual_sha256=', actual[path], flush=True)
                    assert actual==rel['assets'], 'Exact cache asset inventory/hash mismatch'
                    # Fetch via the controlling worker, not just its CacheStorage inventory.
                    served = pg.evaluate('''async ()=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await (await fetch('./index.html')).arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('')''')
                    assert served==rel['assets'][SCOPE+'index.html'], 'Wrong release shell served'
                def edit(pg, level):
                    pg.evaluate("()=>{page='My save';render()}"); field=pg.locator('input[data-field=level]'); field.fill(str(level)); field.press('Tab'); pg.wait_for_function('(n)=>state.level===n',arg=level); assert json.loads(raw(pg))['level']==level
                def offline(pg,rel,expected):
                    ctx.set_offline(True)
                    try:
                        pg.reload(wait_until='load'); pg.wait_for_selector('body:not(.not-ready)'); assert raw(pg)==expected
                        pg.evaluate("()=>{page='Personas';render()}"); assert pg.locator('main').inner_text().strip()
                        expect_release(pg,rel)
                    finally: ctx.set_offline(False)
                    pg.reload(); pg.wait_for_selector('body:not(.not-ready)'); assert raw(pg)==expected
                def transition(pg,source,target,expected):
                    active['root']=target['root']
                    pg.evaluate('async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()}')
                    deadline=time.monotonic()+30; waiting=False
                    while time.monotonic()<deadline:
                        waiting=pg.evaluate('''async()=>{const r=await navigator.serviceWorker.getRegistration();return r?.waiting?.state==='installed'}''')
                        if waiting: break
                        time.sleep(.2)
                    assert waiting, 'Updated worker did not reach waiting/installed state'
                    # The existing open client must still use the old cached HTML.
                    served=pg.evaluate('''async()=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await (await fetch('./index.html')).arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('')''')
                    assert served==source['assets'][SCOPE+'index.html']; assert raw(pg)==expected
                    ok('Waiting worker leaves existing client and save unchanged')
                    pg.close() # allow normal activation, no skipWaiting or manual cache clearing
                    deadline=time.monotonic()+30; activated=False
                    while time.monotonic()<deadline:
                        activated=monitor.evaluate('''async ({scope,cache,prefix})=>{const r=await navigator.serviceWorker.getRegistration(scope);const keys=await caches.keys();return r?.active?.state==='activated'&&!r.waiting&&!r.installing&&keys.includes(cache)&&!keys.some(k=>k.startsWith(prefix)&&k!==cache)}''',{'scope':SCOPE,'cache':target['cache'],'prefix':PREFIX})
                        if activated: break
                        time.sleep(.2)
                    assert activated, 'Target worker did not activate naturally after old client closed'
                    pg=load(); expect_release(pg,target); assert raw(pg)==expected
                    assert pg.evaluate("()=>caches.has('unrelated-qa-cache')")
                    ok('New release serves all exact asset bytes; unrelated cache and save preserved')
                    return pg
                pg=load(); expect_release(pg,old); ok('Parent worker controls exact asset inventory')
                pg.evaluate('''k=>{localStorage.setItem(k,JSON.stringify({...cloneInitial(),date:'2011-06-10',level:25,unknownFutureField:{preserve:123}}))}''',KEY); pg.reload(); pg.wait_for_selector('body:not(.not-ready)'); expected=raw(pg); assert json.loads(expected)['unknownFutureField']=={'preserve':123}; pg.evaluate("()=>caches.open('unrelated-qa-cache')")
                pg=transition(pg,old,new,expected); edit(pg,26); expected=raw(pg); assert json.loads(expected)['unknownFutureField']=={'preserve':123}; offline(pg,new,expected); ok('Candidate edit, offline reload, navigation and reconnection preserve exact save')
                pg=transition(pg,new,old,expected); offline(pg,old,expected); ok('Rollback offline and reconnect preserve exact updated save')
                ctx.close()
            finally: browser.close()
    finally:
        server.shutdown(); server.server_close(); print('Completed checks:',json.dumps(completed),flush=True)
if __name__=='__main__': main()
