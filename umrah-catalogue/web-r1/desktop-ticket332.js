/* Safir R332 desktop visual prototype. Public data and existing actions remain authoritative. */
(()=>{'use strict';
const D=document,W=window,Q=(s,p=D)=>p.querySelector(s);
if(!matchMedia('(min-width:1280px)').matches)return;
D.documentElement.classList.add('safirRef332');
const NS='http://www.w3.org/2000/svg';
const imp=(e,k,v)=>{if(e&&e.style.getPropertyValue(k)!==v)e.style.setProperty(k,v,'important')};
const defs=D.createElementNS(NS,'svg');defs.setAttribute('aria-hidden','true');defs.classList.add('refDefs332');
defs.innerHTML='<defs><clipPath id="refArch332" clipPathUnits="objectBoundingBox"><path d="M0 .42 C0 .23 .22 .17 .38 .105 Q.47 .057 .5 0 Q.53 .057 .62 .105 C.78 .17 1 .23 1 .42 V1 H0 Z"/></clipPath></defs>';
D.body.prepend(defs);
const edge='<svg viewBox="0 0 500 300" preserveAspectRatio="none" aria-hidden="true" class="refArchEdge332"><path d="M2 126 C2 69 110 51 190 31.5 Q235 17 250 2 Q265 17 310 31.5 C390 51 498 69 498 126 V298 H2 Z" stroke="#fff8df" stroke-width="6" fill="none"/><path d="M2 126 C2 69 110 51 190 31.5 Q235 17 250 2 Q265 17 310 31.5 C390 51 498 69 498 126 V298 H2 Z" stroke="#ba7a21" stroke-width="2" fill="none"/></svg>';
const corner='<svg viewBox="0 0 210 210" aria-hidden="true" class="refCorner332"><defs><pattern id="refOrnament332" patternUnits="userSpaceOnUse" width="26" height="26"><rect width="26" height="26" fill="#d3a36b"/><path d="M13 0l4 9 9 4-9 4-4 9-4-9-9-4 9-4z M0 0l13 13 13-13M0 26l13-13 13 13" fill="none" stroke="#f9e4c3" stroke-width="1.7"/></pattern></defs><path d="M0 0H209C103 23 37 79 0 209Z" fill="url(#refOrnament332)" stroke="#b78137" stroke-width="2"/><path d="M0 183C49 72 111 26 188 0" stroke="#ffefcf" stroke-width="8" fill="none"/><path d="M0 194C41 84 109 23 198 0" stroke="#b78137" stroke-width="3" fill="none"/></svg>';
const lantern='<svg viewBox="0 0 70 140" class="refLantern332" aria-hidden="true"><defs><linearGradient id="refLampGold332"><stop stop-color="#754013"/><stop offset=".46" stop-color="#ffc761"/><stop offset="1" stop-color="#9d5d15"/></linearGradient></defs><path d="M35 0v25" stroke="#815023" stroke-width="2"/><path d="M26 33h18l-4-10H30z M15 49l20-15 20 15v12H15z M15 110h40l-7 10H22z M29 120h12l-6 13z" fill="url(#refLampGold332)" stroke="#714512" stroke-width="2"/><rect x="17" y="60" width="36" height="50" rx="8" fill="#ffeab1" stroke="#a46b1e" stroke-width="4"/><path d="M27 61v49m16-49v49M17 71h36M17 98h36m-35-26 25 26m10-26L28 98" stroke="#a46b1e" stroke-width="2" fill="none"/></svg>';
const arch=(src,title,cls='')=>'<div class="refPhotoFrame332 '+cls+'"><div class="refPhotoClip332"><img src="'+src+'" alt="'+title+'" decoding="async" fetchpriority="high"></div>'+edge+'</div>';
const hero=()=>{const host=Q('#v1Opening');if(!host||Q('.refHero332',host))return;
 const n=D.createElement('div');n.className='refHero332';
 n.innerHTML='<div class="refHeroVisual332">'+arch('/umrah-catalogue/web-r1/hero31/makkah-original.jpg','منظر عام للمسجد الحرام','refMakkah332')+arch('/umrah-catalogue/web-r1/hero31/madina-original.jpg','منظر عام للمسجد النبوي','refMadina332')+'<span class="refHeroCaption332">مكة المكرمة والمدينة المنورة · صور عامة</span></div><div class="refHeroText332"><span class="refHeroEyebrow332">أصل المقام · سفير الحرمين</span><h1>من مصر للحرمين</h1><div class="refGoldWave332" aria-hidden="true"></div><h2>رحلة تليق بمقامك</h2><p>اختار عمرتك اللي تناسبك، وإحنا معاك من أول خطوة.</p></div>'+lantern+'<svg class="refHeroWave332" viewBox="0 0 1400 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52 Q240 10 440 47 T850 43 Q1130 96 1400 10V90H0Z" fill="#fcf2e3"/><path d="M0 52 Q240 10 440 47 T850 43 Q1130 96 1400 10" fill="none" stroke="#ffefc7" stroke-width="7"/><path d="M0 52 Q240 10 440 47 T850 43 Q1130 96 1400 10" fill="none" stroke="#c4872e" stroke-width="2.5"/></svg>';
 n.insertAdjacentHTML('beforeend',corner+corner);n.lastElementChild.classList.add('refCornerRight332');host.prepend(n);
};
const head=()=>{const h=Q('.webHeaderInnerR2');if(!h||Q('.refHeaderActions332',h))return;
 const brand=Q('.webBrandR2',h);if(brand&&!Q('.refBrandFull332',brand)){const pic=D.createElement('img');pic.src='/umrah-catalogue/web-r1/logowide.png';pic.alt='سفير الحرمين';pic.className='refBrandFull332';brand.prepend(pic)}
 const menu=Q('#v1HeaderMenu>summary',h);if(menu)for(const t of [...menu.childNodes])if(t.nodeType===3&&t.textContent.includes('القائمة'))t.textContent=' الخدمات';
 const dest=D.createElement('div');dest.className='refHeaderActions332';dest.setAttribute('aria-label','اختياراتك');
 const icons={compare:'M3 4h7v15H3z M14 7h7v14h-7z',fav:'M12 21L3.8 13C-2 7 5 1 12 7C19 1 26 7 20.2 13Z'};
 for(const [key,label] of [['compare','المقارنة'],['fav','المفضلة']]){const a=D.createElement('button');a.type='button';a.setAttribute('aria-label',label);a.title=label;a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';a.onclick=()=>go(key);dest.append(a)}
 Q('.appearanceHead122',h)?.before(dest);
};
const layout=()=>{const page=Q('#page:has(>#v1Opening)');if(!page)return;imp(page,'grid-template-columns','minmax(0,1fr)');imp(page,'align-items','start');for(const e of [Q(':scope > .webSearchWrapR2',page),Q(':scope > #serviceStrip139',page)]){imp(e,'grid-column','1 / -1');imp(e,'grid-row','auto');imp(e,'width',D.documentElement.classList.contains('safirArt332')?'94vw':'100%')}imp(Q('#serviceStrip139 .service139Rail'),'grid-template-columns','repeat(8,minmax(0,1fr))')};
const fieldArt=()=>{const form=Q('#search234');if(!form)return;
 const fields=Q(':scope > .searchFields234',form);if(!fields)return;imp(fields,'grid-template-columns','repeat(5,minmax(0,1fr))');
 const paths={governorate234:'M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',duration234:'M4 5h16v16H4zM4 9h16M8 3v4m8-4v4m-7 8 2 2 4-5',airport234:'M21 3 3 10l7 3 3 7z',season234:'M4 5h16v16H4zM4 9h16M8 3v4m8-4v4m-7 8h6',budget234:'M4 7c0-2 16-2 16 0s-16 2-16 0Zm0 0v10c0 3 16 3 16 0V7M4 12c0 3 16 3 16 0'};
 fields.querySelectorAll('label').forEach((l,i)=>{if(l.hidden)return;imp(l,'display','grid');imp(l,'grid-template-columns','24px minmax(0,1fr)');imp(l,'grid-template-rows','auto auto');imp(l,'align-items','center');imp(l,'justify-content','center');if(Q('.refFieldIcon332',l))return;const key=Q('select',l)?.id,icon=paths[key]||Object.values(paths)[i%5];const label=Q('.searchLabel235',l);if(label){label.title=label.textContent;label.textContent=['المحافظة','المدة','المطار','الموعد','الميزانية'][i]||label.textContent;imp(label,'position','static');imp(label,'transform','none');imp(label,'width','auto')}let svg=D.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 24 24');svg.classList.add('refFieldIcon332');svg.setAttribute('aria-hidden','true');svg.innerHTML='<path d="'+icon+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>';l.prepend(svg)});
};
const cards=()=>{for(const card of D.querySelectorAll('#results .safirCard235:not(.safirDetailArt237),.discoverRail101 .safirCard235:not(.safirDetailArt237)')){
 if(card.classList.contains('refCard332'))continue;
 const art=Q('.safirCardArt234',card),photo=Q('.safirCardPhoto234',card),summary=Q('.safirCardSummary234',card),body=Q('.v1CardBody',card),price=Q('.safirPricePanel294',card),tools=Q('.safirTools235',card),ctas=Q('.safirCardActions235',card);if(!art||!photo||!summary||!body||!price||!tools||!ctas)continue;
 const o=activeBooking112(card.dataset.offer234);if(!o)continue;
 card.classList.add('refCard332');if(!D.documentElement.classList.contains('safirArt332')){imp(card,'border','2px solid var(--ref-edge)');imp(card,'background','color-mix(in srgb, var(--safir-tone238,#f7f0e3) 18%, var(--ref-cream))');imp(card,'box-shadow','0 0 0 2px #fff6e2 inset, 0 6px 12px #8a57182e')}imp(summary,'display','grid');imp(summary,'height','auto');imp(summary,'min-height','0');imp(summary,'grid-template-columns','1fr 1fr 1fr');imp(summary,'align-content','start');imp(summary,'padding','9px 7px 4px');imp(summary,'flex','0 0 auto');imp(Q('.shopBook112',ctas),'background','var(--ref-gold-shine)');imp(Q('.shopBook112',ctas),'color','#fff');imp(Q('.primary',ctas),'background','var(--ref-cream)');imp(Q('.primary',ctas),'color','var(--ref-ink)');const img=Q('img',photo);if(img){photo.style.setProperty('--refCardImage332','url('+JSON.stringify(img.getAttribute('src'))+')');const fit=()=>{if(img.naturalWidth&&img.naturalHeight){photo.style.setProperty('--refPhotoRatio',String(img.naturalWidth/img.naturalHeight));photo.classList.add('refPhotoFitted332')}};img.addEventListener('load',fit,{passive:true});fit()}photo.insertAdjacentHTML('beforeend',edge+'<span class="refPhotoLabel332">صورة توضيحية</span>');
 const ref=Q('[data-program-ref173]',body);if(ref)summary.prepend(ref);
 const selected=Number.isInteger(room)&&room>=0&&room<3?room:0;
 const prices=D.createElement('div');prices.className='refPrices332';prices.setAttribute('aria-label','الأسعار المعلنة للفرد حسب التسكين');const priceHeading=D.createElement('span');priceHeading.className='refPriceHeading332';priceHeading.textContent='سعر الفرد';prices.append(priceHeading);
 for(const idx of [0,1,2]){let cell=D.createElement('div');if(idx===selected)cell.classList.add('refPriceSelected332');let label=D.createElement('small');label.textContent=rooms[idx];let amount=D.createElement('b');amount.textContent=priceDisplay106(o,idx);cell.append(label,amount);prices.append(cell)}
 // Keep original selected-price markup available for screen readers and calculation; visual values come from the identical public price formatter.
 price.classList.add('refOriginalPrice332');price.hidden=true;imp(price,'display','none');body.append(prices);ctas.before(tools);
 }
};
let queued=false;function apply(){queued=false;layout();hero();head();fieldArt();cards()}
apply();new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(apply)}}).observe(D.body,{childList:true,subtree:true});
})();

