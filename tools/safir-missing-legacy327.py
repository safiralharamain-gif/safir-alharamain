"""Check every restored long programme link, preserved selection and attribution without private query keys."""
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
import argparse,sys,importlib.util,json,re
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);a=ap.parse_args();sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
O='https://safiralharamain.com';ROOT='/umrah-catalogue/web-r1/';ids=['maalem1072_jan21_10d_5','maalem1072_jan21_10d_4','maalem1072_jan21_10d_6','manasek1894_20270117_shuhada','manasek1894_20270117_jumera','manasek1894_20270131_shuhada','manasek1894_20270204_shuhada','manasek1894_20270204_anjum','manasek1894_20270117_clockalt','manasek1894_20270131_clockalt','manasek1894_20270131_jumera','manasek1894_20270218_emaar','manasek1894_20270228_anjum','asl1448_14_jan16']
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':1440,'height':900},service_workers='block',reduced_motion='reduce')
 def route(r):
  u=urlsplit(r.request.url)
  if u.hostname=='safiralharamain.com' and u.path==ROOT and r.request.is_navigation_request():return r.fulfill(body='<html><title>destination fixture</title></html>',content_type='text/html')
  return m.route(r)
 c.route('**/*',route);p=c.new_page()
 for id in ids:
  p.goto(O+ROOT+'trip/'+id+'/?room=1&adults=3&children=1&pay=installment&utm_source=facebook&token=fixture-only&phone=01012345678',wait_until='domcontentloaded');p.wait_for_url(re.compile(re.escape(O+ROOT)+'\\?trip='+re.escape(id)+'.*'),timeout=15000)
  q=parse_qs(urlsplit(p.url).query);assert q=={'trip':[id],'room':['1'],'adults':['3'],'children':['1'],'pay':['installment'],'utm_source':['facebook']},q
  out.append({'id':id,'mode':'legacy-selection','ok':True});print(id,'link, room, group, payment and UTM preserved; private fields excluded PASS',flush=True)
 c.close();c=b.new_context(viewport={'width':1440,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page()
 for id in [ids[0],ids[-1]]:
  p.goto(O+ROOT+'trip/'+id+'/',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('.safirDetailArt237 h1');assert p.locator('.safirDetailArt237').get_attribute('data-offer234')==id
  assert p.evaluate('()=>document.querySelector("link[rel=canonical]").href').endswith('?trip='+id);assert p.evaluate('()=>document.querySelector("meta[property=\\"og:image\\"]").content').find('/trip/'+id+'/preview-')>=0
  out.append({'id':id,'mode':'actual-detail','ok':True});print(id,'actual H1 and pinned metadata PASS',flush=True)
 c.close();b.close()
Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2))
