'use strict';
(()=>{const form=document.getElementById('seasonForm161');if(!form)return;
const by=id=>document.getElementById(id),duration=by('seasonDuration161'),sort=by('seasonSort161'),option=sort.querySelector('[data-price-sort161]'),note=by('seasonSortNote161');
function sync(){const v=duration.value,n=Number(v),exact=/^\d{1,2}$/.test(v)&&n>=1&&n<=60;by('seasonMin161').value=exact?v:'';by('seasonMax161').value=exact?v:'';by('seasonPriceDays161').value=exact?v:'15';option.disabled=!exact;if(!exact&&sort.value==='price')sort.value='default';note.textContent=exact?'تقدر ترتب السعر لنفس مدة '+v+' يوم؛ التكلفة غير المكتملة تحتاج تأكيد.':'اختار مدة محددة لو عايز ترتيب الأقل سعرًا لنفس عدد الأيام.'}
document.querySelectorAll('[data-enhanced161]').forEach(x=>x.hidden=false);duration.addEventListener('change',sync);form.addEventListener('submit',sync);form.addEventListener('reset',()=>setTimeout(sync,0));sync()})();

(()=>{const form=document.querySelector('form[data-service="استفسار عن برنامج الحج"]');if(!form)return;const kind=form.querySelector('[name="نوع الحج"]');for(const a of document.querySelectorAll('[data-hajj-choice161]'))a.addEventListener('click',()=>{const k=a.dataset.hajjChoice161;if(kind&&[...kind.options].some(o=>o.value===k)){kind.value=k;kind.dispatchEvent(new Event('change',{bubbles:true}))}})})();
