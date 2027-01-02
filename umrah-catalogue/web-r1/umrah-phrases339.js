/* Safir card phrase bank: stable, local visual text only, no prices or booking state. */
(()=>{'use strict';const D=document;
const BANK=Object.freeze({"general":["لبِّ النداء","شوق الحرمين","نداء الروح","رحلة السكينة","وجهة القلوب","سكينة الروح","نسائم الحرم","عبق الحرمين","شوق اللقاء","طمأنينة القلب","نور الحرمين","حنين الروح","رحاب الطمأنينة","القلب هناك","اشتاقت روحي","مكة تناديك","اقترب اللقاء","أمنية العمر","حلم السنين","حنين مكة","وللقلب وجهة","وللكعبة حنين","يا رب زيارة","موعد السكينة","رحلة اشتياق","هناك السكينة","شوق يتجدد","حقّق أمنيتك","لبِّ شوقك","ابدأ رحلتك","حقّق حلمك","عمرتك تنتظرك","اتبع شوقك","عمرتك أقرب","متأجلش حلمك","اختر عمرتك","وجهتك مكة","رحلة تليق بك","مقام من نور","في رحاب السكينة","حيث يطمئن القلب","من الشوق للقاء","نفسك تكون هناك؟","إمتى عمرتك؟","وحشتك الكعبة؟","متأجلش الشوق"],"ramadan":["أمنية رمضان","رمضان الحرمين","رمضان في مكة","رمضان بجوار الكعبة","رمضان بين الحرمين","ليالي الحرم","نفحات رمضان","رمضان أقرب لقلبك"],"shaban":["شعبان في الحرم","استعد لرمضان","نفحات شعبان","وللكعبة حنين","لبِّ شوقك","ابدأ رحلتك"],"both":["استقبل رمضان هناك","أمنية رمضان","نفحات رمضان","شوق الحرمين"]});
function hash(s){let n=2166136261;for(const ch of String(s||'')){n^=ch.codePointAt(0);n=Math.imul(n,16777619)}return n>>>0}
function phrase(o){const key=String(o?.id||'');const title=String(o?.title||'')+' '+String(o?.season||'')+' '+String(o?.month||'');const ram=/رمضان/.test(title),sha=/شعبان/.test(title);const src=ram&&sha?BANK.both:ram?BANK.ramadan:sha?BANK.shaban:BANK.general;return src[hash(key)%src.length]}
window.SafirCardPhrase339=Object.freeze({phrase,hash});
if(!matchMedia('(min-width:1280px)').matches)return;
function paint(){
 for(const c of D.querySelectorAll('.refCard332[data-offer234],.safirDetailArt237[data-offer234]')){
  const host=c.querySelector('.safirCardPhoto234'),id=c.dataset.offer234;if(!host||!id)continue;
  const offer=typeof activeBooking112==='function'?activeBooking112(id):null;if(!offer)continue;
  let label=host.querySelector(':scope>.safirPhotoPhrase339');
  if(!label){label=D.createElement('span');label.className='safirPhotoPhrase339';host.append(label)}
  const msg=phrase(offer),name=window.SafirMarketingName338?.name(offer)||'';if(label.dataset.name339!==name||label.dataset.msg339!==msg){label.replaceChildren();const n=D.createElement('span'),t=D.createElement('span');n.className='safirMarketingName339';n.textContent=name;t.className='safirSlogan339';t.textContent=msg;label.append(n,t);label.dataset.name339=name;label.dataset.msg339=msg}
  const shape=String(hash(id+'-shape')%4);if(host.dataset.phraseShape339!==shape)host.dataset.phraseShape339=shape
 }
}
let pending=false;function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;paint()})}}paint();new MutationObserver(schedule).observe(D.body,{childList:true,subtree:true});addEventListener('resize',schedule,{passive:true});
})();
