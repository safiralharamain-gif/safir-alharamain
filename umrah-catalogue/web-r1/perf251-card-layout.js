/* Safir public startup pack: exact ordered sources. Regenerate via tools/build-safir-packs251.py. */

;/* program-art-title313.js */
/* Shared Safir programme-art copy. Presentation only; retain the original advertised title and data. */
(()=>{'use strict';
const asciiDigits238=x=>String(x).replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=1776?1776:1632)));
const normTitle238=x=>asciiDigits238(x).normalize('NFKC').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/\s+/g,' ').trim();
const escRE238=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function splitTitle313(value){
 const parts=[],re=/\s*[·–—|]\s*|\s+-\s+/g;let start=0,match;
 while((match=re.exec(value))){
  if(/[–—-]/.test(match[0])&&/[0-9٠-٩۰-۹]\s*$/.test(value.slice(0,match.index))&&/^\s*[0-9٠-٩۰-۹]/.test(value.slice(match.index+match[0].length)))continue;
  parts.push(value.slice(start,match.index));start=match.index+match[0].length;
 }
 parts.push(value.slice(start));return parts;
}
function cleanTitle238(o,m){
 const original=String(m.title||'برنامج عمرة').trim();let trip=original;
 const hotel=String(m.makkah||'').trim(),hotelKnown=hotel&&!/^(?:الفندق\s+)?(?:غير محدد|غير معلن|غير معروف|لم يُ?علن|بدون مبيت)$/.test(hotel);
 // Match only an explicitly published identical date; never erase a conflicting date or a date range.
 function stripExact(pattern,range=false){
  const normalized=asciiDigits238(trip),re=new RegExp('(?:^|[\\s·،–—|:])('+pattern+')(?=$|[\\s·،–—|:])','g');let match,spans=[];
  while((match=re.exec(normalized))){const at=match.index+match[0].indexOf(match[1]),before=normalized.slice(0,at),after=normalized.slice(at+match[1].length);
   if(range&&(/(?:\d\s*[-–—]\s*|(?:من|إلى|لغاية|حتى)\s+)$/u.test(before)||/^(?:\s*[-–—]\s*\d{1,2}(?:\s*[-/]\s*\d|\s+(?:يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر))|\s+(?:إلى|لغاية|حتى)\s+\d)/u.test(after)))continue;
   spans.push([at,at+match[1].length])
  }
  for(const [a,b] of spans.reverse())trip=trip.slice(0,a)+' '+trip.slice(b);
 }
 if(typeof o.start==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(o.start)&&m.date){
  const d=new Date(o.start+'T00:00:00Z');
  if(Number.isFinite(+d)&&d.toISOString().slice(0,10)===o.start){
   const year=d.getUTCFullYear(),day=d.getUTCDate(),month=d.getUTCMonth()+1,monthWord=new Intl.DateTimeFormat('ar-EG',{month:'long',timeZone:'UTC'}).format(d);
   const dd='0?'+day,mm='0?'+month,y=''+year;
   stripExact('(?:'+y+'[-/]'+mm+'[-/]'+dd+'|'+dd+'[-/]'+mm+'(?:[-/]'+y+'|(?![-/]\\d))|'+dd+'\\s+'+escRE238(monthWord)+'(?:\\s+'+y+'|(?!\\s+\\d{4})))',true);
  }
 }
 if(Number.isInteger(o.days)&&o.days>0){stripExact(String(o.days)+'\\s*(?:أيام|ايام|يوم(?:ًا|ا)?)(?!\\s*وليل)',false)}
 if(hotelKnown){
  const key=normTitle238(hotel);
  // Replace whole hotel suffix, including a short explicit suffix such as "أبراج" when the
  // authoritative hotel field contains the full matching name. Never infer a different hotel.
  const split=splitTitle313(trip);
  if(split.length>1){
   const last=normTitle238(split.at(-1));if(last&&last.length>=4&&key.startsWith(last+' '))split.pop();
   const madina=String(o?.madina||'').trim(),madinaKey=normTitle238(madina),madinaKnown=madina&&!/^(?:الفندق\s+)?(?:غير محدد|غير معلن|غير معروف|لم يُ?علن|بدون مبيت|المنطقة المركزية)$/u.test(madina);
   trip=split.flatMap((part,i)=>{
    if(i===0)return [part];
    if(normTitle238(part)===key)return [];
    // Exact known hotel followed by a meaningful qualifier: retain the qualifier.
    const suffix=part.trim().match(/^(.+?)\s*(\([^()]+\))$/u);
    if(suffix&&normTitle238(suffix[1])===key)return [suffix[2]];
    // Remove a pair only if both names exactly match the two authoritative hotel fields.
    const pair=part.split(/\s*\/\s*/);
    if(madinaKnown&&pair.length===2&&normTitle238(pair[0])===key&&normTitle238(pair[1])===madinaKey)return [];
    return [part]
   }).join(' · ')
  }
  if(normTitle238(trip).endsWith(key)){for(let i=0;i<trip.length;i++)if((i===0||/[\s·–—|:]/.test(trip[i-1]))&&normTitle238(trip.slice(i))===key){trip=trip.slice(0,i);break}}
 }
 trip=trip.replace(/\s*([·–—|])\s*(?=[·–—|])/g,' ').replace(/\s*·\s*(?=\()/g,' ').replace(/^[\s·–—|:-]+|[\s·–—|:-]+$/g,'').replace(/\s+/g,' ').trim()||'برنامج عمرة';
 return {original,trip,hotel:hotelKnown?hotel:''}
}

window.SafirCleanProgramTitle313=cleanTitle238;
})();

