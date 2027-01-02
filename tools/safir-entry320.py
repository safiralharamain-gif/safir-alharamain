"""Cold-entry service chooser audit using delayed local catalogue data; no external requests."""
import argparse,asyncio,time,mimetypes,json
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.async_api import async_playwright
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--after',action='store_true');ap.add_argument('--out');a=ap.parse_args()
P=Path(__file__).resolve().parents[1];U='https://safiralharamain.com/umrah-catalogue/web-r1/'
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
  if n=='umrah-catalogue/web-r1/data.js':await asyncio.sleep(3.5)
  if f.resolve().is_relative_to(P.resolve()) and f.is_file():
   try:return await r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(n)[0] or 'application/octet-stream')
   except Exception:return
 return await r.abort()
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=str(Path(a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
  out=[]
  for w in [320,390,1440]:
   for dark in [False,True]:
    c=await b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');await c.route('**/*',route)
    await c.add_init_script("try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:"+str(dark).lower()+",large:false,arabic:false}));}catch(_){}")
    p=await c.new_page();start=time.monotonic();await p.goto(U,wait_until='commit');await p.wait_for_selector('#boot235Chooser',state='visible',timeout=5000);delay=round((time.monotonic()-start)*1000)
    result=await p.evaluate("""()=>({ready:window.safirReady83===true,entry:document.documentElement.dataset.bootEntry235,overflow:document.documentElement.scrollWidth>innerWidth+1,icons:[...document.querySelectorAll('.boot235Grid a')].map(e=>{const s=e.querySelector('svg'),x=s?.getBoundingClientRect(),r=e.getBoundingClientRect();return {text:e.textContent.trim(),href:e.getAttribute('href'),icon:x?.width||0,w:r.width,h:r.height}})})""")
    assert not result['ready'] and result['entry']=='chooser' and len(result['icons'])>=13 and not result['overflow'] and all(x['w']>=44 and x['h']>=44 and x['icon']>=30 and x['href'] for x in result['icons']),result
    if a.after:assert min(x['icon'] for x in result['icons'])>=(38 if w<=470 else 44),result
    # An actual anchor works before the slow catalogue has loaded.
    await p.locator('.boot235Grid a[href$="/services/transport.html"]').click(timeout=2500)
    await p.wait_for_url('**/services/transport.html',timeout=10000)
    assert p.url.endswith('/services/transport.html')
    out.append(dict(width=w,dark=dark,chooserMs=delay,**result));print(w,dark,'chooser before ready',delay,'ms; icons',len(result['icons']),'size',min(x['icon'] for x in result['icons']),'direct transport PASS',flush=True);await c.close()
  await b.close()
  if a.out:Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2))
if __name__=="__main__":asyncio.run(main())
