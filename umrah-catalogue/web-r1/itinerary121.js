(function(g){
'use strict';
const NAME_KEY='umrahGreeting121';
const normal=s=>String(s??'').replace(/[٠-٩۰-۹]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.includes(c)?'٠١٢٣٤٥٦٧٨٩'.indexOf(c):'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[ـ\u064b-\u065f\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي');
const months={يناير:1,فبراير:2,مارس:3,ابريل:4,مايو:5,يونيو:6,يوليو:7,اغسطس:8,سبتمبر:9,اكتوبر:10,نوفمبر:11,ديسمبر:12};
const isDate=s=>typeof s==='string'&&/^20\d\d-\d\d-\d\d$/.test(s)&&!isNaN(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
function iso(y,m,d){let s=[y,String(m).padStart(2,'0'),String(d).padStart(2,'0')].join('-');return isDate(s)?s:null}
function sourceOK(o){if(!o||!isDate(o.verified)||typeof o.sourceLabel!=='string'||!o.sourceLabel.trim())return false;try{if(typeof referenceFull115!=='undefined')return !viewLocal&&referenceFull115.get(o.id)===snapshot115(o);const u=new URL(o.sourceUrl);return u.protocol==='https:'&&!u.username&&!u.password}catch(e){return false}}
// Reuse the formatter and current UTC minute, not the local computer's calendar.
const cairoDayFormat278=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'});
let cairoMinute278=NaN,cairoValue278='';
function cairoDay(d=new Date()){const k=Math.floor(Number(d)/60000);if(Number.isFinite(k)&&k===cairoMinute278)return cairoValue278;const p=Object.fromEntries(cairoDayFormat278.formatToParts(d).map(x=>[x.type,x.value]));const v=p.year+'-'+p.month+'-'+p.day;if(Number.isFinite(k)){cairoMinute278=k;cairoValue278=v}return v}
function daysBetween(a,b){return isDate(a)&&isDate(b)?Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/86400000):null}
function dateTokens(p){p=normal(p);const re=/\b(20\d\d)-(\d\d)-(\d\d)\b|(\d{1,2})\s+(يناير|فبراير|مارس|ابريل|مايو|يونيو|يوليو|اغسطس|سبتمبر|اكتوبر|نوفمبر|ديسمبر)\s+(20\d\d)(?!\d)/g;return [...p.matchAll(re)].map(m=>({value:m[1]?iso(m[1],m[2],m[3]):iso(m[6],months[m[5]],m[4]),at:m.index,end:m.index+m[0].length})).filter(x=>x.value)}
function schedule(o){
 if(!o||!sourceOK(o)||!isDate(o.start))return {start:null,end:null};
 const resolved=g.DurationPrice119?.dates(o);if(resolved?.source==='period'&&resolved.start===o.start&&resolved.end&&!resolved.conflict&&!g.DurationPrice119.dateDurationIssue(o))return {start:resolved.start,end:resolved.end};
 const period=normal(o.period),tokens=dateTokens(period);if(!tokens.length||tokens[0].value!==o.start)return {start:null,end:null};
 // Reject ambiguous day ranges before first full date, e.g. 22–23 يناير 2027.
 if(/\d{1,2}\s*[-–—/]|\d{1,2}\s*(?:او|الى|الي)\s*$/.test(period.slice(0,tokens[0].at).trim()))return {start:null,end:null};
 if(/^\s*[-–—/]\s*\d{1,2}\s*(?:يناير|فبراير|مارس|ابريل|مايو|يونيو|يوليو|اغسطس|سبتمبر|اكتوبر|نوفمبر|ديسمبر)?\s*20\d\d/.test(period.slice(tokens[0].end))&&tokens.length===1)return {start:null,end:null};
 const second=tokens[1],sep=second?period.slice(tokens[0].end,second.at):'';
 const end=tokens.length===2&&/^(?:\s*(?:[-–—]|الي|الى|حتى|حتي|إلى)\s*)$/.test(sep)&&daysBetween(o.start,second.value)>=0?second.value:null;
 if(tokens.length>2)return {start:null,end:null};
 return {start:o.start,end};
}
function countdown(o,now=new Date()){const s=schedule(o),today=cairoDay(now),d=daysBetween(today,s.start);if(d===null||d<0||o.paused===true)return null;return {date:s.start,days:d,source:o.sourceLabel};}
function deadline(o,now=new Date()){
 // `until` is display validity, often generated; never a booking deadline.
 if(!o||o.bookingDeadlineVerified!==true||!sourceOK(o)||!isDate(o.bookingDeadlineDate)||!dateTokens(o.bookingDeadlineEvidence).some(t=>t.value===o.bookingDeadlineDate))return null;
 let d=daysBetween(cairoDay(now),o.bookingDeadlineDate);return d!==null&&d>=0?{date:o.bookingDeadlineDate,days:d,source:o.sourceLabel}:null
}
function explicitNights(o){if(Number.isInteger(o.makkahNights)&&Number.isInteger(o.medinaNights)&&o.makkahNights>0&&o.medinaNights>0&&o.makkahNights+o.medinaNights<=60&&(!o.days||o.makkahNights+o.medinaNights+1===o.days))return {m:o.makkahNights,d:o.medinaNights};if(o.id==='asl1448_13_jan21'&&sourceOK(o)&&o.days===13&&normal(o.hotel).includes('سنود الريان')&&/جوهر[هة] الرشيد/.test(normal(o.madina)))return {m:9,d:3};let s=normal(o.notes),m=null,d=null;const cityM='(?:مكه|مكة)',cityD='(?:ال)?مدين[هة]',unit='(?:ليل[هة]|ليال(?:ي)?)';
 function find(city){let a=s.match(new RegExp('(\\d{1,2})\\s*'+unit+'\\s*(?:ب|بال|في\\s+)?'+city));if(!a)a=s.match(new RegExp(city+'\\s*(\\d{1,2})\\s*'+unit));return a?+a[1]:null}
 m=find(cityM);d=find(cityD);
 if(d===null&&/ليلتان\s*(?:بال|في\s*)?مدين[هة]/.test(s))d=2;
 // Exact combined night statements, where second city inherits the unit.
 let md=s.match(new RegExp('(\\d{1,2})\\s*'+unit+'\\s*'+cityM+'\\s*(?:و|\\+)\\s*(\\d{1,2})\\s*'+cityD));
 if(md){m=+md[1];d=+md[2]}
 // Explicit total nights followed by component values (6 مكة و6 مدينة).
 let t=s.match(new RegExp('(\\d{1,2})\\s*'+unit+'\\s*[:：]\\s*(\\d{1,2})\\s*'+cityM+'\\s*و\\s*(\\d{1,2})\\s*'+cityD));
 if(t){if(+t[1]!==+t[2]+ +t[3])return null;m=+t[2];d=+t[3]}
 if(!Number.isInteger(m)||!Number.isInteger(d)||m<1||d<1||m+d>60)return null;
 if(Number.isInteger(o.days)&&o.days>0&&m+d+1!==o.days)return null;
 return {m,d}
}
function hotelKnown(v){return typeof v==='string'&&v.trim()&&!/^(?:غير محدد|غير معلوم|غير متاح|لم يحدد|—|-)$/u.test(v.trim())}
function evidence122(o){if(sourceOK(o))return o;try{const base=bundledFeed.offers.find(x=>x.id===o.id);return base&&sourceOK(base)&&['first','hotel','madina','start','period','days','notes','makkahNights','medinaNights','airport','flight'].every(k=>base[k]===o[k])?base:null}catch(_){return null}}
function itinerary(o){if(!o)return null;const original=evidence122(o),s=schedule(original),n=original?explicitNights(original):null;
 const mh=hotelKnown(o.hotel)?String(o.hotel).trim():null,dh=hotelKnown(o.madina)?String(o.madina).trim():null;
 const first=normal(original?.first).trim();const order=original&&mh&&dh&&/^مك[هة](?: اولا)?$/.test(first)?'m':original&&mh&&dh&&/^(?:ال)?مدين[هة](?: اولا| مباشرة)?$/.test(first)?'d':null;
 return {start:s.start,end:s.end,mh,dh,order,nights:n,days:Number.isInteger(o.days)&&o.days>0?o.days:null,airport:original&&hotelKnown(o.airport)?o.airport:null}
}
function readName(st){try{let x=JSON.parse(st.getItem(NAME_KEY)||'null');return x&&x.consent===true&&validName(x.name)?String(x.name).trim():''}catch(e){return ''}}
function validName(x){return typeof x==='string'&&x.trim().length>=1&&x.trim().length<=40&&/^[\p{L}\p{M} .'-]+$/u.test(x.trim())}
function saveName(st,name,consent){if(!consent||!validName(name))return false;try{st.setItem(NAME_KEY,JSON.stringify({name:name.trim(),consent:true}));return true}catch(e){return false}}
function clearName(st){try{st.removeItem(NAME_KEY);return true}catch(e){return false}}
const api={schedule,countdown,deadline,explicitNights,itinerary,readName,saveName,clearName,validName,cairoDay,daysBetween};
if(typeof module!=='undefined'&&module.exports){module.exports=api;return}
const e=x=>esc(String(x));
const labelDay=n=>n===0?'اليوم حسب الإعلان':n===1?'متبقٍ يوم تقويمي واحد':n===2?'متبقي يومان تقويميان':'متبقٍ '+n.toLocaleString('ar-EG')+(n<=10?' أيام تقويمية':' يومًا تقويميًا');
function timelineMarkup(o){const i=itinerary(o);if(!i)return '';
 // Use the same published travel-date label as the details header. A date in `start` is
 // not automatically a fully corroborated schedule: the stricter schedule/countdown
 // gate stays untouched (e.g. day+month without a year, a date range, an edited row).
 const dateLabel=travelDate116(o),hasStart=isDate(o.start),hasReturn=hasStart&&!!DurationPrice119.dates(o).end;
 const startMarkup=hasStart?'<p class="it121-travel-date">'+e(dateLabel)+'</p>'+(!i.start?'<small>التاريخ حسب بيانات البرنامج؛ يُرجى تأكيد الموعد النهائي وخط السير قبل الحجز.</small>':''):'<p class="it121-travel-date">'+e(dateLabel)+'</p><small>موعد السفر الميلادي الدقيق يحتاج تأكيدًا.</small>';
 // An explicit structured return is already shown in the shared label. Never contradict
 // it with a second "not mentioned" row; don't infer a return from the trip length.
 const endMarkup=hasReturn?'':i.end?'<p><b>نهاية الفترة المعلنة:</b> <time datetime="'+e(i.end)+'">'+e(i.end)+'</time></p>':'<p>تاريخ العودة الميلادي يحتاج تأكيدًا.</p>';
 const card=(city,hotel,night)=>'<div class="it121-place">'+(g.SafirHotelPhoto115?.compactVisual200(o,city.startsWith('مكة')?'hotel':'madina',typeof room==='number'?room:0)||'')+'<strong>'+city+'</strong><p>'+e(hotel||'الفندق غير محدد بالإعلان')+'</p>'+(night?'<small>'+e(nightsLabel175(night))+' حسب الإعلان</small>':'')+'</div>';
 const mk=card('مكة',i.mh,i.nights?.m),md=card('المدينة',i.dh,i.nights?.d),split=o.id==='asl1448_05'&&sourceOK(o)&&i.nights?.m===10&&i.nights?.d===4&&String(o.notes).includes('مكة 6 ليالٍ، ثم المدينة 4 ليالٍ، ثم مكة 4 ليالٍ');
 return '<section id="it121-timeline" class="card it121-timeline"><h3>رحلتك هتمشي إزاي؟</h3><p class="sub">مواعيد الإقامة والفنادق حسب المعلومات المتاحة؛ لا نُقدّر توقيت التنقلات.</p>'+startMarkup+(i.airport?'<p>المطار المذكور: '+e(i.airport)+'</p>':'')+(i.order?'<p class="it121-order">البداية المعلنة: '+(i.order==='m'?'مكة أولاً':'المدينة أولاً')+'</p>':'<p class="sub">ترتيب زيارة المدن يحتاج تأكيدًا؛ نعرض الإقامتين جنبًا إلى جنب دون افتراض مسار.</p>')+'<div class="it121-stops '+(i.order?'it121-ordered':'')+'">'+(split?card('مكة · الإقامة الأولى',i.mh,6)+md+card('مكة · الإقامة الثانية',i.mh,4):i.order==='d'?md+mk:mk+md)+'</div>'+(i.days?'<p>مدة البرنامج المعلنة: '+e(daysLabel122(i.days))+'</p>':'')+endMarkup+'</section>'
}
function countMarkup(o,id){const c=countdown(o),d=deadline(o);if(!c&&!d)return '';return '<section id="'+id+'" class="card it121-count"><h3>المواعيد المعلنة</h3>'+(c?'<p><strong>'+e(labelDay(c.days))+'</strong> · السفر '+e(c.date)+'</p>':'')+(d?'<p>'+e(labelDay(d.days))+' · آخر حجز موثق '+e(d.date)+'</p>':'')+'<small>'+e((c||d).source)+' — عدّ تقويمي حسب تاريخ القاهرة، لا وعد بتوفر مقاعد أو سفر فعلي.</small></section>';}
function nameControls(){const n=readName(localStorage);return '<section id="it121-name" class="card"><h3>ترحيب شخصي اختياري</h3><label>اسمك الأول أو اسم تناديك به<input maxlength="40" id="it121-name-value" value="'+e(n)+'" autocomplete="off"></label><label class="checkLine"><input type="checkbox" id="it121-name-consent" '+(n?'checked':'')+'> أوافق على حفظ الاسم على الجهاز فقط</label><button id="it121-save-name" class="primary full">حفظ الاسم</button><button id="it121-clear-name" class="full">مسح الاسم</button><small>لا يُرسل الاسم لصاحب التطبيق، ولا يُستخدم في حجز أو رسالة.</small></section>';}
const baseRender=g.render;
g.render=function(){baseRender.apply(this,arguments);const page=$('page');if(!page)return;
 if(active==='home'&&!viewLocal){const n=readName(localStorage);if(n&&!page.querySelector('#it121-welcome'))page.insertAdjacentHTML('afterbegin','<div id="it121-welcome" class="it121-welcome">أهلًا يا '+e(n)+' 👋</div>');const offers=data().map(o=>({o,c:countdown(o)})).filter(x=>x.c).sort((a,b)=>a.c.date.localeCompare(b.c.date)).map(x=>x.o);if(offers.length&&!page.querySelector('#it121-home-count')){const o=offers[0],markup=countMarkup(o,'it121-home-count');let target=page.querySelector('.stories121Band');if(target){const c=countdown(o);target.insertAdjacentHTML('beforebegin','<section id="it121-home-count" class="card it121-homeCompact122"><div><b>أقرب موعد سفر معلن · '+e(c.date)+'</b><small>'+e(o.title)+' · '+e(labelDay(c.days))+'</small></div><button type="button" id="it121-nearest">تفاصيل الرحلة</button></section>');$('it121-nearest').onclick=()=>go('details',o.id)}}}
 if(active==='details'){const o=data().find(x=>x.id===detail);if(o&&!page.querySelector('#it121-timeline'))page.insertAdjacentHTML('beforeend',countMarkup(o,'it121-detail-count')+timelineMarkup(o))}
 if(active==='settings09'&&!page.querySelector('#it121-name')){page.insertAdjacentHTML('beforeend',nameControls());$('it121-save-name').onclick=()=>{if(!saveName(localStorage,$('it121-name-value').value,$('it121-name-consent').checked))return notice('اكتب اسمًا قصيرًا بلا أرقام، ووافق على حفظه محليًا');notice('اتحفظ على جهازك');render()};$('it121-clear-name').onclick=()=>{if(!clearName(localStorage))return notice('تعذر مسح الاسم');notice('تم مسح الاسم');render()}}
};
g.Itinerary121=api;g.render();
})(typeof window!=='undefined'?window:globalThis);
