"""Preview current requested desktop ticket layout in actual catalogue fixture, no writes."""
import sys,importlib.util,json,argparse
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent;DIR=ROOT.parent/'design332'
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);args=parser.parse_args();sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
s=importlib.util.spec_from_file_location('fixture',str(ROOT/'tools/safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (1280,1536,1920,390):
  c=b.new_context(viewport={'width':w,'height':900 if w!=390 else 844},service_workers='block',reduced_motion='no-preference');c.route('**/*',m.route);p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.goto(m.U,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .safirCard235');p.evaluate('document.fonts.ready')
  g=p.locator('.loc201Guest')
  if g.count() and g.first.is_visible():g.first.click()
  p.wait_for_timeout(700);p.mouse.move(w//2,400)
  z=p.evaluate("""()=>{let q=s=>document.querySelector(s),card=q('#results .refCard332'),a=q('.ayahTrack51'),p=q('.refTopUtilities336'),h=card?.querySelector('.safirCardPhoto234'),im=h?.querySelector('img'),r=card?.getBoundingClientRect(),pr=h?.getBoundingClientRect();return {w:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,utility:p?.innerText||'',columns:q('#results .shopGrid110')?getComputedStyle(q('#results .shopGrid110')).gridTemplateColumns.split(' ').length:null,cardWidth:r?.width,edge:pr&&r?[pr.left-r.left,r.right-pr.right]:null,clip:h?getComputedStyle(h).clipPath:null,fit:im?getComputedStyle(im).objectFit:null,animation:getComputedStyle(a).animationName,transform:getComputedStyle(a).transform,icons:card?.querySelectorAll('.refTicketIcon336').length||0,first:card?.dataset.offer234,firstFour:[...(q('#results .shopGrid110')?.children||[])].slice(0,4).every(e=>e.classList.contains('refCard332')),ratio:pr?pr.width/pr.height:null,shadow:card?getComputedStyle(card).boxShadow:null}}""")
  if w>=1280:
   assert z['overflow']==0 and z['columns']==4 and z['cardWidth']<=360 and z['clip']=='none' and z['fit']=='contain' and max(z['edge'])<=5 and 'رمضان متوقع' in z['utility'] and z['animation']=='ayahMove51' and z['icons']>=10 and z['firstFour'] and abs(z['ratio']-1.6)<.03 and z['shadow']!='none',z
   assert p.locator('#results .refCard332 .livingIcon336 .s336Flight').first.evaluate('e=>getComputedStyle(e).animationName')=='s336Flight'
   p.wait_for_timeout(700);assert p.locator('.ayahTrack51').evaluate('e=>getComputedStyle(e).transform')!=z['transform'],z
   p.screenshot(path=str(DIR/f'home336-{w}-top.png'));p.evaluate("window.scrollTo(0,document.querySelector('#results .shopGrid110').getBoundingClientRect().top+scrollY-105)");p.wait_for_timeout(150);p.screenshot(path=str(DIR/f'home336-{w}-cards.png'))
   p.locator('#query234').fill('٣٦٨');p.locator('#query234').press('Enter');p.wait_for_selector('.safirDetailArt237[data-offer234="alex415_101_0"]');p.wait_for_function("()=>!document.querySelector('.refTopUtilities336')");assert '42,500' in p.locator('[data-detail-price219]').inner_text()
   p.locator('.detailHead219 button').first.click();p.wait_for_selector('#results .safirCard235');p.wait_for_selector('.refTopUtilities336')
  else:assert z['overflow']==0 and not z['utility'] and not z['icons'],z
  z['errors']=errs;assert not errs,errs;out.append(z);print(json.dumps(z,ensure_ascii=False),file=sys.stderr,flush=True);c.close()
 # reduced-motion must keep static verse and no glint animation; dark contrast.
 c=b.new_context(viewport={'width':1440,'height':900},service_workers='block',reduced_motion='reduce');c.add_init_script("localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:true}))");c.route('**/*',m.route);p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.goto(m.U,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .refCard332');p.evaluate('document.fonts.ready')
 p.wait_for_timeout(300);z=p.evaluate("""()=>({w:innerWidth,theme:document.documentElement.dataset.safirTheme218,overflow:document.documentElement.scrollWidth-innerWidth,track:getComputedStyle(document.querySelector('.ayahTrack51')).display,staticVerse:getComputedStyle(document.querySelector('.ayahStatic51')).display,sheen:getComputedStyle(document.querySelector('.refHeroText332'),'::after').animationName,priceColor:getComputedStyle(document.querySelector('.refPrices332 b')).color,refColor:getComputedStyle(document.querySelector('.refCard332 [data-program-ref173]')).color})""");assert z['theme']=='dark' and z['overflow']==0 and z['track']=='none' and z['staticVerse']!='none' and z['sheen']=='none' and z['refColor']=='rgb(56, 40, 23)',z;assert p.locator('#results .refCard332 .livingIcon336 .s336Flight').first.evaluate('e=>getComputedStyle(e).animationName')=='none';p.screenshot(path=str(DIR/'home336-dark-top.png'));p.evaluate("window.scrollTo(0,document.querySelector('#results .shopGrid110').getBoundingClientRect().top+scrollY-105)");p.screenshot(path=str(DIR/'home336-dark-cards.png'));z['errors']=errs;assert not errs;out.append(z);c.close();b.close()
print(json.dumps(out,ensure_ascii=False,indent=2))
