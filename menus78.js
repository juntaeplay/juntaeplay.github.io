// Camada visual da v75. Preserva os controles e ouvintes originais.
(()=>{
 'use strict';
 const pane=document.querySelector('#modalBody'), other=document.querySelector('#otherPage');
 const find=(root,key)=>root.querySelector(key);
 const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.matches('.calm,.economy60');
 function tabs(root,anchor,items){
  const bar=document.createElement('div');
  bar.className='switch78';bar.setAttribute('role','group');bar.setAttribute('aria-label','Seções');
  anchor.before(bar);
  items.forEach(([name,nodes],index)=>{
   const b=document.createElement('button');
   b.type='button';b.textContent=name;bar.append(b);
   b.onclick=()=>activate(index);
   for(const n of nodes)if(n)n.classList.add('part78')
  });
  function activate(index){
   items.forEach(([,nodes],i)=>{
    bar.children[i].setAttribute('aria-pressed',i===index?'true':'false');
    nodes.forEach(n=>n?.classList.toggle('hide78',i!==index))
   });
   pane.scrollTop=0
  }
  activate(0)
 }
 function decorate(){
  const pref=find(pane,'.devicePrefs');
  if(pref&&!find(pref,'.switch78')){
   const el=q=>find(pref,q);
   const extras=document.createElement('div');
   extras.className='prefs85';
   for(const [key,label] of [['jt-count85','Contagem local'],['jt-touch85','Vibração']]){
    if(key==='jt-touch85'&&!navigator.vibrate)continue;
    const b=document.createElement('button');b.type='button';
    const paint=()=>{const yes=!!load(key,false);b.setAttribute('aria-pressed',String(yes));b.textContent=label+(yes?' · Sim':' · Não')};
    b.onclick=()=>{save(key,!load(key,false));paint();if(key==='jt-touch85'&&load(key,false))navigator.vibrate(15)};
    paint();extras.append(b)
   }
   el('#restorePrefs')?.addEventListener('click',()=>{save('jt-touch85',false);save('jt-count85',false)},{capture:true});
   el('#motionSet').parentElement.after(extras);
   tabs(pref,pref.firstElementChild,[
    ['Visual',[el('.themes61'),el('#set-light').parentElement,el('#motionSet').parentElement,extras]],
    ['Som',[el('#audioSet').parentElement,el('#set-volume').parentElement,el('.sound24')]],
    ['Sistema',[el('#jtTV').parentElement,el('#androidDownload'),el('#full62'),el('.diag61')]]
   ]);
   pref.append(el('#help61').parentElement)
  }
  const medals=find(pane,'#tag62');
  if(medals&&!find(pane,'.switch78')){
   const frame=find(pane,'.rimTitle');
   tabs(pane,frame,[['Emblemas',[medals]],['Molduras',[frame,find(pane,'.rimList')]],['Conta',[find(pane,'#install60'),find(pane,'#loginMe').parentElement]]]);
   find(pane,'.playerBanner').after(find(pane,'.profile60'))
  }
  const near=find(pane,'#nearRoom');
  if(near?.parentElement.matches('.round-card')&&find(pane,'#farRoom')){
   const far=find(pane,'#farRoom');
   const menu=document.createElement('div');menu.className='choose78';
   menu.innerHTML='<div class="fox78"><strong><span>Chame a</span> <b>turma!</b></strong><img src="assets/mascotes/fox28.webp" alt=""></div>';
   for(const [button,place,icon,mode] of [[near,'No mesmo lugar','users','near'],[far,'De onde estiver','globe','remote']]){
    const count=button.parentElement.querySelector('p').textContent.split(' ')[0];
    button.parentElement.remove();button.className='route78 '+mode;
    button.innerHTML='<i class="glyph '+icon+'"></i><span>'+button.textContent+'<small>'+place+'</small></span><em>'+count+' jogos</em>';
    menu.append(button)
   }
   menu.insertAdjacentHTML('beforeend','<p>Cada um entra com o código no próprio celular.</p>');pane.append(menu)
  }
 }
 function markCover(el){
  const card=find(el,'.cover75');
  if(!card||card.dataset.look)return;
  const icon=find(card,'[data-art]'),words=find(card,'div');
  if(!icon||!words)return;
  card.dataset.look=icon.dataset.art;
  const heading=document.createElement('span');
  heading.textContent=words.firstChild.textContent;
  words.firstChild.replaceWith(heading);
  for(const line of [heading,find(words,'strong')]){
   line.style.setProperty('--len',String(Math.max(7,line.textContent.length)));
   line.setAttribute('data-title',line.textContent)
  }
  card.insertAdjacentHTML('beforeend','<i class="star78" aria-hidden="true"></i><i class="flash78" aria-hidden="true"></i>')
 }
 function render(){
  decorate();markCover(pane);
  const mini=find(pane,'#mini75');
  if(mini&&!mini.dataset.watch){
   mini.dataset.watch='1';
   new MutationObserver(()=>markCover(mini)).observe(mini,{childList:true})
  }
 }
 new MutationObserver(render).observe(pane,{childList:true});
 new MutationObserver(()=>{
  const first=find(other,'.podium62 [data-place="1"]');
  if(!first||reduced())return;
  for(let n=0;n<14;n++){
   const confetti=document.createElement('i');confetti.className='paper78';confetti.setAttribute('aria-hidden','true');
   confetti.style.background=['#ffcc00','#ff4080','#64ffef','#fff'][n%4];
   first.append(confetti);
   const x=(n%2?1:-1)*(35+Math.random()*86);
   const anim=confetti.animate([{transform:'translate(0,0)'},{transform:'translate('+x+'px,-58px) rotate(220deg)',offset:.4},{transform:'translate('+x*1.16+'px,95px) rotate(500deg)',opacity:0}],{duration:820,delay:n*12,fill:'backwards',easing:'ease-out'});
   anim.onfinish=()=>confetti.remove()
  }
 }).observe(other,{childList:true});
 render()
})();

