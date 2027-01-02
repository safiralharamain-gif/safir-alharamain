"""Root first-visit gateway routes unchanged; no extra gateway on reload."""
from pathlib import Path
import argparse,sys,importlib.util,json
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);a=ap.parse_args();sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
O='https://safiralharamain.com';out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for mode in ['automatic','manual']:
  c=b.new_context(viewport={'width':1440,'height':900},service_workers='block');c.route('**/*',m.route);p=c.new_page();p.goto(O+'/',wait_until='domcontentloaded');p.wait_for_selector('#rootGateway235',state='visible')
  if mode=='manual':
   p.locator('#rootGateway235 a[href$="services/transport.html"]').click();p.wait_for_url(m.U+'services/transport.html');assert p.locator('h1').count()
  else:p.wait_for_url(m.U);p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  p.goto(O+'/',wait_until='commit');p.wait_for_url(m.U);assert p.locator('#rootGateway235').count()==0
  print(mode,'fresh gateway and repeat routing PASS',flush=True);out.append({'mode':mode,'status':'PASS'});c.close()
 b.close()
Path(a.out).write_text(json.dumps(out,indent=2))
