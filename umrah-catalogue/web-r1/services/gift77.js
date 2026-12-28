'use strict';
(function(){
 const f=document.querySelector('form[data-service="استفسار عن إهداء عمرة"]');if(!f)return;
 const recipient=f.elements.namedItem('الهدية'),count=f.elements.namedItem('عدد المعتمرين'),hint=document.getElementById('giftCountHint77'),preview=f.querySelector('#preview'),send=f.querySelector('#send-wa');
 const suggested=new Map([['والدي',1],['والدتي',1],['الوالدين',2],['زوجي',1],['زوجتي',1],['زوجي أو زوجتي',1]]);
 function clearReview(){preview.hidden=true;send.hidden=true;send.removeAttribute('href')}
 function assess(){const expected=suggested.get(recipient.value),raw=count.value,n=Number(raw);let error='';
  if(expected!==undefined&&raw!==''&&n!==expected)error='اختيار '+recipient.value+' معناه '+(expected===1?'معتمر واحد':'معتمرين اتنين')+'. لو هتهدي عدد مختلف اختار حد من الأسرة أو شخص آخر.';
  count.setCustomValidity(error);count.setAttribute('aria-invalid',String(!!error));
  hint.textContent=error||(expected!==undefined?'اقترحنا '+(expected===1?'معتمر واحد':'معتمرين اتنين')+' حسب اختيارك.':'اكتب عدد المعتمرين بنفسك.');
  return !error;
 }
 recipient.addEventListener('change',()=>{const n=suggested.get(recipient.value);count.value=n===undefined?'':String(n);assess();clearReview()});
 count.addEventListener('input',()=>{assess();clearReview()});
 f.addEventListener('change',clearReview);f.addEventListener('submit',e=>{clearReview();if(!assess()||!f.reportValidity()){e.preventDefault();e.stopImmediatePropagation();f.reportValidity()}},true);
 f.addEventListener('reset',()=>{clearReview();count.setCustomValidity('');count.removeAttribute('aria-invalid');hint.textContent='اختار هتهدي العمرة لمين علشان نقترح العدد.'});
})();
