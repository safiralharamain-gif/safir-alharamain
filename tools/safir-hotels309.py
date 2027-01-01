"""Verify 37 hotel intake profiles; offline fixtures do not alter data or make bookings."""
import argparse,importlib.util,sys,json,re,html,hashlib
from pathlib import Path
from urllib.parse import urlsplit
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);a=p.parse_args()
sys.argv=['fixture','--chrome',a.chrome,'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
root=m.P; web=root/'umrah-catalogue/web-r1'; d=json.loads((root/'docs/safir-hotel-intake309.json').read_text())
assert len(d['records'])==37 and d['matched']==17 and d['new']==20
index=(web/'hotels/index.html').read_text()
ids=re.findall(r'class="program-card hotel-directory-item" data-id="([^"]+)"',index)
assert len(ids)==len(set(ids))==134
assert hashlib.sha256((web/'data.js').read_bytes()).hexdigest()=='157f20592aa55c699fb447b26bccf2900790b659d900fd76cb8bdce5fda4f3b2'
for row in d['records']:
 s=(web/'hotels'/row['slug']/'index.html').read_text()
 assert row['identity'] in ids and s.count('class="facts hotelImport309"')==1 and len(row['photoLinks'])==3
 assert all(html.escape(u,quote=True) in s for u in row['photoLinks'])
 assert all(urlsplit(u).hostname=='zuwaralnabiumrah.com' for u in row['photoLinks'])
 assert s.count('id="share"')==1 and s.count('id="programmes"')==1
 if not row['existing']:assert 'noindex,follow' in s and 'بيانات مبدئية' in s
 print('STATIC',row['position'],row['name'],flush=True)
# Source photo transport fixture allows three explicit images, never on initial load.
png=__import__('base64').b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aUywAAAAASUVORK5CYII=')
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');requested=[]
  def route(r):
   if urlsplit(r.request.url).hostname=='zuwaralnabiumrah.com':
    requested.append(r.request.url);return r.fulfill(body=png,content_type='image/png')
   return m.route(r)
  c.route('**/*',route)
  page=c.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.goto(m.U+'hotels/',wait_until='domcontentloaded');page.wait_for_selector('.hotel-directory-item')
  page.locator('#hotel-search').fill('سنود الروضة'); page.wait_for_timeout(350)
  visible=page.locator('.hotel-directory-item:visible')
  assert any('سنود الروضة' in t for t in visible.all_inner_texts()),visible.all_inner_texts()
  page.locator('#hotel-search').fill('');page.locator('#hotel-city').select_option('المدينة المنورة'); page.wait_for_timeout(300)
  assert page.locator('.hotel-directory-item[data-name="زوار العالمي"]').is_visible()
  assert not requested,requested
  for pos in [1,9,26,27,35,37]:
   row=d['records'][pos-1];requested.clear()
   page.goto(m.U+'hotels/'+row['slug']+'/',wait_until='domcontentloaded')
   gallery=page.locator('.hotelGallery309');assert gallery.count()==1
   assert not gallery.locator('img').count() and not requested
   gallery.locator('summary').click();gallery.scroll_into_view_if_needed()
   page.wait_for_function("document.querySelectorAll('.hotelGallery309 img').length===3")
   page.wait_for_timeout(250)
   assert set(requested)==set(row['photoLinks']),(pos,requested)
   assert page.evaluate('()=>document.documentElement.scrollWidth<=window.innerWidth+2'),(pos,w)
   assert page.locator('#programmes').count()==1 and page.locator('#share').count()==1
   gallery.locator('a').first.click()
   page.wait_for_selector('.hotelGallery309-lightbox[open]')
   assert page.url.endswith(row['slug']+'/')
   page.locator('.hotelGallery309-lightbox button').click()
   assert not page.locator('.hotelGallery309-lightbox[open]').count()
   assert not errs,errs
   print(w,'PASS',pos,row['name'],flush=True)
  c.close()
 b.close()
print('37 static + 12 browser visits; no production writes or external requests in fixture',flush=True)
