"""Measure flat text/background contrast with alpha compositing on local Safir page fixtures. Gradient/photo surfaces are counted as skipped, not passed. User theme preference is applied through the real initialization. No real accounts or browser data."""
import sys,importlib.util,json,argparse
from pathlib import Path
from playwright.sync_api import TimeoutError as PWTimeoutError
a=argparse.ArgumentParser();a.add_argument('--chrome',default='../browser273/chrome-headless-shell-linux64/chrome-headless-shell');a.add_argument('--assert-clean',action='store_true');a.add_argument('--short',action='store_true');a.add_argument('--routes',nargs='+');args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
js="""()=>{function rgba(s){const m=s.match(/rgba?\\(([^)]+)\\)/);if(!m)return null;const a=m[1].split(',').map(Number);return a.length===3?[...a,1]:a}function lum(a){return a.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,n,i)=>s+n*[.2126,.7152,.0722][i],0)}function bg(e){let stack=[];for(let n=e;n;n=n.parentElement){const c=getComputedStyle(n),v=rgba(c.backgroundColor);if(c.backgroundImage!=='none')return null;if(v&&v[3]>0)stack.push(v);if(v&&v[3]>=.99)break}let base=[255,255,255,1];for(let v of stack.reverse())base=[...v.slice(0,3).map((x,i)=>x*v[3]+base[i]*(1-v[3])),1];return base}let bad=[],checked=0,skipped=0;for(let e of document.querySelectorAll('body *')){if(e.matches('script,style,svg,path,meta,link,noscript,template,option')||!e.childNodes.length||!e.getBoundingClientRect().width||!Array.from(e.childNodes).some(n=>n.nodeType===3&&n.textContent.trim()))continue;let t=Array.from(e.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join(' ').slice(0,65);if(t.length<2)continue;let s=getComputedStyle(e),a=rgba(s.color),b=bg(e);if(s.visibility!=='visible'||s.display==='none'||e.closest('[hidden], [aria-hidden=true]')||e.offsetWidth===0)continue;if(!a||!b||a[3]<.9){skipped++;continue}checked++;let rate=(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);const big=parseFloat(s.fontSize)>=24||parseFloat(s.fontSize)>=18.66&&Number(s.fontWeight)>=700;if(rate<(big?3:4.5)){let lineage=[];for(let n=e;n&&lineage.length<4;n=n.parentElement)lineage.push(n.tagName+(n.id?'#'+n.id:'')+(typeof n.className==='string'&&n.className?'.'+n.className.trim().replace(/\\s+/g,'.'):''));bad.push({ratio:Math.round(rate*100)/100,text:t,tag:e.tagName,cls:String(e.className).slice(0,100),color:s.color,bg:b.join(','),size:s.fontSize,lineage:lineage.join(' > ')})}}const uniq=new Map;for(let x of bad)uniq.set([x.cls,x.color,x.bg,x.size,x.lineage].join('|'),x);return {checked,skipped,bad:[...uniq.values()].sort((a,b)=>a.ratio-b.ratio).slice(0,30)}}"""
routes=['?section=programs','?trip=asl1448_13_jan21','services/travel.html','services/hajj.html','services/flights.html','services/transport.html','services/visa.html','services/store.html','services/how-we-work.html','services/stay-preview.html','services/faq.html','services/contact.html','services/guides.html','guides/umrah-from-cairo/']
if not args.short:routes+=['services/index.html','services/hotels.html','services/barcode.html','services/gift.html','services/gallery.html','services/archive.html','services/download.html','services/blog.html','services/umrah-enquiry.html','services/privacy.html','services/booking-conditions.html','services/account.html','services/affiliate.html','services/company-login.html']+[str(x.relative_to(m.P/'umrah-catalogue/web-r1').parent)+'/' for x in (m.P/'umrah-catalogue/web-r1/guides').glob('*/index.html') if x.parent.name!='umrah-from-cairo']
if args.routes:routes=args.routes
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  for dark in [False,True]:
   c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route)
   c.add_init_script(script="try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:"+str(dark).lower()+",large:false,arabic:false}));}catch(_){}")
   p=c.new_page()
   for route in routes:
    p.goto(m.U+route,wait_until='domcontentloaded',timeout=60000)
    if route.startswith('?'):p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
    else:
      try:p.wait_for_function("()=>document.documentElement.classList.contains('safirServiceTheme207')||document.body.classList.contains('safirDomestic206')",timeout=3500)
      except PWTimeoutError:pass
    if p.locator('#current-state').count():
     try:p.wait_for_function("()=>document.querySelector('#current-list .safirGuideTrip247')||!/(?:يجري التحقق|بنراجع|بنحمّل)/.test(document.querySelector('#current-state')?.textContent||'')",timeout=12000)
     except PWTimeoutError:print(w,route,'live content wait timed out; static only',flush=True)
    p.wait_for_timeout(160)
    active=p.evaluate("()=>document.documentElement.classList.contains('darkType')||document.body.classList.contains('darkType')||document.documentElement.dataset.safirTheme218==='dark'")
    if active!=dark:
      print(w,route,'dark' if dark else 'light','THEME_UNAVAILABLE',flush=True);out.append(dict(width=w,route=route,dark=dark,checked=0,skipped=0,bad=[],unavailable=True));continue
    x=p.evaluate(js);out.append(dict(width=w,route=route,dark=dark,**x));print(w,route,'dark' if dark else 'light',json.dumps(x,ensure_ascii=False),flush=True)
   c.close()
 b.close()
print('TOTAL',len(out),'checked',sum(x['checked'] for x in out),'skipped',sum(x['skipped'] for x in out),'flagged',sum(len(x['bad']) for x in out),'theme_unavailable',sum(bool(x.get('unavailable')) for x in out),flush=True)
if args.assert_clean:assert not any(x['bad'] for x in out)
