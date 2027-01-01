import sys,importlib.util,argparse
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--width',type=int,default=390);a=parser.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':a.width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route)
 p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(m.U,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
 p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]')
 def ask(t):
  f=p.locator('.advisor296-form');f.locator('textarea').fill(t);f.get_by_role('button',name='ابعته').click();p.wait_for_function("()=>!document.querySelector('.advisor296-form button')?.disabled",timeout=30000)
  s=p.locator('.advisor296-assistant').last.inner_text();print(t,'=>',s,flush=True);return s
 checks=[('انتو بتقدموا ايه','العمرة والحج','faq.html'),('ازاي احجز','واتساب','faq.html'),('عاوز اعرف هدفع ازاي','التحويل البنكي','faq.html'),('ينفع الغي الحجز','الشروط المتفق عليها','faq.html'),('هسترد فلوسي ازاي','شروط الإلغاء والاسترداد','booking-conditions.html'),('هل فيه تقسيط','بعض البرامج','faq.html')]
 # first phrase is an intentionally common colloquial variation
 for question,expected,source in checks:
  s=ask(question);assert expected in s,(question,s);assert source in p.locator('.advisor296-log a.advisor296-action').last.get_attribute('href')
 # Isolated fixture mutation: fetch the current FAQ content again, never training copy.
 def changed(route):
  q=Path(m.__file__).resolve().parents[1]/'umrah-catalogue/web-r1/services/faq.html'
  body=q.read_text().replace('حسب الشروط المتفق عليها قبل الحجز','تجربة تحديث مصدر السؤال: حسب الاتفاق قبل الحجز')
  route.fulfill(status=200,content_type='text/html; charset=utf-8',body=body)
 c.route('**/services/faq.html',changed)
 assert 'تجربة تحديث مصدر السؤال' in ask('ينفع الغي الحجز')
 c.unroute('**/services/faq.html',changed)
 assert 'تجربة تحديث مصدر السؤال' not in ask('ينفع الغي الحجز')
 def removed(route):
  q=Path(m.__file__).resolve().parents[1]/'umrah-catalogue/web-r1/services/faq.html'
  body=q.read_text().replace('هل ينفع تغيير أو إلغاء الحجز؟','سؤال غير معتمد للاختبار')
  route.fulfill(status=200,content_type='text/html; charset=utf-8',body=body)
 c.route('**/services/faq.html',removed)
 assert 'محتاجة مراجعة' in ask('ينفع الغي الحجز')
 c.unroute('**/services/faq.html',removed)
 assert 'الشروط المتفق عليها' in ask('ينفع الغي الحجز')
 for t in ['عاوز رحله اقتصاديه تكون رمضان بالكامل','فين إلى. طلبته']:
  assert 'لقيتلك برامج' in ask(t)
 assert not errors,errors
 print('PASS current published FAQ and booking source, synonyms, fixture content update, no regression',flush=True)
 b.close()
