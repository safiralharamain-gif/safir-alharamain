"""Ensure the directory/profile remain usable if the background gallery stylesheet fails."""
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
import argparse
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);a=p.parse_args()
P=Path(__file__).resolve().parents[1];U='https://safiralharamain.com/umrah-catalogue/web-r1/'
def route(r):
 u=urlsplit(r.request.url);f=P/unquote(u.path.strip('/'));f=f/'index.html' if f.is_dir() else f
 if f.name=='hotel-photo115.css':return r.abort()
 if u.hostname=='safiralharamain.com' and f.resolve().is_relative_to(P) and f.is_file():return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(Path(a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
 for path in ('hotels/index.html','hotels/madinah/al-mokhtara-western/index.html','hotels/makkah/al-zair-plaza/index.html'):
  c=b.new_context(viewport={'width':390,'height':844},service_workers='block');c.route('**/*',route);pg=c.new_page();pg.goto(U+path,wait_until='domcontentloaded');pg.wait_for_timeout(1500)
  assert pg.locator('h1').is_visible() and pg.locator('header .servicePanel238 summary').is_visible()
  if path.endswith('hotels/index.html'):assert pg.locator('.hotel-directory-item').count()>=100
  else:assert pg.locator('.facts').count()>=1 and pg.locator('#programmes').count()==1
  assert pg.locator('.hotelCitySection189,.hotelMedia115').count()==0
  assert not pg.evaluate('document.documentElement.scrollWidth>innerWidth+1')
  print(path,'CSS failure leaves content and navigation, no unstyled gallery PASS',flush=True);c.close()
 b.close()
