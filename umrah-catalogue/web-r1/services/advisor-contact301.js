/* Voluntary contact/updates request; no automatic transmission or phone storage. */
(()=>{'use strict';
 const form=document.querySelector('form[data-service="طلب الاشتراك في تحديثات العروض"]');if(!form)return;
 const q=new URLSearchParams(location.search),choice=form.elements.namedItem('أهتم بعروض'),phone=form.elements.namedItem('رقم الموبايل'),consent=form.elements.namedItem('موافقة استقبال البرامج الجديدة');
 if(!choice||!phone||!consent)return;
 if(q.get('advisorIntent')==='updates'){const options={umrah:'العمرة',hajj:'الحج',domestic:'الرحلات الداخلية',hotel:'الخدمات السياحية',flight:'الخدمات السياحية',transport:'الخدمات السياحية',visa:'الخدمات السياحية',summer:'الخدمات السياحية',store:'الخدمات السياحية'};const v=options[q.get('adService')];if(v&&!choice.value&&[...choice.options].some(x=>x.value===v))choice.value=v}
 const validate=()=>{const n=window.SafirPhone237?.normalize(phone.value.trim())||'';phone.setCustomValidity(n?'':'اكتب رقم موبايل مصري أو دولي بكود البلد.');return n};
 form.addEventListener('input',validate,true);form.addEventListener('change',validate,true);
 form.addEventListener('submit',e=>{const n=validate();if(!consent.checked||!form.reportValidity()){e.preventDefault();e.stopImmediatePropagation();form.reportValidity();return}phone.value=n},true);
 form.addEventListener('reset',()=>queueMicrotask(()=>phone.setCustomValidity('')));
})();
