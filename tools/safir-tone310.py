"""Stable tone identity across catalogue, details, favorites, compare headers/cards and guides."""
import sys,importlib.util,argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);args=a.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
light=['rgb(252, 250, 245)','rgb(244, 248, 245)','rgb(245, 247, 250)','rgb(251, 246, 246)','rgb(248, 245, 251)']
dark=['rgb(45, 43, 37)','rgb(38, 49, 43)','rgb(38, 48, 58)','rgb(50, 40, 45)','rgb(45, 41, 53)']
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  for is_dark in (False,True):
   c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route)
   c.add_init_script(script="try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:"+str(is_dark).lower()+",large:false,arabic:false}));}catch(_){}")
   p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
   p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_function('()=>typeof window.SafirProgramTone238==="function"')
   palette=dark if is_dark else light
   result=p.evaluate('''()=>{const all=data(),host=document.createElement('div');host.id='toneFixture310';document.getElementById('page').append(host);host.innerHTML=all.map(o=>SafirCompactCard235(o,0)).join('');const get=e=>({id:e.dataset.offer234,tone:+e.dataset.safirTone238,bg:getComputedStyle(e).backgroundColor,font:getComputedStyle(e).fontFamily});const records=[...host.querySelectorAll('.safirCard235')].map(get);host.remove();return {records,byFirm:all.reduce((a,o)=>(a[companyName(o)]??=[]).push(o.id)&&a,{})}}''')
   records=result['records'];assert len(records)>=360
   assert all(z['bg']==palette[z['tone']] for z in records),[z for z in records if z['bg']!=palette[z['tone']]][:3]
   assert set(z['tone'] for z in records)==set(range(5))
   expected={z['id']:z['tone'] for z in records}
   visible=p.locator('.safirCard235[data-offer234]:visible').evaluate_all("(es)=>es.map(e=>[e.dataset.offer234,+e.dataset.safirTone238,getComputedStyle(e).backgroundColor])")
   assert visible and all(z[1]==expected[z[0]] and z[2]==palette[z[1]] for z in visible if z[0] in expected),visible
   assert p.locator('.safirCardLabel292').first.evaluate("(e)=>getComputedStyle(e).fontFamily").startswith('Shamel')
   firm=max(result['byFirm'].values(),key=len)
   assert len(set(expected[i] for i in firm))==5
   ids=list(dict.fromkeys(z['id'] for z in records if z['tone'] in [0,1,2,3,4]))[:4]
   # pick distinct tones
   ids=[next(z['id'] for z in records if z['tone']==t) for t in range(4)]
   p.evaluate('(ids)=>{pair=ids.slice();fav=ids.slice();go("fav")}',ids)
   p.wait_for_timeout(500)
   fs=p.locator('.safirCard235[data-offer234]').evaluate_all("(es)=>es.map(e=>[e.dataset.offer234,+e.dataset.safirTone238,getComputedStyle(e).backgroundColor])")
   assert all([i,expected[i],palette[expected[i]]] in fs for i in ids),(ids,fs)
   p.evaluate("go('summary')");p.wait_for_timeout(500)
   cs=p.locator('[data-program-tone-id310]').evaluate_all("(es)=>es.map(e=>[e.dataset.programToneId310,+e.dataset.safirTone238,getComputedStyle(e).backgroundColor])")
   assert len(cs)>=4 and all(z[1]==expected[z[0]] and z[2]==palette[z[1]] for z in cs),cs
   p.goto(m.U+'?trip='+ids[0],wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('.safirDetailArt237')
   t=p.locator('.safirDetailArt237').get_attribute('data-safir-tone238');assert int(t)==expected[ids[0]],t
   p.goto(m.U+'guides/umrah-from-cairo/',wait_until='domcontentloaded');p.wait_for_selector('.safirGuideTrip247',timeout=20000)
   gs=p.locator('.safirGuideTrip247').evaluate_all("(es)=>es.map(e=>[e.dataset.id,+e.dataset.tone247,getComputedStyle(e).backgroundColor])")
   assert gs and all(z[1]==expected[z[0]] and z[2]==palette[z[1]] for z in gs if z[0] in expected),[z for z in gs if z[0] in expected and z[2]!=palette[z[1]]]
   assert not errs,errs
   print(w,is_dark,'all',len(records),'company',len(firm),'favorites',len(fs),'comparison',len(cs),'guide',len(gs),'PASS',flush=True)
   c.close()
 b.close()
