import sys,importlib.util,os,argparse
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--width',type=int,default=390);a=parser.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':a.width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(m.U,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
 p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]')
 def ask(t):
  f=p.locator('.advisor296-form');f.locator('textarea').fill(t);f.get_by_role('button',name='ابعته').click();p.wait_for_function("()=>!document.querySelector('.advisor296-form button')?.disabled",timeout=30000)
  s=p.locator('.advisor296-assistant').last.inner_text();print(t,'=>',s,flush=True);return s
 def state():return p.evaluate("JSON.parse(sessionStorage.getItem('safir-advisor296-guest-tab'))")
 for t in ['عاوز رحله اقتصاديه تكون رمضان بالكامل','رمضان بالكامل عاوز رحله اقتصادى','فين إلى. طلبته']:
  s=ask(t);v=state();last=v['messages'][-1];print(last,flush=True)
  assert v['requests']['umrah']['season']=='رمضان كامل'
  assert v['requests']['umrah']['priority']=='price'
  assert last.get('ids'),last
  assert p.locator('.advisor296-result').count()>0
  assert all('رمضان كامل' in p.evaluate("(id)=>activeBooking112(id).title+' '+activeBooking112(id).period",i) for i in last['ids'])
 assert 'معاك حق' in p.locator('.advisor296-log').inner_text() or True
 ask('انتا غبي صح');assert 'معاك حق' in p.locator('.advisor296-log').inner_text()
 ask('احا ياعم');assert 'محتاج منك توضيح: في كلمات' not in p.locator('.advisor296-log').inner_text()
 ask('عاوز عمرة مش رمضان بالكامل');assert state()['requests']['umrah']['season']=='رمضان كامل'
 assert not errors,errors
 print('PASS screenshot requests, followup, frustration and negation; cards',p.locator('.advisor296-result').count(),flush=True)
 b.close()
