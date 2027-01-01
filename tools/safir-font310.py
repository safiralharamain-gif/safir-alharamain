"""Check actual Shamel regular/bold faces and visible body control font in representative public routes."""
import sys,importlib.util,argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);a.add_argument('--report');args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
w=m.P/'umrah-catalogue/web-r1'
routes=['?section=programs','?trip=asl1448_13_jan21','?section=companies','?section=favorites','?section=compare','hotels/','hotels/makkah/snood-al-rawda/','hotels/madinah/zowar-al-alami/']+['services/'+x.name for x in sorted((w/'services').glob('*.html')) if not x.name.startswith(('trip-legacy','domestic-archive','hotel-'))]+['guides/'+x.parent.name+'/' for x in sorted((w/'guides').glob('*/index.html'))]
results=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':390,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page()
 for route in routes:
  try:
   p.goto(m.U+route,wait_until='domcontentloaded',timeout=60000)
   if route.startswith('?'):p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
   x=p.evaluate('''async()=>{const text='عمرة سفير الحرمين',sample=Array.from(document.querySelectorAll('h1,h2,h3,button,label,p')).filter(e=>e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0&&/[\u0600-\u06ff]/.test(e.textContent)).slice(0,40);let regular=[],bold=[];try{regular=await document.fonts.load('400 16px Shamel',text);bold=await document.fonts.load('700 18px Shamel',text)}catch(_){};return {font:getComputedStyle(document.body).fontFamily,regular:regular.map(f=>[f.family,f.status,f.weight]),bold:bold.map(f=>[f.family,f.status,f.weight]),exceptions:[...new Set(sample.filter(e=>!/^["']?Shamel/i.test(getComputedStyle(e).fontFamily)).map(e=>({tag:e.tagName,cls:String(e.className).slice(0,60),font:getComputedStyle(e).fontFamily})).map(JSON.stringify))].map(JSON.parse)}}''')
   x['route']=route;results.append(x);print(route,'regular',len(x['regular']),'bold',len(x['bold']),x['font'],'exceptions',x['exceptions'][:5],flush=True)
  except Exception as e:results.append({'route':route,'error':str(e)});print('ERROR',route,str(e),flush=True)
 c.close();b.close()
print('SUMMARY',len(results),'without actual Shamel',[(x['route'],x.get('font')) for x in results if not x.get('regular') or not x.get('bold')],flush=True)
if args.report:Path(args.report).write_text(json.dumps(results,ensure_ascii=False,indent=2))
