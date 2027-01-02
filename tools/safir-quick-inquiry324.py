"""Verify prefilled and optional quick Umrah selections reach the reviewed WhatsApp draft."""
import argparse,importlib.util,sys,json
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--before',action='store_true');ap.add_argument('--out',required=True);a=ap.parse_args();sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (1366,1440):
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();p.goto(m.U+'services/umrah-enquiry.html?trip=asl1448_13_jan21&adults=2&children=1&infants=1&room=2&pay=installment',wait_until='domcontentloaded')
  f=p.locator('form[data-umrah-quick183]');f.locator('[name="الاسم"]').fill('اختبار محلي');f.locator('[name="رقم الموبايل"]').fill('01012345678')
  p.locator('#quick-prepare183').click();t=p.locator('#quick-text183');t.wait_for(state='visible');txt=t.inner_text()
  values=['عدد الأطفال: 1','عدد الرضع: 1','نوع الغرفة: ثنائي','طريقة الدفع: تقسيط حسب العرض']
  missing=[v for v in values if v not in txt];out.append({'width':w,'case':'prefill','missing':missing,'text':txt})
  print(w,'prefilled selections missing',missing,flush=True)
  if a.before:assert len(missing)==4
  else:
   assert not missing,txt
   link=p.locator('#quick-wa183').get_attribute('href');assert link.startswith('https://wa.me/201150337383?text=') and parse_qs(urlsplit(link).query)['text'][0]==txt
   p.locator('#quick-advanced183 summary').click()
   f.locator('[name="عدد الأطفال"]').fill('2');f.locator('[name="نوع الغرفة"]').select_option(label='رباعي');f.locator('[name="طريقة الدفع"]').select_option(label='كاش');f.locator('[name="ملاحظات / استفسار"]').fill('اختبار ملاحظات فقط')
   assert p.locator('#quick-wa183').get_attribute('href') is None
   p.locator('#quick-prepare183').click();t.wait_for(state='visible');txt=t.inner_text()
   assert all(x in txt for x in ['عدد الأطفال: 2','نوع الغرفة: رباعي','طريقة الدفع: كاش','اختبار ملاحظات فقط']) and 'تقسيط حسب العرض' not in txt
   assert parse_qs(urlsplit(p.locator('#quick-wa183').get_attribute('href')).query)['text'][0]==txt
   out.append({'width':w,'case':'edit','text':txt,'status':'PASS'})
   f.locator('[name="عدد الأطفال"]').fill('1001');p.locator('#quick-prepare183').click();assert p.locator('#quick-wa183').get_attribute('href') is None
   out.append({'width':w,'case':'invalid-optional','status':'PASS'})
   f.locator('[name="عدد الأطفال"]').fill('2')
   p.locator('#quick-detailed183').click();f.locator('#preview').wait_for(state='visible');detail=f.locator('#preview').inner_text()
   assert all(v in detail for v in ['عدد الأطفال: 2','نوع الغرفة: رباعي','طريقة الدفع: كاش','اختبار ملاحظات فقط'])
   out.append({'width':w,'case':'detailed-existing','status':'PASS'})
   p.goto(m.U+'services/umrah-enquiry.html',wait_until='domcontentloaded');f=p.locator('form[data-umrah-quick183]');f.locator('[name="الاسم"]').fill('اختبار محلي');f.locator('[name="رقم الموبايل"]').fill('01012345678');f.locator('[name="البرنامج المطلوب"]').fill('عمرة رمضان');f.locator('[name="عدد الكبار"]').fill('1');p.locator('#quick-prepare183').click();t=p.locator('#quick-text183');t.wait_for(state='visible');txt=t.inner_text();assert 'عدد البالغين: 1' in txt and 'نوع الغرفة:' not in txt and 'طريقة الدفع:' not in txt
   out.append({'width':w,'case':'four-fields','status':'PASS'})
  c.close()
 b.close()
Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2))
