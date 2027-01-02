"""Prove media is not inserted before shared photo CSS on weak connections.
The source photos and hotel contents are not modified. Local browser only.
"""
from pathlib import Path
from urllib.parse import urlsplit,unquote
import argparse,asyncio,subprocess,json,mimetypes,time
from playwright.async_api import async_playwright
P=Path(__file__).resolve().parents[1];R=P/'umrah-catalogue/web-r1';U='https://safiralharamain.com/umrah-catalogue/web-r1/'
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);ap.add_argument('--baseline-ref',required=True);ap.add_argument('--all',action='store_true');a=ap.parse_args()
old=subprocess.check_output(['git','-C',str(P),'show',a.baseline_ref+':umrah-catalogue/web-r1/hotels/hotel-profile95.js'])
names=['madinah/al-mokhtara-western','madinah/emaar-elite','madinah/manazel-al-taqwa','madinah/peninsula-worth-madinah-advertised','madinah/plaza-inn-ohud','madinah/shadha-regency-advertised','madinah/wafadah-al-zahra','makkah/afaq-al-sud','makkah/ajyad-makkah-advertised','makkah/al-ardh-al-mutamyzah-advertised','makkah/al-nokhba-1-ajyad','makkah/al-nokhba-advertised','makkah/al-olayan-grand','makkah/al-zair-plaza','makkah/borj-al-deafah','makkah/hilton-suites-jabal-omar','makkah/makarem-al-hijra','makkah/sedra-alalami-tara-ajyad-advertised']
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=str(Path(a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage']);sem=asyncio.Semaphore(8 if a.all else 5);out=[]
  async def t(name,width,baseline):
   async with sem:
    c=await b.new_context(viewport={'width':width,'height':900},service_workers='block');requests={'cssRequested':False,'cssFulfilled':False}
    async def route(r):
     u=urlsplit(r.request.url);n=unquote(u.path.strip('/'));f=P/n
     if u.hostname=='safiralharamain.com' and f.resolve().is_relative_to(P) and f.is_file():
      if f.name=='hotel-photo115.css':
       requests['cssRequested']=True;await asyncio.sleep(2.5);requests['cssFulfilled']=True
      try:return await r.fulfill(body=old if baseline and f.name=='hotel-profile95.js' else f.read_bytes(),content_type=mimetypes.guess_type(n)[0] or 'application/octet-stream')
      except Exception:return
     return await r.abort()
    await c.route('**/*',route);pg=await c.new_page();await pg.goto(U+'hotels/'+name+'/index.html',wait_until='domcontentloaded')
    await pg.evaluate("""()=>{window.mediaAudit=[];const sample=()=>{const css=[...document.querySelectorAll('link[href*="hotel-photo115.css"]')].some(l=>l.sheet);const gallery=document.querySelectorAll('.hotelCitySection189,.hotelMedia115,.hotelPhoto115').length;if(gallery||css)window.mediaAudit.push({css,gallery,width:document.documentElement.scrollWidth})};sample();const t=setInterval(sample,25);setTimeout(()=>clearInterval(t),6000)}""")
    await pg.wait_for_timeout(5500);samples=await pg.evaluate('window.mediaAudit')
    result={'name':name,'width':width,'baseline':baseline,'cssLoaded':any(s['css'] for s in samples),'galleryLoaded':any(s['gallery'] for s in samples),'unstyled':any(s['gallery'] and not s['css'] for s in samples),'maxWidth':max((s['width'] for s in samples),default=width),'requests':requests}
    print(result,flush=True);out.append(result);await c.close()
  if a.all:
   pages=[str(p.parent.relative_to(R/'hotels')) for p in sorted((R/'hotels').glob('*/*/index.html'))];await asyncio.gather(*(t(n,390,False) for n in pages))
  else:
   for baseline in (True,False):
    await asyncio.gather(*(t(n,390,baseline) for n in names))
   await asyncio.gather(*(t(n,320,False) for n in names[:5]))
  Path(a.out).write_text(json.dumps(out,indent=2,ensure_ascii=False));await b.close()
asyncio.run(main())
