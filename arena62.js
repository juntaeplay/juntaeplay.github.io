'use strict';
window.arena62=(()=>{
 const api=async(op='list',nick='',code='')=>{
  const uid=user?.id;
  if(!uid||!supa)throw Error('Entre na sua conta.');
  if(op==='list'||op==='ping')nick=String(myIcon());
  const {data,error}=await supa.rpc('jt62_social',{op,nick,code});
  if(uid!==user?.id||error||!data?.friends)throw Error(error?.code==='P0001'?error.message:'Não foi possível atualizar os amigos.');
  return data
 };
 let socialRevision=0;
 let lastInteraction=0;
 for(const event of ['pointerdown','input','keydown','scroll']){
  document.addEventListener(event,e=>{
   if($('#social62')&&modal.contains(e.target)){lastInteraction=Date.now();socialRevision++}
  },true)
 }
 function canRefresh(panel){
  return panel?.isConnected&&modal.open&&!panel.dataset.busy&&!panel.querySelector('details[open]')&&
   !panel.contains(document.activeElement)&&!panel.querySelector('#search64')?.value&&Date.now()-lastInteraction>3000
 }
 const item=(label,op,name='')=>'<button class="mini60" data-act62="'+op+'" data-name62="'+esc(name)+'">'+esc(label)+'</button>';
 const row=(name,tools,status='')=>'<article class="row62"><div><strong>'+esc(name)+'</strong>'+(status?'<small data-on="'+(status!=='Sem status')+'">'+esc(status)+'</small>':'')+'</div>'+tools+'</article>';
 const block=name=>item('Bloquear','block',name);
 function friend94(f){
  const games=f.history94||[];
  const actions=item(f.status==='Na sala'?'Pedir entrada':games.length?'Revanche':'Convidar',f.status==='Na sala'?'ask94':'match94',f.name);
  const history=games.map(x=>'<div><span>'+esc(D.games.find(g=>g.id===x.game)?.name||x.game)+' · '+new Date(x.played).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})+'</span><b>'+Number(x.mine)+' × '+Number(x.theirs)+'</b></div>').join('');
  const face=Number.isInteger(f.avatar99)?portrait(f.avatar99):'<i class="glyph person" aria-hidden="true"></i>';
  const playing=f.status==='Jogando'&&D.games.find(g=>g.id===f.game99);
  const status=playing?'Jogando · '+playing.name:f.status;
  const profile='<details class="profile99"><summary>'+face+'<span><strong>'+esc(f.name)+'</strong><small data-on="'+(status!=='Sem status')+'">'+esc(status)+'</small></span></summary><div>'+face+'<strong>Perfil de '+esc(f.name)+'</strong><small>Rodadas recentes juntos · '+games.length+'</small>'+(games.length?'<small>Último jogo · '+esc(D.games.find(g=>g.id===games[0].game)?.name||games[0].game)+'</small>':'')+'</div></details>';
  return '<article class="row62">'+profile+actions+item(f.star?'★ Favorito':'☆ Favoritar',f.star?'unstar':'star',f.name)+'<details class="friend94"><summary>Histórico e opções</summary><section>'+(history?'<small>Pontos · você × '+esc(f.name)+'</small>'+history:'<p>Sem rodadas juntos ainda.</p>')+'</section>'+item('Remover','remove',f.name)+block(f.name)+'</details></article>'
 }
 let next94=0,code94='',inbox94=[],pending94=false;
 async function requests94(code){
  const el=$('#requests94');
  if(!code||!el||pending94)return;
  if(code!==code94){code94=code;next94=0;inbox94=[]}
  function show(){
   if(!el.isConnected||code!==window.lobby62())return;
   const key=JSON.stringify(inbox94);
   if(el.dataset.key===key)return;
   el.dataset.key=key;
   el.innerHTML=inbox94.map(q=>row(q.name,item('Aceitar','invite',q.name)+item('Recusar','deny94',q.name),'Quer entrar na sala')).join('');
   el.querySelectorAll('button').forEach(b=>b.onclick=async()=>{
    if(pending94||window.lobby62()!==code)return;
    pending94=true;b.disabled=true;
    try{
     const d=await api(b.dataset.act62,b.dataset.name62,code);
     inbox94=(d.requests94||[]).filter(q=>q.code===code);
     if(b.dataset.act62==='invite')toast('Convite enviado. Aguarde a entrada.');
     show()
    }catch(e){toast(e.message)}finally{pending94=false;b.disabled=false}
   })
  }
  show();
  if(Date.now()<next94||document.hidden)return;
  next94=Date.now()+12000;pending94=true;
  try{const d=await api('ping');if(code===code94){inbox94=(d.requests94||[]).filter(q=>q.code===code);show()}}catch{}finally{pending94=false}
 }
 function paint(el,d,room){
  socialRevision++;
  const friends=[...d.friends].sort((a,b)=>Number(b.star)-Number(a.star));
  if(room){
   el.innerHTML=friends.map(f=>row(f.name,item('Convidar','invite',f.name),f.status)).join('')||'<p>Adicione amigos em Meu perfil para convidar.</p>';
  }else{
   // Mantém os pedidos recebidos e enviados e substitui só a lista de amizades confirmadas.
   const heading=[...document.querySelectorAll('#panel60 > h3')].find(h=>h.textContent==='Meus amigos');
   if(heading){
    while(heading.nextElementSibling?.matches('article.row60'))heading.nextElementSibling.remove();
    heading.remove()
   }
   const recent=d.recent.filter(n=>!friends.some(f=>f.name===n));
   const prev=el.querySelector('#search64')?.value||'';
   const starred=el.querySelector('#stars64')?.getAttribute('aria-pressed')==='true';
   const opened=[...el.querySelectorAll('details[open]')].map(x=>x.id).filter(Boolean);
   el.innerHTML=
   '<div id="invites66" aria-live="polite"></div>'+
   '<h3>Meus amigos ('+friends.length+')</h3>'+
   (friends.length?'<div class="filter64"><input type="search" id="search64" class="textinput" aria-label="Buscar amigo" placeholder="Buscar amigo"><button id="stars64" class="mini60" aria-pressed="'+starred+'">★ Favoritos</button></div>'+
   '<div id="list64">'+friends.map(friend94).join('')+'</div>'+
   '<p id="none64" hidden>Nenhum amigo neste filtro.</p><p>Ao aceitar um pedido, o anfitrião envia um convite.</p>':
   '<p class="empty99"><i class="art" data-art="friends" aria-hidden="true"></i>Chame sua turma! Digite o nome de um amigo acima.</p>')+
   (recent.length?'<h3>Jogaram com você</h3>'+recent.map(n=>row(n,item('Adicionar','add',n)+block(n))).join(''):'')+
   '<details id="privacy64"><summary>Minha presença · '+(d.visible?'Visível':'Oculta')+'</summary>'+
   '<p>Se ativar, seus amigos verão quando você está online e qual jogo está jogando. A atualização pode levar até 75 segundos.</p>'+item(d.visible?'Ocultar presença':'Mostrar aos amigos',d.visible?'hide':'show')+'</details>'+
   '<details id="blocks64"><summary>Bloqueios ('+d.blocked.length+')</summary><p>Bloquear remove a amizade e impede pedidos e convites. Vocês ainda podem participar de uma mesma sala.</p><form id="block62"><input class="textinput" required minlength="3" maxlength="24" pattern="[a-zA-Z0-9_]{3,24}" placeholder="Nome de usuário" aria-label="Nome para bloquear"><button class="mini60">Bloquear</button></form>'+d.blocked.map(n=>row(n,item('Desbloquear','unblock',n))).join('')+'</details>';
   const inbox=el.querySelector('#invites66');
   inbox.renderInvites=invites=>{
    const key=JSON.stringify(invites);
    if(inbox.dataset.key===key)return;
    inbox.dataset.key=key;
    d.invites=invites;
    inbox.innerHTML=(d.invites.length?'<h3><i class="art63 ticket63" aria-hidden="true"></i>Convites de sala</h3>'+d.invites.map(i=>row(i.name,item('Entrar','join',i.name)+item('Recusar','dismiss',i.name))).join(''):'<div class="empty99">'+icon64(8)+'Sem convites de sala</div>');
    bind(inbox)
   };
   inbox.renderInvites(d.invites);
   for(const id of opened)if(el.querySelector('#'+id))el.querySelector('#'+id).open=true;
   const search=el.querySelector('#search64'),stars=el.querySelector('#stars64');
   if(search){
    search.value=prev;
    function filter(){
     const value=search.value.trim().toLowerCase();
     let matches=0;
     el.querySelectorAll('#list64 article').forEach((a,i)=>{
      a.hidden=!friends[i].name.toLowerCase().includes(value)||(stars.getAttribute('aria-pressed')==='true'&&!friends[i].star);
      if(!a.hidden)matches++
     });
     el.querySelector('#none64').hidden=matches>0
    }
    search.oninput=filter;stars.onclick=()=>{stars.setAttribute('aria-pressed',String(stars.getAttribute('aria-pressed')!=='true'));filter()};filter()
   }
   el.querySelector('form').onsubmit=e=>{e.preventDefault();run('block',e.target.querySelector('input').value.trim().toLowerCase())}
  }
  async function run(op,name,b){
   if(!el.isConnected||el.dataset.busy||!modal.open)return;
   if(op==='block'&&!await ask26('Bloquear '+name+'?','Bloquear','A amizade será removida. Pedidos e convites entre vocês ficarão bloqueados.'))return;
   if(!el.isConnected||!modal.open)return;
   if(op==='remove'){
    if(await ask26('Remover '+name+'?','Remover','Essa pessoa sairá da sua lista de amigos.')&&el.isConnected&&modal.open)return profile60('friends','remover',name);
    return
   }
   if(op==='match94')return window.match94?.(name,d.friends.find(f=>f.name===name)?.history94?.[0]?.game);
   if(op==='add')return profile60('friends','pedir',name);
   if(op==='join'){
    const invite=d.invites.find(i=>i.name===name);
    if(!invite||!/^[A-Z0-9]{6}$/i.test(invite.code))return;
    history.replaceState(null,'','#sala='+invite.code);
    await window.openOnline();
    if($('#roomCode')?.value===invite.code&&modal.open)$('#joinRoomForm').requestSubmit();
    return
   }
   el.dataset.busy='1';if(b)b.disabled=true;
   try{
    const next=await api(op,name,room||'');
    if(!el.isConnected)return;
    if(op==='ask94'){toast('Pedido enviado. Aguarde o convite em Amigos.');b.textContent='Pedido enviado';return}
    if(op==='invite'){
     b.textContent='Enviado ✓';toast('Convite enviado para '+name);
     setTimeout(()=>{if(b.isConnected){b.textContent='Convidar';b.disabled=false}},30000);
     return
    }
    if(op==='block'||op==='unblock')return profile60('friends');
    paint(el,next,room);badge(next)
   }catch(e){toast(e.message)}
   finally{delete el.dataset.busy;if(b&&b.textContent!=='Enviado ✓'&&b.textContent!=='Pedido enviado')b.disabled=false}
  }
  function bind(root){
   root.querySelectorAll('[data-act62]').forEach(b=>b.onclick=()=>run(b.dataset.act62,b.dataset.name62,b))
  }
  bind(el)
 }
 async function social(el,room){
  el.className='social62';el.textContent='Atualizando…';
  try{const d=await api();if(el.isConnected){paint(el,d,room);badge(d)}}
  catch(e){if(el.isConnected){el.textContent=e.message;const retry=document.createElement('button');retry.className='mini60';retry.textContent='Tentar de novo';retry.onclick=()=>social(el,room);el.append(retry)}}
 }
 let last='',owner='',busy=false;
 function badge(d){
  const b=$('#friends62 b');b.hidden=!d.invites.length;b.textContent=String(d.invites.length);
  $('#friends62').setAttribute('aria-label',b.hidden?'Amigos':'Amigos, '+d.invites.length+(d.invites.length===1?' convite':' convites'));
  const i=d.invites[0],id=i?.sent||'';
  if(id&&last!==id){
   toast(i.name+' convidou você! Abra Amigos.');playCue('pin');
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.matches('.calm,.economy60')){
    for(const el of [b,$('#toast')])el?.animate?.([{opacity:.4,scale:'.84'},{opacity:1,scale:'1.04'},{opacity:1,scale:'1'}],{duration:420})
   }
  }
  last=id
 }
 async function ping(){
  if(owner!==(user?.id||'')){owner=user?.id||'';badge({invites:[]})}
  if(!owner||busy||document.hidden||navigator.onLine===false)return;
  busy=true;
  try{
   const panel=$('#social62'),inbox=panel?.querySelector('#invites66');
   const full=inbox?.isConnected&&modal.open&&canRefresh(panel);
   const rev99=socialRevision;
   const d=await api(full?'list':'ping').catch(e=>{if(!full)throw e;return api('ping').then(x=>({...x,partial99:true}))});
   if(panel?.dataset.busy)return;
   if(full&&!d.partial99&&rev99===socialRevision&&canRefresh(panel)){badge(d);paint(panel,d);return}
   // O contador não depende da segunda consulta, que pode falhar.
   badge(d);
   if(!inbox?.isConnected||!modal.open)return;
   const revision=socialRevision;
   // O ping pode trazer só o aviso. A lista completa inclui o código de entrada.
   const refresh=canRefresh(panel);
   if(!refresh&&inbox.dataset.key===JSON.stringify(d.invites))return;
   const fresh=await api();
   if(!inbox.isConnected||!modal.open||panel.dataset.busy)return;
   if(refresh&&revision===socialRevision&&canRefresh(panel))paint(panel,fresh);
   else inbox.renderInvites(fresh.invites);
   badge(fresh)
  }catch{}finally{busy=false}
 }
 // Um único botão mantém o contador e os eventos ao girar a tela.
 const mobile67=matchMedia('(max-width:880px)');
 function placeFriends67(){
  const button=$('#friends62'),target=mobile67.matches?$('#mobileOnline'):$('#accountBtn');
  if(button.nextElementSibling===target)return;
  const focused=document.activeElement===button;
  target.before(button);
  if(focused)button.focus({preventScroll:true})
 }
 placeFriends67();
 mobile67.addEventListener('change',placeFriends67);
 on('friends62',()=>profile60('friends'));
 window.authStart.then(()=>{ping();supa?.auth?.onAuthStateChange?.(()=>setTimeout(ping,0))});
 setInterval(ping,30000);document.addEventListener('visibilitychange',ping);
 document.addEventListener('toggle',e=>{if(e.target.id==='invite62'&&e.target.open&&window.lobby62())social(e.target.querySelector('div'),window.lobby62())},true);
 const pins=['Raio','Estrela','Coroa','Coração','Brilho','Flor'];
 // Apenas a preferência visual vai para os metadados da conta.
 const badgeKey=id=>'jt-badge62-'+(id||'guest');
 const pendingKey=id=>'jt-pending65-'+id;
 const validPin=n=>Number.isInteger(n)&&n>=-1&&n<pins.length;
 // A revisão identifica a escolha vista antes da edição, sem comparar relógios.
 const seenKey=id=>'jt-seen66-'+id;
 const attemptKey=id=>'jt-attempt66-'+id;
 const revisionOf=m=>validPin(m?.jt_emblem65)?JSON.stringify([m.jt_emblem65,m.jt_rev66??null]):null;
 const pendingFor=id=>{
  const value=load(pendingKey(id),null);
  if(validPin(value))return {pin:value,base:null,rev:'legacy'};
  return validPin(value?.pin)&&typeof value.rev==='string'?value:null
 };
 const newRevision=()=>crypto.randomUUID?.()||Date.now()+'-'+Math.random();
 let timer65;
 const syncing65=new Set();
 function schedule65(delay=0){
  clearTimeout(timer65);
  timer65=setTimeout(sync65,delay)
 }
 async function sync65(){
  const id=user?.id,auth=supa?.auth;
  if(!id||!auth?.getUser||!auth.updateUser||navigator.onLine===false||syncing65.has(id))return;
  syncing65.add(id);
  let sent;
  try{
   const result=await auth.getUser();
   const account=result.data?.user;
   if(result.error||account?.id!==id||user?.id!==id)return;
   const meta=account.user_metadata,remote=meta?.jt_emblem65,current=revisionOf(meta);
   let pending=pendingFor(id);
   const local=load(badgeKey(id),null),attempt=load(attemptKey(id),null);
   // Se a resposta se perdeu, só reconhecer a gravação exata deste aparelho.
   if(current&&attempt?.next===current&&pending&&pending.base===attempt.base){
    pending={...pending,base:current};
    if(!save(pendingKey(id),pending))return;
    save(seenKey(id),current)
   }
   // Nunca enviar o raio padrão ou a preferência de convidado como migração.
   if(validPin(remote)&&(!pending||pending.base!==current||pending.pin===remote)){
    if(!save(badgeKey(id),remote))return;
    save(seenKey(id),current);
    if(pending)save(pendingKey(id),null);
    if(attempt)save(attemptKey(id),null);
    emblem();
    if(pending&&pending.pin!==remote)toast('Emblema atualizado com a escolha da conta.');
    return
   }
   const pin=pending?.pin??local;
   if(!validPin(pin))return;
   sent=pending?.rev??null;
   const rev=newRevision();
   if(!save(attemptKey(id),{base:current,next:JSON.stringify([pin,rev])}))throw Error();
   const reply=await auth.updateUser({data:{jt_emblem65:pin,jt_rev66:rev}});
   const saved=reply.data?.user;
   if(reply.error||saved?.id!==id||saved.user_metadata?.jt_emblem65!==pin||saved.user_metadata?.jt_rev66!==rev)throw Error();
   const next=revisionOf(saved.user_metadata),latest=pendingFor(id);
   save(seenKey(id),next);
   if(latest&&latest.rev===sent)save(pendingKey(id),null);
   else if(latest&&latest.base===current)save(pendingKey(id),{...latest,base:next})
   if(load(attemptKey(id),null)?.next===next)save(attemptKey(id),null)
  }catch{
   if(user?.id===id&&pendingFor(id)&&$('#tag62'))toast('Emblema salvo no aparelho. Sincronização pendente.')
  }finally{
   syncing65.delete(id);
   const latest=pendingFor(id);
   if(user?.id===id&&sent!==undefined&&latest&&latest.rev!==sent)schedule65(250)
  }
 }
 window.addEventListener('online',()=>schedule65());
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule65(300)});
 window.authStart.then(()=>{
  schedule65();
  supa?.auth?.onAuthStateChange?.(event=>{
   if(['SIGNED_IN','SIGNED_OUT','TOKEN_REFRESHED'].includes(event))schedule65(300)
  })
 });
 function selectPin(b,i){
  const id=user?.id,choice=b.getAttribute('aria-pressed')==='true'?-1:i;
  if(!save(badgeKey(id),choice))return toast('Não foi possível salvar neste aparelho.');
  emblem();
  if(id){
   if(!save(pendingKey(id),{pin:choice,base:load(seenKey(id),revisionOf(user.user_metadata)),rev:newRevision()}))return toast('Emblema salvo apenas neste aparelho.');
   schedule65(450)
  }
  toast(choice===-1?'Emblema removido':pins[i]+([1,2,5].includes(i)?' equipada':' equipado'))
 }
 const el=$('#modalBody');
 let previous=new Set(),scene='',base={};
 const audio={friends:'pad1',draw:'paint',emoji:'pad2',truth:'pad3',who:'pull',impostor:'pin',five:'tick',mime:'pass',stop:'stop',bomb:'pad0',cards:'shuffle',memory:'flip',blind:'watchStart',lightning:'snap'};
 function enhance(){
  if($('#add60')&&!$('#social62')){
   const box=document.createElement('section');box.id='social62';$('#refresh60').before(box);social(box)
  }
  if($('#bigFace')&&!$('#tag62')){
   const wrap=document.createElement('div');wrap.className='social62';wrap.id='tag62';
   wrap.innerHTML='<h3>Emblema do perfil</h3>'+pins.map((label,i)=>'<button aria-label="'+label+'" data-emblem="'+i+'"><i class="art63" aria-hidden="true"></i><span>'+label+'</span></button>').join('');
   $('.rimList').after(wrap);
   wrap.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>selectPin(b,i));
   schedule65(250);
   wrap.insertAdjacentHTML('beforeend','<small>Toque novamente no emblema selecionado para removê-lo.</small>');emblem()
  }
  const ids=new Set();
  for(const r of el.querySelectorAll('.member60')){
   const n=r.querySelector('b')?.textContent;ids.add(n);
   if(!previous.has(n))r.classList.add('arrive62')
  }
  previous=ids;
  const id=el.dataset.scene||activeGame?.id;
  if(id&&scene!==id){scene=id;setTimeout(()=>{if(scene===id&&modal.open)playCue(audio[id]||'choose',.82+D.games.findIndex(g=>g.id===id)*.027)},130)}
 }
 function emblem(){
  const saved=load(badgeKey(user?.id),0),i=saved===-1?-1:Number.isInteger(saved)&&pins[saved]?saved:0;
  for(const target of $$('#topFace,#bigFace')){if(i===-1)delete target.dataset.emblem;else target.dataset.emblem=String(i)}
  $$('#tag62 button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
 }
 emblem();new MutationObserver(emblem).observe($('#topFace'),{childList:true});
 new MutationObserver(changes=>{if(changes.some(c=>c.target===el||c.target.id==='panel60'))enhance()}).observe(el,{childList:true,subtree:true});
 modal.addEventListener('close',()=>{scene='';previous.clear();if($('#key62'))$('#key62').remove();$('#recover62')?.reset()});
 document.addEventListener('click',e=>{if(e.target.closest('#startGame,#againGame,#againStop,#nextMime'))base={...score}},true);
 function podium(players,points={},before){
  const ranked=classify65(players,points);
  if(!ranked.some(p=>p.total!==0))return '';
  const winners=ranked.filter(p=>p.place<=3);
  return '<section class="podium62'+(winners.some(p=>p.tied)?' shared65':'')+'" aria-label="Classificação">'+winners.map(p=>{
   const place=p.place;
   const delta=p.total-(Number(before?.[p.id])||0);
   return '<div data-place="'+place+'"><strong aria-label="'+place+'º lugar">'+icon64(place-1)+'</strong>'+portrait(p.avatar)+'<b>'+esc(p.name)+'</b><span>'+p.total+' pts</span>'+(p.tied?'<em>Empate</em>':'')+(before?'<small>'+(delta>0?'+':'')+delta+' na rodada</small>':'')+'</div>'
  }).join('')+'</section>'
 }
 function localResult(){const p=podium(group,score,base);if(p)el.querySelector('.round-card')?.insertAdjacentHTML('afterend',p);base={...score}}
 if('serviceWorker' in navigator){
  navigator.serviceWorker.ready.then(reg=>{
   function offer(){
    if(!reg.waiting){$('#update62')?.remove();return}if($('#update62'))return;
    const b=document.createElement('button');b.id='update62';b.className='secondary';b.textContent='Nova versão • Atualizar';
    $('#homeTop .hero').after(b);b.onclick=()=>{if(modal.open)return;if(!reg.waiting)return location.reload();navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});reg.waiting.postMessage('activate62')}
   }
   function watch(){reg.installing?.addEventListener('statechange',()=>setTimeout(offer,0))}
   let checked=Date.now();
   function checkVersion(){
    if(document.hidden||navigator.onLine===false)return;
    if(user?.id&&pendingFor(user.id))schedule65(350);
    offer();
    if(Date.now()-checked<60000)return;
    checked=Date.now();reg.update().catch(()=>{})
   }
   document.addEventListener('visibilitychange',checkVersion);
   window.addEventListener('online',checkVersion);
   setInterval(checkVersion,300000);
   reg.addEventListener('controllerchange',offer);
   offer();watch();reg.addEventListener('updatefound',watch)
  }).catch(()=>{})
 }
 function recoveryButton(issue){
  const b=document.createElement('button');b.className='secondary';b.id='recovery62';
  b.textContent=issue?'Gerar código de recuperação':'Esqueci minha senha';
  b.onclick=()=>recover(issue);return b
 }
 function recover(issue){
  const username=user?.user_metadata?.username;
  showModal(issue?'Proteger conta':'Recuperar conta','👥','<form id="recover62" class="social62">'+
   (issue?'<p>Confirme sua senha. Um novo código invalida o anterior. Guarde-o fora do jogo, em local seguro.</p>':'<p>Use o código gerado em Minha conta. Sem ele, entre em um aparelho ainda conectado para gerar um com a senha atual.</p>'+input('who62','Usuário','text','Nome de usuário','required autocomplete="username" maxlength="24"')+input('token62','Código de uso único','password','40 caracteres','required autocomplete="off" maxlength="64"'))+
   input('pass62',issue?'Senha atual':'Nova senha','password',issue?'Senha atual':'Pelo menos 12 caracteres','required maxlength="1024" minlength="'+(issue?8:12)+'" autocomplete="'+(issue?'current-password':'new-password')+'"')+
   '<p role="status"></p><button class="primary">'+(issue?'Gerar código':'Redefinir senha')+'</button></form>'+btn('back62','Voltar','ghost'));
  on('back62',()=>account());
  const form=$('#recover62'),message=form.querySelector('p[role]'),button=form.querySelector('button');
  form.onsubmit=async e=>{
   e.preventDefault();if(button.disabled)return;
   const name=String(issue?username:val('who62')).trim().toLowerCase(),password=val('pass62'),code=issue?'':val('token62').replace(/[-\s]/g,'').toLowerCase();
   if(!issue&&(!/^[a-f0-9]{40}$/.test(code)||password.toLowerCase().includes(name))){message.textContent='Confira o código e não inclua o usuário na senha.';return}
   button.disabled=true;message.textContent='Aguarde…';
   try{
    const headers={apikey:conf.supabasePublishableKey,'Content-Type':'application/json'};
    if(issue)headers.Authorization='Bearer '+(await supa.auth.getSession()).data.session.access_token;
    const res=await fetch(conf.supabaseUrl+'/functions/v1/juntae-recovery',{method:'POST',headers,body:JSON.stringify({username:name,action:issue?'issue':'use',password,code})});
    const data=await res.json();if(!form.isConnected||!modal.open)return;
    if(!res.ok)throw Error(res.status===422?data.error:res.status===429?'Aguarde e tente novamente.':'Confira seus dados e tente novamente.');
    form.reset();
    if(issue&&/^[a-f0-9]{40}$/.test(data.code))form.innerHTML='<p>Este código aparece uma única vez. Não compartilhe.</p><code id="key62">'+data.code.match(/.{5}/g).join('-')+'</code>';
    else if(data.ok){account();toast('Senha alterada. Entre novamente.')}
    else throw Error('Não foi possível concluir.')
   }catch(err){message.textContent=err.message}finally{button.disabled=false}
  }
 }
 return {podium,localResult,recoveryButton,requests94}
})();
