"""Exercise menu/account controls on guide/hotel pages using only local fixture data."""
import argparse
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);a=p.parse_args()
P=Path(__file__).resolve().parents[1];U='https://safiralharamain.com/umrah-catalogue/web-r1/'
def route(r):
 u=urlsplit(r.request.url)
 if u.hostname=='safiralharamain.com':
  f=P/unquote(u.path.strip('/'));f=f/'index.html' if f.is_dir() else f
  if f.resolve().is_relative_to(P) and f.is_file():return r.fulfill(path=f)
 return r.abort()
paths=['guides/index.html','guides/umrah-from-cairo/index.html','hotels/index.html','hotels/makkah/abraj-al-wahda/index.html','hotels/madinah/al-marsa-advertised/index.html']
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(Path(a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block');c.route('**/*',route);pg=c.new_page()
  for path in paths:
   pg.goto(U+path,wait_until='domcontentloaded');pg.wait_for_selector('header.safirHydrated266',timeout=10000)
   menu=pg.locator('header .servicePanel238');menu.locator('summary').click();link=menu.locator('.serviceMenuToolsV1 a').first;assert link.is_visible() and link.get_attribute('href');menu.locator('summary').click()
   log=pg.locator('header .entryMenuDetails231');log.locator('summary').click();hrefs=log.locator('.entryMenuLinks231 > a').evaluate_all('(es)=>es.map(e=>e.href)')
   assert len(hrefs)==3 and 'mode=customer' in hrefs[0] and 'mode=company' in hrefs[1] and 'affiliate.html#request' in hrefs[2],hrefs
   log.locator('summary').click();assert not pg.evaluate('document.documentElement.scrollWidth>innerWidth+1')
   pg.reload(wait_until='domcontentloaded');pg.wait_for_selector('header.safirHydrated266');assert pg.locator('header .entryMenu231').count()==1
   print(w,path,'menu/account/reload PASS',flush=True)
  c.close()
 b.close()
