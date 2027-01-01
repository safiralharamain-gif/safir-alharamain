import sys,importlib.util,argparse,json
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--width',type=int,default=390);args=parser.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
root=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1'
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':args.width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
 p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]')
 held=[]
 def hold(route):held.append(route)
 p.route('**/advisor-registry300.json',hold)
 # actual delayed request shows an honest running state, not a pretend delay.
 f=p.locator('.advisor296-form');f.locator('textarea').fill('ايه الخدمات؟');f.get_by_role('button',name='ابعته').click()
 p.wait_for_selector('.advisor301-typing',timeout=2000);assert 'جاري الرد' in p.locator('.advisor301-typing').inner_text()
 p.wait_for_timeout(350)
 assert held
 for r in held:r.fulfill(status=200,content_type='application/json',body=(root/'advisor-registry300.json').read_bytes())
 p.unroute('**/advisor-registry300.json',hold)
 p.wait_for_selector('.advisor301-typing',state='hidden',timeout=10000)
 assert 'العمرة والحج' in p.locator('.advisor296-assistant').last.inner_text()
 f.locator('textarea').fill('عاوز عمرة شعبان من برج العرب');f.get_by_role('button',name='ابعته').click();p.wait_for_function("()=>!document.querySelector('.advisor296-form button')?.disabled",timeout=30000)
 lead=p.locator('.advisor301-lead');assert lead.count()==1,lead.count()
 a=lead.get_by_text('خلّي سفير يكلمني',exact=True);u=lead.get_by_text('وصّلني جديد البرامج',exact=True).get_attribute('href');url=a.get_attribute('href');assert 'adService=umrah' in url and 'رقم' not in url
 a.click();p.wait_for_selector('#guestContactFormR224')
 form=p.locator('#guestContactFormR224');assert form.locator('[name="الخدمة المطلوبة"]').input_value()=='العمرة'
 consent=form.locator('[name="موافقة تواصل بشري"]');assert not consent.is_checked() and consent.get_attribute('required') is not None
 form.locator('[name="رقم الموبايل"]').fill('01012345678');consent.check();form.locator('button[type=submit]').click();p.wait_for_selector('#guestContactFormR224 #preview:not([hidden])');assert 'موافق بخصوص الطلب ده فقط' in form.locator('#preview').inner_text()
 # No messages are sent: only preview.
 p.goto('https://safiralharamain.com'+u,wait_until='domcontentloaded')
 f=p.locator('form[data-service="طلب الاشتراك في تحديثات العروض"]')
 assert f.locator('[name="أهتم بعروض"]').input_value()=='العمرة'
 opt=f.locator('[name="موافقة استقبال البرامج الجديدة"]');assert not opt.is_checked() and opt.get_attribute('required') is not None
 f.locator('[name="الاسم"]').fill('عميل اختبار');f.locator('[name="رقم الموبايل"]').fill('01012345678')
 f.locator('button[type=submit]').click();assert f.locator('#preview').get_attribute('hidden') is not None
 opt.check();f.locator('button[type=submit]').click();p.wait_for_selector('form[data-service="طلب الاشتراك في تحديثات العروض"] #preview:not([hidden])')
 assert 'موافق على تواصل فريق سفير بخصوص العروض اللي اخترتها' in f.locator('#preview').inner_text()
 print('PASS actual delayed response indicator, voluntary callback and marketing consent separately, correct prefilled service, previews only',errors,flush=True);assert not errors,errors
 b.close()
