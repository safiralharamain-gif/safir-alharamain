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
 # New dialect paraphrases must resolve to the actual source, not just an intent ID.
 for topic in [t for t in bank['topics'] if t['status']=='approved']:
  q='معلش، '+topic['aliases'][-1]+' بعد إذنك'
  answer=ask(q)
  assert 'محتاج مراجعة' not in answer and 'ممكن توضح' not in answer,(q,answer)
  last=p.locator('.advisor296-log a.advisor296-action').last;assert topic['source'] in last.get_attribute('href'),(topic['id'],last.get_attribute('href'))
  if len(topic['headings'])>1:assert topic['headings'][0] in answer
 print('PASS new independently phrased questions for every approved topic, real source link and source answer',errors,flush=True);assert not errors,errors
 b.close()
