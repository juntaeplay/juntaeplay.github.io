import http.server,threading,os,shutil
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),H)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),args=['--no-sandbox'])
 p=b.new_page(service_workers="block",viewport={'width':375,'height':780},is_mobile=True,has_touch=True)
 p.set_default_timeout(7500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
 p.route('https://**',lambda route:route.abort())
 p.goto('http://127.0.0.1:'+str(server.server_port))
 assert p.locator('#gameGrid [data-game]').count()==14
 for game in ['friends','draw','emoji','memory','stop']:
  p.click('[data-game="'+game+'"]')
  assert p.locator('#nearRoom').is_visible() and p.locator('#farRoom').is_visible()
  assert not p.locator('#startGame').count()
  assert p.locator('.cover75 .title77').count()==1
  assert not p.locator('.title77 path[d*="undefined"]').count()
  p.click('#closeModal')
 p.click('#randomBtn')
 p.locator("#gameGrid [data-game]").first.wait_for()
 assert set(p.locator('#gameGrid [data-game]').evaluate_all('els=>els.map(e=>e.dataset.game)'))==set('truth who impostor five mime bomb cards blind lightning'.split())
 assert not errors,errors
 # Sala em memória, sem tocar no Supabase nem publicar os auxiliares no jogo.
 from pathlib import Path
 js=Path('js/online/online.js').read_text()
 mock="""
 window.room60=(code,away=false)=>{
   snapshot.code=code;roomId=snapshot.id=code;snapshot.members[1].away=away;
   snapshot.revision++;render()
 };
 window.testLobby58=()=>{
  window.reportTest58=()=>[snapshot?.state?.guard58,document.hidden,!!document.querySelector('.jtAlert58'),reconnecting];
  user={id:'a'};roomId='mock';roomOpen=true;
  snapshot={id:roomId,host:'a',members:['a','b','c'].map(id=>({id,name:id,avatar:1})),state:{phase:'lobby',mode:'remote'},revision:1,code:'ABCDEF'};
  showModal('Sala online','🌐','');render();
  updateState=async(s,secs)=>{snapshot.state=s;snapshot.hostSecrets=secs;snapshot.revision++;render()};
  supa={rpc:(fn,args)=>{
   if(fn==='jt60_transferir'&&args.sala===roomId&&args.versao===snapshot.revision){
    snapshot.host=args.alvo;snapshot.revision++;
   }
   if(fn==='jt62_social'){
    if(args.op==='invite')window.sent62=[args.nick,args.code];
    return Promise.resolve({data:{visible:false,blocked:[],friends:[{name:'ana_10',status:'Online',star:args.op==='star'}],invites:[],recent:['leo_23']},error:null})
   }
   if(fn==='jt60_perfil'){
    const data=args.acao==='stats'?[{jogo:'stop',rodadas:3,pontos:12,vitorias:2,recorde:7}]:[{nome:'luna',tipo:'recebidos'},{nome:'ana_10',tipo:'amigos'}];
    return Promise.resolve({data,error:null})
   }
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
 p.evaluate("account('signup')")
 assert p.get_attribute('#password','minlength')=='12'
 p.click('#tabLogin')
 assert p.get_attribute('#password','minlength')=='8'
 p.click('#recovery62')
 assert p.locator('#token62').is_visible()
 p.click('#closeModal')
 p.evaluate("addPlayer('Ana');points(group[0],7);navigate('scores')")
 assert '7 pts' in p.inner_text('.podium62')
 assert p.locator('.podium62 [data-place="1"] .icon64').count()>=1
 assert p.evaluate("arena62.podium([{id:'a',name:'A',avatar:0},{id:'b',name:'B',avatar:0}],{a:4,b:4}).split('Empate').length===3")
 # Mesma classificação no pódio e no placar, inclusive no corte do bronze.
 for values,places in [([10,10,5],[1,1,3]),([10,8,5,5],[1,2,3,3]),([5]*4,[1]*4),([6,4,4,2],[1,2,2,4]),([1]*20,[1]*20)]:
  result=p.evaluate("""values=>{
   const prev=[group,score];
   try{
    group=values.map((_,i)=>({id:'p'+i,avatar:0,name:'Pessoa '+i}));
    score=Object.fromEntries(group.map((p,i)=>[p.id,values[i]]));
    scoreboard();
    return [Array.from(document.querySelectorAll('.podium62 [data-place]'),el=>Number(el.dataset.place)),
      Array.from(document.querySelectorAll('.score-row .player-name > b:first-child'),el=>parseInt(el.textContent)),
      document.querySelector('.podium62').scrollWidth<=document.querySelector('.podium62').clientWidth+1]
   }finally{[group,score]=prev;scoreboard()}
  }""",values)
  assert result==[[x for x in places if x<=3],places,True],result
 p.click('#resetScore')
 p.click('#confirmReset')
 p.click('#undo61')
 assert '7 pts' in p.inner_text('.score-value')
 p.evaluate('async()=>{await window.authStart;testLobby58()}')
 for game in ['friends','emoji','lightning','stop']:
  p.select_option('#roomGame',game)
  assert p.input_value('#guardChoice58')=='on'
 p.locator('#roomStart').evaluate('button=>button.click()')
 p.fill('#os0','Manaus')
 p.context.set_offline(True)
 p.wait_for_selector('#jtLost')
 assert 'Sem internet' in p.inner_text('#jtLost')
 assert p.locator('#retry62').is_visible()
 p.context.set_offline(False)
 p.wait_for_selector('#jtLost',state='detached')
 assert p.input_value('#os0')=='Manaus'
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
 # Quatro contextos independentes com salas em memória.
 tabs=[]
 for i in range(4):
  t=b.new_page(service_workers="block",viewport={'width':375,'height':780},is_mobile=True,has_touch=True)
  t.set_default_timeout(5000)
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.route('https://**',lambda r:r.abort())
  t.route('**/js/online/online.js*',lambda r:r.fulfill(content_type='application/javascript',body=js.replace(marker,mock+marker)))
  t.route('**/js/configuracoes/config.js*',lambda r:r.fulfill(content_type='application/javascript',body='window.FESTA_CONFIG={};'))
  t.goto('http://127.0.0.1:'+str(server.server_port))
  t.evaluate('async code=>{await window.authStart;testLobby58();room60(code)}','SALA0'+str(i))
  t.select_option('#roomGame','cards')
  t.select_option('#roomDeckSize','64')
  tabs.append(t)
 for i,t in enumerate(tabs):
  code='SALA0'+str(i)
  t.evaluate('code=>room60(code,true)',code)
  assert t.inner_text('.room-code')==code and t.input_value('#roomDeckSize')=='64'
  assert t.locator('[data-host60="b"]').count()==0 and '20 s' in t.inner_text('#away60')
  t.evaluate('code=>room60(code,false)',code)
  assert t.input_value('#roomDeckSize')=='64'
 t=tabs[0]
 t.click('#people75')
 t.click('#invite62 summary')
 t.click('#invite62 [data-act62="invite"]')
 t.wait_for_function("window.sent62?.[0]==='ana_10' && window.sent62?.[1]==='SALA00'")
 t.click('#invite62 summary')
 t.context.set_offline(True)
 t.wait_for_function("document.querySelector('#net60').textContent==='Sem internet'")
 t.context.set_offline(False)
 t.wait_for_function("document.querySelector('#net60').textContent.includes('ms')")
 assert t.input_value('#roomDeckSize')=='64'
 t.click('[data-host60="b"]')
 t.click('dialog.prompt26 .danger')
 t.locator('#roomGame').wait_for(state='detached')
 assert all(x.locator('#roomGame').count()==1 for x in tabs[1:])
 t.evaluate('profilePanel()')
 t.click('#friends60')
 t.locator('[data-do60="aceitar"]').wait_for()
 assert 'luna' in t.inner_text('#panel60')
 t.click('[data-act62="star"]')
 t.locator('[data-act62="unstar"]').wait_for()
 assert 'leo_23' in t.inner_text('#social62')
 assert t.inner_text('#panel60').count('ana_10')==1
 assert t.locator('[data-act62="remove"]').count()==1
 assert t.evaluate('document.querySelector("#modal").scrollWidth<=document.querySelector("#modal").clientWidth+1')
 t.fill('#search64','xyz')
 assert t.is_visible('#none64')
 t.fill('#search64','ANA')
 t.click('#stars64')
 assert t.is_visible('#list64 article')
 # Um novo convite não deve recriar a busca nem perder os favoritos.
 t.fill('#search64','ANA')
 t.evaluate("""()=>{
   window.search66=document.querySelector('#search64');
   const rpc=supa.rpc;
   window.invite66=[{sent:'new',name:'leo_23',code:'ABC123'}];
   window.failList66=true;
   supa.rpc=async(fn,args)=>{
    const reply=await rpc(fn,args);
    if(fn==='jt62_social'){
     if(args.op==='list'&&window.failList66){
      window.failList66=false;
      throw Error('Falha simulada na lista')
     }
     if(args.op==='dismiss')window.invite66=[];
     reply.data.invites=window.invite66;
    }
    return reply
   };
   document.dispatchEvent(new Event('visibilitychange'))
 }""")
 t.wait_for_function("!window.failList66 && document.querySelector('#friends62 b').textContent==='1'")
 assert not t.locator('#invites66 [data-act62="join"]').count()
 t.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
 t.wait_for_selector('#invites66 [data-act62="join"]')
 assert t.evaluate("search66===document.activeElement&&search66.value==='ANA'")
 assert t.get_attribute('#stars64','aria-pressed')=='true'
 t.click('#invites66 [data-act62="dismiss"]')
 t.wait_for_selector('#invites66 [data-act62="join"]',state='detached')
 assert t.input_value('#search64')=='ANA'
 t.click('#profileBack60')
 t.click('#stats60')
 t.locator('.totals60').wait_for()
 assert '12 pts' in t.inner_text('#panel60')
 assert '66,7%' in t.text_content('.totals60')
 assert 'Média de 4 pts' in t.text_content('#games64')
 t.select_option('#sort64','best')
 assert '7 pts' in t.text_content('#games64')
 t.evaluate("""()=>stats64(document.querySelector('#panel60'),['stop','emoji'].map(jogo=>({jogo,rodadas:3,vitorias:1,pontos:8,recorde:6})))""")
 assert t.locator('.high64 b').count()==2
 assert all(' · ' in title for title in t.locator('.high64 b').all_text_contents())
 t.evaluate("""()=>{
  window.remote65={id:user.id,user_metadata:{jt_emblem65:2}};
  supa.auth={getUser:async()=>({data:{user:remote65}}),updateUser:async({data})=>{
    remote65.user_metadata={...remote65.user_metadata,...data};
    return {data:{user:remote65}}
  }}
 }""")
 t.click('#profileBack60')
 t.wait_for_selector('#bigFace[data-emblem="2"]')
 t.click('#tag62 button[data-emblem="2"]')
 t.wait_for_function("remote65.user_metadata.jt_emblem65===-1")
 assert t.get_attribute('#bigFace','data-emblem') is None
 t.evaluate("remote65.user_metadata.jt_emblem65=4;profilePanel()")
 t.wait_for_selector('#bigFace[data-emblem="4"]')
 # Migração sem conta configurada, incluindo a escolha de não usar emblema.
 for old in [5,-1]:
  t.evaluate("""old=>{
    remote65.user_metadata={};
    save('jt-badge62-'+user.id,old);
    profilePanel()
  }""",old)
  t.wait_for_function("old=>remote65.user_metadata.jt_emblem65===old",arg=old)
 # Outra sessão alterou o emblema enquanto havia uma escolha offline.
 t.context.set_offline(True)
 t.click('#tag62 button[data-emblem="3"]')
 t.evaluate("remote65.user_metadata={jt_emblem65:1,jt_rev66:'outro'}")
 t.context.set_offline(False)
 t.wait_for_selector('#bigFace[data-emblem="1"]')
 assert t.evaluate("remote65.user_metadata.jt_emblem65===1 && load('jt-pending65-'+user.id,null)===null")
 # Edição offline sem conflito deve chegar à conta.
 t.context.set_offline(True)
 t.click('#tag62 button[data-emblem="5"]')
 t.context.set_offline(False)
 t.wait_for_function("remote65.user_metadata.jt_emblem65===5")
 # Uma pendência numérica da v65 não pode apagar a escolha existente.
 t.evaluate("save('jt-pending65-'+user.id,2);remote65.user_metadata.jt_emblem65=0;profilePanel()")
 t.wait_for_selector('#bigFace[data-emblem="0"]')
 assert t.evaluate("remote65.user_metadata.jt_emblem65===0")
 # O servidor gravou a primeira escolha, mas a confirmação se perdeu.
 t.evaluate("""()=>{
  const update=supa.auth.updateUser;
  supa.auth.updateUser=async args=>{
   const result=await update(args);
   if(args.data.jt_emblem65===2){
    document.querySelector('#tag62 button[data-emblem="5"]').click();
    window.flower66=document.querySelector('#toast').textContent;
    throw Error('Confirmação perdida')
   }
   return result
  }
 }""")
 t.click('#tag62 button[data-emblem="2"]')
 assert t.text_content('#toast')=='Coroa equipada'
 t.wait_for_function("remote65.user_metadata.jt_emblem65===5 && load('jt-pending65-'+user.id,null)===null")
 assert t.evaluate("window.flower66")== 'Flor equipada'
 assert t.get_attribute('#bigFace','data-emblem')=='5'
 assert not errors,errors
 print('Quatro salas simultâneas simuladas, transferência, presença, amigos e estatísticas OK')
 # Mesmo pacote entregue pelo Pages, em um contexto sem interceptar o service worker.
 local=b.new_context(viewport={'width':360,'height':740},is_mobile=True,has_touch=True,reduced_motion='reduce')
 q=local.new_page()
 q.set_default_timeout(7000)
 q.on('pageerror',lambda e:errors.append(str(e)))
 q.goto('http://127.0.0.1:'+str(server.server_port))
 assert q.locator('.mobile-nav #friends62 .glyph.users').count()==1
 assert not q.locator('.mobile-nav [data-page="games"]').count()
 assert q.locator('.mobile-nav [data-page="players"] .grupo70').count()==1
 assert q.locator('#gameGrid [data-game]').count()==14
 q.wait_for_function("() => ['.mobile-nav .grupo70','.bora70 img'].every(s=>document.querySelector(s).naturalWidth>0)")
 # Foco automático do Safari após toque, inclusive ao voltar do diálogo.
 q.tap('#mobileOnline')
 q.wait_for_selector('#modal[open]')
 q.focus('#closeModal')
 def outline71(selector):
  return q.eval_on_selector(selector,'el=>getComputedStyle(el).outlineStyle')
 assert outline71('#closeModal')=='none'
 q.keyboard.press('Tab')
 assert q.evaluate("getComputedStyle(document.activeElement).outlineStyle")=='solid'
 q.tap('#closeModal')
 q.focus('#main')
 assert outline71('#main')=='none'
 q.keyboard.press('Tab')
 assert q.evaluate("getComputedStyle(document.activeElement).outlineStyle")=='solid'
 q.click('#friends62')
 assert q.text_content('#modalTitle')=='Amigos' and q.locator('#panel60').is_visible()
 q.click('#closeModal')
 q.click('.mobile-nav [data-page="players"]')
 q.wait_for_selector('#addPlayer')
 q.click('#brand')
 q.click('#accountBtn')
 assert q.locator('#bigFace').evaluate("e=>getComputedStyle(e,'::before').content")=='none'
 assert q.locator('#tag62 button').count()==6
 for i in [1,0,2,3,4,5]:
  q.click(f'#tag62 button[data-emblem="{i}"]')
  assert q.get_attribute('#bigFace','data-emblem')==str(i)
  assert q.get_attribute('#topFace','data-emblem')==str(i)
  assert q.evaluate('document.querySelector("#modal").scrollWidth<=document.querySelector("#modal").clientWidth+1')
 assert len(set(q.locator('#tag62 .art63').evaluate_all('(nodes)=>nodes.map(n=>getComputedStyle(n).backgroundPosition)')))==6
 q.click('#tag62 button[data-emblem="5"]')
 assert q.get_attribute('#bigFace','data-emblem') is None
 assert q.get_attribute('#topFace','data-emblem') is None
 assert not q.locator('#tag62 [aria-pressed="true"]').count()
 q.click('#closeModal')
 q.click('#accountBtn')
 assert q.get_attribute('#bigFace','data-emblem') is None
 q.click('#closeModal')
 q.click('#gear')
 assert not q.locator('.devicePrefs .banner76').count()
 assert 'Versão 71' in q.text_content('.diag61')
 q.click('[data-theme61="uva"]')
 q.click('#help61')
 q.click('#next61')
 assert q.inner_text('.guide61 h3')=='Juntos'
 q.click('[data-step61="0"]')
 q.click('#go61')
 q.wait_for_selector('#modal',state='hidden')
 q.wait_for_function('!!navigator.serviceWorker.controller',timeout=25000)
 local.set_offline(True)
 q.reload(wait_until='domcontentloaded')
 q.wait_for_selector('#gameGrid [data-game]')
 assert q.locator('#gameGrid [data-game]').count()==14
 assert q.get_attribute('#topFace','data-emblem') is None
 q.click('#accountBtn')
 q.click('#tag62 button[data-emblem="5"]')
 assert q.get_attribute('#topFace','data-emblem')=='5'
 q.click('#closeModal')
 assert q.evaluate('async()=>{const img=new Image();img.src="arena64.webp";await img.decode();return img.naturalWidth===540}')
 assert q.evaluate('async()=>{const img=new Image();img.src="emblemas63.webp";await img.decode();return img.naturalWidth===540}')
 assert q.evaluate('document.documentElement.dataset.theme')=='uva'
 assert q.evaluate("async()=> (await fetch('assets/sons/sfx-click28.mp3')).ok")
 q.click('#randomBtn')
 for card in q.locator('#gameGrid [data-game]').all():
  card.click()
  q.locator('#modal[open]').wait_for()
  q.click('#closeModal')
  q.wait_for_selector('#modal',state='hidden')
 for width in [320,360,390,391,430,680,681,768,880,881,1024,1201,1366,1920,375]:
  q.set_viewport_size({'width':width,'height':900})
  bar='.mobile-nav' if width<=880 else 'header.topbar'
  q.wait_for_selector(bar+' #friends62')
  assert q.evaluate("""()=>{
   const header=document.querySelector('.topbar'),style=getComputedStyle(header);
   const start=header.getBoundingClientRect().left+parseFloat(style.borderLeftWidth);
   const logo=document.querySelector('#brand img'),rect=logo.getBoundingClientRect();
   const profile=document.querySelector('#accountBtn').getBoundingClientRect();
   if(header.scrollWidth>header.clientWidth+1||!logo.naturalWidth||rect.width<=0)return false;
   if(innerWidth>880)return Math.abs(rect.left-start-parseFloat(style.paddingLeft)+12)<1;
   return rect.left>=start+7 && rect.right<=profile.left-7 &&
    Math.abs((rect.left-start)-(profile.left-rect.right))<1 &&
    getComputedStyle(logo).objectPosition==='50% 50%'
  }"""),width
  assert q.locator('#friends62').count()==1
  if width<=880:
   assert q.evaluate("""()=>{const nav=document.querySelector('.mobile-nav');return nav.scrollWidth<=nav.clientWidth+1 &&
     [...nav.querySelectorAll('button:not([hidden])')].map(b=>b.textContent.trim().replace(/0$/,'')).join('/')==='Início/Amigos/Online/Grupo/Placar'}"""),width
  q.click('#friends62')
  assert q.text_content('#modalTitle')=='Amigos'
  q.click('#closeModal')
  if width>880:
   q.click('#playerBtn')
   q.wait_for_selector('#addPlayer')
   q.click('#brand')
  q.click('#gear')
  q.click('#help61')
  assert q.evaluate('document.documentElement.scrollWidth<=innerWidth && document.querySelector("#modal").scrollWidth<=document.querySelector("#modal").clientWidth+1'),width
  q.click('#closeModal')
 assert not errors,errors
 print('Aplicativo offline com 14 jogos e abertura de partida em 360 px OK')
 b.close()

