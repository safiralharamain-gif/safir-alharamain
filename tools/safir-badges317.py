"""Check honest badge display and max two prominent statuses; synthetic approved discount only in fixture."""
import sys,importlib.util,argparse,json
from pathlib import Path
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--baseline',action='store_true');ap.add_argument('--out');a=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,1440]:
  for dark in [False,True]:
   c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);c.add_init_script("try{localStorage.setItem('safir-umrah-web-r1:prefs09',JSON.stringify({dark:"+str(dark).lower()+",large:false,arabic:false}));}catch(_){}")
   p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(m.U+'?section=programs',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000);p.wait_for_selector('#results .safirCard235')
   result=p.evaluate("""()=>{const all=data(),api=SafirDiscount237,counts={total:all.length,installment:0,discount:0,travel:0,plain:0,maxProminent:0,maxLegacy:0,invalid:[]};
   const box=document.createElement('template');const classify=(card)=>{const date=card.querySelector('[data-program-ribbon195]'),discount=!!card.querySelector('.safirDiscountRibbon237'),inst=!!card.querySelector('.safirInstallment240,.safirInstallment238'),plain=!!date?.classList.contains('safirRibbonPlain317');return {date:date?.dataset.programRibbon195||'',dateText:date?.textContent||'',discount,inst,plain,prominent:+(!!date&&!plain)+(+discount)+(+inst)}};
   for(const o of all){box.innerHTML=SafirCompactCard235(o,0);const state=classify(box.content);const expected=window.programThumb106.ribbonStatus195(o);if(state.inst!==Boolean(o.installments===true)||state.discount!==Boolean(api.publicStatus(o).eligible&&!api.ownerOffer(o))||state.date!==(expected?.kind||'')||state.prominent>2)counts.invalid.push({id:o.id,state,expected});counts.installment+=state.inst;counts.discount+=state.discount;counts.travel+=!!state.date;counts.plain+=state.plain;counts.maxProminent=Math.max(counts.maxProminent,state.prominent);for(const raw of [programThumb106.markup(o,false,0,{format:fmt,logo:verifiedLogo105}),programThumb106.v1Parts(o,0,{format:fmt}).media]){box.innerHTML=raw;counts.maxLegacy=Math.max(counts.maxLegacy,box.content.querySelectorAll('.program195Ribbon').length)}}
   const candidate=all.find(o=>!api.ownerOffer(o)&&/^\\d{1,10}$/.test(String(o.license||''))&&o.start)||null;
   if(!candidate)throw Error('no fixture offer');const now=Date.now(),iso=x=>new Date(x).toISOString();const f={...candidate,installments:true,until:iso(now+86400000*30),paused:false,demo:false};const policy={state:'approved',currency:'EGP',programmeId:f.id,companyLicense:String(f.license),version:'fixture317',approvalRef:'test317',validFrom:iso(now-1000),validUntil:iso(now+86400000),adultDiscountPias:100000,codeRequired:true};
   const eligible=api.eligibilityFor(f,policy,now);if(!eligible.eligible)throw Error(JSON.stringify(eligible));let fixture,visual,unsigned;const source=window.publicSource105;if(source(f))throw Error("expected unsigned synthetic row");
   try{window.SafirDiscount237={...api,publicStatus:o=>api.eligibilityFor(o,policy,now)};box.innerHTML=SafirCompactCard235(f,0);unsigned=classify(box.content);window.publicSource105=o=>o===f||source(o);box.innerHTML=SafirCompactCard235(f,0);fixture=classify(box.content);const host=document.createElement('div');host.id='badgeFixture317';host.style.width='330px';host.append(box.content.cloneNode(true));document.querySelector('#page').append(host);const date=host.querySelector('[data-program-ribbon195]'),r=date.getBoundingClientRect(),badge=host.querySelector('.safirDiscountRibbon237');visual={background:getComputedStyle(date).backgroundColor,color:getComputedStyle(date).color,visible:r.width>0&&r.height>0,ribbon:badge?.textContent};host.remove()}finally{window.SafirDiscount237=api;window.publicSource105=source}return {counts,fixture,visual,unsigned,eligible:eligible.eligible,id:f.id}}""")
   assert result['counts']['total']==369 and result['counts']['discount']==0 and not result['counts']['invalid'],result
   assert result['fixture']['discount'] and result['fixture']['inst'] and result['fixture']['date'],result
   if not a.baseline:assert result['counts']['maxLegacy']<=2 and not result['unsigned']['discount'] and result['fixture']['prominent']<=2 and result['fixture']['plain'] and result['visual']['visible'] and result['visual']['ribbon']=='يوجد خصم',result
   else:assert result['fixture']['prominent']==3,result
   p.goto(m.U+'services/travel.html',wait_until='domcontentloaded');p.wait_for_selector('[data-dx-card] .dxArt235')
   domestic=p.evaluate("""()=>{const live=[...document.querySelectorAll('[data-dx-card]')],past=[...document.querySelectorAll('[data-archive-card]')];return {live:live.length,past:past.length,approved:live.filter(c=>c.dataset.islamic282==='approved').length,bad:live.filter(c=>Boolean(c.querySelector('.dxArt235 .dxIslamicBadge282'))!==(c.dataset.islamic282==='approved')).length,pastBad:past.filter(c=>!c.querySelector('.domPast37')).length}}""")
   assert not domestic['bad'] and not domestic['pastBad'],domestic
   assert not err,err;print(w,dark,result,domestic,flush=True);out.append(dict(width=w,dark=dark,umrah=result,domestic=domestic));c.close()
 b.close()
if a.out:Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2))
print('PASS',len(out),'width/theme combinations',flush=True)