// Letras desenhadas em uma grade de 70 x 100. O texto original continua acessível.
(()=>{
 const letters={
 A:'M0 98L19 6 53 0 76 92 51 99 47 79 26 82 23 97Z M29 61L43 57 35 30Z',
 B:'M4 100L6 23 0 24 0 7 55 0 71 17 65 39 51 49 69 54 64 82 49 93Z M29 40L44 34 47 22 29 25Z M28 76L43 71 47 58 28 62Z',
 C:'M7 86L1 29 18 8 57 0 70 15 60 35 49 25 27 31 30 74 49 69 56 56 73 70 60 91 21 100Z',
 D:'M4 100L2 8 48 0 68 17 70 67 50 91Z M28 72L45 64 43 30 27 26Z',
 E:'M5 99L3 8 66 0 61 22 28 27 27 41 57 35 54 55 28 62 28 76 67 67 63 91Z',
 F:'M4 100L2 8 67 0 64 23 28 27 28 43 60 37 56 60 29 65 30 94Z',
 G:'M3 80L1 35 18 10 57 0 70 17 56 32 48 25 27 32 28 74 48 69 48 58 35 61 35 44 70 37 69 82 50 94 18 100Z',
 H:'M3 99L1 8 26 2 28 39 47 35 47 5 70 0 72 93 47 99 47 59 28 63 28 94Z',
 I:'M3 100L1 6 28 0 30 94Z',
 J:'M0 79L4 55 24 53 25 76 41 70 39 27 17 29 15 7 67 0 66 76 52 91 16 100Z',
 K:'M4 100L1 6 26 1 27 39 49 1 73 8 45 49 76 86 54 100 27 63 28 95Z',
 L:'M4 100L2 7 27 0 29 73 62 64 60 91Z',
 M:'M2 99L3 7 29 1 45 43 63 4 84 0 89 94 65 99 63 51 44 83 26 51 25 95Z',
 N:'M3 100L1 8 24 1 48 47 47 6 70 0 72 93 51 99 26 53 27 94Z',
 O:'M3 82L0 32 20 9 55 0 71 17 72 68 53 91 18 100Z M26 68L33 75 48 64 46 31 39 25 24 36Z',
 P:'M4 100L1 7 53 0 70 16 67 49 48 65 28 69 28 95Z M27 47L43 41 46 23 27 26Z',
 Q:'M2 81L0 29 18 9 56 0 72 15 72 67 65 76 79 91 59 104 47 91 18 99Z M25 68L33 74 41 70 33 58 47 51 45 26 25 34Z',
 R:'M4 99L3 24 0 25 0 7 53 0 70 16 65 44 45 55 78 82 58 101 28 65 29 94Z M27 43L43 35 46 22 27 25Z',
 S:'M2 88L7 68 42 73 45 61 12 56 1 41 6 16 23 5 62 0 68 22 29 26 27 36 60 42 69 55 65 81 48 95 15 100Z',
 T:'M25 100L23 28 1 31 0 8 71 0 68 23 48 25 50 94Z',
 U:'M3 82L1 7 26 1 28 74 46 68 46 6 70 0 70 77 54 93 18 100Z',
 V:'M0 8L26 1 38 67 48 5 74 0 55 93 23 100Z',
 W:'M0 6L23 0 30 54 43 18 58 16 70 53 76 4 99 0 88 94 62 99 49 66 37 94 12 100Z',
 X:'M0 10L23 0 37 29 51 1 74 6 51 48 76 89 53 100 37 68 22 99 0 91 24 49Z',
 Y:'M1 10L23 0 37 33 51 3 76 1 49 57 49 95 25 100 24 57Z',
 Z:'M3 8L65 0 69 20 32 74 68 66 65 91 4 100 0 79 37 25 4 31Z',
 '5':'M6 7L65 0 63 22 27 26 25 39 52 33 68 47 66 80 49 94 13 100 1 82 18 68 25 76 43 70 44 56 22 61 3 53Z',
 '?':'M0 24L17 6 53 0 69 16 66 40 44 56 43 66 20 70 20 47 43 31 43 22 25 26 17 38Z M21 79L44 75 43 96 21 100Z',
 '!':'M1 6L32 0 25 66 6 70Z M6 79L27 76 26 97 6 100Z',
 ',':'M4 81L27 76 22 101 4 112 10 97 3 97Z','/':'M0 100L24 3 43 0 19 97Z'
 };
 const marks={'́':'M-14 -5L2 -24 19 -18 0 -5Z','̂':'M-22 -9L-4 -25 17 -14 13 -6 -3 -12 -15 -3Z','̃':'M-23 -14L-11 -24 7 -19 18 -25 21 -14 9 -7 -8 -11 -18 -5Z','̀':'M-17 -19L0 -24 14 -6 0 -5Z','̧':'M-7 94L9 92 3 102 13 105 9 119 -11 123 -12 114 1 111 -9 108Z'};
 const ns='http://www.w3.org/2000/svg';
 function tag(name,attrs,parent){
  const n=document.createElementNS(ns,name);
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
  if(parent)parent.append(n);
  return n
 }
 let seq=0;
 function draw(el,mode){
  const text=el.textContent.trim().toUpperCase();
  if(!text||text.length>32||el.querySelector('svg')||el.querySelector('button'))return;
  const glyphs=[];let x=0;
  for(const ch of text){
   if(ch===' '){x+=30;continue}
   const [base,m]=ch.normalize('NFD');
   if(!letters[base]||(m&&!marks[m]))return;
   const w=({I:31,M:90,W:100,L:63,'!':33,',':29,'/':44,E:66,F:67,R:76,Q:78,A:76})[base]||72;
   glyphs.push({base,m,w,x});x+=w+4
  }
  const id='boraTitle'+(++seq), ink='#0d061b';
  const svg=tag('svg',{'aria-hidden':'true',focusable:'false',class:'boraArt',preserveAspectRatio:mode==='head'?'xMinYMid meet':'xMidYMid meet'});
  const defs=tag('defs',{},svg);
  for(const [key,colors] of [['ice',['#fff','#fff','#d6f6ff','#68cbff']],['sun',['#fff966','#ffe800','#ffbd05','#ff8100']]]){
   const g=tag('linearGradient',{id:id+key,x1:'0%',y1:'0%',x2:'22%',y2:'100%'},defs);
   colors.forEach((c,i)=>tag('stop',{offset:['0%','70%','71%','100%'][i],'stop-color':c},g))
  }
  const rows=[glyphs];
  const widths=rows.map(row=>row.at(-1).x+row.at(-1).w-row[0].x);
  const width=Math.max(...widths);
  // Encoste as duas linhas pelo desenho, independentemente da largura da frase.
  const banner=el.closest('.cover75')?.parentElement===pane;
  const upper=mode==='ice';
  const accent=glyphs.some(g=>g.m&&g.m!=='̧');
  const start=banner&&!upper?(accent?-21:1):-38;
  const end=banner&&upper?112:147;
  svg.setAttribute('viewBox','-25 '+start+' '+(width+55)+' '+(end-start));
  const layers=[[17,13,ink],[14,6,'#71128c'],[7,5,'#a823b5'],[0,10,ink],[0,0,null]];
  for(const [dy,stroke,color] of layers){
   const layer=tag('g',{transform:'translate(0 '+dy+')','stroke-linejoin':'round','stroke-width':stroke,stroke:color||'none','fill-rule':'evenodd'},svg);
   rows.forEach((row,r)=>row.forEach(({base,m,x,w},i)=>{
    const px=x-row[0].x+(width-widths[r])/2,py=r*137+[2,-2,3,-1][i%4];
    const gold=mode==='sun'||(mode==='head'&&text.includes(' ')&&i>=row.length-text.split(' ').at(-1).length);
    const group=tag('g',{transform:'translate('+(px+8)+' '+py+') skewX(-9) rotate('+[-3,2,-2,1][i%4]+' '+w/2+' 50)',fill:color||'url(#'+id+(gold?'sun':'ice')+')'},layer);
    tag('path',{d:letters[base]},group);
    if(m)tag('path',{d:marks[m],transform:'translate('+w/2+' 0)'},group)
   }))
  }
  el.append(svg);el.classList.add('boraLetter');
 }
 const style=document.createElement('style');
 style.textContent=`
 body .boraLetter.boraLetter.boraLetter{position:relative;color:transparent!important;-webkit-text-fill-color:transparent!important;-webkit-text-stroke:0!important;text-shadow:none!important;filter:none!important;transform:none!important}
 .boraArt{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
 #modal:has(.cover75) .modal-head #modalIcon{display:none!important;background:none!important}
 #modal .modal-head #modalTitle{text-align:left;flex:1 1 0;min-width:0}
 #modal .modal-head #closeModal{margin-left:auto}
 #modal .modal-head #modalTitle,body #otherPage .page-card>h2,body #modalBody .page-card>h2,body #homeTop .sectionbar h2,body .sectionbar h2.clean82{
  font:400 clamp(21px,6.3vw,29px)/1.14 Lilita,sans-serif!important;
  color:#fff!important;-webkit-text-fill-color:white!important;-webkit-text-stroke:3px #091332!important;
  paint-order:stroke fill;filter:none!important;text-shadow:0 3px #091332!important;
  letter-spacing:.015em;transform:none!important;text-transform:uppercase;
  white-space:nowrap;text-align:left;overflow-wrap:normal;margin:0;padding:4px 3px 6px;
  min-width:0;box-sizing:border-box;font-size:var(--fit82,clamp(21px,6.3vw,29px))!important
 }
 #modal .modal-head #modalTitle{display:block}
 #modal:has(#modalBody>.cover75:first-child) .modal-head{
  position:relative;z-index:6;flex:0 0 0;min-height:0;height:0;padding:0;margin:0;border:0;box-shadow:none;background:none;overflow:visible
 }
 #modal:has(#modalBody>.cover75:first-child) .modal-head #modalTitle{
  position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);padding:0
 }
 #modal:has(#modalBody>.cover75:first-child) #closeModal{
  position:absolute;right:5px;top:4px;width:44px;height:44px;min-height:44px;margin:0;z-index:8
 }
 #modal #modalBody:has(>.cover75:first-child){padding-top:0;--pad82:10px;padding-inline:var(--pad82)}
 #modal #modalBody>.cover75:first-child{
  width:calc(100% + 2 * var(--pad82));margin:0 calc(-1 * var(--pad82)) 14px;
  border:0;border-radius:0;border-bottom:4px solid #090923;box-shadow:inset 0 4px #ffffff77,0 3px #102667;
  height:clamp(138px,22dvh,198px);min-height:138px;flex-shrink:0
 }
 #modal #modalBody>.cover75:first-child>div{
  position:absolute;inset:49px 2% 7px 43%;width:auto;height:auto;display:grid;
  grid-template-rows:48% 52%;grid-template-columns:100%;gap:0;align-self:stretch;
  padding:0;transform:rotate(-3deg);justify-items:center;align-items:center
 }
 #modal #modalBody>.cover75:first-child>div>.boraLetter{width:100%;height:100%;margin:0;padding:0}
 #modal #modalBody>.cover75:first-child>div>span.boraLetter{width:94%}
 #modal #modalBody>.cover75:first-child>div>strong.boraLetter{margin-top:0}
 #modal #modalBody>.cover75:first-child>div>small{
  position:absolute;top:-36px;left:calc(50% - 24px);margin:0;transform:translateX(-50%) rotate(3deg);padding:4px 8px;
  font-size:clamp(12px,3.65vw,15px);color:#fff;border-radius:8px;background:#10103e;
  border:2px solid #0a0829;box-shadow:inset 0 2px #535498,0 2px #08052555;white-space:nowrap
 }
 #modal #modalBody>.cover75:first-child .art{position:absolute;left:0;width:42%;height:97%;transform:rotate(-5deg)}
 #modal #modalBody>.cover75:first-child .flash78{left:36%;top:4%;width:6%;height:17%}
 @media(min-height:540px){#modal #modalBody>.cover75:first-child{position:sticky;top:0;z-index:4}}

 body :is(#otherPage,#modalBody) .page-card>h2.clean82{display:flex;align-items:center;gap:9px;padding:5px 9px 7px;margin-bottom:12px;border:2px solid #090923;border-radius:11px;min-height:49px}
 .page-card>h2.clean82 .glyph{width:33px;height:33px;flex:none;object-fit:contain}
 body .sectionbar h2.clean82{flex:1;max-width:340px}
 #modalBody .cover75>div>.boraLetter{width:100%;height:clamp(31px,6.4dvh,55px);font-size:0;line-height:0}
 #modalBody .cover75>div:has(.boraLetter){gap:0;transform:rotate(-3deg);grid-template-columns:minmax(0,1fr)}
 #modalBody .cover75>div>.boraLetter+strong.boraLetter{margin-top:-4px}
 #modalBody .cover75>div:has(.boraLetter) small{margin-top:1px}
 #modalBody #mini75 .cover75>div>.boraLetter{height:clamp(30px,5dvh,47px);font-size:0}
 #otherPage .page-card>h2.boraLetter .boraArt{left:45px;width:calc(100% - 46px);max-width:310px}
 #otherPage .page-card>h2.boraLetter{min-height:50px}
 body .sectionbar h2.boraLetter{height:clamp(38px,11vw,56px);flex:1;max-width:340px}
 @media(max-height:670px){#modalBody .cover75>div>.boraLetter{height:37px}}
 `;
 document.head.append(style);
 const title=document.querySelector('#modalTitle'),pane=document.querySelector('#modalBody'),page=document.querySelector('#otherPage');
 const sizes82=new WeakMap();
 function fit82(el){
  const w=el.clientWidth;
  if(!w)return;
  const key=w+'|'+innerWidth+'|'+el.textContent;
  if(sizes82.get(el)===key)return;
  sizes82.set(el,key);
  el.style.removeProperty('--fit82');
  let size=parseFloat(getComputedStyle(el).fontSize);
  while(el.scrollWidth>w&&size>12){
   size=Math.max(12,Math.min(size-1,Math.floor(size*w/el.scrollWidth)));
   el.style.setProperty('--fit82',size+'px')
  }
 }
 const observer82=new ResizeObserver(entries=>entries.forEach(({target})=>fit82(target)));
 function heading82(el){
  if(!el.classList.contains('clean82')){el.classList.add('clean82');observer82.observe(el)}
  fit82(el)
 }
 document.fonts.ready.then(()=>document.querySelectorAll('.clean82').forEach(el=>{sizes82.delete(el);fit82(el)}));
 function paint(){
  if(!pane.querySelector(':scope>.cover75:first-child'))heading82(title)
  for(const card of pane.querySelectorAll('.cover75>div')){
   const top=card.querySelector('span'),bottom=card.querySelector('strong');
   if(top&&bottom){draw(top,'ice');draw(bottom,'sun');
    if(card.parentElement===pane.firstElementChild){
     top.querySelector('svg')?.setAttribute('preserveAspectRatio','xMidYMax meet');
     bottom.querySelector('svg')?.setAttribute('preserveAspectRatio','xMidYMin meet')
    }
   }
  }
  const fox=pane.querySelector('.fox78 strong');
  if(fox){draw(fox.querySelector('span'),'ice');draw(fox.querySelector('b'),'sun')}
  for(const root of [page,pane])for(const el of root.querySelectorAll('.page-card>h2')){
   const icon=el.querySelector('.glyph.users');
   if(icon&&root.querySelector('#addPlayer')){
    const shield=document.createElement('img');
    shield.src='grupo70.webp';shield.alt='';shield.className='glyph grupo70';
    icon.replaceWith(shield)
   }
   heading82(el)
  }
 }
 for(const root of [title,pane,page])new MutationObserver(paint).observe(root,{childList:true});
 // Observar só o seletor da sala evita inspecionar mudanças de relógio e desenho.
 let watched79;
 const coverObserver=new MutationObserver(paint);
 function watchCover(){
  const mini=pane.querySelector('#mini75');
  if(watched79===mini)return;
  coverObserver.disconnect();watched79=mini;
  if(mini)coverObserver.observe(mini,{childList:true})
 }
 new MutationObserver(watchCover).observe(pane,{childList:true});watchCover();
 const home=document.querySelector('.sectionbar h2');
 if(home)heading82(home);
 paint()
})();

