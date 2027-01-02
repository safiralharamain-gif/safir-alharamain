#!/usr/bin/env python3
"""Prepare share artwork from the *already reviewed* public catalogue.

This command is a local release step, not a publisher, signer, or company
approval API. It never modifies data.js, prices, program numbers, auth,
or permissions. Run on a staging checkout with exact approved data SHA:
  python tools/prepare-share-release290.py --chrome /path/chrome \
      --expected-feed-sha SHA --write-review-art
Review and test generated artifacts before the existing release path publishes.
Without --write-review-art it produces a dry-run plan, no repo writes.
--fixture-feed is dry-run-only, intended for tests.
"""
from pathlib import Path
from urllib.parse import urlsplit,unquote
import argparse,hashlib,json,mimetypes,subprocess,tempfile,re
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1];P=ROOT/'umrah-catalogue/web-r1';TOOLS=ROOT/'tools'
U='https://safiralharamain.com/umrah-catalogue/web-r1/'
def sha(b):return hashlib.sha256(b).hexdigest()
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--chrome',required=True);p.add_argument('--expected-feed-sha',required=True)
p.add_argument('--write-review-art',action='store_true');p.add_argument('--fixture-feed',type=Path);p.add_argument('--plan',type=Path)
p.add_argument('--refresh-title',action='append',default=[],help='Review and rebuild only the title text for this exact unchanged approved offer; preserve photo, price, identity and other layout data.')
p.add_argument('--review-photo-map',type=Path,help='Explicit owner-reviewed photo-only mapping with prior/new approved bank files and exact feed SHA. Retain all text, monetary and identity fields.')
a=p.parse_args()
if a.fixture_feed and (a.refresh_title or a.review_photo_map):raise SystemExit('Review requires the real approved feed')
if len(set(a.refresh_title))!=len(a.refresh_title):raise SystemExit('Duplicate title-review ID')
if a.fixture_feed and a.write_review_art:raise SystemExit('Synthetic or alternate feed is dry-run only')
feed_path=a.fixture_feed or P/'data.js';raw=feed_path.read_bytes();data_sha=sha(raw)
if data_sha!=a.expected_feed_sha:raise SystemExit('Approved feed SHA mismatch; do not generate')
s=raw.decode('utf8');prefix='const bundledFeed='
if not s.startswith(prefix):raise SystemExit('Use reviewed bundled data.js')
feed=json.JSONDecoder().raw_decode(s[len(prefix):])[0]
if feed.get('schema')!=1 or feed.get('preview') is not False or not feed.get('offers'):raise SystemExit('Public reviewed feed only')
bank_src=(P/'card-photos234.js').read_text()
bank=json.JSONDecoder().raw_decode(bank_src.split('window.SafirCardPhotos234 = ',1)[1])[0]
bank=set(bank)
photo_review={}
if a.review_photo_map:
 doc=json.loads(a.review_photo_map.read_text())
 if doc.get('schema')!=1 or doc.get('dataSHA256')!=data_sha or not isinstance(doc.get('changedActive'),dict):raise SystemExit('Photo map must match the exact reviewed feed')
 photo_review=doc['changedActive']
 for id,v in photo_review.items():
  if not re.fullmatch(r'[A-Za-z0-9_-]{1,120}',id) or set(v)!= {'previous','new'} or v['previous']==v['new'] or v['previous'] not in bank or v['new'] not in bank or not (P/v['new']).is_file():raise SystemExit('Invalid reviewed photo map '+id)
 if set(photo_review)&set(a.refresh_title):raise SystemExit('Do not combine photo and title review on the same id')

for o in feed['offers']:
 if 'designPhoto' in o and (not isinstance(o['designPhoto'],str) or not re.fullmatch(r'card-photos234/[0-9]{3}\.webp',o['designPhoto']) or o['designPhoto'] not in bank or not (P/o['designPhoto']).is_file()):
  raise SystemExit('Unapproved design bank entry for '+str(o.get('id')))
