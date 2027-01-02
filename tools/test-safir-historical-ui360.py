import sys,importlib.util,json,argparse
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--out',type=Path,required=True);args=parser.parse_args();args.out.mkdir(parents=True,exist_ok=True)
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','share']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().with_name('safir-regression293.py')));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
out=[]
with m.sync_playwright() as p:
 b=p.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,dark in [(320,False),(390,False),(390,True),(1440,False),(1440,True)]:
  c=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce',color_scheme='dark' if dark else 'light');c.route('**/*',m.route);pg=c.new_page();err=[];pg.on('pageerror',lambda e:err.append(str(e)));pg.goto(m.U,wait_until='domcontentloaded',timeout=60000)
  pg.wait_for_function('()=>window.safirReady83===true&&window.SafirControl81?.fresh()===true',timeout=60000)
  if dark:
   pg.evaluate("""()=>{if(!document.documentElement.classList.contains('darkType')&&!document.body.classList.contains('darkType')){const e=[...document.querySelectorAll('button')].find(x=>/الوضع الليلي|الوضع الداكن/.test(x.getAttribute('aria-label')||x.title||x.textContent));if(e)e.click()}}""")
  pg.evaluate("go('market117Page')")
  panel=pg.locator('#market-history360')
  panel.locator('summary').first.click()
  assert panel.is_visible() and panel.evaluate('(e)=>e.open')
  txt=panel.inner_text();print(width,dark,txt[:160],flush=True)
  assert 'مفيهاش تغيير' in txt and 'العينة المتجانسة مش كافية' in txt and 'مش أسعار للحجز النهارده' in txt
  panel.locator('details summary').click()
  assert panel.locator('details p').count()==7
  assert all('سجل في الأرشيف' in s for s in panel.locator('details p').all_inner_texts()[:4])
  assert pg.evaluate('()=>document.documentElement.scrollWidth<=innerWidth+1')
  assert panel.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  assert pg.locator('.market-season242').first.is_visible()
  pg.locator('.market-season242').first.locator('summary').click()
  assert pg.locator('.market-season-controls242 select').count()==4
  assert pg.locator('.market-season-bars242').inner_text()
  # current chart continues to respond without changing archived evidence
  pg.locator('.market-season-controls242 select').nth(2).select_option('unknown')
  assert pg.locator('.market-season-bars242').inner_text()
  assert panel.locator('details p').count()==7
  pg.screenshot(path=str(args.out/f'market-{width}-{dark}.png'),full_page=True)
  # restore page to initial state via normal navigation; archived panel still present
  pg.evaluate("go('home');go('market117Page')");assert pg.locator('#market-history360').count()==1
  assert not err,err
  out.append({'width':width,'darkRequested':dark,'bodyDark':pg.evaluate("()=>document.documentElement.classList.contains('darkType')||document.body.classList.contains('darkType')"),'historyFacts':True,'existingChart':True,'navigation':True,'errors':err})
  c.close()
 b.close()
(args.out/'ui-results.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
print('5 history UI and current chart cases PASS')
