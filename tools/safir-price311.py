"""Audit price, room labeling, artwork dimensions and non-cropping across published catalogue."""
import sys,importlib.util,argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for viewport in [390,1440]:
  c=b.new_context(viewport={'width':viewport,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_function('()=>typeof window.SafirCompactCard235==="function"')
  for room in [0,1,2]:
   v=p.evaluate('''r=>{const all=data(),page=document.getElementById('page');page.innerHTML='<div id="audit311" class="shopGrid110" style="display:grid;grid-template-columns:minmax(0,1fr)"></div>';const h=document.getElementById('audit311');h.innerHTML=all.map(o=>SafirCompactCard235(o,r)).join('');const num=s=>Number(String(s).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[^0-9.]/g,''));const rows=[...h.querySelectorAll('.safirCard235')].map((c,i)=>{const o=all[i],price=c.querySelector('.safirPrice235')?.textContent?.trim()||'',basis=c.querySelector('.safirPricePanel294 small')?.textContent||'',pic=c.querySelector('.safirCardPhoto234 img'),css=getComputedStyle(pic),ref=o.prices[r],label=['الرباعية','الثلاثية','الثنائية'][r],expected=Number.isFinite(ref)&&ref>0;return{id:o.id,price,basis,ref,expected,ok:expected?num(price)===ref&&basis.includes(label):price.includes('الطلب')&&basis.includes(label),fit:css.objectFit,mask:css.maskImage,art:c.querySelector('.shopArtwork110').getBoundingClientRect().height}});return{count:rows.length,priceBad:rows.filter(x=>!x.ok),pictureBad:rows.filter(x=>x.fit!=='contain'||x.mask==='none').slice(0,20),missing:rows.filter(x=>!x.expected).length,heights:[...new Set(rows.map(x=>Math.round(x.art)))]}}''',room)
   print('price',viewport,room,v,flush=True)
   for w in [278,332,362,375]:
    g=p.evaluate('''w=>{const h=document.getElementById('audit311');h.style.width=w+'px';let bad=[];for(const c of h.querySelectorAll('.safirCard235')){const a=c.querySelector('.shopArtwork110').getBoundingClientRect(),t=c.querySelector('.safirCardSummary234'),bar=c.querySelector('.safirTools235').getBoundingClientRect(),price=t.querySelector('.safirPrice235').getBoundingClientRect(),basis=t.querySelector('.safirPricePanel294>small').getBoundingClientRect(),panel=t.querySelector('.safirPricePanel294').getBoundingClientRect(),title=t.querySelector('strong').getBoundingClientRect();if(panel.bottom>bar.top+1||basis.bottom>panel.bottom+1||price.top<panel.top-1||bar.left<a.left-1||bar.right>a.right+1||price.top<title.bottom-1||title.top<a.top-1||t.scrollHeight>t.clientHeight+2)bad.push({id:c.dataset.offer234,overflow:t.scrollHeight-t.clientHeight})}return bad}''',w)
    print('geometry',viewport,room,w,'bad',len(g),g[:5],flush=True);out.append(dict(viewport=viewport,room=room,width=w,bad=g))
   assert not v['priceBad'],v
  c.close()
 # Domestic prices: all currently published records and accommodation choices.
 manifest=json.loads((m.P/'umrah-catalogue/web-r1/services/domestic-share283-manifest.json').read_text())
 prices={(v['id'],v['room']):v['price'] for v in manifest.values()}
 for w in [390,1440]:
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('.dxArt235 .dxSelectedRate235')
  for r,l in [('single','فردي'),('double','ثنائي'),('triple','ثلاثي')]:
   p.locator('#dx-budget-tier').select_option(r);p.wait_for_timeout(200)
   cards=p.locator('[data-dx-card] .dxArt235').evaluate_all("""es=>es.map(e=>{const a=e.closest('[data-dx-card]'),img=e.querySelector('.dxVisual190 img'),p=e.querySelector('.dxSelectedRate235');const n=s=>Number(s.replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632)).replace(/[^0-9.]/g,''));return{id:a.dataset.id,price:n(p.querySelector('strong').textContent),label:p.querySelector('small').textContent,fit:img?getComputedStyle(img).objectFit:''}})""")
   assert len(cards)==5,[(x['id'],x['price']) for x in cards]
   assert all((x['id'],r) in prices and prices[x['id'],r]==x['price'] and l in x['label'] and (not x['fit'] or x['fit']=='contain') for x in cards),cards
   print('domestic',w,r,len(cards),'PASS',flush=True)
  c.close()
 b.close()
print('TOTAL',len(out),'bad',sum(len(x['bad']) for x in out),flush=True)

# Every existing static 1200×630 approved Umrah artwork still matches its data price, file hash and short-link path.
from PIL import Image
import hashlib
models=json.loads((m.P/'tools/trip-art-models269.json').read_text())['programs'];pins=json.loads((m.P/'tools/trip-og-pins269.json').read_text())['pins'];d=json.loads((m.P/'umrah-catalogue/web-r1/data.js').read_text().splitlines()[0].removeprefix('const bundledFeed=').removesuffix(';'));offers={x['id']:x for x in d['offers']}
for model in models:
 x=pins[model['id']];f=m.P/x['path'].lstrip('/');assert model['quad']==x['quad']==offers[model['id']]['prices'][0] and hashlib.sha256(f.read_bytes()).hexdigest()==x['sha256'];assert Image.open(f).size==(1200,630);assert x['path'] in (m.P/'p'/x['ref']/'index.html').read_text()
print('static approved 369 artwork and links PASS',flush=True)
