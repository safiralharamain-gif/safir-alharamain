"""Verify invisible guest panels no longer reserve space; real account states and automatic hero remain intact."""
import sys,importlib.util,argparse
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page()
  for route in ['services/travel.html','services/hajj.html','services/flights.html','services/transport.html','services/visa.html','services/hotels.html','services/store.html']:
   p.goto(m.U+route,wait_until='domcontentloaded');p.wait_for_timeout(250)
   panel=p.locator('body>.personal63')
   if not panel.count():print(w,route,'no wrapper',flush=True);continue
   state=panel.evaluate('''e=>({h:e.getBoundingClientRect().height,extras:[...e.children].filter(x=>!x.matches('.personal63-row,.personal63-edit,.personal63-trust')).map(x=>x.className),name:!!document.querySelector('.personal63-namePref:not([hidden])'),signed:document.documentElement.classList.contains('safirAccountSigned233')})''')
   if not state['extras'] and not state['name'] and not state['signed']:assert state['h']==0,(route,state)
   if route=='services/travel.html':
    assert state['h']==0,state
    assert panel.evaluate('''e=>{const root=document.documentElement;root.classList.add('safirAccountSigned233');const visible=getComputedStyle(e).display!=='none';root.classList.remove('safirAccountSigned233');return visible}''')
    assert panel.evaluate('''e=>{const x=e.querySelector('.personal63-namePref');x.hidden=false;const visible=getComputedStyle(e).display!=='none';x.hidden=true;return visible}''')
    assert panel.evaluate('''e=>{const x=e.querySelector('.personal63-edit');x.hidden=false;const visible=getComputedStyle(e).display!=='none';x.hidden=true;return visible}''')
    assert panel.evaluate('''e=>{const x=document.createElement('aside');e.append(x);const visible=getComputedStyle(e).display!=='none';x.remove();return visible}''')
   print(w,route,state,'PASS',flush=True)
   desired={'services/flights.html':'flight-booking-','services/transport.html':'bus-','services/visa.html':'visa-'}
   if route in desired:
    p.wait_for_function("document.querySelector('.sf234Frame .sf238Photo')?.naturalWidth>0")
    photo=p.locator('.sf234Frame .sf238Photo').evaluate('e=>({src:e.currentSrc,fit:getComputedStyle(e).objectFit})')
    assert desired[route] in photo['src'] and photo['fit']=='contain',(route,photo)
    print(w,route,'clean full-photo asset PASS',photo,flush=True)
   if route=='services/travel.html':
    assert p.locator('.sf234Frame:visible').count()==1
    assert not p.locator('.sf238OldTravel:visible').count()

  c.close()
 for reduced in ('no-preference','reduce'):
  c=b.new_context(viewport={'width':390,'height':900},device_scale_factor=2,service_workers='block',reduced_motion=reduced);c.route('**/*',m.route);p=c.new_page();p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('.sf234Frame')
  assert not p.locator('.sf235MotionControl').count()
  assert not p.locator('#it121-home-count').count() and 'جولة في المميزات' not in p.locator('body').inner_text() and 'أقرب موعد سفر' not in p.locator('body').inner_text()
  initial=p.locator('.sf234Frame .sf234Phrase').inner_text()
  photo=p.locator('.sf234Frame img.sf238Photo').first
  p.wait_for_function("document.querySelector('.sf234Frame img.sf238Photo')?.naturalWidth>0")
  v=photo.evaluate('e=>({src:e.currentSrc,fit:getComputedStyle(e).objectFit,w:e.naturalWidth,h:e.naturalHeight})')
  assert 'hero31/' in v['src'] and v['fit']=='contain' and v['w']>0,v
  if reduced=='no-preference':p.wait_for_function('(t)=>document.querySelector(".sf234Frame .sf234Phrase")?.textContent!==t',arg=initial,timeout=12000)
  else:p.wait_for_timeout(4600);assert p.locator('.sf234Frame .sf234Phrase').inner_text()==initial
  p.goto(m.U+'?trip=asl1448_13_jan21',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#it121-detail-count');assert p.locator('#it121-timeline').count()==1
  print(reduced,'hero motion; no nearest module, detail countdown/timeline preserved PASS',v,flush=True);c.close()
 b.close()
