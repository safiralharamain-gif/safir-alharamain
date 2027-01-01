"""Test store enquiry default recipient; never send a message or make a purchase."""
import sys,importlib.util,argparse
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (390,1440):
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();p.goto(m.U+'services/store.html',wait_until='domcontentloaded');p.wait_for_selector('#productGrid [data-add]')
  p.locator('#productGrid [data-add]').first.click();p.locator('#cartOpen').click();p.wait_for_selector('#listDialog[open]');p.locator('#prepareInquiry').click()
  sel=p.get_by_role('combobox',name='اختار جهة التواصل',exact=True).last;sel.wait_for(timeout=15000)
  assert sel.input_value()=='ahmed' and '01150337383' in sel.locator('option').first.inner_text() and sel.locator('option').count()==7
  print(w,'store inquiry owner default PASS (fixture only)',flush=True);c.close()
 b.close()
