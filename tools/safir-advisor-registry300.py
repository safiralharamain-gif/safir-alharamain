import sys,importlib.util,argparse,json
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--width',type=int,default=390);args=parser.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
root=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1';bank=json.loads((root/'advisor-registry300.json').read_text())
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':args.width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 requests=[];p.on('request',lambda r:requests.append(r.url))
 p.goto(m.U,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
 p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]')
 def ask(t):
  f=p.locator('.advisor296-form');f.locator('textarea').fill(t);f.get_by_role('button',name='ابعته').click();p.wait_for_function("()=>!document.querySelector('.advisor296-form button')?.disabled",timeout=30000)
  s=p.locator('.advisor296-assistant').last.inner_text();print(t,'=>',s[:175],flush=True);return s
 for topic in [t for t in bank['topics'] if t['status']=='approved']:
  q=topic['aliases'][0];answer=ask(q);assert 'محتاج مراجعة' not in answer,(q,answer);assert 'ممكن توضح' not in answer,(q,answer)
  last=p.locator('.advisor296-log a.advisor296-action').last;assert topic['source'] in last.get_attribute('href'),(topic['id'],last.get_attribute('href'))
  if len(topic['headings'])>1:assert topic['headings'][0] in answer and '\n' in answer
 assert 'الحج البري' in ask('ايه الفرق بين انواع الحج عندكم')
 # New approved mapping added in an isolated instance with no JavaScript changes.
 bank['topics'].append(dict(id='fixture-topic',scope='guide',action='answer',sourceType='heading',source='services/how-we-work.html',headings=['١. دوّر وقارن براحتك'],aliases=['اختبار ربط ديناميكي'],status='approved'))
 bank['topics'].append(dict(id='pending-topic',scope='guide',action='answer',sourceType='heading',source='services/how-we-work.html',headings=['١. دوّر وقارن براحتك'],aliases=['سؤال موقوف للتدريب'],status='pending'))
 bank['topics'].append(dict(id='bad-topic',scope='guide',action='answer',sourceType='heading',source='services/account.html',headings=['معلومات خاصة'],aliases=['سؤال حساب خاص اختبار'],status='approved'))
 bank['sections'].append(dict(id='fixture-specialty',base='guide',name='مستشار التجربة',source='services/how-we-work.html',welcome='تحب تعرف حاجة جديدة؟',paths=['services/advertise.html'],status='approved'))
 def route_bank(route):route.fulfill(status=200,content_type='application/json',body=json.dumps(bank,ensure_ascii=False))
 c.route('**/advisor-registry300.json',route_bank)
 assert 'تقارن' in ask('اختبار ربط ديناميكي')
 assert 'how-we-work.html' in p.locator('.advisor296-log a.advisor296-action').last.get_attribute('href')
 old=len(requests);assert 'تقارن لحد أربع' not in ask('سؤال موقوف للتدريب');assert 'تقارن لحد أربع' not in ask('سؤال حساب خاص اختبار')
 assert not any('/services/account.html' in x for x in requests[old:])
 bank['topics']=[t for t in bank['topics'] if t['id']!='fixture-topic']
 assert 'تقارن لحد أربع' not in ask('اختبار ربط ديناميكي')
 original_services=next(t for t in bank['topics'] if t['id']=='services')
 bank['topics']=[t for t in bank['topics'] if t['id']!='services']
 assert 'العمرة والحج والرحلات الداخلية' not in ask('انتو بتقدموا ايه')
 bank['topics'].append(original_services)
 assert 'العمرة والحج والرحلات الداخلية' in ask('انتو بتقدموا ايه')
 p.locator('.advisor296-close').click();p.goto(m.U+'services/advertise.html',wait_until='domcontentloaded')
 p.wait_for_function("()=>window.SafirAdvisorLaunch296?.context()?.label==='مستشار التجربة'",timeout=15000)
 p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]');assert 'مستشار التجربة' in p.locator('.advisor296-head small').inner_text()
 assert 'اختبار ربط ديناميكي' in p.locator('.advisor296-log').inner_text()
 print('PASS current approved topics, dynamic add/remove, unapproved and private source rejected, new specialty routes without code, shared tab memory',errors,flush=True);assert not errors,errors
 b.close()
