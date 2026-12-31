/* Guest contact draft only. No auth, storage, tracking, or phone lookup. */
(()=>{'use strict';const form=document.getElementById('guestContactFormR224');if(!form)return;
const phone=form.elements.namedItem('رقم الموبايل'),note=form.elements.namedItem('ملاحظات / استفسار'),service=form.elements.namedItem('الخدمة المطلوبة'),consent=form.elements.namedItem('موافقة تواصل بشري');
const normalize=v=>{const s=String(v??'').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).trim().replace(/[\s().-]/g,'');return /^01[0125]\d{8}$/.test(s)?'+20'+s.slice(1):/^\+201[0125]\d{8}$/.test(s)?s:/^00201[0125]\d{8}$/.test(s)?'+'+s.slice(2):null};
function validate(){const raw=phone.value.trim(),v=normalize(raw);phone.setCustomValidity(consent?.checked&&!v?'لو عايز متابعة من الفريق لازم تكتب رقم موبايل مصري صحيح.':raw&&!v?'اكتب رقم موبايل مصري صحيح، أو سيب الخانة فاضية.':'');note.setCustomValidity(!raw&&!note.value.trim()&&!service.value?'اكتب رقم للتواصل أو استفسارًا أو اختار خدمة.':'');return v}
form.addEventListener('input',validate,true);form.addEventListener('change',validate,true);
form.addEventListener('reset',()=>{queueMicrotask(()=>{phone.setCustomValidity('');note.setCustomValidity('')})});
window.addEventListener('pagehide',()=>{form.reset();const p=form.querySelector('#preview');if(p){p.textContent='';p.hidden=true}});
form.addEventListener('submit',e=>{const v=validate();if(!form.reportValidity()){e.preventDefault();e.stopImmediatePropagation();return}if(v)phone.value=v},true);
})();