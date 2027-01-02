"""Regression for existing video routes, without loading a real video or contacting external services."""
import argparse
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);a=p.parse_args()
P=Path(__file__).resolve().parents[1];U='https://safiralharamain.com/umrah-catalogue/web-r1/'
def route(r):
 u=urlsplit(r.request.url)
 if u.hostname=='www.youtube-nocookie.com':return r.fulfill(body='<html>fixture only</html>',content_type='text/html')
 if u.hostname=='safiralharamain.com':
  if u.path.endswith('/native-video2'):return r.fulfill(body='<html>native bridge route fixture</html>',content_type='text/html')
  f=P/unquote(u.path.strip('/'));f=f/'index.html' if f.is_dir() else f
  if f.resolve().is_relative_to(P) and f.is_file():return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(Path(a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
 for size in (390,1440):
  c=b.new_context(viewport={'width':size,'height':900},service_workers='block');c.route('**/*',route);pg=c.new_page();pg.goto(U+'services/video.html?v=madina',wait_until='domcontentloaded');pg.wait_for_selector('#v48List .v48Item')
  assert pg.locator('#v48Screen iframe').count()==0
  assert 'النبوي' in pg.locator('#v48Title').inner_text();pg.locator('#v48Play').click()
  assert pg.locator('#v48Screen iframe').count()==1
  assert 'youtube-nocookie.com/embed/lsOqkXH9reI' in pg.locator('#v48Screen iframe').get_attribute('src')
  pg.locator('#v48Stop').click();assert pg.locator('#v48Screen iframe').count()==0 and pg.locator('#v48Preview').is_visible()
  menu=pg.locator('header .servicePanel238');menu.locator('summary').click();assert menu.locator('.v48HeaderLinks a').count()==2;assert menu.locator('.v48HeaderLinks a').first.is_visible();menu.locator('summary').click()
  print(size,'web click/play/stop existing links PASS (iframe fixture, no streaming)');c.close()
 for ua in ('SafirLiveApp/40','SafirLiveApp/40 SafirVideo/2'):
  c=b.new_context(viewport={'width':390,'height':844},user_agent='Mozilla/5.0 (Linux; Android 13; wv) AppleWebKit/537.36 '+ua,service_workers='block');c.route('**/*',route);pg=c.new_page();pg.goto(U+'services/video.html?v=madina',wait_until='domcontentloaded');pg.wait_for_selector('#v48List .v48Item')
  assert pg.locator('header.v48Header > .v48HeaderLinks a').count()==2 and pg.locator('header.safirStatic266').count()==0
  pg.locator('#v48Play').click()
  if 'SafirVideo/2' in ua:pg.wait_for_url(U+'native-video2?key=madina')
  else:assert 'مش متاح' in pg.locator('#v48Status').inner_text() and pg.locator('#v48Screen iframe').count()==0
  print(ua,'existing native route and layout PASS (simulated UA; no physical app)');c.close()
 b.close()