# Existing stable public numbering, pin and source logic. No invented numbers.
node="""
const fs=require('fs'),root=process.argv[1],gen=require(root+'/tools/generate-trip-previews.cjs');
const num=require(root+'/umrah-catalogue/web-r1/program-number206.js');
const ledger=JSON.parse(fs.readFileSync(root+'/umrah-catalogue/web-r1/program-number-ledger206.js','utf8').match(/Object\\.freeze\\((\\{.*\\})\\);/)[1]);
const idx=num.numberIndex(ledger),feed=JSON.parse(fs.readFileSync(0,'utf8')),out={};
for(const o of feed.offers){if(!idx.number(o.id))throw Error('Missing append-only number '+o.id);out[o.id]={number:idx.number(o.id),ref:gen.shortRef(o.id),identityPin:gen.identityPin(o),pricePin:gen.pricePin(o)}}
console.log(JSON.stringify(out))
"""
pins=json.loads(subprocess.check_output(['node','-e',node,str(ROOT)],input=json.dumps(feed).encode(),cwd=ROOT))
wire={'fields':{'revision':{'integerValue':'0'},'programId':{'stringValue':''},'auditId':{'stringValue':''},'updatedAt':{'timestampValue':'1970-01-01T00:00:00.000Z'}}}
# Offline staging browser: load exactly this checked-out catalog and existing
# view/price/identity methods. No accounts, storage writes to external sites,
# real bookings, or live override changes. Live publisher still owns approval.
def route(r):
 u=urlsplit(r.request.url)
 if u.hostname=='firestore.googleapis.com':
  hdr={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
  if u.path.endswith('/controlManifest/current'):return r.fulfill(json=wire,headers=hdr)
  if u.path.endswith(':runQuery'):return r.fulfill(json=[{'readTime':'2027-01-01T00:00:00Z'}],headers=hdr)
 if u.hostname=='safiralharamain.com' and r.request.method=='GET':
  path=unquote(u.path.strip('/')) or 'index.html'
  if path==str(P.relative_to(ROOT))+'/data.js':return r.fulfill(body=raw,content_type='application/javascript')
  if u.path.endswith('/') and path!='index.html':path+='/index.html'
  f=(ROOT/path).resolve()
  if not f.is_relative_to(ROOT) or not f.is_file():return r.abort()
  return r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
 return r.abort()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=a.chrome,args=['--no-sandbox','--disable-dev-shm-usage'])
 context=browser.new_context(viewport={'width':1440,'height':900},service_workers='block')
 context.route('**/*',route);page=context.new_page()
 page.goto(U,wait_until='domcontentloaded',timeout=60000);page.wait_for_function('()=>window.safirReady83===true',timeout=60000)
 data=page.evaluate("""()=>{const out={};for(const o of data()){const quad=trip72Price(o,0);if(!(Number.isFinite(quad)&&quad>0))continue;const art=window.SafirArtModel238(o,0),file=window.SafirTripPhoto235(o),hd=window.SafirCardPhotoHD253?.[file];out[o.id]={id:o.id,title:art.title,date:art.date,duration:art.duration,hotel:art.hotel,makkah:art.hotel,madina:String(o.madina||''),company:String(o.company||''),quad,price:art.price,basis:art.basis,starting:startPrice95(o),file:hd||file,active:true,logo:verifiedLogo105(o.company,o.license),license:o.license||null}}return out}""")
 context.close();browser.close()
