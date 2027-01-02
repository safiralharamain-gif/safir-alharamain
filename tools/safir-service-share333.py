"""Regression: public service/archive share, no actual copy/share/download/network to third parties."""
import sys,importlib.util,json,argparse
from pathlib import Path
from urllib.parse import urlsplit
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);p.add_argument('--before',action='store_true');a=p.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','share']
s=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
pages=sorted(x.name for x in (m.P/'umrah-catalogue/web-r1/services').glob('*.html') if 'service-share218.js?' in x.read_text())
pages=[p for p in pages if p in ["hajj.html","travel.html","hotels.html","store.html","haramain-guide.html"]]; assert len(pages)==5,pages
sample=pages
results=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (1366,1440):
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route)
  for name in (sample if a.before or w==1440 else pages):
   page=c.new_page();req=[];errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:req.append(r.url))
   page.add_init_script(r"""window.test331={s:0,c:0,d:0,sp:[],cp:[],sr:[],cr:[]};
    Object.defineProperty(navigator,'canShare',{configurable:true,value:v=>!!v.files?.length});
    Object.defineProperty(navigator,'share',{configurable:true,value:v=>{test331.s++;test331.sp.push({text:v.text,files:v.files.map(f=>({name:f.name,type:f.type,size:f.size}))});return new Promise((resolve,reject)=>test331.sr.push({resolve,reject}))}});
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:v=>{test331.c++;test331.cp.push(v);return new Promise((resolve,reject)=>test331.cr.push({resolve,reject}))}}});
    const orig=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download){test331.d++;return}if(/wa\.me/.test(this.href))throw Error('unexpected WhatsApp');return orig.call(this)};""")
   url=m.U+'services/'+name;page.goto(url,wait_until='domcontentloaded',timeout=60000);button=page.locator('.safirPublicShare218 button');button.wait_for(timeout=15000);assert button.count()==1
   button.click();d=page.locator('dialog.safirPublicShareDialog218');d.wait_for(state='visible');share=d.get_by_role('button',name='شارك الصورة والرابط',exact=True);share.wait_for(state='visible',timeout=20000);copy=d.get_by_role('button',name='انسخ النص والرابط',exact=True);save=d.get_by_role('button',name='احفظ الصورة',exact=True);close=d.get_by_role('button',name='إغلاق',exact=True)
   share.evaluate("e=>{e.click();e.click()}");sc=page.evaluate('()=>test331.s');sd=share.is_disabled()
   payload=page.evaluate('()=>test331.sp[0]');assert payload['text'].endswith(url) and len(payload['files'])==1 and payload['files'][0]['type']=='image/jpeg' and payload['files'][0]['size']>1000,(name,payload)
   if a.before:assert sc==2 and not sd,(name,sc,sd)
   else:
    assert sc==1 and sd and copy.is_disabled() and save.is_disabled() and not close.is_disabled(),(name,sc,sd)
    copy.evaluate('e=>e.click()');save.evaluate('e=>e.click()');assert page.evaluate('()=>test331.c===0&&test331.d===0')
   # The cancellation branch must release the lock, allowing a deliberate retry.
   page.evaluate("()=>test331.sr.splice(0).forEach(x=>x.reject(new DOMException('cancel','AbortError')))");page.wait_for_timeout(60)
   assert not share.is_disabled() and not copy.is_disabled()
   copy.evaluate("e=>{e.click();e.click()}");cc=page.evaluate('()=>test331.c');cd=copy.is_disabled()
   if a.before:assert cc==2 and not cd,(name,cc,cd)
   else:assert cc==1 and cd and share.is_disabled(),(name,cc,cd)
   assert page.evaluate('()=>test331.cp.every(t=>t===test331.sp[0].text)')
   page.evaluate("()=>test331.cr.splice(0).forEach(x=>x.resolve())");page.wait_for_timeout(60);assert not copy.is_disabled() and not save.is_disabled()
   fetches=[x for x in req if urlsplit(x).path.endswith('/service-share218.js')]
   if not a.before:
    assert len(fetches)==1,(name,fetches)
    # A second deliberate share is allowed. Close the dialog while pending; old completion must not affect new preview.
    share.evaluate('e=>e.click()');assert page.evaluate('()=>test331.s')==2
    close.click();d.wait_for(state='detached');button.click();d.wait_for(state='visible');share.wait_for(state='visible',timeout=20000);assert not share.is_disabled()
    page.evaluate("()=>test331.sr.splice(0).forEach(x=>x.resolve())");page.wait_for_timeout(50)
    assert 'الصورة جاهزة' in d.locator('.safirPublicShareStatus218').inner_text(),name
    close.click()
   assert not errors,(name,errors)
   result={'width':w,'page':name,'shareCalls':sc,'copyCalls':cc,'shareDisabled':sd,'copyDisabled':cd,'moduleRequests':len(fetches),'jpeg':payload['files'][0]['size']}
   results.append(result);print(json.dumps(result,ensure_ascii=False),file=sys.stderr,flush=True);page.close()
  c.close()
 b.close()
print(json.dumps(results,ensure_ascii=False,indent=2))
