'use strict';
(()=>{
const cards=[...document.querySelectorAll('[data-archive-card][data-destination]')];
const dest=document.getElementById('d66Dest'),company=document.getElementById('d66Company'),search=document.getElementById('archive-search'),count=document.getElementById('archive-count');
const norm=v=>String(v||'').normalize('NFKC').replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim().toLowerCase();
if(cards.length&&dest&&company&&search){
 for(const [field,select] of [['destination',dest],['company',company]]){
  for(const value of [...new Set(cards.map(c=>c.dataset[field]))].sort((a,b)=>a.localeCompare(b,'ar'))){const opt=document.createElement('option');opt.value=value;opt.textContent=value;select.append(opt)}
 }
 for(const card of cards){
  const label=document.createElement('p');label.className='d66archiveCompany';label.textContent=card.dataset.company;card.querySelector('.domCopy37')?.append(label);
 }
 function filter(){let shown=0;const q=norm(search.value);for(const c of cards){const ok=(!dest.value||c.dataset.destination===dest.value)&&(!company.value||c.dataset.company===company.value)&&(!q||norm(c.textContent+' '+c.dataset.search+' '+c.dataset.destination).includes(q));c.hidden=!ok;shown+=Number(ok)}count.textContent=shown+' رحلة سابقة';document.getElementById('d66NoResults').hidden=shown>0}
 search.addEventListener('input',filter);dest.addEventListener('change',filter);company.addEventListener('change',filter);document.getElementById('d66Reset').addEventListener('click',()=>{search.value=dest.value=company.value='';filter()});
 for(const b of document.querySelectorAll('[data-d66-dest]'))b.addEventListener('click',()=>{dest.value=b.dataset.d66Dest;company.value=search.value='';filter();document.getElementById('trips').scrollIntoView({block:'start',behavior:'smooth'})});
 for(const b of document.querySelectorAll('[data-d66-request]'))b.addEventListener('click',()=>{const f=document.querySelector('select[name="الوجهة"]');if(f){f.value=b.dataset.d66Request;f.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('request').scrollIntoView({block:'start',behavior:'smooth'});f.focus({preventScroll:true})}});
 filter();
}
for(const b of document.querySelectorAll('[data-d66-vehicle]'))b.addEventListener('click',()=>{const f=document.querySelector('select[name="نوع الخدمة"]');if(f){f.value=b.dataset.d66Vehicle;f.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('request').scrollIntoView({block:'start',behavior:'smooth'});document.querySelector('input[name="من"]')?.focus({preventScroll:true})}});
const outbound=document.querySelector('input[name="تاريخ الذهاب"]'),back=document.querySelector('input[name="تاريخ العودة (إن وجد)"]');
if(outbound&&back){
 const leaveTime=document.querySelector('input[name="وقت الذهاب"]'),returnTime=document.querySelector('input[name="وقت العودة"]');
 function validate(){back.min=outbound.value||'';back.setCustomValidity(outbound.value&&back.value&&back.value<outbound.value?'تاريخ العودة مينفعش يكون قبل الذهاب.':'');
  returnTime?.setCustomValidity(outbound.value&&back.value===outbound.value&&leaveTime?.value&&returnTime.value&&returnTime.value<leaveTime.value?'وقت العودة مينفعش يكون قبل وقت الذهاب.':'');
 }
 for(const field of [outbound,back,leaveTime,returnTime])field?.addEventListener('input',validate);
 outbound.form?.addEventListener('reset',()=>setTimeout(validate,0));
 validate();
}
})();
