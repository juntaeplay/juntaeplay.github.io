'use strict';
const gear='<i class="kit26 k7" aria-hidden="true"></i>';
$('#gear').innerHTML=gear;
const localOptions={
 truth:['level','Nível',[['leve','Leve'],['medio','Médio'],['intenso','Intenso']],'leve'],
 who:['duration','Tempo por rodada',[30,60,90],60],
 mime:['duration','Tempo por rodada',[30,60,90],60],
 draw:['duration','Tempo para desenhar',[30,45,60,90,120,180],90],
 emoji:['duration','Tempo para adivinhar',[15,30,45,60],45],
 stop:['duration','Tempo da rodada',[60,90,120],90],
 bomb:['duration','Duração máxima secreta',[20,40,60],40],
 lightning:['duration','Tempo por jogador',lightningSeconds,5],
 blind:['target','Tempo-alvo',blindRange38,10],
 cards:['deckSize','Tamanho do baralho',deckSizes,32]
};
const rims={gold:'Ouro',ice:'Gelo',ruby:'Rubi',nova:'Cósmica',jade:'Jade',sun:'Solar'};
function profilePanel(){
 const name=user?.user_metadata?.username||user?.email?.split('@')[0]||'Convidado';
 const key='jt-frame-'+(user?.id||'guest'),rim=load(key,'gold');
 showModal('Meu perfil','', '<section class="playerBanner"><button class="medal" id="bigFace" aria-label="Trocar avatar" data-rim="'+esc(rim)+'">'+portrait(myIcon())+'</button><div><small>'+(user?'CONTA JUNTAÊ':'JOGADOR LOCAL')+'</small><strong>'+esc(name)+'</strong><button id="chooseMe">Trocar avatar</button></div></section><div class="rimTitle">Moldura <span id="rimName">'+rims[rim]+'</span></div><div class="rimList">'+Object.entries(rims).map(([id,label])=>'<button data-choice="'+id+'" aria-pressed="'+(id===rim)+'"><span class="medal" data-rim="'+id+'">'+portrait(myIcon())+'</span>'+label+'</button>').join('')+'</div>'+'<div class="profile60">'+btn('friends60','Amigos','secondary')+btn('stats60','Estatísticas','secondary')+'</div>'+btn('install60','Instalar Juntaê','ghost')+controls(btn('loginMe',user?'Minha conta':'Entrar ou criar conta','secondary'),btn('doneMe','Pronto')));
 on('friends60',()=>profile60('friends'));on('stats60',()=>profile60('stats'));on('install60',installGame60);
 const choose=()=>pickIcon(myIcon(),i=>{save('jt-avatar-'+(user?.id||'guest'),i);renderAccount();profilePanel()});
 on('chooseMe',choose);on('bigFace',choose);
 $$('.rimList button').forEach(b=>b.onclick=()=>{
  const id=b.dataset.choice;save(key,id);
  $('#bigFace').dataset.rim=$('#topFace').dataset.rim=id;
  $('#rimName').textContent=rims[id];
  $$('.rimList button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 });
 on('loginMe',()=>account());on('doneMe',closeModal)
}
function displayPrefs(){
 const root=document.documentElement;
 root.style.setProperty('--light',load('jt-light',100)/100);
 root.classList.toggle('calm',load('jt-reduce',false));
}
function preferences(){
 const slider=(key,label,min,def)=>'<label class="meter" for="set-'+key+'"><span>'+label+'<output id="out-'+key+'"></output></span><input type="range" id="set-'+key+'" min="'+min+'" max="100" step="5" value="'+Number(load('jt-'+key,def))+'"></label>';
 showModal('Configurações','', '<section class="devicePrefs"><div class="jtMenu"><button id="help61">Como jogar</button></div><div class="themes61" role="group" aria-label="Tema do jogo"><button data-theme61="azul">Azul</button><button data-theme61="uva">Uva</button><button data-theme61="mar">Mar</button></div><div class="switches"><button id="audioSet"></button></div>'+slider('volume','Volume dos efeitos',0,80)+'<div class="sound24"><b>Estilo dos efeitos</b><div>'+soundStyles24.map((x,i)=>'<button data-play24="'+i+'" aria-pressed="'+(i===style24())+'">'+x+'</button>').join('')+'</div></div>'+slider('light','Brilho do jogo',40,100)+'<div class="switches"><button id="motionSet"></button></div><div class="jtMenu"><button id="jtTV"><i class="kit26 k8" aria-hidden="true"></i>Modo TV</button></div></section>'+controls(btn('restorePrefs','Restaurar','ghost'),btn('donePrefs','Pronto')));
 if(!window.Capacitor?.isNativePlatform?.()){
  $('#jtTV').parentElement.insertAdjacentHTML('afterend', `<a id="androidDownload" href="https://github.com/juntaeplay/juntaeplay.github.io/releases/download/android-71/Juntae-71.apk" style="display:flex;width:100%;box-sizing:border-box;align-items:center;justify-content:center;gap:9px;margin:6px auto 4px;padding:8px 3px;border:3px solid #081333;border-radius:12px;background:linear-gradient(#83f24c,#29ac29);box-shadow:inset 0 3px #ffffff66,inset 0 -4px #158427,0 4px #081333;color:white;font:17px var(--face,sans-serif);text-decoration:none;text-shadow:0 2px #071033,1px 0 #071033,-1px 0 #071033,0 -1px #071033">
<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#081333" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-6-6 6 6 6-6M3 16v5h18v-5"/></svg>
<span>Baixar para Android</span><small style="font-size:12px;text-align:center">APK de teste<br>26,3 MB</small></a>`);
 }
 $('#modalIcon').innerHTML=gear;
 on('help61',()=>guide61());
 if(document.fullscreenEnabled){
  const full=document.createElement('button');
  full.id='full62';full.className='secondary';
  full.textContent=document.fullscreenElement?'Sair da tela cheia':'Tela cheia';
  $('.devicePrefs').append(full);
  full.onclick=async()=>{
   try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
    closeModal()
   }catch{toast('Tela cheia indisponível neste navegador.')}
  }
 }
 theme61(load('jt-theme','azul'));
 $$('[data-theme61]').forEach(b=>b.onclick=()=>{save('jt-theme',b.dataset.theme61);theme61(b.dataset.theme61)});
 $('.devicePrefs').insertAdjacentHTML('beforeend','<details class="diag61"><summary>Diagnóstico do aparelho</summary>Versão 71 · '+(navigator.onLine?'Com rede':'Sem rede')+' · '+faults61+' erro(s) nesta sessão</details>');
 const panel76=$('.devicePrefs');
 const help76=$('#help61').parentElement;
 const covers76=[['gear','Seu','visual'],['sound','Efeitos','sonoros'],['system','Seu','aparelho']];
 pages76(panel76,[
  ['Visual',[$('.themes61'),$('#set-light').parentElement,$('#motionSet').parentElement]],
  ['Som',[$('#audioSet').parentElement,$('#set-volume').parentElement,$('.sound24')]],
  ['Sistema',[$('#jtTV').parentElement,$('#androidDownload'),$('#full62'),$('.diag61')]]
 ],index=>{
  panel76.querySelector('.banner76')?.remove();
  panel76.insertAdjacentHTML('afterbegin',banner76(...covers76[index]))
 });
 panel76.append(help76);
 function refresh(){
  for(const [id,label,v] of [['audioSet','Som',soundOn],['motionSet','Animações',!load('jt-reduce',false)]]){
   const b=$('#'+id);b.setAttribute('aria-pressed',v);b.innerHTML='<i aria-hidden="true" class="prefIcon"></i>'+label+'<span>'+(id==='audioSet'?(v?'Ligado':'Desligado'):(v?'Ativadas':'Reduzidas'))+'</span>'
  }
  for(const key of ['volume','light']){
    const input=$('#set-'+key);
    $('#out-'+key).textContent=input.value+'%';
    input.style.setProperty('--pct',100*(input.value-input.min)/(100-input.min)+'%')
  }
  displayPrefs()
 }
 for(const key of ['volume','light']){
  const input=$('#set-'+key);
  input.oninput=()=>{save('jt-'+key,Number(input.value));syncAudio();refresh()};
  if(key==='volume')input.onchange=()=>{if(soundOn)playCue('tap')}
 }
 function audio(v){soundOn=v;syncAudio();localStorage.setItem('jt-sound',v?'on':'off');if(v)playCue('tap')}
 $$('[data-play24]').forEach((b,i)=>b.onclick=()=>{
   save('jt-style',i);$$('[data-play24]').forEach(x=>x.setAttribute('aria-pressed',x===b));
   if(soundOn)playCue('tap')
 });
 refresh();on('audioSet',()=>{audio(!soundOn);refresh()});on('jtTV',tvPair);
 on('motionSet',()=>{save('jt-reduce',!load('jt-reduce',false));refresh()});
 on('restorePrefs',()=>{save('jt-theme','azul');save('jt-style',0);save('jt-volume',80);save('jt-light',100);save('jt-reduce',false);audio(true);preferences()});
 on('donePrefs',()=>{closeModal();toast('Configurações salvas!')})
}
displayPrefs();on('gear',preferences);on('accountBtn',profilePanel);on('mobileAccount',profilePanel);


// Área pessoal. As consultas retornam apenas os dados do usuário autenticado.
function icon64(n){
 return '<i aria-hidden="true" class="icon64" style="background-position:'+((n%3)*50)+'% '+(Math.floor(n/3)*50)+'%"></i>'
}
function stats64(area,rows){
 const games=rows.map(r=>({
   title:D.games.find(g=>g.id===r.jogo)?.name||r.jogo,
   rounds:Number(r.rodadas)||0,wins:Number(r.vitorias)||0,
   points:Number(r.pontos)||0,best:Number(r.recorde)||0
 })).filter(g=>g.rounds>0);
 const sum=k=>games.reduce((n,g)=>n+g[k],0);
 const fmt=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1});
 const rate=(w,n)=>n?fmt(w*100/n)+'%':'—';
 const n=sum('rounds'),w=sum('wins'),p=sum('points');
 const by=k=>[...games].sort((a,b)=>b[k]-a[k]||a.title.localeCompare(b.title,'pt-BR'));
 const tiles=[[3,'Rodadas',fmt(n)],[4,'Vitórias',fmt(w)],[5,'Taxa de vitória',rate(w,n)],
   [6,'Pontos',fmt(p)],[7,'Pts por rodada',n?fmt(p/n):'—'],[0,'Recorde',n?fmt(by('best')[0].best):'—']];
 area.innerHTML=banner76('stats','Seu','desempenho')+'<div class="totals60">'+tiles.map(([i,label,v])=>'<div>'+icon64(i)+'<strong>'+v+'</strong>'+label+'</div>').join('')+'</div>';
 if(!n){
   area.insertAdjacentHTML('beforeend','<p>Complete uma rodada online para descobrir seu jogo mais jogado e comparar seus resultados.</p>');return
 }
 function leaders(k){
   const sorted=by(k),value=sorted[0][k],all=sorted.filter(g=>g[k]===value);
   return '<b>'+all.map((g,i)=>'<span>'+esc(g.title)+(i<all.length-1&&i%2===0?' · ':'')+'</span>').join('')+'</b>'+fmt(value)+(k==='rounds'?(value===1?' rodada':' rodadas'):' pts')+(all.length>1?' por jogo':'')
 }
 area.insertAdjacentHTML('beforeend','<div class="high64"><div>Mais jogado'+leaders('rounds')+'</div><div>Melhor rodada'+leaders('best')+'</div></div>'+
 '<label for="sort64">Minigames jogados ('+games.length+') · Ordenar por</label>'+
 '<select id="sort64"><option value="rounds">Rodadas</option><option value="wins">Vitórias</option><option value="points">Pontos</option><option value="best">Recorde</option></select><div id="games64"></div>'+
 '<details><summary>Como funciona a pontuação?</summary><p>O resumo usa as rodadas online registradas na sua conta. A maior pontuação positiva da rodada vale uma vitória, inclusive em equipe. Empates declarados não contam como vitória. A taxa de vitória é a porcentagem de rodadas vencidas.</p></details>');
 const sort=area.querySelector('select');
 const games76=area.querySelector('#games64');
 const highs=area.querySelector('.high64');
 highs.querySelectorAll('b').forEach(list=>paged76(list,2));
 const totals=area.querySelector('.totals60');
 const banner=area.querySelector('.banner76');
 const rules=area.querySelector('details');
 const gamePage=document.createElement('div');
 area.append(gamePage);
 gamePage.append(area.querySelector('label'),sort,games76);
 pages76(area,[['Resumo',[totals]],['Destaques',[highs,rules]],['Jogos',[gamePage]]]);
 area.prepend(banner);
 function render(){
   gamePage.querySelector('.pager76')?.remove();
   games76.innerHTML=by(sort.value).map(g=>
    '<article><header><b>'+esc(g.title)+'</b><strong>'+fmt(g.points)+' pts</strong></header>'+
    '<p>'+fmt(g.wins)+' de '+fmt(g.rounds)+' rodadas vencidas · '+rate(g.wins,g.rounds)+'</p>'+
    '<progress aria-label="Taxa de vitória" value="'+g.wins+'" max="'+g.rounds+'"></progress>'+
    '<small>Média de '+fmt(g.points/g.rounds)+' pts por rodada · Recorde de '+fmt(g.best)+' pts</small></article>').join('')
   paged76(games76,1)
 }
 sort.onchange=render;render()
}