// Progresso local da turma e progresso da conta calculado a partir das estatísticas.
(()=>{
 const localKey='jt79-turma';
 function history(){
  const saved=load(localKey,null);
  return saved&&Number.isSafeInteger(saved.n)&&saved.n>=0&&Array.isArray(saved.games)?saved:{n:Math.max(0,Number(localRounds)||0),games:[]}
 }
 const key80='jt80-daily';
 const medals80=[['Faísca',1],['Rubi',4],['Astro',10]];
 // Camadas vetoriais sem IDs compartilhados entre a coleção e o cabeçalho.
 const star87='<svg class="star87" aria-hidden="true" viewBox="0 0 48 48"><path fill="#ed7908" stroke="#130b27" stroke-width="4" stroke-linejoin="round" d="M22 3 30 15 45 16 44 21 35 30 38 44 24 39 11 46 10 41 12 30 2 20 3 16 16 14Z"/><path fill="#ffc20a" d="M22 4 30 16 44 17 33 27 36 40 24 34 11 41 14 27 4 17 17 15Z"/><path fill="#fff76a" d="M22 4 24 23 4 17 17 15ZM24 23 30 16 44 17ZM14 27 24 23 11 41Z"/><path fill="#ff9700" d="M33 27 24 23 36 40Z"/><path fill="white" d="M18 17 21 10 21 19 11 18Z"/></svg>';
 const check87='<svg class="check87" aria-label="Concluída" role="img" viewBox="0 0 32 32"><path stroke="#071536" stroke-width="3" fill="#23af47" d="M16 2 29 8 29 23 16 31 3 23 3 8Z"/><path fill="#92fc32" d="M16 4 27 9 26 16 6 21 5 9Z"/><path fill="none" stroke="#093527" stroke-width="6" d="M8 16l6 6 10-11"/><path fill="none" stroke="white" stroke-width="4" d="M8 15l6 6 10-11"/></svg>';
 const lock87='<svg class="lock87" aria-hidden="true" viewBox="0 0 32 36"><path d="M7 20V12a9 9 0 1 1 18 0v8" fill="none" stroke="#0e0927" stroke-width="7"/><path d="M7 20V12a9 9 0 1 1 18 0v8" fill="none" stroke="#deffff" stroke-width="3"/><rect x="2" y="15" width="28" height="19" rx="4" fill="#ffb913" stroke="#140c27" stroke-width="3"/><path fill="#fff786" d="M4 18H28L4 25Z"/><path fill="#21132a" d="M14 25a3 3 0 1 1 4 0l1 5h-6Z"/></svg>';
 const art87=[
  '<path fill="#ff5718" d="M20 78 6 58 15 61 9 32 28 43 38 10 55 32 74 17 70 42 93 30 80 61 90 59 72 81 48 93Z"/><path fill="#ffbf12" stroke="none" d="M22 67 16 45 36 56 40 23 54 40 68 28 61 54 83 42 69 72 48 86Z"/><path fill="#431573" d="M21 55 47 31 79 50 66 78 42 86Z"/><path fill="#f98b06" d="M45 16 86 5 63 39 84 35 24 96 36 61 16 65Z"/><path fill="#ffe40c" stroke="none" d="M47 18 80 9 54 44 75 39 33 82 44 54 21 60Z"/><path fill="#fffca5" stroke="none" d="M47 18 80 9 51 26 21 60Z"/><path fill="#fff" stroke-width="3" d="M33 43 50 44 41 51 34 49ZM56 44 70 40 63 48 55 51Z"/>',
  '<path fill="#f49009" d="M34 56 6 34 7 50 16 57 11 59 19 69 28 71 27 77 48 84 73 77 72 71 81 69 89 59 84 57 93 50 94 34 66 56Z"/><path fill="#ffed67" stroke="none" d="M9 40 30 54 10 47ZM91 40 70 54 90 47Z"/><path fill="#ffbd08" d="M32 34 24 10 42 19 50 4 58 19 76 10 68 34Z"/><path stroke="none" fill="#fff7a7" d="M50 9 51 26 33 27 28 16 43 24Z"/><path fill="#9b0752" d="M17 47 31 27 69 27 83 47 81 55 50 95 19 55Z"/><path fill="#ff1658" stroke-width="3" d="M18 48 33 29H67L82 48 50 86Z"/><path fill="#ff85b4" stroke-width="3" d="M18 48 33 29H67L82 48Z"/><path fill="#ec1759" stroke-width="3" d="M34 48 50 29 66 48 50 86Z"/><path fill="#ff709e" stroke="none" d="M37 49 50 50 50 80Z"/><path fill="#fff" stroke="none" d="M25 45 34 32 41 32 33 44ZM61 54 65 55 58 64Z"/>',
  '<path fill="#6b28d4" d="M13 55 21 26 48 12 75 19 89 46 80 77 54 90 26 79Z"/><path fill="#3feaff" d="M50 4 64 30 94 33 73 55 79 87 50 74 21 87 27 56 6 33 36 30Z"/><path fill="#167bdc" stroke="none" d="M50 46 89 35 70 55 75 81 50 68 25 81Z"/><path fill="#ddffff" stroke="none" d="M49 11 50 45 14 36 39 33Z"/><path fill="#130d31" stroke-width="2" d="M25 40 77 37 69 52 56 52 51 46 46 53 33 54Z"/><path fill="#fff" stroke="none" d="M33 44 42 43 35 49ZM57 42 67 41 60 47Z"/><path fill="#fff" stroke-width="3" d="M43 58 60 56Q53 69 43 58Z"/><path fill="#ffc328" stroke-width="3" d="M24 57Q-6 87 61 65Q94 53 82 46L87 42Q114 60 41 80Q-13 92 19 52Z"/>'
 ];
 function badge80(i){
  return '<svg width="44" height="44" class="medal87" viewBox="0 0 100 102" role="img" aria-label="'+medals80[i][0]+'"><g fill="none" stroke="#100a27" stroke-linejoin="round" stroke-width="5">'+art87[i]+'</g><path fill="white" d="M17 9 19 16 26 18 19 20 17 27 15 20 8 18 15 16Z"/></svg>'
 }
 function daily80(){
  const d=new Date(),day=[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
  const a=load(key80,null);
  if(!Number.isSafeInteger(a?.stars)||!Array.isArray(a.games)||!Array.isArray(a.seen))return {day,n:0,games:[],stars:0,seen:[],pin:-1};
  if(a.day!==day)Object.assign(a,{day,n:0,games:[]});
  return a
 }
 const goals80=a=>[['Complete uma rodada',a.n,1,1],['Jogue dois minigames',a.games.length,2,2],['Complete quatro rodadas',a.n,4,3]];
 const earned80=a=>goals80(a).reduce((v,[,n,m,r])=>v+(n>=m?r:0),0);
 function credit80(game,round){
  const a=daily80();
  if(round&&a.seen.includes(round))return;
  if(round)a.seen=[...a.seen.slice(-99),round];
  const before=earned80(a);
  a.n++;
  if(!a.games.includes(game))a.games.push(game);
  const gain=earned80(a)-before;
  a.stars+=gain;
  if(!save(key80,a))return toast('Sem espaço para salvar a missão.');
  if(gain){
   const medal=medals80.find(([,cost])=>a.stars>=cost&&a.stars-gain<cost);
   if(medal)window.prize85?.('Emblema '+medal[0]+' · +'+gain+(gain===1?' estrela':' estrelas'),badge80(medals80.indexOf(medal)));
   else window.prize85?.('Missão cumprida! +'+gain,star87)
  }
 }
 const stars87=n=>n+(n===1?' estrela':' estrelas');
 function missions80(){
  const a=daily80();
  return '<summary><span>Missões diárias</span><b aria-label="'+stars87(a.stars)+'">'+a.stars+star87+'</b></summary>'+
   goals80(a).map(([label,n,m,r])=>{
    const v=Math.min(n,m);
    return '<section class="'+(v===m?'done87':'')+'">'+(v===m?check87:'<em>'+v+'/'+m+'</em>')+
     '<div>'+label+'<i aria-hidden="true"><u style="width:'+100*v/m+'%"></u></i></div><b aria-label="Recompensa de '+stars87(r)+'">+'+r+star87+'</b></section>'
   }).join('')+
   '<div>'+medals80.map(([name,cost],i)=>{
    const locked=a.stars<cost,active=a.pin===i;
    return '<button type="button" data-pin80="'+i+'" aria-label="'+name+(locked?' · desbloqueia com '+stars87(cost):'')+'" aria-pressed="'+active+'" '+(locked?'disabled':'')+'>'+badge80(i)+
     (active?check87:locked?lock87:'')+'<strong>'+name+'</strong>'+(locked?'<b>'+cost+star87+'</b>':'<small>'+(active?'Em uso':'Usar')+'</small>')+'</button>'
   }).join('')+'</div><p>Toque para usar ou retirar um emblema.<br>Novas missões à meia-noite. As estrelas ficam neste aparelho.</p>'
 }
 function refresh80(){
  const box=document.querySelector('#daily80');
  if(!box)return;
  box.innerHTML=missions80();
  const a=daily80(),summary=box.querySelector('summary');
  summary.insertAdjacentHTML('afterbegin',medals80[a.pin]?badge80(a.pin):icon64(3))
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('#daily80 button[data-pin80]');
  if(!button)return;
  const i=Number(button.dataset.pin80),a=daily80();
  if(!medals80[i]||a.stars<medals80[i][1])return;
  a.pin=a.pin===i?-1:i;
  if(!save(key80,a))return toast('Não foi possível salvar o emblema.');
  refresh80();
  document.querySelector('#daily80 [data-pin80="'+i+'"]').focus({preventScroll:true})
 });
 const originalInvite80=invite;
 invite=function(code,screen){
  return originalInvite80(code,screen)+'<div class="links80"><button type="button" data-copy80>Copiar link</button><button type="button" data-share80>'+(navigator.share?'Compartilhar':'Ver link')+'</button><input readonly hidden aria-label="Link da sala" value="'+esc(joinURL(code))+'"></div>'
 };
 document.addEventListener('click',async e=>{
  const button=e.target.closest('.links80 button');
  if(!button)return;
  const field=button.parentNode.querySelector('input'),url=field.value;
  try{
   if(button.hasAttribute('data-copy80')){await navigator.clipboard.writeText(url);return toast('Link copiado!')}
   if(navigator.share)return await navigator.share({title:'Juntaê',url})
  }catch(err){if(err.name==='AbortError')return}
  field.hidden=false;field.focus();field.select()
 });
 document.addEventListener('paste',e=>{
  if(e.target.id!=='roomCode')return;
  const match=e.clipboardData?.getData('text').trim().match(/(?:^|#sala=)([a-z0-9]{6})$/i);
  if(match){e.preventDefault();e.target.value=match[1].toUpperCase();e.target.dispatchEvent(new Event('input',{bubbles:true}))}
 });
 const oldRound=recordRound;
 recordRound=function(){
  const h=history();oldRound();h.n++;
  if(activeGame?.id&&!h.games.includes(activeGame.id))h.games.push(activeGame.id);
  save(localKey,h);if(activeGame?.id)credit80(activeGame.id);if(h.n%10===0)window.prize85?.('Turma local · Nível '+(1+h.n/10),icon64(3))
 };
 window.jtResult79=(s,id,outcome)=>{
  if(outcome==='VITÓRIA')window.spark85?.();
  if(s.round&&s.players.some(p=>p.id===id))credit80(s.game,JSON.stringify([id,s.game,s.round]));
  if(s.game!=='memory'||!s.players.some(p=>p.id===id))return;
  const key='jt79-memory-'+id;
  if(s.completions>load(key,0))save(key,s.completions)
 };
 function journey(n,w,games,online){
  const xp=n*10+w*5,level=1+Math.floor(xp/100);
  const prizes=[[3,'Estreia',n,1,'rodada'],[4,'Maratona',n,10,'rodadas'],[7,'Explorador',games,3,'jogos'],[0,'Veterano',n,50,'rodadas']];
  if(online)prizes.push([5,'Pódio',w,1,'vitória'],[6,'Campeão',w,10,'vitórias']);
  const done=prizes.filter(([, ,v,max])=>v>=max).length;
  return '<details class="journey79"><summary>'+icon64(online?4:3)+'<span>'+(online?'Conta online':'Turma local')+' · Nível '+level+'<progress aria-label="XP no nível" max="100" value="'+xp%100+'"></progress></span><b>'+xp+' XP</b></summary><p>'+done+' de '+prizes.length+' conquistas · '+(100-xp%100)+' XP para subir</p><div>'+prizes.map(([i,name,v,max,unit])=>'<article class="'+(v>=max?'won79':'')+'">'+icon64(i)+'<strong>'+name+'</strong><small>'+(v>=max?'✓ ':'')+Math.min(v,max)+'/'+max+' '+unit+'</small></article>').join('')+'</div><p>+10 XP por rodada'+(online?' e +5 por vitória. Dados da sua conta.':'. Salvo neste aparelho. A variedade de jogos conta a partir desta atualização.')+'</p></details>'
 }
 const stats=stats64;
 stats64=function(area,rows){
  stats(area,rows);
  const sum=k=>rows.reduce((a,r)=>a+Math.max(0,Number(r[k])||0),0);
  area.insertAdjacentHTML('afterbegin',journey(sum('rodadas'),sum('vitorias'),rows.filter(r=>r.rodadas>0).length,true))
 };
 const profile=profilePanel;
 profilePanel=function(){
  profile();
  const h=history();
  $('.playerBanner')?.insertAdjacentHTML('afterend','<details class="journey79" id="daily80"></details>'+journey(h.n,0,h.games.length,false));
  refresh80();
  document.querySelector('#daily80')?.addEventListener('toggle',e=>{if(e.target.open)refresh80()})
 };
 on("accountBtn",profilePanel);on("mobileAccount",profilePanel);
 // Novos temas e desafios.
 const packs={
  'Praia':['Barraca de praia','Castelo de areia','Água de coco','Prancha de surfe','Protetor solar','Rede de pesca','Boia','Concha'],
  'Festa':['Confete','Serpentina','Pista de dança','Karaokê','Globo de luz','Brigadeiro','Convite','Caixa de som'],
  'Viagem':['Passaporte','Mala de rodinhas','Cartão de embarque','Guia turístico','Pousada','Souvenir','Mochila','Mapa']
 };
 window.jtTopics79=packs;
 for(const [theme,items] of Object.entries(packs)){
  const tip={Praia:'Aparece perto do mar.',Festa:'Tem a ver com comemoração.',Viagem:'Lembra férias longe de casa.'}[theme];
  for(const item of items){
   if(!D.secret.includes(item))D.secret.push(item);
   D.clues[item]??=[tip]
  }
  D.words[theme]=[...new Set([...(D.words[theme]||[]),...items])];
  themes37[theme]=items.join(',')
 }
 D.words['Ações']=['Surfar','Trocar um pneu','Pescar','Andar na corda bamba','Fazer uma selfie','Soltar pipa','Montar uma barraca','Dançar forró','Abrir um guarda-chuva','Fazer malabarismo'];
 D.categories.push('Coisas que têm rodas','Coisas que cabem no bolso','Objetos que fazem barulho','Coisas que flutuam','Palavras com duas sílabas','Coisas que derretem','Sabores de sorvete','Coisas que têm botão');
 D.bomb.push('Diga algo que acende no escuro!','O que não cabe na sua mochila?','Fale algo que dá para dobrar!','Diga uma coisa que gira!','O que dá para comer com a mão?','Fale algo que existe em dupla!');
 for(const [level,question,dare] of [
  ['leve','Qual apelido você daria ao grupo?','Apresente um objeto como se fosse um prêmio.'],
  ['medio','Qual foi a desculpa mais criativa que você já deu?','Narre os últimos dez segundos como uma final de campeonato.'],
  ['intenso','Em qual situação você queria ter dito não?','Faça um discurso de despedida para um hábito que quer mudar.']
 ]){D.truth[level].truth.push(question);D.truth[level].dare.push(dare)}
 for(const [clue,a] of [['🐜🍴','Tamanduá'],['🦁🌊','Leão-marinho'],['🐴🌊','Cavalo-marinho'],['🐟⚔️','Peixe-espada'],['🐻‍❄️❄️','Urso-polar'],['🐒🕷️','Macaco-aranha'],['🐟🎈','Baiacu'],['🦉🌙','Coruja']])riddles.push(['Animais',clue,a]);
 const suggestions=['Qual mania sua quase ninguém conhece?','Que vergonha você já passou em público?','Qual foi a viagem mais inesperada da sua vida?','O que você aprendeu por conta própria?','Qual era seu sonho de infância?','Que objeto você já perdeu num lugar estranho?'];
 const panel=friendshipPanel;
 friendshipPanel=function(...args){
  const html=panel(...args);
  return html.includes('id="fact34"')?html.replace('<label','<button type="button" id="idea79" class="secondary">Sortear uma ideia</button><p id="prompt79" aria-live="polite"></p><label'):html
 };
 body.addEventListener('click',e=>{
  if(e.target.closest('#idea79'))$('#prompt79').textContent=chooseUnique(suggestions)
 });
 const deck=deckView;
 deckView=function(n,seen,online,locked,bomb=-1){
  const html=deck(n,seen,online,locked,bomb);
  if(bomb>=0||n<=seen.length)return html;
  const risk=(100/(n-seen.length)).toLocaleString('pt-BR',{maximumFractionDigits:1});
  return html.replace('<div class="deck"','<div class="risk79">Chance de bomba · '+risk+'%</div><div class="deck"')
 };
 // Atualizar em intervalos curtos também em aparelhos de 120 Hz.
 burn40=function(fuse,clock){
  const el=body.querySelector('.fuse40');
  if(!el||!fuse||!fuse.ms)return;
  const low=document.documentElement.matches('.calm,.economy60')||matchMedia('(prefers-reduced-motion:reduce)').matches;
  function step(){
   if(!el.isConnected)return;
   const left=Math.max(0,Math.min(1,(fuse.end-clock())/fuse.ms));
   el.style.setProperty('--left40',(left*100).toFixed(2)+'%');
   el.classList.toggle('last40',left<=.18);
   if(left>0)setTimeout(step,document.hidden?500:low?200:50)
  }
  step()
 };
 const times=watchResults24;
 watchResults24=function(rows,target,first){
  let i=0;
  return times(rows,target,first).replace(/± /g,()=>{
   const delta=Math.round(rows[i++].t*100)-Math.round(target*100);
   return delta<0?'Antes · ':delta>0?'Depois · ':'Na mosca · '
  })
 };
 const art=document.createElement('style');
 art.textContent=`
 #modalBody .cover75[data-look=cards]{--tone75:#bf68ff!important;--shade75:#5923aa!important}
 #modalBody .cover75[data-look=blind]{--tone75:#5fffea!important;--shade75:#124699!important}
 #modalBody .cover75[data-look=lightning]{--tone75:#ffc434!important;--shade75:#de4d13!important}
 #modalBody .cover75[data-look=who]{--tone75:#1ad7d0!important;--shade75:#2451bf!important}
 #modalBody .cover75[data-look=emoji]{--tone75:#ff9a27!important;--shade75:#d72570!important}
 #modalBody .cover75[data-look=mime]{--tone75:#fe9386!important;--shade75:#aa215e!important}
 #modalBody .cover75[data-look=truth]{--tone75:#ff6e95!important;--shade75:#982dac!important}
 #modalBody .cover75[data-look=five]{--tone75:#ffce40!important;--shade75:#db4515!important}
 #modalBody .cover75 .art{filter:drop-shadow(1px 3px #0c0c5060)}
 #modalBody .rules75 summary,#modalBody .tweaks75.adjust summary{display:flex;align-items:center;justify-content:space-between;min-height:44px;padding-block:8px}
 #modalBody .rules75 summary:after{flex:none;line-height:1}
 #modalBody .playerBanner>div,#modalBody .playerBanner strong,#otherPage .player-name{min-width:0;overflow-wrap:anywhere}
 #modalBody .journey79{margin:9px 0 12px;padding:7px 10px;background:linear-gradient(160deg,#214eb7,#12245d);border:2px solid #070c2b;border-radius:12px;box-shadow:inset 0 3px #80ceff80,0 3px #060d2c;text-shadow:0 2px #08132e}
 #modalBody .journey79 summary{display:flex;align-items:center;gap:7px;cursor:pointer;font:16px/1.2 Lilita,sans-serif;color:white;min-height:38px}
 .journey79 summary:after{content:'+';color:#ffe047;font-size:21px}
 .journey79[open] summary:after{content:'−'}
 .journey79 summary span{flex:1;min-width:0}
 .journey79 summary b{color:#ffe047;font-weight:400;white-space:nowrap}
 .journey79 progress{width:100%;height:9px;display:block;accent-color:#ffdb35;margin-top:3px}
 #modalBody .journey79 .icon64{display:block;width:32px;height:32px;flex:none;margin:0}
 .journey79>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
 .journey79 article{display:grid;justify-items:center;padding:6px;background:#11285c;border-radius:9px;border:2px solid #08122f}
 .journey79 article:not(.won79) i{filter:grayscale(1)}
 .journey79 article.won79{border-color:#ffdf4b;background:#2052ad}
 .journey79 article strong,.journey79 article small{font:15px Lilita,sans-serif;color:white}
 .journey79 article small{font-size:13px;color:#bceaff}
 #modalBody .journey79 p,#prompt79,.risk79{font:14px/1.28 Lilita,sans-serif;margin:8px auto;color:#fff3aa;text-align:center}
 #daily80 section{display:flex;justify-content:space-between;align-items:center;gap:4px;font:14px/1.3 Lilita,sans-serif;color:white;text-align:left;margin:6px 0}
 #daily80 section b{color:#ffe871;white-space:nowrap}
 #modalBody #daily80>div{grid-template-columns:repeat(3,minmax(0,1fr))}
 #modalBody .links80{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:8px 0}
 .links80 input{grid-column:1/-1;width:100%;min-width:0;font-size:16px}
 .links80 input[hidden]{display:none!important}
 #modalBody :is(#daily80,.links80) button{min-width:0;display:grid;justify-items:center;align-content:center;min-height:44px;border:2px solid #070d2c;border-radius:10px;box-shadow:inset 0 3px #ffffff65,0 3px #070d2c;background:linear-gradient(170deg,#399eff 52%,#1651b4 53%);font:14px/1.2 Lilita,sans-serif;color:white;padding:5px 1px;overflow-wrap:anywhere}
 #modalBody #daily80 button[aria-pressed=true]{background:linear-gradient(#fff769,#ffa415);color:#151234;text-shadow:none}
 #daily80 button:disabled svg{filter:grayscale(1)}
 @media(prefers-reduced-motion:no-preference){
 html:not(.calm):not(.economy60) #daily80[open] button:not(:disabled) svg{animation:pop80 .22s ease-out}
 @keyframes pop80{from{transform:scale(.65) rotate(-12deg)}to{transform:none}}
 }
 #prompt79:empty{display:none}
 #modalBody :is(.matchMore,#invite62,.journey79)>summary{cursor:pointer}
 #modalBody .switch78 button:active,#modalBody .route75:active,.mobile-nav button:active{translate:0 2px}
 #modalBody :is(.switch78,.tabs75,.profile60){gap:6px}
 #modalBody .route75,#modalBody .route78,#modalBody .switch78 button{touch-action:manipulation}
 #modalBody :is(.room-error,.notice,.hint,.player-name,.room-wait){overflow-wrap:anywhere}
 #modalBody #onlineStop input[aria-invalid=true]{border-color:#ff8859;box-shadow:0 0 0 2px #481b41}
 #modalBody .tools37 button[aria-pressed=true]{outline:2px solid #ffe536;outline-offset:-3px}
 #modalBody #idea79{width:100%;margin-bottom:7px;min-height:40px}
 @media(max-height:670px){#modalBody .journey79{margin:6px 0;padding:3px 6px}#modalBody .journey79 summary{font-size:14px}}
 `;
 document.head.append(art);
})();

// Partidas 85. Nenhum efeito visual altera o relógio ou o placar.
(()=>{
 const pane=document.getElementById('modalBody'),dialog=document.getElementById('modal');
 const motion=matchMedia('(prefers-reduced-motion:reduce)');
 const quiet=()=>motion.matches||document.hidden||document.documentElement.matches('.calm,.economy60');
 const previous=turn;
 turn=function(p,detail){
  const html=previous(p,detail);
  return p&&Number.isInteger(p.avatar)?html.replace('<i class="glyph person"></i>',portrait(p.avatar)):html
 };
 const buzz=n=>{if(navigator.vibrate&&load('jt-touch85',false)&&!document.hidden)navigator.vibrate(n)};
 let lastBurst=0;
 window.spark85=()=>{
  if(!dialog.open||quiet()||Date.now()-lastBurst<1200)return;
  lastBurst=Date.now();
  const burst=document.createElement('div');burst.className='burst85';burst.setAttribute('aria-hidden','true');
  for(let i=0;i<16;i++){
   const star=document.createElement('i');
   star.style.cssText='left:'+((i*47)%96)+'%;background:'+['#ffdc2c','#62f8ff','#ff6cbe','#afff38'][i%4]+';animation-delay:'+(i%6)*35+'ms';
   burst.append(star)
  }
  dialog.append(burst);setTimeout(()=>burst.remove(),1300)
 };
 let noticeTimer;
 window.prize85=(message,icon)=>{
  if(!dialog.open)return toast(message);
  let note=dialog.querySelector('.award85');
  if(!note){note=document.createElement('div');note.className='award85';note.setAttribute('role','status');dialog.append(note)}
  const row=document.createElement('div');row.innerHTML=icon;row.append(document.createTextNode(message));note.append(row);
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>note.remove(),2900);window.spark85()
 };
 const oldCue=playCue;
 playCue=function(id,...rest){
  if(dialog.open&&['win','miss','boom','point'].includes(id)){
   buzz(id==='boom'?35:16);
   if(id==='win'&&pane.dataset.match!=='yes')window.spark85();
   if(!quiet()&&pane.animate)pane.animate([{boxShadow:'inset 0 0 0 3px '+(id==='win'||id==='point'?'#91ff56':'#ff6a55')},{boxShadow:'inset 0 0 0 0 transparent'}],{duration:380})
  }
  return oldCue(id,...rest)
 };
 let prep;
 function cancel(){
  if(!prep)return;
  pane.inert=false;
  clearInterval(prep.timer);prep.layer.remove();prep=null
 }
 pane.addEventListener('click',e=>{
  const button=e.target.closest('#startGame');
  if(!button||button.disabled||!load('jt-count85',false)||button.dataset.go85)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(prep)return;
  const layer=document.createElement('div');layer.className='prep85';
  layer.innerHTML='<div>Preparem-se!</div><strong role="status">3</strong><button class="secondary" type="button">Cancelar</button>';
  const number=layer.querySelector('strong'),back=layer.querySelector('button');
  let n=3;
  const timer=setInterval(()=>{
   if(!button.isConnected||!dialog.open||document.hidden){cancel();return}
   if(--n===0){
    cancel();button.dataset.go85='1';
    try{button.click()}finally{delete button.dataset.go85}
    return
   }
   number.textContent=n;
   if(!quiet()&&number.animate)number.animate([{scale:'1.23'},{scale:'1'}],{duration:260})
  },1000);
  prep={layer,timer};pane.inert=true;dialog.append(layer);back.onclick=()=>{cancel();button.focus()};back.focus()
 },true);
 dialog.addEventListener('close',()=>{
  cancel();clearTimeout(noticeTimer);
  dialog.querySelectorAll('.award85,.burst85').forEach(el=>el.remove())
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
 // A mesma raposa em três expressões, sem carregar imagens extras.
 function fox85(mood){
  const sad=mood==='DERROTA',tie=mood==='EMPATE';
  const eyes=sad?'M23 39l11 4m19 0 11-4M36 60q7-8 15 0':tie?'M23 42h10m21 0h10M37 57h13':'M23 43q6-13 12-1m17 0q6-12 12 1M33 54q11 21 22 0Z';
  return '<svg class="fox85" viewBox="0 0 88 78" aria-hidden="true"><g stroke="#0d0822" stroke-linejoin="round" stroke-linecap="round" stroke-width="4"><path fill="#e84712" d="M16 39 6 6 34 24 48 12 46 20 58 18 80 4 73 39 84 50 71 53 76 60 43 75 11 60 16 53 4 50Z"/><path fill="#ff9614" stroke="none" d="M14 45 37 22 46 22 43 29 57 20 76 46 44 70Z"/><path stroke-width="2.5" fill="#ffefd2" d="M17 30 12 15 27 27M62 26 74 14 70 32"/><path stroke="none" fill="#fff9e9" d="M11 48 34 46 44 50 53 46 77 48 64 53 70 58 43 71 17 58 24 53Z"/><path fill="#120c27" d="M39 46h10l-5 4Z"/><path fill="#e61a50" d="'+eyes+'"/></g>'+(sad?'<path fill="#2ddfff" stroke="#100e36" stroke-width="2" d="M25 44q-10 14 0 14t0-14"/>':tie?'':'<path fill="#ffdf19" stroke="#0d0822" stroke-width="2" d="M4 17l4 8 9 2-8 4-3 9-2-9-4-4 4-2Z"/>')+'</svg>'
 }
 const previousQR=qr;
 let cachedCode,cachedQR;
 qr=function(code){
  const key=joinURL(code);
  if(cachedCode!==key){cachedQR=previousQR(code);cachedCode=key}
  return cachedQR
 };
 const timerObserver=new MutationObserver(updateClock);
 let clockNode,lastSecond;
 function updateClock(){
  if(!clockNode)return;
  const value=Number(clockNode.textContent);
  if(lastSecond===value)return;
  lastSecond=value;
  clockNode.classList.toggle('urgent85',value>=0&&value<=5)
 }
 function decorate(){
  const current=pane.querySelector('#time,#roomTime');
  if(current!==clockNode){
   timerObserver.disconnect();clockNode=current;lastSecond=null;
   if(current){timerObserver.observe(current,{childList:true,characterData:true,subtree:true});updateClock()}
  }
  const panel=pane.querySelector('.round-card');
  if(panel&&!panel.querySelector('.memory-grid,.sketch,.room-code')&&panel.querySelector('.prompt')&&(pane.dataset.match==='yes'||gameState)){
   panel.classList.add('play85');
   const label=panel.querySelector('.overline')?.textContent.toUpperCase();
   const text=panel.querySelector('.prompt').textContent;
   const mood=label==='RESULTADO'&&/empate/i.test(text)?'EMPATE':label;
   if(['VITÓRIA','DERROTA','EMPATE'].includes(mood)&&!panel.dataset.result85){
    panel.dataset.result85=mood;
    const medal=panel.querySelector('.medal23');
    const mark=panel.querySelector('.mark24 .art');
    if(medal)medal.innerHTML=fox85(mood);
    else if(mark)mark.outerHTML=fox85(mood);
    else panel.insertAdjacentHTML('afterbegin',fox85(mood))
   }
  }
  const lock=pane.querySelector('.secret-cover .glyph.lock');
  if(lock&&!lock.firstElementChild)lock.innerHTML='<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M9 23V14a11 11 0 0 1 22 0v9" fill="none" stroke="#090926" stroke-width="10"/><path d="M9 23V14a11 11 0 0 1 22 0v9" fill="none" stroke="#92eaff" stroke-width="5"/><path d="M4 19L36 16 38 39 6 42Z" fill="#ffb515" stroke="#0c0928" stroke-width="3"/><path fill="#fff870" d="M6 20L34 18 35 23 7 29Z"/><path fill="#1c1141" d="M18 31a4 4 0 1 1 5 0l1 5h-7Z"/></svg>';
  const idle=pane.querySelector('.bomb-idle');
  if(idle&&!idle.firstElementChild){idle.innerHTML='<i class="art" data-art="bomb" aria-hidden="true"></i>';idle.setAttribute('aria-label','Bomba')}
  const hearts=pane.querySelector('.hearts23');
  if(hearts?.firstChild?.nodeType===3){
   const original=hearts.firstChild,life=original.data.match(/^(?:❤️)+/)?.[0];
   if(life){
    const count=life.length/2,icons=document.createElement('span');icons.className='lives85';icons.setAttribute('role','img');icons.setAttribute('aria-label',count+' vidas');
    icons.innerHTML='<i></i>'.repeat(Math.min(count,10));original.data=original.data.slice(life.length);hearts.prepend(icons)
   }
  }
 }
 new MutationObserver(decorate).observe(pane,{childList:true});
 const css=document.createElement('style');
 css.textContent=`
 @media(prefers-reduced-motion:reduce){#modal #modalBody :is(.mark24 .art,.mark24 span,.bomb-idle,.hearts23),#modal .float23{animation:none!important}}
 #modalBody .prefs85{display:flex;gap:6px;margin:6px 0 9px}
 #modalBody .prefs85.hide78{display:none!important}
 #modalBody .prefs85 button,#modalBody #ready85{
  flex:1;min-width:0;padding:7px 5px;min-height:42px;color:white;font:15px/1.12 var(--face);background:var(--blue81);
  text-shadow:var(--stroke81);border:2px solid #090923;box-shadow:var(--gloss81);border-radius:10px
 }
 #modalBody .prefs85 button[aria-pressed=true],#modalBody #ready85[aria-pressed=true]{background:var(--lime81)}
 #modalBody #ready85{width:100%;margin:6px auto 10px;font-size:18px}
 #modalBody .member60 small:before{content:'';display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;background:#79f5ee;box-shadow:0 0 0 2px #081235}
 #modalBody .member60 .isReady85{color:#bdff77}
 #modalBody .member60 small.isReady85:before{background:#aaff31}
 #modalBody .member60 small.lost60:before{background:#ff765d}
 #modalBody .member60 .player-name>span{min-width:0;overflow-wrap:anywhere}
 #modalBody #typing85{display:block;color:#ffea80;font:14px/1.3 var(--face);overflow-wrap:anywhere}
 #modalBody #jtLost{background:#552471;border:2px solid #ffcc41;border-radius:12px;padding:8px;color:white}
 #friends62 b:not([hidden]){background:#f42d56;color:white;border:2px solid #140928;text-shadow:0 1px #301037}
 #modalBody .turn{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-block:5px 10px;padding:6px 9px;
  border:2px solid var(--ink81);background:linear-gradient(160deg,#207fda,#143e98 56%,#132a72 57%);box-shadow:var(--gloss81);border-radius:12px}
 #modalBody .turn>span{min-width:0;overflow-wrap:anywhere;text-align:left;color:white;font:16px/1.14 var(--face);text-shadow:var(--stroke81)}
 #modalBody .turn>span:first-child{display:flex;align-items:center;gap:6px}
 #modalBody .turn>span:last-child{color:#ffec72;text-align:right;font-size:14px}
 #modalBody .turn .portrait{width:34px;height:34px;flex:none;border-radius:9px;border:2px solid #0c1236;background-color:#399cff}
 #modalBody .round-card.play85{
  isolation:isolate;border:3px solid #090923;border-radius:15px;box-shadow:var(--gloss81);
  background:radial-gradient(#ffffff12 1px,transparent 1.4px) 0 0/8px 8px,var(--rays81),linear-gradient(154deg,#1a6bc9,#2830a1 53%,#301669);
  padding:clamp(10px,2.2dvh,18px) 10px
 }
 #modalBody .secret-cover .glyph.lock{display:inline-block;vertical-align:middle;width:29px;height:32px;background:none!important}
 #modalBody .secret-cover .glyph.lock:before{content:none!important}
 #modalBody .secret-cover b{overflow-wrap:anywhere}
 #modalBody .fox85{height:clamp(46px,9dvh,78px);width:auto;display:block;margin:auto;filter:drop-shadow(0 3px #09092388)}
 #modalBody .mark24 .fox85{margin:0;height:100%}
 #modalBody #members75>.player-list{margin:5px auto 12px}
 #modalBody #members75>.round-card{margin-top:8px}
 #modal #cheer23:not([hidden]){padding-block:5px max(7px,env(safe-area-inset-bottom));background:linear-gradient(#09206188,#081546)}
 #modal #cheer23 button{touch-action:manipulation}
 #modalBody .play85 .overline{display:inline-block;padding:4px 11px;color:#ffeb5b;background:#0f154dcc;border-radius:8px;max-width:100%;overflow-wrap:anywhere}
 #modalBody:not([data-theme=stop]) .play85 .prompt{color:white;line-height:1.16;letter-spacing:.01em;-webkit-text-stroke:0;text-shadow:0 3px #100832,1px 0 #100832,-1px 0 #100832;margin:10px 0 6px}
 #modalBody .play85[data-result85="VITÓRIA"]{background:var(--rays81),linear-gradient(#127e91,#104695)}
 #modalBody .play85[data-result85="DERROTA"]{background:var(--rays81),linear-gradient(#bb325e,#4c1469)}
 #modalBody .play85[data-result85="EMPATE"]{background:var(--rays81),linear-gradient(#9941c6,#382584)}
 #modalBody .bomb-stage:has(.bomb-idle) .mark24,#modalBody .bomb-idle:has(.art)::before{display:none!important}
 #modalBody .bomb-idle .art{display:inline-block;width:clamp(72px,16dvh,126px);aspect-ratio:1}
 #modalBody .lives85 i{display:inline-block;width:21px;height:20px;margin:0 1px;background:linear-gradient(150deg,#ff9eaf 22%,#ff3469 23% 60%,#c30842 61%);clip-path:polygon(50% 99%,0 43%,0 20%,15% 3%,34% 3%,50% 18%,66% 3%,85% 3%,100% 20%,100% 43%)}
 .lives85{filter:drop-shadow(0 2px #080c2c)}
 #modalBody :is(#time,#roomTime).timer{font-variant-numeric:tabular-nums;line-height:1.1;color:#fff39b;text-shadow:0 3px #100631;margin:6px auto;min-width:2ch}
 #modalBody :is(#time,#roomTime).urgent85{color:#ff9276}
 #modalBody .timerbar{background:#0d1546;border:2px solid #0a0c29;height:13px;border-radius:8px;overflow:hidden}
 #modalBody .timerbar>div{height:100%;background:linear-gradient(#b7ff91 32%,#5cea4c 33%);border-radius:6px}
 #modalBody .urgent85+.timerbar>div{background:linear-gradient(#ff9969 32%,#ff4353 33%)}
 #modal .prep85,#modal .burst85,#modal .award85{position:absolute;inset:0;z-index:90;pointer-events:none;overflow:hidden}
 #modal .prep85{pointer-events:auto;background:var(--rays81),linear-gradient(#207cf5,#14115a);display:grid;place-items:center;align-content:center;gap:10px;color:white;text-shadow:0 4px #0c1039;font:26px var(--face)}
 .prep85 strong{font:clamp(64px,16dvh,112px)/1 var(--face);color:#ffe22a}
 #modal .award85{inset:10px 10px auto;display:grid;justify-content:center;gap:5px;padding-bottom:5px}
 .award85>div{display:flex;align-items:center;gap:7px;padding:5px 10px;background:#141043;color:#ffed67;border:2px solid #ffc724;border-radius:12px;box-shadow:0 3px #0c0a28;font:16px var(--face)}
 .burst85 i{position:absolute;top:-15px;width:10px;height:15px;animation:fall85 .92s ease-in forwards}
 .burst85 i:nth-child(odd){width:17px;height:17px;clip-path:polygon(50% 0,63% 35%,100% 38%,72% 61%,80% 100%,50% 80%,20% 100%,28% 61%,0 38%,37% 35%)}
 @keyframes fall85{to{top:105%;transform:rotate(375deg)}}
 @keyframes arrive85{from{opacity:.15;translate:0 5px;scale:.96}to{opacity:1;translate:0;scale:1}}
 @media(prefers-reduced-motion:no-preference){
 html:not(.calm,.economy60) #modalBody :is(.cover75>.art,.member60,.turn .portrait),html:not(.calm,.economy60) .award85>div{animation:arrive85 .24s ease-out}
 html:not(.calm,.economy60) #modalBody .cover75>div{animation:arrive85 .25s ease-out backwards}
 html:not(.calm,.economy60) #modalBody #tag62 button[aria-pressed=true] .art63{animation:arrive85 .22s ease-out}
 }
 @media(max-height:680px){
 #modalBody .play85 .mark24{height:44px;margin-bottom:4px}
 #modalBody .round-card.play85{padding:7px}
 #modalBody .play85 .prompt{margin:5px auto}
 #modalBody .turn .portrait{width:28px;height:28px}
 #modalBody .turn{margin-block:4px 7px;padding:4px 7px}
 #modalBody .prefs85 button{font-size:13px}
 }
 `;
 document.head.append(css)
})();
