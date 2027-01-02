"""Compare the previous exact public layout and R334 on identical local browser fixtures."""
import sys,importlib.util,json,argparse,tempfile,subprocess
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--artifacts');args=parser.parse_args()
DIR=Path(args.artifacts) if args.artifacts else Path(tempfile.mkdtemp(prefix='safir334-'));DIR.mkdir(parents=True,exist_ok=True)
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
s=importlib.util.spec_from_file_location('fixture',str(ROOT/'tools/safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
old={}
for n in ('index.html','desktop-ticket332.css','desktop-ticket332.js','ui.js','site-live.json'):
 old[n]=subprocess.check_output(['git','show','4337643073508a96f31d64fdb24bd259704fc748:umrah-catalogue/web-r1/'+n],cwd=ROOT)
def setup(oldmode,c):
 def route(r):
  u=urlsplit(r.request.url);name=u.path.split('/web-r1/',1)[-1] or 'index.html'
  if oldmode and u.hostname=='safiralharamain.com' and name in old:
   typ={'html':'text/html; charset=utf-8','css':'text/css; charset=utf-8','js':'application/javascript; charset=utf-8','json':'application/json'}[name.rsplit('.',1)[-1]]
   return r.fulfill(body=old[name],content_type=typ)
  return m.route(r)
 c.route('**/*',route)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (1366,1536,390):
  before=None
  for oldmode in (True,False):
   c=b.new_context(viewport={'width':w,'height':900 if w==1366 else 1024 if w==1536 else 844},service_workers='block',reduced_motion='reduce');setup(oldmode,c);p=c.new_page();errs=[];req=[];p.on('pageerror',lambda e:errs.append(str(e)));p.on('request',lambda r:req.append(r.url))
   p.goto(m.U,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .safirCard235');p.evaluate('document.fonts.ready')
   guest=p.locator('.loc201Guest')
   if guest.count() and guest.first.is_visible():guest.first.click()
   p.wait_for_timeout(350)
   r=p.evaluate("""()=>{let q=s=>document.querySelector(s),rect=s=>q(s)?.getBoundingClientRect(),card=q('#results .safirCard235');return{width:innerWidth,hero:rect('#v1Opening')?.height,cardTop:card.getBoundingClientRect().top,cardHeight:card.getBoundingClientRect().height,priceTop:(card.querySelector('.refPrices332')||card.querySelector('.safirPricePanel294')).getBoundingClientRect().top-card.getBoundingClientRect().top,overflow:document.documentElement.scrollWidth-innerWidth,desktop:document.documentElement.classList.contains('safirRef332')}}""")
   r['before']=oldmode;r['controlRequests']=[urlsplit(x).query for x in req if '/control-init81.js?' in x];r['compactArtRequests']=sum('/compact-hero334.webp' in x for x in req);r['errors']=errs
   assert not errs and r['overflow']==0,r
   if oldmode:before=r
   else:
    assert len(set(r['controlRequests']))==1,r
    if w>=1280:
     assert r['hero']<before['hero']*.8 and r['cardTop']<before['cardTop']-200 and r['priceTop']<before['priceTop']-50,r
     assert r['compactArtRequests']==1,r
     p.locator('#resultsOptions219>summary').click();assert p.locator('#resultsOptions219').get_attribute('open') is not None;p.locator('#resultsOptions219>summary').click()
     p.locator('#serviceStrip139 .v1OtherServices>summary').click();assert p.locator('#serviceStrip139 .v1OtherServices').get_attribute('open') is not None;p.locator('#serviceStrip139 .v1OtherServices>summary').click()
     p.evaluate("document.querySelector('#homeShelf73').scrollIntoView({block:'center'})");p.wait_for_selector('#home134Makkah')
     ids=p.evaluate("""()=>{let a=[...document.querySelectorAll('#home134Makkah [data-hotel-identity194]:not([aria-hidden=true])')].map(e=>e.dataset.hotelIdentity194);return {a,unique:new Set(a).size,hiddenFallback:[...document.querySelectorAll('#home134Makkah .home134-city:not(.home134-photo187)')].every(e=>getComputedStyle(e).display==='none')}}""")
     assert len(ids['a'])==ids['unique'] and ids['hiddenFallback'],ids
     assert p.locator('.refFooterContacts334 a').first.inner_text()=='01150337383'
     assert p.locator('.refFooterContacts334 a').count()==7
     p.goto(m.U+'?trip=alex415_101_0',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('[data-detail-price219]')
     col=p.locator('[data-detail-price219]').first.evaluate("e=>({text:e.textContent,bg:getComputedStyle(e.parentElement).backgroundImage,color:getComputedStyle(e).color})")
     assert '42,500' in col['text'] and 'gradient' in col['bg'],col;r['detailPrice']=col;r['hotelDedup']=ids;r['footerOwnerFirst']=True
    else:assert not r['desktop'] and not r['compactArtRequests'],r
   out.append(r);print(json.dumps(r,ensure_ascii=False),file=sys.stderr,flush=True);c.close()
 b.close()
print(json.dumps(out,ensure_ascii=False,indent=2))
