"""Audit live user-facing card templates across featured, rails, archives, hotel profiles."""
import argparse,sys,importlib.util,json
from pathlib import Path
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out');ap.add_argument('--after',action='store_true');a=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  for dark in [False,True]:
   c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);c.add_init_script("try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:"+str(dark).lower()+",large:false,arabic:false}));}catch(_){}")
   p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .safirCard235')
   # Actual featured disclosure and lazy shelves.
   det=p.locator('.featuredDisclosure238').first;det.wait_for();det.locator('summary').click();p.wait_for_selector('#discoverRail101 .safirCard235')
   shelf=p.locator('#homeShelf73');shelf.scroll_into_view_if_needed()
   button=p.locator('.safirShelfPlaceholder256 button')
   if button.is_visible():
    try:button.click(timeout=1500)
    except Exception:pass
   p.wait_for_selector('#home134Install .safirCard235')
   rails=p.evaluate("""()=>Object.fromEntries(['discoverRail101','home134Lowest','home134Newest','home134Install'].map(id=>{const rail=document.getElementById(id),cards=[...rail.querySelectorAll('.safirCard235')];return [id,{count:cards.length,bad:cards.filter(c=>{const img=c.querySelector('.safirCardPhoto234 img'),a=c.querySelector('.safirCardSummary234'),b=c.querySelector('.safirCardActions235');return !img||getComputedStyle(img).objectFit!=='contain'||!a||a.scrollHeight>a.clientHeight+2||!b||b.querySelectorAll('button').length!==2||!c.querySelector('.safirPricePanel294')}).map(c=>c.dataset.offer234)}]}))""")
   assert rails['home134Install']['count']==4 and rails['discoverRail101']['count']>0 and all(not z['bad'] for z in rails.values()),rails
   p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('[data-archive-card].dxArchiveCard235',state='attached')
   archive=p.evaluate("""()=>{const cards=[...document.querySelectorAll('[data-archive-card]')];for(const c of cards)for(let n=c.parentElement;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;return cards.map(c=>{const img=c.querySelector('.domPicture37 img'),a=c.querySelector('.dxArchiveSummary235'),r=a?.getBoundingClientRect();return {id:c.dataset.archiveCard||c.dataset.id,visible:!!r?.height,fit:img&&getComputedStyle(img).objectFit,badge:!!c.querySelector('.domPast37'),activeRequest:!!c.querySelector('[data-dx-request],[data-fav],[data-cmp]'),overflow:a?a.scrollHeight-a.clientHeight:null, title:c.querySelector('.dxArchiveSummary235 h3')?.textContent?.trim()}})}""")
   assert len(archive)==24 and all(z['badge'] and not z['activeRequest'] and z['fit'] in ('contain',None) and (not z['visible'] or z['overflow']<=2) for z in archive),archive
   dup=[]
   for route in ['hotels/makkah/snood-al-rayyan/','hotels/makkah/maysan-al-maqam/','hotels/madinah/jawharat-al-rasheed/']:
    p.goto(m.U+route,wait_until='domcontentloaded');p.wait_for_selector('#list .program-card')
    x=p.evaluate("""()=>[...document.querySelectorAll('#list .program-card')].map(c=>({id:c.dataset.id,art:c.querySelector('.hotelTripTitle235')?.textContent.trim(),body:c.querySelector(':scope > h3')?.textContent.trim(),photo:getComputedStyle(c.querySelector('.hotelTripImage235')).objectFit,cta:!!c.querySelector('.hotelTripActions316'),number:c.querySelector('.hotelProgramNumber318 bdi')?.textContent,expected:window.SafirNumberLedger206?.entries?.find(x=>x[0]===c.dataset.id)?.[1],panel:!!c.querySelector('.hotelTripPricePanel318 .hotelTripPrice235'),heading:c.querySelectorAll('h3').length,tone:c.querySelector('.hotelTripArt318')?.dataset.tone318,hotel:c.querySelector('.hotelTripHotel318')?.textContent}))""")
    if a.after:assert all(z['art'] and not z['body'] and z['photo']=='contain' and z['panel'] and z['heading']==1 and z['number']==str(z['expected']) and z['cta'] and z['tone'] in '01234' for z in x),x
    dup.append(dict(route=route,count=len(x),duplicated=sum(z['art']==z['body'] for z in x),examples=x[:2]))
   print(w,dark,'rails',rails,'archive',len(archive),'overflow',[z for z in archive if z['visible'] and z['overflow']>2],'hotels',dup,flush=True)
   assert not err,err
   out.append(dict(width=w,dark=dark,rails=rails,archive=archive,hotelProfiles=dup));c.close()
 b.close()
if a.out:Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2))
