import http.server,threading,os
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),H)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':375,'height':780},is_mobile=True,has_touch=True)
 p.set_default_timeout(7500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
 p.route('https://**',lambda route:route.abort())
 p.goto('http://127.0.0.1:'+str(server.server_port))
 p.click('#randomBtn')
 p.locator("#gameGrid [data-game]").first.wait_for()
 assert p.locator("#gameGrid [data-game]").count()==14
 assert not errors,errors
 # Sala em memória, sem tocar no Supabase nem publicar os auxiliares no jogo.
 from pathlib import Path
 js=Path('js/online/online.js').read_text()
 mock="""
 window.testLobby58=()=>{
  window.reportTest58=()=>[snapshot?.state?.guard58,document.hidden,!!document.querySelector('.jtAlert58'),reconnecting];
  user={id:'a'};roomId='mock';roomOpen=true;
  snapshot={id:roomId,host:'a',members:['a','b','c'].map(id=>({id,name:id,avatar:1})),state:{phase:'lobby',mode:'remote'},revision:1,code:'ABCDEF'};
  showModal('Sala online','🌐','');render();
  updateState=async(s,secs)=>{snapshot.state=s;snapshot.hostSecrets=secs;snapshot.revision++;render()};
  supa={rpc:(fn,args)=>{
   if(fn==='festa_room_action'){
    const s=clone(snapshot.state);
    process(s,snapshot.hostSecrets,{payload:args.p_payload,user_id:'a',created_at:new Date().toISOString()});
    snapshot.state=s;snapshot.revision++;
   }
   const reply=Promise.resolve({data:{...snapshot,serverTime:Date.now()},error:null});
   reply.abortSignal=()=>reply;return reply
  }};
 };
 window.simulateAway58=ms=>{
  away58();
  const buf=read58(key58());buf.start-=ms;write58(key58(),buf);
  sync58()
 };
 """
 marker="window.openOnline=openOnline;"
 assert marker in js
 p.route('**/js/online/online.js*',lambda r:r.fulfill(content_type='application/javascript',body=js.replace(marker,mock+marker)))
 p.route('**/js/configuracoes/config.js*',lambda r:r.fulfill(content_type='application/javascript',body='window.FESTA_CONFIG={};'))
 p.reload()
 p.evaluate('async()=>{await window.authStart;testLobby58()}')
 for game in ['friends','emoji','lightning','stop']:
  p.select_option('#roomGame',game)
  assert p.input_value('#guardChoice58')=='on'
 p.locator('#roomStart').evaluate('button=>button.click()')
 p.fill('#os0','Manaus')
 assert p.locator('#os0').evaluate("e=>!e.dispatchEvent(new Event('paste',{bubbles:true,cancelable:true}))")
 p.evaluate('simulateAway58(3100)')
 try:p.locator(".jtAlert58 button").click(timeout=5000)
 except Exception:
  print("Estado da sala de teste",p.evaluate("reportTest58()"),errors);raise
 assert p.input_value('#os0')=='Manaus'
 p.evaluate('simulateAway58(3300)')
 try:p.locator(".jtAlert58 button").click(timeout=5000)
 except Exception:
  print("Estado da sala de teste",p.evaluate("reportTest58()"),errors);raise
 assert p.locator('#os0').count()==0
 assert '2/3' in p.inner_text('.jtGuard58 summary')
 assert not errors,errors
 print('Sala simulada no celular: aviso, rascunho e bloqueio OK')
 b.close()

