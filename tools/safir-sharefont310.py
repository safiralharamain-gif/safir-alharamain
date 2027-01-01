"""Inspect actual Arabic canvas font used by the program share generator without sending."""
import sys,importlib.util,argparse
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','share']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (390,1440):
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route)
  c.add_init_script("""window.fontHits310=[];const f310=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,...args){if(/[\u0600-\u06ff]/.test(String(t)))window.fontHits310.push({font:this.font,loaded:document.fonts.check(this.font,String(t))});return f310.call(this,t,...args)}""")
  p=c.new_page();p.goto(m.U+'?trip=asl1448_13_jan21',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  p.locator('.safirDetailArt237 [data-action-icon220=share]').click();p.wait_for_selector('dialog.programShare129 .compare71Images img',timeout=30000);p.wait_for_function("document.querySelector('.programShare129 .compare71Images img')?.naturalWidth>0")
  hits=p.evaluate('window.fontHits310');assert len(hits)>=8 and all('Shamel' in x['font'] and x['loaded'] for x in hits),hits
  print(w,'Arabic canvas draws',len(hits),'exact Shamel loaded PASS',flush=True);c.close()
 b.close()
