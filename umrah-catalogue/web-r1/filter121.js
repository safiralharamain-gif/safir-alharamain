let sheet121=null,opener121=null,source121=null;
const motionAllowed121=()=>!webMotionQuery108().matches;
function budgetEligible121(o,r){return eligiblePrice95(o,r)}
// Range only: announced EGP prices are not certified complete totals.
function budgetRangePrice121(o,r){const p=o?.prices?.[r];return Number.isFinite(p)&&p>0&&DurationPrice119.currency(o)==='EGP'?p:0}
function filterDraft121(){let v=id=>$(id)?.value||'';return {region:v('governorate'),chip:v('season'),payment154:paymentValue154(v('paymentFilter154')),room:rooms.indexOf(v('kind')),limit:v('maxCost'),area:v('zone'),airport:v('port'),dateFrom:v('dateFrom'),dateTo:v('dateTo'),durationMin:v('durationMin'),durationMax:v('durationMax'),searchCompany:v('companyFilter')}}
function countDraft121(x){
 if(x.room<0||x.limit!==''&&(!Number.isFinite(+x.limit)||+x.limit<0)||x.dateFrom&&x.dateTo&&x.dateFrom>x.dateTo||x.durationMin&&x.durationMax&&+x.durationMin>+x.durationMax)return null;
 let old=[region,chip,payment154,room,limit,area,airport,dateFrom,dateTo,durationMin,durationMax,searchCompany,priceDuration119,priceChoices119,priceUnranked119];
 try{({region,chip,payment154,room,limit,area,airport,dateFrom,dateTo,durationMin,durationMax,searchCompany}=x);let count=filteredOffers100().length,review=x.limit!==''&&resultCostFilter82==='all'?uncertainFacet109().length:0;return {count,review,days:sortMode==='price'||sortMode==='dayPrice'?priceDuration119:0}}
 finally{[region,chip,payment154,room,limit,area,airport,dateFrom,dateTo,durationMin,durationMax,searchCompany,priceDuration119,priceChoices119,priceUnranked119]=old}
}
// Keep the existing per-person filter contract for saved links and older clients.
let group180=null;
function currentGroup180(){
 return group180 && group180.limit===limit && group180.room===room ? group180 : null;
}
// An explicit group budget seeds an unopened trip; never replace previously saved traveler choices.
function groupTripSelection185(id){
 if(active!=='home'||trip72States.has(id))return;
 const g=currentGroup180();
 if(!g||!validRoom139(g.room,g.count))return;
 const o=activeBooking112(id);if(!o)return;
 trip72States.set(id,trip81Norm({r:g.room,a:g.count,pay:'ask',quote:trip72Price(o,g.room),fromLink:false}));
}
function readBudget180(){
 const total=$('maxCost').value, r=rooms.indexOf($('kind').value);
 if($('basis180')?.value!=='total'||total==='')return {limit:total};
 const count=Number($('adults180').value);
 if(!Number.isInteger(count)||count<1||count>100)return {error:'اكتب عدد البالغين من ١ إلى ١٠٠؛ للمجموعات الأكبر اطلب استفسارًا خاصًا.'};
 if(!validRoom139(r,count))return {error:trip72Occupancy114({r,a:count})+' جرّب التسكين الرباعي أو عدّل العدد.'};
 if(!Number.isSafeInteger(+total)||+total<=0||+total>50000000)return {error:'اكتب إجمالي الميزانية بالجنيه من ١ إلى ٥٠ مليون'};
 // Round down to piastres so a fractional share never exceeds the group ceiling.
 return {count,total,room:r,limit:String(Math.floor(Number(total)*100/count)/100)};
}
function budgetSlider121(){
 const cost=$('maxCost');if(!cost||$('budgetRange121'))return;
 const field=document.createElement('div');field.className='budget121';
 field.innerHTML='<div class="pair"><label>نوع الميزانية<select id="basis180"><option value="person">للفرد</option><option value="total">إجمالي البالغين</option></select></label><label id="party180">عدد البالغين<input id="adults180" inputmode="numeric" type="number" min="1" max="100" step="1" value="2"></label></div><label>حرّك لتحديد الحد الأقصى <input id="budgetRange121" type="range" min="0" step="1" aria-label="حد الميزانية بالجنيه" aria-describedby="budgetRangeHelp121"></label><small id="budgetRangeHelp121">نطاق الأسعار المعلنة بالجنيه؛ التكلفة الكاملة لبعض العروض تحتاج تأكيدًا.</small><button id="budgetAny121" type="button">أي سعر</button><p id="budgetCount121" role="status" aria-live="polite"></p>';
 cost.closest('label').after(field);
 const slider=$('budgetRange121'),output=$('budgetCount121'),form=$('filterForm'),basis=$('basis180'),adults=$('adults180'),saved=currentGroup180();
 if(saved){basis.value='total';cost.value=saved.total;adults.value=saved.count}
 function update(){
  const group=basis.value==='total',n=group?Number(adults.value):1;
  $('party180').style.display=group?'grid':'none';
  adults.disabled=!group;
  adults.min='1';
  cost.closest('label').firstChild.textContent=group?'إجمالي ميزانية البالغين بالجنيه':'أقصى سعر للفرد بالجنيه';
  const value=readBudget180(),draft=filterDraft121();
  draft.limit=value.limit;
  const prices=visibleOffers102().map(o=>budgetRangePrice121(o,draft.room));
  const adultsFactor=Number.isInteger(n)&&n>=1&&n<=100?n:1;
  slider.max=String(Math.ceil(Math.max(1,Math.max(0,...prices)*adultsFactor,Number(cost.value)||0)));
  slider.value=cost.value===''?slider.max:cost.value;
  slider.setAttribute('aria-valuetext',cost.value===''?'أي سعر':(+cost.value===0?'0 جنيه':fmt(+cost.value)));
  cost.setCustomValidity(value.error||'');
  if(value.error){output.textContent=value.error;return}
  const result=countDraft121(draft);
  const hint=group?'للبالغين فقط، من غير تكلفة الأطفال.'+(value.count?' حد الفرد '+Number(value.limit).toLocaleString('ar-EG')+' جنيه. ':' '):'';
  output.textContent=hint+(result?'مطابقة: '+result.count+(result.review?' · سعر معلن محتاج تأكيد: '+result.review:'')+(result.days?' · '+result.days+' يومًا':''):'راجع الميزانية ونطاق المدة والتواريخ');
 }
 slider.addEventListener('input',()=>{cost.value=slider.value});
 $('budgetAny121').onclick=()=>{cost.value='';update()};
 form.addEventListener('input',update);form.addEventListener('change',update);update();
}
function focusFilter121(){(opener121?.isConnected?opener121:document.querySelector('[aria-label="فلاتر البحث"]'))?.focus({preventScroll:true})}
function closeFilter121(restore=true){if(!sheet121)return false;let d=sheet121;sheet121=null;try{if(d.open&&d.close)d.close()}catch(e){}d.remove();document.body.classList.remove('sheetOpen121');if(source121){source121.forEach(([n,was])=>{if(!was)n.removeAttribute('inert')});source121=null}if(restore)focusFilter121();return true}
function openFilter121(){if(sheet121)return true;if(active!=='home'||!window.matchMedia?.('(max-width: 767px)').matches)return false;opener121=document.activeElement;let d=document.createElement('dialog');d.className='filterSheet121';d.setAttribute('aria-labelledby','filterTitle121');d.innerHTML='<div class="sheetGrip121" aria-hidden="true"></div><div class="sheetHeading121"><h2 id="filterTitle121">فلترة البرامج</h2><button type="button" aria-label="إغلاق الفلاتر" id="close121">×</button></div>'+filter();d.querySelector('.top')?.remove();document.body.append(d);sheet121=d;source121=['viewport','nav'].map(id=>$(id)).filter(Boolean).map(n=>[n,n.hasAttribute('inert')]);source121.forEach(([n])=>n.setAttribute('inert',''));document.body.classList.add('sheetOpen121');
 if(typeof d.showModal==='function')try{d.showModal()}catch(e){d.setAttribute('open','')}else d.setAttribute('open','');
 $('close121').onclick=()=>closeFilter121();d.addEventListener('cancel',e=>{e.preventDefault();closeFilter121()});d.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeFilter121();return}if(e.key==='Tab'){let f=[...d.querySelectorAll('button,input,select')].filter(n=>!n.disabled);if(f.length&&e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(f.length&&!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
 let grip=d.querySelector('.sheetGrip121'),start=null;grip.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];try{grip.setPointerCapture(e.pointerId)}catch(e){}});grip.addEventListener('pointerup',e=>{if(start&&e.clientY-start[1]>55&&Math.abs(e.clientX-start[0])<40)closeFilter121();start=null});grip.addEventListener('pointercancel',()=>start=null);budgetSlider121();$('close121').focus();return true
}
const MAX_COMPARE156=4;
let compareLimit156=null;
function closeCompareLimit156(restore=true){
 const x=compareLimit156;if(!x)return false;compareLimit156=null;
 window.removeEventListener('keydown',x.keys,true);
 try{if(x.dialog.open)x.dialog.close()}catch(_){}x.dialog.remove();
 if(restore){let el=x.opener?.isConnected?x.opener:x.openerId?document.getElementById(x.openerId):null;if(!el&&x.action)el=[...document.querySelectorAll('button[onclick]')].find(b=>b.getAttribute('onclick')===x.action);el?.focus({preventScroll:true})}return true
}
window.addEventListener('popstate',()=>closeCompareLimit156(false));
function commitToggle156(a,next,id,heart,had,message,focusOverride=null){
 const old=a.slice();
 // Ordinary additions and explicit replacements never increase the basket beyond four.
 // Older larger baskets can still be read, shared or reduced without silently dropping IDs.
 if(!heart&&next.some(x=>!old.includes(x))&&next.length>MAX_COMPARE156)return false;
 const key=heart?'fav':cartKey(),saved=JSON.stringify(next);
 try{save(key,next);if(JSON.stringify(read(key,[]))!==saved||(!window.safirAccountStore65?.active()&&typeof WEB_PREFIX!=='undefined'&&localStorage.getItem(WEB_PREFIX+key)!==saved))throw Error();if(!heart){save('pair',next);if(JSON.stringify(read('pair',[]))!==saved||(!window.safirAccountStore65?.active()&&typeof WEB_PREFIX!=='undefined'&&localStorage.getItem(WEB_PREFIX+'pair')!==saved))throw Error()}}
 catch(e){try{save(key,old);if(!heart)save('pair',old)}catch(_){}notice('تعذر حفظ التغيير؛ جرّب تاني');return false}
 a.splice(0,a.length,...next);if(heart)window.SafirFavorites128?.onToggle(id,had);if(!heart&&!had)compareFromTrip122(id);try{window.SafirLocalBell206?.choice({heart:!!heart,had:!!had,count:next.length,previous:old.length})}catch(_){}
 const focus=focusOverride||document.activeElement?.getAttribute('onclick');const y=scrollY,v=$('viewport'),vy=v?.scrollTop||0;render();
 if(message){if(typeof renderStories121==='function'&&$('stories121Overlay'))renderStories121();if(v)v.scrollTop=vy;window.scrollTo(0,y)}
 const feedbackText=message||(heart?(had?'اتشال من المفضلة':'اتضاف للمفضلة'):(had?'اتشال من السلة':'اتضاف لسلة المقارنة'));
 let inlineFeedback=false;try{inlineFeedback=window.SafirV1Feedback216?.({id,heart:!!heart,had:!!had,text:feedbackText,next:next.slice(),replaced:!heart&&!had&&old.some(x=>!next.includes(x))})===true}catch(_){}if(!inlineFeedback)notice(feedbackText);
 try{if(!window.safirAccountStore65?.active())window.SafirAccountChoicePromptR222?.(id,!!heart,!had)}catch(_){}
 const target=focus?[...document.querySelectorAll('button[onclick]')].find(b=>b.getAttribute('onclick')===focus):null;if(target){target.focus({preventScroll:true});if(motionAllowed121())target.animate?.([{transform:'scale(1)'},{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:220})}return true
}
function openCompareLimit156(id){
 if(compareLimit156)return;const hit=data().find(o=>o.id===id);if(!hit||pair.includes(id)||pair.length<MAX_COMPARE156)return;
 const old=pair.slice(),ref=pair,key=cartKey(),account=!!window.safirAccountStore65?.active(),route=active,trip=detail,story=typeof stories121Offer==='function'?stories121Offer()?.id:null,required=old.length-MAX_COMPARE156+1,opener=document.activeElement;
 const dialog=document.createElement('dialog');dialog.className='compareLimit156';dialog.dir='rtl';dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-labelledby','compareLimitTitle156');
 const el=(tag,t,cls)=>{const n=document.createElement(tag);if(t)n.textContent=t;if(cls)n.className=cls;return n};
 const title=el('h2','يمكنك مقارنة 4 برامج في المرة الواحدة.');title.id='compareLimitTitle156';dialog.append(title,el('p',old.length>4?'سلتك فيها '+old.length+' برامج محفوظة سابقًا. اختار '+required+' برامج لإزالتها وإضافة البرنامج الجديد.':'اختار البرنامج اللي تحب تستبدله.'));dialog.append(el('p','البرنامج الجديد: '+hit.title+' · '+companyName(hit),'compareLimitNew156'));
 const list=el('fieldset');list.append(el('legend',required===1?'البرنامج اللي هيتشال':'البرامج اللي هتتشال'));const controls=[];
 old.forEach((oid,i)=>{const o=data().find(t=>t.id===oid),label=el('label'),input=el('input');input.type=required===1?'radio':'checkbox';input.name='compareLimitChoice156';input.value=String(i);const text=el('span');text.append(el('strong',o?o.title:'برنامج محفوظ مش ظاهر حاليًا ('+(i+1)+')'));if(o)text.append(el('small',companyName(o)+' · '+(o.period||'موعد السفر يحتاج تأكيدًا')));label.append(input,text);list.append(label);controls.push(input)});dialog.append(list);
 const status=el('p','');status.setAttribute('role','status');status.setAttribute('aria-live','polite');dialog.append(status);const actions=el('div',null,'actions'),cancel=el('button','إلغاء','minor'),confirmBtn=el('button','استبدل وأضف البرنامج','primary');cancel.type=confirmBtn.type='button';confirmBtn.disabled=true;actions.append(cancel,confirmBtn);dialog.append(actions);
 const chosen=()=>controls.flatMap((c,i)=>c.checked?[i]:[]),update=()=>{const n=chosen().length;confirmBtn.disabled=n!==required;status.textContent='تم اختيار '+n+' من '+required+' للإزالة. لن يتغير شيء قبل التأكيد.'};list.addEventListener('change',update);update();
 const keys=e=>{if(compareLimit156?.dialog!==dialog)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeCompareLimit156();return}if(['Tab','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))e.stopPropagation()};
 const state={dialog,keys,opener,openerId:opener?.id,action:opener?.getAttribute('onclick')};
 cancel.onclick=()=>closeCompareLimit156();dialog.addEventListener('cancel',e=>{e.preventDefault();closeCompareLimit156()});
 confirmBtn.onclick=()=>{const picks=chosen();if(picks.length!==required)return;
  if(pair!==ref||JSON.stringify(pair)!==JSON.stringify(old)||cartKey()!==key||!!window.safirAccountStore65?.active()!==account||active!==route||detail!==trip||(story&&stories121Offer()?.id!==story)||!data().some(o=>o.id===id)){closeCompareLimit156();return notice('اختياراتك أو البرنامج اتغيروا، افتح المقارنة مرة تانية.')}
  const removed=new Set(picks),first=picks[0],next=old.flatMap((oid,i)=>removed.has(i)?(i===first?[id]:[]):[oid]);if(next.length!==MAX_COMPARE156)return;
  // Commit the whole choice once (both existing storage keys). No intermediate remove/add.
  if(commitToggle156(pair,next,id,false,false,'تم الاستبدال وإضافة البرنامج للمقارنة',state.action)){closeCompareLimit156(false);if(state.openerId)document.getElementById(state.openerId)?.focus({preventScroll:true});else if(state.action)[...document.querySelectorAll('button[onclick]')].find(b=>b.getAttribute('onclick')===state.action)?.focus({preventScroll:true})}else status.textContent='تعذر حفظ الاستبدال. اختياراتك القديمة ما زالت محفوظة.'
 };
 if(!document.getElementById('compareLimitStyle156')){const css=el('style');css.id='compareLimitStyle156';css.textContent='.compareLimit156{width:min(540px,calc(100% - 24px));max-height:85vh;max-height:85dvh;overflow:auto;box-sizing:border-box;margin:auto;padding:18px;border:1px solid #c6a15b;border-radius:16px;background:var(--card,#fff);color:var(--text,#22272b);font:inherit}.compareLimit156::backdrop{background:#22272b93}.compareLimit156 h2{font-size:1.15em;margin:0 0 10px}.compareLimit156 p{margin:8px 0}.compareLimit156 fieldset{border:0;padding:0;margin:12px 0;min-width:0}.compareLimit156 legend{font-weight:bold;margin-bottom:8px}.compareLimit156 label{display:flex;gap:10px;align-items:flex-start;border:1px solid #c6a15b66;border-radius:9px;padding:10px;margin:5px 0;cursor:pointer}.compareLimit156 label input{flex:none;width:20px;height:20px;margin:4px 0;accent-color:#a68142}.compareLimit156 label span{min-width:0;overflow-wrap:anywhere;display:block}.compareLimit156 label small{display:block;font-size:.85em}.compareLimit156 .actions{display:flex;gap:8px;flex-wrap:wrap;position:sticky;bottom:0;background:var(--card,#fff);padding:8px 0 2px}.compareLimit156 .actions button{flex:1;min-height:44px}.compareLimit156 .compareLimitNew156{font-weight:600}.compareLimit156 button:disabled{opacity:.6}';document.head.append(css)}
 document.body.append(dialog);compareLimit156=state;window.addEventListener('keydown',keys,true);try{dialog.showModal();cancel.focus({preventScroll:true})}catch(_){closeCompareLimit156();notice('يمكنك مقارنة 4 برامج في المرة الواحدة. شيل برنامج من السلة الأول.')}
}
function toggleState121(id,heart){
 const a=heart?fav:pair,had=a.includes(id);if(!data().some(o=>o.id===id)&&!had)return;
 if(heart&&window.safirAccountStore65?.active()&&!had&&a.length>=500)return notice('المفضلة وصلت للحد الحالي، امسح اختيار قديم الأول.');
 if(!heart&&!had&&a.length>=MAX_COMPARE156)return openCompareLimit156(id);
 const next=had?a.filter(x=>x!==id):a.concat(id);return commitToggle156(a,next,id,heart,had)
}
function roomTransition121(n){
 if(!Number.isInteger(n)||n<0||n>=rooms.length||room===n)return false;
 const g=active==='home'?currentGroup180():null;
 // A room choice changes only the price basis, never the applied adult count or total budget.
 // Invalid private-room occupancy must be corrected deliberately, not by losing the party.
 if(g&&!validRoom139(n,g.count)){notice(trip72Occupancy114({r:n,a:g.count}));return false}
 room=n;
 if(g)group180={...g,room:n};
 return true;
}
function priceMotion121(changed){if(!changed||!motionAllowed121())return;document.querySelectorAll('.program106amount').forEach(n=>{if(/\d|[٠-٩]/.test(n.textContent))n.animate?.([{opacity:.65,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:180})})}
