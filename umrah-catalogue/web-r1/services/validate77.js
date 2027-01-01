'use strict';
/* Public inquiry phone syntax only: not a number ownership, carrier or reachability check. */
window.SafirPhone237=Object.freeze({
 normalize(value){
  const raw=String(value??'').normalize('NFKC').trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=1776?1776:1632)));
  if(!raw||!/^\+?[0-9\s().-]+$/.test(raw))return '';
  let digits=raw.replace(/[\s().-]/g,'');
  if(/^01[0125]\d{8}$/.test(digits))return '+20'+digits.slice(1);
  if(/^201[0125]\d{8}$/.test(digits))return '+'+digits;
  if(digits.startsWith('00'))digits='+'+digits.slice(2);
  if(digits.startsWith('+20'))return /^\+201[0125]\d{8}$/.test(digits)?digits:'';
  // Explicit international prefix required. Check E.164 length/first digit only;
  // no claims that an overseas numbering plan, subscriber or SIM was verified.
  return /^\+[1-9]\d{6,14}$/.test(digits)?digits:'';
 },
 message:'اكتب رقم موبايل مصري زي 01xxxxxxxxx، أو رقم دولي يبدأ بكود البلد (+ أو 00).',
 validate(input){
  if(input.disabled){input.setCustomValidity('');return true;}
  const raw=input.value.trim(),number=this.normalize(raw);
  input.setCustomValidity(((input.required||raw)&&!number)?this.message:'');
  return !(input.required||raw)||!!number;
 }
});
(()=>{
 const page=location.pathname.split('/').pop();
 const form=document.querySelector('#hotel-request72,form[data-service]');if(!form)return;
 const get=n=>form.elements.namedItem(n),dates=[...form.querySelectorAll('input[type=date]')],hotel=page==='hotels.html',flight=page==='flights.html',transport=page==='transport.html',departure=get(hotel?'تاريخ الوصول':'تاريخ الذهاب'),returnDate=get(hotel?'تاريخ المغادرة':'تاريخ العودة (إن وجد)'),returnTime=transport?get('وقت العودة'):null,departTime=transport?get('وقت الذهاب'):null,kind=flight?get('نوع التذكرة'):transport?get('نوع الرحلة'):null,nights=hotel?get('عدد الليالي'):null,from=flight?get('من مطار'):null,to=flight?get('إلى مطار'):null,flightContext=flight?get('تفضيل موعد ومسار السفر'):null,phones=[...form.querySelectorAll('input[type=tel]')],adults=page==='umrah-enquiry.html'?get('عدد الكبار'):null,room=adults?get('نوع الغرفة'):null,fifth=adults?get('طلب الإقامة معًا'):null;
 const formatter=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'});
 const cairoToday=()=>{const values=Object.fromEntries(formatter.formatToParts(new Date()).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));return `${values.year}-${values.month}-${values.day}`};
 const nextDay=iso=>{const d=new Date(iso+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10)};
 const daysBetween=(a,b)=>(Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5;
 const norm=x=>x.normalize('NFKC').trim().toLowerCase().replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/\s+/g,' ');
 let day=cairoToday();
 function invalidate(){const preview=form.querySelector('#preview'),send=form.querySelector('#send-wa'),web=form.querySelector('#hotel-wa-web72'),contact=form.querySelector('#hotel-contact72');if(preview){preview.hidden=true;preview.textContent=''}if(send){send.hidden=true;send.removeAttribute('href')}if(web)web.removeAttribute('href');if(contact)contact.hidden=true;}
 function toggle(el,show){if(!el)return;el.disabled=!show;el.closest('label').hidden=!show;if(!show){el.value='';el.setCustomValidity('')}}
 function sync(){
  const today=cairoToday();day=today;
  if(kind&&returnDate){const show=flight?kind.value==='ذهاب وعودة':kind.value!=='ذهاب فقط';toggle(returnDate,show);toggle(returnTime,show)}
  for(const el of dates){if(el.disabled)continue;el.min=today;el.setCustomValidity(el.value&&el.value<today?'اختار تاريخ النهارده أو بعده.':'')}
  if(nights)nights.setCustomValidity('');if(to)to.setCustomValidity('');if(returnTime)returnTime.setCustomValidity('');
  for(const phone of phones)window.SafirPhone237.validate(phone);
  if(room&&adults){const n=Number(adults.value),ok=Number.isInteger(n)&&n>=1&&n<=100;const invalid=ok&&((room.value==='ثنائي'&&n%2!==0)||(room.value==='ثلاثي'&&n%3!==0));room.setCustomValidity(invalid?'الثنائي يحتاج بالغين لكل غرفة والثلاثي ثلاثة بالغين لكل غرفة. عدّل العدد أو اطلب الرباعي بالمشاركة.':'');for(const option of room.options){option.disabled=ok&&((option.value==='ثنائي'&&n%2!==0)||(option.value==='ثلاثي'&&n%3!==0))}toggle(fifth,ok&&n===5&&room.value==='رباعي');if(!fifth.disabled){fifth.setCustomValidity('')}}

  if(returnDate&&!returnDate.disabled&&departure){
   if(departure.value&&departure.value>=today){returnDate.min=hotel?nextDay(departure.value):departure.value;}
   if(returnDate.value){if(!departure.value){returnDate.setCustomValidity(hotel?'حدد تاريخ الوصول الأول.':'حدد تاريخ الذهاب الأول.');}
    else if(hotel&&returnDate.value<=departure.value){returnDate.setCustomValidity('تاريخ المغادرة لازم يكون بعد تاريخ الوصول.');}
    else if(!hotel&&returnDate.value<departure.value){returnDate.setCustomValidity('تاريخ العودة ما ينفعش قبل تاريخ الذهاب.');}
    else if(hotel&&nights.value&&daysBetween(departure.value,returnDate.value)!==Number(nights.value)){nights.setCustomValidity('عدد الليالي لازم يطابق الفرق بين تاريخ الوصول والمغادرة.');}
   }
  }
  if(transport&&returnTime&&!returnTime.disabled&&returnTime.value&&returnDate.value&&departure.value===returnDate.value&&departTime.value&&returnTime.value<departTime.value)returnTime.setCustomValidity('وقت العودة في نفس اليوم ما ينفعش قبل وقت الذهاب.');
  if(from&&to&&norm(from.value)&&norm(from.value)===norm(to.value))to.setCustomValidity('مطار الوصول لازم يكون مختلف عن مطار المغادرة.');
  if(flightContext){const useful=!!(norm(to?.value||'')||departure?.value);flightContext.setCustomValidity(useful||flightContext.value==='لسه مش محدد المسار أو الموعد'?'':'حدد وجهة الوصول أو موعد الذهاب، أو اختار لسه مش محدد المسار أو الموعد.');}
 }
 function onChange(e){if(e.target.name==='hotel-contact-target')return;invalidate();sync();}
 form.addEventListener('input',onChange,true);form.addEventListener('change',onChange,true);
 form.addEventListener('reset',()=>{invalidate();queueMicrotask(sync);setTimeout(sync,0)});
 form.addEventListener('invalid',()=>{invalidate()},true);
 form.addEventListener('submit',e=>{sync();const quick=page==='umrah-enquiry.html'&&form.hasAttribute('data-umrah-quick183')&&(!e.submitter||e.submitter.id==='quick-prepare183');
  const phoneValid=phones.every(phone=>window.SafirPhone237.validate(phone));
  if(!phoneValid||(!quick&&!form.checkValidity())){e.preventDefault();e.stopImmediatePropagation();invalidate();form.reportValidity();return}
  // Normalize before the existing review handlers build their FormData or snapshot.
  for(const phone of phones){if(phone.disabled)continue;const value=window.SafirPhone237.normalize(phone.value);if(value)phone.value=value;}
 },true);
 form.addEventListener('click',e=>{if(!e.target.closest('#send-wa,#hotel-wa-web72'))return;sync();if(!form.checkValidity()){e.preventDefault();e.stopImmediatePropagation();invalidate();form.reportValidity()}},true);
 function rollover(){const now=cairoToday();if(now!==day){sync();if(!form.checkValidity())invalidate()}}
 addEventListener('pageshow',rollover);addEventListener('focus',rollover);document.addEventListener('visibilitychange',rollover);if(dates.length)setInterval(rollover,60000);sync();
})();

