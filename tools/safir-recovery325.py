"""Real Chromium service-worker migration and offline recovery; isolated localhost, never production data."""
from pathlib import Path
from urllib.parse import urlsplit
from http.server import ThreadingHTTPServer,BaseHTTPRequestHandler
from threading import Thread
import argparse,json,time,subprocess
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);ap.add_argument('--ask-before',action='store_true');a=ap.parse_args()
ROOT='/umrah-catalogue/web-r1/';R=Path(__file__).resolve().parents[1]/ROOT.strip('/')
worker=(R/'offline-recovery-sw.js').read_bytes();boot=(R/'offline-recovery.js').read_bytes();import re;target=re.search(rb'offline-recovery-sw\.js\?site=release(\d+)',boot).group(0).decode();old_worker=subprocess.check_output(['git','-C',str(R.parent.parent),'show','261270af9ce11485985f4219b1e7ab14d1dbcd8a:umrah-catalogue/web-r1/offline-recovery-sw.js'])
foreign=b'self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()));self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));'
shell=b'<html><title>ONLINE FIXTURE</title><p id="online">fixture online</p><script src="offline-recovery.js"></script></html>'
seed=b'<html><title>SEED FIXTURE</title></html>'
class H(BaseHTTPRequestHandler):
 def do_GET(self):
  u=urlsplit(self.path);p=u.path;h={}
  if p==ROOT+'offline-recovery.js':body=boot;kind='application/javascript'
  elif p==ROOT+'offline-recovery-sw.js':body=old_worker if u.query in ('site=release234','site=release237') else worker;kind='application/javascript'
  elif p in (ROOT+'foreign.js','/foreign-root.js',ROOT+'nested/foreign.js'):body=foreign;kind='application/javascript'
  elif p in (ROOT,ROOT+'index.html'):body=shell;kind='text/html'
  elif p=='/frame':body=('<html><iframe src="'+ROOT+'"></iframe></html>').encode();kind='text/html'
  else:body=seed;kind='text/html'
  self.send_response(200);self.send_header('Content-Type',kind);self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(body)
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),H);Thread(target=server.serve_forever,daemon=True).start();origin='http://127.0.0.1:'+str(server.server_port)
def regs(p):return p.evaluate("async()=>Promise.all((await navigator.serviceWorker.getRegistrations()).map(async r=>({scope:r.scope,script:r.active?.scriptURL||r.waiting?.scriptURL||r.installing?.scriptURL})))")
def register(p,path,scope):
 p.evaluate("async ([p,s])=>{const r=await navigator.serviceWorker.register(p,{scope:s,updateViaCache:'none'});await new Promise((ok,bad)=>{const timeout=setTimeout(()=>bad(Error('activation')),10000);const check=()=>{if(r.active?.state==='activated'){clearTimeout(timeout);ok()}else setTimeout(check,25)};check()})}",[path,scope])
def wait_script(p,suffix):
 deadline=time.monotonic()+15
 while time.monotonic()<deadline:
  ready=p.evaluate("async s=>(await navigator.serviceWorker.getRegistrations()).some(r=>r.active?.state==='activated'&&r.active.scriptURL.endsWith(s))&&navigator.serviceWorker.controller?.scriptURL.endsWith(s)",suffix)
  if ready:return
  p.wait_for_timeout(100)
 raise AssertionError(('worker did not activate',suffix,regs(p)))
