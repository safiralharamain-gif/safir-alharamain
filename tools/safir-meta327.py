"""Audit programme metadata, immutable share-image pins, and dynamic final-page SEO on desktop."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import argparse,sys,importlib.util,json,re,hashlib
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);a=ap.parse_args();sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
O='https://safiralharamain.com';ROOT='/umrah-catalogue/web-r1/'
class Doc(HTMLParser):
 def __init__(self):super().__init__();self.meta={};self.canon='';self.h1=0;self.title='';self.intitle=False;self.href=''
 def handle_starttag(self,t,a):
  x=dict(a)
  if t=='meta':self.meta[x.get('property')or x.get('name')]=x.get('content','')
  if t=='link' and x.get('rel')=='canonical':self.canon=x.get('href')
  if t=='h1':self.h1+=1
  if t=='title':self.intitle=True
  if t=='a' and x.get('id')=='open-program':self.href=x.get('href')
 def handle_endtag(self,t):
  if t=='title':self.intitle=False
 def handle_data(self,d):
  if self.intitle:self.title+=d
s=(m.P/ROOT.strip('/')/'trip-preview-index204.js').read_text();pin=json.JSONDecoder().raw_decode(s.split('const entries=Object.freeze(',1)[1])[0]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':1440,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
 ids=p.evaluate('data().map(o=>o.id)');assert len(ids)==369
 bad=[];stat=[]
 for id in ids:
  if id not in pin:bad.append([id,'missing pin']);continue
  short,_,image,*_=pin[id];path=m.P/image.lstrip('/');img=path.read_bytes();hash16=hashlib.sha256(img).hexdigest()[:16]
  if hash16 not in path.name:bad.append([id,'image hash'])
  for url in ['/p/'+short+'/',ROOT+'trip/'+id+'/']:
   f=m.P/url.strip('/')/'index.html'
   if not f.is_file():bad.append([id,url,'missing HTML']);stat.append({'id':id,'path':url,'ok':False});continue
   doc=Doc();doc.feed(f.read_text());md=doc.meta
   good=doc.h1==1 and md.get('og:image')==O+image and md.get('twitter:image')==O+image and md.get('og:title')==doc.title and md.get('og:image:width')=='1200' and md.get('og:image:height')=='630' and doc.canon==O+url and md.get('og:url')==O+url and ('noindex' in md.get('robots','')) and id in doc.href
   if not good:bad.append([id,url,{'title':doc.title,'h1':doc.h1,'canon':doc.canon,'url':md.get('og:url'),'image':md.get('og:image'),'link':doc.href,'robots':md.get('robots')}])
   stat.append({'id':id,'path':url,'ok':good})
 print('static',len(stat),'issues',len(bad),bad[:5],flush=True)
 dynamic=[]
 for id in ['alex415_101_0','asl1448_13_jan21','asl1448_02','asl1448_07','asl1448_14_jan16',ids[-1]]:
  p.goto(O+'/p/'+pin[id][0]+'/',wait_until='domcontentloaded');p.wait_for_url(re.compile(re.escape(m.U)+'\\?trip='+re.escape(id)+'.*'),timeout=20000);p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('.safirDetailArt237 h1')
  x=p.evaluate("""()=>({title:document.title,h1:[...document.querySelectorAll('#page h1')].map(x=>x.textContent),canon:document.querySelector('link[rel=canonical]')?.href,og:document.querySelector('meta[property="og:title"]')?.content,image:document.querySelector('meta[property="og:image"]')?.content,ogurl:document.querySelector('meta[property="og:url"]')?.content,twitter:document.querySelector('meta[name="twitter:image"]')?.content})""")
  x['id']=id;dynamic.append(x);print('dynamic',x,flush=True)
 c.close();b.close()
Path(a.out).write_text(json.dumps({'static':stat,'bad':bad,'dynamic':dynamic},ensure_ascii=False,indent=2))
