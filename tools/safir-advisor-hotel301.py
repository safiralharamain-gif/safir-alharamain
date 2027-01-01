import sys,importlib.util,argparse
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--width',type=int,default=390);args=parser.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':args.width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def op():
  p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]')
 def ask(t):
  f=p.locator('.advisor296-form');f.locator('textarea').fill(t);f.get_by_role('button',name='ابعته').click();p.wait_for_function("()=>!document.querySelector('.advisor296-form button')?.disabled",timeout=30000)
  s=p.locator('.advisor296-assistant').last.inner_text();print(t,'=>',s,flush=True);return s
 p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);op()
 ask('أنا من إسكندرية ومعايا 50 ألف جنيه للفرد وعاوز عمرة في شعبان')
 p.locator('.advisor296-close').click();p.goto(m.U+'hotels/',wait_until='domcontentloaded')
 p.wait_for_function('()=>window.SafirHotelAdvisor301?.status()===true',timeout=30000)
 print('live directory',p.evaluate("window.SafirHotelAdvisor301.search({origin:'الإسكندرية',budget:50000,basis:'person',season:'شعبان',priority:'near'})"),flush=True)
 op();assert '50 ألف' in p.locator('.advisor296-log').inner_text()
 s=ask('طيب إيه أقرب فندق يناسبني؟');assert 'مش هرتبها كأقرب مسافة مشي' in s,s
 cards=p.locator('[data-advisor-hotel-program]');assert cards.count()>0
 first=cards.first;assert first.locator('img').count()>0
 href=first.get_by_text('افتح البرنامج وراجع التفاصيل').get_attribute('href');assert '?trip=' in href
 assert first.get_by_text('معلومات الفندق والبرامج').get_attribute('href')
 v=p.evaluate("JSON.parse(sessionStorage.getItem('safir-advisor296-guest-tab'))");c0=v['requests']['umrah'];assert c0['budget']==50000 and c0['season']=='شعبان' and c0['priority']=='near'
 assert p.evaluate("window.SafirHotelAdvisor301.search({budget:1,basis:'person',season:'شعبان'}).ids.length")==0
 assert p.evaluate("window.SafirHotelAdvisor301.search({budget:120000,basis:'total',adults:2,room:2,season:'شعبان'}).total")==2
 # Existing native hotel adviser UI still uses the same ranked data.
 p.locator('.advisor296-close').click()
 p.locator('#hotel-adviser124').evaluate("(e)=>e.open=true")
 p.locator('#ha-days').select_option('15');p.locator('#ha-room').select_option('0');p.locator('#ha-budget').fill('50000');p.locator('#ha-season').select_option('شعبان');p.locator('#ha-airport').select_option('borg');p.locator('#ha-priority').select_option('walk')
 p.locator('#ha-form').evaluate("(f)=>f.requestSubmit()")
 p.wait_for_selector('#ha-results .ha-card124')
 assert 'بدائل تحتاج تأكيدًا' in p.locator('#ha-results').inner_text()
 p.evaluate('document.activeElement?.blur()');p.wait_for_selector('#advisor296Launcher:visible',timeout=15000);op()
 # Stale data is unavailable rather than masquerading as current.
 p.evaluate("window.dispatchEvent(new Event('offline'))")
 p.wait_for_function("()=>!window.SafirHotelAdvisor301.status()")
 assert 'بيانات' in p.evaluate("window.SafirHotelAdvisor301.search({}).error")
 p.wait_for_timeout(1800); assert p.locator('[data-advisor-hotel-program]').count()==0
 print('PASS verified hotel-directory current cards, shared budget/season, actual links, strict budget and stale fail closed',errors,flush=True);assert not errors
 b.close()
