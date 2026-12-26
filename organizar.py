from pathlib import Path as P
import re
def destino(f):
 n=f.name
 if n in ('README.md','CHANGELOG.md','index.html','manifest.webmanifest','organizar.py','juntae-social29.jpg') or n.startswith('.'):return n
 if n.endswith('.css'):return 'css/'+{'style.css':'principal.css','motion.css':'animacoes.css','studio.css':'menus.css'}.get(n,n)
 if n.endswith('.js'):
  folder='vendor' if n.startswith('vendor') else 'online' if n in ('online.js','extra.js') else 'perfil' if n=='studio.js' else 'configuracoes' if n in ('config.js','motion.js') else 'minigames' if n!='app.js' else ''
  return str(P('js')/folder/n)
 if n.endswith(('.cjs','.py')):return 'testes/'+n
 if n=='manual.pdf':return 'documentos/'+n
 if n.startswith('vendor-LICENSE'):return 'js/vendor/'+n
 folder='fontes' if n.endswith(('.ttf','OFL.txt')) else 'sons' if n.endswith('.mp3') else 'avatares' if n.startswith(('avatars','assets-portraits')) else 'mascotes' if n.startswith(('fox','assets-mascots')) else 'fundos' if n.startswith(('arena','assets-tiles')) else 'icones'
 return 'assets/'+folder+'/'+n
paths={f.name:destino(f) for f in P('.').iterdir() if f.is_file()}
for n,d in paths.items():
 f=P(n)
 if n=='organizar.py':continue
 if f.suffix in ['.css','.js','.html','.webmanifest','.cjs'] and not n.startswith('vendor'):
  t=f.read_text()
  if n=='check-juntae.cjs':
   t=t.replace("x+'.js'","({'online':'js/online/online.js','fun':'js/minigames/fun.js','app':'js/app.js','extra':'js/online/extra.js'})[x]||'js/minigames/'+x+'.js'").replace('node check-juntae.cjs','node testes/check-juntae.cjs')
  if n=='motion.js':t=t.replace("fetch((foley","fetch('assets/sons/'+(foley")
  if n=='fun.js':t=t.replace('url(pins-','url(assets/icones/pins-')
  if n=='manifest.webmanifest':t=t.replace('Treze jogos sociais locais e salas online','14 minijogos para jogar com amigos perto ou longe')
  t=re.sub(r'(?<![\w/.-])(?:'+'|'.join(map(re.escape,paths))+r')(?![\w.-])',lambda m:('../' if n.endswith('.css') else '')+paths[m[0]],t)
  f.write_text(t)
 if d!=n:
  P(d).parent.mkdir(parents=True,exist_ok=True)
  f.rename(d)
P('organizar.py').unlink()
