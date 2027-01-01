"""Verify owner-first hotel inquiry choice, programme numbers and fully contained real company logos."""
import sys,importlib.util,argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);a.add_argument('--extra-only',action='store_true');args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (390,1440):
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_function('()=>typeof window.SafirCompactCard235==="function"')
  result=p.evaluate('''()=>{const all=data(),host=document.createElement('div');document.querySelector('#page').append(host);host.innerHTML=all.map(o=>SafirCompactCard235(o,0)).join('');const digits=s=>String(s).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632));const ledger=new Map(window.SafirNumberLedger206.entries.map(x=>[x[0],x[1]]));let n=0,logos=0,bad=[],files=new Set;for(const c of host.querySelectorAll('.safirCard235')){const id=c.dataset.offer234,o=all.find(x=>x.id===id),ref=c.querySelector('[data-program-ref173]'),img=c.querySelector('.cardCompanyLogo202 img'),number=ledger.get(id),expected=verifiedLogo105(o.company,o.license);if(!ref||!digits(ref.textContent).includes(String(number))||!number)bad.push({id,number,ref:ref?.textContent});else n++;if(img){logos++;files.add(img.getAttribute('src'));const a=img.getBoundingClientRect(),b=img.parentElement.getBoundingClientRect(),fit=getComputedStyle(img).objectFit;if(fit!=='contain'||a.width>b.width+1||a.height>b.height+1||img.getAttribute('src')!==expected)bad.push({id,expected,actual:img.getAttribute('src'),fit})}else if(/^(?:firm\\d{1,5}\\.png|logowide\\.png)$/.test(expected||''))bad.push({id,expected,missing:true})}host.remove();return {n,logos,files:[...files],bad}}''')
  assert result['n']==369 and not result['bad'],result
  print(w,'369 numbers, verified logos',result['logos'],'distinct',len(result['files']),'PASS',flush=True)
  p.goto(m.U+'services/contact.html',wait_until='domcontentloaded');p.wait_for_selector('[data-business-contact-grid168] article');grid=p.locator('[data-business-contact-grid168] article');assert grid.count()==7 and grid.first.get_attribute('data-contact-id')=='ahmed' and '01150337383' in grid.first.inner_text()
  assert p.locator('[data-business-office-wa168]').first.get_attribute('href')=='https://wa.me/201150337383'
  print(w,'contact page seven, owner first and direct footer button PASS',flush=True)
  services=['hajj','flights','transport','visa','umrah-enquiry','hotels'];extra=['barcode','advertise','affiliate','gift','travel','contact']
  for service in (extra if args.extra_only else services+extra):
   p.goto(m.U+'services/'+service+'.html',wait_until='domcontentloaded')
   form=p.locator('#hotel-request72' if service=='hotels' else 'form[data-service]').first;form.wait_for()
   p.wait_for_timeout(350)
   form.evaluate('''f=>{for(const e of f.querySelectorAll('input,select,textarea')){if(e.disabled||!e.required||e.value&&e.type!=='checkbox'&&e.type!=='radio')continue;if(e.tagName==='SELECT'){const o=[...e.options].find(x=>x.value&&!x.disabled);if(o)e.value=o.value}else if(e.type==='radio'||e.type==='checkbox')e.checked=true;else if(e.type==='date')e.value=/عودة|مغادرة|خروج/.test(e.name)?'2027-02-23':'2027-02-20';else if(e.type==='number')e.value=e.min||'2';else if(e.type==='tel'||/هاتف|موبايل|رقم/.test(e.name))e.value='01012345678';else if(e.type==='email')e.value='fixture@example.invalid';else e.value='اختبار محلي فقط';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}''')
   if service=='flights':form.locator('select[name="تفضيل موعد ومسار السفر"]').select_option(label='لسه مش محدد المسار أو الموعد')
   valid=form.evaluate('f=>({ok:f.checkValidity(),invalid:[...f.elements].filter(e=>e.willValidate&&!e.validity.valid).map(e=>[e.name,e.type,e.value,e.validationMessage])})')
   assert valid['ok'],(service,valid)
   form.evaluate('f=>f.requestSubmit()')
   sel=p.locator('#quick-contact183') if service=='umrah-enquiry' else p.get_by_role('combobox',name='اختار جهة التواصل',exact=True).last;sel.wait_for(timeout=15000)
   assert sel.input_value()=='ahmed' and '01150337383' in sel.locator('option').first.inner_text(),service
   print(w,service,'service enquiry owner default PASS',flush=True)
   if service=='umrah-enquiry':
    p.locator('#quick-advanced183 summary').click()
    p.locator('#quick-detailed183').click()
    part=p.get_by_role('combobox',name='اختار جهة التواصل',exact=True).last;part.wait_for(timeout=15000)
    assert part.input_value()=='ahmed'
    print(w,'umrah detailed photo enquiry owner default PASS',flush=True)


  for route in ['hotels/makkah/snood-al-rayyan/','hotels/makkah/maysan-al-maqam/','hotels/madinah/jawharat-al-rasheed/']:
   p.goto(m.U+route,wait_until='domcontentloaded');p.wait_for_selector('.hotelInquiry122 summary',timeout=30000);d=p.locator('.hotelInquiry122').first;d.locator('summary').click();d.locator('select').wait_for(timeout=15000)
   sel=d.locator('select');assert sel.count()==1 and sel.input_value()=='ahmed' and sel.locator('option').count()==7
   assert '01150337383' in sel.locator('option').first.inner_text()
   wa=d.locator('a[href^="https://wa.me/"]');assert wa.count()==1 and wa.get_attribute('href').startswith('https://wa.me/201150337383?text=')
   sel.select_option('office');assert wa.get_attribute('href').startswith('https://wa.me/201155011636?text=')
   sel.select_option('ahmed');assert wa.get_attribute('href').startswith('https://wa.me/201150337383?text=')
   print(w,route,'owner default and customer choice preserved PASS',flush=True)
  assert not errs,errs;c.close()
 b.close()
