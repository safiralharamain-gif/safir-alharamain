import sys,importlib.util,argparse
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':844},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page()
  p.goto(m.U+'services/transport.html',wait_until='domcontentloaded');p.wait_for_selector('.serviceTheme207');p.evaluate("localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:false,large:false,arabic:false}))")
  btn=p.locator('.serviceTheme207').first;btn.click();p.wait_for_function("document.documentElement.classList.contains('darkType')")
  assert p.evaluate("JSON.parse(localStorage.getItem('safir-umrah-web-r1:prefs09')).dark===true")
  p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  assert p.evaluate("document.body.classList.contains('darkType')")
  p.goto(m.U+'guides/umrah-from-cairo/',wait_until='domcontentloaded');p.wait_for_function("document.documentElement.classList.contains('darkType')")
  p.locator('.serviceTheme207').first.click();p.wait_for_function("!document.documentElement.classList.contains('darkType')")
  p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);assert not p.evaluate("document.body.classList.contains('darkType')")
  print(w,'PASS actual dark/light preference service->main->guide->main',flush=True);c.close()
 b.close()
