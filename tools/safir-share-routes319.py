"""Exercise new programme and domestic share canvas masks, exact domestic/archived files; no sends."""
import argparse,sys,importlib.util,json,base64,hashlib
from pathlib import Path
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);a=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','share']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
dom=json.loads((m.P/'umrah-catalogue/web-r1/services/domestic-share283-manifest.json').read_text())
ar=json.loads((m.P/'umrah-catalogue/web-r1/services/archive-share289-manifest.json').read_text())
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route)
  p=c.new_page();urls=[];errs=[];p.on('request',lambda r:urls.append(r.url));p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(m.U+'?trip=asl1448_13_jan21',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.locator('.safirDetailArt237 [data-action-icon220=share]').click()
  p.wait_for_selector('dialog.programShare129 .compare71Images img',timeout=30000);p.wait_for_function("document.querySelector('.programShare129 .compare71Images img')?.naturalWidth>0")
  assert any('guide-cloud318.svg' in u for u in urls),urls[-15:]
  p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('[data-dx-card] .dxArtActions235')
  # Both exact pinned JPEG and fallback canvas paths, explicit fixture data only.
  obj=p.evaluate("""async()=>{const r=Object.values(SafirDomesticShare283)[0].record,t='double',staticCanvas=document.createElement('canvas'),blob=await SafirDomesticShareStyle285.exact(r,t,false,staticCanvas);const source=await SafirDomesticVisual190.load(r.destination,r.property);const portrait=new Image();portrait.src='/umrah-catalogue/web-r1/media/ahmed-suit-share289.webp';await portrait.decode();const dynamic=document.createElement('canvas');await SafirDomesticShareStyle285.draw(dynamic,r,t,r.roomPricesEGP[t],false,source,portrait);const hash=blob?[...new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join(''):null;return {id:r.id,hash,loaded:source.mask319?.naturalWidth>0,dynamic:[dynamic.width,dynamic.height,dynamic.toDataURL('image/jpeg',.9).length],static:[staticCanvas.width,staticCanvas.height]}}""")
  expected=next(v['sha256'] for v in dom.values() if v['id']==obj['id'] and v['room']=='double');assert obj['hash']==expected and obj['loaded'] and obj['static']==[1200,630] and obj['dynamic'][:2]==[1200,630] and obj['dynamic'][2]>10000,obj
  for name in list(ar)[:2]:
   p.goto(m.U+'services/'+name,wait_until='domcontentloaded');p.wait_for_selector('.safirPublicShare218');p.locator('.safirPublicShare218 button').first.click();p.wait_for_selector('.safirPublicShareDialog218 .safirSharePreview254 img')
   data=p.locator('.safirSharePreview254 img').get_attribute('src');assert hashlib.sha256(base64.b64decode(data.split(',')[1])).hexdigest()==ar[name]['sha256']
   assert any(ar[name]['image']+'?site=fade319' in u for u in urls)
  assert not errs,errs
  print(w,'programme SVG loaded; domestic exact SHA + dynamic mask; 2 archive previews exact PASS',flush=True);c.close()
 b.close()
