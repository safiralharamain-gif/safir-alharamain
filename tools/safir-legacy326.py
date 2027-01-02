"""Verify old public navigation routes and strict query handling on the desktop browser."""
from pathlib import Path
from urllib.parse import urlsplit,parse_qs,unquote
import argparse,sys,importlib.util,json,re
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);ap.add_argument('--before',action='store_true');a=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms'];sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
O='https://safiralharamain.com';BASE='/umrah-catalogue/web-r1/'
expected={'barcode.html':'services/barcode.html','flight-booking.html':'services/flights.html','gallery.html':'services/gallery.html','go.html':'','hajj-guide.html':'services/guides.html#hajj','hajj-trips.html':'services/hajj.html','hotel-booking.html':'services/hotels.html','news-content.html':'services/guides.html','news.html':'services/guides.html','previous-travel-trips.html':'services/travel.html#trips','previous-umrah-trips.html':'services/gallery.html','questions.html':'services/faq.html','transport.html':'services/transport.html','travel-trips.html':'services/travel.html','umrah-booking.html':'services/umrah-enquiry.html','umrah-guide.html':'services/guides.html#umrah','umrah-past-trips.html':'services/gallery.html','umrah-programs.html':'?section=programs','umrah-trips-old.html':'?section=programs','umrah-trips.html':'?section=programs','visa.html':'services/visa.html','who-are-we.html':'services/about.html','umrah-catalogue/index.html':''}
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':1440,'height':900},service_workers='block',reduced_motion='reduce')
 # Serve the real legacy documents/scripts, but stop at the new portal URLs to
 # test navigation in isolation without waiting for any catalogue, remote or private data.
 def route(r):
  u=urlsplit(r.request.url)
  if u.hostname=='safiralharamain.com' and u.path.startswith(BASE) and r.request.is_navigation_request():return r.fulfill(body='<html><title>destination fixture</title></html>',content_type='text/html')
  return m.route(r)
 c.route('**/*',route);p=c.new_page()
 for src,tail in expected.items():
  p.goto(O+'/'+src,wait_until='domcontentloaded');p.wait_for_url(re.compile(re.escape(O+BASE)+'.*'),timeout=12000)
  actual=p.url;goal=O+BASE+tail;ok=actual==goal
  print(src,'->',actual,'PASS' if ok else 'MISMATCH '+goal,flush=True)
  if not a.before:assert ok,(src,actual,goal)
  out.append({'src':src,'actual':actual,'expected':goal,'ok':ok})
 # Every historical mapped domestic identifier (including numeric IDs).
 script=(m.P/'site-navigation-r104.js').read_text();dom=json.loads(re.search(r'const domestic=Object.freeze\((\{.*?\})\);',script).group(1))
 for id,path in dom.items():
  assert (m.P/path.lstrip('/')).is_file(),id
  p.goto(O+'/details.html?id='+id,wait_until='domcontentloaded');p.wait_for_url(O+path,timeout=12000)
  out.append({'src':'details.html?id='+id,'actual':p.url,'expected':O+path,'ok':True})
 # Real prior root query keys must survive; private and duplicate fields must not.
 src=O+'/index.html?trip=asl1448_13_jan21&adults=2&children=1&room=0&pay=installment&token=fixture-only&phone=01012345678&section=programs&section=companies'
 p.goto(src,wait_until='domcontentloaded');p.wait_for_url(re.compile(re.escape(O+BASE)+'.*'),timeout=12000);q=parse_qs(urlsplit(p.url).query);assert q=={'trip':['asl1448_13_jan21'],'adults':['2'],'children':['1'],'room':['0'],'pay':['installment']},q
 out.append({'src':'root safe query with private/duplicate fields','actual':q,'ok':True})
 # New valid ask flag is an explicit preview, not a booking.
 p.goto(O+'/index.html?trip=asl1448_13_jan21&room=0&ask=1',wait_until='domcontentloaded');p.wait_for_url(re.compile(re.escape(O+BASE)+'.*'),timeout=12000);q=parse_qs(urlsplit(p.url).query);flag=q.get('ask')==['1'];out.append({'src':'root ask preview','actual':q,'ok':flag});print('root ask preview preserved',flag,flush=True)
 if not a.before:assert flag
 for query in ['?ask=1','?trip=fixture&ask=2','?trip=fixture&ask=1&ask=1','?trip=fixture&ask=1&compare=fixture','?trip=fixture&ask=1&results=1']:
  p.goto(O+'/index.html'+query,wait_until='domcontentloaded');p.wait_for_url(re.compile(re.escape(O+BASE)+'.*'),timeout=12000);assert 'ask' not in parse_qs(urlsplit(p.url).query)
 c.close();b.close()
Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2))
