"""R333 public desktop visuals, real controls, test fixture only; no external submissions."""
import sys,importlib.util,json,argparse,tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--artifacts');args=parser.parse_args()
DIR=Path(args.artifacts) if args.artifacts else Path(tempfile.mkdtemp(prefix='safir333-'));DIR.mkdir(parents=True,exist_ok=True)
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
s=importlib.util.spec_from_file_location('fixture',str(ROOT/'tools/safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for name in ['travel','hajj','hotels','store','haramain-guide']:
  for width in (1536,1366,390):
   c=b.new_context(viewport={'width':width,'height':1024 if width>=1280 else 844},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.goto(m.U+'services/'+name+'.html',wait_until='domcontentloaded');p.wait_for_selector('main.wrap');p.evaluate('document.fonts.ready');p.wait_for_timeout(650)
   d={'page':name,'width':width,'build':p.locator('meta[name=safir-site-build]').get_attribute('content'),'errors':err,'overflow':p.evaluate('document.documentElement.scrollWidth-innerWidth')}
   assert d['overflow']==0,d
   assert p.evaluate("document.documentElement.classList.contains('safirServiceRef332')")== (width>=1280),d
   if width>=1280:
    p.wait_for_selector('.refServiceIntro332')
    p.screenshot(path=str(DIR/f'R333-{name}-{width}-light.png'))
   if name=='travel':
    if width>=1280:
     p.locator('.refIslamic332').click();assert p.locator('#dx-islamic282').input_value()=='approved'
     p.locator('.refIslamic332').click();assert p.locator('#dx-islamic282').input_value()!='approved'
     rail=p.locator('.refDestinationTile333').first;assert rail.count()==1;rail.click();assert p.get_by_role('button',name='مرسى مطروح',exact=True).get_attribute('aria-pressed')=='true'
     p.evaluate("()=>document.querySelector('[data-dx-card]:not([hidden])').scrollIntoView({block:'start'})");p.wait_for_timeout(300);p.screenshot(path=str(DIR/f'R333-travel-ticket-{width}.png'))
    assert p.locator('[data-dx-card]').count()>=5
   if name=='hajj':assert p.locator('a[href="#request"]').count()>0
   if name=='hotels':assert p.locator('.hotelZoneGrid235>a').count()==4 and p.locator('.hotelZoneGrid235>a').first.get_attribute('href').startswith('../hotels/?city=')
   if name=='store':
    p.wait_for_selector('#productGrid>*');p.locator('#storeSearch').fill('إحرام');p.wait_for_timeout(150);assert p.locator('#productGrid>*').count()>0
    p.locator('#storeSearch').fill('')
   if name=='haramain-guide':assert p.locator('#makkah-visits').count()==1
   p.evaluate('scrollTo(0,0)');mode=p.locator('.serviceTheme207').first
   mode.wait_for(state='visible',timeout=10000);mode.click();p.wait_for_function("document.documentElement.dataset.safirTheme218==='dark'",timeout=10000)
   d['nightOverflow']=p.evaluate('document.documentElement.scrollWidth-innerWidth')
   assert d['nightOverflow']==0,d
   if width>=1280 and p.evaluate("document.documentElement.dataset.safirTheme218==='dark'"):
    assert not p.locator('.refServiceIntro332').first.is_visible()
    p.screenshot(path=str(DIR/f'R333-{name}-{width}-night.png'))
   assert not err,(name,width,err)
   out.append(d);print(json.dumps(d,ensure_ascii=False),file=sys.stderr,flush=True);c.close()
 b.close()
print(json.dumps(out,ensure_ascii=False,indent=2))