async function profile60(view,action,who=''){
 const friends=view==='friends',uid=user?.id;
 const back=btn('profileBack60','Voltar ao perfil','ghost');
 showModal(friends?'Amigos':'Minhas estatísticas',friends?'👥':'🏆',
   '<section class="social60"><div id="panel60" aria-live="polite">Carregando…</div>'+back+'</section>');
 const area=$('#panel60');
 on('profileBack60',profilePanel);
 if(!uid){
   area.innerHTML=(friends?banner76('team','Sua','turma'):banner76('stats','Seu','desempenho'))+'<div class="welcome64">'+(friends?'<i class="glyph users" aria-hidden="true"></i>':icon64(7))+'<h3>'+(friends?'Jogue com a sua turma':'Seu desempenho')+'</h3></div><p>Entre na sua conta para '+(friends?'adicionar amigos.':'acompanhar suas rodadas online. O placar local fica em Placar.')+'</p>'+btn('account60','Entrar ou criar conta');
   on('account60',()=>account());return
 }
 const refresh=()=>profile60(view);
 try{
   const {data:rows,error}=await supa.rpc('jt60_perfil',{acao:action||(friends?'lista':'stats'),apelido:who});
   if(!area.isConnected||user?.id!==uid)return;
   if(error)throw error;
   if(!friends){
     stats64(area,rows);
     return
   }
   const button=(i,label,op)=>'<button class="mini60" data-row60="'+i+'" data-do60="'+op+'">'+label+'</button>';
   area.innerHTML=banner76('team','Sua','turma')+'<form id="add60"><label for="friend60">Nome de usuário do amigo</label><div class="row60"><input class="textinput" id="friend60" required minlength="3" maxlength="24" pattern="[a-zA-Z0-9_]{3,24}" autocapitalize="none" spellcheck="false" placeholder="Ex. ana_10"><button class="mini60">Enviar pedido</button></div></form>'+

   [['recebidos','Pedidos recebidos'],['amigos','Meus amigos'],['enviados','Pedidos enviados']].map(([type,label])=>{
     const list=rows.map((r,i)=>r.tipo===type?'<article class="row60"><b>'+esc(r.nome)+'</b>'+(type==='recebidos'?button(i,'Aceitar','aceitar'):'')+button(i,type==='recebidos'?'Recusar':type==='amigos'?'Remover':'Cancelar','remover')+'</article>':'').join('');
     return list?'<h3>'+(type==='amigos'?'':icon64(8))+label+'</h3>'+list:''
   }).join('')+btn('refresh60','Atualizar lista','secondary');
   on('refresh60',refresh);
   $('#add60').onsubmit=e=>{e.preventDefault();profile60(view,'pedir',val('friend60').trim().toLowerCase())};
   area.querySelectorAll('[data-row60]').forEach(b=>b.onclick=async()=>{
     const r=rows[Number(b.dataset.row60)],op=b.dataset.do60;
     if(op==='remover'&&!await ask26(b.textContent+'?',b.textContent,'Confirmar para '+r.nome+'?'))return;
     if(area.isConnected&&uid===user?.id)profile60(view,op,r.nome)
   })
 }catch(err){
   if(!area.isConnected)return;
   area.innerHTML='<p role="alert">'+esc(err.code==='P0001'?err.message:'Não foi possível atualizar. Confira sua conexão.')+'</p>'+btn('retry60','Atualizar');
   on('retry60',refresh)
 }
}

