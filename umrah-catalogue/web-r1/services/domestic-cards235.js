/* Presentation only: reuse existing cards, original destination visual, price tiers and handlers. */
(()=>{'use strict';
const doc=document, mk=(tag,cls,text)=>{const e=doc.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const live=[...doc.querySelectorAll('[data-dx-card]')],past=[...doc.querySelectorAll('[data-archive-card]')];
const groups=[];
function grouped(cards,prefix){
 if(!cards.length)return;const grid=cards[0].parentElement;if(!cards.every(c=>c.parentElement===grid))return;
 const by=new Map();
 for(const c of cards){const k=c.dataset.destination?.trim()||'وجهات تانية';if(!by.has(k))by.set(k,[]);by.get(k).push(c)}
 for(const [key,members] of by){const heading=mk('h3','dxDestinationTitle235',key);heading.id=prefix+'-'+groups.length;const count=mk('span','dxDestinationCount235');heading.append(count);grid.append(heading,...members);groups.push({heading,count,members,prefix})}
 grid.classList.add('dxGrouped235');
}
function syncGroups(){for(const g of groups){const n=g.members.filter(c=>!c.hidden).length;g.heading.hidden=!n;g.count.textContent=n.toLocaleString('ar-EG')+(g.prefix==='past235'?' رحلة سابقة':' برنامج')}}
const field=(card,key)=>[...card.querySelectorAll('dl div')].find(r=>r.querySelector('dt')?.textContent.trim().startsWith(key))?.querySelector('dd')?.textContent.trim()||'';
const tier=doc.getElementById('dx-budget-tier');
function updatePrice(c){const chosen=tier?.value||'double';const label={single:'فردي',double:'ثنائي',triple:'ثلاثي'}[chosen]||'';const rates=[...c.querySelectorAll('.dx-rates li')],selected=rates.find(r=>r.querySelector('span')?.textContent.trim().startsWith(label));
 rates.forEach(r=>r.classList.toggle('dxRateChosen235',r===selected));
 const target=c.querySelector('.dxSelectedRate235');if(!target)return;
 const value=selected?.querySelector('strong')?.textContent.trim()||'اسأل عن السعر';const basis=selected?.querySelector('span')?.textContent.trim();
 target.querySelector('strong').textContent=value;
 target.querySelector('small').textContent=basis?'سعر الفرد في الرحلة · '+basis:'السعر غير مذكور للتسكين المختار';
}
function shortenText(s){return s.replace(/\s*·\s*الإسكندرية عبر القاهرة/g,' · من إسكندرية عبر القاهرة')}
for(const c of live){
 const title=c.querySelector('h3'),photo=c.querySelector('.dxVisual190'),bar=c.querySelector('.dx-actions'),link=bar?.querySelector('[data-dx-link]'),request=c.querySelector('[data-dx-request]');
 if(!title||!photo||!bar||!link||!request)continue;
 const banner=mk('div','dxArt235'),summary=mk('div','dxArtSummary235');
 const origin=field(c,'الانطلاق'),duration=field(c,'المدة المعلنة');
 c.prepend(banner);banner.append(photo,summary);summary.append(title);if(c.dataset.islamic282==='approved'){banner.classList.add('dxApprovedIslamic282');banner.append(window.SafirDomesticIslamic282.badge())}const caption=photo.querySelector('figcaption');if(caption){const credit=mk('p','dxPhotoCredit235');const syncCredit=()=>credit.replaceChildren(...[...caption.childNodes].map(n=>n.cloneNode(true)));syncCredit();caption.hidden=true;banner.after(credit);new MutationObserver(syncCredit).observe(caption,{childList:true,characterData:true,subtree:true})}
 if(origin){const bits=shortenText(origin).split(/\s*·\s*/).filter(Boolean);for(const [i,part] of bits.entries())summary.append(mk('span',i===0?'dxArtDate235':'dxArtOrigin248',part));}
 if(duration)summary.append(mk('span','dxArtDuration235',duration));
 const buttons=mk('div','dxArtActions235');
 function openDomesticComments293(){
  const id=c.dataset.id;if(!/^[-\w]{1,120}$/.test(id)||c.hidden)return;
  let timer,observer,done=false;const finish=()=>{done=true;observer?.disconnect();clearTimeout(timer)};
  const check=()=>{if(done)return;if(!c.isConnected||c.hidden){finish();return}
   const box=[...c.querySelectorAll('[data-comments199]')].find(x=>x.dataset.comments199==='domestic_'+id);if(!box)return;
   finish();if(box.tagName==='DETAILS')box.open=true;
   const target=box.querySelector('textarea')||box.querySelector('h2')||box;if(!target.matches('textarea'))target.tabIndex=-1;
   try{target.focus({preventScroll:true})}catch(_){target.focus()}
   box.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  observer=new MutationObserver(check);observer.observe(c,{subtree:true,childList:true});
  timer=setTimeout(()=>{finish();if(c.isConnected&&!c.hidden){const status=document.getElementById('dx-share-status');if(status)status.textContent='مش قادرين نحمّل التعليقات دلوقتي، جرّب تاني.'}},3500);check();
 }
 const comment=mk('button','btn light safirCardAction220');comment.type='button';comment.setAttribute('aria-label','سيب تعليقك على الرحلة');comment.title='سيب تعليقك على الرحلة';comment.dataset.dxComment293='1';
 comment.innerHTML='<svg viewBox="0 0 24 24" class="safirActionIcon220" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8 8 0 0 1-8 8H4l1.8-3.4A8 8 0 1 1 20 11.5Z"/><path d="M8 10h8M8 13.5h5"/></svg><span class="safirActionLabel220">علّق</span>';
 comment.addEventListener('click',openDomesticComments293);

 buttons.setAttribute('role','group');buttons.setAttribute('aria-label','إجراءات الرحلة');
 for(const b of [...bar.querySelectorAll('[data-fav],[data-cmp],[data-dx-image]')]){
   if(b.hasAttribute('data-cmp')){const icon=b.querySelector('svg');if(icon)icon.outerHTML='<svg viewBox="0 0 24 24" class="safirActionIcon220" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="8" height="16" rx="2"/><rect x="14" y="4" width="8" height="16" rx="2"/><path d="M5 9h4m-2-2 2 2-2 2m12 4h-4m2-2-2 2 2 2"/></svg>'}
   const label=b.querySelector('.safirActionLabel220');if(label)label.textContent=b.hasAttribute('data-fav')?'احفظ':b.hasAttribute('data-cmp')?'قارن':'ابعته';
   if(b.hasAttribute('data-dx-image')){b.setAttribute('aria-label','ابعته لحد');b.title='ابعته لحد';buttons.append(comment)}
   buttons.append(b)
 }
 banner.append(buttons);
 link.textContent='باقي تفاصيل الرحلة';request.textContent='استفسر عن الرحلة';bar.append(request);
 request.setAttribute('aria-label','استفسر عن الرحلة — مش حجز مؤكد');
 const chip=c.querySelector('.dx-chip');if(chip){chip.textContent='السعر والتوافر عند الاستفسار';chip.hidden=true}
 const more=c.querySelector('.dxMore221');if(more){more.querySelector(':scope > summary').textContent='معلومات أكتر';const essentials=c.querySelector(':scope > dl');if(essentials)more.querySelector(':scope > summary').after(essentials);const policy=c.querySelector('.dxIslamicDetails282');if(policy)more.append(policy)}
 const priceHeading=c.querySelector(':scope > h4');if(priceHeading)priceHeading.textContent='أسعار الفرد حسب نوع الغرفة';const warning=c.querySelector('.dx-warning');if(warning&&warning.textContent.trim()==='سعر منشور من الشركة؛ لا يوجد تأكيد حديث للتوافر أو مدة صلاحية السعر أو إجمالي الأسرة.')warning.textContent='السعر والتوافر وإجمالي الأسرة يتأكدوا عند الاستفسار.';const price=mk('div','dxSelectedRate235');price.append(mk('strong'),mk('small'));summary.append(price);updatePrice(c);
 c.classList.add('dxCard235');
}
function syncPrices(){live.forEach(updatePrice)}
tier?.addEventListener('input',syncPrices);tier?.addEventListener('change',syncPrices);
doc.getElementById('dx-selection-count')&&new MutationObserver(syncPrices).observe(doc.getElementById('dx-selection-count'),{childList:true,subtree:true});
for(const c of past){
 const pic=c.querySelector('.domPicture37'),copy=c.querySelector('.domCopy37'),title=copy?.querySelector('h3'),date=pic?.querySelector('.domDate37'),duration=copy?.querySelector('.domDuration37');
 if(!pic||!title||!copy)continue;
 const banner=mk('div','dxArchiveArt235'),summary=mk('div','dxArchiveSummary235');
 pic.before(banner);banner.append(pic,summary);
 const pastBadge=copy.querySelector('.domPast37');if(pastBadge)summary.append(pastBadge);
 summary.append(title);if(date)summary.append(mk('span','dxArchiveDate235',date.textContent.trim()));if(duration)summary.append(duration);
 c.classList.add('dxArchiveCard235');
}
grouped(live,'live235');grouped(past,'past235');syncGroups();
const visibility=new MutationObserver(syncGroups);for(const c of [...live,...past])visibility.observe(c,{attributes:true,attributeFilter:['hidden']});
const density=doc.querySelector('.dxResultDensity227');if(density)density.hidden=true;const grid=doc.querySelector('.dx-grid');if(grid)grid.dataset.resultDensity227='detail';
})();

/* R277: the policy is a customer preference request, not a verified trip badge. */
(()=>{const link=document.getElementById('dx-policy-link277'),pane=document.getElementById('dx-family-policy277');if(link&&pane)link.addEventListener('click',()=>{pane.open=true})})();
