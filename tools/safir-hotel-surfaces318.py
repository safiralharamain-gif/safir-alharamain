"""Read-only local fixture: all 134 hotel profiles, exact programme references, published prices, photo fit/mask."""
import argparse,asyncio,json,mimetypes,re
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.async_api import async_playwright
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out');a=ap.parse_args()
P=Path(__file__).resolve().parents[1];ROOT=P/'umrah-catalogue/web-r1';U='https://safiralharamain.com/umrah-catalogue/web-r1/'
raw=(ROOT/'data.js').read_text();feed=json.JSONDecoder().raw_decode(raw[raw.index('{'):])[0];offers={o['id']:o for o in feed['offers']}
ledger_raw=(ROOT/'program-number-ledger206.js').read_text();ledger=json.JSONDecoder().raw_decode(ledger_raw[ledger_raw.index('{'):])[0];numbers=dict(ledger['entries'])
man={'revision':0,'programId':'','auditId':'','updatedAt':'1970-01-01T00:00:00.000Z'}
wire={'fields':{'revision':{'integerValue':'0'},'programId':{'stringValue':''},'auditId':{'stringValue':''},'updatedAt':{'timestampValue':'1970-01-01T00:00:00.000Z'}}}
async def route(r):
 u=urlsplit(r.request.url)
 if u.hostname=='firestore.googleapis.com':
  hdr={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
  if u.path.endswith('/controlManifest/current'):return await r.fulfill(json=wire,headers=hdr)
  if u.path.endswith(':runQuery'):return await r.fulfill(json=[{'readTime':'2027-01-01T00:00:00Z'}],headers=hdr)
 if u.path.endswith('/native-public-control/manifest'):return await r.fulfill(json=man)
 if u.path.endswith('/native-public-control/snapshot'):return await r.fulfill(json={'manifest':man,'docs':[]})
 if u.hostname=='safiralharamain.com':
  n=unquote(u.path.strip('/')) or 'index.html';n=n+'/index.html' if u.path.endswith('/') and n!='index.html' else n;f=P/n
  if f.resolve().is_relative_to(P.resolve()) and f.is_file():return await r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(n)[0] or 'application/octet-stream')
 return await r.abort()
profiles=sorted(str(p.parent.relative_to(ROOT))+'/' for p in (ROOT/'hotels').rglob('index.html') if p.parent!=ROOT/'hotels')
assert len(profiles)==134,len(profiles)
def numeric(v):
 s=''.join(str(int(ch)) if ch.isdecimal() else ch for ch in v)
 return re.sub(r'[^0-9.]','',s)
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=str(Path(a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
  q=asyncio.Queue()
  for p in profiles:q.put_nowait(p)
  out=[];fail=[]
  async def worker():
   c=await b.new_context(viewport={'width':390,'height':900},service_workers='block',reduced_motion='reduce');await c.route('**/*',route)
   p=await c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   while not q.empty():
    try:name=q.get_nowait()
    except asyncio.QueueEmpty:break
    try:
     errors.clear();await p.goto(U+name,wait_until='domcontentloaded',timeout=30000)
     await p.wait_for_function("()=>document.getElementById('summary')?.textContent.trim()&&document.getElementById('list')?.children.length",timeout=20000)
     rows=await p.evaluate("""()=>[...document.querySelectorAll('#list .program-card')].map(c=>{const im=c.querySelector('.hotelTripImage235'),art=c.querySelector('.hotelTripArt318'),price=c.querySelector('.hotelTripPrice235')||c.querySelector('.price');return {id:c.dataset.id,heading:c.querySelectorAll('h3').length,title:art?.querySelector('h3')?.textContent,number:c.querySelector('.hotelProgramNumber318 bdi')?.textContent,price:price?.childNodes[0]?.textContent,fit:im&&getComputedStyle(im).objectFit,mask:im&&(getComputedStyle(im).maskImage||getComputedStyle(im).webkitMaskImage),panel:!!c.querySelector('.hotelTripPricePanel318'),cta:!!c.querySelector('.hotelTripActions316')}})""")
     for r in rows:
      o=offers[r['id']];assert r['heading']==1 and r['cta'],r
      # Not an image claim: only verify existing programme photo rendering is contained, if supplied.
      assert r['fit']=='contain' and 'guide-cloud318.svg' in r['mask'] and r['panel'],r
      assert r['number']==str(numbers[r['id']]),r
      price=o.get('prices',[None])[0];cur=str(o.get('currency') or 'EGP').upper()
      if isinstance(price,(int,float)) and price>0 and cur=='EGP':
       assert float(numeric(r['price']))==price,(name,r,price)
      else:assert 'عند الطلب' in r['price'],(r,price)
     assert not errors,errors
     out.append(dict(route=name,count=len(rows),ids=[r['id'] for r in rows]))
     if len(out)%20==0:print('profiles',len(out),'cards',sum(x['count'] for x in out),flush=True)
    except Exception as e:
     fail.append({'route':name,'error':str(e)[:700]});print('FAIL',fail[-1],flush=True)
    finally:q.task_done()
   await c.close()
  await asyncio.gather(*(worker() for _ in range(4)))
  await b.close()
  result=dict(profiles=len(out),cards=sum(x['count'] for x in out),uniquePrograms=len(set(i for x in out for i in x['ids'])),empty=sum(x['count']==0 for x in out),failures=fail,details=out)
  if a.out:Path(a.out).write_text(json.dumps(result,ensure_ascii=False,indent=2))
  print({k:v for k,v in result.items() if k!='details'},flush=True)
  assert len(out)==134 and not fail
asyncio.run(main())
