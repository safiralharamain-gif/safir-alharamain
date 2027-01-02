import sys, importlib.util, json, argparse
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);p.add_argument('--before',action='store_true');a=p.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms']
spec=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
report=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [1366,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);page=c.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.goto(m.U+'?trip=asl1448_13_jan21',wait_until='domcontentloaded');page.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  box=page.locator('.detailPractical224');box.wait_for()
  box.evaluate('(e)=>e.open=true');rendered=box.inner_text()
  result=page.evaluate("""()=>{
   const orig=activeBooking112,base=orig('asl1448_13_jan21'),o={...base,id:'fixture-minors328',verified:'2026-12-26',sourceLabel:'fixture verified',sourceUrl:'https://example.invalid/fixture',prices:[46000,49000,55000],kid:34000,baby:19000,minorTerms:{verified:'2026-12-26',source:'https://example.invalid/fixture',currency:'EGP',child:[{minAge:3,maxAgeExclusive:10,unit:'years',bed:'yes',airfare:'excluded',amount:34000}],infant:[{minAge:0,maxAgeExclusive:18,unit:'months',bed:'not_applicable',airfare:'included',amount:19000}]}};
   const html=x=>{let n=document.createElement('div');n.innerHTML=detailPractical224(x);return n.textContent;};
   const rows=data(),baseline=rows.map(x=>({id:x.id,rule:tripMinorRules237(x),markup:html(x)}));
   activeBooking112=id=>id===o.id?o:orig(id);referenceFull115.set(o.id,snapshot115(o));
   try{return {base:html(base),baseRules:tripMinorRules237(base),fixture:html(o),fixtureRules:tripMinorRules237(o),stale:html({...o,kid:1}),staleRules:tripMinorRules237({...o,kid:1}),calc:trip81Family(o,{r:0,a:2,c:1,i:1,ca:[7],cb:['yes'],ia:[8],pay:'cash'}),rows:baseline.map(r=>({id:r.id,child:r.rule.child.length,infant:r.rule.infant.length,ageClaim:r.markup.includes('رضيع أقل من 24 شهرًا'),unknownInfant:r.markup.includes('شروط حساب الرضّع لسه محتاجة تأكيد'),unknownChild:r.markup.includes('شروط حساب الأطفال لسه محتاجة تأكيد')}))}}finally{activeBooking112=orig;referenceFull115.delete(o.id);}
  }""")
  assert len(result['baseRules']['child'])==1 and not result['baseRules']['infant'],result
  assert len(result['fixtureRules']['child'])==1 and len(result['fixtureRules']['infant'])==1 and result['calc']['total']==145000,result
  assert not result['staleRules']['child'] and not result['staleRules']['infant']
  if a.before:
   assert 'رضيع أقل من 24 شهرًا' in rendered and 'من 3 لحد أقل من 10' not in result['fixture']
  else:
   assert 'رضيع أقل من 24 شهرًا' not in rendered and 'شروط حساب الرضّع لسه محتاجة تأكيد' in rendered
   assert 'من 2 لحد أقل من 12 سنة' in rendered and 'من غير سرير' in rendered and 'الطيران محتاج تأكيد' in rendered
   assert 'من 3 لحد أقل من 10 سنة' in result['fixture'] and 'بسرير' in result['fixture'] and 'الطيران مش داخل في السعر' in result['fixture']
   assert 'من 0 لحد أقل من 18 شهر' in result['fixture'] and 'الطيران داخل في السعر' in result['fixture']
   assert 'شروط حساب الأطفال لسه محتاجة تأكيد' in result['stale'] and 'شروط حساب الرضّع لسه محتاجة تأكيد' in result['stale']
   assert all(not r['ageClaim'] and (r['infant'] or r['unknownInfant']) and (r['child'] or r['unknownChild']) for r in result['rows'])
  assert not errs,errs
  report.append({'width':w,'real':result['base'],'fixture':result['fixture'],'stale':result['stale'],'active':len(result['rows']),'unsupportedInfantAgeClaims':sum(r['ageClaim'] and not r['infant'] for r in result['rows']),'validated':True})
  c.close()
 b.close()
print(json.dumps(report,ensure_ascii=False,indent=2))
