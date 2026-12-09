from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
root=Path(__file__).resolve().parent.parent/'repo'
s=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)));Thread(target=s.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  print('WebKit installed:',Path(p.webkit.executable_path).exists());b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page()
  try:
   page.goto(f'http://127.0.0.1:{s.server_port}/',timeout=7000);page.wait_for_selector('body:not(.not-ready)',timeout=5000);print('Actual loopback navigation succeeded; full origin suite still required')
  except Exception as e:print('Origin verification blocked:',str(e))
  finally:b.close()
finally:s.shutdown();s.server_close()
