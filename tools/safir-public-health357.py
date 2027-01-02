#!/usr/bin/env python3
"""Safir public release health, local read-only fixture; no customer data or backend writes.

Checks same-origin static HTML/CSS assets and public route startup at a few viewports.
Reports only public paths, error class, counts, revision, and lab metrics. No query
strings, raw exception messages, form values, cookies, identifiers, or network writes.
On-route external requests are blocked except explicit empty public-control fixture.
"""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,urljoin,unquote
from collections import Counter,defaultdict
from datetime import datetime,timezone
import argparse,json,re,mimetypes,hashlib,sys
DEFAULT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser();parser.add_argument('--repo',type=Path,default=DEFAULT);parser.add_argument('--chrome',type=Path);parser.add_argument('--out',type=Path,required=True);parser.add_argument('--previous',type=Path,help='Previous sanitized report for issue recurrence counts');parser.add_argument('--live',action='store_true',help='Read public site files on safiralharamain.com only; never authenticate');args=parser.parse_args()
repo=args.repo.resolve();web=repo/'umrah-catalogue/web-r1';origin='https://safiralharamain.com';base=origin+'/umrah-catalogue/web-r1/'
release=json.loads((web/'site-live.json').read_text());build=release['build']
def public_path(raw,context):
 if not raw or not isinstance(raw,str):return None
 try:u=urlsplit(urljoin(context,raw))
 except ValueError:return None
 if u.scheme not in ('https','http') or u.hostname not in ('safiralharamain.com','www.safiralharamain.com'):return None
 path=unquote(u.path)
 if len(path)>280 or any(c in path for c in ('..','\\','\r','\n','\x00')):return None
 # Only publishable web paths; don't scan workspace internals or leak arbitrary paths.
 if path!='/' and not re.fullmatch(r'/[\w./%~\-]+',path):return None
 return path
def resolve(path):
 p=repo/path.lstrip('/')
 if not p.resolve().is_relative_to(repo):return None
 if p.is_dir():p=p/'index.html'
 return p if p.is_file() else None
class Scanner(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True);self.refs=[];self.versions=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  for attr in ('href','src','poster'):
   if attr not in a or not a[attr]:continue
   if tag not in ('a','link','script','img','source','video','audio','iframe'):continue
   if tag=='link' and a.get('rel') in ('dns-prefetch','preconnect'):continue
   self.refs.append((tag,attr,a[attr]))
  if tag=='meta' and a.get('property') in ('og:image','og:url'):self.refs.append((tag,a['property'],a.get('content','')))
  if tag=='meta' and a.get('name')=='safir-site-build':self.versions.append(a.get('content'))
issues=Counter();sources=defaultdict(set);refs=Counter();versions=Counter();sample=[];observed=set()
def issue(kind,target,source):
 if not target:target='(unclassified)'
 key=(kind,target);issues[key]+=1;sources[key].add(source)
def check(raw,context,source,kind):
 path=public_path(raw,context)
 if path is None:return
 refs[kind]+=1
 if resolve(path) is None:issue('missing_'+kind,path,source)
htmls=sorted(set(web.rglob('*.html'))|set((repo/'p').glob('*/index.html')))
for p in htmls:
 source='/'+p.relative_to(repo).as_posix();s=Scanner();s.feed(p.read_text(errors='replace'))
 for v in s.versions:
  if isinstance(v,str) and v.isdigit():versions[v]+=1
  else:issue('invalid_page_version',source,source)
 if p==web/'index.html' and s.versions!=[str(build)]:issue('main_release_mismatch',source,source)
 for tag,attr,v in s.refs:check(v,origin+source,source,'link' if tag=='a' or attr=='og:url' else 'asset')
csses=sorted(web.rglob('*.css'))
for p in csses:
 source='/'+p.relative_to(repo).as_posix()
 s=re.sub(r'/\*.*?\*/','',p.read_text(errors='replace'),flags=re.S)
 for m in re.finditer(r'url\(\s*([\'"]?)([^)\'"\s]+)\1\s*\)',s,re.I):
  if not m[2].startswith('#'):check(m[2],origin+source,source,'css_asset')
