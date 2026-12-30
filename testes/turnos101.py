import http.server,threading,shutil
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
 p.wait_for_selector('#start92',state='detached')
 p.evaluate("""()=>{group=['Ana','Bia','Caio','Davi'].map((name,i)=>({id:'p'+i,name,avatar:i})); persist();window.sounds101=[];let orig=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...args){sounds101.push(this.buffer.duration);return orig.apply(this,args)}}""")
 p.set_default_timeout(6500)
 def click(s):
  p.locator(s).first.click()
 def test(g):
  p.evaluate("id=>{navigate('games');setupGame(id);if(id==='cards')document.querySelector('#deckSize').value='16'}",g)
  before=p.evaluate('JSON.stringify(score)')
  if g=='cards':p.evaluate('window.savedRandom=Math.random;Math.random=()=>.99')
  click('#startGame')
  def name(n):
   t=p.inner_text('.turn')
   assert ['Ana','Bia','Caio','Davi'][n%4] in t,t
  if g=='truth':
   for i in range(5):name(i);click('#truth');click('#skipTruth' if i%2 else '#doneTruth')
  if g=='impostor':
   for i in range(4):name(i);click('#revealSecret');click('#hideSecret')
   click('#startVote')
   for i in range(4):click('#private34');name(i);click('[data-pick34]');click('#seal34')
   click('#unmask34');click('#againGame');name(0)
  if g=='blind':
   for i in range(4):name(i);click('#startBlind');click('#endBlind');click('#nextBlind')
   click('#againBlind');name(0)
  if g=='cards':
   p.evaluate('Math.random=savedRandom')
   for i in range(16):
    name(i);click('[data-card="'+str(i)+'"]:visible:enabled')
   assert p.locator('#newCards').count() and before==p.evaluate('JSON.stringify(score)')
   click('#newCards');name(0)
  if g=='memory':
   click('#startMemory')
   p.wait_for_selector('.memory-pad.lit')
   k=p.locator('.memory-pad.lit').first.get_attribute('data-pad')
   p.wait_for_function("document.querySelector('#memoryStatus').textContent.includes('Sua vez')")
   click('[data-pad="'+k+'"]')
   p.wait_for_selector('#startMemory');name(1)
   click('#startMemory');p.wait_for_function("document.querySelector('#memoryStatus').textContent.includes('Sua vez')")
   click('[data-pad="'+str((int(k)+1)%4)+'"]')
   assert before==p.evaluate('JSON.stringify(score)')
   click('#againGame');name(2)
  if g=='emoji':
   for i in range(2):
    name(i);click('#emojiReady101');click('#answerKey');click('#correct0');click('#againGame')
  if g=='bomb':
   p.evaluate('gameState.settings.duration=1.8;window.savedRandom=Math.random;Math.random=()=>.95');click('#armBomb');p.evaluate('Math.random=savedRandom')
   for i in range(5):name(i);p.evaluate("document.querySelector('#passBomb').click()")
   p.wait_for_selector('#againGame')
   assert 'Bia perdeu' in p.inner_text('#modalBody') and not p.locator('.podium62').count() and before==p.evaluate('JSON.stringify(score)')
   click('#againGame');name(2)
  if g in ['who','mime']:
   for i in range(2):
    name(i);p.evaluate('gameState.settings.duration=.65')
    click('#goWho' if g=='who' else '#startMime')
    click('#correctWho' if g=='who' else '#correctMime')
    click('#againGame' if g=='who' else '#nextMime')
   name(2)
  if g=='five':
   for i in range(4):
    name(i);click('#startFive')
    p.wait_for_selector('#startFive' if i<3 else '#closeSheet')
   click('#closeSheet');click('#againGame');name(0)
  if g=='lightning':
   click('#startLightning')
   for i in range(4):
    name(i);assert not p.locator('#wordForm').count();click('#readyWord101');click('#giveUp')
 for g in 'cards bomb lightning emoji memory truth who mime impostor blind five'.split():
  assert p.evaluate('id=>shared74.has(id)',g)
  test(g)
  print('OK',g,flush=True)
  p.evaluate('closeModal()')
  p.wait_for_selector('#modal',state='hidden')
  p.wait_for_timeout(120)
 assert not errors,errors
 assert p.evaluate('sounds101.length>0')
 assert p.evaluate("async()=>{const names=new Set(Object.values(natural101).map(a=>a[0]));for(const n of names)if(!await bank[n])return false;return true}")
 print('Troca de vez e sete efeitos realistas OK')
