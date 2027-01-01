import sys,importlib.util,json,time,os,argparse
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument("--chrome",default=os.environ.get("SAFIR_CHROME",""),required=not bool(os.environ.get("SAFIR_CHROME")));parser.add_argument("--width",type=int,default=390);args=parser.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as p:
 b=p.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':args.width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
 def load(path='',label=None):
  pg.goto(m.U+path,wait_until='domcontentloaded',timeout=60000)
  if path.startswith('?') or not path:pg.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  pg.wait_for_function('()=>!!window.SafirAdvisorLaunch296&&!!document.querySelector("#advisor296Launcher")',timeout=15000);pg.wait_for_timeout(350)
  x=pg.evaluate("({context:window.SafirAdvisorLaunch296.context(),visible:!document.getElementById('advisor296Launcher').hidden,loaded:!!window.SafirAdvisorChat296,display:getComputedStyle(document.getElementById('advisor296Launcher')).display})")
  print('PAGE',path,x,flush=True)
  if label:assert x['context']['label']==label,x
  assert not x['loaded'] and x['visible'],x
 def open():
  loc=pg.locator('#advisor296Launcher')
  assert loc.is_visible();loc.click()
  pg.wait_for_selector('#advisor296Chat[open]',timeout=10000)
  assert 'مستشار سفير الحرمين' in pg.locator('#advisor296Heading').inner_text()
 def ask(t):
  form=pg.locator('.advisor296-form');form.locator('textarea').fill(t);form.get_by_role('button',name='ابعته').click();pg.wait_for_function("()=>!document.querySelector('.advisor296-form button')?.disabled",timeout=30000)
  s=pg.locator('.advisor296-assistant').last.inner_text();print('ASK',t,'=>',s,flush=True);return s
 def close():pg.locator('.advisor296-close').click();pg.wait_for_selector('#advisor296Chat[open]',state='hidden')
 load('?section=programs','مستشار العمرة');open()
 s=ask('أنا من إسكندرية ومعايا 50 ألف جنيه للفرد وعاوز عمرة في شعبان')
 st=pg.evaluate("JSON.parse(sessionStorage.getItem('safir-advisor296-guest-tab'))");print('state',st,flush=True)
 assert st['requests']['umrah']['budget']==50000 and st['requests']['umrah']['season']=='شعبان',st
 assert st['general']['province']=='الإسكندرية'
 print('cards',pg.locator('.advisor296-result').count(),flush=True)
 close();open();assert '50 ألف' in pg.locator('.advisor296-log').inner_text();close()
 load('services/hotels.html','مستشار سفير الفنادق');open();assert '50 ألف' in pg.locator('.advisor296-log').inner_text()
 s=ask('طيب إيه أقرب فندق يناسبني؟')
 href=pg.locator('.advisor296-log a.advisor296-action').last.get_attribute('href');print('hotel follow href',href,flush=True);assert 'as_budget=50000' in href and 'as_priority=near' in href
 close();load('services/travel.html','مستشار سفير الرحلات');open();s=ask('عاوز رحلة لسيوة من إسكندرية');st=pg.evaluate("JSON.parse(sessionStorage.getItem('safir-advisor296-guest-tab'))");print('domestic',st['requests'],flush=True);assert 'budget' not in st['requests']['domestic'] and st['requests']['umrah']['budget']==50000
 s=ask('عاوز رحلة بالضوابط الإسلامية');assert pg.locator('#dx-islamic282').input_value()=='approved'
 close()
 for path,label in [('services/hajj.html','مستشار الحج'),('services/flights.html','مستشار سفير الطيران'),('services/transport.html','مستشار سفير النقل'),('services/stay-preview.html','مستشار سفير المصيف'),('services/visa.html','مستشار التأشيرات'),('services/store.html','مستشار متجر سفير'),('guides/','مستشار الحرمين'),('?section=companies','مستشار شركات السياحة')]:load(path,label)
 load('?trip=asl1448_13_jan21','مستشار العمرة');open();s=ask('احسبلي خمسة بالغين');print('calc',s,flush=True);assert '225,000' in s,s
 s=ask('عاوز أعرف التقسيط');assert '135,000' in s and '18,000' in s
 s=ask('ابعتلي لينك الرحلة');assert 'trip=asl1448_13_jan21' in pg.locator('.advisor296-log a.advisor296-action').last.get_attribute('href')
 # Actual result cards refresh from the current public data, not stored conversation prices.
 prev=pg.evaluate("window.SafirAdvisor296Catalog.card('asl1448_13_jan21',0)?.per");assert prev==45000
 pg.evaluate("()=>{const o=activeBooking112('asl1448_13_jan21');o.prices[0]=45500}")
 pg.wait_for_timeout(1800)
 new=pg.evaluate("window.SafirAdvisor296Catalog.card('asl1448_13_jan21',0)?.per")
 assert new==45500 or new is None,new
 assert pg.locator('.advisor296-log').get_by_text('بيانات الرحلة اتغيرت أو محتاجة تحديث',exact=False).count()>0 or not pg.locator('[data-advisor-program="asl1448_13_jan21"] .advisor296-price').get_by_text('45,000',exact=False).count()
 # New account state must not expose guest conversation or save private text to guest storage.
 pg.evaluate("window.SafirEntryState206=()=> 'account';window.dispatchEvent(new Event('safir-entry-state206'))")
 assert '50 ألف' not in pg.locator('.advisor296-log').inner_text()
 assert not pg.evaluate("sessionStorage.getItem('safir-advisor296-guest-tab')")
 ask('أنا محتاج مساعدة');assert not pg.evaluate("sessionStorage.getItem('safir-advisor296-guest-tab')")
 pg.evaluate("window.SafirEntryState206=()=> 'guest';window.dispatchEvent(new Event('safir-entry-state206'))")
 assert 'محتاج مساعدة' not in pg.locator('.advisor296-log').inner_text()
 print('errors',errs,flush=True);assert not errs,errs
 b.close()
