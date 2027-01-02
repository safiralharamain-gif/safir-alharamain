"""Exercise actual redirected destination, not only the isolated navigation fixture."""
from pathlib import Path
import argparse,sys,importlib.util,json
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);a=ap.parse_args();sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
O='https://safiralharamain.com';out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (1366,1440):
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(O+'/umrah-trips-old.html',wait_until='domcontentloaded');p.wait_for_url(m.U+'?section=programs');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .safirCard235');assert p.evaluate('data().length')==369;print(w,'legacy programs reaches live catalogue',flush=True)
  p.goto(O+'/previous-travel-trips.html',wait_until='domcontentloaded');p.wait_for_url(m.U+'services/travel.html#trips');p.wait_for_selector('[data-archive-card]');assert p.locator('[data-archive-card]').count()>=20;print(w,'legacy previous trips reaches actual archive',flush=True)
  p.goto(O+'/index.html?trip=asl1448_13_jan21&room=0&ask=1',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#bookingOverlay112 [data-review66]');p.locator('#bookingOverlay112 [data-review66]').click();preview=p.locator('#bookingOverlay112 textarea[aria-label="معاينة رسالة واتساب"]');preview.wait_for(state='visible');assert '567' in preview.input_value();assert 'ask=' not in p.url;assert p.locator('#bookingOverlay112 a.bookingText186[href]').first.get_attribute('href').startswith('https://wa.me/201150337383?text=')
  p.locator('#bookingOverlay112 button[aria-label="إغلاق"]').click();p.reload(wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);assert p.locator('#bookingOverlay112').count()==0;print(w,'legacy direct inquiry preview opens once and reload stays detail',flush=True)
  p.goto(O+'/details.html?id=51',wait_until='domcontentloaded');p.wait_for_url(m.U+'services/trip-legacy-51.html');assert p.locator('h1').count()>=1;print(w,'historical record retained',flush=True)
  assert not errors,errors;out.append({'width':w,'cases':4,'status':'PASS'});c.close()
 b.close()
Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2))
