/* R66 enhances the existing family calculator and truthful public date label.
   All amounts use source programme fields; no guesses at extras or availability. */
(()=>{'use strict';
const D=document,positive=x=>Number.isFinite(x)&&x>0,integer=(x,m)=>Number.isInteger(x)&&x>=0&&x<=m;
function currency(o){return DurationPrice119.currency(o,'EGP')}
function amount(o,n){const cc=currency(o);try{return new Intl.NumberFormat('ar-EG',{style:'currency',currency:cc,minimumFractionDigits:0,maximumFractionDigits:2}).format(n)}catch{return n.toLocaleString('ar-EG')+' '+cc}}
const row=(o,k,v)=>line(k,typeof v==='number'?amount(o,v):v);
function plan(o,r,n){
 const verified=paymentTerms102(o,r,n);
 if(verified)return{...verified,label:installmentStatus72(o,r,n)};
 // Written, explicit programme terms are enough for a labelled estimate,
 // never presented as a currently confirmed booking.
 if(o.installments!==true||!positive(o.prices?.[r])||!Number.isFinite(o.deposit)||o.deposit<=0||o.deposit>=100||!Number.isInteger(o.months)||o.months<1||o.months>120||typeof o.plan!=='string'||!o.plan.trim())return null;
 const pct=String(o.deposit),months=String(o.months),text=digits(o.plan);
 if(!new RegExp('(^|[^0-9])'+pct+'\\s*[%٪]').test(text)||!new RegExp('(^|[^0-9])'+months+'\\s*(?:شهر|أشهر|شهور)').test(text))return null;
 const t=paymentSchedule127(o.prices[r]*n,o.deposit,o.months);return t?{...t,label:'تقسيط معلن يحتاج مراجعة · حساب تقريبي حسب الشروط المكتوبة في البرنامج، راجعها مع سفير قبل الحجز'}:null
}
window.total=function(){
 const t=D.getElementById('total');if(!t)return;const o=data().find(x=>x.id===detail);if(!o){t.textContent='البرنامج مش متاح حاليًا.';return}
 if(partialCost106(o)){t.textContent='السعر غير مكتمل، مش هنحسب تكلفة كاملة من غير سعر نهائي.';return}
 if(!integer(persons,100)||persons<1||!integer(kids,100)||!integer(babies,100)){t.textContent='راجع عدد المسافرين من فضلك.';return}
 const p=o.prices?.[room];if(!positive(p)){t.textContent='سعر التسكين ده مش معلن. اسألنا عن السعر قبل ما تحسب التكلفة.';return}
 const adult=p*persons,knownChildren=!kids||positive(o.kid),knownBabies=!babies||positive(o.baby),child=kids&&knownChildren?o.kid*kids:0,baby=babies&&knownBabies?o.baby*babies:0;
 const known=adult+child+baby;
 let html='<section class="cost66-box"><h3>تفاصيل الحساب</h3>'+row(o,'سعر الفرد البالغ · '+rooms[room],p)+row(o,'البالغين × '+persons,adult);
 if(kids)html+=row(o,'الأطفال × '+kids,knownChildren?child:'سعر الطفل غير معلن');
 if(babies)html+=row(o,'الرضّع × '+babies,knownBabies?baby:'سعر الرضيع غير معلن');
 if(!knownChildren||!knownBabies){html+='<div class="rate">إجمالي البنود المعروفة فقط<br><b class="price">'+esc(amount(o,known))+'</b></div><p class="notice">إجمالي تكلفة الأسرة الكامل غير متاح، عشان في سعر طفل أو رضيع محتاج نعرفه من الشركة. مش بنعتبره مجانًا.</p>'}
 else{html+='<div class="rate">إجمالي أسعار الأسرة المعلنة<br><b class="price">'+esc(amount(o,known))+'</b></div>';
 const payment=!kids&&!babies?plan(o,room,persons):null;
 if(payment){html+='<details class="cost66-plan" open><summary>المقدم والأقساط</summary>'+row(o,'المقدم',payment.down)+row(o,'المتبقي',payment.left)+row(o,'عدد الأقساط',String(payment.months))+row(o,'القسط المنتظم',payment.regular)+(payment.last!==payment.regular?row(o,'القسط الأخير',payment.last):'')+'<small>'+esc(payment.label)+'</small></details>'}
 else if(o.installments===true)html+='<p class="sub">تقسيط معلن يحتاج مراجعة. تفاصيل المقدم والأقساط '+(kids||babies?'للأطفال والرضّع غير مؤكدة.':'غير كافية للحساب.')+' هنراجعها معاك قبل الحجز.</p>';
 }
 if(o.installments!==true)html+='<p class="sub">تقسيط غير معلن</p>';
 if(typeof o.plan==='string'&&o.plan.trim())html+='<p class="sub">'+esc(safePublicText100(o.plan))+'</p>';
 if(!kids&&!babies&&persons>=2&&typeof roomAlternatives127==='function'){
  const choices=roomAlternatives127(o.prices,persons);if(choices.length)html+='<details class="cost66-plan"><summary>بدائل توزيع الغرف (حسابيًا)</summary><small>دي بدائل حسابية فقط؛ توفر الغرف يحتاج مراجعة مع الشركة.</small>'+choices.map(x=>row(o,[x.quad&&x.quad+' رباعي',x.triple&&x.triple+' ثلاثي',x.double&&x.double+' ثنائي'].filter(Boolean).join(' + '),x.total)).join('')+'</details>';
 }
 html+=services122(o)+'<p class="sub">الأرقام من الأسعار المسجلة، وأي خدمات أو تكاليف غير معلنة مش محسوبة. سفير لا يضيف رسومًا على المعتمر.</p><button type="button" class="full minor" onclick="go(\'doorPage102\')">احسب المواصلات والمصاريف من باب البيت</button></section>';
 t.innerHTML=html
};
const old=window.publishedLabel122;
if(typeof old==='function')window.publishedLabel122=function(o,now=Date.now()){
 const prior=old.apply(this,arguments)||'';
 const valid=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+'T00:00:00Z'))&&new Date(Date.parse(x+'T00:00:00Z')).toISOString().slice(0,10)===x&&Date.parse(x+'T00:00:00Z')<=now;
 if(!o||o.demo||o.paused)return prior;
 const review=o.priceState==='confirmed_owner'&&valid(o.priceReviewDate)?o.priceReviewDate:'',observed=valid(o.verified)?o.verified:'';
 return prior+(review?'<span class="cost66-stamp">تاريخ تأكيد السعر: '+esc(review)+'</span>':observed?'<span class="cost66-stamp">رصد الإعلان: '+esc(observed)+'</span>':'');
};
})();
