"""Owner-confirmed Umrah age boundaries; local checkout and synthetic data only."""
import sys,importlib.util,json,argparse
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);p.add_argument('--before',action='store_true');a=p.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms']
s=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [1366,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  # Older supported link with a child age 12: preserve value but do not present a quote as valid.
  page.goto(m.U+'?trip=asl1448_13_jan21&room=0&adults=2&children=1&ca=12&cb=no',wait_until='domcontentloaded')
  page.wait_for_function('()=>window.safirReady83===true',timeout=60000);panel=page.locator('.trip72Panel');panel.wait_for(state='attached');panel.evaluate("e=>{const d=e.closest('details');if(d)d.open=true}")
  inp=panel.locator('[data-family81=ca]');inp.wait_for(state='visible')
  val=page.evaluate("""()=>{
   const orig=activeBooking112,base=orig('asl1448_13_jan21'),s={r:0,a:2,c:1,i:1,ca:[7],cb:['no'],ia:[8],pay:'cash'};
   const field=(k,n)=>trip81Field(s,k,String(n),0).msg;
   const fixture={...base,id:'fixture-age330',sourceLabel:'fixture verified',sourceUrl:'https://example.invalid/fixture',verified:'2026-12-26',prices:[46000,49000,55000],kid:34000,baby:19000,minorTerms:{verified:'2026-12-26',source:'https://example.invalid/fixture',currency:'EGP',child:[{minAge:2,maxAgeExclusive:18,unit:'years',bed:'no',airfare:'included',amount:34000}],infant:[{minAge:0,maxAgeExclusive:24,unit:'months',bed:'not_applicable',airfare:'included',amount:19000}]}};
   const safeFixture={...fixture,id:'fixture-age330-valid',minorTerms:{...fixture.minorTerms,child:[{...fixture.minorTerms.child[0],maxAgeExclusive:12}]}};
   activeBooking112=id=>id===fixture.id?fixture:id===safeFixture.id?safeFixture:orig(id);referenceFull115.set(fixture.id,snapshot115(fixture));referenceFull115.set(safeFixture.id,snapshot115(safeFixture));
   try {
    const result={childInputs:[0,1,2,11,12,17].map(n=>[n,field('ca',n)]),infantInputs:[0,1,23,24].map(n=>[n,field('ia',n)]),legacy:{canAct:trip81CanAct(base.id),selected:trip72State(base).ca,total:trip81Family(base,trip72State(base)).total},conflictingRule:trip81Family(fixture,{...s,ca:[12]}),validRule:trip81Family(safeFixture,{...s,ca:[11],ia:[23]}),actualChild:trip81Family(base,{...s,i:0,ca:[11]}),actualInfant:trip81Family(base,{...s,c:0,ia:[23]})};return result
   }finally{activeBooking112=orig;referenceFull115.delete(fixture.id);referenceFull115.delete(safeFixture.id)}
  }""")
  assert val['legacy']['selected']==[12] and val['legacy']['total'] is None
  assert val['actualChild']['total']==123500 and val['actualInfant']['total'] is None
  assert val['validRule']['total']==145000
  if a.before:
   assert all(not msg for _,msg in val['childInputs']) and val['legacy']['canAct'] and val['conflictingRule']['total']==145000
  else:
   assert [n for n,msg in val['childInputs'] if not msg]==[2,11]
   assert [n for n,msg in val['infantInputs'] if not msg]==[0,1,23] and not val['legacy']['canAct']
   assert val['conflictingRule']['total'] is None and val['conflictingRule']['ck']==0
   assert inp.input_value()=='12' and inp.get_attribute('min')=='2' and inp.get_attribute('max')=='11'
   assert inp.get_attribute('aria-invalid')=='true' and page.locator('.tripSummaryBook219').is_disabled()
   # Correct previously misclassified traveller without silently changing counts or room.
   inp.fill('11');inp.dispatch_event('change');assert page.evaluate("()=>trip81CanAct(detail)") and not page.locator('.tripSummaryBook219').is_disabled()
   assert page.evaluate("()=>trip81Family(activeBooking112(detail),trip72State(activeBooking112(detail))).total")==123500
   # Detailed booking editor rejects 12 and accepts 2. No outbound request.
   page.locator('.tripSummaryBook219').click();page.locator('#bookingOverlay112 [data-family-edit186] summary').click();child=page.locator('#bookingOverlay112 [data-family81=ca]')
   child.fill('12');child.dispatch_event('change');assert child.get_attribute('aria-invalid')=='true'
   page.locator('#bookingOverlay112 [data-review66]').click();assert page.locator('#bookingOverlay112 textarea[aria-label="معاينة رسالة واتساب"]').is_hidden()
   child.fill('2');child.dispatch_event('change');assert child.get_attribute('aria-invalid') is None
   page.locator('#bookingOverlay112 [data-review66]').click();page.locator('#bookingOverlay112 textarea[aria-label="معاينة رسالة واتساب"]').wait_for(state='visible')
  assert not errors,errors
  out.append({'width':w,**val})
  c.close()
 b.close()
print(json.dumps(out,ensure_ascii=False,indent=2))
