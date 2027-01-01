/* Safir guide cards: same public programme photo and title policy as catalogue; no private storage or booking mutations. */
(()=>{'use strict'; const D=document,W=window;
const asciiDigits238=x=>String(x).replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=1776?1776:1632)));
const normTitle238=x=>asciiDigits238(x).normalize('NFKC').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/\s+/g,' ').trim();
const escRE238=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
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
  const split=trip.split(/\s*[·–—|]\s*|\s+-\s+/);
  if(split.length>1){const last=normTitle238(split.at(-1));if(last&&last.length>=4&&key.startsWith(last+' '))split.pop();trip=split.filter((part,i)=>i===0||normTitle238(part)!==key).join(' · ')}
  if(normTitle238(trip).endsWith(key)){for(let i=0;i<trip.length;i++)if((i===0||/[\s·–—|:]/.test(trip[i-1]))&&normTitle238(trip.slice(i))===key){trip=trip.slice(0,i);break}}
 }
 trip=trip.replace(/\s*([·–—|])\s*(?=[·–—|])/g,' ').replace(/^[\s·–—|:-]+|[\s·–—|:-]+$/g,'').replace(/\s+/g,' ').trim()||'برنامج عمرة';
 return {original,trip,hotel:hotelKnown?hotel:''}
}

