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
