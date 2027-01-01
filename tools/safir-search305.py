"""R305 isolated search/occupancy acceptance checks, no customer data or service writes."""
import sys,importlib.util,argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','search']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(320,568),(360,640),(390,844),(1440,900)]:
  c=b.new_context(viewport={'width':w,'height':h},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#query234')
  def rect():
   return p.evaluate("""()=>{const q=document.querySelector('#query234'),btn=document.querySelector('#directSearch305 button'),r=q.getBoundingClientRect(),b=btn.getBoundingClientRect();return {count:document.querySelectorAll('#query234').length,form:q.form?.id,button:btn.form?.id,top:r.top,bottom:r.bottom,right:r.right,left:r.left,btop:b.top,bbottom:b.bottom,bleft:b.left,bright:b.right,screen:innerHeight,width:innerWidth}}""")
  r=rect();assert r['count']==1 and r['form']==r['button']=='search234' and r['top']>=0 and r['bottom']<=h and r['bbottom']<=h and r['left']>=0 and r['right']<=w and r['bleft']>=0 and r['bright']<=w,r
  assert p.locator('#advanced234').is_hidden()
  p.evaluate("setting('dark',true)");p.wait_for_selector('#query234');assert rect()['bottom']<=h
  p.evaluate("setting('dark',false)");p.wait_for_selector('#query234')
  # Dedicated direct button, no advanced options required.
  p.locator('#query234').fill('Snood Al Rayan')
  p.locator('#directSearch305 button').click()
  p.wait_for_function("q==='Snood Al Rayan'&&window.filteredOffers100().length===8")
  assert p.locator('#results .safirCard235').count()>=1
  p.evaluate("homeReset109();go('home')");p.wait_for_selector('#query234')
  p.locator('#query234').fill('٩٩٩٩٩٩');p.locator('#directSearch305 button').click()
  assert 'ملقيناش' in p.locator('#queryError305').inner_text()
  p.locator('#query234').fill('٣٦٨');p.locator('#query234').press('Enter');p.wait_for_selector('.safirDetailArt237[data-offer234="alex415_101_0"]')
  p.locator('.trip72Panel').evaluate("e=>{const d=e.closest('details');if(d)d.open=true}")
  setv=lambda sel,v:p.locator(sel).evaluate('(e,v)=>{e.value=String(v);e.dispatchEvent(new Event("change",{bubbles:true}))}',v)
  for n in (1,2,3,5,6):
   setv('#trip72Adults',n);txt=p.locator('#trip72Price').inner_text()
   assert 'الرجال مع الرجال' in txt and 'الستات مع الستات' in txt and 'الزوج والزوجة' in txt and 'أسِرّة فاضية' in txt,txt
   assert p.evaluate("trip81Family(activeBooking112(detail),trip72State(activeBooking112(detail))).adult")==42500*n
  setv('#trip72Adults',2);setv('#trip72Room',2)
  assert 'الزوج والزوجة' not in p.locator('#trip72Price').inner_text()
  p.evaluate("homeReset109();go('home')");p.wait_for_selector('#query234')
  # Every available single-choice filter, using the actual matching engine,
  # independently compared with the current source fields; no double guesses.
  info=p.evaluate("""()=>{const rows=visibleOffers102().slice(),out=[],ids=a=>a.map(o=>o.id).sort().join('|'),test=(name,expected)=>{const actual=filteredOffers100();if(ids(actual)!==ids(expected))out.push({name,expected:expected.length,actual:actual.length});return actual.length};let cases=0;homeReset109();test('no filters',rows);cases++;
   for(const v of govs){homeReset109();region=v;test('gov '+v,rows.filter(o=>areaFor(o)===v));cases++}
   for(const v of airportChoices77().filter(Boolean)){homeReset109();airport=v;test('airport '+v,rows.filter(o=>airportMatch70(o,v)));cases++}
   for(let v=1;v<=12;v++){homeReset109();month234=String(v);test('month '+v,rows.filter(o=>isDate102(o.start)&&Number(o.start.slice(5,7))===v));cases++}
   for(const v of ['رجب','شعبان','رمضان','العشر الأواخر','شوال']){homeReset109();chip=v;test('season '+v,rows.filter(o=>norm([o.title,o.period,o.season||''].join(' ')).includes(norm(v))));cases++}
   for(let v=5;v<=35;v++){homeReset109();durationMin=durationMax=String(v);test('days '+v,rows.filter(o=>Number(o.days)===v));cases++}
   for(const v of ['cash','installments']){homeReset109();payment154=v;test('payment '+v,rows.filter(o=>paymentMatches154(o,v)));cases++}
   const hotels=new Map();for(const o of rows)for(const h of HotelSearch135.records(o))if(!h.group)hotels.set(h.identity,h.city);
   for(const [id,city] of hotels){homeReset109();if(city==='hotel')hotel234=id;else madina234=id;test('hotel '+id,rows.filter(o=>HotelSearch135.records(o).some(h=>!h.group&&h.identity===id&&h.city===city)));cases++}
   const qids=s=>{homeReset109();q=s;return ids(filteredOffers100())};
   const tests=[['الإسكندرية','الاسكندرية'],['اسكندريه','إسكندرية'],['بافلى','بافلي'],['سنود الريان','Snood Al Rayan'],['سنود الريان','Snood Al Rayyan Hotel'],['العمرة','العمره'],['العمرة','umrah']].map(([a,b])=>[a,b,qids(a)===qids(b),qids(a).split('|').filter(Boolean).length]);
   const wrongCity=qids('Snood Al Rayan Madinah');const invalid=qids('Snood Al Rayaan 99');const generic=qids('hotel');const total=qids('العمرة').split('|').filter(Boolean).length; const nofilter=rows.length;
   homeReset109();return {cases,out,tests,wrongCity,invalid,generic,total,nofilter}}""")
  assert not info['out'] and all(x[2] and x[3]>0 for x in info['tests']),info
  assert not info['wrongCity'] and not info['invalid'] and not info['generic'] and info['total']==info['nofilter'], info
  assert not errors,errors;print(w,h,'PASS first screen, dark mode, direct button, exact number, occupancy, known English aliases and independent filter matrix',info['cases'],info['nofilter'],flush=True)
  c.close()
 b.close()