if args.chrome:
 from playwright.sync_api import sync_playwright
 wire={'fields':{'revision':{'integerValue':'0'},'programId':{'stringValue':''},'auditId':{'stringValue':''},'updatedAt':{'timestampValue':'1970-01-01T00:00:00.000Z'}}}
 # Paths are explicit public routes, never account interactions or private forms.
 routes=['','?trip=alex415_101_0','guides/','guides/umrah-installments/','hotels/','services/hajj.html','services/travel.html','services/store.html','services/flights.html','services/transport.html','services/contact.html','services/company-login.html','services/affiliate.html']
 def route(req):
  u=urlsplit(req.request.url)
  if u.hostname=='firestore.googleapis.com':
   cors={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
   if u.path.endswith('/controlManifest/current'):return req.fulfill(json=wire,headers=cors)
   if u.path.endswith(':runQuery'):return req.fulfill(json=[{'readTime':'2027-01-02T00:00:00Z'}],headers=cors)
  if u.hostname=='safiralharamain.com' and req.request.method=='GET':
   path=public_path(req.request.url,base);f=resolve(path) if path else None
   if f:return req.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
   return req.fulfill(status=404,body='')
  return req.abort()
 init="""window.health357={lcp:0,shifts:[]};for(const t of ['largest-contentful-paint','layout-shift'])try{new PerformanceObserver(l=>{for(const e of l.getEntries()){if(t==='largest-contentful-paint')health357.lcp=e.startTime;else if(!e.hadRecentInput)health357.shifts.push({t:e.startTime,v:e.value})}}).observe({type:t,buffered:true})}catch(_){}"""
 def cls(es):
  start=prev=total=best=0
  for e in es:
   if e['t']-prev>1000 or e['t']-start>5000:start=e['t'];total=0
   prev=e['t'];total+=e['v'];best=max(best,total)
  return round(best,4)
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=str(args.chrome.resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in (390,1440):
   for i,rel in enumerate(routes):
    c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',route);p=c.new_page();p.add_init_script(init)
    # Never retain actual URLs with query, nor exception text.
    source=('/umrah-catalogue/web-r1/'+rel.split('?')[0]) + (' [sample-trip]' if rel.startswith('?trip=') else '')
    def on_error(e):
     name=str(e).split(':',1)[0]
     name=name if name in ['TypeError','ReferenceError','SyntaxError','RangeError','URIError','Error'] else 'PageError'
     issue('js_error',name,source)
    p.on('pageerror',on_error)
    def on_response(x):
     u=urlsplit(x.url)
     if u.hostname=='safiralharamain.com' and x.status>=400:issue('http_'+str(x.status),public_path(x.url,base),source)
    p.on('response',on_response)
    try:
     p.goto(base+rel,wait_until='domcontentloaded',timeout=45000)
     if i<2:p.wait_for_function('()=>window.safirReady83===true',timeout=45000)
     p.wait_for_timeout(800)
     x=p.evaluate('''()=>({measure:health357,broken:[...document.images].filter(e=>e.complete&&e.naturalWidth===0&&e.currentSrc).map(e=>e.currentSrc),overflow:document.documentElement.scrollWidth>innerWidth+2,nodes:document.querySelectorAll('*').length,images:document.images.length})''')
     for u in x['broken']:
      q=public_path(u,base)
      if q:issue('failed_image',q,source)
     if x['overflow']:issue('horizontal_overflow',str(w),source)
     lcp=round(x['measure']['lcp']);shift=cls(x['measure']['shifts'])
     sample.append({'path':source,'viewport':w,'lcp_ms':lcp,'cls':shift,'elements':x['nodes'],'images':x['images'],'startup':'ok'})
     if lcp>2500:issue('lab_lcp_over_budget',source+' @'+str(w),source)
     if shift>0.1:issue('lab_cls_over_budget',source+' @'+str(w),source)
    except Exception:issue('startup_timeout_or_error',str(w),source);sample.append({'path':source,'viewport':w,'startup':'failed'})
    c.close()
  b.close()
live=[]
if args.live:
 import urllib.request,urllib.error,concurrent.futures,time
 class SameSite(urllib.request.HTTPRedirectHandler):
  def redirect_request(self,req,fp,code,msg,headers,newurl):
   u=urlsplit(newurl)
   if u.scheme!='https' or u.hostname!='safiralharamain.com'or u.username or u.password:raise urllib.error.HTTPError(req.full_url,code,'offsite redirect blocked',headers,fp)
   return super().redirect_request(req,fp,code,msg,headers,newurl)
 opener=urllib.request.build_opener(SameSite())
 paths=['/umrah-catalogue/web-r1/','/umrah-catalogue/web-r1/site-live.json','/umrah-catalogue/web-r1/data.js','/umrah-catalogue/web-r1/guides/','/umrah-catalogue/web-r1/guides/umrah-installments/','/umrah-catalogue/web-r1/hotels/']+['/umrah-catalogue/web-r1/services/'+n+'.html' for n in ['hajj','travel','store','flights','transport','contact','company-login','affiliate']]
 def probe(path):
  t=time.monotonic();result={'path':path}
  try:
   req=urllib.request.Request(origin+path,headers={'Accept-Encoding':'identity','Cache-Control':'no-cache','User-Agent':'Safir public health read-only'})
   with opener.open(req,timeout=20) as r:
    status=r.status;data=r.read(16000001)
   if len(data)>16000000:raise ValueError('oversize')
   local=resolve(path);result.update(status=status,exact_local=bool(local and hashlib.sha256(data).digest()==hashlib.sha256(local.read_bytes()).digest()),bytes=len(data))
  except urllib.error.HTTPError as e:result.update(status=e.code,exact_local=False)
  except Exception:result.update(status=None,exact_local=False)
  result['elapsed_ms']=round((time.monotonic()-t)*1000)
  return result
 with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:live=list(pool.map(probe,paths))
 for x in live:
  if x['status']!=200:issue('live_http_failure',x['path'],x['path'])
  elif not x['exact_local']:issue('live_differs_from_checkout',x['path'],x['path'])
previous={}
if args.previous:
 p=json.loads(args.previous.read_text())
 for item in p.get('issues',[]):
  # Use only known issue kind and public path/error class from own report.
  if isinstance(item,dict) and isinstance(item.get('kind'),str) and isinstance(item.get('target'),str) and isinstance(item.get('consecutive_checks'),int):
   previous[(item['kind'],item['target'])]=item['consecutive_checks']
report={'schema':1,'build':build,'revision':release['revision'],'checked_utc':datetime.now(timezone.utc).isoformat(),'scope':'public checkout; external resources excluded; no user data, real account or network writes; browser metrics local fixture samples only','static':{'html_documents':len(htmls),'css_files':len(csses),'links':refs['link'],'assets':refs['asset'],'css_assets':refs['css_asset'],'versions':dict(sorted(versions.items()))},'browser_samples':sample,'live_samples':live,'issues':[{'kind':k[0],'severity':'lab_warning' if k[0].startswith('lab_') else 'error','target':k[1],'occurrences':n,'consecutive_checks':previous.get(k,0)+1,'source_pages':sorted(sources[k])[:20]} for k,n in sorted(issues.items())]}
args.out.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print('static',report['static'],'browser',len(sample),'live',len(live),'issues',len(report['issues']))
for x in report['issues'][:20]:print(x['kind'],x['target'],x['occurrences'])
