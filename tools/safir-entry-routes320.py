"""Exercise all 14 cold entry anchors and verify the chooser never interrupts direct trip/resume."""
import asyncio,sys
from pathlib import Path
from urllib.parse import urljoin
from playwright.async_api import async_playwright
import importlib.util
sp=importlib.util.spec_from_file_location('entry',str(Path(__file__).resolve().parent/'safir-entry320.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=str(Path(m.a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
  c=await b.new_context(viewport={'width':390,'height':844},service_workers='block');await c.route('**/*',m.route);p=await c.new_page();await p.goto(m.U,wait_until='commit');await p.wait_for_selector('#boot235Chooser',state='visible');links=await p.locator('.boot235Grid a').evaluate_all('(es)=>es.map(e=>[e.textContent.trim(),e.getAttribute("href")])');assert len(links)==14;await c.close()
  sem=asyncio.Semaphore(3)
  async def click(item):
   async with sem:
    label,href=item;c=await b.new_context(viewport={'width':390,'height':844},service_workers='block');await c.route('**/*',m.route);p=await c.new_page();await p.goto(m.U,wait_until='commit');await p.wait_for_selector('#boot235Chooser',state='visible');assert not await p.evaluate('window.safirReady83===true');await p.locator('.boot235Grid a[href="'+href+'"]').click(timeout=2500);await p.wait_for_url(urljoin(m.U,href),timeout=10000);print(label,'PASS',flush=True);await c.close()
  await asyncio.gather(*(click(i) for i in links))
  c=await b.new_context(viewport={'width':390,'height':844},service_workers='block');await c.route('**/*',m.route);p=await c.new_page()
  await p.goto(m.U+'?trip=alex415_101_0',wait_until='commit');await p.wait_for_selector('#boot235Quiet',state='visible');assert await p.evaluate("document.documentElement.dataset.bootEntry235==='quiet'");await p.wait_for_function('()=>window.safirReady83===true');assert await p.locator('.safirDetailArt237').count()==1
  await p.goto(m.U,wait_until='domcontentloaded');await p.wait_for_function('()=>window.safirReady83===true');await p.reload(wait_until='commit');await p.wait_for_selector('#boot235Quiet',state='visible');assert await p.evaluate("document.documentElement.dataset.bootEntry235==='quiet'")
  print('direct trip and same-session reload quiet PASS',flush=True);await c.close();await b.close()
asyncio.run(main())
