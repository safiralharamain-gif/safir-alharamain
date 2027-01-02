"""Check invalid/duplicate explicit-inquiry parameters and fallback row; no network writes."""
import sys,importlib.util,argparse,json
from pathlib import Path
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);args=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  for q in ['trip=alex415_101_0','trip=alex415_101_0&ask=0','trip=alex415_101_0&ask=1&ask=1','trip=alex415_101_0&trip=asl1448_13_jan21&ask=1','trip=no_such_program_316&ask=1','trip=alex415_101_0&catalog=1&ask=1']:
   p.goto(m.U+'?'+q,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_timeout(150)
   assert p.evaluate('()=>!booking112&&!document.querySelector("#bookingOverlay112")'),q
  p.goto(m.U+'?trip=alex415_101_0&ask=1&room=0',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#bookingOverlay112');x=p.evaluate('()=>({id:booking112.id,room:booking112.room,number:booking112.number})');assert x['id']=='alex415_101_0' and x['room']==0 and x['number']=='+201150337383',x
  p.locator('#bookingOverlay112 button[aria-label="إغلاق"]').click();assert not p.locator('#bookingOverlay112').count()
  assert not errs,errs
  print(w,'six non-inquiry/invalid cases and one explicit existing owner preview PASS',flush=True);c.close()
 # Actual fallback renderer under simulated missing enhancement only, not an application mutation.
 for w in [320,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce')
  def fallback(r):
   if '/perf251-card-layout.js?' in r.request.url:
    f=m.P/'umrah-catalogue/web-r1/perf251-card-layout.js';raw=f.read_text();source=(m.P/'umrah-catalogue/web-r1/cards234.js').read_text();assert raw.count(source)==1
    return r.fulfill(body=raw.replace(source,'/* fixture: optional enhanced cards unavailable */'),content_type='application/javascript')
   return m.route(r)
  c.route('**/*',fallback);p=c.new_page();p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  card=p.locator('#results .shopTrip110').first;card.wait_for();assert not card.locator('.v1QuickGlance218').count()
  buttons=card.locator('.safirFallbackActions316 button');assert buttons.all_inner_texts()==['باقي التفاصيل','استفسر'];g=buttons.evaluate_all('(es)=>es.map(e=>{const r=e.getBoundingClientRect();return [r.top,r.width,r.height]})')
  assert abs(g[0][0]-g[1][0])<2 and all(v[1]>=44 and v[2]>=44 for v in g),g
  buttons.nth(1).click();p.wait_for_selector('#bookingOverlay112');p.locator('#bookingOverlay112 button[aria-label="إغلاق"]').click()
  print(w,'fallback CTA works, no quick glance, same row, inquiry opens PASS',flush=True);c.close()
 b.close()