let install60;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();install60=event});
async function installGame60(){
 if(install60){const prompt=install60;install60=null;await prompt.prompt();return}
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 showModal('Instalar Juntaê','', '<div class="social60"><p>'+(installed?'Você já está usando o aplicativo.':'No iPhone, abra no Safari e toque em Compartilhar → Adicionar à Tela de Início. No Android, abra o menu do Chrome e escolha Instalar aplicativo ou Adicionar à tela inicial.')+'</p><p>Após o primeiro carregamento completo, você pode jogar no modo Um celular sem internet. Salas online exigem conexão.</p>'+btn('backInstall60','Voltar ao perfil')+'</div>');
 on('backInstall60',profilePanel)
}
if('serviceWorker' in navigator && window.isSecureContext){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>console.warn('Modo offline indisponível.')))
}
document.documentElement.classList.toggle('economy60',Boolean(navigator.connection?.saveData||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2));
for(const img of document.images)img.decoding='async';
for(const button of document.querySelectorAll('[data-filter]')){
 const update=()=>button.setAttribute('aria-pressed',String(button.classList.contains('active')));
 update();new MutationObserver(update).observe(button,{attributes:true,attributeFilter:['class']})
}

// Preferências deste aparelho. Não registrar mensagens, nomes ou dados da sala.
let faults61=0;
function countFault61(){faults61++}
window.addEventListener('error',countFault61);
window.addEventListener('unhandledrejection',countFault61);
function guide61(step=0){
 const modes=[
  ['Um celular','Passe o aparelho entre os amigos. Na tela de jogos, escolha uma carta e cadastre o grupo.','Escolher jogo','randomBtn'],
  ['Juntos','Cada pessoa usa o próprio celular no mesmo lugar. Entre na conta, crie uma sala e compartilhe o código com o grupo.','Jogar juntos','togetherBtn'],
  ['À distância','Cada pessoa entra de onde estiver. Crie a sala ou use o código de seis caracteres que recebeu.','Abrir salas','onlineBtn']
 ];
 const [title,copy,label,target]=modes[step];
 showModal('Como jogar','🌐','<section class="guide61"><div class="steps61">'+
  modes.map(([name],i)=>'<button aria-label="'+name+'" aria-pressed="'+(i===step)+'" data-step61="'+i+'">'+(i+1)+'</button>').join('')+
  '</div><h3 tabindex="-1">'+title+'</h3><p>'+copy+'</p></section>'+
  controls(btn('go61',label),btn('next61',step===2?'Voltar aos ajustes':'Próximo modo','secondary')));
 $('.guide61 h3').focus();
 $$('[data-step61]').forEach(b=>b.onclick=()=>guide61(Number(b.dataset.step61)));
 on('next61',()=>step===2?preferences():guide61(step+1));
 on('go61',()=>{
  // O evento close limpa a sala anterior antes de abrir outra.
  modal.addEventListener('close',()=>$('#'+target).click(),{once:true});
  closeModal()
 })
}
function theme61(id){
 document.documentElement.dataset.theme=id;
 $$('[data-theme61]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme61===id))
}
theme61(load('jt-theme','azul'));
$('#boot61')?.remove();
