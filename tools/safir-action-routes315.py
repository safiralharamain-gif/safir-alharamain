"""Inspect actual hotel-search, company, whole-catalogue, and all seven guide action paths."""
import sys,importlib.util,argparse,json
from pathlib import Path
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--screenshots');a=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
guides=['hamsa-half-year-qasr-alolayan','umrah-15-days','umrah-from-alexandria','umrah-from-cairo','umrah-installments','umrah-ramadan','umrah-shaaban']
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
  p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .safirCard235')
  v=p.evaluate("""()=>{const all=data(),t=document.createElement('template');t.innerHTML=all.map(o=>SafirCompactCard235(o,0)).join('');const cards=[...t.content.querySelectorAll('.safirCard235')];const svg=k=>window.SafirActionIcon315(k);const bad=cards.filter(c=>['favorite','compare','comment','share'].some((k,i)=>{const b=c.querySelector('[data-action-icon220='+k+']');return !b||b.querySelector('svg')?.outerHTML!==svg(k).replace(/\\/>/g,'>')&&b.querySelector('svg')?.innerHTML!==(()=>{const t=document.createElement('template');t.innerHTML=svg(k);return t.content.firstChild.innerHTML})()||b.querySelector('span')?.textContent!==['احفظ','قارن','علّق','ابعته'][i]})).map(c=>c.dataset.offer234);return {count:cards.length,bad}}""")
  assert v['count']==369 and not v['bad'],v
  if a.screenshots:
   card=p.locator('#results .safirCard235').first;card.scroll_into_view_if_needed();card.locator('.safirCardPhoto234 img').evaluate('async e=>{e.loading="eager";await e.decode()}');card.screenshot(path=str(Path(a.screenshots)/f'card315-{w}.png'))
  p.locator('#query234').fill('سنود الريان');p.locator('#directSearch305 button').click();p.wait_for_function("q==='سنود الريان'&&window.filteredOffers100().length===8")
  p.wait_for_selector('#results .safirCard235');assert p.locator('#results [data-action-icon220=compare] svg g[transform]').count()>0
  assert p.locator('#results [data-action-icon220=compare] .safirActionLabel220').first.inner_text()=='قارن'
  p.evaluate("homeReset109();go('home')");p.wait_for_selector('#query234')
  p.locator('#query234').fill('بافلي');p.locator('#directSearch305 button').click();p.wait_for_function("q==='بافلي'&&window.filteredOffers100().length>0")
  p.wait_for_selector('#results .safirCard235');assert p.locator('#results [data-action-icon220=compare] svg g[transform]').count()>0
  p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('[data-dx-card] .dxArtActions235')
  if a.screenshots:p.locator('[data-dx-card]:visible').first.screenshot(path=str(Path(a.screenshots)/f'domestic315-{w}.png'))
  assert p.locator('[data-dx-card] .dxArtActions235 [data-cmp] svg g[transform]').count()==p.locator('[data-dx-card]').count()
  for s in guides:
   p.goto(m.U+'guides/'+s+'/',wait_until='domcontentloaded');p.wait_for_selector('.safirGuideTrip247')
   assert p.locator('.guideTripShare247').first.evaluate("""b=>{const t=document.createElement('template');t.innerHTML=window.SafirActionIcon315('share');return b.querySelector('svg').outerHTML===t.content.firstChild.outerHTML&&b.textContent.trim()==='ابعته'}"""),s
  assert not err,err
  print(w,'369 cards, hotel search 8, company search, domestic and 7 guides PASS',flush=True);c.close()
 b.close()