def snap(p):return p.evaluate("()=>({saved:localStorage.getItem('fixture-choice'),cache:sessionStorage.getItem('fixture-tab')})")
res=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(Path(a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
 for mode in ['fresh','owned-old','owned-previous','owned-current','foreign-exact','foreign-parent','unrelated-nested','native','iframe']:
  kv={'service_workers':'allow','viewport':{'width':1440,'height':900}}
  if mode=='native':kv['user_agent']='Mozilla/5.0 (Linux; Android 13; wv) AppleWebKit/537.36 SafirLiveApp/40'
  c=b.new_context(**kv);p=c.new_page();p.goto(origin+ROOT+'seed.html')
  p.evaluate("async()=>{localStorage.setItem('fixture-choice','family:2');sessionStorage.setItem('fixture-tab','keep');await (await caches.open('fixture-other-cache')).put('/fixture-cache-sentinel',new Response('keep-cache'))}")
  if mode=='owned-old':register(p,ROOT+'offline-recovery-sw.js?site=release234',ROOT)
  if mode=='owned-previous':register(p,ROOT+'offline-recovery-sw.js?site=release237',ROOT)
  if mode=='owned-current':register(p,ROOT+target,ROOT)
  if mode=='foreign-exact':register(p,ROOT+'foreign.js',ROOT)
  if mode=='foreign-parent':register(p,'/foreign-root.js','/')
  if mode=='unrelated-nested':register(p,ROOT+'nested/foreign.js',ROOT+'nested/')
  before=regs(p);p.goto(origin+('/frame' if mode=='iframe' else ROOT+'?trip=asl1448_13_jan21&adults=2'))
  if mode in ['fresh','owned-old','owned-previous','owned-current','unrelated-nested']:
   wait_script(p,target)
   # Controller is the real network-only worker, not a mocked navigator.
   p.wait_for_function("()=>!!navigator.serviceWorker.controller",timeout=10000)
  else:p.wait_for_timeout(1800)
  after=regs(p);assert snap(p)=={'saved':'family:2','cache':'keep'},(mode,before,after,snap(p))
  if mode in ['foreign-exact','foreign-parent','native','iframe']:assert before==after,(mode,before,after)
  if mode in ['fresh','owned-old','owned-previous','owned-current']:assert len(after)==1 and after[0]['script'].endswith(target),(mode,after)
  if mode=='unrelated-nested':assert len(after)==2 and any(x['script'].endswith('nested/foreign.js') for x in after)
  assert p.evaluate("async()=>{const keys=await caches.keys(),r=await caches.match('/fixture-cache-sentinel');return keys.length===1&&keys[0]==='fixture-other-cache'&&await r?.text()==='keep-cache'}")
  item={'mode':mode,'before':before,'after':after,'storagePreserved':True,'unrelatedCachePreserved':True}
  if mode=='owned-old':
   c.set_offline(True);r=p.reload(wait_until='domcontentloaded',timeout=10000);assert r.status==503 and 'الاتصال غير متاح' in p.title() and p.locator('#retry').is_visible()
   assert '123,500' not in p.locator('body').inner_text() and snap(p)=={'saved':'family:2','cache':'keep'}
   c.set_offline(False);p.locator('#retry').click();p.wait_for_selector('#online');assert snap(p)=={'saved':'family:2','cache':'keep'}
   item['offline503RetryExactURL']=p.url.endswith('?trip=asl1448_13_jan21&adults=2')
   assert item['offline503RetryExactURL']
   ask=origin+ROOT+'?trip=asl1448_13_jan21&room=0&ask=1';c.set_offline(True)
   try:response=p.goto(ask,wait_until='domcontentloaded',timeout=10000);askRecovered=response.status==503 and p.locator('#retry').is_visible()
   except Exception:askRecovered=False
   item['askRecovery']=askRecovered
   assert askRecovered == (not a.ask_before),item
   if askRecovered:
    c.set_offline(False);p.locator('#retry').click();p.wait_for_selector('#online');assert p.url==ask
   else:c.set_offline(False);p.goto(origin+ROOT)
   c.set_offline(True)
   try:response=p.goto(origin+ROOT+'?token=fixture-only',wait_until='domcontentloaded',timeout=10000);blocked=response.status!=503
   except Exception:blocked=True
   assert blocked;item['unknownTokenNotRecovered']=True;c.set_offline(False)
   rejected=[]
   for query in ('?ask=1','?trip=fixture&ask=2','?trip=fixture&ask=1&ask=1','?trip=fixture&ask=1&compare=fixture'):
    p.goto(origin+ROOT);c.set_offline(True)
    try:response=p.goto(origin+ROOT+query,wait_until='domcontentloaded',timeout=10000);denied=response.status!=503
    except Exception:denied=True
    assert denied,query;rejected.append(query);c.set_offline(False)
   item['invalidAskFormsNotRecovered']=rejected

  print(mode,'PASS',item,flush=True);res.append(item);c.close()
 b.close()
server.shutdown();Path(a.out).write_text(json.dumps(res,ensure_ascii=False,indent=2))
