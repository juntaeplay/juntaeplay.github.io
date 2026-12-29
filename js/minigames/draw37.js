'use strict';
const themes37={
 Animais:'girafa,gato,elefante,cachorro,cavalo,pato,polvo,tubarão,sapo,abelha,borboleta,cobra,macaco,tartaruga,leão,coelho',
 Objetos:'bicicleta,guarda-chuva,navio,avião,óculos,violão,escada,relógio,câmera,coroa,mochila,telefone,carro,barco,bola de futebol,foguete',
 Comidas:'sorvete,pizza,abacaxi,pipoca,melancia,banana,hambúrguer,bolo,ovo frito,coxinha,maçã,cenoura,uva,pudim,chocolate,queijo',
 Profissões:'dentista,bombeiro,professor,médico,cozinheiro,astronauta,policial,cantor,palhaço,pintor,fotógrafo,padeiro,juiz,jardineiro,mágico,pescador',
 Filmes:'Titanic,Tubarão,O Rei Leão,A Era do Gelo,Carros,Up,Jurassic Park,Procurando Nemo,A Casa Monstro,Rio,Planeta dos Macacos,O Náufrago',
 Situações:'pisar na jaca,cair de bicicleta,levar um susto,tomar banho,dormir na aula,cantar no chuveiro,pular corda,pescar uma bota,queimar a pizza,perder o ônibus,dançar na chuva,soltar pipa'
};
const stunts37=['Desenhe livremente','Um traço só! Não levante o dedo.','Uma cor só! A primeira cor fica fixa.','Use a mão que você usa menos.','Corrida contra o tempo! Só 15 segundos.','A tinta vai sumindo aos poucos!','Feche os olhos ao desenhar.'];
const prizes37=['Melhor desenho','Mais engraçado','Pior desenho','Mais criativo','Mais difícil de entender'];
const speeds37=[30,45,60,90,120,180];
const goals73=[300,500,750,1000];
function goal73(o){return goals73.includes(Number(o?.goal37))?Number(o.goal37):500}
function goalTag73(target){return '<span class="goal73"><i class="glyph cup"></i>'+target+' pts</span>'}
function standings73(s){
 const sorted=[...s.players].sort((a,b)=>Number(b.id===s.winner37)-Number(a.id===s.winner37)||(s.race37[b.id]||0)-(s.race37[a.id]||0));
 return '<section class="rank73"><header>Placar da partida '+goalTag73(s.goal37)+'</header>'+sorted.map((p,i)=>{
  const n=s.race37[p.id]||0;
  return '<div class="runner73"><b>'+(i+1)+'º</b>'+portrait(p.avatar)+'<span>'+esc(p.name)+'<progress max="'+s.goal37+'" value="'+n+'"></progress></span><strong>'+n+'</strong></div>'
 }).join('')+'</section>'
}
// Race points are independent of previous lobby games. The guess is credited first.
function hit73(s,id,clean,credit){
 if(s.winner37||s.hits37.some(h=>h.id===id))return;
 const gain=value37(s.hits37.length,clean);
 s.hits37.push({id,clean});
 const all=s.hits37.length===s.players.length-1;
 for(const [who,n] of [[id,gain],[s.turn,all?70:20]]){
  s.race37[who]=(s.race37[who]||0)+n;
  credit(who,n);
  if(!s.winner37&&s.race37[who]>=s.goal37)s.winner37=who
 }
 return gain
}
function choosePanel73(label,detail,target){
 return '<div class="pick73"><i aria-hidden="true"></i><div><small>'+goalTag73(target)+'</small><strong>'+esc(label)+'</strong><span>'+esc(detail)+'</span></div></div>'
}
function keepDrawing73(s,item){
 s.gallery.push(item);
 if(s.gallery.length>36)s.gallery.shift()
}
function setup37(v={}){
 return '<div class="setup37">'+select('mode37','Modo',[['normal','Clássico'],['wild','Insano']],v.mode37||'normal')+select('goal37','Meta de pontos',goals73.map(n=>[n,n+' pts']),goal73(v))+select('duration37','Tempo',speeds37.map(x=>[x,x+' s']),v.duration||90)+select('hints37','Dicas automáticas',[['off','Desligadas'],['on','Ligadas']],v.hints37||'on')+select('category37','Categoria',['Todas',...Object.keys(themes37)],v.category37||'Todas')+'</div>'
}
function prefs37(){return {mode37:val('mode37'),goal37:Number(val('goal37'))||500,duration:Number(val('duration37'))||90,hints37:val('hints37')||'on',category37:val('category37')}}
function picks37(o){
 const pool=themes37[o.category37]?.split(',')||[...new Set([...drawTopics,...Object.values(themes37).flatMap(x=>x.split(','))])];
 return Array.from({length:3},()=>chooseUnique(pool))
}
function stunt37(o,last){return o.mode37==='wild'?rand([1,2,3,4,5,6].filter(x=>x!==last)):0}
function secs37(o,k){return k===4?15:speeds37.includes(o.duration)?o.duration:90}
function clue37(word,stage){
 let i=0,n=word.replace(/[^\p{L}]/gu,'').length;
 return Array.from(word,x=>/\p{L}/u.test(x)?(++i<=Math.min(stage,n-1)?x.toUpperCase():'_'):x).join(' ')
}
function stage37(left,total){return left<=total/6?3:left<=total/3?2:left<=total*2/3?1:0}
const colors37=['#111936','#ee2041','#0967f5','#05a052','#ff8300','#903ddc','#ffffff','#ffe100','#05cde3','#ff64ac','#874b28','#8995ab','#87df12'];
const names37=['Preto','Vermelho','Azul','Verde','Laranja','Roxo','Borracha','Amarelo','Turquesa','Rosa','Marrom','Cinza','Lima'];
const quips37=['Que desenho é esse?','Estou entendendo!','Que artista!','Não faço ideia!','Mandou bem!','Desisto!'];
function bubble37(i){
 if(!Number.isInteger(i)||!quips37[i]||!body.querySelector('.easel37'))return;
 const el=body.querySelector('.quip37');if(!el)return;
 el.innerHTML=pin24([0,9,2,8,16,7][i])+esc(quips37[i]);el.classList.remove('pop37');void el.offsetWidth;el.classList.add('pop37');
 clearTimeout(el.job);el.job=setTimeout(()=>el.replaceChildren(),2200)
}
function board(writable,k=0,tag='',clock='',hints=false){
 const canvas='<canvas class="sketch" width="800" height="560" aria-label="Desenho da rodada"></canvas>';
 if(!tag)return canvas;
 const tool=(id,label,icon)=>'<button type="button" id="'+id+'37" title="'+label+'" aria-label="'+label+'">'+icon+'</button>';
 return '<section class="easel37"><div class="caption37"><strong>'+esc(tag)+'</strong>'+tool('zoom','Ampliar quadro',artIcon37('M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15'))+clock+'</div>'+(k?'<div class="rule37">'+esc(stunts37[k])+'</div>':'')+(hints?'<div id="clue37"></div>':'')+'<div class="desk37">'+canvas+(writable?'<div class="tools37"><div class="palette">'+colors37.map((x,i)=>i===6?'':'<button aria-label="'+names37[i]+'" data-color="'+i+'" style="background:'+x+'" aria-pressed="'+(!i)+'"></button>').join('')+'</div><div class="toolsRow37">'+artTools37.map(([label,path],i)=>tool('art'+i,label,artIcon37(path))).join('')+'</div><div class="toolsRow37">'+tool('erase','Borracha',artIcon37('M3 14 14 3 22 11 12 21H10Z M8 9 16 17 M11 21H22'))+['Fino','Médio','Grosso'].map((n,i)=>'<button data-size="'+i+'" aria-label="'+n+'" aria-pressed="'+(i===1)+'"><i style="width:'+(5+6*i)+'px"></i></button>').join('')+'</div><div class="toolsRow37">'+tool('undo','Desfazer','↶')+tool('redo','Refazer','↷')+tool('clear','Limpar desenho','Limpar')+'</div></div>':'')+'</div><div class="quip37" aria-live="polite"></div><details class="react37"><summary>Reações rápidas</summary><div>'+quips37.map((x,i)=>'<button data-quip="'+i+'">'+pin24([0,9,2,8,16,7][i])+esc(x)+'</button>').join('')+'</div></details></section>'
}
// Legacy ink 0..38, bucket 39..51, then 39 color/width combinations per shape.
const artTools37=[
 ['Pincel','M5 15 16 4Q20 0 21 5L10 17M5 15Q2 15 3 21Q10 22 10 17Z'],
 ['Balde de tinta','M4 12 13 3 22 12 13 21Z M5 12H21 M4 2 12 10 M3 17Q0 22 4 22Q7 22 3 17'],
 ['Linha reta','M4 20 20 4 M3 18V21H6 M18 3H21V6'],
 ['Quadrado','M4 4H20V20H4Z'],
 ['Círculo','M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0']
];
function artIcon37(path){
 return '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
}
function fill37(g,x,y,color){
 // Iterative 4-connected flood fill, marking pixels before queuing them.
 const image=g.getImageData(0,0,800,560),pixels=new Uint32Array(image.data.buffer);
 const start=Math.min(559,y)*800+Math.min(799,x),target=pixels[start];
 const rgb=parseInt(colors37[color].slice(1),16);
 const value=new Uint32Array(new Uint8Array([rgb>>16,rgb>>8,rgb,255]).buffer)[0];
 if(value===target)return;
 const stack=new Int32Array(pixels.length);let count=0;
 function add(i){if(pixels[i]===target){pixels[i]=value;stack[count++]=i}}
 add(start);
 while(count){
  const i=stack[--count];
  if(i%800)add(i-1);
  if(i%800!==799)add(i+1);
  add(i-800);add(i+800)
 }
 g.putImageData(image,0,0)
}
function paint(c,lines,fade=1){
 const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,800,560);g.lineCap=g.lineJoin='round';
 // Keep a single checkpoint per board so live strokes do not replay every fill.
 const mark=c.fillCheckpoint;
 let start=0;
 if(mark&&mark.n<=lines.length&&packInk(lines.slice(0,mark.n))===mark.key){
  g.putImageData(mark.image,0,0);start=mark.n
 }else c.fillCheckpoint=null;
 let last=-1;
 for(let i=lines.length-1;i>=start;i--)if(lines[i][0]>=39&&lines[i][0]<52){last=i;break}
 for(let i=start;i<lines.length;i++){
  const l=lines[i];if(!l||l.length<3)continue;
  const [code,x,y,u=x,v=y]=l,color=code%13;
  if(code>=39&&code<52){
   fill37(g,x,y,color);
   if(i===last)c.fillCheckpoint={n:i+1,key:packInk(lines.slice(0,i+1)),image:g.getImageData(0,0,800,560)};
   continue
  }
  const style=code<39?code:(code-52)%39,size=[1,0,2][Math.floor(style/13)];
  g.strokeStyle=colors37[color];g.lineWidth=(color===6?[18,42,82]:[4,10,23])[size];
  g.beginPath();
  if(code>=130)g.arc(x,y,Math.hypot(u-x,v-y),0,2*Math.PI);
  else if(code>=91){
   const side=Math.min(Math.abs(u-x),Math.abs(v-y));
   g.rect(x,y,Math.sign(u-x)*side,Math.sign(v-y)*side)
  }else{
   g.moveTo(x,y);g.lineTo(x+.1,y);
   for(let j=3;j+1<l.length;j+=2){
    if(j+3<l.length)g.quadraticCurveTo(l[j],l[j+1],(l[j]+l[j+2])/2,(l[j+1]+l[j+3])/2);
    else g.lineTo(l[j],l[j+1])
   }
  }
  g.stroke()
 }
 if(fade<1){g.fillStyle='rgba(255,255,255,'+(1-fade)+')';g.fillRect(0,0,800,560)}
}
function tick37(c,left,total,hint){
 if(!c?.isConnected)return;
 c.closest('.easel37')?.classList.toggle('urgent37',left<=10);
 const label=$('#clue37');if(label&&label.textContent!==hint)label.textContent=hint||'';
 if(c.stunt===5){let f=Math.max(0,Math.min(1,left/total));if(f!==c.fade){c.fade=f;paint(c,c.lines,f)}}
}
function drawBoard(lines,sendLines,k=0){
 const c=body.querySelector('.sketch');if(!c)return;c.lines=lines;c.stunt=k;paint(c,lines);
 $$('[data-quip]').forEach(b=>b.onclick=()=>{const q=Number(b.dataset.quip);b.closest('details').open=false;if(Date.now()-last23<450)return;last23=Date.now();bubble37(q);channel23?.send({type:'broadcast',event:'cheer',payload:{q}})});
 const panel=c.closest('.easel37');
 on('zoom37',()=>{
  const big=panel.classList.toggle('large37');
  const label=big?'Reduzir quadro':'Ampliar quadro';
  $('#zoom37').title=label;$('#zoom37').setAttribute('aria-label',label);
  $('#zoom37').setAttribute('aria-pressed',big);modal.scrollTop=0;body.scrollTop=0
 });
 if(!body.querySelector('.tools37'))return;
 let mode=0,ink=0;
 const modes=artTools37.map((_,i)=>$('#art'+i+'37'));
 modes.forEach((b,i)=>{
  b.disabled=k===1&&i===1;
  b.onclick=()=>{mode=i;choose(ink)}
 });
 let color=0,sizes=[1,1],current,pointer,job,redo=[];
 let frame91=null;
 function sync(){
  // Agrupa os movimentos, sem descartar pontos do traço.
  if(frame91===null)frame91=requestAnimationFrame(()=>{
   frame91=null;if(c.isConnected)paint(c,lines,c.fade)
  });
  if(!sendLines)return;
  
  if(!job)job=setTimeout(()=>{job=null;if(c.isConnected)sendLines(lines)},48)
 }
 const palette=$$('[data-color]');
 function choose(n){
  if(k===2&&lines.length&&n!==6)n=lines[0][0]%13;
  if(n===6)mode=0;else ink=n;
  modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode&&n!==6));
  color=n;palette.forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.color===n);b.disabled=k===2&&!!lines.length&&+b.dataset.color!==lines[0][0]%13});
  $('#erase37').setAttribute('aria-pressed',n===6);$$('[data-size]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===sizes[+(color===6)]));
  $('#undo37').disabled=!lines.length;$('#redo37').disabled=!redo.length;$('#clear37').disabled=!lines.length
 }
 palette.forEach(b=>b.onclick=()=>choose(+b.dataset.color));on('erase37',()=>{if(!lines.length&&k===2)return;choose(6)});
 $$('[data-size]').forEach(b=>b.onclick=()=>{sizes[+(color===6)]=+b.dataset.size;choose(color)});
 const refresh=()=>{current=null;choose(k===2?(lines[0]?.[0]%13||0):color);sync()};
 on('undo37',()=>{if(lines.length){redo.push(lines.pop());refresh()}});
 on('redo37',()=>{if(redo.length){lines.push(redo.pop());refresh()}});
 on('clear37',async()=>{if(await ask26('Limpar desenho?','Limpar','Todos os traços serão apagados.')&&c.isConnected){lines.length=0;redo=[];refresh()}});
 function dot(e){
  if(!current||e.pointerId!==pointer)return;
  const b=c.getBoundingClientRect(),x=Math.max(0,Math.min(800,Math.round(800*(e.clientX-b.left)/b.width))),y=Math.max(0,Math.min(560,Math.round(560*(e.clientY-b.top)/b.height)));
  if(current.length>1&&Math.hypot(x-current.at(-2),y-current.at(-1))<5)return;
  if(current[0]>=52&&current.length>=5)current.length=3;
  if(lines.reduce((n,l)=>n+l.length,0)>3500){current=null;toast('Quadro cheio. Desfaça um traço.');return}
  current.push(x,y);sync()
 }
 c.onpointerdown=e=>{
  if(current||!e.isPrimary)return;
  if(k===2&&!lines.length&&color===6)return;
  if(k===1&&lines.length){toast('Um traço só! Desfaça para tentar de novo.');return}
  if(lines.length>=180||lines.reduce((n,l)=>n+l.length,0)>3499){toast('Quadro cheio. Desfaça um traço.');return}
  if(mode===1&&lines.filter(l=>l[0]>=39&&l[0]<52).length>=20)return toast('Limite de 20 preenchimentos. Desfaça um para continuar.');
  pointer=e.pointerId;c.setPointerCapture(pointer);redo=[];
  const pen=color+13*[1,0,2][sizes[+(color===6)]];
  current=[mode===1?39+color:mode>=2?52+39*(mode-2)+pen:pen];
  lines.push(current);dot(e);choose(color);
  if(mode===1)current=null
 };
 c.onpointermove=dot;c.onlostpointercapture=c.onpointercancel=c.onpointerup=e=>{if(e.pointerId===pointer&&current){if(e.type==='pointerup')dot(e);current=null;if(job&&sendLines){clearTimeout(job);job=null;sendLines(lines)}}};choose(k===2&&lines.length?lines[0][0]%13:0)
}
// Preserve every entry; thin older paths only when the room payload grows.
function trim37(items){
 let budget=36000;
 for(let i=items.length-1;i>=0;i--){
  let x=items[i],limit=Math.max(300,Math.floor(budget/(i+1)));
  if(x.ink.length>limit){
   let paths=unpackInk(x.ink);
   while(x.ink.length>limit){
    if(paths.some(l=>l.length>5))paths=paths.map(l=>{
     if(l.length<=5)return l;
     let p=l.slice(0,3);for(let j=5;j<l.length-2;j+=4)p.push(l[j],l[j+1]);return p.concat(l.slice(-2))
    });else paths=paths.filter((_,j)=>j%2===0);
    x.ink=packInk(paths)
   }
  }
  budget-=x.ink.length
 }
}
function results37(ballots){
 return prizes37.map((_,i)=>{
  const tally=new Map();for(const row of ballots){const n=row[i];if(n>=0)tally.set(n,(tally.get(n)||0)+1)}
  const max=Math.max(0,...tally.values());return {max,ids:[...tally.keys()].filter(n=>tally.get(n)===max)}
 })
}
function album37(items,awards,voter,progress=''){
 const caption=n=>'#'+(n+1)+' · '+items[n].artist+' · '+items[n].topic+(items[n].ink?'':' (sem traços)');
 const awardsHTML=awards?'<div class="prizes37">'+awards.map(({max,ids},i)=>'<article><b>'+prizes37[i]+'</b>'+esc(ids.map(caption).join(' / ')||'Sem votos')+(max?' · '+max+(max===1?' voto':' votos'):'')+'</article>').join('')+'</div>':'';
 const votes=voter?'<div class="vote37"><h3>'+esc(voter)+', escolha os premiados</h3>'+prizes37.map((x,i)=>select('prize37'+i,x,[[-1,'Pular categoria'],...items.map((_,n)=>[n,caption(n)])],-1)).join('')+controls(btn('vote37','Confirmar votos'))+'</div>':'';
 return '<section class="album37"><h3>Galeria · '+items.length+'</h3>'+awardsHTML+'<div class="wall37">'+items.map((x,i)=>'<figure><canvas width="800" height="560" aria-label="'+esc(caption(i))+'"></canvas><figcaption>'+esc(caption(i))+'</figcaption><div><button data-save37="'+i+'">Salvar</button><button data-share37="'+i+'">Enviar</button></div></figure>').join('')+'</div><p>'+esc(progress)+'</p>'+votes+'</section>'
}
function bindAlbum37(items,submit){
 const list=$$('.wall37 canvas');
 list.forEach((c,i)=>paint(c,unpackInk(items[i].ink)));
 function save(i){
  const link=document.createElement('a');link.href=list[i].toDataURL('image/png');link.download='Juntae-'+(i+1)+'.png';link.click()
 }
 $$('[data-save37]').forEach(b=>b.onclick=()=>save(+b.dataset.save37));
 $$('[data-share37]').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.share37;list[i].toBlob(async blob=>{
   if(!blob)return save(i);
   const files=[new File([blob],'Juntae-'+(i+1)+'.png',{type:'image/png'})];
   try{if(navigator.canShare?.({files}))return await navigator.share({files,title:'Desenho Maluco · Juntaê'})}
   catch(e){if(e.name==='AbortError')return}
   save(i);toast('Envie a imagem salva pelo WhatsApp.')
  })
 });
 if(submit)on('vote37',()=>submit(prizes37.map((_,i)=>Number(val('prize37'+i)))))
}
function localAwards37(s){
 const votes=[];
 function pass(){
  modal.scrollTop=0;
  const p=s.players[votes.length];
  if(!p){
   setBody(round('PRÊMIOS','Galeria final')+album37(s.gallery,results37(votes))+controls(btn('againGame','Jogar novamente'))+controls(btn('backGame','Voltar','ghost')));
   bindAlbum37(s.gallery);on('againGame',()=>{s.gallery=[];s.race37={};local37()});on('backGame',()=>setupGame('draw'));return
  }
  setBody(turn(p,'Votação · '+(votes.length+1)+' de '+s.players.length)+controls(btn('open37','Ver galeria e votar')));
  on('open37',()=>{setBody(album37(s.gallery,null,p.name));bindAlbum37(s.gallery,row=>{votes.push(row);pass()})})
 }
 pass()
}
const aliases37={
 cachorro:['cão','cachorra'],gato:['gata'],cobra:['serpente'],carro:['automóvel'],bicicleta:['bike','bici'],
 camera:['máquina fotográfica','câmera fotográfica'],telefone:['telefone fixo'],boladefutebol:['bola'],hamburguer:['hamburger'],
 medico:['médica','doutor','doutora'],professor:['professora'],cozinheiro:['cozinheira','chef'],bombeiro:['bombeira'],
 cantor:['cantora'],palhaco:['palhaça'],pintor:['pintora'],fotografo:['fotógrafa'],padeiro:['padeira'],
 juiz:['juíza'],jardineiro:['jardineira'],magico:['mágica'],pescador:['pescadora'],jurassicpark:['Parque dos Dinossauros']
};
// Only the host compares the secret. No candidate or secret travels in a hit message.
function match37(word,text){
 const key=guessKey(text),words=[guessKey(word),...(aliases37[guessKey(word)]||[]).map(guessKey)];
 if(words.includes(key))return 'hit';
 for(const w of words){
  if(w.length<4||Math.abs(key.length-w.length)>1)continue;
  let i=0;while(i<w.length&&w[i]===key[i])i++;
  if(key.length!==w.length){
   if(key.slice(i+Number(key.length>w.length))===w.slice(i+Number(w.length>key.length)))return 'near'
  }else if(key.slice(i+1)===w.slice(i+1)||(key[i]===w[i+1]&&key[i+1]===w[i]&&key.slice(i+2)===w.slice(i+2)))return 'near'
 }
 return 'miss'
}
function value37(rank,noHint){return Math.max(40,100-20*rank)+(noHint?25:0)}
function artist37(count,total){return 20*count+(count===total&&count?50:0)}
function badges37(players,artist,hits,interactive=false){
 return players.map((p,i)=>{
  if(p.id===artist)return '';
  const rank=hits.findIndex(h=>h.id===p.id),hit=hits[rank];
  const tag=interactive?'button':'span';
  return '<'+tag+' class="badge37'+(hit?' hit37':'')+'" '+(interactive?'type="button" id="correct'+i+'" aria-pressed="'+!!hit+'"':'')+'>'+
   portrait(p.avatar)+' '+esc(p.name)+(hit?' ✓ +'+value37(rank,hit.clean):'')+'</'+tag+'>'
 }).join('')
}
function local37(){
 const s=gameState,o=s.settings,p=current(),lines=[];
 s.goal37=goal73(o);s.race37??={};s.gallery??=[];
 const k=s.challenge=stunt37(o,s.challenge),secs=secs37(o,k);
 modal.scrollTop=0;
 setBody(choosePanel73(p.name+' desenha','Esconda a tela antes de escolher.',s.goal37)+controls(btn('seeWord','Ver palavras'))+standings73(s));
 on('seeWord',()=>{
  const picks=picks37(o);
  setBody(choosePanel73('Escolha em segredo',secs+' s · '+stunts37[k],s.goal37)+controls(...picks.map((w,i)=>btn('topic'+i,esc(w),'secondary'))));
  picks.forEach((w,i)=>on('topic'+i,()=>go(w)))
 });
 function go(w){
  const hits=[],end=performance.now()+secs*1000;
  let revealed=false,done=false;
  function preview(){
   const r={players:s.players,turn:p.id,hits37:[],race37:{...s.race37},goal37:s.goal37};
   for(const h of hits)hit73(r,h.id,h.clean,()=>{});
   return r
  }
  const marks=()=>'<div class="hits37" id="marks37">'+badges37(s.players,p.id,hits,true)+'</div>';
  function bindMarks(){
   s.players.forEach((x,i)=>on('correct'+i,()=>{
    if(x===p||done)return;
    const pos=hits.findIndex(h=>h.id===x.id);
    if(pos>=0)hits.splice(pos,1);
    else{
     if(preview().winner37)return toast('A meta já foi atingida. Confira a ordem dos acertos.');
     const clean=o.hints37!=='on'||stage37((end-performance.now())/1000,secs)===0;
     hits.push({id:x.id,clean});playCue('point')
    }
    const r=preview();
    if(!revealed&&(r.winner37||hits.length===s.players.length-1))return reveal();
    $('#marks37').innerHTML=badges37(s.players,p.id,hits,true);bindMarks();
    if($('#liveRank73'))$('#liveRank73').innerHTML=standings73(r)
   }))
  }
  setBody(board(true,k,p.name+' · '+s.goal37+' pts',timerHTML,o.hints37==='on')+'<p>Quem acertou? Toque em ordem.</p>'+marks()+controls(btn('revealIt','Revelar resposta'))+'<div id="liveRank73">'+standings73(s)+'</div>');
  drawBoard(lines,null,k);bindMarks();modal.scrollTop=0;
  const c=$('.sketch');
  const tick=()=>{const left=(end-performance.now())/1000;tick37(c,left,secs,clue37(w,stage37(left,secs)))};
  tick();clockJobs.push(setInterval(tick,250));
  on('revealIt',reveal);countdown(secs,reveal);
  function reveal(){
   if(revealed)return;revealed=true;
   cleanTimers();modal.scrollTop=0;
   keepDrawing73(s,{artist:p.name,topic:w,ink:packInk(lines)});
   setBody(round('RESPOSTA',w)+'<p>Confira a ordem. Toque de novo para desmarcar.</p>'+marks()+controls(btn('confirm37','Confirmar acertos'),btn('nobody','Ninguém','ghost'))+'<div id="liveRank73">'+standings73(preview())+'</div>');
   bindMarks();on('confirm37',()=>{if(hits.length)endTurn();else toast('Marque quem acertou ou escolha Ninguém.')});
   on('nobody',()=>{hits.length=0;endTurn()})
  }
  function endTurn(){
   if(done)return;done=true;
   const r=preview();s.race37=r.race37;
   hits.forEach((h,i)=>points(s.players.find(x=>x.id===h.id),value37(i,h.clean)));
   const bonus=artist37(hits.length,s.players.length-1);
   if(bonus)points(p,bonus);
   recordRound();nextPlayer();modal.scrollTop=0;
   const winner=s.players.find(x=>x.id===r.winner37);
   playCue(winner?'win':'point');
   setBody(choosePanel73(winner?winner.name+' venceu!':'Era '+w,winner?'Meta atingida! Última palavra: '+w:'Agora é a vez de '+current().name,s.goal37)+standings73(r)+controls(btn('againGame',winner?'Jogar novamente':'Próximo artista'),...(winner?[btn('awards73','Votar nos desenhos','secondary')]:[]),btn('backGame','Voltar','ghost'))+(winner?album37(s.gallery):''));
   if(winner){bindAlbum37(s.gallery);on('awards73',()=>localAwards37(s))}
   on('againGame',()=>{if(winner){s.gallery=[];s.race37={}}local37()});
   on('backGame',()=>setupGame('draw'))
  }
 }
}
