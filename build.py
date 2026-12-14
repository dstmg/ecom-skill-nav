from pathlib import Path
from html import escape as e
from urllib.parse import urlparse
import re,json,base64,shutil,hashlib
p=Path(__file__).parent
items=json.loads((p/'community-projects.json').read_text())
seen=set()
def card(r,cover):
 i=r['id'];title=r['title'];summary=r['summary'];owner=r['owner'];cat=r['cat']
 preview=''
 if cover:
  f=r.get('cover','')
  if f:
   assert re.fullmatch(r'assets/[A-Za-z0-9._-]+\.(webp|png|svg)',f),f
   ext=f.rsplit('.',1)[1]
   raw=(p/f).read_bytes()
   if ext=='svg': assert not re.search(rb'<\s*(script|foreignObject)|\son\w+\s*=|(?:xlink:)?href\s*=\s*["\'](?:https?|//|javascript:)',raw,re.I)
   preview=f'<img class="marq-cover" src="data:image/{ext if ext!="svg" else "svg+xml"};base64,{base64.b64encode(raw).decode()}" alt="">'
  else: preview=f'<div class="marq-cover fallback">{e(title)}</div>'
 note=(' · '+e(r.get('badge','使用有附加条件'))) if r.get('limit') else ''
 return f'<article class="marq-card" data-project="{e(i,quote=True)}">{preview}<div class="marq-copy"><p class="marq-meta">{e(owner)} · {e(cat)}{note}</p><h3>{e(title)}</h3><p class="marq-description">{e(summary)}</p><button type="button" class="marq-link" data-project-open aria-haspopup="dialog" aria-label="查看项目详情：{e(title,quote=True)}">查看项目详情 →</button></div></article>'
for r in items:
 assert bool(r.get('repo')) != bool(r.get('store')), r['id']
 if r.get('store'):
  assert re.fullmatch(r'https://chromewebstore[.]google[.]com/detail/[a-z0-9-]+/[a-p]{32}',r['store']),r['store']
  key='chrome:'+r['store'].rsplit('/',1)[1]
 else:
  u=urlparse(r['repo'])
  path=u.path.strip('/').lower().removesuffix('.git')
  assert u.scheme=='https' and u.hostname=='github.com' and len(path.split('/'))==2 and not u.query
  key='github:'+path
 assert key not in seen and r['id'], key
 seen.add(key)
assert len(set(r['id'] for r in items))==len(items)
featured=[r for r in items if r.get('featured') is True]
featured+= [r for r in items if 'featured' not in r]
featured=featured[:8] or items[:8]
h=(p/'template.html').read_text().replace('@@CAROUSEL@@',''.join(card(r,True) for r in featured)).replace('@@PROJECTS@@',''.join(card(r,True) for r in items))
additions=json.loads((p/'skill-additions.json').read_text())
def quote_json(value):
 return json.dumps(value,ensure_ascii=False,separators=(',',':')).replace('<',chr(92)+'u003c')
def merge_catalog():
 d=json.loads((p/'skill-reference.json').read_text())
 base_ids={s['id'] for s in d['skills']}
 seen_names={s['n'].casefold() for s in d['skills']}
 seen_urls={s['u'].lower() for s in d['skills']}
 assert all(s['origin']=='reference' and not {'d','s','note'}.intersection(s) for s in d['skills'])
 assert len(base_ids)==len(d['skills'])
 for s in additions:
  assert s['id'] not in base_ids and s['n'].casefold() not in seen_names and s['u'].lower() not in seen_urls
  assert re.fullmatch(r'https://github[.]com/[\w.-]+/[\w.-]+/blob/[a-f0-9]{40}/[^?#]+',s['u']) and s['u'].endswith('/SKILL.md')
  assert s['u'].startswith(s['ru']+'/blob/') and s['c'] in d['categories']
  s.pop('d',None)
  s['origin']='own' if s['r'].lower().startswith('dstmg/') else 'reviewed'
  base_ids.add(s['id']);seen_names.add(s['n'].casefold());seen_urls.add(s['u'].lower())
 d['base_count']=len(d['skills'])
 d['skills']=additions+d['skills']
 if additions:d['updated_at']=max(s['batch'] for s in additions)
 return d
