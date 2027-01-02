"""Check first visit hero and the privacy choice, without accepting optional cookies."""
import sys,importlib.util,json,argparse,tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--artifacts');args=parser.parse_args()
DIR=Path(args.artifacts) if args.artifacts else Path(tempfile.mkdtemp(prefix='safir333-consent-'));DIR.mkdir(parents=True,exist_ok=True)
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
s=importlib.util.spec_from_file_location('fixture',str(ROOT/'tools/safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (1366,1536):
  c=b.new_context(viewport={'width':w,'height':900 if w==1366 else 1024},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page()
  p.goto(m.U,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('.refHero332');p.evaluate('document.fonts.ready');guest=p.locator('.loc201Guest').first;guest.wait_for(state='visible')
  r=p.evaluate("""()=>{let q=s=>document.querySelector(s),rect=s=>q(s).getBoundingClientRect();return {width:innerWidth,consent:getComputedStyle(q('#location52Consent')).position,heroTop:rect('#v1Opening').top,searchTop:rect('#search234').top,heroTextBottom:rect('.refHeroText332 p').bottom,featureTop:rect('.sf234Frame .sf234Phrase').top,overflow:document.documentElement.scrollWidth-innerWidth}}""")
  assert r['consent']=='fixed' and r['heroTextBottom']<=r['featureTop'] and r['overflow']==0,r
  p.screenshot(path=str(DIR/f'R333-consent-{w}.png'))
  guest.click();p.wait_for_selector('#location52Consent',state='hidden');p.wait_for_timeout(250)
  after=p.evaluate("(()=>({heroTop:document.querySelector('#v1Opening').getBoundingClientRect().top,searchTop:document.querySelector('#search234').getBoundingClientRect().top}))()")
  assert abs(after['heroTop']-r['heroTop'])<1 and abs(after['searchTop']-r['searchTop'])<1,(r,after)
  r['after']=after;r['dismissed']=True;out.append(r);c.close()
 b.close()
print(json.dumps(out,indent=2))
