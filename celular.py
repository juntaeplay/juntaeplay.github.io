import http.server,threading,os
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),H)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':375,'height':780},is_mobile=True,has_touch=True)
 p.set_default_timeout(2800)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
 p.route('https://**',lambda route:route.abort())
 p.goto('http://127.0.0.1:'+str(server.server_port))
 p.click('#randomBtn')
 p.locator("#gameGrid [data-game]").first.wait_for()
 assert p.locator("#gameGrid [data-game]").count()==14
 assert not errors,errors
 b.close()
