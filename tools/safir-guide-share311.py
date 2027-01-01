"""Guide card sharing uses exact approved public JPG, current offer, caption and program link."""
import sys,importlib.util,argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','share']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
pins=json.loads((m.P/'tools/trip-og-pins269.json').read_text())['pins']
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,route in [(390,x) for x in ("hamsa-half-year-qasr-alolayan","umrah-15-days","umrah-from-alexandria","umrah-from-cairo","umrah-installments","umrah-ramadan","umrah-shaaban")]+[(1440,"umrah-from-cairo")]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route)
  c.add_init_script('''Object.defineProperty(navigator,'canShare',{value:v=>!!v.files?.length,configurable:true});Object.defineProperty(navigator,'share',{value:async v=>{const f=v.files[0];window.fixtureGuideShare={text:v.text,title:v.title,name:f.name,type:f.type,size:f.size,sha:[...new Uint8Array(await crypto.subtle.digest("SHA-256",await f.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('')}},configurable:true})''')
  if route=='umrah-ramadan':c.add_init_script("try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:true,large:false,arabic:false}));}catch(_){}")
  p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(m.U+'guides/'+route+'/index.html',wait_until='domcontentloaded')
  p.wait_for_selector('.safirGuideTrip247');card=p.locator('.safirGuideTrip247').first;id=card.get_attribute('data-id');assert id in pins
  assert card.locator('.guideTripBasis247').inner_text()=='سعر الفرد في الغرفة الرباعية'
  card.locator('.guideTripShare247').click();p.wait_for_selector('dialog.guideShare311[open]',timeout=30000)
  d=p.locator('.guideShare311');assert d.locator('img').evaluate('(e)=>[e.naturalWidth,e.naturalHeight]')==[1200,630]
  assert d.evaluate('(e)=>e.scrollWidth<=e.clientWidth+2'),route
  caption=d.locator('textarea').input_value();assert str(pins[id]['number']) in caption and f"{pins[id]['quad']:,}" in caption and id in caption 
  d.get_by_role('button',name='ابعته',exact=True).click();p.wait_for_function('()=>!!window.fixtureGuideShare')
  x=p.evaluate('window.fixtureGuideShare');assert x['sha']==pins[id]['sha256'] and x['text']==caption and x['type']=='image/jpeg',x
  # simulate offline after the preview; the same image is never sent a second time after freshness is invalidated.
  p.evaluate("window.fixtureGuideShare=null;window.dispatchEvent(new Event('offline'))");d.get_by_role('button',name='ابعته',exact=True).click();assert p.evaluate('window.fixtureGuideShare') is None
  assert 'العرض اتحدث' in d.locator('.guideTripFeedback247').inner_text()
  d.get_by_role('button',name='✕ اقفل',exact=True).click()
  assert not p.locator('dialog.guideShare311').count()
  assert not errors,errors
  print(w,route,id,'exact SHA, caption, file+text, offline blocked PASS',flush=True);c.close()
 # Desktop fallback: no file-sharing API; the same approved image downloads and caption copies.
 c=b.new_context(viewport={'width':1440,'height':900},service_workers='block',accept_downloads=True,reduced_motion='reduce');c.route('**/*',m.route)
 c.add_init_script("Object.defineProperty(navigator,'canShare',{value:()=>false,configurable:true});Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.fixtureGuideCopy=t}},configurable:true})")
 p=c.new_page();p.goto(m.U+'guides/umrah-from-cairo/index.html',wait_until='domcontentloaded');p.wait_for_selector('.safirGuideTrip247')
 card=p.locator('.safirGuideTrip247').first;id=card.get_attribute('data-id');card.locator('.guideTripShare247').click();p.wait_for_selector('dialog.guideShare311[open]',timeout=30000);d=p.locator('.guideShare311')
 caption=d.locator('textarea').input_value()
 with p.expect_download() as dl:d.get_by_role('button',name='نزّل الصورة وانسخ الكلام').click()
 download=dl.value;assert __import__('hashlib').sha256(Path(download.path()).read_bytes()).hexdigest()==pins[id]['sha256']
 assert p.evaluate('window.fixtureGuideCopy')==caption
 print('desktop fallback exact downloadable JPG + copied caption PASS',flush=True);c.close()
 b.close()
