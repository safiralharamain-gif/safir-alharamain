"""Verified comparison summary and local saved-state isolation, no remote writes."""
import sys,importlib.util,argparse
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','compare']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':844},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  x=p.evaluate("""()=>{const all=data(),a=all.find(o=>o.id==='hamsa2244_116_0'),b=all.find(o=>o.id==='asl1448_01'),c=all.find(o=>o.id==='asl1448_02'),variable=all.find(o=>o.prices?.[0]===17000)||{...b,id:'fixture-variable306',prices:[17000,18000,19000],estimateOnly106:true};const known=all.find(o=>HotelSearch135.records(o).some(h=>h.identity==='hotel:ياقوته الطلائع'&&!h.conditional));const parse=s=>{const d=document.createElement('div');d.innerHTML=s;return [...d.querySelectorAll('.compareDecision240>div')].map(n=>({label:n.querySelector('strong').textContent,value:n.querySelector('span').textContent}))};
  homeReset109();const price=parse(comparisonDecision240([a,b,c,variable],0,1,false)),invalid=parse(comparisonDecision240([a,b],2,1,false)),distance=known?parse(comparisonDecision240([known,a],0,1,false)):null;
  durationMin=durationMax='15';const duration=parse(comparisonDecision240([a,b,c],0,2,true)),shared=parse(comparisonDecision240([a,b,c],0,2,false));
  homeReset109();return {price,invalid,distance,duration,shared,variableId:variable.id,knownId:known?.id}}""")
  print(w,x,flush=True)
  line=lambda value,label:next((n['value'] for n in value if label in n['label']),None)
  mn=line(x['price'],'أقل سعر معلن');assert mn and '45,900' in mn and '553' in mn and '17,000' not in mn and 'مش ترتيب للتكلفة الإجمالية' in mn
  assert line(x['price'],'مقارنة تكلفة عادلة') and line(x['invalid'],'أقل سعر معلن') is None
  assert x['distance'] and '2200 متر خط مستقيم' in line(x['distance'],'القرب من الحرم') and 'مش هنختار الأقرب' in line(x['distance'],'القرب من الحرم')
  assert line(x['distance'],'أقرب مسافة') is None
  assert line(x['duration'],'المدة اللي طلبتها') and line(x['shared'],'المدة اللي طلبتها') is None
  # Rapid real button toggles and persisted independent selections for separate services.
  p.evaluate("homeReset109();go('home')");p.wait_for_selector('#results .safirCard235')
  card=p.locator('#results .safirCard235').first;id=card.get_attribute('data-offer234')
  p.evaluate("""()=>{window.click306=[];for(const event of ['pointerdown','pointerup','click'])document.addEventListener(event,e=>click306.push({event,target:e.target.tagName,kind:e.target.closest('button')?.dataset.actionIcon220,id:e.target.closest('[data-offer234]')?.dataset.offer234,scroll:scrollY,y:e.clientY,x:e.clientX,active,pair:pair.slice(),fav:fav.slice()}),true)}""")
  # One click dispatch deliberately invokes the same handler twice as a fixture;
  # only one mutation is allowed. A new immediate click dispatch must undo it.
  for kind,key in [('favorite','fav'),('compare','pair')]:
   pair_test=p.evaluate("""([id,kind])=>{const find=()=>document.querySelector('#results .safirCard235[data-offer234="'+id+'"] [data-action-icon220='+kind+']'),heart=kind==='favorite',list=()=>heart?fav:pair;const start=list().includes(id),button=find();button.addEventListener('click',()=>toggleState121(id,heart),{once:true});button.click();const one=list().includes(id);find().click();return [start,one,list().includes(id)]}""",[id,kind])
   assert pair_test==[False,True,False],pair_test
  for _ in range(3):
   for kind,key in [('favorite','fav'),('compare','pair')]:
    button=p.locator('#results .safirCard235[data-offer234="'+id+'"] [data-action-icon220='+kind+']').first
    button.click();assert p.evaluate('(x)=>'+key+'.includes(x)',id),p.evaluate('click306.slice(-10)')
    button.click();assert not p.evaluate('(x)=>'+key+'.includes(x)',id),p.evaluate('click306.slice(-10)')
  for kind in ['favorite','compare']:p.locator('#results .safirCard235[data-offer234="'+id+'"] [data-action-icon220='+kind+']').first.click()
  p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('[data-dx-card] [data-fav]')
  card=p.locator('[data-dx-card]:not([hidden])').first;did=card.get_attribute('data-id')
  for kind in ['[data-fav]','[data-cmp]']:
   q=card.locator(kind).first;before=q.get_attribute('aria-pressed');q.click();assert q.get_attribute('aria-pressed')!=before
  counts=p.evaluate('safirDomesticSelections190()');assert counts['compare']>=1,counts
  p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  assert p.evaluate('(x)=>fav.includes(x)&&pair.includes(x)&&!fav.includes("'+did+'")&&!pair.includes("'+did+'")',id)
  p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('[data-dx-card] [data-fav]');card=p.locator('[data-dx-card][data-id="'+did+'"]');assert card.locator('[data-fav]').first.get_attribute('aria-pressed')=='true' and card.locator('[data-cmp]').first.get_attribute('aria-pressed')=='true'
  assert not errors,errors
  print(w,'PASS comparison decision, price exclusion, verified distance, duration, 12 rapid local toggles, separate service baskets, repeat visit',flush=True);c.close()
 b.close()
