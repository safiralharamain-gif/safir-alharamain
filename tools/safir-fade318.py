"""Verify shared non-destructive cloud fade (stronger towards right-side text) across real card surfaces."""
import argparse,sys,importlib.util,json
from pathlib import Path
from PIL import Image
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out');ap.add_argument('--screenshots');a=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
imgs={}
for f in (m.P/'umrah-catalogue/web-r1/card-photos234').glob('*.webp'):
 with Image.open(f) as im: w,h=im.size
 imgs[f.name]={'r':w/h,'kind':'portrait' if w<h*.85 else 'landscape' if w>h*1.15 else 'square'}
records=[]
def inspect(loc):
 v=loc.evaluate("""async e=>{e.loading='eager';await e.decode();const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {fit:s.objectFit,mask:s.maskImage||s.webkitMaskImage,natural:[e.naturalWidth,e.naturalHeight],display:[r.width,r.height]}}""")
 assert v['fit']=='contain' and 'guide-cloud318.svg' in v['mask'],v
 assert v['display'][0]>0 and v['display'][1]>0 and abs(v['display'][0]/v['display'][1]-v['natural'][0]/v['natural'][1])<.055,v
 return v
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390,1440]:
  for dark in [False,True]:
   c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);c.add_init_script("try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:"+str(dark).lower()+",large:false,arabic:false}));}catch(_){}")
   p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .safirCard235')
   alpha=p.evaluate("""async()=>{const c=document.createElement('canvas');c.width=208;c.height=202;const x=c.getContext('2d');const sample=async file=>{const im=new Image;im.src=file;await im.decode();x.clearRect(0,0,208,202);x.drawImage(im,0,0,208,202);const a=(x0,y)=>x.getImageData(x0,y,1,1).data[3];return {center:a(104,101),left:a(28,101),right:a(178,101),edgeRight:a(204,101),edgeTop:a(104,2),edgeBottom:a(104,200)}};return {...await sample('guides/guide-cloud318.svg'),old:await sample('guides/guide-cloud254.svg')}}""")
   assert alpha['right']<alpha['old']['right'] and alpha['center']>=240 and alpha['left']>=200 and alpha['right']<alpha['left']*.65 and max(alpha['edgeRight'],alpha['edgeTop'],alpha['edgeBottom'])<75,alpha
   select=p.evaluate("""imgs=>{const seen={},all=data(),t=document.createElement('template');for(const o of all){t.innerHTML=SafirCompactCard235(o,0);const src=t.content.querySelector('.safirCardPhoto234 img')?.getAttribute('src')||'';const f=src.split('/').pop(),d=imgs[f];if(d&&!seen[d.kind])seen[d.kind]={id:o.id,src,ratio:d.r};}return seen}""",imgs)
   assert set(select)=={'portrait','landscape','square'},select
   p.evaluate("""sel=>{const host=document.createElement('div');host.id='fadeFixture318';host.style.display='grid';host.style.gridTemplateColumns='1fr';host.style.gap='8px';host.style.maxWidth='350px';host.style.margin='auto';document.querySelector('#page').prepend(host);for(const [kind,q] of Object.entries(sel)){const t=document.createElement('template');t.innerHTML=SafirCompactCard235(data().find(z=>z.id===q.id),0);const card=t.content.firstElementChild;card.dataset.aspect318=kind;host.append(card)}}""",select)
   actual={}
   for kind in select:
    card=p.locator('#fadeFixture318 [data-aspect318="'+kind+'"]');card.scroll_into_view_if_needed();actual[kind]=inspect(card.locator('.safirCardPhoto234 img'))
    if w==390 and a.screenshots:card.screenshot(path=str(Path(a.screenshots)/f'fade318-{kind}-{dark}.png'))
   print(w,dark,'alpha and 3 ratios',alpha,flush=True);p.goto(m.U+'guides/umrah-from-cairo/',wait_until='domcontentloaded');p.wait_for_selector('.safirGuideTrip247');guide=p.locator('.safirGuideTrip247 .guideTripPhoto247 img').first;guide.scroll_into_view_if_needed();g=inspect(guide)
   p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('[data-dx-card] .dxArt235');dom=p.locator('[data-dx-card] .dxVisual190>img').first;dom.scroll_into_view_if_needed();d=inspect(dom)
   p.evaluate("()=>{for(const c of document.querySelectorAll('[data-archive-card]'))for(let n=c.parentElement;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true}")
   arc=p.locator('[data-archive-card] .domPicture37 img').first;arc.scroll_into_view_if_needed();ar=inspect(arc)
   p.goto(m.U+'hotels/makkah/snood-al-rayyan/',wait_until='domcontentloaded');p.wait_for_selector('#list .program-card .hotelTripImage235',state='attached');hotel=p.locator('#list .program-card .hotelTripImage235').first;h=inspect(hotel);hotel.scroll_into_view_if_needed()
   assert not errs,errs
   records.append(dict(width=w,dark=dark,alpha=alpha,sample=select,actual=actual,guide=g,domestic=d,archive=ar,hotel=h))
   print(w,dark,alpha,'3 aspects + guide/domestic/archive/hotel actual contain PASS',flush=True);c.close()
 b.close()
if a.out:Path(a.out).write_text(json.dumps(records,ensure_ascii=False,indent=2))
