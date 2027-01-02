"""Verify active program CTA geometry and real inquiry entrypoints. No send or reservation."""
import sys,importlib.util,argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);a.add_argument('--baseline',action='store_true');a.add_argument('--out');args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
guides=['hamsa-half-year-qasr-alolayan','umrah-15-days','umrah-from-alexandria','umrah-from-cairo','umrah-installments','umrah-ramadan','umrah-shaaban']
rows=[]
def geometry(box):
 return box.evaluate("""e=>{const all=[...e.querySelectorAll('button,a,summary')].filter(b=>{const r=b.getBoundingClientRect();return r.width>0&&r.height>0});return all.map(b=>{const r=b.getBoundingClientRect();return {text:b.textContent.trim(),top:r.top,left:r.left,right:r.right,w:r.width,h:r.height}})}""")
def pair(a):
 assert len(a)==2 and abs(a[0]['top']-a[1]['top'])<2 and all(x['w']>=44 and x['h']>=43.5 for x in a) and (a[0]['left']>=a[1]['right']-1 or a[1]['left']>=a[0]['right']-1),a
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390,1440]:
  for dark in [False,True]:
   c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route)
   c.add_init_script("try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:"+str(dark).lower()+",large:false,arabic:false}));}catch(_){}")
   p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .safirCard235')
   card=p.locator('#results .safirCard235').first
   v=geometry(card.locator('.safirCardActions235'));pair(v);rows.append(dict(route='catalogue',width=w,dark=dark,ctas=v))
   assert card.locator('.v1QuickGlance218').count()==0
   p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('[data-dx-card] .dx-actions')
   card=p.locator('[data-dx-card]:visible').first;v=geometry(card.locator('.dx-actions'));pair(v);rows.append(dict(route='domestic',width=w,dark=dark,ctas=v))
   p.goto(m.U+'hotels/makkah/snood-al-rayyan/',wait_until='domcontentloaded');p.wait_for_selector('#list .program-card')
   card=p.locator('#list .program-card').first
   if args.baseline:
    v=[geometry(card.locator('.trip-link').first.locator('..'))];rows.append(dict(route='hotel',width=w,dark=dark,ctas=v))
   else:
    v=geometry(card.locator('.hotelTripActions316'));pair(v);rows.append(dict(route='hotel',width=w,dark=dark,ctas=v))
    card.locator('.hotelInquiry122 summary').click();card.locator('textarea').wait_for()
    card.locator('.hotelInquiry122 select').wait_for();p.wait_for_function("()=>document.querySelector('#list .hotelInquiry122[open] select')?.value==='ahmed'")
    assert '201150337383' in card.locator('a[href^="https://wa.me/"]').get_attribute('href');assert card.locator('textarea').input_value()
    assert card.locator('.hotelTripActions316').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2')
    card.locator('.hotelInquiry122 summary').click()
   for s in (guides if w==390 and not dark else ['umrah-from-cairo']):
    p.goto(m.U+'guides/'+s+'/',wait_until='domcontentloaded');p.wait_for_selector('.safirGuideTrip247')
    card=p.locator('.safirGuideTrip247').first
    if args.baseline:
     v=card.locator('.guideTripBody247 > a.guideTripOpen247').all_inner_texts();assert len(v)==1;rows.append(dict(route=s,width=w,dark=dark,ctas=v))
    else:
     v=geometry(card.locator('.guideTripActions316'));pair(v);rows.append(dict(route=s,width=w,dark=dark,ctas=v))
     ident=card.get_attribute('data-id');detail=card.locator('.guideTripActions316 a').first.get_attribute('href');ask=card.locator('.guideTripActions316 a').nth(1).get_attribute('href')
     assert 'trip='+ident in detail and 'ask=' not in detail and 'trip='+ident in ask and 'ask=1' in ask
     card.locator('.guideTripActions316 a').nth(1).click()
     p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#bookingOverlay112')
     assert p.evaluate('(id)=>booking112?.id===id&&detail===id&&booking112.room===0',ident)
     assert 'ask=1' not in p.url
     assert p.locator('.bookingSheet112').is_visible()
     p.locator('#bookingOverlay112 button[aria-label="إغلاق"]').click();p.wait_for_selector('#bookingOverlay112',state='detached')
     p.reload(wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);assert not p.locator('#bookingOverlay112').count()
   assert not err,err
   print(w,dark,'CTA route checks PASS',flush=True);c.close()
 b.close()
if args.out:Path(args.out).write_text(json.dumps(rows,ensure_ascii=False,indent=2))
print('PASS',len(rows),'route/width/theme combinations',flush=True)
