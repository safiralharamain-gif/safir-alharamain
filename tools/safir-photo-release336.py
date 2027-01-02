"""Verify R336 owner-reviewed default landscape photos, artwork pins, old URLs and unchanged public catalogue."""
from pathlib import Path
import hashlib,json,re,subprocess
from PIL import Image
ROOT=Path(__file__).resolve().parent.parent;P=ROOT/'umrah-catalogue/web-r1';T=ROOT/'tools'
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
plan=json.loads((T/'card-photo-defaults336.json').read_text());assert sha(P/'data.js')==plan['dataSHA256']=='157f20592aa55c699fb447b26bccf2900790b659d900fd76cb8bdce5fda4f3b2'
before=json.loads(subprocess.check_output(['git','show','3e2a60a6ff291dec42f998387633005e3fcefdaf:tools/trip-art-models269.json'],cwd=ROOT))['programs']
after=json.loads((T/'trip-art-models269.json').read_text())['programs'];old={r['id']:r for r in before};current={r['id']:r for r in after}
pins=json.loads((T/'trip-og-pins269.json').read_text())['pins'];oldpins=json.loads(subprocess.check_output(['git','show','3e2a60a6ff291dec42f998387633005e3fcefdaf:tools/trip-og-pins269.json'],cwd=ROOT))['pins']
assert set(old)==set(current)==set(pins)==set(oldpins)
changed=set(plan['changedActive']);assert len(changed)==312
for id,m in current.items():
 assert {k:v for k,v in m.items() if k!='file'}=={k:v for k,v in old[id].items() if k!='file'},('metadata changed',id)
 assert Path(m['file']).name==Path(plan['defaults'][id]).name,('mismatched photo',id)
 pin=pins[id];oldpin=oldpins[id];path=ROOT/pin['path'].lstrip('/')
 assert path.is_file() and sha(path)==pin['sha256'],id
 with Image.open(path) as im:assert im.size==(1200,630),id
 if id in changed:assert pin['path']!=oldpin['path'] and Path(old[id]['file']).name==Path(plan['changedActive'][id]['previous']).name and Path(m['file']).name==Path(plan['changedActive'][id]['new']).name,id
 else:assert pin==oldpin,id
 assert (ROOT/oldpin['path'].lstrip('/')).is_file(),('old preview missing',id)
 # Both current short and legacy links must reference the exact regenerated image.
 legacy=P/'trip'/id/'index.html';s=legacy.read_text()
 assert pin['path'] in s,('legacy OG stale',id)
 ref_match=re.search(r'/p/(SF-[0-9A-Z]{10})/',s)
 if not ref_match:
  # Public index has stable refs in the pinned entries.
  idx=(P/'trip-preview-index204.js').read_text();ref_match=re.search(re.escape(json.dumps(id))+r':\["(SF-[0-9A-Z]{10})"',idx)
 assert ref_match,id
 short=ROOT/'p'/ref_match.group(1)/'index.html';assert short.is_file() and pin['path'] in short.read_text(),('short OG stale',id)
prov=json.loads((P/'card-photos336-provenance.json').read_text())['review'];assert sum(x['state']=='candidate' for x in prov)==25 and sum(x['state']=='hold' for x in prov)==4
for x in prov:
 if x['state']=='candidate':
  assert sha(P/x['thumbnail'])==x['sha256']
  with Image.open(P/x['thumbnail']) as im:assert list(im.size)==x['size']
print(json.dumps({'activeArt':len(pins),'regenerated':len(changed),'retainedExact':len(pins)-len(changed),'oldShortAndLegacyLinks':'pass','newImages':25,'held':4,'dataSHA256':plan['dataSHA256']},ensure_ascii=False))
