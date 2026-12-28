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
   tabs(pref,pref.firstElementChild,[
    ['Visual',[el('.themes61'),el('#set-light').parentElement,el('#motionSet').parentElement]],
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
   menu.innerHTML='<div class="fox78"><strong>Chame a<br><b>turma!</b></strong><img src="assets/mascotes/fox28.webp" alt=""></div>';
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
  const svg=tag('svg',{'aria-hidden':'true',focusable:'false',class:'boraArt',preserveAspectRatio:'xMidYMid meet'});
  const defs=tag('defs',{},svg);
  for(const [key,colors] of [['ice',['#fff','#fff','#d6f6ff','#68cbff']],['sun',['#fff966','#ffe800','#ffbd05','#ff8100']]]){
   const g=tag('linearGradient',{id:id+key,x1:'0%',y1:'0%',x2:'22%',y2:'100%'},defs);
   colors.forEach((c,i)=>tag('stop',{offset:['0%','70%','71%','100%'][i],'stop-color':c},g))
  }
  const long=mode==='head'&&x>925;
  let split=0;
  if(long)for(let i=1;i<glyphs.length;i++){
   const a=glyphs[i-1],b=glyphs[i];
   if(b.x-a.x-a.w>20&&(!split||Math.abs(b.x-x/2)<Math.abs(glyphs[split].x-x/2)))split=i
  }
  const rows=split?[glyphs.slice(0,split),glyphs.slice(split)]:[glyphs];
  const widths=rows.map(row=>row.at(-1).x+row.at(-1).w-row[0].x);
  const width=Math.max(...widths);
  svg.setAttribute('viewBox','-25 -38 '+(width+55)+' '+(185+rows.length*137-137));
  const layers=[[17,13,ink],[14,6,'#71128c'],[7,5,'#a823b5'],[0,10,ink],[0,0,null]];
  for(const [dy,stroke,color] of layers){
   const layer=tag('g',{transform:'translate(0 '+dy+')','stroke-linejoin':'round','stroke-width':stroke,stroke:color||'none','fill-rule':'evenodd'},svg);
   rows.forEach((row,r)=>row.forEach(({base,m,x,w},i)=>{
    const px=x-row[0].x+(width-widths[r])/2,py=r*137+[2,-2,3,-1][i%4];
    const gold=mode==='sun'||r===1||(mode==='head'&&!split&&text.includes(' ')&&i>=row.length-text.split(' ').at(-1).length);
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
 #modal .modal-head #modalTitle.boraLetter{flex:1 1 0;min-width:0;height:clamp(45px,13vw,65px);font-size:0;padding:0;margin:0}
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
 function paint(){
  if(!title.querySelector('.boraArt')){title.classList.remove('boraLetter');draw(title,'head')}
  for(const card of pane.querySelectorAll('.cover75>div')){
   const top=card.querySelector('span'),bottom=card.querySelector('strong');
   if(top&&bottom){draw(top,'ice');draw(bottom,'sun')}
  }
  for(const el of page.querySelectorAll('.page-card>h2'))draw(el,'head')
 }
 for(const root of [title,pane,page])new MutationObserver(paint).observe(root,{childList:true});
 new MutationObserver(changes=>{if(changes.some(c=>c.target.id==='mini75'))paint()}).observe(pane,{childList:true,subtree:true});
 const home=document.querySelector('.sectionbar h2');
 if(home)draw(home,'ice');
 paint()
})();