catalog=merge_catalog()
h=h.replace('@@CATALOG_DATA@@',quote_json(catalog))
h=h.replace('@@FEED@@',json.dumps(items,ensure_ascii=False).replace('<','\\u003c'))
def image_data(file,mime):
 return 'data:'+mime+';base64,'+base64.b64encode((p/'assets'/file).read_bytes()).decode()
h=h.replace('@@OWN_DASH_COVER@@',image_data('promotion-synthetic-preview.jpg','image/jpeg'))
h=h.replace('@@OWN_DEMO_HTML@@',json.dumps((p/'assets/promotion-synthetic.html').read_text(),ensure_ascii=False).replace('<','\\u003c'))
own_data=json.loads((p/'own-projects.json').read_text())
assert len(own_data['entries'])==len({x['repo'] for x in own_data['entries']})
for x in own_data['entries']:
 assert x['github']=='https://github.com/dstmg/'+x['repo']
 assert re.fullmatch(r'[0-9a-f]{40}',x['commit'])
 assert x['category'] in own_data['categories']
 expected_prefix=x['github']+'/blob/'+x['commit']+'/'
 assert all(s['url'].startswith(expected_prefix) and s['url'].endswith('SKILL.md') for s in x['skills'])
h=h.replace('@@OWN_PROJECTS_DATA@@',json.dumps(own_data,ensure_ascii=False).replace('<','\\u003c'))
(p/'index.html').write_text(h)
(p/'dist').mkdir(exist_ok=True)
print(f'{len(items)} community projects; {len(additions)} Skill additions built')

# Offline index is self-contained. The web build loads media only on the owning tab.
dist=p/'dist'
media=dist/'assets'
media.mkdir(exist_ok=True)
by_data={}
for src in sorted((p/'assets').iterdir()):
 if src.suffix.lower() in {'.png','.jpg','.webp','.svg','.html'}:
  shutil.copyfile(src,media/src.name)
  if src.suffix!='.html':
   by_data[base64.b64encode(src.read_bytes()).decode()]=src.name
def external_asset(m):
 suffix={'svg+xml':'svg','jpeg':'jpg'}.get(m[1],m[1])
 raw=base64.b64decode(m[2],validate=True)
 name=by_data.get(m[2],'inline-'+hashlib.sha256(raw).hexdigest()[:20]+'.'+suffix)
 (media/name).write_bytes(raw)
 return 'assets/'+name
online=re.sub(r'data:image/(png|jpeg|webp|svg\+xml);base64,([A-Za-z0-9+/=]+)',external_asset,h)
online=re.sub(r'(<img\b[^>]*?)src="(assets/[^"]+)"',r'\1loading="lazy" decoding="async" data-page-src="\2"',online)
online=re.sub(r'<script id="own-demo-html" type="application/json">.*?</script>','<script id="own-demo-html" type="application/json" data-src="assets/promotion-synthetic.html">null</script>',online,flags=re.S)
online=re.sub(r'<script id="data" type="application/json">.*?</script>','<script src="assets/catalog.js" defer></script>',online,flags=re.S)
scripts=[]
def write_scripts(m):
 scripts.append(m[1])
 return '<script src="assets/navigation.js" defer></script>' if len(scripts)==1 else ''
online=re.sub(r'<script>(.*?)</script>',write_scripts,online,flags=re.S)
(media/'catalog.js').write_text('window.SKILL_CATALOG='+quote_json(catalog)+';\n')
(media/'navigation.js').write_text('\n;\n'.join(scripts).replace("JSON.parse(document.getElementById('data').textContent)","window.SKILL_CATALOG")+'\n')
(dist/'index.html').write_text(online)
for path in [*p.glob('LICENSE*'),p/'NOTICE.md',p/'平台图标来源.md']:
 shutil.copyfile(path,dist/path.name)
print(f"{len(catalog['skills'])} skills; offline {len(h.encode()):,} bytes, web index {len(online.encode()):,} bytes, catalog {(media/'catalog.js').stat().st_size:,} bytes")

if '--pages' in __import__('sys').argv[1:]:
 docs=p/'docs'
 docs.mkdir(exist_ok=True)
 shutil.copytree(dist,docs,dirs_exist_ok=True)
 (docs/'.nojekyll').touch()
