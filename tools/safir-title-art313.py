"""Validate that precisely the reviewed presentation changes reach immutable static share art."""
from pathlib import Path
from PIL import Image
import hashlib,json,re,subprocess,html
P=Path(__file__).resolve().parents[1]
before=json.loads(subprocess.check_output(['git','-C',str(P),'show','63e0f1e05ea3f17ffa76f87122934d72c1f3522f:tools/trip-og-pins269.json']))['pins']
now=json.loads((P/'tools/trip-og-pins269.json').read_text())['pins']
old_models={x['id']:x for x in json.loads(subprocess.check_output(['git','-C',str(P),'show','63e0f1e05ea3f17ffa76f87122934d72c1f3522f:tools/trip-art-models269.json']))['programs']}
new_models={x['id']:x for x in json.loads((P/'tools/trip-art-models269.json').read_text())['programs']}
review={x['id']:x for x in json.loads((P/'docs/safir-title313-changes.json').read_text())}
assert len(review)==11 and set(before)==set(now)==set(old_models)==set(new_models)
changed={k for k in now if now[k]!=before[k]};assert changed==set(review)-{'beh2297_101_0','beh2297_101_1'}
for id,m in new_models.items():
 p=now[id];old=before[id]
 assert all(p.get(k)==old.get(k) for k in ('identityPin','pricePin','quad','number','source','companyLogo','ref'))
 if id in review:
  assert m['reviewedTitle313'] is True and m['title']==review[id]['after']
  assert all(v==old_models[id][k] for k,v in m.items() if k not in ('reviewedTitle313','title'))
 else:assert m==old_models[id]
 f=P/p['path'].lstrip('/');assert hashlib.sha256(f.read_bytes()).hexdigest()==p['sha256'];assert Image.open(f).size==(1200,630)
 page=(P/'p'/p['ref']/'index.html').read_text();assert p['path'] in page
 if id in review:
  title=html.unescape(re.search(r'<title>(.*?)</title>',page)[1])
  assert m['title'] in title
  if id.startswith('beh2297'):assert '2–16 فبراير' in title and '|' not in title
  else:assert review[id]['hotel'] not in title or review[id]['hotel'] in m['title']
print('11 reviewed title models and metadata; 9 new JPGs; 360 unchanged JPG hashes; 369 stable price/identity/source/number pins')
