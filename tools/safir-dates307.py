"""Read-only fixture test of existing written departure/return dates."""
import sys,importlib.util,argparse
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','search']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':844},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  x=p.evaluate("""()=>{const rows=['beh2297_101_0','beh2297_101_1','branch525_107_0','asl1448_13_jan21','asl1448_01'].map(id=>{const o=data().find(v=>v.id===id);return {id,d:DurationPrice119.dates(o),duration:DurationPrice119.duration(o),itinerary:Itinerary121.itinerary(o),caption:travelDate116(o),booking:bookingDetails114(o,0).filter(x=>/العودة|مراجعة المواعيد/.test(x)),missing:UmrahComparison103.missing(o,0)}});return {rows,all:data().length,airportUnclassified:data().filter(o=>airportClass77(o.airport)==='المطار يحتاج تحقق').length}}""")
  print(w,x,flush=True)
  for o in x['rows'][:2]:
   assert o['d']['end']=='2027-02-16' and o['d']['source']=='period' and o['duration']==15
   assert o['itinerary']['end']=='2027-02-16',o['itinerary']
   assert '16 فبراير 2027' in o['caption'] and any('2027-02-16' in t for t in o['booking'])
   assert 'ما تاريخ العودة النهائي؟' not in o['missing']
  silver=x['rows'][2];assert silver['duration'] is None and '11 يوم' in ' '.join(silver['booking']) and any('التعارض' in t for t in silver['missing'])
  for o in x['rows'][3:]:assert not o['d']['end'] and not o['itinerary']['end']
  p.evaluate("go('details','beh2297_101_0')");p.wait_for_selector('.safirDetailArt237')
  assert '16 فبراير 2027' in p.evaluate("travelDate116(activeBooking112(detail))")
  assert not errors,errors
  print(w,'PASS two written range returns in trip/inquiry/share/itinerary, contradictory Silver kept unranked, no inferred dates.',flush=True)
  c.close()
 b.close()
