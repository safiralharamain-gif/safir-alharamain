"""Desktop main catalogue request-count and async double-click regression.
No actual download, print, clipboard write, WhatsApp or external send.
"""
import sys,importlib.util,json,argparse
from pathlib import Path
from urllib.parse import urlsplit
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);p.add_argument('--before',action='store_true');a=p.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','share']
s=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [1366,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);page=c.new_page();errors=[];reqs=[]
  page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:reqs.append(urlsplit(r.url).path))
  page.add_init_script(r"""window.fixtureCounts329={downloads:0,copies:0};window.fixtureResolvers329=[];const original=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download){window.fixtureCounts329.downloads++;return}if(/wa\.me/.test(this.href))throw Error('unexpected WA');return original.call(this)};Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>{window.fixtureCounts329.copies++;return new Promise(resolve=>window.fixtureResolvers329.push(resolve))}}});""")
  page.goto(m.U+'?section=programs',wait_until='domcontentloaded');page.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  page.wait_for_selector('#query234')
  count=lambda:sum(x.endswith('/data.js') for x in reqs)
  assert count()==1,reqs
  for t in ('سنود الريان','بافلي','٣٦٨'):
   page.locator('#query234').fill(t);page.locator('#query234').press('Enter')
   page.wait_for_timeout(160)
  # Search exact number may open detail; reset for filtering and compare.
  page.evaluate("go('home')");page.wait_for_selector('#search234')
  page.locator('#query234').fill('');page.locator('#airport234').evaluate("(e)=>{e.value='برج العرب';e.dispatchEvent(new Event('change',{bubbles:true}))}")
  page.locator('#search234 > .searchButtons234 button[type=submit]').click();page.wait_for_function("airport==='برج العرب'&&filteredOffers100().length>0")
  page.evaluate("sortMode='date';showResults()");card=page.locator('#results .safirCard235').first
  card_id=card.get_attribute('data-offer234')
  for action in ['favorite','compare','compare','favorite']:
   page.locator(f'[data-offer234="{card_id}"] [data-action-icon220={action}]').first.click()
  card=page.locator(f'[data-offer234="{card_id}"]').first;card.get_by_role('button',name='باقي التفاصيل').click();page.wait_for_function("active==='details'")
  page.evaluate("goBack()");page.wait_for_function("active==='home'")
  assert count()==1,(w,count(),reqs)
  page.evaluate("go('details','asl1448_13_jan21')");page.wait_for_function("active==='details'&&detail==='asl1448_13_jan21'")
  page.locator('.safirDetailArt237 [data-action-icon220=share]').click();d=page.locator('dialog.programShare129');d.wait_for(timeout=20000)
  share=d.get_by_role('button',name='احفظ الصورة وانسخ الكابشن',exact=True);page.wait_for_function("()=>Array.from(document.querySelectorAll('.programShare129 button')).some(e=>e.textContent==='احفظ الصورة وانسخ الكابشن'&&!e.disabled)",timeout=45000)
  share.evaluate("e=>{e.click();e.click()}")
  page.wait_for_function('()=>fixtureCounts329.copies>=1');before=page.evaluate("({...fixtureCounts329})")
  disabled=share.is_disabled()
  page.evaluate("fixtureResolvers329.splice(0).forEach(f=>f())");page.wait_for_timeout(350)
  if a.before:assert before=={'downloads':2,'copies':2} and not disabled,before
  else:assert before=={'downloads':1,'copies':1} and disabled and not share.is_disabled(),(before,disabled,share.is_disabled())
  d.get_by_role('button',name='إغلاق ×').click()
  page.evaluate("fixtureCounts329={downloads:0,copies:0};trip72Inquiry('asl1448_13_jan21')")
  manual=page.locator('#bookingOverlay112 .bookingPhotoManual126').first;manual.wait_for(state='visible',timeout=45000)
  manual.evaluate("e=>{e.click();e.click()}")
  page.wait_for_function('()=>fixtureCounts329.copies>=1');book=page.evaluate("({...fixtureCounts329})");book_disabled=manual.is_disabled()
  page.evaluate("fixtureResolvers329.splice(0).forEach(f=>f())");page.wait_for_timeout(350)
  if a.before:assert book['downloads']==2 and book['copies']==2 and not book_disabled,book
  else:assert book['downloads']==1 and book['copies']==1 and book_disabled and not manual.is_disabled(),book
  assert count()==1 and not errors,(count(),errors)
  out.append({'width':w,'catalogFetches':count(),'searchCount':3,'filterSortFavCompareDetailBack':True,'program':before,'programDisabled':disabled,'inquiry':book,'inquiryDisabled':book_disabled})
  c.close()
 b.close()
print(json.dumps(out,ensure_ascii=False,indent=2))
