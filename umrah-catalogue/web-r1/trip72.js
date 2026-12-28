/* Public trip share selection; URL is untrusted input, prices always resolved from current programme. */
'use strict';
const trip72States=new Map(),trip72Keys=['room','adults','quote','pay'];
function trip77Adults(n){return n===1?'بالغ واحد':n===2?'بالغان':n>=3&&n<=10?n+' بالغين':n+' بالغًا'}
const trip72Pays={ask:'استفسار عن السداد',cash:'كاش',installment:'تقسيط حسب المتاح'};
function trip72Int(v,min,max){return /^\d{1,3}$/.test(String(v??''))&&Number.isInteger(+v)&&+v>=min&&+v<=max?+v:null}
function trip72Quote(v){return /^\d{1,9}(?:\.\d{1,2})?$/.test(String(v??''))&&Number.isFinite(+v)&&+v>0?+v:null}
function trip72Price(o,r){const n=o?.prices?.[r];return typeof n==='number'&&Number.isFinite(n)&&n>0?n:null}
function trip72State(o){
 const old=trip72States.get(o.id);if(old)return old;
 const r=trip72Int(room,0,2)??0,a=trip72Int(persons,1,100)??[4,3,2][r];
 return {r,a,pay:'ask',quote:null,fromLink:false};
}
function trip72Read(id,p){
 const o=activeBooking112(id);if(!o)return;
 const val=k=>p.getAll(k).length===1?p.get(k):null;
 const r=trip72Int(val('room'),0,2)??0,a=trip72Int(val('adults'),1,100)??[4,3,2][r],pay=Object.hasOwn(trip72Pays,val('pay'))?val('pay'):'ask';
 if(trip72Keys.some(k=>p.has(k))){const st={r,a,pay,quote:trip72Quote(val('quote')),fromLink:true};trip72States.set(id,st);room=r;persons=a;}
}
function trip72Canonical(u,o){
 for(const k of trip72Keys)u.searchParams.delete(k);
 const s=trip72States.get(o.id);if(!s)return;
 u.searchParams.set('room',String(s.r));u.searchParams.set('adults',String(s.a));if(s.quote!==null)u.searchParams.set('quote',String(s.quote));if(s.pay!=='ask')u.searchParams.set('pay',s.pay)
}
function trip72Params(o,s,u){u.searchParams.set('room',String(s.r));u.searchParams.set('adults',String(s.a));const price=trip72Price(o,s.r);if(price!==null)u.searchParams.set('quote',String(price));if(s.pay!=='ask')u.searchParams.set('pay',s.pay);return u.href}
function trip72Direct(o,s=trip72State(o)){const raw=publicTripURL49(o);return raw?trip72Params(o,s,new URL(raw)):''}
function trip72Share(o,s=trip72State(o)){const raw=share69IDS.has(o.id)?share69Base+'trip/'+encodeURIComponent(o.id)+'/':publicTripURL49(o);return raw?trip72Params(o,s,new URL(raw)):''}
function trip72PriceMarkup(o,s){
 const n=trip72Price(o,s.r),changed=s.fromLink&&s.quote!==null&&s.quote!==n,partial=partialCost106(o);
 return '<div id="trip72Price" class="trip72Price" aria-live="polite"><b>سعر الفرد الحالي · '+esc(rooms[s.r])+'</b><strong>'+esc(n!==null?(o.estimateOnly106?'يبدأ من ':'')+fmt(n):'غير معلن للتسكين ده')+'</strong>'+(n!==null?'<span>'+esc(partial?'إجمالي سعري للبنود المعلنة فقط (مش تكلفة كاملة)':'إجمالي أسعار البالغين المعلنة')+' · '+trip77Adults(s.a)+': <b>'+esc(fmt(n*s.a))+'</b></span>':'')+(changed?'<p class="notice">السعر المذكور في الرابط لا يطابق السعر المعلن حاليًا. نعتمد السعر الحالي أعلاه، والسعر النهائي حسب وقت الحجز.</p>':'')+(partial?'<small>'+esc(incompletePriceLabel106(o))+'</small>':'')+'</div>'
}
function trip72Panel(o){
 const s=trip72State(o);
 return '<section class="card trip72Panel" aria-label="اختيار التسكين والمسافرين"><h3>اختار التسكين وعدد المسافرين</h3><div class="trip72Fields"><label>نوع الغرفة<select id="trip72Room" aria-label="نوع الغرفة" onchange="trip72Change(\''+esc(o.id)+'\',\'room\',this.value)">'+rooms.map((v,i)=>'<option value="'+i+'" '+(s.r===i?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label><label>عدد البالغين<input id="trip72Adults" aria-label="عدد البالغين" type="number" min="1" max="100" step="1" inputmode="numeric" value="'+s.a+'" onchange="trip72Change(\''+esc(o.id)+'\',\'adults\',this.value)"></label><label>طريقة السداد المطلوبة<select id="trip72Pay" aria-label="طريقة السداد المطلوبة" onchange="trip72Change(\''+esc(o.id)+'\',\'pay\',this.value)">'+Object.entries(trip72Pays).map(([k,v])=>'<option value="'+k+'" '+(s.pay===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label></div>'+trip72PriceMarkup(o,s)+'<small>العدد هنا للبالغين؛ أسعار الأطفال والرضّع حسب الإعلان. طريقة السداد اختيار للاستفسار وليست موافقة على التقسيط.</small></section>'
}
function trip72Change(id,key,value){
 const o=activeBooking112(id);if(!o||active!=='details'||detail!==id)return;
 const s={...trip72State(o)};
 if(key==='room'){const r=trip72Int(value,0,2);if(r===null)return;if(s.a===[4,3,2][s.r])s.a=[4,3,2][r];s.r=r}
 else if(key==='adults'){const a=trip72Int(value,1,100);if(a===null){$('trip72Adults').value=s.a;return notice('اختار عدد صحيح من 1 إلى 100')}s.a=a}
 else if(key==='pay'){if(!Object.hasOwn(trip72Pays,value))return;s.pay=value}else return;
 s.quote=trip72Price(o,s.r);s.fromLink=false;trip72States.set(id,s);room=s.r;persons=s.a;
 const u=new URL(location.href);if(u.searchParams.get('trip')===id){trip72Canonical(u,o);history.replaceState(history.state,'',u.href)}
 if(key==='room'){render();$('trip72Room')?.focus({preventScroll:true})}
 else {const target=$('trip72Price');if(target)target.outerHTML=trip72PriceMarkup(o,s)}
 if(typeof share69Prepare==='function')share69Prepare();
}
function trip77InquiryText(o,s,children=0,infants=0){
 const n=trip72Price(o,s.r),url=trip72Direct(o,s),date=share69Date(o.start)||safePublicText100(o.period||''),hotel=safePublicText100(o.hotel||''),madina=safePublicText100(o.madina||'');
 const fare=partialFlight105(o)?'الطيران غير شامل.':airfareUnclear106(o)||o.estimateOnly106?'':Number.isFinite(o.airfareBasisEGP)&&o.airfareBasisEGP>0?'الطيران محسوب على '+fmt(o.airfareBasisEGP)+'؛ فرق السعر حسب التأكيد.':'';
 return ['السلام عليكم، عايز أستفسر عن العمرة دي.',[date,o.days?o.days+' يوم':''].filter(Boolean).join(' · '),[hotel?'مكة: '+hotel:'',madina?'المدينة: '+madina:''].filter(Boolean).join(' | '),rooms[s.r]+' · '+trip77Adults(s.a)+(children?' · '+children+' طفل':'')+(infants?' · '+infants+' رضيع':''),n!==null?'الفرد: '+fmt(n)+' · '+(partialCost106(o)?'إجمالي الخدمات المعلنة: ':'الإجمالي للبالغين: ')+fmt(n*s.a):'السعر حسب التسكين يحتاج مراجعة.',s.pay!=='ask'?'السداد المطلوب: '+trip72Pays[s.pay]:'السداد: محتاج أعرف المتاح.',fare,'ممكن تأكيد السعر والتوفر؟',url].filter(Boolean).join('\n')
}
function trip72Inquiry(id){
 const o=activeBooking112(id);if(!o)return notice('العرض غير متاح حاليًا');
 const s=trip72State(o),msg=trip77InquiryText(o,s);
 openBooking112(id,msg);const office=businessContacts112.find(x=>x.international==='+201155011636');if(!booking112||!office)return;booking112.channel='wa';booking112.number=office.international;booking112.trip72=true;booking112.room=s.r;drawBooking112()
}
function trip72Review(){
 if(!booking112?.trip72)return;
 const sheet=document.querySelector('.bookingSheet112'),b=booking112;if(!sheet||sheet.querySelector('.trip72Review'))return;
 const box=document.createElement('details');box.className='trip72Review';box.open=true;const sum=document.createElement('summary');sum.textContent='راجع رسالة الاستفسار قبل واتساب';const t=document.createElement('textarea');t.readOnly=true;t.rows=3;t.value=b.text;t.setAttribute('aria-label','رسالة الاستفسار الجاهزة');box.append(sum,t);
 const copy=document.createElement('button');copy.type='button';copy.textContent='نسخ تفاصيل الرسالة';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(t.value);notice('تم نسخ الرسالة')}catch(_){t.focus();t.select();notice('حدد النص وانسخه يدويًا.')}});box.append(copy);const choices=sheet.querySelector('fieldset'),actions=sheet.querySelector('.bookingActions112');sheet.insertBefore(box,choices||actions||sheet.lastElementChild);if(actions)sheet.insertBefore(actions,box)
}
