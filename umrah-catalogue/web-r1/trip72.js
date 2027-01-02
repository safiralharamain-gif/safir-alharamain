/* Public trip share selection; URL is untrusted input, prices always resolved from current programme. */
'use strict';
const trip72States=new Map(),trip72Keys=['room','adults','quote','pay','children','infants','ca','cb','ia','fifth'];
function trip77Adults(n){return n===1?'بالغ واحد':n===2?'بالغان':n>=3&&n<=10?n+' بالغين':n+' بالغًا'}
function roomPriceLabel114(r){return 'سعر الفرد في الغرفة '+(['الرباعية','الثلاثية','الثنائية'][r]||'المختارة')}
function validRoom139(r,a){
 return Number.isInteger(a)&&a>0&&(r===0||r===1&&a%3===0||r===2&&a%2===0)
}
function fifth139(s){return s?.r===0&&s.a===5&&s.fifth===true}
function quoteRoom139(s){return validRoom139(s.r,s.a)}
function trip72Occupancy114(s){
 if(!Number.isInteger(s.a)||s.a<1)return 'اكتب عددًا صحيحًا من البالغين أكبر من صفر.';
 if(s.r===0){
  if(fifth139(s))return 'نفسنا نقيم مع بعض في غرفة واحدة.\nممكن يتضاف سرير خامس للغرفة الرباعية بنفس سعر الفرد الرباعي، لو الفندق يقدر يوفره وقت الحجز.\nالطلب مش تأكيد للتوافر.\nلو مش متاح، 4 في غرفة رباعية والخامس في غرفة رباعية تانية بالمشاركة، مع مراعاة فصل الرجال عن الستات في غرف المشاركة.\nالإجمالي ثابت في الحالتين.';
  return 'التسكين الرباعي متاح بالمشاركة مع معتمرين تانيين.\nالرجال مع الرجال.\nوالستات مع الستات.\nيعني الزوج والزوجة في غرف منفصلة لو اختاروا التسكين الرباعي بالمشاركة.\nحسب الأماكن المتاحة، من غير تكلفة أسِرّة فاضية.'+(s.a===5?'\nالتوزيع الافتراضي 4 + 1 بالمشاركة، حسب الأماكن المتاحة وفصل الرجال عن الستات.':'')
 }
 if(validRoom139(s.r,s.a))return '';
 return (s.r===1?'التسكين الثلاثي يتطلب 3 أفراد لكل غرفة.':'التسكين الثنائي يتطلب فردين لكل غرفة.')+' يمكنك تعديل العدد أو اختيار التسكين الرباعي بالمشاركة.'+(s.r===1&&s.a%2===0?' العدد مناسب للثنائي أيضًا.':s.r===2&&s.a%3===0?' العدد مناسب للثلاثي أيضًا.':'')
}
function special139(s,o){
 if(fifth139(s)&&o?.fifthBedAvailable===false)return 'السرير الخامس غير متاح للبرنامج ده. التوزيع 4 + 1 بالمشاركة بنفس السعر، مع فصل الرجال عن الستات في غرف المشاركة.';
 return validRoom139(s.r,s.a)?'':trip72Occupancy114(s)+' أستفسر عن توزيع خاص للغرف بدون تأكيد حجز.'
}
function fifthBox139(o,s,review=false){
 if(s.r!==0||s.a!==5)return '';
 if(o.fifthBedAvailable===false)return '<small>السرير الخامس غير متاح في البرنامج ده. التوزيع 4 + 1 بالمشاركة بنفس سعر الرباعي، مع فصل الرجال عن الستات في غرف المشاركة.</small>';
 return '<label style="display:flex;gap:8px;align-items:center;padding:10px 0"><input type="checkbox" style="width:22px;min-width:22px;height:22px" '+(review?'data-field66':'data-family81')+'="fifth" '+(s.fifth?'checked':'')+'>نرغب في الإقامة معًا في غرفة واحدة</label>'
}
function roomLabels139(select,n){
 if(!select)return;
 for(const option of select.options){
  const r=Number(option.value),valid=validRoom139(r,n);
  option.textContent=rooms[r]+(valid?'':' · غير مناسب للعدد');
  option.disabled=!valid;
  option.title=valid?'':trip72Occupancy114({r,a:n})
 }
 if(!validRoom139(Number(select.value),n))select.value='0';
}

