import sys,importlib.util,argparse,json
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--width',type=int,default=390);args=parser.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':args.width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def load(url):
  p.goto(url,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
 def op():
  p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]')
 def ask(t):
  f=p.locator('.advisor296-form');f.locator('textarea').fill(t);f.get_by_role('button',name='ابعته').click();p.wait_for_function("()=>!document.querySelector('.advisor296-form button')?.disabled",timeout=30000)
  s=p.locator('.advisor296-assistant').last.inner_text();print(t,'=>',s,flush=True);return s
 def state():return p.evaluate("JSON.parse(sessionStorage.getItem('safir-advisor296-guest-tab'))")
 load(m.U+'?section=programs');op()
 p.locator('.advisor296-toolbox > summary').click();p.locator('.advisor302-profile summary').click()
 profile=p.locator('.advisor302-profile');profile.get_by_label('اسمك').fill('أحمد');profile.get_by_label('محافظتك').select_option('الإسكندرية');profile.get_by_label('مطارك المفضل').select_option('برج العرب');profile.get_by_role('button',name='احفظ اختياراتي').click()
 assert state()['general']['name']=='أحمد' and state()['general']['preferredAirport']=='برج العرب'
 s=ask('عاوز عمرة في شعبان');assert state()['requests']['umrah']['origin']=='برج العرب'
 s=ask('اكلم الإدارة');assert 'ملخص طلبك' in s
 handoff=p.locator('.advisor302-handoff[open]').last
 assert 'شعبان' in handoff.inner_text() and 'برج العرب' in handoff.inner_text()
 assert 'أحمد' not in handoff.inner_text() # no user name automatically included
 include=handoff.locator('input[type=checkbox]');assert not include.is_checked()
 # No draft in storage until the user expressly elects to carry the summary.
 assert p.evaluate("sessionStorage.getItem('safir-advisor-handoff302')") is None
 include.check();handoff.get_by_text('افتح نموذج التواصل').click()
 p.wait_for_selector('#guestContactFormR224');form=p.locator('#guestContactFormR224')
 assert 'شعبان' in form.locator('[name="ملاحظات / استفسار"]').input_value()
 assert 'برج العرب' in form.locator('[name="ملاحظات / استفسار"]').input_value()
 assert form.locator('[name="رقم الموبايل"]').input_value()=='' and not form.locator('[name="موافقة تواصل بشري"]').is_checked()
 assert p.evaluate("sessionStorage.getItem('safir-advisor-handoff302')") is None
 load(m.U+'?trip=asl1448_13_jan21');op()
 ask('اكلم الإدارة');handoff=p.locator('.advisor302-handoff[open]').last
 assert handoff.locator('img').count()==1 and '567' in handoff.inner_text()
 assert handoff.get_by_role('button',name='جهّز استفسار البرنامج بالصورة').count()==1
 handoff.get_by_role('button',name='جهّز استفسار البرنامج بالصورة').click()
 p.wait_for_selector('#bookingOverlay112:visible')
 assert 'استفسار' in p.locator('#bookingOverlay112').inner_text()
 p.locator('#bookingOverlay112 button[aria-label="إغلاق"]').first.click()
 p.wait_for_selector('#bookingOverlay112',state='hidden');p.evaluate('document.activeElement?.blur()');op()

 # New conversation clears the request but keeps the explicitly chosen general profile.
 p.on('dialog',lambda d:d.accept())
 p.locator('.advisor296-toolbox > summary').click()
 p.get_by_role('button',name='محادثة جديدة',exact=True).click()
 assert state()['general']['name']=='أحمد' and state()['general']['preferredAirport']=='برج العرب'
 assert not state()['requests'] and len(state()['messages'])==0
 # An account transition cannot show or carry a guest profile.
 p.evaluate("window.SafirEntryState206=()=> 'account';window.dispatchEvent(new Event('safir-entry-state206'))")
 assert not p.evaluate("sessionStorage.getItem('safir-advisor296-guest-tab')")
 assert p.locator('.advisor302-profile input').input_value()==''
 assert not p.evaluate("sessionStorage.getItem('safir-advisor-handoff302')")
 print('PASS editable local profile, preference search, review and explicit one-time handoff without phone/personal name, real program photo/number, account isolation',errors,flush=True);assert not errors,errors
 b.close()