oldmodels=json.loads((TOOLS/'trip-art-models269.json').read_text())['programs'];oldby={x['id']:x for x in oldmodels}
oldpins=json.loads((TOOLS/'trip-og-pins269.json').read_text())['pins']
oldlogos=json.loads((TOOLS/'company-logo-pins288.json').read_text())['pins']
out=[];rebuild=[];logos={};accepted={}
for o in feed['offers']:
 id=o['id'];fixed=pins[id];m=data.get(id);old=oldby.get(id);op=oldpins.get(id)
 if not m:
  # Preserve unchanged previously reviewed archive art; never rebuild an
  # ineligible price or retain a changed-price pin for an inactive offer.
  if old and op and old['identityPin']==fixed['identityPin'] and old['pricePin']==fixed['pricePin']:
   out.append(old);accepted[id]=op
   if id in oldlogos:logos[id]=oldlogos[id]
  continue
 if not re.fullmatch(r'card-photos(?:234|253-hd)/[0-9]{3}\.webp',m['file']) or not (P/m['file']).is_file():raise SystemExit('No approved image for '+id)
 logo=m.pop('logo');lic=m.pop('license');m.update(fixed)
 if logo and re.fullmatch(r'firm[0-9]+\.png',logo) and (P/logo).is_file():logos[id]={'logo':logo,'license':lic,'company':m['company'],'sha256':sha((P/logo).read_bytes())}
 # Some existing cards intentionally use approved original-photo variant.
 # Keep unchanged exact previous assignment when no explicit new design.
 same=old and op and old['identityPin']==fixed['identityPin'] and old['pricePin']==fixed['pricePin'] and old.get('quad')==m['quad'] and oldlogos.get(id)==logos.get(id)
 if id in photo_review:
  approved=photo_review[id]
  if not same or o.get('designPhoto') or Path(old.get('file','')).name!=Path(approved['previous']).name or Path(m.get('file','')).name!=Path(approved['new']).name:
   raise SystemExit('Refuse non-photo or nonreviewed design change '+id)
  m={**old,'file':m['file']};rebuild.append(id);out.append(m);continue
 if id in a.refresh_title:
  if not same or not isinstance(m.get('title'),str) or m['title']==old.get('title') or not m['title'].strip():raise SystemExit('Refuse non-title or unchanged review for '+id)
  m={**old,'title':m['title'],'reviewedTitle313':True};rebuild.append(id);out.append(m);continue
 if same and not o.get('designPhoto'):m=old
 if same and old.get('file')==m.get('file'):accepted[id]=op
 else:
  m={**m,'reviewedTitle313':True}
  rebuild.append(id)
 out.append(m)
if set(a.refresh_title)-set(rebuild):raise SystemExit('Missing reviewed title IDs')
if set(photo_review)-set(rebuild):raise SystemExit('Missing reviewed photo IDs')
plan={'schema':1,'dataSha256':data_sha,'programs':out,'rebuildIds':rebuild,'logos':logos,'retainedCount':len(accepted)}
if a.plan:a.plan.write_text(json.dumps(plan,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'programs':len(out),'rebuild':rebuild,'retained':len(accepted),'verifiedLogos':len(logos),'writes':a.write_review_art},ensure_ascii=False))
if a.write_review_art:
 # Stage only generated source/image/preview outputs. data.js and numbering
 # are explicitly NOT written. Caller must inspect git diff and run tests.
 (TOOLS/'trip-art-models269.json').write_text(json.dumps({'schema':1,'dataSha256':data_sha,'programs':out,'rebuildIds':rebuild},ensure_ascii=False,separators=(',',':'))+'\n')
 (TOOLS/'company-logo-pins288.json').write_text(json.dumps({'schema':1,'dataSha256':data_sha,'pins':logos},ensure_ascii=False,separators=(',',':'))+'\n')
 (TOOLS/'trip-og-pins269.json').write_text(json.dumps({'schema':1,'pins':accepted},ensure_ascii=False,separators=(',',':'))+'\n')
 subprocess.check_call(['python',str(TOOLS/'build-trip-og269.py'),'--changed-only'],cwd=ROOT)
 subprocess.check_call(['node',str(TOOLS/'generate-trip-previews.cjs'),'--feed',str(P/'data.js'),'--root',str(ROOT),'--write'],cwd=ROOT)
 # Update the existing on-page static-image map cache pin in the same staged
 # output. The normal publisher still handles signed feed and release marker.
 index=P/'index.html';body=index.read_text();body,n=re.subn(r'trip-preview-index204.js\?site=[A-Za-z0-9-]+','trip-preview-index204.js?site=auto290-'+sha((P/'trip-preview-index204.js').read_bytes())[:12],body,count=1)
 if n!=1:raise SystemExit('Expected one preview-index load; inspect before publishing')
 index.write_text(body)
 assert sha((P/'data.js').read_bytes())==data_sha
 print('Artwork and preview-index cache pin staged locally. Verify hashes in existing release. No upload performed.')
