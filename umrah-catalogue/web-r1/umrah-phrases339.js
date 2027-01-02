/* Safir card phrase bank: stable, local visual text only, no prices or booking state. */
(()=>{'use strict';const D=document;
const BANK=Object.freeze({"general":["لبِّ النداء","شوق الحرمين","نداء الروح","رحلة السكينة","وجهة القلوب","سكينة الروح","نسائم الحرم","عبق الحرمين","شوق اللقاء","طمأنينة القلب","نور الحرمين","حنين الروح","رحاب الطمأنينة","القلب هناك","اشتاقت روحي","مكة تناديك","اقترب اللقاء","أمنية العمر","حلم السنين","حنين مكة","وللقلب وجهة","وللكعبة حنين","يا رب زيارة","موعد السكينة","رحلة اشتياق","هناك السكينة","شوق يتجدد","حقّق أمنيتك","لبِّ شوقك","ابدأ رحلتك","حقّق حلمك","عمرتك تنتظرك","اتبع شوقك","عمرتك أقرب","متأجلش حلمك","اختر عمرتك","وجهتك مكة","رحلة تليق بك","مقام من نور","في رحاب السكينة","حيث يطمئن القلب","من الشوق للقاء","نفسك تكون هناك؟","إمتى عمرتك؟","وحشتك الكعبة؟","متأجلش الشوق"],"ramadan":["أمنية رمضان","رمضان الحرمين","رمضان في مكة","رمضان بجوار الكعبة","رمضان بين الحرمين","ليالي الحرم","نفحات رمضان","رمضان أقرب لقلبك"],"shaban":["شعبان في الحرم","استعد لرمضان","نفحات شعبان","وللكعبة حنين","لبِّ شوقك","ابدأ رحلتك"],"both":["استقبل رمضان هناك","أمنية رمضان","نفحات رمضان","شوق الحرمين"]});
function hash(s){let n=2166136261;for(const ch of String(s||'')){n^=ch.codePointAt(0);n=Math.imul(n,16777619)}return n>>>0}
function phrase(o){const key=String(o?.id||'');const title=String(o?.title||'')+' '+String(o?.season||'')+' '+String(o?.month||'');const ram=/رمضان/.test(title),sha=/شعبان/.test(title);const src=ram&&sha?BANK.both:ram?BANK.ramadan:sha?BANK.shaban:BANK.general;return src[hash(key)%src.length]}
window.SafirCardPhrase339=Object.freeze({phrase,hash});
/* Compact card presentation, preserving original program details and booking controls. */
function airportShort(o,old){
 const a=String(typeof airportLabel77==='function'?airportLabel77(o):old||'').trim();
 if(!a||/يحتاج|غير معلن|غير محدد/.test(a))return '';
 const cleaned=a.replace(/^السفر من\s+/,'').replace(/^مطار\s+/,'').trim();
 if(/^(القاهرة|القاهرة الدولي)$/u.test(cleaned))return 'مطار القاهرة';
 if(/^(برج العرب|برج العرب الدولي)$/u.test(cleaned))return 'مطار برج العرب';
 if(/^(سفنكس|سفنكس الدولي)$/u.test(cleaned))return 'مطار سفنكس';
 return a.startsWith('مطار')?a:'مطار '+cleaned;
}
function paint(){
 for(const c of D.querySelectorAll('.safirCard235[data-offer234]')){
  const host=c.querySelector('.safirCardPhoto234'),id=c.dataset.offer234;if(!host||!id)continue;
  const offer=typeof activeBooking112==='function'?activeBooking112(id):null;if(!offer)continue;
  let label=host.querySelector(':scope>.safirPhotoPhrase339');
  if(!label){label=D.createElement('span');label.className='safirPhotoPhrase339';host.append(label)}
  const msg=phrase(offer);if(label.dataset.msg339!==msg||label.querySelector('.safirMarketingName339')){label.replaceChildren();const t=D.createElement('span');t.className='safirSlogan339';t.textContent=msg;label.append(t);label.dataset.msg339=msg}
  const shape=String(hash(id+'-shape')%4);if(host.dataset.phraseShape339!==shape)host.dataset.phraseShape339=shape;
  const isDetail=c.classList.contains('safirDetailArt237');
  const summary=c.querySelector('.safirCardSummary234'),title=summary?.querySelector(isDetail?':scope>h1':':scope>strong');if(!summary||!title)continue;
  const name=window.SafirMarketingName338?.name(offer)||'';
  if(name&&title.dataset.marketing340!==name){
   const original=title.textContent.trim();title.dataset.original340=original;title.dataset.marketing340=name;title.textContent=name;
   title.setAttribute('aria-label',name+'، '+(title.title||original));
   const sub=original.replace(/^عمرة\s*/u,'').trim();
   if(sub&&original!==name){const el=D.createElement('span');el.className=isDetail?'safirSeason340 safirOriginalName344':'safirSeason340';el.textContent=isDetail?original:sub;el.title=title.title||original;title.after(el)}
  }
  if(isDetail)continue;
  let ref=c.querySelector('[data-program-ref173]');if(ref&&ref.parentElement!==host){ref.classList.add('safirNumber340');host.append(ref)}
  // Reuse the real, computed publication countdown and its explanatory tooltip.
  const ribbon=summary.querySelector('[data-program-ribbon195]');if(ribbon){ribbon.classList.add('safirCountdown340');host.append(ribbon)}
  // Existing generic image has accurate alternative text; remove only the redundant visual caption.
  host.querySelector('.refPhotoLabel332')?.remove();
  const ap=summary.querySelector('.safirAirport272');if(ap){
   const next=airportShort(offer,ap.textContent);if(next&&ap.dataset.short340!==next){ap.dataset.short340=next;
    for(const n of [...ap.childNodes])if(n.nodeType===3)n.remove();
    ap.append(D.createTextNode(next));
   }
  }
  if(!c.classList.contains('safirCompact340'))c.classList.add('safirCompact340');
 }
}
let pending=false;function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;paint()})}}paint();new MutationObserver(schedule).observe(D.body,{childList:true,subtree:true});addEventListener('resize',schedule,{passive:true});
})();
