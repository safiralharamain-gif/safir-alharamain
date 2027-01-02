import sys,importlib.util,json,argparse,os
from pathlib import Path
parser=argparse.ArgumentParser(description="R337 visual and family/compare action regression")
parser.add_argument('--chrome',required=True)
parser.add_argument('--out',required=True)
args=parser.parse_args()
ROOT=Path(__file__).resolve().parents[1]
DIR=Path(args.out).resolve();DIR.mkdir(parents=True,exist_ok=True)
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
s=importlib.util.spec_from_file_location('fixture',str(ROOT/'tools/safir-regression293.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
ids=['alex415_101_0','alex415_101_1','alex415_101_2','asl1448_13_jan21']
def setv(p,sel,v):
 p.locator(sel).evaluate('(e,v)=>{e.value=String(v);e.dispatchEvent(new Event("change",{bubbles:true}))}',v)
def metrics(p):
 return p.evaluate("""()=>({view:document.body.dataset.view,over:document.documentElement.scrollWidth-innerWidth,icons:document.querySelectorAll('#page .livingIcon336').length,price:document.querySelector('#total')?.innerText||'',cards:[...document.querySelectorAll('.webCompareGridR2>.refCard332')].map(c=>({id:c.dataset.offer234,width:c.getBoundingClientRect().width,overflow:c.scrollWidth-c.clientWidth,bad:[...c.querySelectorAll('.refPrices332>div b,.safirCardSummary234>strong,.safirTools235 button,.safirCardActions235 button,.v1CardLodging b')].filter(e=>{let r=e.getBoundingClientRect(),b=c.getBoundingClientRect();return r.left<b.left-1||r.right>b.right+1||e.scrollWidth>e.clientWidth+2}).map(e=>e.innerText),price:[...c.querySelectorAll('.refPrices332>div b')].map(e=>e.innerText),photo:c.querySelector('img')?.getBoundingClientRect().width})),selection:getComputedStyle(document.querySelector('#page')).gridTemplateColumns})""")
report=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,dark in [(1280,False),(1440,False),(1440,True),(1920,False),(390,False)]:
  c=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(m.U+'?trip=asl1448_13_jan21',wait_until='domcontentloaded',timeout=60000);p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.evaluate('document.fonts.ready')
  if dark: p.locator('#appearanceMode121').first.click()
  p.wait_for_selector('.safirDetailArt237');p.wait_for_timeout(300);d=metrics(p);assert d['over']<=1,d
  if width>=1280: assert d['icons']>=7,d
  if width==1440:p.screenshot(path=str(DIR/f'r337-details-{dark}.png'))
  p.evaluate("go('calc')");p.wait_for_selector('.trip72Panel');p.wait_for_timeout(200);setv(p,'#trip72Adults',2);setv(p,'#trip72Room',2);setv(p,'#trip72Pay','installment');setv(p,'[data-family81=c]',1);setv(p,'[data-family81=ca]',7);setv(p,'[data-family81=cb]','no');p.wait_for_timeout(300)
  ca=metrics(p);assert ca['over']<=1,ca
  assert '143,500' in ca['price'] and '66,000' in ca['price'] and '8,800' in ca['price'],ca
  if width>=1280:assert ca['icons']>=6,ca
  if width==1440:p.screenshot(path=str(DIR/f'r337-calculator-{dark}.png'))
  p.locator('select[aria-label="البرنامج في حاسبة الأسرة"]').select_option('alex415_101_0');p.wait_for_timeout(400);state=p.evaluate("()=>({s:familyCalc169.s,id:familyCalc169.id,invalid:[...document.querySelectorAll('[aria-invalid=true]')].map(e=>e.outerHTML),pending:!!window.safirRevisionPending50?.(),fresh:window.SafirControl81?.fresh(),can:trip81CanAct(detail),notice:document.querySelector('.toast')?.innerText})");assert state['id']=='alex415_101_0',state
  for id in ids:p.evaluate('id=>toggleState121(id,false)',id)
  p.evaluate("go('compare')");p.wait_for_selector('.webCompareGridR2');p.wait_for_timeout(250);co=metrics(p);assert co['over']<=1,co
  if width>=1280:assert len(co['cards'])==4 and all(not x['bad'] and len(x['price'])==3 for x in co['cards']),co
  if width==1440:p.screenshot(path=str(DIR/f'r337-compare-{dark}.png'))
  p.get_by_text('قارن الآن (4)',exact=True).click();p.wait_for_selector('.compareDecision240');p.wait_for_timeout(250);su=metrics(p);assert su['over']<=1,su
  if width>=1280:assert su['icons']>=6,su
  assert p.locator('.webCompareTableR2 thead th').count()==5
  p.locator('.compareDiffToggle218 input').check();p.wait_for_timeout(200);assert p.locator('.webCompareTableR2').count()==1
  if width==1440:p.screenshot(path=str(DIR/f'r337-summary-{dark}.png'))
  assert not errors,errors
  result={'width':width,'dark':dark,'detail':d,'calculator':ca,'transfer':state,'compare':co,'summary':su,'pageErrors':errors}
  report.append(result);print(width,dark,'passed',flush=True)
  c.close()
 b.close()
(DIR/'r337-visual-test.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