;

;/* cards234.js */
/* R235, unified presentation; catalogue, price rules, and user state unchanged. */
(()=>{'use strict';
const D=document,W=window, old=W.card;
const E=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const tone238=o=>hash(String(o?.id||''))%5;
W.SafirProgramTone238=tone238;
let cachedFeed=null,cachedOrder=null;
function indexOf(o){try{const feed=effectiveFeed();if(cachedFeed!==feed||!cachedOrder){cachedFeed=feed;cachedOrder=new Map(visibleOffers102().filter(publicEligibleOffer105).map((x,i)=>[x.id,i]))}return cachedOrder.get(o.id)??hash(String(o.id))}catch(_){return hash(String(o.id))}}
function asset(o){const approved=o?.designPhoto;if(typeof approved==='string'&&/^card-photos234\/[0-9]{3}\.webp$/.test(approved)&&Array.isArray(W.SafirCardPhotos234)&&W.SafirCardPhotos234.includes(approved))return approved;const stable=W.SafirStableTripPhoto235?.(o);if(typeof stable==='string'&&/^card-photos234\/[\w.-]+\.webp$/.test(stable))return stable;const list=(Array.isArray(W.SafirCardPhotos234)?W.SafirCardPhotos234:[]).filter(x=>typeof x==='string'&&/^card-photos234\/[\w.-]+\.webp$/.test(x));return list.length?list[indexOf(o)%list.length]:'hero31/makkah-city-384.webp'}
W.SafirTripPhoto235=asset;
function ribbon(o,plain=false){const r=W.programThumb106?.ribbonStatus195(o);if(!r)return '';let l=r.text;if(['near','travel'].includes(r.kind))l=l.replace(/ على السفر$/,'');return '<small class="'+(plain?'safirRibbonPlain317':'safirCardRibbon234')+'" data-program-ribbon195="'+E(r.kind)+'" title="'+E(r.title)+'">'+E(l)+'</small>'}
function discountRibbon237(o){try{const api=W.SafirDiscount237;if(!api||typeof api.ownerOffer!=='function'||api.ownerOffer(o))return '';const status=api.publicStatus(o);return status?.eligible===true&&status.ribbon==='يوجد خصم'&&publicEligibleOffer105(o)?'<span class="safirDiscountRibbon237" aria-label="يوجد خصم">يوجد خصم</span>':''}catch(_){return ''}}
function photo(o){return '<div class="safirCardPhoto234"><img src="'+E(asset(o))+'" alt="صورة العمرة" loading="lazy" decoding="async"></div>'}
const cleanTitle238=(o,m)=>W.SafirCleanProgramTitle313(o,m);
W.SafirArtModel238=(o,r=0)=>{const m=W.programThumb106.model(o,r,{format:fmt}),c=cleanTitle238(o,m);return {title:c.trip,hotel:c.hotel,date:m.date||m.period,duration:m.days,price:priceDisplay106(o,r),basis:roomPriceLabel114(r)}};
function tinyHotel(o,field,r){
 const api=W.SafirHotelPhoto115,html=api?.compactVisual200(o,field,r);if(!html||!html.includes('data-exact-photo200="1"'))return '';
 const t=D.createElement('template');t.innerHTML=html;const real=t.content.querySelector('[data-exact-photo200="1"]'),im=real?.querySelector('img'),rec=api.allRecords(o).filter(h=>h.city===field&&!h.group&&!h.conditional);if(!im||rec.length!==1)return '';
 const url=api.hotelUrl(rec[0].identity,r,o.id);if(!url||!url.startsWith('/umrah-catalogue/web-r1/hotels/'))return '';
 const a=D.createElement('a');a.className='safirLodgingThumb234';a.href=url;a.setAttribute('data-hotel-internal116','');a.setAttribute('aria-label','صور الفندق وحقوق الصورة: '+rec[0].label);
 const credit=real.querySelector('.safirCompactHotelCredit200')?.textContent?.trim();a.title=credit?'مصدر الصورة: '+credit:'صور الفندق ومصدرها';
 a.append(im);return a.outerHTML;
}
D.addEventListener('error',e=>{const a=e.target?.closest?.('.safirLodgingThumb234');if(a)a.hidden=true},true);
function lodging238(o,r,facts){const t=D.createElement('template');t.innerHTML=facts??W.programThumb106.v1Parts(o,r,{format:fmt}).facts;const lod=t.content.querySelector('.v1CardLodging');if(!lod)return '';
 for(const [i,k] of ['hotel','madina'].entries()){const h=tinyHotel(o,k,r),cell=lod.children[i];if(h&&cell){cell.classList.add('safirLodgingWithPhoto238');cell.insertAdjacentHTML('beforeend',h)}}return lod.outerHTML
}
function cardInstallment240(o,r){
 if(o.installments!==true)return '';
 const n=[1,3,2][r],s={r,a:n,c:0,i:0,pay:'installment'},t=installmentTerms137(o,s);
 if(!t)return '<span class="safirInstallment238">'+E(installmentStatus72(o))+'</span>';
 const p=t.total/n, per=paymentSchedule127(p,o.deposit,t.months);
 if(!per||Math.round(per.down*100)*n!==Math.round(t.down*100)||Math.round(per.regular*100)*n!==Math.round(t.regular*100)||Math.round(per.last*100)*n!==Math.round(t.last*100))return '<span class="safirInstallment238">'+E(installmentStatus72(o))+'</span>';
 return '<div class="safirInstallment240"><b>'+E(fmt(per.regular))+' / شهريًا للفرد</b><span>المقدم '+E(fmt(per.down))+' · '+per.months+' شهور'+(per.last!==per.regular?' · آخر قسط '+E(fmt(per.last)):'')+'</span><small>حسب الشروط المعلنة، محتاج تأكيد الشركة</small></div>'
}
function comment292(id,r){
 if(!/^[-\w]{1,120}$/.test(id)||!activeBooking112(id))return notice('البرنامج مش متاح دلوقتي');
 if(active!=='details'||detail!==id)open(id,r);
 const page=D.getElementById('page'),subject='trip_'+id;let timer,observer,done=false;
 const finish=()=>{done=true;observer?.disconnect();clearTimeout(timer)};
 const check=()=>{if(done)return;if(active!=='details'||detail!==id){finish();return}
  const box=[...page.querySelectorAll('[data-comments199]')].find(x=>x.dataset.comments199===subject);
  if(!box)return;finish();if(box.tagName==='DETAILS')box.open=true;
  const target=box.querySelector('textarea')||box.querySelector('h2')||box;if(!target.matches('textarea'))target.tabIndex=-1;
  try{target.focus({preventScroll:true})}catch(_){target.focus()}
  box.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 observer=new MutationObserver(check);observer.observe(page,{childList:true,subtree:true});timer=setTimeout(()=>{finish();if(active==='details'&&detail===id)notice('مش قادرين نحمّل التعليقات دلوقتي، جرّب تاني.')},3500);check();
}
W.SafirCardComment292=comment292;
function actions(o,r=room){const id=E(o.id),saved=fav.includes(o.id),chosen=pair.includes(o.id);const icon=safirActionIcon220;const a=(kind,text,aria,press,handler,cls='')=>'<button type="button" class="cardIcon180 safirCardAction220 '+cls+'" aria-label="'+E(aria)+'" title="'+E(aria)+'" '+(press===null?'':'aria-pressed="'+press+'"')+' data-action-icon220="'+kind+'" onclick="'+handler+'">'+icon(kind)+'<span class="safirActionLabel220 safirCardLabel292">'+text+'</span></button>';return '<div class="cardTools180 safirTools235" role="group" aria-label="إجراءات البرنامج">'+a('favorite','احفظ',saved?'إزالة من المفضلة':'حفظ في المفضلة',saved,"toggle('"+id+"',true)",'heart')+a('compare','قارن',chosen?'إزالة من المقارنة':'قارن البرنامج',chosen,"toggle('"+id+"')",'cardCompare180')+a('comment','علّق','سيب تعليقك على البرنامج',null,"SafirCardComment292('"+id+"',"+r+")",'commentCard292')+a('share','ابعته','ابعته لحد',null,"share69Open('"+id+"')",'shareCard73')+'</div>'}
function cardAirport272(o){const a=String(airportLabel77(o)||'').trim();return a&&!/يحتاج|غير معلن|غير محدد/.test(a)?(a.startsWith('مطار')?a:'السفر من '+a):''}
function pricePanel350(price,basis,compact){
 if(!compact)return '<div class="safirPricePanel294"><b class="safirPrice235">'+E(price)+'</b><small>'+E(basis)+'</small></div>';
 const v=String(price),starts=v.startsWith('يبدأ من '),amount=starts?v.slice('يبدأ من '.length):v,unknown=amount==='السعر عند الطلب',wide=/[\d٠-٩]{1,3}(?:[,٬][\d٠-٩]{3}){1,}/u.test(amount)&&amount.replace(/[^0-9٠-٩]/g,'').length>=6;
 return '<div class="safirPricePanel294 safirUnifiedPrice350" data-price-kind350="'+(unknown?'unknown':starts?'starting':'exact')+'"><b class="safirPrice235"'+(wide?' data-price-wide350="1"':'')+' aria-label="'+E(v)+'">'+(starts?'<span class="safirPricePrefix350">يبدأ من </span>':'')+'<span class="safirPriceAmount350">'+E(amount)+'</span></b><small>'+E(basis)+'</small></div>'
}
function summaryArt(o,r,m=W.programThumb106.model(o,r,{format:fmt}),price=priceDisplay106(o,r),basis=roomPriceLabel114(r),discountVisible=false,compactPrice=false){const copy=cleanTitle238(o,m),airport=cardAirport272(o),len=copy.trip.length+copy.hotel.length+String(m.date||m.period).length+String(m.days).length+String(price).length+String(basis).length+(airport.length>26?airport.length-26:0),den=len>114||copy.trip.length>49||copy.hotel.length>43?'2':len>91||copy.trip.length>34||copy.hotel.length>27?'1':'0';return '<div class="safirCardSummary234" data-dense238="'+den+'">'+(ribbon(o,discountVisible&&o.installments===true)||'<small class="safirCardRibbon234 safirCardRibbonSpace292" aria-hidden="true">&nbsp;</small>')+'<strong title="'+E(copy.original)+'" aria-label="'+E(copy.original)+'">'+E(copy.trip)+'</strong>'+(copy.hotel?'<span class="safirHotelName238">'+E(copy.hotel)+'</span>':'')+'<span class="safirDate235">'+E(m.date||m.period)+'</span><span class="safirDuration238">'+E(m.days)+'</span>'+(airport?'<span class="safirAirport272">'+E(airport)+'</span>':'')+pricePanel350(price,basis,compactPrice)+'</div>'}
function open(id,r,booking=false){if(!/^[\w-]{1,120}$/.test(id))return;const o=activeBooking112(id);if(!o)return notice('العرض لم يعد متاحًا');if(Number.isInteger(r)&&r!==room&&!trip72States.has(id)){trip72States.set(id,trip81Norm({r,a:1,pay:'ask',quote:null,fromLink:false}))}if(booking)return openBooking112(id);const keep=active==='details'&&prev!=='details'?prev:null;go('details',id);if(keep)prev=keep}
W.SafirCardOpen235=open;
function render(o,r=room){if(!o||!W.programThumb106||typeof o.id!=='string'||!/^[-\w]{1,120}$/.test(o.id))return old(o);const n=Number.isInteger(r)&&r>=0&&r<3?r:room,m=W.programThumb106.model(o,n,{format:fmt}),id=E(o.id),parts=W.programThumb106.v1Parts(o,n,{format:fmt}),t=D.createElement('template');t.innerHTML=parts.facts;const lod=lodging238(o,n,parts.facts);
 const price=priceDisplay106(o,n), basis=roomPriceLabel114(n),warn=cardCaution95(o).split(' · ').filter(x=>x!=='السعر النهائي عند الاستفسار').join(' · '),ref=t.content.querySelector('[data-program-ref173]')?.outerHTML||'';
 const discount=discountRibbon237(o),details="SafirCardOpen235('"+id+"',"+n+")";
 return '<section class="trip card shopTrip110 homeV1Card safirCard234 safirCard235" data-offer234="'+id+'" data-safir-tone238="'+tone238(o)+'"><div class="safirCardArt234"><div class="shopArtwork110" role="button" tabindex="0" aria-label="تفاصيل البرنامج" onclick="'+details+'" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();'+details+'}">'+photo(o)+discount+summaryArt(o,n,m,price,basis,Boolean(discount),true)+'</div>'+actions(o,n)+'</div><div class="v1CardBody">'+ref+'<div class="shopCardHead110">'+cardCompanyIdentity202(o,true)+'</div>'+lod+'<div class="shopMeta110">'+(cardAirport272(o)?'':'<span>'+E(airportLabel77(o))+'</span>')+cardInstallment240(o,n)+(warn?'<span class="shopWarn110 safirCardCaution238" title="'+E(priceCaution95(o))+'">'+E(warn)+'</span>':'')+'</div></div><div class="safirCardActions235"><div class="actions cardActions73"><button type="button" class="primary" onclick="'+details+'">باقي التفاصيل</button></div><button type="button" class="shopBook112" onclick="SafirCardOpen235(\''+id+'\','+n+',true)">استفسر</button></div></section>';
}
W.SafirCompactCard235=render;W.card=function(o){return render(o,room)};
const oldCompare=W.compare;
if(typeof oldCompare==='function')W.compare=function(a){const html=oldCompare.apply(this,arguments),t=D.createElement('template');t.innerHTML=html;const grid=t.content.querySelector('.webCompareGridR2');if(!grid)return html;const rows=compareOrder102(pair.map(id=>a.find(o=>o.id===id)).filter(Boolean));for(const [i,c] of [...grid.children].entries()){const o=rows[i];if(!o)continue;const n=D.createElement('template');n.innerHTML=render(o,room);const p=c.querySelector('button[onclick^="pinCompare102"]');if(p)n.content.firstElementChild.append(p);c.replaceWith(n.content)}return [...t.content.childNodes].map(x=>x.outerHTML??x.textContent).join('')};

/* The shared detail CTA already describes the inquiry action. */
const oldOccupancy=W.trip72Occupancy114;if(typeof oldOccupancy==='function')W.trip72Occupancy114=function(s){return oldOccupancy(s).replace('، الرجال مع الرجال والسيدات مع السيدات،','\nالرجال مع الرجال\nوالستات مع الستات،')};
function fold(el,label){if(!el||el.closest('.safirFold235'))return;const d=D.createElement('details');d.className='safirFold235 card';const sm=D.createElement('summary');sm.textContent=label;el.before(d);d.append(sm,el);el.removeAttribute('open')}
const oldThumbRefresh=W.trip72RefreshThumb114;
if(typeof oldThumbRefresh==='function')W.trip72RefreshThumb114=function(o,state){const ret=oldThumbRefresh.apply(this,arguments),lod=D.querySelector('#page .safirDetailLodging238');if(lod&&o&&state)lod.innerHTML=lodging238(o,state.r);return ret};
const oldDetails=W.details;
if(typeof oldDetails==='function')W.details=function(o){
 const raw=oldDetails.apply(this,arguments);if(!o)return raw;const t=D.createElement('template');t.innerHTML=raw;
 const p=t.content,head=p.querySelector('.detailHead219'),summary=p.querySelector('.tripDetailSummary219');
 if(head&&summary){
  const n=trip72State(o).r,box=D.createElement('div');box.className='safirDetailPhoto235 safirCard235 safirDetailArt237';box.dataset.safirTone238=String(tone238(o));box.dataset.offer234=o.id;
  const discount=discountRibbon237(o);box.innerHTML='<div class="safirCardArt234"><div class="shopArtwork110">'+photo(o)+discount+summaryArt(o,n,undefined,undefined,undefined,Boolean(discount))+'</div>'+actions(o,n)+'</div><small class="safirDetailArtCaption237"><a href="'+E(asset(o))+'" target="_blank" rel="noopener">شوف الصورة كاملة</a></small>';
  const heroTitle=box.querySelector('.safirCardSummary234 strong');if(heroTitle){const h=D.createElement('h1');h.textContent=heroTitle.textContent;for(const a of heroTitle.attributes)h.setAttribute(a.name,a.value);heroTitle.replaceWith(h)}
  const heroPrice=box.querySelector('.safirPrice235'),heroRoom=box.querySelector('.safirPricePanel294>small');
  const oldPrice=summary.querySelector('[data-detail-price219]'),oldRoom=summary.querySelector('[data-detail-room219]');
  if(heroPrice&&oldPrice){heroPrice.setAttribute('data-detail-price219','');heroPrice.setAttribute('aria-live','polite');heroPrice.textContent=oldPrice.textContent}
  if(heroRoom&&oldRoom){heroRoom.setAttribute('data-detail-room219','');heroRoom.textContent=oldRoom.textContent}
  summary.querySelector('.tripDetailAmount219')?.remove();
  summary.classList.add('safirUnifiedDetail238');summary.dataset.safirTone238=String(tone238(o));summary.prepend(box);
  head.querySelector('h2')?.remove();head.querySelector('.detailNav219>.heart')?.remove();
  const operator=head.querySelector('.detailMeta219 [data-operator-link230]')||head.querySelector('.detailMeta219>span:not([data-travel-date116])');
  const meta=D.createElement('div');meta.className='safirUnifiedMeta238';if(operator)meta.append(operator);
  const ref=(W.SafirProgramReference173?.display?.(o)||W.SafirProgramReference173?.label(o));
  if(ref){const num=D.createElement('div');num.className='safirDetailRef235';num.textContent='رقم البرنامج: '+ref;meta.append(num)}
  // R343: keep original price, inquiry, source, and room controls; group them together.
  const artwork=box.querySelector('.safirCardArt234'),tools=box.querySelector('.safirTools235'),caption=box.querySelector('.safirDetailArtCaption237');
  const actionsRow=D.createElement('div');actionsRow.className='safirDetailActions343';
  if(tools)actionsRow.append(tools);if(caption)actionsRow.append(caption);
  if(artwork)artwork.append(meta,actionsRow);else box.append(meta,actionsRow);
  head.querySelector('.detailMeta219')?.remove();head.after(summary);
  const decision=D.createElement('div');decision.className='safirDetailDecision343';
  const price=box.querySelector('.safirPricePanel294');
  if(price)decision.append(price);
  const rates=D.createElement('div');rates.className='safirDetailRates343';rates.setAttribute('aria-label','أسعار الفرد حسب التسكين');
  for(const [i,label] of ['رباعي','ثلاثي','ثنائي'].entries()){
   const item=D.createElement('div');const name=D.createElement('span'),value=D.createElement('b');
   name.textContent=label;value.textContent=priceDisplay106(o,i);item.append(name,value);rates.append(item)
  }
  decision.append(rates);
  const edit=summary.querySelector('.tripSummaryEdit219'),cta=summary.querySelector('.tripDetailGrid219'),notice=summary.querySelector('.tripDetailNotice219'),evidence=summary.querySelector('.priceEvidence242');
  for(const el of [edit,cta,notice,evidence])if(el)decision.append(el);
  summary.classList.add('safirDetailTwo343');summary.append(decision);
  const prevThumb=p.querySelector('.offerVisual.programCard106');
  if(prevThumb){const lodging=D.createElement('div');lodging.className='safirDetailLodging238';lodging.innerHTML=lodging238(o,n);prevThumb.replaceWith(lodging);
   const body=lodging.closest('section.card');if(body){body.classList.add('safirDetailBody238');if(lodging.querySelector('.v1CardLodging')){summary.append(lodging);box.querySelector('.safirHotelName238')?.remove()}const rateHead=[...body.children].find(x=>x.tagName==='H2'&&x.textContent.trim()==='سعر الفرد');const cost=body.querySelector('#detailCostReview171');
    if(rateHead){const rates=D.createElement('details');rates.className='safirFold235 safirRates238';const sm=D.createElement('summary');sm.textContent='أسعار الغرف وباقي التفاصيل';rates.append(sm);rateHead.before(rates);
     for(let e=rateHead;e;){const next=e.nextElementSibling;if(e===cost)rates.before(e);else if(e===rateHead)e.remove();else rates.append(e);e=next}
    }
   }
  }
  // A comparison action is already on the artwork; retain other bottom actions unchanged.
  const duplicate=[...p.querySelectorAll('button')].find(b=>b.getAttribute('onclick')==='toggle(detail)'&&!b.closest('.safirCardArt234'));if(duplicate){const parent=duplicate.parentElement;duplicate.remove();if(parent?.classList.contains('actions')&&!parent.children.length)parent.remove()}
 }
 const labels=[['[aria-label="ملخص الرحلة"]','ملخص الرحلة'],['#detailCostReview171','السعر وإيه اللي شامل'],['.detailPractical224','هل الرحلة مناسبة لي؟'],['.trip72Panel','الغرف وعدد المسافرين'],['.companyTrip112','مين منزّل البرنامج؟']];
 labels.forEach(([sel,label])=>{const el=p.querySelector(sel);if(!el)return;const summary=sel==='[aria-label="ملخص الرحلة"]';if(el.tagName==='DETAILS'){el.open=summary}else{if([ '[aria-label="ملخص الرحلة"]','#detailCostReview171','.companyTrip112'].includes(sel))el.querySelector(':scope>h3')?.remove();fold(el,label);if(summary){const group=el.closest('details');if(group)group.open=true}}});
 return [...p.childNodes].map(x=>x.outerHTML??x.textContent).join('')
};
const oldJump=W.detailDecisionJump222;if(typeof oldJump==='function')W.detailDecisionJump222=function(sel){try{const el=D.querySelector('#page '+sel);const host=el?.closest('details');if(host)host.open=true}catch(_){}return oldJump.apply(this,arguments)};
D.addEventListener('click',e=>{if(e.target.closest?.('.tripSummaryEdit219')){const h=D.querySelector('.trip72Panel')?.closest('details');if(h)h.open=true}},true);
let queued=false;
function paint(){queued=false;const page=D.getElementById('page');if(!page)return;
 if(document.body.dataset.view==='companies'){if(!page.querySelector('.logoBandR4')&&typeof W.logoRailR4==='function')page.querySelector('.companyMainHeading187')?.insertAdjacentHTML('afterend',W.logoRailR4());return}
 if(typeof active==='undefined'||active!=='home')return;
 page.querySelectorAll('.logoBandR4').forEach(x=>x.remove());page.querySelector('.resultsDisplay223')?.setAttribute('hidden','');
 const grid=page.querySelector('#results > .shopGrid110'),results=grid?[...grid.children].filter(x=>x.matches('.shopTrip110')):[],assist=page.querySelector('#homeSecondary73 .v1Assist');
 if(results.length>=6){let inline=grid.querySelector('.safirInlineAssist234');if(!inline){inline=D.createElement('section');inline.className='v1Assist safirInlineAssist234';inline.innerHTML='<h2>خلّينا نساعدك تختار</h2><div class="quickR4"><button type="button" onclick="go(\'matcher\')">على حسب الفلوس اللي معايا</button><button type="button" onclick="go(\'borg102\')">رحلات برج العرب</button><button type="button" onclick="go(\'compare\')">قارن البرامج</button></div><div class="webToolPair34">'+(typeof advisor117Button==='function'?advisor117Button():'')+(typeof market117Button==='function'?market117Button():'')+'</div>';results[5].after(inline)}if(assist)assist.hidden=true}else if(assist)assist.hidden=false;
}
function queue(){if(!queued){queued=true;requestAnimationFrame(paint)}}
function init(){new MutationObserver(queue).observe(D.getElementById('page')||D.body,{subtree:true,childList:true});queue()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

;

;/* layout238.js */
/* R238: consolidate the existing home sales path and mobile navigation; preserve routes and storage. */
(()=>{'use strict';
const D=document,W=window,mq=matchMedia('(max-width:1099px)');
const native=()=>D.documentElement.classList.contains('safirNative43')||/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'');
const searchIcon='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>';
const accountIcon='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21v-2a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v2"/></svg>';
function hide(b,yes){if(!b)return;b.hidden=yes;if(yes)b.style.setProperty('display','none','important');else b.style.removeProperty('display')}
const selector=action=>`button[onclick="${action}"]`;
function updateNav(){
 const nav=D.getElementById('nav');if(!nav||native()||nav.hasAttribute('data-boot-inert220'))return;
 const program=nav.querySelector(selector('goProgramsWebR2()'));
 if(!program)return;
 const mobile=mq.matches,home=nav.querySelector(selector('goHomeWebR2()')),company=nav.querySelector(selector("go('national46')")),compare=nav.querySelector(selector("go('compare')")),fav=nav.querySelector(selector("go('fav')")),more=nav.querySelector(selector('openPortal47()'));
 let account=nav.querySelector('#navAccount238');
 if(!mobile){if(account)account.remove();hide(company,false);hide(more,false);hide(compare,true);hide(fav,true);if(program.dataset.layout238){program.firstElementChild.innerHTML=program.dataset.layout238;delete program.dataset.layout238;program.lastElementChild.textContent='البرامج';program.title='البرامج';program.setAttribute('aria-label','البرامج')};nav.style.setProperty('grid-template-columns','repeat(4,minmax(0,1fr))','important');return}
 hide(home,false);hide(program,false);hide(compare,false);hide(fav,false);hide(company,true);hide(more,true);
 nav.style.setProperty('grid-template-columns','repeat(5,minmax(0,1fr))','important');
 if(!program.dataset.layout238){program.dataset.layout238=program.firstElementChild.innerHTML;program.firstElementChild.innerHTML=searchIcon;program.lastElementChild.textContent='دوّر';program.title='دوّر على البرامج';program.setAttribute('aria-label','دوّر على البرامج');if(!program.dataset.searchJump238){program.dataset.searchJump238='1';program.addEventListener('click',()=>{if(!mq.matches||native())return;requestAnimationFrame(()=>requestAnimationFrame(()=>D.getElementById('search234')?.scrollIntoView({block:'start',behavior:'auto'})))})}}
 if(compare){const count=compare.querySelector('.counter')?.textContent.trim()||'0',label='قارن';if(compare.lastElementChild.textContent!==label)compare.lastElementChild.textContent=label;compare.title=label;compare.setAttribute('aria-label',label+'، '+count+' برامج');if(!compare.querySelector('.counter')){const badge=D.createElement('b');badge.className='counter';badge.textContent='0';compare.firstElementChild.append(badge)}}
 if(!account){account=D.createElement('button');account.id='navAccount238';account.type='button';account.innerHTML='<span class="symbol">'+accountIcon+'</span><span>حسابي</span>';account.setAttribute('aria-label','حسابي');account.title='حسابي';account.addEventListener('click',()=>location.assign('services/account.html'));nav.append(account)}
}
const oldNav=W.navAccessibility220;if(typeof oldNav==='function')W.navAccessibility220=function(){const result=oldNav.apply(this,arguments);updateNav();return result};
// Use the existing results disclosure even for the no-filter first visit, to put cards above repetitive controls.
const oldResultOptions=W.resultOptionsEligible219;if(typeof oldResultOptions==='function')W.resultOptionsEligible219=function(filtered,count){const open=resultOptionsOpen219,old=oldResultOptions.apply(this,arguments);if(!filtered&&count>0){resultOptionsOpen219=open;return true}return old};
let disclosureOpen=history.state?.safirBack65?.anchor172?.scope==="section:discoverRail101";
function compactHome(){
 if(native()||typeof active!=='string'||active!=='home')return;
 const page=D.getElementById('page'),rail=D.getElementById('shopDiscovery110'),results=D.getElementById('results');if(!page||!rail||!results)return;
 if(!rail.parentElement.matches('.featuredDisclosure238')){const det=D.createElement('details');det.className='featuredDisclosure238';det.open=disclosureOpen;const sm=D.createElement('summary');sm.innerHTML='<b>عمرات مميزة</b><small>مختارات من شركات مختلفة</small>';rail.before(det);det.append(sm,rail);det.addEventListener('toggle',()=>{if(det.isConnected){disclosureOpen=det.open;if(det.open&&rail.hasAttribute('data-lazy-featured256')&&!rail.firstElementChild)rail.innerHTML=discovery101()}})}
 const det=rail.parentElement;if(det.hidden!==rail.hidden)det.hidden=rail.hidden;if(det.open&&rail.hasAttribute('data-lazy-featured256')&&!rail.firstElementChild)rail.innerHTML=discovery101();
 // The previous trust section remains after the catalogue, but expanded duplicates don't claim space.
 // No controls are cloned and all existing links, IDs and click handlers are retained.
 const assist=page.querySelector('#homeSecondary73 .v1Assist');const inline=results.querySelector('.safirInlineAssist234');if(assist&&inline&&!assist.hidden)assist.hidden=true;
}
let queued=false;function run(){queued=false;compactHome();updateNav()}D.addEventListener('safir-first-layout257',run,{once:true});function queue(){if(!queued){queued=true;requestAnimationFrame(run)}}
function install(){const page=D.getElementById('page'),nav=D.getElementById('nav');if(page)new MutationObserver(queue).observe(page,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});if(nav)new MutationObserver(queue).observe(nav,{childList:true});mq.addEventListener?.('change',queue);queue();if(typeof active==='string'&&active==='home'&&D.getElementById('results')?.querySelector('.shopResultsHead110')&&!D.getElementById('resultsOptions219')&&typeof showResults==='function')showResults()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
;
