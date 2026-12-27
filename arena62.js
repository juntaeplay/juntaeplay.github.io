'use strict';
window.arena62=(()=>{
 const api=async(op='list',nick='',code='')=>{
  const uid=user?.id;
  if(!uid||!supa)throw Error('Entre na sua conta.');
  const {data,error}=await supa.rpc('jt62_social',{op,nick,code});
  if(uid!==user?.id||error||!data?.friends)throw Error(error?.code==='P0001'?error.message:'Não foi possível atualizar os amigos.');
  return data
 };
 const item=(label,op,name='')=>'<button class="mini60" data-act62="'+op+'" data-name62="'+esc(name)+'">'+esc(label)+'</button>';
 const row=(name,tools,status='')=>'<article class="row62"><div><strong>'+esc(name)+'</strong>'+(status?'<small data-on="'+(status!=='Sem status')+'">'+esc(status)+'</small>':'')+'</div>'+tools+'</article>';
 const block=name=>item('Bloquear','block',name);
 function paint(el,d,room){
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
   (d.invites.length?'<h3><i class="art63 ticket63" aria-hidden="true"></i>Convites de sala</h3>'+d.invites.map(i=>row(i.name,item('Entrar','join',i.name)+item('Recusar','dismiss',i.name))).join(''):'')+
   '<h3>Meus amigos ('+friends.length+')</h3>'+
   (friends.length?'<div class="filter64"><input type="search" id="search64" class="textinput" aria-label="Buscar amigo" placeholder="Buscar amigo"><button id="stars64" class="mini60" aria-pressed="'+starred+'">★ Favoritos</button></div>'+
   '<div id="list64">'+friends.map(f=>row(f.name,item(f.star?'★ Favorito':'☆ Favoritar',f.star?'unstar':'star',f.name)+
     '<details><summary aria-label="Opções de '+esc(f.name)+'">Opções</summary>'+item('Remover','remove',f.name)+block(f.name)+'</details>',f.status)).join('')+'</div>'+
   '<p id="none64" hidden>Nenhum amigo neste filtro.</p><p>Para convidar alguém, abra uma sala e toque em Convidar amigos.</p>':
   '<p>Envie seu primeiro pedido usando o nome de usuário de um amigo.</p>')+
   (recent.length?'<h3>Jogaram com você</h3>'+recent.map(n=>row(n,item('Adicionar','add',n)+block(n))).join(''):'')+
   '<details id="privacy64"><summary>Minha presença · '+(d.visible?'Visível':'Oculta')+'</summary>'+
   '<p>Se ativar, seus amigos verão quando você está online ou jogando. A atualização pode levar até 75 segundos.</p>'+item(d.visible?'Ocultar presença':'Mostrar aos amigos',d.visible?'hide':'show')+'</details>'+
   '<details id="blocks64"><summary>Bloqueios ('+d.blocked.length+')</summary><p>Bloquear remove a amizade e impede pedidos e convites. Vocês ainda podem participar de uma mesma sala.</p><form id="block62"><input class="textinput" required minlength="3" maxlength="24" pattern="[a-zA-Z0-9_]{3,24}" placeholder="Nome de usuário" aria-label="Nome para bloquear"><button class="mini60">Bloquear</button></form>'+d.blocked.map(n=>row(n,item('Desbloquear','unblock',n))).join('')+'</details>';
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
    if(op==='invite'){
     b.textContent='Enviado ✓';toast('Convite enviado para '+name);
     setTimeout(()=>{if(b.isConnected){b.textContent='Convidar';b.disabled=false}},30000);
     return
    }
    if(op==='block'||op==='unblock')return profile60('friends');
    paint(el,next,room);badge(next)
   }catch(e){toast(e.message)}
   finally{delete el.dataset.busy;if(b&&b.textContent!=='Enviado ✓')b.disabled=false}
  }
  el.querySelectorAll('[data-act62]').forEach(b=>b.onclick=()=>run(b.dataset.act62,b.dataset.name62,b))
 }
 async function social(el,room){
  el.className='social62';el.textContent='Atualizando…';
  try{const d=await api();if(el.isConnected){paint(el,d,room);badge(d)}}
  catch(e){if(el.isConnected){el.textContent=e.message;const retry=document.createElement('button');retry.className='mini60';retry.textContent='Tentar de novo';retry.onclick=()=>social(el,room);el.append(retry)}}
 }
 let last='',owner='',busy=false;
 function badge(d){
  const b=$('#friends62 b');b.hidden=!d.invites.length;b.textContent=String(d.invites.length);
  $('#friends62').setAttribute('aria-label',b.hidden?'Amigos':'Amigos, '+d.invites.length+' convites');
  const i=d.invites[0],id=i?.sent||'';
  if(id&&last!==id){toast(i.name+' convidou você! Abra Amigos.');playCue('pin')}
  last=id
 }
 async function ping(){
  if(owner!==(user?.id||'')){owner=user?.id||'';badge({invites:[]})}
  if(!owner||busy||document.hidden||navigator.onLine===false)return;
  busy=true;
  try{const d=await api('ping');
   const panel=$('#social62');
   if(panel&&modal.open&&!panel.dataset.busy&&!panel.querySelector('details[open]')&&!panel.contains(document.activeElement)){
    const fresh=await api();
    if(panel.isConnected&&!panel.dataset.busy&&!panel.querySelector('details[open]')&&!panel.contains(document.activeElement))paint(panel,fresh);
    badge(fresh)
   }else badge(d)}catch{}finally{busy=false}
 }
 on('friends62',()=>profile60('friends'));
 window.authStart.then(()=>{ping();supa?.auth?.onAuthStateChange?.(()=>setTimeout(ping,0))});
 setInterval(ping,30000);document.addEventListener('visibilitychange',ping);
 document.addEventListener('toggle',e=>{if(e.target.id==='invite62'&&e.target.open&&window.lobby62())social(e.target.querySelector('div'),window.lobby62())},true);
 const pins=['Raio','Estrela','Coroa','Coração','Brilho','Flor'];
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
   [...wrap.children].slice(1).forEach((b,i)=>b.onclick=()=>{const off=b.getAttribute('aria-pressed')==='true';if(!save('jt-badge62-'+(user?.id||'guest'),off?-1:i))return toast('Não foi possível salvar neste aparelho.');emblem();toast(off?'Emblema removido':pins[i]+' equipado')});wrap.insertAdjacentHTML('beforeend','<small>Toque novamente no emblema selecionado para removê-lo.</small>');emblem()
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
  const saved=load('jt-badge62-'+(user?.id||'guest'),0),i=saved===-1?-1:Number.isInteger(saved)&&pins[saved]?saved:0;
  for(const target of $$('#topFace,#bigFace')){if(i===-1)delete target.dataset.emblem;else target.dataset.emblem=String(i)}
  $$('#tag62 button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
 }
 emblem();new MutationObserver(emblem).observe($('#topFace'),{childList:true});
 new MutationObserver(changes=>{if(changes.some(c=>c.target===el||c.target.id==='panel60'))enhance()}).observe(el,{childList:true,subtree:true});
 modal.addEventListener('close',()=>{scene='';previous.clear();if($('#key62'))$('#key62').remove();$('#recover62')?.reset()});
 document.addEventListener('click',e=>{if(e.target.closest('#startGame,#againGame,#againStop,#nextMime'))base={...score}},true);
 function podium(players,points={},before){
  const ranked=players.map(p=>({...p,total:Number(points?.[p.id])||0})).sort((a,b)=>b.total-a.total);
  if(!ranked.some(p=>p.total!==0))return '';
  return '<section class="podium62" aria-label="Classificação">'+ranked.slice(0,3).map((p,i)=>{
   const place=ranked.findIndex(a=>a.total===p.total)+1;
   const delta=p.total-(Number(before?.[p.id])||0);
   return '<div data-place="'+place+'"><strong aria-label="'+place+'º lugar">'+icon64(place-1)+'</strong>'+portrait(p.avatar)+'<b>'+esc(p.name)+'</b><span>'+p.total+' pts</span>'+(ranked.filter(a=>a.total===p.total).length>1?'<em>Empate</em>':'')+(before?'<small>'+(delta>0?'+':'')+delta+' na rodada</small>':'')+'</div>'
  }).join('')+'</section>'
 }
 function localResult(){const p=podium(group,score,base);if(p)el.querySelector('.round-card')?.insertAdjacentHTML('afterend',p);base={...score}}
 if('serviceWorker' in navigator){
  navigator.serviceWorker.ready.then(reg=>{
   function offer(){
    if(!reg.waiting||$('#update62'))return;
    const b=document.createElement('button');b.id='update62';b.className='secondary';b.textContent='Nova versão • Atualizar';
    $('#homeTop .hero').after(b);b.onclick=()=>{if(modal.open)return;if(!reg.waiting)return location.reload();navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});reg.waiting.postMessage('activate62')}
   }
   function watch(){reg.installing?.addEventListener('statechange',offer)}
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
 return {podium,localResult,recoveryButton}
})();
