/* Display-only home utility and calendar cards. No changes to accounts, catalogue or calculation. */
(()=>{
 'use strict';
 const d=document,ZONE='Africa/Cairo';
 const SOURCE='https://www.nriag.sci.eg/wp-content/uploads/2026/11/arabic2026-Final-WEB.pdf#page=76';
 const clockFmt=new Intl.DateTimeFormat('ar-EG',{timeZone:ZONE,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const dateFmt=new Intl.DateTimeFormat('ar-EG',{timeZone:ZONE,day:'numeric',month:'long',year:'numeric'}),reviewFmt=new Intl.DateTimeFormat('ar-EG',{timeZone:ZONE,day:'numeric',month:'long'});
 const dateKeyFmt=new Intl.DateTimeFormat('en-CA',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'});
 const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const validDate=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v+'T12:00:00Z'))&&new Date(v+'T12:00:00Z').toISOString().slice(0,10)===v;
 function calendar(now){try{return p47Calendar(now)}catch(_){return null}}
 function arabicNum(n){return n.toLocaleString('ar-EG')}
 function dayPhrase(n){return n===1?'يوم واحد':n===2?'يومين':arabicNum(n)+(n>=3&&n<=10?' أيام':' يومًا')}
 function ramadanText(info){return Number.isInteger(info?.ramadan)&&info.ramadan>=0?(info.ramadan===0?'رمضان متوقع اليوم':'رمضان متوقع بعد '+dayPhrase(info.ramadan)):''}
 function about(){return '<details class="safirCalendarAbout205"><summary>عن الموعد</summary><p>الساعة بتوقيت القاهرة وفق ساعة جهازك. التاريخ الهجري حسب تقويم أم القرى، ومواعيد رمضان وعرفة متوقعة وتُحسم بالرؤية الشرعية. <a href="'+SOURCE+'" target="_blank" rel="noopener noreferrer">المصدر الفلكي: المعهد القومي للبحوث الفلكية</a>.</p></details>'}
 function calMarkup(info,portal=false){
  const ram=ramadanText(info),ara=portal&&Number.isInteger(info?.arafa)&&info.arafa>=0?(info.arafa===0?'عرفة متوقعة اليوم':'عرفة متوقعة بعد '+dayPhrase(info.arafa)):'';
  return '<div class="safirCalTop205"><div class="safirClockBox205"><time data-safir-clock205>'+escape(clockFmt.format(new Date()))+'</time><small>توقيت القاهرة</small></div><div class="safirDateWords205"><strong data-safir-greg205>'+escape(info?.greg||'')+'</strong><small data-safir-hijri205>'+escape(info?.hijri||'')+' · حسب أم القرى</small></div></div><div class="safirCalBottom205"><div class="safirCountdown205"><span data-safir-ramadan205'+(ram?'':' hidden')+'>'+escape(ram)+(ram?' · حسب الرؤية':'')+'</span>'+(portal?'<span data-safir-arafa205'+(ara?'':' hidden')+'>'+escape(ara)+(ara?' · حسب الرؤية':'')+'</span>':'')+'</div>'+about()+'</div>';
 }
 // Retain all original service destinations. Only this display card is replaced.
 if(typeof p47DateCard==='function')p47DateCard=function(compact=false){const info=calendar(new Date());return info?'<section class="p47DateCard safirCal205 '+(compact?'p47DateCompact':'')+'" aria-label="تاريخ القاهرة والتقويم الهجري">'+calMarkup(info,true)+'</section>':''};
 let reviewAt=0,reviewValue='';
 function latestReview(now){if(window.SafirControl81?.fresh()!==true)return '';try{const parts=dateKeyFmt.formatToParts(now),part=k=>parts.find(x=>x.type===k)?.value,today=[part('year'),part('month'),part('day')].join('-');return data().reduce((latest,o)=>{const v=o?.verified;return validDate(v)&&v<=today&&v>latest?v:latest},'')}catch(_){return ''}}
 function mount(){
  const trust=d.querySelector('.safirTrust235');
  if(trust&&!trust.querySelector('.safirTopDate255')){
   const original=d.createElement('span');original.className='safirTrustText255';original.textContent=trust.textContent;
   const top=d.createElement('span');top.className='safirTopDate255';top.setAttribute('aria-label','الساعة والتاريخ بتوقيت القاهرة');
   top.innerHTML='<time data-safir-clock205></time><span aria-hidden="true"> · </span><span data-safir-greg205></span><small> القاهرة</small>';
   trust.replaceChildren(original,top);trust.classList.add('safirTopDateHost255');
  }
  const host=d.getElementById('safirUtility143');
  if(!host||host.querySelector('.safirCal205'))return;
  const old=host.querySelector('.safirDate143'),info=calendar(new Date());if(!info)return;
  const panel=d.createElement('section');panel.className='safirCal205 safirHomeCal205';panel.setAttribute('aria-label','تاريخ القاهرة والتقويم الهجري');panel.innerHTML=calMarkup(info);host.prepend(panel);
  if(old){old.hidden=true;old.setAttribute('aria-hidden','true');old.classList.add('safirDateReplaced205')}
  const review=d.createElement('section');review.className='safirReview205';review.hidden=true;review.setAttribute('aria-label','آخر مراجعة معلنة للبرامج');review.innerHTML='<small>آخر مراجعة</small><strong data-safir-review205></strong>';panel.after(review);reviewAt=0;reviewValue='';
 }
 function text(node,value){if(node&&node.textContent!==value)node.textContent=value}
 function tick(force=false){
  if(d.hidden)return;mount();const now=new Date(),info=calendar(now);if(!info)return;for(const old of d.querySelectorAll('.p47DateCard:not(.safirCal205)'))old.outerHTML=p47DateCard(old.classList.contains('p47DateCompact'));const clock=clockFmt.format(now),ram=ramadanText(info);
  for(const t of d.querySelectorAll('[data-safir-clock205]')){text(t,clock);t.dateTime=now.toISOString()}
  for(const t of d.querySelectorAll('[data-safir-greg205]'))text(t,info.greg);
  for(const t of d.querySelectorAll('[data-safir-hijri205]'))text(t,info.hijri+' · حسب أم القرى');
  for(const t of d.querySelectorAll('[data-safir-ramadan205]')){t.hidden=!ram;text(t,ram?ram+' · حسب الرؤية':'')}
  for(const t of d.querySelectorAll('[data-safir-arafa205]')){const n=info.arafa,yes=Number.isInteger(n)&&n>=0;t.hidden=!yes;text(t,yes?(n===0?'عرفة متوقعة اليوم':'عرفة متوقعة بعد '+dayPhrase(n))+' · حسب الرؤية':'')}
  if(window.SafirControl81?.fresh()!==true){reviewValue='';reviewAt=0}if(window.SafirControl81?.fresh()===true&&(!reviewValue||force||Date.now()-reviewAt>=20000)){reviewAt=Date.now();reviewValue=latestReview(now)}
  const review=d.querySelector('.safirReview205');if(review){review.hidden=!reviewValue;const field=review.querySelector('[data-safir-review205]');if(reviewValue){const at=new Date(reviewValue+'T12:00:00Z'),full=dateFmt.format(at),year=dateKeyFmt.formatToParts(now).find(x=>x.type==='year')?.value;const shown=reviewValue.slice(0,4)===year?reviewFmt.format(at):full;text(field,shown);review.title='آخر مراجعة معلنة للعروض: '+full;review.setAttribute('aria-label',review.title);review.dataset.reviewDate=reviewValue}else{text(field,'');review.removeAttribute('title');delete review.dataset.reviewDate}}
 }
 // A minute-resolution display, without redundant timers on route changes.
 const start=()=>{tick(true);setInterval(()=>tick(false),10000);d.addEventListener('visibilitychange',()=>{if(!d.hidden)tick(true)})};
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
