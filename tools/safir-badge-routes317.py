"""Guide badges and base-renderer fallback use genuine status data; no writes."""
import sys,importlib.util,argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
raw=(m.P/'umrah-catalogue/web-r1/data.js').read_text();feed=json.JSONDecoder().raw_decode(raw[raw.index('{'):])[0];flags={o['id']:o.get('installments') is True for o in feed['offers']}
guides=['hamsa-half-year-qasr-alolayan','umrah-15-days','umrah-from-alexandria','umrah-from-cairo','umrah-installments','umrah-ramadan','umrah-shaaban']
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
  total=0
  for s in guides:
   p.goto(m.U+'guides/'+s+'/',wait_until='domcontentloaded');p.wait_for_selector('.safirGuideTrip247')
   v=p.evaluate("""flags=>{const cards=[...document.querySelectorAll('.safirGuideTrip247')];return {count:cards.length,bad:cards.filter(c=>{return !Object.hasOwn(flags,c.dataset.id)||Boolean(c.querySelector('.guideTripInstallment247'))!==flags[c.dataset.id]||c.querySelectorAll('.guideTripInstallment247,.safirDiscountRibbon237,[data-program-ribbon195]').length>2}).map(c=>c.dataset.id)}}""",flags)
   assert v['count'] and not v['bad'],v;total+=v['count']
  assert not err,err;print(w,'guide cards',total,'verified installment labels / max two PASS',flush=True);c.close()
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce')
  def fallback(r):
   if '/perf251-card-layout.js?' in r.request.url:
    f=m.P/'umrah-catalogue/web-r1/perf251-card-layout.js';raw=f.read_text();source=(m.P/'umrah-catalogue/web-r1/cards234.js').read_text();assert raw.count(source)==1
    return r.fulfill(body=raw.replace(source,'/* fixture: optional enhanced cards unavailable */'),content_type='application/javascript')
   return m.route(r)
  c.route('**/*',fallback);p=c.new_page();p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .shopTrip110')
  v=p.evaluate("""()=>{const all=data(),t=document.createElement('template');let bad=[],max=0;for(const o of all){t.innerHTML=card(o);const c=t.content,tag=c.querySelectorAll('.program195Ribbon,.shopMeta110 .pill').length;max=Math.max(max,tag);if(tag>2||Boolean(c.querySelector('.safirInstallmentInfo317'))!==(o.installments===true))bad.push(o.id)}return {count:all.length,max,bad}}""")
  assert v['count']==369 and v['max']<=2 and not v['bad'],v;print(w,'fallback all 369 / max two and plain installment terms PASS',flush=True);c.close()
 b.close()