/* Working overlay on the decorative layer derived from the owner's exact reference. Desktop only. */
(()=>{'use strict';if(!matchMedia('(min-width:1280px)').matches)return;
const D=document,root=D.documentElement;root.classList.add('safirArt332');
function refresh(){
 root.classList.toggle('refArtHome332',Boolean(D.body.dataset.view==='home'&&D.querySelector('#v1Opening')));
 root.classList.toggle('refScroll332',scrollY>32);
 const hero=D.querySelector('#v1Opening');if(!hero)return;
 const top=hero.getBoundingClientRect().top+scrollY,goal=innerWidth*(680/1536);
 const h=Math.max(270,Math.round(goal-top));
 if(hero.style.getPropertyValue('--ref-art-height')!==h+'px')hero.style.setProperty('--ref-art-height',h+'px');
 const set=(n,k,v)=>{if(n&&n.style.getPropertyValue(k)!==v)n.style.setProperty(k,v,'important')};
 const search=D.querySelector('#page>.webSearchWrapR2'),services=D.querySelector('#page>#serviceStrip139');
 const expanded=Boolean(search?.querySelector('#advanced234:not([hidden])'));const themeDark=D.body.classList.contains('darkType')||root.dataset.safirTheme218==='dark';
 set(search,'width','94vw');set(search,'margin-inline','auto');
 set(search,'background',themeDark?'#292520ec':expanded?'linear-gradient(145deg,#fffbf6,#faeedb)':'transparent');set(search,'border',expanded?'1px solid #e2c397':'0');set(search,'box-shadow','none');

 set(services,'width','94vw');set(services,'margin-inline','auto');set(services,'margin-top','7px');set(services,'background',themeDark?'#292520ec':expanded?'linear-gradient(140deg,#fffaf0,#f6e7d3)':'transparent');set(services,'border',expanded?'1px solid #d9ba8c':'0');set(services,'box-shadow','none');
 const nav=services?.querySelector('.service139Rail');set(nav,'background','transparent');set(nav,'background-color','transparent');set(nav,'box-shadow','none');set(nav,'border','0');
 const iconPaths=['M3 8l9-5 9 5v11l-9 3-9-3zM3 8l9 4 9-4M12 12v10M3 12l9 4 9-4','M2 20l10-16 10 16H2m10-16V20m-7 0 7-10 7 10','M4 18c0-2 2-3 4-3s3-4 5-4m-3-2c0-2 2-4 4-4s4 2 4 4c0 3-4 6-4 6s-4-3-4-6zm4 0h.01M4 18h.01','M3 20V5h8v15m0-12h10v12M2 20h20M6 8h2m-2 4h2m6 0h4m-4 4h4','M21 3 3 10l7 3 3 7z','M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12H4zM4 11h16M7 19v2m10-2v2M7 16h1m8 0h1','M6 3h12v18H6zM9 8h6m-6 3h6m-3 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z','M4 8h16l1 13H3zM8 8V5a4 4 0 0 1 8 0v3'];
 for(const [i,a] of [...nav?.querySelectorAll('a')||[]].entries()){set(a,'background','transparent');set(a,'background-color','transparent');if(a.dataset.refIcon332)continue;a.dataset.refIcon332='1';const old=a.querySelector('b');if(i===2&&old){a.setAttribute('aria-label',old.textContent);old.textContent='الرحلات'}const svg=a.querySelector('svg');if(svg&&iconPaths[i]){svg.innerHTML='<path d="'+iconPaths[i]+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'}}

 const dark=D.body.classList.contains('darkType')||root.dataset.safirTheme218==='dark';
 for(const c of D.querySelectorAll('#results .refCard332,.discoverRail101 .refCard332')){set(c,'background',dark?'linear-gradient(145deg,#302921,#23201d)':"url('/umrah-catalogue/web-r1/card-decor332.webp') center / 100% 100% no-repeat");set(c,'border',dark?'1px solid #8c6735':'0');set(c,'box-shadow','none')}
 for(const e of D.querySelectorAll('#page>.webLayoutR2,#page>#homeSecondary73,#page>.safirEditorialTips219')){set(e,'width','94vw');set(e,'margin-inline','auto')}
 const submit=search?.querySelector('.searchButtons234 button[type=submit]');if(submit&&submit.textContent!=='دوّرلي')submit.textContent='دوّرلي';
 const direct=search?.querySelector('#query234');if(direct&&direct.placeholder!=='دوّر برقم البرنامج أو الاسم')direct.placeholder='دوّر برقم البرنامج أو الاسم';
 const label=search?.querySelector('label[for=query234]');if(label&&label.textContent!=='رحلة أو فندق في بالك؟')label.textContent='رحلة أو فندق في بالك؟';
 root.classList.toggle('refExpanded332',expanded);



}
refresh();new MutationObserver(()=>requestAnimationFrame(refresh)).observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});new MutationObserver(()=>requestAnimationFrame(refresh)).observe(root,{attributes:true,attributeFilter:['data-safir-theme218']});addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh,{passive:true});
})();

/* Presentation-only: use the approved public contact registry and existing cards, no data mutations. */
(()=>{'use strict';if(!matchMedia('(min-width:1280px)').matches)return;const D=document;
function apply(){
 const f=D.querySelector('.webFooterR2'),contacts=window.SafirBusinessContacts168;
 if(f&&contacts&&!f.querySelector('.refFooterContacts334')){
  const row=D.createElement('div');row.className='refFooterContacts334';const title=D.createElement('strong');title.textContent='فريق سفير معاك';row.append(title);
  for(const c of contacts.list){const a=D.createElement(contacts.canDial(c.international)?'a':'span');a.textContent=c.phone;a.setAttribute('aria-label',c.label+' '+c.phone);if(a.tagName==='A')a.href='tel:'+c.international;if(c.id==='ahmed')a.classList.add('refOwner334');row.append(a)}f.append(row)
 }
}
apply();new MutationObserver(apply).observe(D.body,{subtree:true,childList:true});
})();
