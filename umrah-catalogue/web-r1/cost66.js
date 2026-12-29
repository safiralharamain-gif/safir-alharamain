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
 const t=D.getElementById('total');if(!t)return;const o=activeBooking112(detail);if(!o){t.textContent='البرنامج مش متاح حاليًا.';return}if(!trip81CanAct(detail))return;
 const s=trip72State(o),f=trip81Family(o,s);let html='<section class="cost66-box"><h3>تفاصيل الحساب</h3>'+trip72PriceMarkup(o,s);
 const payment=quoteRoom139(s)&&!f.partial&&!s.c&&!s.i?plan(o,s.r,s.a):null;
 if(payment)html+='<details class="cost66-plan" open><summary>المقدم والأقساط</summary>'+row(o,'المقدم',payment.down)+row(o,'المتبقي',payment.left)+row(o,'عدد الأقساط',String(payment.months))+row(o,'القسط المنتظم',payment.regular)+(payment.last!==payment.regular?row(o,'القسط الأخير',payment.last):'')+'<small>'+esc(payment.label)+'</small></details>';
 else if(o.installments===true)html+='<p class="sub">تقسيط حسب الإعلان، تفاصيل الأسرة والتكاليف تحتاج مراجعة.</p>';
 if(quoteRoom139(s)&&!f.partial&&!s.c&&!s.i&&s.a>=2&&typeof roomAlternatives127==='function'){const choices=roomAlternatives127(o.prices,s.a);if(choices.length)html+='<details class="cost66-plan"><summary>بدائل توزيع الغرف (حسابيًا)</summary><small>دي بدائل حسابية فقط؛ توفر الغرف يحتاج مراجعة مع الشركة.</small>'+choices.map(x=>row(o,[x.quad&&x.quad+' رباعي',x.triple&&x.triple+' ثلاثي',x.double&&x.double+' ثنائي'].filter(Boolean).join(' + '),x.total)).join('')+'</details>'}
 html+=services122(o)+'<p class="sub">الأرقام من الخدمات المعتد بها في الإعلان؛ التكاليف غير المذكورة لم تُحتسب.</p>'+(!f.partial?'<button type="button" class="full minor" onclick="go(&quot;doorPage102&quot;)">احسب المواصلات والمصاريف من باب البيت</button>':'')+'</section>';t.innerHTML=html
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
