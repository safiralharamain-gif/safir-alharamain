import sys,importlib.util,argparse
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--width',type=int,default=390);args=parser.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':args.width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_function('()=>!!window.SafirDomesticAdvisor299&&!!document.querySelector("#advisor296Launcher")',timeout=30000)
 def op():
  p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]')
 def ask(t):
  f=p.locator('.advisor296-form');f.locator('textarea').fill(t);f.get_by_role('button',name='ابعته').click();p.wait_for_function("()=>!document.querySelector('.advisor296-form button')?.disabled",timeout=30000)
  s=p.locator('.advisor296-assistant').last.inner_text();print(t,'=>',s,flush=True);return s
 op();s=ask('عاوز رحلة لسيوة من إسكندرية في يناير لثلاثة أشخاص في حدود 9000 للفرد');assert 'اختار التسكين' in s
 s=ask('ثلاثي');assert 'لقيتلك' in s;s=ask('فين إلى. طلبته');assert 'لقيتلك' in s
 k=p.locator('[data-advisor-domestic="dom-kadmar1247-siwa-shali-20270125"]').last
 assert k.count() and '7,750' in k.inner_text() and 'ثلاثي' in k.inner_text()
 assert k.locator('img').count()==1, k.inner_text()
 print('CARD',k.inner_text(),flush=True)
 assert 'حفظتلك' in ask('احفظ الرحله دي');assert p.evaluate('window.safirDomesticSelections190().favorite')==1;assert 'حفظتلك' in ask('احفظ الرحله دي');assert p.evaluate('window.safirDomesticSelections190().favorite')==1
 k=p.locator('[data-advisor-domestic="dom-kadmar1247-siwa-shali-20270125"]').last
 k.get_by_role('button',name='قارن',exact=True).click();assert p.evaluate('window.safirDomesticSelections190().compare')==1
 k=p.locator('[data-advisor-domestic="dom-kadmar1247-siwa-shali-20270125"]').last;k.get_by_role('button',name='لينك الرحلة').click();assert 'offer=dom-kadmar1247-siwa-shali-20270125' in p.locator('.advisor296-log a.advisor296-action').last.get_attribute('href')
 f=p.locator('.advisor296-form');f.locator('textarea').fill('جهز استفسار الرحله');f.get_by_role('button',name='ابعته').click();p.wait_for_selector('#advisor296Chat[open]',state='hidden');assert p.locator('#dx-family-tier').input_value()=='triple'
 assert p.locator('#dx-family-adults').input_value()=='3'
 print('actual selection',p.evaluate('window.safirDomesticSelections190()'),flush=True)
 p.reload(wait_until='domcontentloaded');p.wait_for_function('()=>!!window.SafirDomesticAdvisor299&&!!document.querySelector("#advisor296Launcher")');op()
 assert p.locator('[data-advisor-domestic="dom-kadmar1247-siwa-shali-20270125"]').count()>0
 # Budget and filters never silently relaxed; expired/unknown programs cannot be cards.
 assert p.evaluate("window.SafirDomesticAdvisor299.search({destination:'سيوة',origin:'الإسكندرية',room:1,budget:1000,basis:'person'}).ids.length") == 0
 assert p.evaluate("window.SafirDomesticAdvisor299.search({destination:'سيوة',room:1,islamic:true}).ids.every(id=>window.SafirDomesticAdvisor299.card(id,'triple').islamic)")
 assert p.evaluate("window.SafirDomesticAdvisor299.card('made-up','triple')") is None
 print('errors',errors,flush=True);assert not errors,errors
 b.close()
