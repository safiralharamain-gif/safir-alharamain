import sys,importlib.util,json,argparse
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','search']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':844},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#query234')
  p.locator('#airport234').evaluate("(e)=>{e.value='برج العرب';e.dispatchEvent(new Event('change',{bubbles:true}))}")
  p.locator('#search234 > .searchButtons234 button[type=submit]').click()
  p.wait_for_function("airport==='برج العرب'&&filteredOffers100().length>10")
  p.evaluate("sortMode='date';showResults()")
  p.locator('#showMore127').click()
  card=p.locator('#results .safirCard235').nth(8);card.scroll_into_view_if_needed()
  p.wait_for_timeout(300)
  state=lambda:p.evaluate("""()=>({airport,sortMode,shopPage110,group180,room,q,scroll:scrollY,v:$('viewport').scrollTop,ids:filteredOffers100().map(o=>o.id),resultsTop:document.querySelector('#results')?.getBoundingClientRect().top})""")
  before=state();id=card.get_attribute('data-offer234');card.get_by_role('button',name='باقي التفاصيل').click()
  p.wait_for_function("active==='details'")
  p.evaluate("goBack()");p.wait_for_function("active==='home'");p.wait_for_timeout(500)
  after=state();assert before['ids']==after['ids'] and all(before[k]==after[k] for k in ['airport','sortMode','shopPage110','room','q']) and abs(before['scroll']-after['scroll'])<=2,(before,after);print(w,'page back',id,{k:v for k,v in before.items() if k!='ids'},{k:v for k,v in after.items() if k!='ids'},'same ids',before['ids']==after['ids'],flush=True)
  # Browser back, not just on-site.
  card=p.locator('#results .safirCard235').nth(8);card.scroll_into_view_if_needed();p.wait_for_timeout(250);before=state();card.get_by_role('button',name='باقي التفاصيل').click();p.wait_for_function("active==='details'")
  p.go_back();p.wait_for_function("active==='home'");p.wait_for_timeout(500);after=state()
  assert before['ids']==after['ids'] and all(before[k]==after[k] for k in ['airport','sortMode','shopPage110','room','q']) and abs(before['scroll']-after['scroll'])<=2,(before,after)
  print(w,'browser back',{k:v for k,v in before.items() if k!='ids'},{k:v for k,v in after.items() if k!='ids'},'same ids',before['ids']==after['ids'],flush=True)
  c.close()
 b.close()
