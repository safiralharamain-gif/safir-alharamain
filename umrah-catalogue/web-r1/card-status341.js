/* R341: honest travel urgency and selection indication. Never infer inventory from dates. */
(()=>{'use strict';const D=document;
function travelDays(o,now=new Date()){
 const start=String(o?.start||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(start))return null;
 const t=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(x=>[x.type,x.value]));
 const a=Date.parse(t.year+'-'+t.month+'-'+t.day+'T00:00:00Z'),b=Date.parse(start+'T00:00:00Z');
 return Number.isFinite(a)&&Number.isFinite(b)?Math.round((b-a)/86400000):null
}
function labelFromPublishedStatus(o,status,now=new Date()){
 if(!status)return null;
 if(status.kind==='past')return {kind:'closed',text:'موعد السفر فات',title:status.title};
 if(status.kind==='closed')return {kind:'closed',text:o.paused?'العرض موقوف':'انتهى العرض',title:status.title};
 if(status.kind==='deadline')return {kind:'date',text:/آخر يوم/.test(status.text)?'آخر يوم معلن':'قرب آخر حجز',title:status.title};
 if(status.kind==='unknown')return null;
 if(!['near','travel'].includes(status.kind))return null;
 const d=travelDays(o,now);
 if(d===null||d<0)return null;
 return {kind:d<=10?'date':'info',text:d===0?'السفر النهارده':d<=5?'السفر خلال أيام':d===7?'فاضل أسبوع':d<=10?'السفر قرب':'استفسر عن الحجز',title:status.title}
}
function cardStatus(o,now=new Date()){return labelFromPublishedStatus(o,window.programThumb106?.ribbonStatus195(o,now),now)}
window.SafirCardStatus341=Object.freeze({travelDays,cardStatus,labelFromPublishedStatus,stretch:stretch340});
// Arabic kashida keeps the letters connected, while accessible text stays unmodified.
const leftJoin=/[بتثجحخسشصضطظعغفقكلمنهيئ]/u,rightJoin=/[اأإآابتثجحخدذرزسشصضطظعغفقكلمنهوىيئؤة]/u;
/* R351: short expressions keep the requested connected look. Longer lines
   get fewer elongations, spread across words rather than clumped in word one. */
function stretch340(text){
 const original=String(text||''),words=original.split(/(\s+)/),letters=(original.match(/\p{L}/gu)||[]).length;
 let budget=letters<=8?4:letters<=12?3:letters<=15?2:1;
 const items=words.map(word=>{
  const clusters=word.match(/\P{M}\p{M}*|\p{M}+/gu)||[],positions=[];
  for(let i=0;i<clusters.length-1;i++){
   const a=[...clusters[i]][0],b=[...clusters[i+1]][0];
   if(leftJoin.test(a)&&rightJoin.test(b)&&!(a==='ل'&&/[اأإآ]/u.test(b)))positions.push(i)
  }
  positions.sort((a,b)=>Math.abs(a-(clusters.length-2)/2)-Math.abs(b-(clusters.length-2)/2)||a-b);
  return {clusters,positions,chosen:new Set()}
 });
 while(budget>0){let used=false;for(const item of items){if(!budget)break;if(item.positions.length){item.chosen.add(item.positions.shift());budget--;used=true}}if(!used)break}
 return items.map(item=>item.clusters.map((part,i)=>part+(item.chosen.has(i)?'ـ':'')).join('')).join('')
}
function edges341(){
 if(D.getElementById('safirFlowEdges341'))return;
 const svg=D.createElementNS('http://www.w3.org/2000/svg','svg');svg.id='safirFlowEdges341';svg.setAttribute('aria-hidden','true');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.cssText='position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
 svg.innerHTML='<defs>'+
 '<clipPath id="safirFlow341a" clipPathUnits="objectBoundingBox"><path d="M .075 0 H .91 Q .985 0 .99 .09 L 1 .78 Q 1 .91 .945 .95 Q .90 1 .78 .982 L .12 .962 Q .035 .958 .012 .86 L 0 .16 Q 0 .04 .075 0 Z"/></clipPath>'+
 '<clipPath id="safirFlow341b" clipPathUnits="objectBoundingBox"><path d="M .015 .10 Q .03 .01 .13 .018 L .90 0 Q 1 0 1 .14 L .985 .88 Q .98 .98 .86 1 L .10 .984 Q 0 .96 0 .84 Z"/></clipPath>'+
 '<clipPath id="safirFlow341c" clipPathUnits="objectBoundingBox"><path d="M .065 0 Q .30 .028 .52 .008 L .91 0 Q 1 0 1 .16 V .83 Q .99 .96 .91 .97 L .25 1 Q .1 .995 .055 .92 L 0 .77 V .11 Q 0 0 .065 0 Z"/></clipPath>'+
 '<clipPath id="safirFlow341d" clipPathUnits="objectBoundingBox"><path d="M .10 .006 H .95 Q 1 .018 1 .13 L .99 .84 Q .97 .96 .90 .975 L .15 1 Q .05 .99 .018 .89 L 0 .16 Q .01 .05 .10 .006 Z"/></clipPath></defs>';
 D.body.prepend(svg)
}
edges341();

function paint(){
 for(const card of D.querySelectorAll('.safirCard235[data-offer234]:not(.safirDetailArt237)')){
  const host=card.querySelector('.safirCardPhoto234'),id=card.dataset.offer234;if(!host||!id)continue;
  const o=typeof activeBooking112==='function'?activeBooking112(id):null;if(!o)continue;
  const slogan=host.querySelector('.safirSlogan339'),label=host.querySelector('.safirPhotoPhrase339');if(slogan&&label?.dataset.msg339&&slogan.dataset.wide341!==label.dataset.msg339){
   const original=label.dataset.msg339;slogan.dataset.wide341=original;slogan.setAttribute('aria-label',original);slogan.textContent=stretch340(original);
   // The original wording remains in the phrase bank and title; no text is changed in programme data.
  }

  const inquiry=card.querySelector('.safirCardActions235 .shopBook112');if(inquiry&&inquiry.dataset.navy341!=='1'){
   inquiry.dataset.navy341='1';
   inquiry.style.setProperty('background','#1f3554','important');
   inquiry.style.setProperty('color','#fff9ef','important');
   inquiry.style.setProperty('border-color','#1b2e49','important');
  }

  let check=host.querySelector(':scope>.safirCompareCheck341');
  if(!check){check=D.createElement('span');check.className='safirCompareCheck341';check.textContent='✓';check.setAttribute('aria-hidden','true');host.append(check)}
  const status=cardStatus(o),discount=card.querySelector('.safirDiscountRibbon237');
  let badge=host.querySelector(':scope>.safirStatusRibbon341');
  if(discount||!status){if(badge)badge.remove();continue}
  if(!badge){badge=D.createElement('span');badge.className='safirStatusRibbon341';host.append(badge)}
  if(badge.dataset.kind341!==status.kind)badge.dataset.kind341=status.kind;
  if(badge.textContent!==status.text)badge.textContent=status.text;
  if(badge.title!==status.title)badge.title=status.title||'حسب تاريخ السفر المعلن';
 }
}
let pending=false;function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;paint()})}}paint();new MutationObserver(schedule).observe(D.body,{childList:true,subtree:true});
})();
