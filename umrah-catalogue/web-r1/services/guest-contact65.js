/* Guest contact draft only. No auth, storage, tracking, or phone lookup. */
(()=>{'use strict';const form=document.getElementById('guestContactFormR224');if(!form)return;
const phone=form.elements.namedItem('رقم الموبايل'),note=form.elements.namedItem('ملاحظات / استفسار'),service=form.elements.namedItem('الخدمة المطلوبة'),consent=form.elements.namedItem('موافقة تواصل بشري');
const normalize=v=>window.SafirPhone237?.normalize(v)||'';
const q=new URLSearchParams(location.search);if(q.get('advisorIntent')==='callback'){phone.required=true;if(consent)consent.required=true;const options={umrah:'العمرة',hajj:'الحج',domestic:'الرحلات الداخلية',hotel:'الفنادق',flight:'الطيران',transport:'النقل',visa:'التأشيرات'};const v=options[q.get('adService')];if(v&&!service.value&&[...service.options].some(x=>x.value===v))service.value=v;}

function validate(){const raw=phone.value.trim(),v=normalize(raw);phone.setCustomValidity(consent?.checked&&!v?'لو عايز متابعة من الفريق، اكتب رقم موبايل مصري أو رقم دولي بكود البلد.':raw&&!v?'اكتب رقم موبايل مصري أو رقم دولي بكود البلد (+ أو 00)، أو سيب الخانة فاضية.':'');note.setCustomValidity(!raw&&!note.value.trim()&&!service.value?'اكتب رقم للتواصل أو استفسارًا أو اختار خدمة.':'');return v}
form.addEventListener('input',validate,true);form.addEventListener('change',validate,true);
form.addEventListener('reset',()=>{queueMicrotask(()=>{phone.setCustomValidity('');note.setCustomValidity('')})});
window.addEventListener('pagehide',()=>{form.reset();const p=form.querySelector('#preview');if(p){p.textContent='';p.hidden=true}});
form.addEventListener('submit',e=>{const v=validate();if(!form.reportValidity()){e.preventDefault();e.stopImmediatePropagation();return}if(v)phone.value=v},true);
})();