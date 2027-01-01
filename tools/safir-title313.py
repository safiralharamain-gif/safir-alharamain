"""Protect original programme title/data; normalize only exact duplicate hotel clauses."""
import sys,importlib.util,argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);a.add_argument('--report');args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':390,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_function('()=>typeof window.SafirArtModel238==="function"')
 rows=p.evaluate('''()=>data().map(o=>({id:o.id,original:o.title,model:SafirArtModel238(o,0),hotel:o.hotel,madina:o.madina}))''');before=json.loads((m.P/'docs/safir-title313-before.json').read_text());old={r['id']:r for r in before}
 diff=[]
 for r in rows:
  x=old[r['id']]
  assert x['original']==r['original']
  assert {k:v for k,v in x['model'].items() if k!='title'}=={k:v for k,v in r['model'].items() if k!='title'}
  if r['model']['title']!=x['model']['title']:diff.append({'id':r['id'],'before':x['model']['title'],'after':r['model']['title'],'hotel':r['hotel'],'madina':r['madina']})
 for r in diff:print(r,flush=True)
 expected={'beh2297_101_0','beh2297_101_1','rts2112_105_0','rts2112_105_1','rts2112_105_2','offer1588_109_12','offer1588_109_13','offer1588_109_14','offer1588_109_15','mahmoud999_r100_370','mahmoud999_r100_377'}
 assert {x['id'] for x in diff}==expected,diff
 assert all('بدون طيران' not in x['before'] or 'بدون طيران' in x['after'] for x in diff)
 x=p.evaluate('''()=>[["عمرة · الشهداء (بدون طيران)","الشهداء","المدينة"],["عمرة · الشهداء / إعمار رويال","الشهداء","إعمار رويال"],["عمرة · الشهداء / فندق مجهول","الشهداء","إعمار رويال"],["عمرة 21–23 يناير · الشهداء","الشهداء","إعمار رويال"],["عمرة 25 يناير · الشهداء","الشهداء","إعمار رويال"]].map(([title,hotel,madina])=>SafirCleanProgramTitle313({start:'2027-01-21',days:9,madina},{title,makkah:hotel,date:'21 يناير 2027'}).trip)''')
 print('negative controls',x,flush=True)
 assert 'بدون طيران' in x[0] and 'الشهداء' not in x[0] and x[1]=='عمرة' and 'فندق مجهول' in x[2] and '21–23' in x[3] and '25 يناير' in x[4]
 p.goto(m.U+'guides/umrah-from-alexandria/',wait_until='domcontentloaded');p.wait_for_selector('.safirGuideTrip247');g=p.evaluate("()=>typeof SafirCleanProgramTitle313==='function'&&typeof SafirGuideCards247?.render==='function'");assert g
 for id in ['rts2112_105_0','beh2297_101_0']:
  card=p.locator('.safirGuideTrip247[data-id="'+id+'"]')
  for _ in range(20):
   if card.count():break
   more=p.locator('#current-more');assert more.is_visible(),id;more.click();p.wait_for_timeout(100)
  assert card.count()==1,id
  current=next(r for r in rows if r['id']==id)
  assert card.locator('h3').inner_text()==current['model']['title']
  card.locator('.guideTripShare247').click();p.wait_for_selector('dialog.guideShare311[open]',timeout=30000)
  d=p.locator('.guideShare311');assert d.locator('textarea').input_value().splitlines()[0]==current['model']['title']
  assert d.locator('img').evaluate('(e)=>[e.naturalWidth,e.naturalHeight]')==[1200,630]
  d.get_by_role('button',name='✕ اقفل',exact=True).click()
  print('Actual guide card and current preview',id,'PASS',flush=True)

 print('369 programme models: 9 duplicate hotel titles and 2 intact date ranges, 11 title-only changes; guide shared helper PASS',flush=True);c.close();b.close()
if args.report:Path(args.report).write_text(json.dumps(diff,ensure_ascii=False,indent=2))
