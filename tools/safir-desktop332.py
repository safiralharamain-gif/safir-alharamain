import sys,importlib.util,json,argparse,tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--artifacts');args=parser.parse_args()
DIR=Path(args.artifacts) if args.artifacts else Path(tempfile.mkdtemp(prefix='safir332-'));DIR.mkdir(parents=True,exist_ok=True)
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
s=importlib.util.spec_from_file_location('fixture',str(ROOT/'tools/safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (1536,1366):
  c=b.new_context(viewport={'width':w,'height':1024 if w==1536 else 900},service_workers='block',reduced_motion='reduce',device_scale_factor=1);c.route('**/*',m.route);p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(m.U,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#search234');p.evaluate('document.fonts.ready')
  # The welcome option is local only in this isolated test.
  guest=p.locator('.loc201Guest')
  if guest.count() and guest.first.is_visible():guest.first.click()

  p.wait_for_selector('.refHero332');p.evaluate("()=>new Promise((res,rej)=>{const i=new Image();i.onload=res;i.onerror=rej;i.src='/umrah-catalogue/web-r1/hero-decor332.webp'})")
  p.wait_for_timeout(250);p.screenshot(path=str(DIR/f'integrated-home-{w}.png'))
  p.locator('#moreSearch234').click(timeout=12000);p.wait_for_selector('#advanced234:not([hidden])',timeout=12000);p.wait_for_timeout(300);assert p.evaluate('document.documentElement.scrollWidth===innerWidth')
  p.screenshot(path=str(DIR/f'integrated-advanced-{w}.png'));p.locator('#moreSearch234').click(timeout=12000);p.wait_for_selector('#advanced234[hidden]',state='attached',timeout=12000)

  r=p.evaluate("""()=>({viewport:innerWidth,pageWidth:document.documentElement.scrollWidth,hero:document.querySelector('#v1Opening').getBoundingClientRect().toJSON(),search:document.querySelector('#search234').getBoundingClientRect().toJSON(),services:document.querySelector('#serviceStrip139').getBoundingClientRect().toJSON(),actions:[...document.querySelectorAll('#search234 button')].filter(b=>b.offsetWidth).map(b=>[b.textContent,b.getBoundingClientRect().width,b.getBoundingClientRect().height]),cards:document.querySelectorAll('#results .refCard332').length})""")
  # First three cards from actual results, no sample prices or data changes.
  p.evaluate("()=>window.scrollTo(0,document.querySelector('#results .refCard332').getBoundingClientRect().top+scrollY-105)");p.wait_for_timeout(250);p.wait_for_function("()=>Array.from(document.querySelectorAll('#results .refCard332 .safirCardPhoto234 img')).slice(0,3).every(e=>e.complete&&e.naturalWidth>0)",timeout=20000)
  p.screenshot(path=str(DIR/f'integrated-cards-{w}.png'));p.wait_for_selector('#results .refCard332')
  c1=p.locator('#results .refCard332').first;cid=c1.get_attribute('data-offer234')
  c1.locator('[data-action-icon220=favorite]').click();assert p.evaluate('(id)=>fav.includes(id)',cid)
  p.locator(f'#results [data-offer234="{cid}"] [data-action-icon220=favorite]').first.click();assert not p.evaluate('(id)=>fav.includes(id)',cid)
  p.locator(f'#results [data-offer234="{cid}"] [data-action-icon220=compare]').first.click();assert p.evaluate('(id)=>pair.includes(id)',cid)
  p.locator(f'#results [data-offer234="{cid}"] [data-action-icon220=compare]').first.click();assert not p.evaluate('(id)=>pair.includes(id)',cid)
  p.evaluate('goHomeWebR2()');p.wait_for_selector('#query234');p.locator('#query234').fill('٣٦٨');p.locator('#query234').press('Enter');p.wait_for_function("active==='details'&&detail==='alex415_101_0'",timeout=15000)
  r['search368']=True;r['favCompare']=True;r['advancedExpandedClosed']=True;r['errors']=errs;assert not errs,errs
  out.append(r);print(json.dumps(r,ensure_ascii=False),file=sys.stderr,flush=True);c.close()
 b.close()
print(json.dumps(out,ensure_ascii=False,indent=2))
