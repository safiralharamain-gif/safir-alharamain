// Additional local catalogue tools; no external/private data.
function explorer118Page(){return head('اكتشف الفنادق وخطط رحلتك')+'<div id="explorer118Root"></div>'}
function explorer118Draw(){UmrahExplorer118.mount($('explorer118Root'),{
 ...marketOpts117(),storage:window.localStorage,reference:publicTripURL49,
 duration:o=>DurationPrice119.duration(o),
 confirmedPayment:(o,r,n)=>paymentTerms102(o,r,n),
 share:(typeof Device!=='undefined'&&typeof Device.share==='function')?t=>Device.share(t):
 (typeof navigator.share==='function'?t=>navigator.share({text:t}).catch(()=>{}):undefined)
})}
function paymentSchedule127(total,deposit,months){
 if(!Number.isFinite(total)||total<=0||total>1e9||!Number.isFinite(deposit)||deposit<=0||deposit>=100||!Number.isInteger(months)||months<1||months>240)return null;
 const cents=Math.round(total*100),down=Math.round(cents*deposit/100),left=cents-down,regular=Math.floor(left/months),last=left-regular*(months-1);
 return{total:cents/100,down:down/100,left:left/100,months,regular:regular/100,last:last/100}
}
function paymentCompare127(cash,down,monthly,months,fee,last=monthly){
 if(![cash,down,monthly,fee,last].every(x=>Number.isFinite(x)&&x>=0&&x<=1e9)||cash<=0||!Number.isInteger(months)||months<1||months>240)return null;
 const cents=x=>Math.round(x*100),total=cents(down)+cents(monthly)*(months-1)+cents(last)+cents(fee),difference=total-cents(cash);
 return {total:total/100,difference:difference/100,cash:cents(cash)/100}
}
let cashDraft77={};
function comparePaymentForm127(){
 return '<details class="card"><summary>قارن سعر الكاش بالتقسيط الفعلي</summary><p class="sub">أدخل عرضَي سعر لنفس الرحلة ونفس التسكين والمكونات؛ الأرقام هنا من عندك، مش شروط شركة.</p><form id="cashForm127" onsubmit="cashCompare127(event)">'+[['cash','سعر الكاش الإجمالي'],['down','المقدم الإجمالي'],['monthly','القسط المنتظم'],['months','عدد الأقساط'],['last','آخر قسط (اختياري، لو مختلف)'],['fees','رسوم إضافية معلنة (اختياري)']].map(([k,l])=>'<label>'+l+'<input id="cc127'+k+'" type="number" min="0" step="'+(k==='months'?'1':'0.01')+'" value="'+esc(cashDraft77[k]??'')+'" '+(['last','fees'].includes(k)?'':'required')+'></label>').join('')+'<button class="primary">احسب الفرق</button></form><div id="cashResult127" role="status"></div></details>'
}
function cashCompare127(e){e.preventDefault();const v=k=>$('cc127'+k).value,monthly=Number(v('monthly')),last=v('last')===''?monthly:Number(v('last'));const a=paymentCompare127(Number(v('cash')),Number(v('down')),monthly,Number(v('months')),Number(v('fees')),last);$('cashResult127').innerHTML=a?line('إجمالي الكاش',fmt(a.cash))+line('إجمالي التقسيط بالرسوم المدخلة',fmt(a.total))+line('الفرق',a.difference===0?'متساويان':fmt(Math.abs(a.difference))+(a.difference>0?' · التقسيط أعلى':' · الكاش أعلى')):'<p class="notice">راجع الأرقام والشهور.</p>'}
function knownGroupPlan127(o,profiles,opts){
 const adults=profiles.reduce((t,p)=>t+p.count,0);if(!adults||!profiles.every(p=>opts.confirmedPayment?.(o,[4,3,2].indexOf(p.room),p.count)))return null;
 let total=profiles.reduce((t,p)=>t+o.prices[[4,3,2].indexOf(p.room)]*p.count,0);
 return paymentSchedule127(total,o.deposit,o.months)
}
function roomAlternatives127(prices,people){
 if(!Array.isArray(prices)||!Number.isInteger(people)||people<2||people>100)return [];
 const valid=n=>Number.isFinite(n)&&n>0,rows=[];
 for(let a=0;a*4<=people;a++)for(let b=0;a*4+b*3<=people;b++){let left=people-a*4-b*3;if(left%2)continue;let c=left/2;
 if(a&&!valid(prices[0])||b&&!valid(prices[1])||c&&!valid(prices[2]))continue;
 let total=(a?a*4*prices[0]:0)+(b?b*3*prices[1]:0)+(c?c*2*prices[2]:0);rows.push({quad:a,triple:b,double:c,total})}
 return rows.sort((a,b)=>a.total-b.total||a.quad+a.triple+a.double-b.quad-b.triple-b.double).slice(0,3)
}