const node=(tag,t,cls)=>{const e=D.createElement(tag);if(t!=null)e.textContent=t;if(cls)e.className=cls;return e};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const idPattern=/^[A-Za-z0-9_-]{1,120}$/;
const num=new Map((W.SafirNumberLedger206?.entries||[]).filter(x=>Array.isArray(x)&&idPattern.test(x[0])&&Number.isSafeInteger(x[1])));
const fmt=n=>Number(n).toLocaleString('en-US',{maximumFractionDigits:2});
const price=n=>typeof n==='number'&&Number.isFinite(n)&&n>0&&n<=100000000;
const photo=id=>{const p=W.SafirStableTripPhoto235?.(id);return typeof p==='string'&&/^card-photos234\/\d{3}\.webp$/.test(p)?p:'hero31/makkah-city-384.webp'};
function icon(){const box=D.createElementNS('http://www.w3.org/2000/svg','svg');box.setAttribute('viewBox','0 0 24 24');box.setAttribute('width','19');box.setAttribute('height','19');box.setAttribute('fill','none');box.setAttribute('stroke','currentColor');box.setAttribute('stroke-width','1.8');box.setAttribute('aria-hidden','true');for(const [x,y] of [[6,12],[18,5],[18,19]]){const c=D.createElementNS(box.namespaceURI,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r','2.5');box.append(c)}for(const [x1,y1,x2,y2] of [[8,10.6,15.5,6.5],[8,13.4,15.5,17.5]]){const l=D.createElementNS(box.namespaceURI,'line');for(const [k,v] of Object.entries({x1,y1,x2,y2}))l.setAttribute(k,v);box.append(l)}return box}
function render({o,v,firm,root,date,fresh,valid,stale,changed}) {
 if(!idPattern.test(v.id))throw Error('invalid programme');
 const a=node('article',null,'guide-offer safirGuideTrip247');a.dataset.id=v.id;a.dataset.tone247=String(hash(v.id)%5);
 const target=new URL(root);target.searchParams.set('trip',v.id);
 const guard=e=>{if(!fresh()||!valid(o)){e.preventDefault();stale();return false}return true};
 const art=node('div',null,'guideTripArt247'),photoLink=node('a',null,'guideTripPhoto247'),im=node('img');
 photoLink.href=target.href;photoLink.setAttribute('aria-label','افتح تفاصيل '+(v.title||'برنامج عمرة'));photoLink.addEventListener('click',guard);
 im.src=new URL(photo(v.id),root).href;im.alt='صورة توضيحية للعمرة، مش صورة الفندق';im.loading='lazy';im.decoding='async';photoLink.append(im);art.append(photoLink);
 const copy=cleanTitle238(o,{title:v.title,makkah:v.hotel,date,period:v.period,days:v.days});
 const summary=node('div',null,'guideTripSummary247');
 summary.append(node('h3',copy.trip),...(copy.hotel?[node('span',copy.hotel,'guideTripHotel247')]:[]),node('span',date||v.period,'guideTripDate247'),node('span',v.days?v.days+' يومًا':'المدة عند الاستفسار','guideTripDuration247'));
 const risk=W.UmrahMarket117.fareRisk95(o),amount=price(o.prices?.[0])?o.prices[0]:null,currency=W.DurationPrice119.currency(o,'EGP');
 const unit=amount!==null&&currency==='EGP'?(risk.starting?'من ':'')+fmt(amount)+' ج':'السعر عند الاستفسار';
 summary.append(node('strong',unit,'guideTripPrice247'),node('small','السعر المعلن للفرد رباعي','guideTripBasis247'));
 art.append(summary);
 const share=node('button',null,'guideTripShare247');share.type='button';share.setAttribute('aria-label','شارك الرحلة');share.title='شارك الرحلة';share.append(icon());share.addEventListener('click',async e=>{if(!guard(e))return;try{const payload={title:v.title||'برنامج عمرة',url:target.href};if(navigator.share){await navigator.share(payload);return}if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(target.href);share.title='الرابط اتنسخ';share.setAttribute('aria-label','الرابط اتنسخ');feedback.textContent='الرابط اتنسخ.'}catch(err){if(err?.name==='AbortError')return;feedback.textContent='افتح تفاصيل الرحلة وانسخ رابطها من المتصفح.'}});art.append(share);a.append(art);
 const body=node('div',null,'guideTripBody247');
 const ref=num.get(v.id);if(ref)body.append(node('small','برنامج رقم '+ref,'guideTripRef247'));
 body.append(node('b',(firm.key==='safir'?'التسويق والمتابعة: ':'شركة السياحة: ')+firm.label,'guideTripCompany247'));
 const lod=node('div',null,'guideTripLodging247');
 for(const [label,value] of [['فندق مكة',v.hotel],['فندق المدينة',v.madina]]){const cell=node('div');cell.append(node('small',label),node('b',value||'لسه محتاج تأكيد'));lod.append(cell)}body.append(lod);
 if(v.airport)body.append(node('span','مطار السفر المعلن: '+v.airport,'guideTripAirport247'));
 const caution=['السعر والتوافر محتاجين تأكيد الشركة'];
 if(o.flightExcluded105===true)caution.push('الطيران غير مشمول');else if(risk.air)caution.push('سعر الطيران تقديري');else if(!W.UmrahMarket117.airfareIncluded66(o))caution.push('شمول الطيران يحتاج تأكيد');
 if(risk.fx)caution.push('الصرف ممكن يتغير');if(o.installments===true)body.append(node('span','تقسيط معلن · راجع الشروط','guideTripInstallment247'));
 if(changed)body.append(node('small','فيه تحديث في بيانات العرض'));
 body.append(node('small',caution.join(' · '),'guideTripCaution247'));
 const note=node('details',null,'guideTripSource247');note.append(node('summary','مصدر الإعلان'),node('p',(v.source||'الكتالوج العام')+(v.verified?' · تاريخ مراجعة المصدر: '+v.verified:'')),node('p','التاريخ ده مش تأكيد مستقل للسعر أو للمقعد. الصورة توضيحية للعمرة.'));body.append(note);
 const link=node('a','باقي تفاصيل الرحلة والاستفسار','guideTripOpen247');link.href=target.href;link.addEventListener('click',guard);body.append(link);
 const feedback=node('small',null,'guideTripFeedback247');feedback.setAttribute('role','status');body.append(feedback);a.append(body);return a;
}
W.SafirGuideCards247=Object.freeze({render,photo});
})();
