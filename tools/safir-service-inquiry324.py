"""Desktop service form previews preserve entered values (no submissions to external services)."""
from pathlib import Path
import argparse,sys,importlib.util,json,re
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);a=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [1366,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page()
  for service in ['hajj','flights','transport','visa','umrah-enquiry','hotels','barcode','advertise','affiliate','gift','travel','contact']:
   p.goto(m.U+'services/'+service+'.html',wait_until='domcontentloaded')
   form=p.locator('#hotel-request72' if service=='hotels' else 'form[data-service]').first;form.wait_for()
   if service=='travel':
    p.wait_for_selector('#dx-family-trip option[value="dom-kadmar1247-siwa-shali-20270125"]',state='attached')
    for sel,v in [('#dx-family-trip','dom-kadmar1247-siwa-shali-20270125'),('#dx-family-tier','triple'),('#dx-family-adults',3),('#dx-child1',7)]:
     p.locator(sel).evaluate('(e,v)=>{e.value=String(v);e.dispatchEvent(new Event("input",{bubbles:true}))}',v)
    assert '23,250' in p.locator('#dx-family-result').inner_text() and not p.locator('#dx-family-request').is_disabled()
    p.locator('#dx-family-request').click()
    assert form.locator('[name="عدد الكبار"]').input_value()=='3' and form.locator('[name="عدد الأطفال"]').input_value()=='1'
    notes=form.locator('[name="ملاحظات / استفسار"]').input_value();assert '23,250' in notes and '7 سنة' in notes,notes
   form.evaluate('''f=>{for(const e of f.querySelectorAll('input,select,textarea')){if(e.disabled||!e.required||e.value&&e.type!=='checkbox'&&e.type!=='radio')continue;if(e.tagName==='SELECT'){const o=[...e.options].find(x=>x.value&&!x.disabled);if(o)e.value=o.value}else if(e.type==='radio'||e.type==='checkbox')e.checked=true;else if(e.type==='date')e.value=/عودة|مغادرة|خروج/.test(e.name)?'2027-02-23':'2027-02-20';else if(e.type==='number')e.value=e.min||'2';else if(e.type==='tel'||/هاتف|موبايل|رقم/.test(e.name))e.value='01012345678';else if(e.type==='email')e.value='fixture@example.invalid';else e.value='اختبار محلي فقط';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}''')
   if service=='flights':form.locator('select[name="تفضيل موعد ومسار السفر"]').select_option(label='لسه مش محدد المسار أو الموعد')
   if service=='hotels':
    form.evaluate('''f=>{const el=[...f.querySelectorAll('input')].find(e=>e.name.includes('ميزانية')&&!e.disabled);if(el){el.value='1500';el.dispatchEvent(new Event('input',{bubbles:true}))}}''')
   ok=form.evaluate('f=>f.checkValidity()');assert ok,service
   entries=form.evaluate('f=>[...new FormData(f)].filter(([k,v])=>String(v).trim()).map(([k,v])=>[k,String(v).trim()])')
   form.evaluate('f=>f.requestSubmit()')
   # Hotel and quick-Umrah have custom preview paths; locate the visible preview text.
   if service=='umrah-enquiry':
    p.locator('#quick-contact183').wait_for(timeout=20000)
    p.locator('#quick-text183').wait_for(state='visible',timeout=20000);text=p.locator('#quick-text183').inner_text()
    entries=[(k,('201012345678' if k=='رقم الموبايل' else v)) for k,v in entries]
   else:
    preview=form.locator('#preview');preview.wait_for(state='visible',timeout=20000);text=preview.inner_text()
   if service=='hotels' and not any('ميزانية' in k and k!='أساس ميزانية الإقامة' for k,v in entries): entries=[(k,v) for k,v in entries if k!='أساس ميزانية الإقامة']
   missing=[k for k,v in entries if v not in text];assert not missing,(service,missing,text)
   if service=='travel':assert '23,250' in text and '7 سنة' in text and 'ثلاثي' in text and 'عدد الكبار: 3' in text and 'عدد الأطفال: 1' in text,text
   print(w,service,'all entered values preserved',len(entries),flush=True);out.append({'width':w,'service':service,'entries':len(entries),'status':'PASS','domesticFamily':service=='travel'})
  c.close()
 b.close()
Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2))
