"""Actual Safir action geometry/labels and state, desktop/mobile, day/night. No remote writes."""
import argparse,importlib.util,sys,json
from pathlib import Path
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--baseline',action='store_true');ap.add_argument('--out');a=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
rows=[]
def record(p,selector,route,w,dark,expected=None):
 loc=p.locator(selector).first
 loc.wait_for(timeout=20000)
 v=loc.evaluate("""e=>[...e.querySelectorAll('button')].filter(b=>b.querySelector('svg')).map(b=>{const s=b.querySelector('svg'),l=b.querySelector('.safirActionLabel220,.guideShareLabel311'),r=b.getBoundingClientRect(),t=l?.getBoundingClientRect(),q=s.getBoundingClientRect();return {kind:b.dataset.actionIcon220|| (b.dataset.dxComment293?'comment':'share'),label:l?.textContent.trim(),aria:b.getAttribute('aria-label'),w:r.width,h:r.height,labelW:t?.width,labelH:t?.height,iconW:q.width,iconH:q.height,shape:s.innerHTML,mirror:!!s.querySelector('g[transform="translate(24 0) scale(-1 1)"]'),focus:s.getAttribute('focusable')}})""")
 assert v,(route,w,dark)
 if expected:assert [x['label'] for x in v]==expected,(route,v)
 assert all(x['aria'] and x['labelW']>2 and x['labelH']>2 and x['w']>=43.5 and x['h']>=43.5 for x in v),(route,v)
 if not a.baseline:
  assert all(x['mirror'] for x in v if x['kind']=='compare'),(route,v)
  assert all(x['focus']=='false' for x in v),(route,v)
 rows.append(dict(route=route,width=w,dark=dark,actions=v))
 return v
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390,1440]:
  for dark in [False,True]:
   c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route)
   c.add_init_script("try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:"+str(dark).lower()+",large:false,arabic:false}));}catch(_){}")
   p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .safirCard235')
   expect=['احفظ','قارن','علّق','ابعته']
   record(p,'#results .safirCard235 .safirTools235','catalogue',w,dark,expect)
   card=p.locator('#results .safirCard235').first;ident=card.get_attribute('data-offer234')
   if not a.baseline:
    for k,state in [('favorite','fav'),('compare','pair')]:
     q=p.locator('#results .safirCard235[data-offer234="'+ident+'"] [data-action-icon220='+k+']').first
     q.click();assert p.evaluate('(i)=>'+state+'.includes(i)',ident)
     q.click();assert not p.evaluate('(i)=>'+state+'.includes(i)',ident)
   p.evaluate('(i)=>{fav=[i];go("fav")}',ident);p.wait_for_selector('.safirCard235 .safirTools235')
   record(p,'.safirCard235 .safirTools235','favorites',w,dark,expect)
   p.evaluate('(i)=>SafirCardOpen235(i,0)',ident);p.wait_for_selector('.safirDetailArt237')
   record(p,'.safirDetailArt237 .safirTools235','detail',w,dark,expect)
   p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('[data-dx-card] .dxArtActions235')
   record(p,'[data-dx-card] .dxArtActions235','domestic',w,dark,expect)
   if not a.baseline:
    card=p.locator('[data-dx-card]:not([hidden])').first
    for k in ['[data-fav]','[data-cmp]']:
     q=card.locator(k);before=q.get_attribute('aria-pressed');q.click();assert q.get_attribute('aria-pressed')!=before;q.click();assert q.get_attribute('aria-pressed')==before
   p.goto(m.U+'guides/umrah-from-cairo/',wait_until='domcontentloaded');p.wait_for_selector('.safirGuideTrip247')
   record(p,'.safirGuideTrip247','guide',w,dark,['ابعته'])
   assert not err,err
   print(w,dark,'five routes inspected',flush=True);c.close()
 b.close()
if not a.baseline:
 for k in ['favorite','compare','comment','share']:
  shapes={v['shape'] for r in rows for v in r['actions'] if v['kind']==k}
  assert len(shapes)==1,(k,shapes)
if a.out:Path(a.out).write_text(json.dumps(rows,ensure_ascii=False,indent=2))
print('PASS',len(rows),'route/width/theme combinations',flush=True)
