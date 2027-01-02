"""R335: actual loaded CSS, exact R334 baseline, synthetic guest fixtures; no writes."""
import sys,importlib.util,json,argparse,tempfile,subprocess
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--artifacts');args=parser.parse_args()
DIR=Path(args.artifacts) if args.artifacts else Path(tempfile.mkdtemp(prefix='safir335-'));DIR.mkdir(parents=True,exist_ok=True)
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
s=importlib.util.spec_from_file_location('fixture',str(ROOT/'tools/safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
old={n:subprocess.check_output(['git','show','d86f270403b5d9b70cd103ceeb3789622875b77b:umrah-catalogue/web-r1/'+n],cwd=ROOT) for n in ['index.html','site-live.json','desktop-ticket332.css']}
def setup(c,before):
 def route(r):
  name=urlsplit(r.request.url).path.split('/web-r1/',1)[-1] or 'index.html'
  if before and urlsplit(r.request.url).hostname=='safiralharamain.com' and name in old:return r.fulfill(body=old[name],content_type={'index.html':'text/html; charset=utf-8','site-live.json':'application/json','desktop-ticket332.css':'text/css; charset=utf-8'}[name])
  return m.route(r)
 c.route('**/*',route)
def load(p,trip):
 p.goto(m.U+'?trip='+trip,wait_until='domcontentloaded',timeout=60000);p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('.safirDetailArt237 h1');p.evaluate('document.fonts.ready')
def metrics(p):
 return p.evaluate("""()=>{const q=s=>document.querySelector(s),r=s=>q(s)?.getBoundingClientRect(),hero=r('.safirUnifiedDetail238'),art=r('.safirDetailArt237 .shopArtwork110'),t=r('.safirDetailArt237 h1'),price=r('.safirDetailArt237 .safirPricePanel294'),nav=r('#page>nav'),travel=r('#page>.safirFold235:has([aria-label="ملخص الرحلة"])'),hotel=r('#page>.safirDetailBody238'),im=q('.safirDetailArt237 .safirCardPhoto234 img'),tool=r('.safirDetailArt237 .safirTools235'),cs=getComputedStyle(im);return {width:innerWidth,build:q('meta[name=safir-site-build]').content,theme:document.documentElement.dataset.safirTheme218,overflow:document.documentElement.scrollWidth-innerWidth,hero:hero.height,heroWidth:hero.width,navTop:nav.top,travelTop:travel.top,hotelTop:hotel.top,price: q('[data-detail-price219]').textContent,room:q('[data-detail-room219]').textContent,priceTop:price.top-hero.top,priceColor:getComputedStyle(q('[data-detail-price219]')).color,priceBg:getComputedStyle(q('.safirDetailArt237 .safirPricePanel294')).backgroundImage,photoFit:cs.objectFit,photoTransform:cs.transform,natural:[im.naturalWidth,im.naturalHeight],priceInside:price.bottom<=art.bottom+1&&price.top>=t.bottom-1,toolSeparate:tool.top>=art.bottom-1,priceEvidence:!!q('[data-price-evidence230]'),title:q('.safirDetailArt237 h1').textContent,travelWidth:travel.width,hotelWidth:hotel.width}}""")
def edit(p,sel,v):
 p.locator(sel).evaluate('(e,v)=>{e.value=String(v);e.dispatchEvent(new Event("change",{bubbles:true}))}',v)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (1280,1440,390):
  for before in (True,False):
   c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');setup(c,before);p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));load(p,'alex415_101_0');p.wait_for_function("()=>document.querySelector('.safirDetailArt237 .safirCardPhoto234 img')?.naturalWidth>0")
   x=metrics(p);x['before']=before;x['errors']=errs;assert '42,500' in x['price'] and x['overflow']==0 and not errs,x
   if not before:
    if w>=1280:assert abs(x['travelTop']-x['hotelTop'])<3 and x['photoFit']=='contain' and x['photoTransform']=='none' and x['priceInside'] and x['toolSeparate'] and x['priceEvidence'],x
    p.screenshot(path=str(DIR/f'detail-{w}-light.png'))
    p.get_by_role('button',name='المواعيد والمسار',exact=True).click();assert p.locator('#page details:has([aria-label="ملخص الرحلة"])').first.evaluate('e=>e.open')
    p.get_by_role('button',name='السعر وإيه اللي شامل',exact=True).click();p.locator('#detailCostReview171').wait_for(state='visible')
    if w>=1280:
     expand=p.evaluate("()=>{const t=document.querySelector('#detailCostReview171'),h=document.querySelector('.webHeaderInnerR2');return {top:t.getBoundingClientRect().top,head:h.getBoundingClientRect().bottom,cols:getComputedStyle(t).gridTemplateColumns.split(' ').length,bodyWidth:document.querySelector('.safirDetailBody238').getBoundingClientRect().width,overflow:document.documentElement.scrollWidth-innerWidth}}")
     assert expand['top']>=expand['head']-1 and expand['cols']==3 and expand['bodyWidth']>=x['heroWidth']-2 and expand['overflow']==0,expand
     x['expandedCost']=expand;p.screenshot(path=str(DIR/f'detail-{w}-below.png'))
    assert p.locator('.safirDetailArtCaption237 a').get_attribute('href')
    # actual room nav click, not simply a direct state mutation
    p.get_by_role('button',name='الغرف وعدد المسافرين',exact=True).click();p.locator('#trip72Adults').wait_for(state='visible')
    edit(p,'#trip72Adults',2);edit(p,'#trip72Room',2)
    st=p.evaluate("()=>({s:trip72State(activeBooking112(detail)),f:trip81Family(activeBooking112(detail),trip72State(activeBooking112(detail)))})")
    assert st['s']['a']==2 and st['s']['r']==2 and st['f']['adult']==103000 and '51,500' in p.locator('[data-detail-price219]').inner_text(),st
    p.locator('.tripSummaryBook219').click();p.locator('#bookingOverlay112 .bookingFamily126').wait_for(state='visible');t=p.locator('#bookingOverlay112 .bookingFamily126').inner_text();assert '103,000' in t and 'ثنائي' in t,t
    p.locator('#bookingOverlay112 button[aria-label="إغلاق"]').click();assert p.locator('#bookingOverlay112').count()==0
    for a,key in [('favorite','fav'),('compare','pair')]:
     sel='.safirDetailArt237 [data-action-icon220='+a+']'
     was=p.evaluate(key+".includes('alex415_101_0')");p.locator(sel).click();assert p.evaluate(key+".includes('alex415_101_0')")!=was;p.locator(sel).click();assert p.evaluate(key+".includes('alex415_101_0')")==was
    if w==1440:
     p.locator('.safirDetailArt237 [data-action-icon220=share]').click();d=p.locator('dialog.programShare129');d.wait_for(state='visible');p.wait_for_function("()=>document.querySelector('.programShare129 .compare71Images img')?.naturalWidth>0",timeout=30000);assert '368' in d.get_by_role('textbox',name='معاينة الكابشن والرابط').input_value();d.get_by_role('button',name='إغلاق ×').click();x['sharePreview']=True
    p.locator('.safirDetailArt237 [data-action-icon220=comment]').click();p.wait_for_selector('[data-comments199="trip_alex415_101_0"]',timeout=10000)
    # no network call for customer contact or submission.
    x['bookingPreview']=True;x['roomTotal']=st['f']['adult'];x['actions']=True
    assert not errs,errs
   out.append(x);print(json.dumps(x,ensure_ascii=False),file=sys.stderr,flush=True);c.close()
 # dark mode: existing preference, not synthetic color override; installment adult, child/infant validation and preview.
 for w in (1440,390):
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.add_init_script("localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:true}))");setup(c,False);p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));load(p,'asl1448_13_jan21');p.wait_for_function("()=>document.querySelector('.safirDetailArt237 .safirCardPhoto234 img')?.naturalWidth>0");x=metrics(p);assert x['theme']=='dark' and '45,000' in x['price'] and x['overflow']==0 and not errs,x
  if w>=1280:
   logo=p.locator('.webBrandR2>.refBrandFull332');x['logoBg']=logo.evaluate('e=>getComputedStyle(e).backgroundColor');assert x['logoBg']=='rgb(255, 240, 219)',x
  p.screenshot(path=str(DIR/f'detail-{w}-dark.png'));p.get_by_role('button',name='الغرف وعدد المسافرين',exact=True).click();p.locator('#trip72Adults').wait_for(state='visible');edit(p,'#trip72Adults',5);edit(p,'#trip72Pay','installment');st=p.evaluate("()=>{let o=activeBooking112(detail),s=trip72State(o);return {s,f:trip81Family(o,s)}}");assert st['f']['adult']==225000 and st['s']['pay']=='installment',st
  edit(p,'[data-family81=c]',1);edit(p,'[data-family81=ca]',7);edit(p,'[data-family81=cb]','no');edit(p,'[data-family81=i]',1);edit(p,'[data-family81=ia]',18)
  st=p.evaluate("()=>{let o=activeBooking112(detail),s=trip72State(o);return {s,f:trip81Family(o,s)}}");assert st['s']['a']==5 and st['s']['ca'][0]==7 and st['s']['ia'][0]==18 and st['f']['adult']==225000,st
  p.locator('.tripSummaryBook219').click();p.locator('#bookingOverlay112 .bookingFamily126').wait_for(state='visible');t=p.locator('#bookingOverlay112 .bookingFamily126').inner_text();assert '225,000' in t and 'تقسيط' in t and 'الرضّع' in t,t
  p.locator('#bookingOverlay112 button[aria-label="إغلاق"]').click();assert not errs,errs
  x['installmentAdult']=st['f']['adult'];x['childInfant']=True;x['inquiryPreview']=True;x['errors']=errs;out.append(x);print(json.dumps(x,ensure_ascii=False),file=sys.stderr,flush=True);c.close()
 b.close()
print(json.dumps(out,ensure_ascii=False,indent=2))
