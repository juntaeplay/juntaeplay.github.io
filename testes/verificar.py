from pathlib import Path
import json,re,subprocess
from html.parser import HTMLParser
class Pagina(HTMLParser):
 def handle_starttag(self,tag,attrs):
  for k,v in attrs:
   if k in ('href','src') and v and not v.startswith(('https:', '#','data:')):
    existe(Path('.'),v)
def existe(base,u):
 p=base/u.split('?')[0]
 assert p.is_file() and p.stat().st_size>0,p
Pagina().feed(Path('index.html').read_text())
for icon in json.loads(Path('manifest.webmanifest').read_text())['icons']:existe(Path('.'),icon['src'])
for css in Path('css').glob('*.css'):
 for u in re.findall(r'url\(([^)]+)\)',css.read_text()):
  u=u.strip('"\' ')
  if not u.startswith(('data:','https:','#')):existe(css.parent,u)
for js in Path('js').rglob('*.js'):subprocess.run(['node','--check',str(js)],check=True)
for f in ['documentos/manual.pdf','js/vendor/vendor-supabase.js','assets/icones/pins-a.png','assets/icones/pins-b.png','assets/sons/sfx-click28.mp3','juntae-social29.jpg']:existe(Path('.'),f)
print('HTML, imagens, sons essenciais, manifesto, manual, estilos e sintaxe JS OK')
