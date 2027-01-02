"""Measure the initial and hydrated header locally with delayed service hydration; no network or customer writes."""
import argparse,asyncio,json,mimetypes
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.async_api import async_playwright
P=Path(__file__).resolve().parents[1];U='https://safiralharamain.com/umrah-catalogue/web-r1/'
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);ap.add_argument('--quick',action='store_true');ap.add_argument('--extra',action='store_true');ap.add_argument('--catalogue',action='store_true');ap.add_argument('--catalogue-quick',action='store_true');a=ap.parse_args()
async def route(r):
 u=urlsplit(r.request.url)
 if u.hostname=='safiralharamain.com':
  n=unquote(u.path.strip('/')) or 'index.html';n=n+'/index.html' if u.path.endswith('/') and n!='index.html' else n;f=P/n
  if f.name=='service-header238.js':await asyncio.sleep(3)
  if f.resolve().is_relative_to(P) and f.is_file():
   try:return await r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(n)[0] or 'application/octet-stream')
   except Exception:return
 return await r.abort()
MEASURE="""()=>{let h=document.querySelector('header.serviceHeader37,header.site-head,header.guide-head'),l=h?.querySelector('.brand,.brand-link,.guide-brand,.site-brand');if(!l)l=h?.querySelector('img');let r=h?.getBoundingClientRect(),b=l?.getBoundingClientRect();return {transformed:!!window.SafirServiceHeader238,class:h?.className,header:r?{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}:null,brand:b?{x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height)}:null,menu:!!h?.querySelector('.servicePrimaryWrap207,.servicePanel238'),quick:!!h?.querySelector('.serviceQuickV1'),login:!!h?.querySelector('.entryMenu231'),dark:document.documentElement.classList.contains('darkType'),overflow:document.documentElement.scrollWidth>innerWidth+1}}"""
async def main():
 paths=[f'services/{p.name}' for p in sorted((P/'umrah-catalogue/web-r1/services').glob('*.html')) if not p.name.startswith('trip-')]
 if a.quick:paths=['services/'+x+'.html' for x in ['video','blog-accessible-umrah','blog-haramain-transport','archive','transport','download']]
 if a.extra:
  paths += [str(p.relative_to(P/'umrah-catalogue/web-r1')) for p in sorted((P/'umrah-catalogue/web-r1/guides').glob('*/index.html'))]
  paths += [str(p.relative_to(P/'umrah-catalogue/web-r1')) for p in sorted((P/'umrah-catalogue/web-r1/hotels').glob('*/*/index.html'))[:5]]
 if a.catalogue or a.catalogue_quick:
  paths=[str(p.relative_to(P/'umrah-catalogue/web-r1')) for d in ('guides','hotels') for p in sorted((P/'umrah-catalogue/web-r1'/d).rglob('index.html'))]
  if a.catalogue_quick:paths=['guides/index.html','guides/umrah-from-cairo/index.html','hotels/index.html','hotels/makkah/abraj-al-wahda/index.html','hotels/madinah/al-marsa-advertised/index.html']
 print('pages',len(paths),flush=True)
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=str(Path(a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
  sem=asyncio.Semaphore(8 if a.catalogue else 5);out=[]
  async def test(path,w,dark,native=False):
   async with sem:
    kv={'viewport':{'width':w,'height':900},'service_workers':'block','reduced_motion':'reduce'}
    if native:kv['user_agent']='Mozilla/5.0 (Linux; Android 13; Pixel 6; wv) AppleWebKit/537.36 Chrome/125.0.0.0 Mobile Safari/537.36 SafirLiveApp/1.0.38'
    c=await b.new_context(**kv);await c.route('**/*',route)
    await c.add_init_script("try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:"+str(dark).lower()+",large:false,arabic:false}));}catch(_){}")
    p=await c.new_page()
    try:
     await p.goto(U+path,wait_until='commit',timeout=30000);await p.wait_for_selector('header.serviceHeader37,header.site-head,header.guide-head',state='visible',timeout=10000)
     before=await p.evaluate(MEASURE)
     await p.wait_for_load_state('domcontentloaded',timeout=22000)
     await p.wait_for_timeout(600)
     after=await p.evaluate(MEASURE)
     row={'path':path,'width':w,'dark':dark,'native':native,'before':before,'after':after}
     print(path,w,dark,native,'before',before,'after',after,flush=True)
    except Exception as e:row={'path':path,'width':w,'dark':dark,'native':native,'error':str(e)};print(row,flush=True)
    out.append(row);await c.close()
  for w,dark in [(390,False),(1440,True)]:
   await asyncio.gather(*(test(path,w,dark) for path in paths))
  if a.catalogue or a.catalogue_quick:
   for path in ['guides/index.html','hotels/index.html','hotels/makkah/abraj-al-wahda/index.html']:await test(path,390,False,True)
  else:await test('services/video.html',390,False,True)
  Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2));await b.close()
asyncio.run(main())