function trip72RefreshThumb114(o,s){const a=document.querySelector('#page .offerVisual.programCard106');if(a)a.outerHTML=thumbMarkup(o,true,s.r)}
const trip72Pays={ask:'استفسار عن السداد',cash:'كاش',installment:'تقسيط حسب المتاح'};
function trip72Int(v,min,max){return /^\d{1,3}$/.test(String(v??''))&&Number.isInteger(+v)&&+v>=min&&+v<=max?+v:null}
function trip72Quote(v){return /^\d{1,9}(?:\.\d{1,2})?$/.test(String(v??''))&&Number.isFinite(+v)&&+v>0?+v:null}
function trip72Price(o,r){const n=o?.prices?.[r];return typeof n==='number'&&Number.isFinite(n)&&n>0?n:null}
function trip81Norm(s,o){const c=trip72Int(s?.c??0,0,20)??0,i=trip72Int(s?.i??0,0,20)??0;const arr=(v,n,check)=>Array.from({length:n},(_,k)=>check(Array.isArray(v)?v[k]:null));return {...s,fifth:fifth139(s)&&o?.fifthBedAvailable!==false,c,i,ca:arr(s?.ca,c,v=>trip72Int(v,0,17)),cb:arr(s?.cb,c,v=>['no','yes'].includes(v)?v:''),ia:arr(s?.ia,i,v=>trip72Int(v,0,23))}}
// Owner-confirmed Umrah age groups at the date of travel; price terms stay separate.
function trip81ChildAgeIssue330(age){
 if(!Number.isInteger(age))return '';
 return age<2?'اللي لسه ما تمّش سنتين يتحط مع الرضّع.':age>=12?'اللي تمّ 12 سنة يتحط مع البالغين.':'';
}
function trip81AgeIssue330(s){return (Array.isArray(s?.ca)?s.ca:[]).map(trip81ChildAgeIssue330).find(Boolean)||''}
// Repair an inherited room, not the number of adults. An explicit valid group keeps its room.
function trip81OfferState237(o,s){
 const st=trip81Norm(s,o);
 if(!validRoom139(st.r,st.a)&&Number.isInteger(st.a)&&st.a>0){
  st.r=0;st.fifth=false;st.quote=null;st.roomAdjusted237=true;
 }
 return st;
}
// Calculator draft is intentionally separate from individual trip selections.
// Only a deliberate programme dropdown change copies this household to another calculator offer.
let familyCalc169=null,familyCalcResume169=false;
function familyCalcTransition169(from,to){
 if(from==='calc'&&to!=='calc'){familyCalcResume169=to==='custom';return}
 if(to==='calc'&&from!=='calc'){if(!(from==='custom'&&familyCalcResume169))familyCalc169=null;familyCalcResume169=false;}
 else if(from==='custom')familyCalcResume169=false;
}
function familyCalcGlobals169(s){room=s.r;persons=s.a;kids=s.c;babies=s.i}
function familyCalcState169(o){
 if(!familyCalc169||familyCalc169.id!==o.id){
  const was=familyCalc169;
  familyCalc169={id:o.id,s:trip72State(o),note:was?'البرنامج السابق لم يعد ضمن اختيار الحاسبة؛ راجع بيانات الأسرة للبرنامج الحالي.':''};
 }
 const s=trip81OfferState237(o,familyCalc169.s);familyCalc169.s=s;familyCalcGlobals169(s);return s;
}
function familyCalcChange169(select){
 if(active!=='calc'||!select)return;
 const nextId=select.value,oldId=detail,from=activeBooking112(oldId),to=activeBooking112(nextId),panel=select.closest('.trip72Panel');
 if(nextId===oldId)return;
 const reject=msg=>{select.value=oldId;if(!trip81FocusError126(panel))notice(msg)};
 if(!from||!to||!to.prices?.some(n=>Number.isFinite(n)&&n>0)||!panel||panel.dataset.trip114!==oldId||window.safirRevisionPending50?.()||!trip81CanAct(oldId))return reject('راجع بيانات الأسرة وصلاحية البرنامج قبل تغيير الاختيار.');
 const prior=familyCalcState169(from),blockedFifth=fifth139(prior)&&to.fifthBedAvailable===false;
 const next=trip81Norm({r:prior.r,a:prior.a,c:prior.c,i:prior.i,ca:prior.ca.slice(),cb:prior.cb.slice(),ia:prior.ia.slice(),pay:prior.pay,fifth:prior.fifth&&!blockedFifth,quote:trip72Price(to,prior.r),fromLink:false});
 if(next.a+next.c+next.i>100)return reject('راجع إجمالي عدد المسافرين.');
 familyCalc169={id:to.id,s:next,note:'احتفظنا باختيارات الأسرة، وأعدنا الحساب حسب البرنامج الجديد. راجع شروط الأطفال والسرير والتقسيط قبل الحجز.'+(blockedFifth?' السرير الخامس غير متاح في البرنامج الجديد؛ تم إلغاء طلبه.':'')};
 detail=to.id;familyCalcGlobals169(next);render();window.safirCommitHistory122?.();
}
function familyCalcRequest169(){if(active==='calc'&&trip81CanAct(detail)&&!window.safirRevisionPending50?.())go('custom');else if(!trip81FocusError126(document.querySelector('#page .trip72Panel')))notice('راجع بيانات الأسرة والبرنامج قبل طلب التسعير.')}
function trip72State(o){if(active==='calc'&&familyCalc169?.id===o.id){familyCalc169.s=trip81OfferState237(o,familyCalc169.s);return familyCalc169.s}const old=trip72States.get(o.id);if(old){const st=trip81OfferState237(o,old);trip72States.set(o.id,st);return st}const r=trip72Int(room,0,2)??0,a=1;return trip81OfferState237(o,{r,a,pay:'ask',quote:null,fromLink:false})}
function trip81ParseList(raw,n,parse){if(!raw||raw.length>200)return [];const vals=raw.split(',');return vals.length===n?vals.map(parse):[]}
function trip72Read(id,p){if(typeof id!=='string'||!/^[A-Za-z0-9_-]{1,120}$/.test(id))return;const val=k=>p.getAll(k).length===1?p.get(k):null;
 const r=trip72Int(val('room'),0,2)??0,a=trip72Int(val('adults'),1,100)??1,pay=Object.hasOwn(trip72Pays,val('pay'))?val('pay'):'ask';
 let c=trip72Int(val('children'),0,20)??0,i=trip72Int(val('infants'),0,20)??0;if(a+c+i>100){c=0;i=0}
 if(trip72Keys.some(k=>p.has(k))){const st=trip81OfferState237(activeBooking112(id),{r,a,pay,fifth:val('fifth')==='1',quote:trip72Quote(val('quote')),fromLink:true,c,i,ca:trip81ParseList(val('ca'),c,v=>trip72Int(v,0,17)),cb:trip81ParseList(val('cb'),c,v=>['no','yes'].includes(v)?v:''),ia:trip81ParseList(val('ia'),i,v=>trip72Int(v,0,23))});trip72States.set(id,st);room=st.r;persons=a;kids=c;babies=i;}
}
function trip81Params(s,u){if(fifth139(s))u.searchParams.set('fifth','1');else u.searchParams.delete('fifth');s=trip81Norm(s);if(s.privateAdvisor===true)for(const k of ['ca','cb','ia'])u.searchParams.delete(k);if(s.c){u.searchParams.set('children',String(s.c));if(s.privateAdvisor!==true&&s.ca.some(v=>v!==null))u.searchParams.set('ca',s.ca.map(v=>v??'x').join(','));if(s.privateAdvisor!==true&&s.cb.some(Boolean))u.searchParams.set('cb',s.cb.map(v=>v||'x').join(','))}if(s.i){u.searchParams.set('infants',String(s.i));if(s.privateAdvisor!==true&&s.ia.some(v=>v!==null))u.searchParams.set('ia',s.ia.map(v=>v??'x').join(','))}}
function trip72Canonical(u,o){for(const k of trip72Keys)u.searchParams.delete(k);const raw=trip72States.get(o.id);if(!raw)return;const s=trip81OfferState237(o,raw);trip72States.set(o.id,s);u.searchParams.set('room',String(s.r));u.searchParams.set('adults',String(s.a));if(s.quote!==null)u.searchParams.set('quote',String(s.quote));if(s.pay!=='ask')u.searchParams.set('pay',s.pay);trip81Params(s,u)}
function trip72Params(o,s,u){s=trip81OfferState237(o,s);u.searchParams.set('room',String(s.r));u.searchParams.set('adults',String(s.a));const price=trip72Price(o,s.r);if(price!==null)u.searchParams.set('quote',String(price));if(s.pay!=='ask')u.searchParams.set('pay',s.pay);trip81Params(s,u);return window.SafirAttribution130?.decorate(u.href)||u.href}
function trip72Direct(o,s=trip72State(o)){const raw=publicTripURL49(o);return raw?trip72Params(o,s,new URL(raw)):''}
function trip72Share(o,s=trip72State(o)){s=trip81OfferState237(o,s);const raw=!fifth139(s)&&share69IDS.has(o.id)&&(!window.SafirControl81||window.SafirControl81.allowImage(o))?share69Base+'trip/'+encodeURIComponent(o.id)+'/':publicTripURL49(o);return raw?trip72Params(o,s,new URL(raw)):''}
// Signed catalogue rows may carry explicitly reviewed minor terms. A bare kid/baby
// amount is not a rule, and a source label by itself is not a verification.
function tripReviewedDate237(v){return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v+'T00:00:00Z'))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v&&v<=new Date().toISOString().slice(0,10)}
function tripReviewedTerms237(o){
 if(!o||!tripReviewedDate237(o.verified||o.priceReviewDate)||!(o.sourceLabel||o.sourceUrl))return false;
 const current=activeBooking112(o.id);
 if(!current||snapshot115(current)!==snapshot115(o))return false;
 return fullMatch115(o)||o.priceState==='confirmed_owner'&&tripReviewedDate237(o.priceReviewDate)&&typeof o.sourceUrl==='string'&&/^https:\/\//i.test(o.sourceUrl);
}
function tripMinorRules237(o){
 if(!tripReviewedTerms237(o))return {child:[],infant:[]};
 // Child-only migration of the independently checked bundled aslJan21Flyer.webp.
 // It documents ages 2–<12 without bed, but gives no explicit infant age/bed rule.
 // Require the immutable public baseline and exact known provenance, not text alone.
 if(!o.minorTerms&&fullMatch115(o)&&o.id==='asl1448_13_jan21'&&o.sourceLabel==='إعلان أصل المقام – 23 ديسمبر 2026'&&o.verified==='2026-12-26'&&String(o.notes||'').includes('الطفل من سنتين إلى 12 سنة بدون سرير')&&Number.isFinite(o.kid)&&o.kid>0){
  return {child:[{minAge:2,maxAgeExclusive:12,unit:'years',bed:'no',airfare:'not_confirmed',amount:o.kid}],infant:[]};
 }
 const terms=o.minorTerms;
 if(!terms||terms.verified!==o.verified||!tripReviewedDate237(terms.verified)||terms.source!==(o.sourceUrl||o.sourceLabel)||terms.currency!=='EGP')return {child:[],infant:[]};
 const rules=(rows,kind)=>{
  if(!Array.isArray(rows)||rows.length>20)return [];
  const unit=kind==='child'?'years':'months',min=kind==='child'?2:0,max=kind==='child'?12:24;
  if(rows.some(x=>!x||x.unit!==unit||!Number.isInteger(x.minAge)||!Number.isInteger(x.maxAgeExclusive)||x.minAge<min||x.maxAgeExclusive<=x.minAge||x.maxAgeExclusive>max||!(typeof x.amount==='number'&&Number.isFinite(x.amount)&&x.amount>0)||!['included','excluded'].includes(x.airfare)||!['yes','no','not_applicable'].includes(x.bed)||(kind==='child'&&x.bed==='not_applicable')||(kind==='infant'&&x.bed!=='not_applicable')))return [];
  return rows;
 };
 return {child:rules(terms.child,'child'),infant:rules(terms.infant,'infant')};
}
function tripMinorMatch237(rules,age,bed){if(age===null)return null;const matches=rules.filter(x=>age>=x.minAge&&age<x.maxAgeExclusive&&x.bed===bed);return matches.length===1?matches[0]:null}
function trip81Family(o,s){s=trip81Norm(s,o);const n=trip72Price(o,s.r),adult=n===null||!quoteRoom139(s)?null:n*s.a,terms=s.c||s.i?tripMinorRules237(o):{child:[],infant:[]};
 const childMatches=s.ca.map((age,k)=>trip81ChildAgeIssue330(age)?null:tripMinorMatch237(terms.child,age,s.cb[k])),infantMatches=s.ia.map(age=>tripMinorMatch237(terms.infant,age,'not_applicable'));
 const child=childMatches.map(x=>x?.amount??null),infant=infantMatches.map(x=>x?.amount??null);
 const minorPartial=[...childMatches,...infantMatches].some(x=>x&&x.airfare!=='included');
 const ck=child.filter(v=>v!==null),ik=infant.filter(v=>v!==null),pending=child.length-ck.length+infant.length-ik.length,minor=ck.reduce((x,y)=>x+y,0)+ik.reduce((x,y)=>x+y,0);
 return {n,adult,child,infant,ck:ck.length,ik:ik.length,childTotal:ck.reduce((x,y)=>x+y,0),infantTotal:ik.reduce((x,y)=>x+y,0),pending,total:adult!==null&&!pending?adult+minor:null,minor,partial:partialCost106(o)||minorPartial,variable:!!(fareRisk95(o).air||fareRisk95(o).fx||startPrice95(o))}
}
function trip81MinorLabel126(n,kind){const v=kind==='child'?['طفل واحد','طفلان','أطفال','طفلًا']:['رضيع واحد','رضيعان','رضّع','رضيعًا'];return n===1?v[0]:n===2?v[1]:n+' '+(n>=3&&n<=10?v[2]:v[3])}
function trip81AgeLabel126(n,months=false){if(n===null)return 'عمر غير محدد';if(n===0)return months?'أقل من شهر':'أقل من سنة';if(n===1)return months?'شهر واحد':'سنة واحدة';if(n===2)return months?'شهران':'سنتان';return n+' '+(months?(n<=10?'شهور':'شهرًا'):(n<=10?'سنوات':'سنةً'))}
function trip81CostLines(o,s){
 s=trip81Norm(s,o);const f=trip81Family(o,s),out=[],ageIssue=trip81AgeIssue330(s);if(ageIssue)out.push(ageIssue+' عدّل عدد المسافرين قبل متابعة الحساب.');
 if(s.roomAdjusted237)out.push('نوع الغرفة السابق مش مناسب لعدد البالغين؛ عرضنا الرباعي بالمشاركة. تقدر تغيّر العدد وتختار غرفة تانية.');
 if(typeof DurationPrice119!=='undefined'&&Number.isInteger(o.days)&&o.days>0&&o.days<=99&&DurationPrice119.duration(o)===null)out.push('المدة المكتوبة في الإعلان '+(typeof daysLabel122==='function'?daysLabel122(o.days):o.days+' يوم')+'؛ التواريخ أو الليالي أو تفاصيل المدة محتاجة تأكيد.');
 if(!quoteRoom139(s))out.push(special139(s,o));else if(f.adult!==null)out.push((s.c||s.i||f.partial?'إجمالي البالغين فقط: ':f.variable?'إجمالي البالغين بالسعر المعلن (قد يتغير): ':'الإجمالي للبالغين: ')+fmt(f.adult));
 else out.push('سعر الكبار لسه مش معلن لنوع الغرفة ده؛ مش هنقدر نحسب إجمالي الكبار.');
 if(f.ck)out.push('تكلفة الأطفال بشروط الإعلان ('+trip81MinorLabel126(f.ck,'child')+'): '+fmt(f.childTotal));
 if(f.ik)out.push('تكلفة الرضّع بشروط الإعلان ('+trip81MinorLabel126(f.ik,'infant')+'): '+fmt(f.infantTotal));
 if(s.c||s.i){if(f.total!==null)out.push((f.partial||f.variable?'إجمالي الخدمات المعلنة للأسرة: ':'إجمالي الأسرة حسب الأسعار المعلنة: ')+fmt(f.total));if(s.c>f.ck)out.push('تكلفة غير محتسبة للأطفال ('+trip81MinorLabel126(s.c-f.ck,'child')+'): تحتاج تأكيد العمر أو السرير أو السعر.');if(s.i>f.ik){out.push('تكلفة غير محتسبة للرضّع ('+trip81MinorLabel126(s.i-f.ik,'infant')+'): لازم نأكد العمر وشروط السعر والطيران.');if(o.id==='asl1448_13_jan21'&&fullMatch115(o)&&tripReviewedTerms237(o)&&Number.isFinite(o.baby)&&o.baby>0)out.push('سعر الرضيع المكتوب في الإعلان: '+fmt(o.baby)+'؛ مش داخل الإجمالي لحد ما نأكد الشروط.')}if(f.total===null&&quoteRoom139(s)){if(f.adult!==null&&f.minor>0)out.push('مجموع البنود اللي حسبناها بس: '+fmt(f.adult+f.minor));out.push('محتاجين نأكد تكلفة الأسرة كلها؛ المبلغ اللي فوق مش شامل البنود اللي لسه ما اتحسبتش.')}}
 const occupancy=s.r===0&&s.a===5&&o.fifthBedAvailable===false?'السرير الخامس غير متاح: 4 + 1 بالمشاركة بنفس السعر، مع فصل الرجال عن الستات في غرف المشاركة.':special139(s,o)||trip72Occupancy114(s);if(occupancy&&quoteRoom139(s))out.push(occupancy);return out
}
function trip81CountText(s){s=trip81Norm(s);return trip77Adults(s.a)+(s.c?' · '+trip81MinorLabel126(s.c,'child'):'')+(s.i?' · '+trip81MinorLabel126(s.i,'infant'):'')}
function trip81AgeText(s){s=trip81Norm(s);const child=s.ca.map((v,k)=>(s.c===1?'الطفل':'طفل '+(k+1))+': '+trip81AgeLabel126(v)+'، '+(s.cb[k]==='no'?'بدون سرير':s.cb[k]==='yes'?'بسرير':'السرير غير محدد'));const infant=s.ia.map((v,k)=>(s.i===1?'الرضيع':'رضيع '+(k+1))+': '+trip81AgeLabel126(v,true));return [...child,...infant].join('؛ ')}
function trip72PriceMarkup(o,s){const f=trip81Family(o,s),changed=(s.fromLink||!!window.SafirControl81)&&s.quote!==null&&s.quote!==f.n;return '<div id="trip72Price" class="trip72Price" aria-live="polite"><b>'+esc(roomPriceLabel114(s.r))+'</b><strong>'+esc(f.n!==null?priceDisplay106(o,s.r):'غير معلن للتسكين ده')+'</strong>'+trip81CostLines(o,s).map(v=>'<span>'+esc(v).replace(/\n/g,'<br>')+'</span>').join('')+(changed?'<p class="notice">السعر المذكور في الرابط مختلف عن السعر المعلن حاليًا. نعتمد السعر الحالي أعلاه.</p>':'')+(active==='details'?(priceCaution95(o)?'<small>'+esc(cardCaution95(o)||'معلومات السعر تحتاج مراجعة')+' · <a href="#detailCostReview171" data-cost-link171 onclick="event.preventDefault();detailDecisionJump222(&quot;#detailCostReview171&quot;)">تفاصيل قبل الحجز</a></small>':''):(priceCaution95(o)?'<small>'+esc(priceCaution95(o))+'</small>':''))+installmentMarkup137(o,s)+'</div>'}
function trip81MinorMarkup(s){s=trip81Norm(s);let h='';for(let k=0;k<s.c;k++)h+='<div class="trip72Fields"><label>عمر الطفل '+(k+1)+' وقت السفر (سنوات)<input type="number" min="2" max="11" step="1" inputmode="numeric" data-family81="ca" data-index81="'+k+'" aria-label="عمر الطفل '+(k+1)+'" value="'+(s.ca[k]??'')+'" '+(trip81ChildAgeIssue330(s.ca[k])?'aria-invalid="true" ':'')+'placeholder="اختياري"></label><label>سرير الطفل '+(k+1)+'<select data-family81="cb" data-index81="'+k+'"><option value="">غير محدد</option><option value="no" '+(s.cb[k]==='no'?'selected':'')+'>بدون سرير</option><option value="yes" '+(s.cb[k]==='yes'?'selected':'')+'>بسرير</option></select></label></div>';for(let k=0;k<s.i;k++)h+='<label>عمر الرضيع '+(k+1)+' وقت السفر (شهور)<input type="number" min="0" max="23" step="1" inputmode="numeric" data-family81="ia" data-index81="'+k+'" aria-label="عمر الرضيع '+(k+1)+'" value="'+(s.ia[k]??'')+'" placeholder="اختياري"></label>';return h}
function trip81Fields(s){s=trip81Norm(s);return '<small>العمر وقت السفر: الرضيع قبل ما يتم سنتين، الطفل من سنتين لأقل من 12 سنة، والبالغ من 12 سنة.</small><div class="pair"><label>عدد الأطفال<input type="number" min="0" max="20" step="1" inputmode="numeric" data-family81="c" aria-label="عدد الأطفال" value="'+s.c+'"></label><label>عدد الرضّع<input type="number" min="0" max="20" step="1" inputmode="numeric" data-family81="i" aria-label="عدد الرضع" value="'+s.i+'"></label></div><div data-minors81>'+trip81MinorMarkup(s)+'</div>'}
function trip81PanelFields(s,o=activeBooking112(detail)){return '<div class="trip72Fields"><label>نوع الغرفة<select id="trip72Room" aria-label="نوع الغرفة" aria-describedby="tripRoomHelp180">'+rooms.map((v,i)=>'<option value="'+i+'" '+(s.r===i?'selected ':'')+(validRoom139(i,s.a)?'':'disabled title="'+esc(trip72Occupancy114({r:i,a:s.a}))+'"')+'>'+esc(v)+(validRoom139(i,s.a)?'':' · غير مناسب للعدد')+'</option>').join('')+'</select><small id="tripRoomHelp180">الرباعي بالمشاركة لأي عدد. الثنائي يحتاج عددًا من مضاعفات 2، والثلاثي من مضاعفات 3. عدّل عدد البالغين لإتاحة الاختيار المناسب.</small></label><label>عدد البالغين<input id="trip72Adults" aria-label="عدد البالغين" type="number" min="1" max="100" step="1" inputmode="numeric" value="'+s.a+'"></label><label>هتدفع إزاي؟<select id="trip72Pay" aria-label="طريقة السداد المطلوبة">'+Object.entries(trip72Pays).map(([k,v])=>'<option value="'+k+'" '+(s.pay===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label></div><div data-bed139>'+fifthBox139(o,s)+'</div>'+trip81Fields(s)}
function trip72Panel(o){const s=trip72State(o);return '<section class="card trip72Panel" data-trip114="'+esc(o.id)+'" aria-label="اختيار التسكين والمسافرين"><h3>الغرف وعدد المسافرين</h3>'+trip81PanelFields(s,o)+trip72PriceMarkup(o,s)+'<small>أسعار الأطفال والرضّع حسب شروط الإعلان والعمر وقت السفر. اختيار التقسيط للاستفسار، وليس موافقة على التقسيط.</small></section>'}
function trip81Commit(o,s){s=trip81OfferState237(o,s);s.quote=trip72Price(o,s.r);s.fromLink=false;if(active==='calc'&&detail===o.id){familyCalc169={id:o.id,s,note:familyCalc169?.id===o.id?familyCalc169.note:''};familyCalcGlobals169(s);window.safirCommitHistory122?.();return s}trip72States.set(o.id,s);room=s.r;persons=s.a;kids=s.c;babies=s.i;const u=new URL(location.href);if(u.searchParams.get('trip')===o.id){trip72Canonical(u,o);history.replaceState(history.state,'',u.href)}window.safirCommitHistory122?.();return s}
function trip81CanAct(id){const s=active==='calc'&&familyCalc169?.id===id?familyCalc169.s:trip72States.get(id);return !trip81AgeIssue330(s)&&(!window.SafirControl81||window.SafirControl81.fresh())&&!(detail===id&&['details','calc'].includes(active)&&document.querySelector('#page .trip72Panel [aria-invalid=true]'))}
function trip81Field(s,key,val,k,badInput=false){let v,msg='',out=trip81Norm(s);
 if(key==='fifth')out.fifth=val===true;else if(key==='r'){v=trip72Int(val,0,2);if(v===null)msg='اختار نوع غرفة صحيح.';else if(!validRoom139(v,out.a))msg=trip72Occupancy114({r:v,a:out.a});else{out.r=v;delete out.roomAdjusted237}}
 else if(key==='a'||key==='c'||key==='i'){v=trip72Int(val,key==='a'?1:0,key==='a'?100:20);if(v===null)msg=key==='a'?'اكتب عدد البالغين الصحيح من 1 إلى 100.':key==='c'?'اكتب عدد الأطفال عددًا صحيحًا من 0 إلى 20.':'اكتب عدد الرضع عددًا صحيحًا من 0 إلى 20.';else out[key]=v}
 else if(key==='pay'){if(!Object.hasOwn(trip72Pays,val))msg='اختار هتدفع إزاي.';else out.pay=val}
 else if(key==='ca'||key==='ia'){v=val===''?null:trip72Int(val,key==='ca'?2:0,key==='ca'?11:23);if(badInput||val!==''&&v===null){const raw=trip72Int(val,0,999);msg=key==='ca'?(trip81ChildAgeIssue330(raw)||'اكتب عمر الطفل من سنتين لأقل من 12 سنة، أو سيبه غير محدد.'):(raw!==null&&raw>=24?'اللي تمّ سنتين يتحط مع الأطفال.':'اكتب عمر الرضيع من 0 إلى 23 شهر، أو سيبه غير محدد.')}else out[key][k]=v}
 else if(key==='cb'){if(!['','no','yes'].includes(val))msg='اختار حالة سرير الطفل.';else out.cb[k]=val}
 if(!msg&&out.a+out.c+out.i>100)msg='إجمالي عدد المسافرين لا يزيد عن 100.';
 return {s:!msg&&key==='a'?trip81OfferState237(null,out):trip81Norm(out),msg}
}

/* First-screen summary uses exactly the same live programme, room selection and review flow as the full panel. */
function tripDetailValues219(o,s,invalid=false){
 invalid=invalid||!!trip81AgeIssue330(s);const current=trip72Price(o,s.r),valid=quoteRoom139(s),risk=fareRisk95(o);
 const fresh=(!window.SafirControl81||window.SafirControl81.fresh())&&!window.safirRevisionPending50?.();
 const caution=invalid?'راجع بيانات المسافرين أولًا':!fresh?'السعر من آخر بيانات محفوظة؛ حدّث قبل المتابعة':!valid?'توزيع الغرف يحتاج تأكيدًا':current===null?'سعر التسكين يحتاج تأكيدًا':partialFlight105(o)?'الطيران غير مشمول':risk.air?(risk.basis?'التذكرة تقديرية '+fmt(risk.basis):'تكلفة التذكرة تقديرية')+(risk.fx?' · سعر الصرف متغير':'')+(risk.fees?' · رسوم محتملة':''):priceCaution95(o)?(cardCaution95(o)||'السعر أو بعض التفاصيل تحتاج مراجعة'):'السعر والتوفر حسب وقت الحجز';
 return {label:roomPriceLabel114(s.r),amount:invalid?'—':current===null?'غير معلن':priceDisplay106(o,s.r),caution,action:detailCta122(o,s.r),disabled:invalid||!fresh};
}
function tripDetailSummary219(o){
 const v=tripDetailValues219(o,trip72State(o));return '<section class="card tripDetailSummary219" aria-label="السعر والاستفسار"><div class="tripDetailGrid219"><div class="tripDetailAmount219"><small data-detail-room219>'+esc(v.label)+'</small><strong data-detail-price219 aria-live="polite">'+esc(v.amount)+'</strong></div><button type="button" class="primary tripSummaryBook219" onclick="openBooking112(&quot;'+esc(o.id)+'&quot;)" '+(v.disabled?'disabled':'')+'><span data-detail-action219>'+esc(v.action)+'</span></button></div><p class="tripDetailNotice219" data-detail-caution219>'+esc(v.caution)+'</p>'+detailPriceEvidence230(o)+'<button type="button" class="tripSummaryEdit219" onclick="document.querySelector(&quot;#page .trip72Panel&quot;)?.scrollIntoView({block:&quot;start&quot;})">عدّل عدد المسافرين والتسكين ↓</button></section>'
}
function tripDetailRefresh219(){
 const box=document.querySelector('#page .tripDetailSummary219');if(!box||active!=='details')return;
 const o=activeBooking112(detail);if(!o)return;const bad=!!document.querySelector('#page .trip72Panel [aria-invalid=true]'),v=tripDetailValues219(o,trip72State(o),bad);
 for(const [key,val] of [['room',v.label],['price',v.amount],['action',v.action],['caution',v.caution]]){const n=box.querySelector('[data-detail-'+key+'219]');if(n&&n.textContent!==val)n.textContent=val}
 const b=box.querySelector('.tripSummaryBook219');if(b)b.disabled=v.disabled;
 const lower=document.querySelector('#page .bookRed113');if(lower&&lower.textContent!==v.action)lower.textContent=v.action;
}
function trip81ActionState(){const panel=document.querySelector('#page .trip72Panel');if(!panel)return;const invalid=!!panel.querySelector('[aria-invalid=true]');document.querySelectorAll('#page .bookRed113,#page .trip72Inquiry,#page .share69Actions button').forEach(b=>{if(invalid){if(!b.disabled)b.dataset.block81='1';b.disabled=true}else if(b.dataset.block81){delete b.dataset.block81;b.disabled=false}});document.querySelectorAll('#page .share69Actions a').forEach(a=>{if(invalid)a.setAttribute('aria-disabled','true');else a.removeAttribute('aria-disabled')});tripDetailRefresh219()}
let trip81ErrorSeq126=0;
function trip81Error126(el,msg){
 const old=el.dataset.error126&&document.getElementById(el.dataset.error126);
 if(!msg){if(old)old.remove();if(el.dataset.error126){const id=el.dataset.error126,rest=(el.getAttribute('aria-describedby')||'').split(/\s+/).filter(x=>x&&x!==id);if(rest.length)el.setAttribute('aria-describedby',rest.join(' '));else el.removeAttribute('aria-describedby');delete el.dataset.error126}el.removeAttribute('aria-invalid');return}
 el.setAttribute('aria-invalid','true');let error=old;if(!error){error=document.createElement('span');error.className='trip81Error126';error.id='trip81-error126-'+(++trip81ErrorSeq126);error.setAttribute('role','alert');el.dataset.error126=error.id;el.insertAdjacentElement('afterend',error);el.setAttribute('aria-describedby',[el.getAttribute('aria-describedby'),error.id].filter(Boolean).join(' '))}if(error.textContent!==msg)error.textContent=msg;
}
function trip81ResizePreview126(t){if(!t||t.hidden)return;t.style.height='auto';t.style.overflowY='hidden';t.style.height=(t.scrollHeight+4)+'px'}
function trip81FocusError126(panel){const bad=panel?.querySelector('[aria-invalid=true]');if(bad){for(let n=bad.parentElement;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;bad.focus({preventScroll:true});bad.scrollIntoView({block:'nearest',behavior:'auto'});return true}return false}
function trip81ApplyField(el,key,k=null){
 const o=activeBooking112(detail);if(!o||!['details','calc'].includes(active))return;const panel=el.closest('.trip72Panel');if(!panel||panel.dataset.trip114!==o.id)return;
 const before=trip72State(o),res=trip81Field(before,key,key==='fifth'?el.checked:el.value,k,!!el.validity?.badInput);document.querySelectorAll('#page .share69Actions textarea[data-share-copy77]').forEach(t=>t.remove());
 const box=active==='calc'?$('total'):$('trip72Price');if(res.msg){trip81Error126(el,res.msg);if(box){box.hidden=true;box.style.setProperty('display','none','important')}document.querySelectorAll('#page .share69Actions [data-share-status69]').forEach(n=>n.textContent='');trip81ActionState();return}
 trip81Error126(el,'');const s=trip81Commit(o,res.s);if((key==='c'||key==='i')&&before[key]!==s[key])panel.querySelector('[data-minors81]').innerHTML=trip81MinorMarkup(s);
 if(key==='a'||key==='r'){panel.querySelector('[data-bed139]').innerHTML=fifthBox139(o,s);roomLabels139(panel.querySelector('#trip72Room'),s.a)}
 if((key==='r'||key==='a'&&before.r!==s.r)&&$('trip72Adults')){if($('trip72Adults').getAttribute('aria-invalid')!=='true')$('trip72Adults').value=s.a;if(active==='details')trip72RefreshThumb114(o,s)}
 if(!panel.querySelector('[aria-invalid=true]')){if(box){box.hidden=false;box.style.removeProperty('display')}const t=$('trip72Price');if(t)t.outerHTML=trip72PriceMarkup(o,s);if(active==='calc')total();trip81ActionState();if(active==='details'){if(typeof share69Prepare==='function')share69Prepare();window.SafirDetail122?.refresh(o,s)}}else{if(box){box.hidden=true;box.style.setProperty('display','none','important')}trip81ActionState()}
}
document.addEventListener('input',e=>{const t=e.target;if(t?.closest('#page .trip72Panel')&&t.dataset.family81)trip81ApplyField(t,t.dataset.family81,Number(t.dataset.index81));},true)
document.addEventListener('change',e=>{const t=e.target;if(!t?.closest('#page .trip72Panel'))return;if(t.dataset.family81)trip81ApplyField(t,t.dataset.family81,Number(t.dataset.index81));else if(t.id==='trip72Room')trip81ApplyField(t,'r');else if(t.id==='trip72Pay')trip81ApplyField(t,'pay')},true)
function trip72Change(id,key,value){if(id!==detail)return;const el=document.getElementById(key==='adults'?'trip72Adults':key==='room'?'trip72Room':'trip72Pay');if(el){el.value=value;trip81ApplyField(el,key==='adults'?'a':key==='room'?'r':'pay')}}
function trip77InquiryText(o,s,context126=''){
 s=trip81Norm(s,o);const f=trip81Family(o,s),rawUrl=trip72Direct(o,s),at=window.SafirAttribution130?.inquiry(rawUrl,o.id)||{url:rawUrl,code:''},url=at.url,safe=x=>safePublicText100(x),fare=priceCaution95(o),hotel=safe(o.hotel),madina=safe(o.madina);
 const title=typeof durationCopy122==='function'?durationCopy122(safe(o.title)):safe(o.title);
 const known=x=>{const t=safe(x);return t&&!/^(?:غير (?:مذكور|محدد|معلن|معروف)|لم (?:يُذكر|يذكر|يعلن|يُعلن)|يحتاج تأكيد[ًا]*)$/.test(t)&&!/الشركة والمطار غير مذكورين|الطيران غير معلن|شركة الطيران غير مذكورة/.test(t)?t:''};
 const airport=known(o.airport),flight=known(o.flight),owned=isAslBrand105(o.company)&&!o.license,source=safe(o.sourceLabel),verified=share69Date(o.verified)||safe(o.verified),days=Number(o.days),extra=typeof context126==='function'?context126(o,s):context126;
 return ['السلام عليكم، عايز أستفسر عن العمرة دي.',travelDate116(o)+(Number.isInteger(days)&&days>0?' · '+(typeof daysLabel122==='function'?daysLabel122(days):days+' يومًا'):''),'البرنامج: '+title,owned?'التسويق والمتابعة: أصل المقام – سفير الحرمين؛ الشركة السياحية المنفذة لم يُذكر اسمها.':'الشركة المعلنة: '+safe(companyName(o)),'رقم البرنامج: '+((window.SafirProgramReference173?.display?.(o)||window.SafirProgramReference173?.label(o))||safe(o.id)),'كود الرحلة: '+safe(o.id),source?'مصدر العرض: '+source+(verified?' · آخر مراجعة: '+verified:''):'',[airport?'مطار السفر: '+airport:'',flight?'الطيران المعلن: '+flight:''].filter(Boolean).join(' | '),[hotel?'مكة: '+hotel:'',madina?'المدينة: '+madina:''].filter(Boolean).join(' | '),'التسكين: '+roomPriceLabel114(s.r).replace('سعر الفرد في ','')+' · '+trip81CountText(s),trip81AgeText(s),f.n!==null?roomPriceLabel114(s.r)+': '+priceDisplay106(o,s.r):'السعر المطلوب لهذا التسكين غير معلن.',...trip81CostLines(o,s),s.pay!=='ask'?'السداد المطلوب: '+trip72Pays[s.pay]+(s.pay==='installment'?' · '+installmentStatus72(o,s.r,s.a)+(o.installments!==true?'؛ استفسار فقط':''):''):'السداد: محتاج أعرف المتاح.',...(s.pay==='installment'?installmentLines137(o,s):[]),o.excluded?'غير مشمول حسب الإعلان: '+safe(o.excluded):'',fare,typeof extra==='string'&&extra.trim()?extra.trim():'','ممكن تأكيد السعر والتوفر والشروط قبل الحجز؟',at.code,url].filter(Boolean).join('\n')
}
function trip72Inquiry(id){if(window.safirRevisionPending50?.())return notice('فيه تحديث جديد. راجع السعر الحالي بعد تحديث الصفحة قبل المتابعة.');
 const o=activeBooking112(id);if(!o||!trip81CanAct(id))return notice('راجع بيانات المسافرين أولًا.');
 openBooking112(id,'','',true);
}
// Booking photo is prepared from the same reviewed public program selection. No private customer text in the JPEG.
let bookingAssetsPromise274=null;
function bookingAssets274(){
 if(bookingAssetsPromise274)return bookingAssetsPromise274;
 const logo=new Image;logo.src='/umrah-catalogue/web-r1/logowide.png';
 const logoReady=Promise.race([logo.decode().then(()=>logo),new Promise(ok=>setTimeout(()=>ok(null),1500))]).catch(()=>null);
 const fontsReady=Promise.race([document.fonts?.ready||Promise.resolve(),new Promise(ok=>setTimeout(ok,1500))]).catch(()=>{});
 bookingAssetsPromise274=Promise.all([safirOwnerPortrait220(),logoReady,fontsReady]).catch(e=>{bookingAssetsPromise274=null;throw e});
 return bookingAssetsPromise274;
}
function bookingImageCache274(b){
 const key=JSON.stringify([b.id,b.snapshot,b.selection]);
 if(b.imageCache274?.key===key)return b.imageCache274.promise;
 const draft={id:b.id,snapshot:b.snapshot,selection:b.selection?JSON.parse(JSON.stringify(b.selection)):null};
 const entry={key,promise:null};entry.promise=bookingImages126(draft).catch(e=>{if(b.imageCache274===entry)b.imageCache274=null;throw e});b.imageCache274=entry;return entry.promise;
}
function bookingWarmImage274(b){
 if(!b||!b.id||b.channel!=='wa')return;
 clearTimeout(b.imageWarm274);
 b.imageWarm274=setTimeout(()=>{
   if(booking112!==b||!b.selection||window.safirRevisionPending50?.()||Object.keys(b.review66?.bad||{}).length)return;
   const o=activeBooking112(b.id);if(!o||snapshot115(o)!==b.snapshot)return;
   bookingImageCache274(b).catch(()=>{});
 },180);
}
async function bookingImages126(b){
 const [portrait,logo]=await bookingAssets274();
 const o=b.id?activeBooking112(b.id):null;
 if(b.id&&(!o||!b.selection||b.snapshot!==snapshot115(o)))throw Error('selection');
 let lines=o?trip77InquiryText(o,b.selection).split('\n').filter(t=>t.trim()&&!/^https?:\/\//i.test(t)&&!/^السلام عليكم|^ممكن تأكيد السعر/.test(t)):['بطاقة استفسار إلى فريق سفير الحرمين','راجع نص الرسالة المرفقة وتفاصيل الاستفسار قبل الإرسال.','هذه بطاقة معلومات، وليست تأكيد حجز أو صورة فندق.'];
 if(!lines.length)throw Error('image');
 const probe=document.createElement('canvas'),g=probe.getContext('2d');if(!g)throw Error('canvas');
 const font=(n=29,bold=false)=>(bold?'bold ':'')+n+'px Shamel, Arial, sans-serif';
 g.font=font();const max=1040,rows=[];
 function wrap(t){
  let line='';const out=[];
  function push(w){let v=line?line+' '+w:w;if(g.measureText(v).width<=max){line=v;return}if(line){out.push(line);line=''}if(g.measureText(w).width<=max){line=w;return}for(const c of Array.from(w)){if(line&&g.measureText(line+c).width>max){out.push(line);line=''}line+=c}}
  String(t).split(/\s+/).filter(Boolean).forEach(push);if(line)out.push(line);return out
 }
 for(const line of lines)for(const row of wrap(line))rows.push({text:row,caution:/غير محسوبة|غير محتسبة|لم يُعلن|لسه مش معلن|تحتاج تأكيد|يحتاج تأكيد|قابل للتغيير|غير مشمول|غير معلن|ليس حجز|لا يشمل|غير موثق/.test(line),price:/^(?:سعر الفرد|إجمالي |التكلفة |تكلفة )/.test(line)});
 const chunks=[];for(let i=0;i<rows.length;i+=30)chunks.push(rows.slice(i,i+30));if(!chunks.length||chunks.length>3)throw Error('image size');
 const files=[];
 for(let i=0;i<chunks.length;i++){
  const c=document.createElement('canvas'),W=1200,H=250+chunks[i].length*42,scale=1.2;c.width=Math.round(W*scale);c.height=Math.round(H*scale);const x=c.getContext('2d');if(!x||typeof c.toBlob!=='function')throw Error('canvas');x.setTransform(scale,0,0,scale,0,0);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
  x.fillStyle='#fcfaf5';x.fillRect(0,0,W,H);x.strokeStyle='#ba9959';x.lineWidth=4;x.strokeRect(24,24,W-48,H-48);
  x.fillStyle='#292e33';x.fillRect(48,48,1104,116);x.direction='rtl';x.textAlign='right';x.textBaseline='middle';
  const line=(t,y,n=29,bold=false,color='#292e33')=>{x.font=font(n,bold);x.fillStyle=color;x.fillText(String(t),1110,y,1040)};
  x.font=font(34,true);x.fillStyle='#f2e4cb';x.fillText('سفير الحرمين · '+(o?'اختيار الرحلة الحالي':'بطاقة استفسار'),1110,85,700);x.font=font(24,false);x.fillStyle='#fff';x.fillText('بيانات معلنة للمراجعة · '+(i+1)+' / '+chunks.length,1110,132,700);safirPaintPortrait220(x,portrait,283,57,100);
  if(logo?.naturalWidth){const k=Math.min(180/logo.naturalWidth,85/logo.naturalHeight);x.fillStyle='#fff';x.fillRect(60,61,200,89);x.drawImage(logo,70,63+(85-logo.naturalHeight*k)/2,logo.naturalWidth*k,logo.naturalHeight*k)}
  chunks[i].forEach((r,j)=>line(r.text,198+j*42,29,r.price||r.caution,r.caution?'#87492f':r.price?'#795a2c':'#292e33'));
  line('رحلة تليق بمقامك · راجع التفاصيل والسعر والتوفر قبل الحجز',H-35,22,false,'#795a2c');
  const blob=await window.SafirImageQuality140.encode(c,Math.floor(900000/Math.max(2,chunks.length)),1/scale);
  const name='Safir-'+(o?o.id:'Inquiry')+'-'+(i+1)+'.jpg';files.push({blob,name,file:typeof File==='function'?new File([blob],name,{type:'image/jpeg'}):null})
 }
 return files
}
function bookingPhotoClear126(b){
 const p=b?.photo126;if(!p)return;
 b.photo126=null;for(const url of p.urls||[])URL.revokeObjectURL(url);p.widget?.remove();p.share?.remove();p.manual?.remove();
 if(p.review){p.review.disabled=false;p.review.textContent=p.review.dataset.optionalPhoto273?'أعد تجهيز صورة الاستفسار':'راجع الصورة والرسالة قبل واتساب'}
}
function bookingPhoto126(b,text,panel,status,ready,copy,review,preview){
 bookingPhotoClear126(b);
 const contact=businessContacts112.find(c=>c.international===b.number);if(!contact||!bookingCanonicalWA126(b,text))return;
 const p={urls:[],files:[],ready:false,manualAllowed:false,busy329:false,review};b.photo126=p;
 const widget=document.createElement('section');widget.className='bookingPhoto126';p.widget=widget;const title=document.createElement('h4');title.textContent='صورة الاختيار الحالي';const note=document.createElement('p');note.className='sub';note.setAttribute('role','status');note.textContent='بنجهز الصورة والرسالة للاختيار الحالي…';widget.append(title,note);panel.append(widget);
 review.disabled=true;review.textContent='جارٍ تجهيز الصورة…';if(copy){copy.hidden=true;copy.style.setProperty('display','none','important')}ready.removeAttribute('href');ready.hidden=true;ready.style.setProperty('display','none','important');
 const still=()=>booking112===b&&b.photo126===p&&!!bookingCanonicalWA126(b,text)&&!window.safirRevisionPending50?.();
 const manual=document.createElement('button');manual.type='button';manual.className='minor bookingPhotoManual126';manual.textContent='احفظ الصورة وانسخ الرسالة';manual.hidden=true;manual.style.display='none';p.manual=manual;
 const share=document.createElement('button');share.type='button';share.className='primary bookingWa126 bookingPhotoShare126';share.textContent='شارك الصورة والرسالة';share.hidden=true;share.style.display='none';p.share=share;
 const footer=ready.parentElement||panel;footer.insertBefore(share,ready);widget.append(manual);
 const show=e=>{e.hidden=false;e.style.removeProperty('display')};
 const target=contact.label+' · '+contact.phone;
 const enter329=()=>{if(!still()||!p.ready||p.busy329)return false;p.busy329=true;manual.disabled=share.disabled=true;return true};
 const leave329=()=>{p.busy329=false;if(still()){manual.disabled=share.disabled=false}};
 manual.addEventListener('click',async()=>{
  if(!enter329())return;try{
  let downloads=0;for(let i=0;i<p.files.length;i++){try{const a=document.createElement('a');a.href=p.urls[i];a.download=p.files[i].name;document.body.append(a);a.click();a.remove();downloads++}catch(_){}}
  let copied=false;try{await navigator.clipboard.writeText(text);copied=true}catch(_){if(still()){const details=preview.closest('details');if(details)details.open=true;preview.focus();preview.select()}}
  if(!still())return;
  if(!downloads){note.textContent='تعذر بدء حفظ الصورة. احفظها بالضغط المطوّل أو جرّب مرة تانية؛ اختار المسار النصي لو مش عايز ترفق الصورة.';return}p.manualAllowed=true;const href=bookingReadyWA112(b,text);if(!href)return;
  ready.href=href;ready.textContent='افتح واتساب مع '+contact.label+' وأرفق الصورة';share.hidden=true;share.style.display='none';widget.append(manual);manual.classList.remove('primary','bookingWa126');manual.classList.add('minor');show(ready);
  if(share69Desktop())photoShare116.desktopOptions(p.files.map(f=>f.file).filter(Boolean),text,still,widget,note,false);
  note.textContent=(downloads?'بدأ طلب حفظ الصورة؛ تأكد من حفظها على جهازك. ':'احفظ الصورة بالضغط المطوّل عليها. ')+(copied?'تم نسخ نص الرسالة. ':'انسخ النص المحدد يدويًا. ')+'واتساب لا يرفق الصورة تلقائيًا. أرفق الصورة قبل الضغط على إرسال إلى '+target+'. لم تُرسل أي رسالة.';
  }finally{leave329()}
 });
 share.addEventListener('click',async()=>{
  if(!enter329())return;
  try{try{
   if(p.native&&window.SafirNativePhoto44.pending?.()){note.textContent='لحظة… بنجهز نافذة مشاركة أندرويد.';return}if(p.native&&window.SafirNativePhoto44.launch(p.encoded,text,still,ok=>{if(still())note.textContent=ok?'الصورة والرسالة جاهزين لنافذة المشاركة. اختر '+target+'؛ لم نتحقق من الإرسال.':'تعذر تجهيز نافذة المشاركة. جرّب تاني أو احفظ الصورة وانسخ النص.'})){note.textContent='بنجهز نافذة مشاركة أندرويد…';return}
   if(p.web){await navigator.share({title:'سفير الحرمين',text,files:p.files.map(x=>x.file)});if(still())note.textContent='تم فتح المشاركة. اختار '+target+'؛ لم نتحقق من إرسال الرسالة.';return}
  }catch(e){if(!still())return;if(e?.name==='AbortError'){note.textContent='المشاركة اتلغت؛ لم تُرسل الرسالة.';return}}
  if(still())note.textContent='تعذرت المشاركة المباشرة. احفظ الصورة وانسخ الرسالة وأرفقها يدويًا لـ '+target+'.';
  }finally{leave329()}
 });
 Promise.resolve().then(()=>bookingImageCache274(b)).then(async files=>{
  if(!still()||!files?.length)return;p.files=files;
  for(const f of files){const u=URL.createObjectURL(f.blob);p.urls.push(u);const img=document.createElement('img');img.src=u;img.alt=b.id?'بطاقة الرحلة طبقًا للاختيار الحالي':'بطاقة معلومات للاستفسار';img.loading='eager';widget.insertBefore(img,manual)}
  try{p.web=!share69Native()&&!share69Desktop()&&files.every(f=>f.file)&&typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&navigator.canShare({title:'سفير الحرمين',text,files:files.map(f=>f.file)})}catch(_){p.web=false}
  if(b.id&&share69PhotoNative44()&&files.length<=3){try{p.encoded=await Promise.all(files.map(f=>window.SafirNativePhoto44.encode(f.blob)));p.native=p.encoded.length===files.length}catch(_){p.native=false}}
  if(!still())return;p.ready=true;review.disabled=false;review.hidden=true;review.style.setProperty('display','none','important');show(manual);if(p.web||p.native){share.textContent='شارك الصورة والرسالة · اختار '+contact.label;show(share)}else{manual.classList.remove('minor');manual.classList.add('primary','bookingWa126');manual.textContent='احفظ الصورة وانسخ رسالة '+contact.label;footer.insertBefore(manual,ready)}
  note.textContent='الصورة والرسالة جاهزين. '+(p.web||p.native?'في المشاركة اختار بنفسك '+target+'. ':'')+'أو احفظ الصورة وانسخ النص ثم افتح المحادثة وأرفقها يدويًا. لم تُرسل أي رسالة.';
  requestAnimationFrame(()=>{if(still()&&!b.fast137)widget.scrollIntoView({block:'start',behavior:'auto'})});
 }).catch(()=>{if(still()){review.disabled=false;review.hidden=false;review.style.removeProperty('display');review.textContent='أعد تجهيز الصورة والرسالة';note.textContent='تعذر تجهيز صورة الاختيار الحالي. ممكن تفتح واتساب بالنص فقط أو تعيد تجهيز الصورة. لم تُرسل أي رسالة.'}})
}

function trip72Review(){
 const b=booking112;if(!b||b.id||b.channel!=='wa')return;
 const sheet=document.querySelector('.bookingSheet112'),mount=sheet?.querySelector('.bookingPreview126')||sheet;if(!mount||mount.querySelector('.trip72Review'))return;
 const panel=document.createElement('section');panel.className='trip72Review';const status=document.createElement('p');status.className='sub';status.setAttribute('role','status');
 const review=document.createElement('button');review.type='button';review.className='full';review.textContent='راجع الرسالة قبل واتساب';review.dataset.reviewGeneric126='1';
 const text=document.createElement('textarea');text.readOnly=true;text.rows=5;text.setAttribute('aria-label','معاينة رسالة واتساب');text.hidden=true;text.style.display='none';
 const copy=document.createElement('button');copy.type='button';copy.textContent='نسخ تفاصيل الرسالة';copy.hidden=true;copy.style.display='none';status.textContent='راجع الرسالة قبل فتح واتساب. لم تُرسل تلقائيًا.';
 panel.append(status,review,text,copy);mount.append(panel);
 const actions=sheet?.querySelector('.bookingActions112'),proceed=actions?.querySelector('button.primary,a.bookingWaReady112'),ready=document.createElement('a');ready.className='primary bookingWaReady112 bookingWa126';ready.textContent='افتح واتساب مع '+(businessContacts112.find(c=>c.international===b.number)?.label||'فريق سفير');ready.hidden=true;ready.style.display='none';if(proceed)proceed.replaceWith(ready);else panel.append(ready);if(actions){review.classList.add('primary','bookingWa126');actions.prepend(review)}
 const textOnly=bookingTextAnchor186(b,actions||panel,()=>text.value);bookingClearReview126(b);
 review.addEventListener('click',()=>{if(!b.number){status.textContent='اختار رقم واتساب من فريقنا.';return}const msg=bookingPrefix69(b.text);bookingMarkReviewed126(b,msg);const href=bookingCanonicalWA126(b,msg);if(!href){status.textContent='تعذر تجهيز الرسالة؛ راجع الاختيار.';return}text.value=msg;text.hidden=false;text.style.removeProperty('display');trip81ResizePreview126(text);status.textContent='راجع الصورة والرسالة قبل المشاركة.';bookingTextAction186(b,textOnly,msg);bookingPhoto126(b,msg,panel,status,ready,copy,review,text)});
 copy.addEventListener('click',async()=>{if(!bookingReadyWA112(b,text.value))return;try{await navigator.clipboard.writeText(text.value);notice('تم نسخ الرسالة')}catch(_){text.focus();text.select();notice('حدد النص وانسخه يدويًا.')}});
 ready.addEventListener('click',e=>{if(booking112!==b||!bookingCustomWA112(ready))e.preventDefault()});


}


