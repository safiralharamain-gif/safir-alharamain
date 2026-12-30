/* Public, device-only opt-in watch. No account data, messages, push, or backend writes. */
(()=>{'use strict';
const D=document,K='safir-public-program-watch134-v1',ID=/^[A-Za-z0-9_-]{1,120}$/,SEASONS=['رجب','شعبان','رمضان','العشر الأواخر','شوال'],AIRPORTS=['برج العرب','القاهرة'],MAX=30;
const fresh=()=>window.SafirControl81?.fresh()===true&&!window.safirRevisionPending50?.()&&!viewLocal;
const number=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max?v:null;
const id=x=>typeof x==='string'&&ID.test(x);
const el=(t,text='',cls='')=>{const n=D.createElement(t);if(text)n.textContent=text;if(cls)n.className=cls;return n};
const btn=(text,fn,cls='minor')=>{const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b};
const amount=v=>typeof v==='number'&&Number.isFinite(v)&&v>0&&v<=1e8?v:null;
const keyOf=w=>'p:'+w.offer+':'+w.r;
function cleanCriterion(v){const r=number(v?.r,0,2);return r!==null&&v?.kind==='price'&&id(v.offer)?{kind:'price',offer:v.offer,r}:null}
function cleanPoint(v){return {n:amount(v?.n),b:typeof v?.b==='string'&&/^[a-f0-9]{8}$/.test(v.b)?v.b:''}}
function clean(v){if(!v||v.v!==1||!Array.isArray(v.watches))return{v:1,watches:[]};const out=[],seen=new Set;
 for(const x of v.watches.slice(0,MAX*2)){const c=cleanCriterion(x);if(!c||seen.has(keyOf(c)))continue;seen.add(keyOf(c));const w={...c,baseline:cleanPoint(x.baseline),seen:Array.isArray(x.seen)?[...new Set(x.seen.filter(id))].slice(-1200):[],alerts:[]};
  for(const a of Array.isArray(x.alerts)?x.alerts.slice(0,100):[]){if(!id(a?.id)||w.alerts.some(y=>y.id===a.id))continue;const from=amount(a.from),to=amount(a.to),b=typeof a.b==='string'&&/^[a-f0-9]{8}$/.test(a.b)?a.b:'';
   if(c.kind==='price'&&a.id===c.offer&&from!==null&&to!==null&&from>to&&b)w.alerts.push({id:a.id,from,to,b});}
  out.push(w);if(out.length>=MAX)break
 }return{v:1,watches:out}}
function read(){try{const raw=localStorage.getItem(K);if(!raw)return{v:1,watches:[]};if(raw.length>1000000)return null;return clean(JSON.parse(raw))}catch(_){return null}}
function write(v){try{const raw=JSON.stringify(v);if(raw.length>1000000)return false;localStorage.setItem(K,raw);return localStorage.getItem(K)===raw}catch(_){return false}}
function airportOf(o){try{const v=airportChoice77(o.airport);return AIRPORTS.includes(v)?v:''}catch(_){return''}}
function seasonOf(o){return SEASONS.includes(o.season)?o.season:''}
function point(o,r){if(!o||!eligiblePrice95(o,r))return{n:null,b:''};const n=amount(trip72Price(o,r));if(n===null)return{n:null,b:''};const s=JSON.stringify([o.id,o.start,o.returnDate||o.end,DurationPrice119.duration(o),o.hotel,o.madina,o.company,o.license,o.airport,o.flight,o.first,o.bundled,o.currency||'EGP']);let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return{n,b:(h>>>0).toString(16).padStart(8,'0')}}
let persistedPriceEvents=new Set(),marketAlerts=0;
function scan(rows){persistedPriceEvents=new Set();marketAlerts=0;if(!fresh()||!Array.isArray(rows))return;try{const M=window.UmrahMarket117;if(M?.readState(marketOpts117().storage).state.watches.length)marketAlerts=M.scan(marketOpts117()).alerts.length}catch(_){}const st=read();if(!st||!st.watches.length)return;
 const map=new Map(rows.map(o=>[o.id,o])),before=JSON.stringify(st),newEvents=[];
 for(const w of st.watches){
  if(w.kind==='price'){
   const current=point(map.get(w.offer),w.r),old=w.baseline;
   // Losing comparability, expiry, price increase or a changed programme basis invalidates the old lower-price notice.
   if(current.n!==null&&old.n!==null&&current.b===old.b&&current.n<old.n){w.alerts=[{id:w.offer,from:old.n,to:current.n,b:current.b}];newEvents.push([w.offer,w.r,old.n,current.n].join('|'))}
   else w.alerts=w.alerts.filter(a=>current.n!==null&&a.to===current.n&&a.b===current.b);
   w.baseline=current;
  }
 }
 if(JSON.stringify(st)!==before&&write(st))persistedPriceEvents=new Set(newEvents)
}
function coversPrice(offer,r,a,b){return a?.status==='complete'&&b?.status==='complete'&&persistedPriceEvents.has([offer,r,a.n,b.n].join('|'))}
function seed(c,rows){return{...c,baseline:point(rows.find(o=>o.id===c.offer),c.r),seen:[],alerts:[]}}
function toggle(criteria){
 if(!fresh())return notice('راجع الاتصال وتحديث البيانات قبل حفظ المتابعة.');
 const c=cleanCriterion(criteria),st=read();if(!c)return notice('راجع البرنامج والتسكين.');if(!st)return notice('الحفظ المحلي غير متاح على الجهاز.');
 const k=keyOf(c),existing=st.watches.find(x=>keyOf(x)===k);if(existing){st.watches=st.watches.filter(x=>keyOf(x)!==k);if(!write(st))return notice('لم يتم إلغاء المتابعة؛ تعذر الحفظ المحلي.');notice('تم إلغاء المتابعة المحلية.');mount();return}
 if(st.watches.length>=MAX)return notice('وصلت إلى حد المتابعات المحلية. احذف متابعة أولًا.');
 const rows=data();if(c.kind==='price'&&!rows.some(o=>o.id===c.offer))return notice('البرنامج لم يعد متاحًا حاليًا.');
 st.watches.push(seed(c,rows));if(!write(st))return notice('لم يتم حفظ المتابعة؛ إعدادات الجهاز لا تسمح.');
 notice('تم حفظ المتابعة على هذا الجهاز. لن نرسل إشعارًا أو رسالة تلقائيًا.');mount()
}
function remove(k){const st=read();if(!st)return notice('الحفظ المحلي غير متاح.');const next=st.watches.filter(w=>keyOf(w)!==k);if(next.length===st.watches.length)return;st.watches=next;if(!write(st))return notice('لم يتم إلغاء المتابعة.');notice('تم إلغاء المتابعة على الجهاز.');mount()}
function dismiss(k,i){const st=read();if(!st)return;const w=st.watches.find(x=>keyOf(x)===k);if(!w)return;w.alerts=w.alerts.filter(a=>a.id!==i);if(write(st))mount();else notice('لم يتم تحديث المتابعة المحلية.')}
function listAlerts(st,rows){if(!fresh())return[];const map=new Map(rows.map(o=>[o.id,o])),out=[],seen=new Set;for(const w of st.watches)for(const a of w.alerts){const o=map.get(a.id);if(!o)continue;const p=point(o,w.r);if(p.n!==a.to||p.b!==a.b)continue;
 const k=[w.kind,a.id,w.r].join(':');if(seen.has(k))continue;seen.add(k);out.push({w,a,o})}return out}
function openCurrent(o,r){if(!fresh()||!activeBooking112(o.id))return notice('راجع حالة البرنامج الحالية أولًا.');const prior=trip72States.get(o.id);trip72States.set(o.id,trip81Norm({...prior,r,a:prior?.a??1,pay:prior?.pay??'ask',quote:null,fromLink:false}));go('details',o.id)}
const explanation='متابعة على الجهاز ده فقط، بتظهر داخل سفير بعد فتحه والتحقق من أحدث البيانات. مفيش إشعار خارجي أو رسائل تلقائية، ومفيش تأكيد حجز.';
function label(w){return 'انخفاض سعر الفرد · '+rooms[w.r]}
function summary(st,rows){const box=el('section','','card watch134List');box.append(el('h3','متابعاتي على هذا الجهاز'),el('p',explanation,'sub'));
 if(!st){box.append(el('p','الحفظ المحلي غير متاح.','notice'));return box}
 box.append(btn('تابع البرامج المطابقة لشروطك في صياد الفرص'+(fresh()&&marketAlerts?' · '+marketAlerts+' تحديث':''),()=>go('market117Page'),'minor'));if(!st.watches.length){box.append(el('p','من تفاصيل أي برنامج تقدر تحفظ تنبيه انخفاض سعره.','sub'));return box}
 if(!fresh())box.append(el('p','البيانات الحالية غير متحققة؛ لا نعرض تنبيه سعر أو توفر قديمًا.','notice'));
 const alerts=listAlerts(st,rows);if(alerts.length){box.append(el('h4','تحديثات جديدة حسب البيانات الحالية'));for(const {w,a,o} of alerts){const n=el('div','','watch134Row');n.append(el('b',w.kind==='price'?'انخفض السعر المعلن لنفس التسكين وأساس التكلفة':'برنامج جديد مطابق للشروط المحفوظة'),el('p',o.title+' · '+companyName(o)),el('p',w.kind==='price'?fmt(a.from)+' ← '+fmt(a.to)+' · '+rooms[w.r]:priceDisplay106(o,w.r)+' · '+rooms[w.r]));const caution=priceCaution95(o);if(caution)n.append(el('small',caution));n.append(btn('شوف التفاصيل الحالية',()=>openCurrent(o,w.r),'primary'),btn('تمت المراجعة',()=>dismiss(keyOf(w),a.id)));box.append(n)}}else if(fresh())box.append(el('p','مفيش تحديثات جديدة بعد التحقق.','sub'));
 const map=new Map(rows.map(o=>[o.id,o]));for(const w of st.watches){const n=el('div','','watch134Row');n.append(el('b',label(w)));if(w.kind==='price'){n.append(el('p',map.get(w.offer)?.title||'البرنامج رقم '+w.offer));const p=fresh()?point(map.get(w.offer),w.r):{n:null};n.append(el('small',p.n!==null?'السعر المعلن الحالي: '+fmt(p.n):'لن يظهر تنبيه انخفاض قبل التحقق من سعر قابل للمقارنة.'))}n.append(btn('إلغاء المتابعة',()=>remove(keyOf(w))));box.append(n)}return box}
function field(label,control){const l=el('label',label);control.setAttribute('aria-label',label);l.append(control);return l}
function select(options,value){const s=el('select');for(const [v,t] of options){const x=new Option(t,String(v));s.add(x)}s.value=String(value??'');return s}
function similarDialog(seedValue){if(!fresh())return notice('راجع الاتصال وتحديث البيانات قبل حفظ المتابعة.');const M=window.UmrahMarket117;if(!M)return notice('صياد الفرص غير متاح الآن.');
 const d=el('dialog','','watch134Dialog card');d.setAttribute('aria-label','حفظ شروط متابعة برنامج مشابه');const h=el('h3','بلغني عند ظهور برنامج مطابق للشروط'),p=el('p',explanation,'sub');const r=select(rooms.map((x,i)=>[i,x]),seedValue.r),a=select([['','اختار المطار'],...['برج العرب','القاهرة','الأقصر','أسوان','الغردقة','شرم الشيخ','سوهاج','أسيوط','سفنكس'].map(x=>[x,x])],seedValue.airport),s=select([['','اختار الموسم'],...M.SEASONS.map(x=>[x,x])],seedValue.season),b=el('input'),days=el('input');b.type=days.type='number';b.min=days.min='1';b.max='100000000';days.max='99';b.step=days.step='1';b.value=seedValue.budget??'';days.value=seedValue.days??'';b.inputMode=days.inputMode='numeric';const status=el('p','','notice');status.setAttribute('role','status');
 d.append(h,p,el('small','سنحفظ الشروط المحددة هنا في صياد الفرص الموجود بالفعل، مش كل فلاتر البحث. لازم تختار موسمًا ومطارًا ومدة وميزانية للفرد؛ السعر الناقص لا يُعتبر مطابقًا.'),field('التسكين',r),field('المطار',a),field('الموسم',s),field('أقصى ميزانية للفرد',b),field('المدة بالأيام',days),status);
 const close=()=>{try{d.close()}catch(_){}d.remove()};d.append(btn('احفظ المتابعة المحلية',()=>{if(!fresh()){status.textContent='لم يتم التحقق من أحدث البيانات؛ لم تحفظ المتابعة.';return}const c={room:Number(r.value),currency:'EGP',season:s.value,airport:a.value,days:Number(days.value),budget:Number(b.value),from:'',to:'',paused:false};if(!a.value||!s.value||!number(c.days,1,99)||!number(c.budget,1,1e8)){status.textContent='حدد الموسم والمطار والمدة والميزانية بأرقام صحيحة.';return}if(!M.changeWatch(marketOpts117(),c)){status.textContent='تعذر حفظ المتابعة؛ راجع الحفظ المحلي أو عدد المعايير.';return}close();notice('تم حفظ معيار المتابعة على هذا الجهاز؛ الموجود حاليًا ليس تنبيهًا جديدًا.');mount()},'primary'),btn('إغلاق',close));d.addEventListener('cancel',e=>{e.preventDefault();close()});D.body.append(d);try{d.showModal()}catch(_){d.setAttribute('open','')}}
function fromFilter(f){return {r:number(f?.room,0,2)??0,airport:window.UmrahMarket117?.airportOf(f?.airport)||'',season:window.UmrahMarket117?.SEASONS.includes(f?.season)?f.season:'',budget:f?.budget!==''?number(Number(f?.budget),1,1e8):null,days:f?.min&&f.min===f.max?number(Number(f.min),1,99):null}}
function openMatch(){if(!matchSubmitted)return;similarDialog({r:matchPrefs.room,airport:matchPrefs.airport,season:matchPrefs.season,budget:matchPrefs.basis==='person'?matchPrefs.budget:null,days:null})}
function openAdvisor(p){similarDialog({r:p.room,airport:p.airport==='borg'?'برج العرب':p.airport==='cairo'?'القاهرة':'',season:p.season,budget:p.basis==='person'&&p.budget!==''?number(Number(p.budget),1,1e8):null,days:p.duration||null})}
function mountEmpty(){if(!['home','liveResults82'].includes(active))return;const host=active==='home'?$('results'):$('page'),empty=host?.querySelector('.card.empty');if(!empty||empty.querySelector('.watch134Zero'))return;if(active==='liveResults82'&&!liveResultsState82)return;
 const box=el('div','','watch134Zero');box.append(btn('بلغني عند ظهور برنامج مشابه',()=>similarDialog(fromFilter(active==='liveResults82'?liveResultsState82:captureFilter82())),'minor full'));box.append(el('small','متابعة محلية على جهازك، عند فتح سفير فقط.','sub'));empty.append(box)}
function mount(){if(typeof active!=='string'||!$('page'))return;D.querySelectorAll('#page .watch134Detail,#page .watch134List,#page .watch134Home').forEach(e=>e.remove());const st=read(),rows=typeof data==='function'?data():[];
 if(active==='details'){const o=activeBooking112(detail),panel=$('page').querySelector('.trip72Panel');if(o&&panel){const box=el('section','','card watch134Detail'),r=trip72State(o).r,c={kind:'price',offer:o.id,r},on=!!st?.watches.some(w=>keyOf(w)===keyOf(c));box.append(el('h3','تابع السعر والبرامج المشابهة'),el('p',explanation,'sub'));const a=btn(on?'إلغاء تنبيه انخفاض السعر ('+rooms[r]+')':'بلغني عند انخفاض السعر ('+rooms[r]+')',()=>toggle(c),on?'accent':'minor');a.setAttribute('aria-pressed',String(on));a.disabled=!fresh()||!st;box.append(a);if(point(o,r).n===null)box.append(el('small','لن نعتبر السعر المتغير أو غير المكتمل انخفاضًا مؤكدًا.','sub'));const p=point(o,r);box.append(btn('بلغني عند ظهور برنامج مشابه',()=>similarDialog({r,airport:window.UmrahMarket117?.airportOf(o.airport)||'',season:window.UmrahMarket117?.seasonOf(o)||'',budget:p.n,days:DurationPrice119.duration(o)||null})));panel.after(box)}}
 if(active==='fav')$('page').prepend(summary(st,rows));
 if(active==='home'&&st&&fresh()){const count=listAlerts(st,rows).length+marketAlerts;if(count){const n=el('div','','card watch134Home');n.append(el('b','فيه '+count+' تحديث للمتابعات المحلية'),btn('راجع المتابعات',()=>go('fav'),'minor'));$('page').prepend(n)}}mountEmpty();window.dispatchEvent(new Event('safir-bell-refresh206'))
}
D.addEventListener('change',e=>{if(e.target?.id==='trip72Room')queueMicrotask(mount)},true);
window.addEventListener('storage',e=>{if(e.key===K||e.key===null)mount()});
/* R206 read-only notification presentation over the existing validated watch engine.
 * No new watch records, no account identifiers or external notifications. */
function bellSnapshot206(){
 if(!fresh())return [];
 const st=read(),rs=typeof data==='function'?data():[],out=[],seen=new Set();
 if(st)for(const {w,a,o} of listAlerts(st,rs)){const key='price:'+a.id+':'+w.r+':'+a.from+':'+a.to+':'+a.b;seen.add(a.id+':'+w.r);out.push({key,id:o.id,room:w.r,title:String(o.title||''),kind:'price',from:a.from,to:a.to,roomLabel:rooms[w.r],currency:String(o.currency||'EGP')})}
 try{
   const M=window.UmrahMarket117,opts=marketOpts117();if(!M?.readState(opts.storage).state.watches.length)return out;
   for(const a of M.scan(opts).alerts){const o=a.offer;if(!id(o.id)||seen.has(o.id+':'+o.room)||!activeBooking112(o.id))continue;out.push({key:'match:'+a.watchId+':'+o.id+':'+o.room+':'+(a.from??'new')+':'+o.price,id:o.id,room:o.room,title:o.title,kind:a.from==null?'match':'price',from:a.from,to:o.price,roomLabel:rooms[o.room],currency:o.currency})}
 }catch(_){}
 return out.slice(0,100)
}
function openBellOffer206(idValue,r){const o=activeBooking112(idValue);if(o&&Number.isInteger(r)&&r>=0&&r<=2)openCurrent(o,r);else if(o&&fresh())go('details',idValue)}
window.SafirWatch134=Object.freeze({scan(rows){const r=scan(rows);window.dispatchEvent(new Event('safir-bell-refresh206'));return r},mount,mountEmpty,coversPrice,openMatch,openAdvisor,bellSnapshot206,openBellOffer206});
})();
