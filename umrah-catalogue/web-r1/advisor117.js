// Match only published active offers; no inference from absent fields.
const advisor117=(()=>{
const blank=()=>({party:'أسرة',adults:2,room:2,kids:0,babies:0,budget:'',basis:'person',season:'',from:'',to:'',airport:'',priority:'price',duration:0,mobility:false,airportMode:'required',dateMode:'required',ca:[],cb:[],ia:[],install:false,hotel:'',company:'',destination:'',all:false});
let p=blank(),step=0,draft=null,touched=false,sentence='',readback=null;
const clean=s=>String(s??'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\u064b-\u065f]/g,'').trim();
const date=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const pos=n=>Number.isFinite(n)&&n>0;
const airportOf=o=>{let s=clean(o.airport);return ['برج العرب','مطار برج العرب'].includes(s)?'borg':['القاهره','مطار القاهره'].includes(s)?'cairo':''};
const costReview=(o,partial)=>partial(o)||(/الشركة والمطار غير مذكورين/.test(String(o.flight||''))&&!/تذكرة الطيران|يشمل الطيران|شامل الطيران/.test(String(o.included||'')));
const seasons=['رجب','شعبان','رمضان','رمضان كامل','العشر الأواخر','شوال'];
const priorities180=Object.freeze({price:'الأوفر لنفس المدة',short:'مدة أقصر',early:'أقرب ميعاد سفر',near:'أقرب مسافة معروفة',hotel:'أعلى نجوم رسميًا للفندقين',senior:'فنادق فيها تجهيزات لسهولة الحركة حسب الإعلان',direct:'طيران مباشر حسب الإعلان',family:'فنادق فيها غرف عائلية حسب الإعلان'});
function hotelEvidence180(o){
 const records=window.HotelSearch135?.records?.(o)||[],facts=window.SafirHotelMedia115?.officialFacts143||{};
 const exact=city=>{const all=records.filter(h=>h.city===city);return all.length===1&&!all[0].conditional&&!all[0].group?facts[all[0].identity]:null};
 return [exact('hotel'),exact('madina')];
}
function rating180(f){
 if(!f||!/^السجل السعودي · ترخيص \d+/.test(f.source||''))return null;
 const row=f.rows?.find(r=>r.startsWith('التصنيف الرسمي:'))||'',m=row.match(/^التصنيف الرسمي: ([345]) نجوم/);
 return m?+m[1]:/^التصنيف الرسمي: نجمتان/.test(row)?2:/^التصنيف الرسمي: نجمة واحدة/.test(row)?1:null;
}
function starsLabel180(n){return n===1?'نجمة واحدة':n===2?'نجمتان':n+' نجوم'}
function priorityEvidence180(o,key){
 if(!['hotel','senior','direct','family'].includes(key))return {score:0,text:''};
 if(key==='direct'){const f=clean(o.flight);return /(?:^|[^ء-ي])مباشر(?:ه|ا)?(?:[^ء-ي]|$)/.test(f)&&!/غير مباشر|ليس مباشر|بدون تاكيد/.test(f)?{score:1,text:'الطيران المباشر مذكور في الإعلان؛ راجع اتجاه الرحلة والتفاصيل.'}:null}
 const pair=hotelEvidence180(o);
 if(key==='hotel'){const ratings=pair.map(rating180);return ratings.every(Number.isInteger)?{score:Math.min(...ratings),text:'التصنيف الرسمي: مكة '+starsLabel180(ratings[0])+' · المدينة '+starsLabel180(ratings[1])+'؛ لا يعني ضمان الغرفة.'}:null}
 const both=regex=>pair.every(f=>f&&Array.isArray(f.rows)&&f.rows.some(r=>regex.test(r)&&!/(?:غير مهيأ|تحتاج تأكيد التفصيل|غير مؤكدة)/.test(r)));
 if(key==='senior')return both(/(?:غرف|مرافق|مدخل|حمامات) مهيأ|كراس[ىيٍ] متحركة|إتاحة للكراسي/)?{score:1,text:'الفندقين يعلنان تجهيزات إتاحة؛ الغرفة المهيأة والنقل ومسار المشي تحتاج تأكيدًا.'}:null;
 return both(/غرف عائلية|أجنحة عائلية|غرف وأجنحة عائلية/)?{score:1,text:'الفندقين يعلنان غرفًا عائلية؛ التسكين معًا والتوفر يحتاجان تأكيدًا.'}:null;
}
function validate(x){
 if(!['فرد','أسرة','أصدقاء','مجموعة'].includes(x.party)||![x.adults,x.kids,x.babies].every((n,i)=>Number.isInteger(n)&&n>=(i===0?1:0)&&n<=50)||x.adults+x.kids+x.babies>100||![0,1,2].includes(x.room))return 'راجع أعداد المسافرين والتسكين.';
 if(!validRoom139(x.room,x.adults))return trip72Occupancy114({r:x.room,a:x.adults});
 if(x.duration!==undefined&&(!Number.isInteger(x.duration)||x.duration<0||x.duration>365))return 'راجع مدة الرحلة.';if(!['person','total'].includes(x.basis)||x.budget!==''&&(!Number.isSafeInteger(+x.budget)||!pos(+x.budget)||+x.budget>100000000))return 'اكتب ميزانية صحيحة بالجنيه.';
 if(x.from&&!date(x.from)||x.to&&!date(x.to)||x.from&&x.to&&x.from>x.to)return 'راجع تاريخ بداية ونهاية السفر.';
 if(x.season&&!seasons.includes(x.season)||!['','borg','cairo'].includes(x.airport)||x.airportMode!==undefined&&!['required','preferred'].includes(x.airportMode)||x.dateMode!==undefined&&!['required','preferred'].includes(x.dateMode)||!Object.prototype.hasOwnProperty.call(priorities180,x.priority))return 'راجع اختياراتك.';
 return '';
}
const near=o=>{ // Only a structured advertised distance; never infer it from a hotel's name or neighbourhood.
 let s=clean(o.distance);let m=s.match(/^(\d+(?:\.\d+)?)\s*(متر|م|km|كيلومتر|كم|m)$/i);if(!m)return null;let n=+m[1]*(/^(كم|كيلومتر|km)$/i.test(m[2])?1000:1);return pos(n)?n:null;
};
// Resolve family cost only through the existing trip calculator. Never infer age/bed bands.
function selectionFor236(o,x){return trip81Norm({r:x.room,a:x.adults,c:x.kids,i:x.babies,ca:x.ca,cb:x.cb,ia:x.ia,pay:x.install?'installment':'ask',quote:trip72Price(o,x.room),fromLink:false,privateAdvisor:true})}
function household236(o,x){const per=trip72Price(o,x.room);if(x.kids>20||x.babies>20)return {per,total:null,known:per*x.adults,pending:x.kids+x.babies};const f=trip81Family(o,selectionFor236(o,x));return {per,total:f.total,known:(f.adult??0)+f.minor,pending:f.pending}}
function match(rows,x,opts={}){
 const error=validate(x);if(error)return {error,matches:[],count:0};
 const partial=opts.partial||(()=>false),eligible=opts.eligible||(()=>true),hidden=opts.hidden||(()=>false);
 let a=[],alternatives=[];
 for(const o of rows||[]){
  if(!o||!eligible(o)||hidden(o)||!pos(o.prices?.[x.room])||DurationPrice119.currency(o)!=='EGP')continue;
  const review=costReview(o,partial)||!eligiblePrice95(o,x.room),why=[];if(review)why.push(priceCaution95(o)||'لا تتوافر مدة وأساس تكلفة صالحان للمقارنة السعرية.');
  const cost=household236(o,x),{per,total,known,pending}=cost,d=near(o);if(!pos(per)||!pos(known))continue;
  if(pending||total===null){why.push('تكلفة '+(pending||x.kids+x.babies)+' من الأطفال أو الرضّع تحتاج تأكيد العمر أو السرير أو السعر؛ المبلغ المعروض للبنود المحتسبة فقط.')}
  if(x.budget!==''&&(x.basis==='total'?known:per)>+x.budget)continue;
  const seasonText=clean([o.title,o.period,o.season].join(' '));
  if(x.season==='رمضان كامل'&&!/(?:رمضان\s+(?:بالكامل|كامل|كله)|كامل\s+رمضان|طوال\s+رمضان|طول\s+رمضان)/.test(seasonText))continue;
  if(x.season&&x.season!=='رمضان كامل'&&!seasonText.includes(clean(x.season)))continue;
  if(x.hotel&&![o.hotel,o.madina].some(v=>clean(v)===clean(x.hotel)))continue;
  if(x.company&&clean(companyName(o))!==clean(x.company))continue;
  const knownHotel=v=>typeof v==='string'&&v.trim()&&!/غير (?:معلن|محدد|معروف|مذكور|مؤكد)|يحتاج تأكيد/.test(v);if(x.destination==='مكة'&&!knownHotel(o.hotel)||x.destination==='المدينة'&&!knownHotel(o.madina))continue;
  const dateMatches=(!x.from&&!x.to)||date(o.start)&&(!x.from||o.start>=x.from)&&(!x.to||o.start<=x.to);
  if(!dateMatches){if(x.dateMode!=='preferred')continue;why.push(date(o.start)?'الموعد المعلن '+o.start+' خارج الفترة المفضلة.':'موعد المغادرة غير محدد؛ لا نعرف إن كان داخل الفترة المفضلة.')}
  if(x.install&&o.installments!==true)continue;
  if(x.airport&&airportOf(o)!==x.airport){const knownAirport=airportOf(o)||o.airport&&!/غير (?:مذكور|محدد|معلن|معروف)/.test(String(o.airport));if(knownAirport&&x.airportMode!=='preferred')continue;why.push(knownAirport?'مطار المغادرة المعلن '+o.airport+' مختلف عن المطار المفضل.':'مطار السفر غير مؤكد؛ ده مش تطابق للمطار المختار.')}
  const access=x.mobility?priorityEvidence180(o,'senior'):null;if(x.mobility&&!access)why.push('تجهيزات الإتاحة المناسبة ومسار الحركة يحتاجان سؤالًا؛ لا نفترض سهولة الوصول.');
  if(x.duration&&DurationPrice119.duration(o)!==x.duration)continue;if(x.priority==='price'&&!why.length&&!eligiblePrice95(o,x.room))continue;
  if(x.priority==='near'&&d===null)why.push('المسافة للحرم مش موثقة في العرض؛ محتاجين نسأل الشركة.');
  if(x.priority==='short'&&!pos(o.days)||x.priority==='early'&&!date(o.start))continue;
  const evidence=priorityEvidence180(o,x.priority);if(!evidence)continue;
  const row={o,per,total,known,pending,d,why,evidence,access,dateMatches};if(why.length)alternatives.push(row);else a.push(row);
 }
 alternatives.sort((u,v)=>(x.priority==='near'?(u.d??Infinity)-(v.d??Infinity)||0:0)||String(u.o.start||'9999').localeCompare(String(v.o.start||'9999'))||String(u.o.id).localeCompare(String(v.o.id)));
 const alt=alternatives.slice(0,3),altCount=new Set(alternatives.map(r=>r.o.id)).size;let by=(u,v)=>['hotel','senior','direct','family'].includes(x.priority)?v.evidence.score-u.evidence.score||u.o.days-v.o.days||u.known-v.known:x.priority==='short'?u.o.days-v.o.days||u.known-v.known:x.priority==='early'?u.o.start.localeCompare(v.o.start)||u.known-v.known:x.priority==='near'?u.d-v.d||u.known-v.known:(u.o.days-v.o.days||u.known-v.known);
 a.sort((u,v)=>by(u,v)||String(u.o.id).localeCompare(String(v.o.id)));
 const seen=new Set, chosen=[];for(let row of a){let key=[clean(row.o.hotel),clean(row.o.madina),row.o.start||clean(row.o.period),row.o.days,airportOf(row.o)].join('|');if(seen.has(key))continue;seen.add(key);chosen.push(row)}
 if(x.priority==='price'&&x.season==='رمضان كامل'){const price=r=>x.basis==='total'?r.known:r.per;chosen.sort((a,b)=>price(a)-price(b));alternatives.sort((a,b)=>price(a)-price(b));return resultShape180(chosen,alternatives.slice(0,3),alternatives,altCount,x)}
 if(x.priority==='price'){let ds=[...new Set(chosen.map(r=>r.o.days))];let target=ds.includes(15)?15:ds[0];let same=chosen.filter(r=>r.o.days===target);return resultShape180(same,alt,alternatives,altCount,x,chosen,target)}return resultShape180(chosen,alt,alternatives,altCount,x);
}
function resultShape180(rows,topAlt,allAlt,altCount,x,allRows=rows,target=null){
 const value=r=>x.basis==='total'?r.known:r.per,min=rs=>rs.length?Math.min(...rs.map(value)):null;
 const groups=target!==null&&x.all?[...new Set(allRows.map(r=>r.o.days))].sort((a,b)=>a===target?-1:b===target?1:a-b).map(days=>({days,rows:allRows.filter(r=>r.o.days===days)})):null;
 return {matches:x.all?(groups?groups.flatMap(g=>g.rows):allRows):rows.slice(0,3),count:allRows.length,groups,target,alternatives:x.all?allAlt:topAlt,alternativeCount:altCount,minConfirmed:min(allRows),minAdvertised:min(allAlt)};
}
function suggestions180(rows,x,opts){
 const base=match(rows,x,opts);if(base.error||base.count)return [];
 const a=[],currentAlt=base.alternativeCount||0;
 function add(key,label,change){const next={...x,...change},r=match(rows,next,opts);if(!r.error&&(r.count>0||(r.alternativeCount||0)>currentAlt))a.push({key,label,change,count:r.count,alternatives:r.alternativeCount||0});}
 if(x.budget!==''&&pos(+x.budget)){const unbound=match(rows,{...x,budget:''},opts),minimum=unbound.minConfirmed??unbound.minAdvertised;if(Number.isSafeInteger(Math.ceil(minimum))&&minimum>+x.budget&&minimum<=100000000)add('budget','زود الميزانية '+fmt(Math.ceil(minimum)-+x.budget)+' لتصبح '+fmt(Math.ceil(minimum)),{budget:String(Math.ceil(minimum))})}
 if(x.airport&&x.airportMode!=='preferred')add('airportPreference','اعرض بدائل منفصلة من مطارات أخرى',{airportMode:'preferred'});if((x.from||x.to)&&x.dateMode!=='preferred')add('datePreference','اعرض بدائل منفصلة بمواعيد مختلفة',{dateMode:'preferred'});if(x.airport)add('airport','غيّر مطار السفر صراحةً إلى '+(x.airport==='borg'?'القاهرة':'برج العرب'),{airport:x.airport==='borg'?'cairo':'borg',airportMode:'required'});
 if(x.duration){const ds=[...new Set(rows.map(o=>DurationPrice119.duration(o)).filter(n=>Number.isInteger(n)&&n>0&&n<x.duration))].sort((a,b)=>b-a);for(const d of ds){const before=a.length;add('duration','اختار مدة '+daysLabel122(d),{duration:d});if(a.length>before)break}}
 if(x.room!==0&&validRoom139(0,x.adults))add('room','اختار الرباعي بالمشاركة بدل '+rooms[x.room],{room:0});
 return a;
}
const option=(v,n,cur,disabled=false)=>'<option value="'+esc(v)+'" '+(String(cur)===String(v)?'selected ':'')+(disabled?'disabled':'')+'>'+esc(n)+'</option>';
const select=(label,k,items)=>'<label>'+label+'<select id="adv82-'+k+'" onchange="advisor117.set(&quot;'+k+'&quot;,this.value)">'+items.map(([v,n])=>option(v,n,p[k],k==='room'&&!validRoom139(Number(v),p.adults))).join('')+'</select></label>';
const input=(label,k,type='number',extra='')=>'<label>'+label+'<input id="adv82-'+k+'" '+extra+' type="'+type+'" value="'+esc(p[k])+'" oninput="advisor117.set(&quot;'+k+'&quot;,this.value)"></label>';
const check=(label,k)=>'<label class="advCheck117"><input type="checkbox" '+(p[k]?'checked':'')+' onchange="advisor117.set(&quot;'+k+'&quot;,this.checked)">'+label+'</label>';
const rules=()=>({partial:partialCost106,eligible:o=>!viewLocal&&publicEligibleOffer105(o),hidden:isHidden102});
const result=()=>match(data(),p,rules());
function applySuggestion(key){const found=suggestions180(data(),p,rules()).find(x=>x.key===key);if(!found)return notice('النتائج اتغيرت، راجع الاختيارات من جديد.');p={...p,...found.change};draft=null;render()}
function suggestionMarkup180(){const items=suggestions180(data(),p,rules());return items.length?'<section class="card"><h3>تعديل بسيط ممكن يساعدك</h3><small>عدد النتائج محسوب قبل تغيير الاختيار من البيانات الحالية؛ البدائل ليست أسعارًا نهائية.</small>'+items.map(x=>'<button type="button" class="minor full" onclick="advisor117.applySuggestion('+esc(JSON.stringify(x.key))+')">'+esc(x.label)+'<br><small>'+esc('مطابق: '+programsLabel122(x.count))+' · '+esc('بدائل لسه محتاجة تأكيد: '+programsLabel122(x.alternatives))+'</small></button>').join('')+'</section>':''}
const localKey240='advisorPublicChoices240',deviceAllowed240=()=>!window.safirAccountStore65?.active()&&['guest','native'].includes(window.SafirEntryState206?.()||'guest');
 function readChoice240(){if(!deviceAllowed240())return null;try{const v=JSON.parse(webStore.getItem(localKey240)||'null');if(!v||v.v!==1||!Number.isFinite(v.at)||Date.now()-v.at>30*86400000||v.at>Date.now()+60000)return null;const c=safeSpec231(v.criteria);if(!c.adults||!c.budget||!c.basis)return null;return c}catch(_){return null}}
 function saveChoice240(){if(!deviceAllowed240())return notice('اختيارات الحساب الحالية منفصلة؛ الحفظ على الجهاز متاح للضيف.');if(p.budget===''||!!validate(p))return notice('راجع الاختيارات قبل الحفظ.');const c=safeSpec231({adults:p.adults,kids:p.kids,babies:p.babies,room:p.room,budget:+p.budget,basis:p.basis,season:p.season,origin:p.airport==='borg'?'برج العرب':p.airport==='cairo'?'القاهرة':undefined,priority:p.priority,duration:p.duration,from:p.from,to:p.to,airportMode:p.airportMode,dateMode:p.dateMode,install:p.install});if(!c.adults||!c.budget||!c.basis)return notice('حدد الميزانية وعدد المسافرين قبل الحفظ.');try{const raw=JSON.stringify({v:1,at:Date.now(),criteria:c});webStore.setItem(localKey240,raw);let durable=false;try{durable=localStorage.getItem(WEB_PREFIX+localKey240)===raw}catch(_){}notice(durable?'حفظنالك الاختيارات العامة على الجهاز':'حفظنالك الاختيارات للجلسة دي بس');render()}catch(_){notice('مش قادرين نحفظ الاختيارات دلوقتي.')}}
 function forgetChoice240(){try{webStore.setItem(localKey240,'null')}catch(_){}render()}
 function restoreChoice240(){const c=readChoice240();if(!c)return start();p=blank();applySpec231(c);step=0;go('advisor117Page')}
 function resumeMarkup240(){const c=readChoice240();return c?'<div class="safirHelp240" data-advisor-resume240><b>حمدلله على رجوعك ❤️</b><span>'+esc([c.season?'عمرة '+c.season:'عمرة',c.adults+' مسافر',c.origin||'',fmt(c.budget)+(c.basis==='total'?' للمجموعة':' للفرد')].filter(Boolean).join(' · '))+'</span><button type="button" class="minor" onclick="advisor117.restoreChoice240()">كمّل من مكان ما وقفت</button><button type="button" class="minor" onclick="advisor117.forgetChoice240()">امسح الاختيارات المحفوظة</button></div>':''}
 const start=()=>{window.safirSectionResume218?.('advisor117Page');go('advisor117Page')};const edit240=()=>{step=0;render()};const reset=()=>{p=blank();step=0;draft=null;touched=false;sentence='';readback=null;if(active==='advisor117Page'){render();document.querySelector('.adv117')?.scrollIntoView({block:'start',behavior:'auto'})}else go('advisor117Page')};const resumeStatus=()=>({step,touched});
function set(k,v){if(!(k in p))return;touched=true;p[k]=['room','adults','kids','babies','duration'].includes(k)?Number(v):v;draft=null;if(k!=='all')p.all=false;if(k==='room'||k==='adults'){const info=document.getElementById('advRoom139');if(info)info.textContent=trip72Occupancy114({r:p.room,a:p.adults});roomLabels139(document.getElementById('adv82-room'),p.adults)}if(k==='kids'||k==='babies')syncMinor236();if(k==='party'&&v==='فرد'){p.adults=1;render()}}
function minorSupport236(){return data().some(o=>rules().eligible(o)&&!rules().hidden(o)&&o.id==='asl1448_13_jan21'&&(()=>{const f=trip81Family(o,trip81Norm({r:0,a:1,c:1,i:1,ca:[7],cb:['no'],ia:[12]}));return f.ck===1||f.ik===1})())}
function minorMarkup236(){if(!minorSupport236()||p.kids>20||p.babies>20||!Number.isInteger(p.kids)||!Number.isInteger(p.babies)||p.kids<0||p.babies<0||!p.kids&&!p.babies)return '';let h='<details '+((p.ca.some(x=>x!==null)||p.cb.some(Boolean)||p.ia.some(x=>x!==null))?'open':'')+'><summary>اختياري: أعمار وقت السفر والسرير لو عايز تحسب السعر الموثق</summary><small>التسعير بالعمر والسرير متاح لإعلان محدد فقط؛ باقي البرامج هنخلّي أسعار الأطفال والرضّع تحتاج تأكيد. مش هنطلب أسماء أو بيانات صحية.</small>';
 for(let i=0;i<p.kids;i++)h+='<div class="pair"><label>عمر الطفل '+(i+1)+' وقت السفر (سنوات)<input type="number" min="0" max="17" inputmode="numeric" value="'+(p.ca[i]??'')+'" placeholder="اختياري" oninput="advisor117.setMinor236(&quot;ca&quot;,'+i+',this)"></label><label>سرير الطفل '+(i+1)+'<select onchange="advisor117.setMinor236(&quot;cb&quot;,'+i+',this)">'+[['','غير محدد'],['no','بدون سرير'],['yes','بسرير']].map(([v,l])=>option(v,l,p.cb[i]||'')).join('')+'</select></label></div>';
 for(let i=0;i<p.babies;i++)h+='<label>عمر الرضيع '+(i+1)+' وقت السفر (شهور)<input type="number" min="0" max="23" inputmode="numeric" value="'+(p.ia[i]??'')+'" placeholder="اختياري" oninput="advisor117.setMinor236(&quot;ia&quot;,'+i+',this)"></label>';return h+'</details>'}
function syncMinor236(){if(Number.isInteger(p.kids)&&p.kids>=0){p.ca=p.ca.slice(0,p.kids);p.cb=p.cb.slice(0,p.kids)}if(Number.isInteger(p.babies)&&p.babies>=0)p.ia=p.ia.slice(0,p.babies);const el=document.getElementById('advMinor236');if(el)el.innerHTML=minorMarkup236()}
function setMinor236(k,i,el){const n=k==='ia'?p.babies:p.kids;if(!['ca','cb','ia'].includes(k)||!Number.isInteger(i)||i<0||i>=n||n>20)return;const value=el.value;if(k==='cb'){if(!['','no','yes'].includes(value))return;p[k][i]=value}else{const v=trip72Int(value,0,k==='ia'?23:17),bad=!!el.validity?.badInput||value!==''&&v===null;el.setAttribute('aria-invalid',String(bad));p[k][i]=bad?null:v}draft=null;p.all=false;touched=true}
function ageContext236(x){return [...(x.ca||[]),...(x.ia||[])].some(v=>v!==null&&v!==undefined)||(x.cb||[]).some(Boolean)?trip81AgeText(trip81Norm({r:x.room,a:x.adults,c:x.kids,i:x.babies,ca:x.ca,cb:x.cb,ia:x.ia})):''}
const modeLabel236=k=>k==='preferred'?'مفضّل؛ البدائل منفصلة':'شرط أساسي';
function serviceLinks236(){return '<details class="card"><summary>بتدور على خدمة غير العمرة؟</summary><p class="sub">كل خدمة لها نموذجها واختياراتها، من غير تسجيل أو حجز إلزامي.</p><div class="actions">'+[['travel','الرحلات الداخلية'],['hotels','الفنادق'],['flights','الطيران'],['transport','النقل'],['hajj','الحج'],['visa','التأشيرات'],['gift','هدايا العمرة'],['barcode','الباركود']].map(([path,label])=>'<a class="minor" href="services/'+path+'.html">'+label+'</a>').join('')+'</div></details>'}
const partyLine=()=>p.party+' · '+trip77Adults(p.adults)+(p.kids?' · '+p.kids+' طفل':'')+(p.babies?' · '+p.babies+' رضيع':'')+' · تسكين '+rooms[p.room];
const needLine=()=>[partyLine(),p.budget!==''?'ميزانية '+fmt(+p.budget)+' '+(p.basis==='total'?'إجمالي المجموعة':'للبالغ'):null,p.season,p.from||p.to?'السفر '+(p.from||'أي بداية')+' حتى '+(p.to||'أي نهاية')+' ('+modeLabel236(p.dateMode)+')':null,p.airport?'مطار '+(p.airport==='borg'?'برج العرب':'القاهرة')+' ('+modeLabel236(p.airportMode)+')':null,p.install?'تقسيط معلن فقط':null,p.duration?daysLabel122(p.duration):null,priorities180[p.priority],p.mobility?'أحتاج تأكيد سهولة الوصول':null,p.hotel?'الفندق: '+p.hotel:null,p.company?'الشركة: '+p.company:null,p.destination?'المدينة: '+p.destination:null].filter(Boolean).join(' · ');
const validateStep=()=>validate(p);
function next(){const badAge=document.querySelector('#advMinor236 [aria-invalid=true]');if(badAge){badAge.focus();return notice('راجع العمر أو سيبه فاضي.')}if(validateStep()){const bad=['adults','kids','babies'].find((k,i)=>!Number.isInteger(p[k])||p[k]<(i===0?1:0)||p[k]>50);const id=bad?'adv82-'+bad:p.budget!==''&&(!Number.isSafeInteger(+p.budget)||+p.budget<1||+p.budget>100000000)?'adv82-budget':p.from&&p.to&&p.from>p.to?'adv82-to':'';if(id&&document.getElementById(id))return window.SafirRequest66.invalid(id,validateStep());return notice(validateStep())}if(step<4){step++;touched=true}draft=null;render()}
function backStep(){if(step>0){step--;draft=null;render()}else goBack()}
function findResult(id){const r=result();return [...r.matches,...(r.alternatives||[])].find(x=>x.o.id===id)}
function advisorSelection126(o){return selectionFor236(o,p)}
function setTrip(o){room=p.room;persons=p.adults;trip72States.set(o.id,advisorSelection126(o))}
function toggleResult236(id,heart){const r=findResult(id);if(!r)return notice('العرض اتغير؛ راجع النتائج.');const has=(heart?fav:pair).includes(id);if(!has&&p.kids<=20&&p.babies<=20)setTrip(r.o);toggle(id,heart===true)}
function savedActions236(o){const id=esc(JSON.stringify(o.id));return '<button type="button" aria-pressed="'+fav.includes(o.id)+'" onclick="advisor117.toggleResult236('+id+',true)">'+(fav.includes(o.id)?'شيل من المفضلة':'حفظ في المفضلة')+'</button><button type="button" aria-pressed="'+pair.includes(o.id)+'" onclick="advisor117.toggleResult236('+id+',false)">'+(pair.includes(o.id)?'شيل من المقارنة':'قارن')+'</button>'}
function details(id){const r=findResult(id);if(!r)return notice('العرض اتغير؛ حدّث الاختيار.');if(p.kids>20||p.babies>20)return ask();setTrip(r.o);go('details',id)}
function preview(id){let r=findResult(id);if(!r)return notice('العرض اتغير، حدّث الاختيار.');if(p.kids>20||p.babies>20)return ask();const context126=[['فرد','أسرة','أصدقاء','مجموعة'].includes(p.party)?'نوع المجموعة: '+p.party:null,p.budget!==''?'ميزانية البحث الأصلية: '+fmt(+p.budget)+' '+(p.basis==='total'?'للمجموعة':'للفرد'):null,p.season?'الموسم المطلوب: '+p.season:null,p.airport?'المطار المطلوب: '+(p.airport==='borg'?'برج العرب':'القاهرة')+' ('+modeLabel236(p.airportMode)+')':null,p.mobility?'أحتاج تأكيد سهولة الوصول':null,p.hotel?'الفندق المطلوب: '+p.hotel:null,p.company?'الشركة المطلوبة: '+p.company:null,p.destination?'المدينة: '+p.destination:null,p.from||p.to?'الفترة المطلوبة: '+p.from+' - '+p.to+' ('+modeLabel236(p.dateMode)+')':null,p.duration?'المدة المطلوبة: '+daysLabel122(p.duration):null,'الأولوية: '+priorities180[p.priority],r.why.length?'الفروق وما يحتاج تأكيدًا: '+r.why.join(' '):null].filter(Boolean).join('\n');draft={id,signature:snapshot115(r.o),context126,text:trip77InquiryText(r.o,advisorSelection126(r.o),context126)};render();document.getElementById('advDraft117')?.scrollIntoView({block:'nearest'})}
function open(){if(!draft)return;let r=findResult(draft.id);if(!r||snapshot115(r.o)!==draft.signature){draft=null;render();return notice('العرض اتغير؛ اختار من جديد.')}setTrip(r.o);openBooking112(draft.id,'',draft.context126)}
function ask(){window.SafirRequest66.startAdvisor({...p,priorityLabel:priorities180[p.priority],ageContext:ageContext236(p)})}
function watch(){window.SafirWatch134?.openAdvisor({...p})}
function openAsk(){if(draft&&!draft.id)openBooking112('',draft.text)}
function reasons(r,alternative=false){
 const o=r.o,days=DurationPrice119.duration(o),lines=['التسكين '+rooms[p.room]+': سعر الفرد معلن '+fmt(r.per)];
 if(p.kids||p.babies)lines.push(r.pending||r.total===null?'لسه محتاجين نأكد تكلفة الأطفال والرضّع مع الشركة. راجع الشروط.':'تم احتساب الأطفال والرضّع فقط وفق شروط العمر والسرير الموجودة بالإعلان الحالي.');
 if(p.budget!==''){const v=p.basis==='total'?r.known:r.per;lines.push((alternative?'البنود المعلنة فقط':'السعر المعلن')+' '+fmt(v)+' '+(p.basis==='total'?'للمجموعة':'للبالغ الواحد')+' ضمن الحد '+fmt(+p.budget)+(alternative?'؛ لا نؤكد الميزانية الكاملة':'') )}
 if(p.season)lines.push('الموسم المذكور في الإعلان مطابق لاختيارك: '+p.season);
 if((p.from||p.to)&&r.dateMatches)lines.push('موعد السفر المعلن '+o.start+' داخل الفترة اللي اخترتها');
 if(p.airport&&airportOf(o)===p.airport)lines.push('مطار المغادرة مطابق: '+(p.airport==='borg'?'برج العرب':'القاهرة'));
 if(p.duration&&days===p.duration)lines.push('مدة الرحلة المعلنة مطابقة: '+daysLabel122(days));
 if(p.install&&o.installments===true)lines.push('التقسيط مذكور بالإعلان؛ شروطه حسب تأكيد الشركة');
 if(r.access?.text&&r.access.text!==r.evidence?.text)lines.push(r.access.text);
 if(r.evidence?.text)lines.push(r.evidence.text);if(lines.length<2&&date(o.start))lines.push('الموعد المعلن: '+o.start);if(lines.length<2&&days)lines.push('المدة المعلنة: '+daysLabel122(days));if(lines.length<2&&airportOf(o))lines.push('مطار المغادرة المعلن: '+o.airport);
 if(!alternative){
  if(p.priority==='price')lines.push('ترتيب حسب السعر المعلن لنفس مدة '+daysLabel122(days)+'؛ مش تقييمًا لجودة الخدمات');
  if(p.priority==='short'&&days)lines.push('المدة المعلنة '+daysLabel122(days));
  if(p.priority==='early')lines.push('الموعد المعلن '+o.start);
  if(p.priority==='near'&&r.d!==null)lines.push('المسافة المعلنة '+r.d+' متر؛ مش قياس طريق المشي');
 }
 return '<div class="advWhy79"><strong>'+(alternative?'إيه المعلومات المعلنة عن البديل؟':'ليه البرنامج ده مناسب ليك؟')+'</strong><ul>'+lines.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'
}

function names231(){const out=[];for(const o of data().filter(rules().eligible)){for(const v of [o.hotel,o.madina])if(v&&v.length<=100)out.push({kind:'hotel',name:v});const v=companyName(o);if(v&&v.length<=100)out.push({kind:'company',name:v})}return out.filter((v,i,arr)=>arr.findIndex(x=>x.kind===v.kind&&x.name===v.name)===i)}
function readSentence231(){sentence=document.getElementById('advSentence231')?.value||'';const X=window.SafirServiceSentence234;readback=X?.detect(sentence).length?X.parse(sentence,{names:names231()}):window.SafirSentence231.parse(sentence,{names:names231()});render();const box=document.getElementById('advSentenceReview231');if(readback?.cross&&box)X.review(box,readback,(spec,status)=>{if(!X.navigate(spec))status.textContent='راجع الاختيارات قبل المتابعة.'});box?.scrollIntoView({block:'nearest'})}
function setSentence231(v){sentence=v;readback=null;const el=document.getElementById('advSentenceReview231');if(el)el.replaceChildren()}
function clearSentence231(k){if(!['hotel','company','destination'].includes(k))return;p[k]='';render()}
function sentenceBox231(){const Q=window.SafirSentence231;if(!Q)return '';const r=readback;if(r?.cross)return '<section class="card"><h3>احكيلنا نفسك تسافر إزاي</h3><label>اكتب الرحلة اللي في بالك<textarea id="advSentence231" rows="3" maxlength="400" oninput="advisor117.setSentence231(this.value)">'+esc(sentence)+'</textarea></label><button type="button" onclick="advisor117.readSentence231()">شوف اللي فهمناه من طلبك</button><div id="advSentenceReview231" aria-live="polite"></div>'+clearFilters231()+'</section>';if(!r)return '<section class="card"><h3>احكيلنا نفسك تسافر إزاي</h3><label>اكتب الرحلة اللي في بالك<textarea id="advSentence231" rows="3" maxlength="400" oninput="advisor117.setSentence231(this.value)" placeholder="عمرة من برج العرب في يناير 2027، 15 يوم، رباعي، بميزانية 55000 للفرد">'+esc(sentence)+'</textarea></label><button type="button" onclick="advisor117.readSentence231()">شوف اللي فهمناه من طلبك</button><div id="advSentenceReview231" aria-live="polite"></div>'+clearFilters231()+'</section>';return '<section class="card"><h3>احكيلنا نفسك تسافر إزاي</h3><label>اكتب الرحلة اللي في بالك<textarea id="advSentence231" rows="3" maxlength="400" oninput="advisor117.setSentence231(this.value)">'+esc(sentence)+'</textarea></label><button type="button" onclick="advisor117.readSentence231()">شوف اللي فهمناه من طلبك</button><div id="advSentenceReview231" aria-live="polite"><h4>فهمنا طلبك صح؟</h4><ul>'+Object.entries(r.criteria).filter(([k])=>Q.labels[k]).map(([k,v])=>'<li>'+esc(Q.labels[k]+': '+Q.describe(k,v))+'</li>').join('')+'</ul>'+(r.criteria.yearReview?'<p>اختارنا أقرب سنة ميلادية للشهر؛ راجع التواريخ قبل التطبيق.</p>':'')+r.issues.map(x=>'<p class="notice">'+esc(x)+'</p>').join('')+(!r.issues.length&&r.criteria.service==='umrah'&&r.criteria.room===undefined?'<small>لو ما اخترتش غرفة، هنبدأ بـ '+esc(rooms[validRoom139(p.room,r.criteria.adults||p.adults)?p.room:0])+'، وتقدر تعدّلها.</small>':'')+(!r.issues.length&&r.found.length?'<button class="primary" type="button" onclick="advisor117.applySentence231()">تمام، ورّيني الاختيارات</button>':'<p>عدّل الجملة أو استخدم الحقول اليدوية؛ لم نطبّق أي شرط تلقائيًا.</p>')+'</div>'+clearFilters231()+'</section>'}
function clearFilters231(){return ['hotel','company','destination'].filter(k=>p[k]).map(k=>'<button type="button" class="minor" onclick="advisor117.clearSentence231('+esc(JSON.stringify(k))+')">'+esc(p[k])+' ×</button>').join('')}
function safeSpec231(raw){const c=raw||{},out={};for(const k of ['adults','kids','babies','duration','budget','room'])if(Number.isInteger(c[k])&&c[k]>=(['room','kids','babies'].includes(k)?0:1)&&c[k]<=(['adults','kids','babies'].includes(k)?50:k==='duration'?99:k==='room'?2:100000000))out[k]=c[k];for(const k of ['from','to'])if(date(c[k]))out[k]=c[k];if(['person','total'].includes(c.basis))out.basis=c.basis;for(const k of ['airportMode','dateMode'])if(['required','preferred'].includes(c[k]))out[k]=c[k];if(['الإسكندرية','برج العرب','القاهرة'].includes(c.origin))out.origin=c.origin;if(seasons.includes(c.season))out.season=c.season;if(c.install===true)out.install=true;if(Object.prototype.hasOwnProperty.call(priorities180,c.priority))out.priority=c.priority;if(['مكة','المدينة'].includes(c.destination))out.destination=c.destination;for(const k of ['hotel','company'])if(names231().some(x=>x.kind===k&&x.name===c[k]))out[k]=c[k];return out}
function applySentence231(){const q=readback;if(!q||q.issues.length||!q.found.length)return;const c=q.criteria;if(c.service==='domestic'){if(c.season||c.hotel||c.company)return notice('راجع بيانات الرحلة الداخلية في قسم الرحلات.');const u=new URL('services/travel.html',location.href);u.search='';u.hash='';const allowed=['destination','origin','adults','duration','from','to','budget','basis','room'];for(const k of allowed)if(c[k]!==undefined)u.searchParams.set('sentence_'+k,String(c[k]));location.assign(u.href);return}applySpec231(safeSpec231(c));if(c.adults!==undefined&&c.budget!==undefined&&c.basis&&(c.season||c.from)&&c.origin&&!validate(p))step=4;render()}
function applySpec231(c){p={...p,hotel:c.hotel||'',company:c.company||'',destination:c.destination||'',...Object.fromEntries(['adults','kids','babies','duration','from','to','season','basis','room','install','priority'].filter(k=>c[k]!==undefined).map(k=>[k,c[k]])),...(c.budget!==undefined?{budget:String(c.budget)}:{}),...(c.origin?{airport:c.origin==='القاهرة'?'cairo':'borg',airportMode:c.airportMode||'required'}:{}),...(c.from||c.to?{dateMode:c.dateMode||'required'}:{}),all:false};if(c.adults===1)p.party='فرد';else if(c.adults>1)p.party='أسرة';if(!validRoom139(p.room,p.adults))p.room=0;touched=true;draft=null;readback=null;step=0}
function showAll231(){p.all=!p.all;render()}
function share231(){const c=safeSpec231({kids:p.kids,babies:p.babies,install:p.install,priority:p.priority,adults:p.adults,duration:p.duration,budget:p.budget===''?undefined:+p.budget,room:p.room,from:p.from,to:p.to,basis:p.basis,airportMode:p.airportMode,dateMode:p.dateMode,origin:p.airport==='borg'?'برج العرب':p.airport==='cairo'?'القاهرة':undefined,hotel:p.hotel,company:p.company,destination:p.destination,season:p.season});const u=new URL('https://safiralharamain.com/umrah-catalogue/web-r1/');u.searchParams.set('advisor231','1');for(const [k,v]of Object.entries(c))u.searchParams.set('as_'+k,String(v));const el=document.getElementById('advShare231');if(el){el.hidden=false;el.value=u.href;el.select()}}
function restoreSentence231(){const q=new URLSearchParams(location.search);if(q.get('advisor231')!=='1')return false;const raw={};for(const k of ['adults','kids','babies','duration','budget','room'])if(q.has('as_'+k)&&/^\d+$/.test(q.get('as_'+k)))raw[k]=Number(q.get('as_'+k));for(const k of ['from','to','basis','origin','hotel','company','destination','season','priority','airportMode','dateMode'])if(q.has('as_'+k))raw[k]=q.get('as_'+k);if(q.get('as_install')==='true')raw.install=true;applySpec231(safeSpec231(raw));return true}

function page(){
 let content='';
 if(step===0)content=serviceLinks236()+sentenceBox231()+select('حابب تقيم فين؟ (اختياري)','destination',[['','أي مكان'],['مكة','مكة'],['المدينة','المدينة']])+select('مين مسافر معاك؟','party',[['فرد','مسافر لوحدي'],['أسرة','مسافر مع عيلتي'],['أصدقاء','مسافر مع أصحابي'],['مجموعة','مسافر مع مجموعة']])+ '<div class="pair">'+input('عدد البالغين','adults','number','min="1" max="50"')+select('عاوز غرفة إيه؟','room',rooms.map((r,i)=>[i,r+(validRoom139(i,p.adults)?'':' · غير مناسب للعدد')]))+'</div><p id="advRoom139" role="status">'+esc(trip72Occupancy114({r:p.room,a:p.adults}))+'</p><div class="pair">'+input('معاك أطفال؟','kids','number','min="0" max="50"')+input('معاك أطفال رُضّع؟','babies','number','min="0" max="50"')+'</div><div id="advMinor236">'+minorMarkup236()+'</div><small>هنحسب الأسعار اللي شروطها موثقة فقط؛ الباقي يحتاج تأكيد مع المكتب.</small>';
 if(step===1)content=select('على حسب الفلوس اللي معايا','basis',[['person','للبالغ الواحد'],['total','إجمالي المجموعة']])+input('معاك لحد كام جنيه؟ (اختياري)','budget','number','min="1" max="100000000" inputmode="numeric"')
 if(step===1)content+=check('عاوز تقسيط لو متاح','install')+'<small>هنفصل البدائل اللي ناقصها تأكيد عن الترشيحات؛ السعر المعلن مش فاتورة نهائية.</small>';
 if(step===2)content=select('هتسافر إمتى؟','season',[['','أي موسم'],...seasons.map(s=>[s,s])])+'<div class="pair">'+input('السفر من','from','date')+input('السفر حتى','to','date')+'</div>'+select('ينفع ميعاد تاني؟','dateMode',[['required','لأ، الفترة دي بس'],['preferred','آه، ورّيني البدائل لوحدها']]);
 if(step===3)content=select('مطار السفر','airport',[['','أي مطار'],['borg','برج العرب'],['cairo','القاهرة']])+select('ينفع مطار تاني؟','airportMode',[['required','لأ، المطار ده بس'],['preferred','آه، ورّيني البدائل لوحدها']])+select('مدة الرحلة','duration',[[0,'أي مدة · كل مدة لوحدها'],...[...new Set(data().filter(o=>rules().eligible(o)&&!rules().hidden(o)).map(o=>DurationPrice119.duration(o)).filter(Boolean))].sort((a,b)=>a-b).map(n=>[n,daysLabel122(n)])])+select('إيه أهم حاجة عندك؟','priority',Object.entries(priorities180).map(([k,v])=>[k,k==='price'?v+' (15 يومًا لو موجودة)':v]))+check('محتاج أسأل عن سهولة الحركة والتجهيزات (اختياري)','mobility')+'<small>هنرشح اللي مطابق للشروط الأساسية. البدائل والمعلومات اللي محتاجة مراجعة هتظهر لوحدها. المسافة، سهولة الحركة والتقسيط حسب البيانات المتاحة؛ مش ضمان للغرف.</small>';
 if(step===4){const r=result(),renderCard=(x,alt=false)=>'<article class="card '+(alt?'advAlternative117':'advResult117')+'"><strong>'+esc(x.o.title)+'</strong><span>'+esc(companyName(x.o))+' · '+esc(x.o.start||x.o.period)+'</span><span>'+esc(x.o.hotel||'فندق غير محدد')+' · '+esc(x.o.airport||'مطار غير محدد')+'</span><b>'+fmt(x.per)+' / بالغ · '+fmt(x.known)+(alt?' للبنود المحتسبة فقط':p.kids||p.babies?' إجمالي الأسرة حسب السعر المعلن':' إجمالي معلن')+'</b>'+reasons(x,alt)+(alt?'<p class="notice"><strong>الاختلاف أو ما يحتاج تأكيد:</strong> '+esc(x.why.join(' '))+'</p>':'')+compactArtwork119(x.o)+'<div class="actions"><button onclick="advisor117.details('+esc(JSON.stringify(x.o.id))+')">التفاصيل</button><button class="shopBook112" onclick="advisor117.preview('+esc(JSON.stringify(x.o.id))+')">'+(alt?'استفسر عن الرحلة':'اطلب حجز مبدئي')+'</button>'+savedActions236(x.o)+'</div></article>';
 content='<h3>البرامج اللي تناسبك</h3><p>'+esc(needLine())+'</p><button type="button" class="minor" onclick="advisor117.edit240()">عدّل اختياراتك</button><small>من عروض الكتالوج النشطة، لا يعني الترشيح وجود مقاعد مؤكدة. '+(r.target?'المقارنة السعرية داخل نفس المدة؛ تبدأ بمدة '+esc(daysLabel122(r.target))+'.':'')+'</small>'+(!r.matches.length?'<p class="notice">ملقيناش برنامج فيه كل اللي طلبته. جرّب تعدّل اختيارك أو اطلب مساعدة من فريقنا.</p>'+suggestionMarkup180():r.groups?r.groups.map(g=>'<section><h3>'+esc(daysLabel122(g.days))+' · أسعار لنفس المدة</h3>'+g.rows.map(x=>renderCard(x)).join('')+'</section>').join(''):r.matches.map(x=>renderCard(x)).join(''))+((r.alternatives||[]).length?'<section class="card"><h3>بدائل منفصلة أو محتاجة تأكيد</h3><small>دي مش مطابقة لكل الشروط أو الميزانية الكاملة، ولا داخلة في ترتيب الأرخص.</small>'+r.alternatives.map(x=>renderCard(x,true)).join('')+'</section>':'')+(p.all||r.count>3||r.alternativeCount>3||r.count>r.matches.length?'<button class="full minor" onclick="advisor117.showAll231()">'+(p.all?'اعرض أول 3 ترشيحات':'اعرض كل النتائج')+'</button>':'')+'<button class="full minor" onclick="advisor117.share231()">شارك المعايير العامة (بدون الأعمار واحتياج الحركة)</button>'+(deviceAllowed240()&&p.budget!==''?'<button type="button" class="full minor" onclick="advisor117.saveChoice240()">احفظ اختياراتي العامة على الجهاز</button>':'')+'<input id="advShare231" hidden readonly aria-label="رابط البحث العام"><button class="full minor" onclick="advisor117.ask()">اسأل فريقنا عن بديل</button><button class="full minor" onclick="advisor117.watch()">بلغني عند ظهور برنامج مشابه</button><small>المتابعة حسب الفلاتر المتاحة في أداة التنبيه، مش كل تفاصيل المستشار.</small>'+(draft?'<section id="advDraft117" class="card"><h3>راجع رسالة الاستفسار</h3><textarea readonly rows="8" aria-label="مسودة رسالة قبل فتح واتساب">'+esc(draft.text)+'</textarea><small>الرسالة مش هتتبعت لوحدها؛ تقدر تعدّلها جوه واتساب.</small><button class="primary full" onclick="advisor117.'+(draft.id?'open()':'openAsk()')+'">اختار طريقة التواصل</button></section>':'')}
 const labels=['مسافر مع مين؟','الميزانية','موعد السفر','المطار وأهم حاجة عندك','الترشيحات'];const stages='<ol class="advStages218" aria-label="مراحل اختيار الرحلة">'+labels.map((x,i)=>'<li '+(i===step?'aria-current="step"':'')+' data-stage218="'+(i<step?'done':i===step?'current':'pending')+'"><b>'+esc(x)+'</b><small>'+(i<step?'تم':i===step?'الخطوة الحالية':'متبقية')+'</small></li>').join('')+'</ol>';return head('خلينا نساعدك')+'<section class="adv117 card">'+stages+'<div class="advProgress117" role="progressbar" aria-valuemin="1" aria-valuemax="5" aria-valuenow="'+(step+1)+'" aria-label="خطوة '+(step+1)+' من 5">'+[0,1,2,3,4].map(i=>'<i '+(i<=step?'class="on"':'')+'></i>').join('')+'</div><small>خطوة '+(step+1)+' من 5</small><h2>'+['مين هيسافر؟','هنحسبها معاك','إمتى؟','المطار وأهم حاجة عندك','اختياراتك'][step]+'</h2>'+content+'<div class="actions"><button onclick="advisor117.backStep()">رجوع</button>'+(step<4?'<button class="primary" onclick="advisor117.next()">التالي</button>'+(touched?'<button class="minor" type="button" onclick="advisor117.reset()">ابدأ من جديد</button>':''):'<button onclick="advisor117.reset()">ابدأ من جديد</button>')+'</div></section>';
}
/* R296: expose only the existing deterministic public advisor/offer actions.
 * No alteration of the current guided advisor state, no privileged API. */
function chatSearch296(raw){
 if(window.SafirControl81&&!window.SafirControl81.fresh())return {error:'البيانات بتتحدث دلوقتي. جرّب تاني قبل ما تختار.'};
 const c=safeSpec231(raw);
 if(raw?.budget!==undefined&&c.budget===undefined)return {error:'راجع مبلغ الميزانية بالجنيه.'};
 if(c.budget!==undefined&&!c.basis)return {error:'الفلوس دي للفرد ولا إجمالي الأسرة؟'};
 if(c.basis==='total'&&!c.adults)return {error:'كام بالغ مسافر معاك عشان أحسب إجمالي الميزانية؟'};
 if(raw?.origin&&!c.origin)return {error:'المطار ده محتاج اختيار مباشر من البحث؛ مش هنغيّر المطار من عندنا.'};
 if(raw?.season&&!c.season)return {error:'حدد الموسم من البحث، عشان ما نبدّلش الموعد المطلوب.'};
 const n=c.adults||1,r=c.room??0;
 if(!c.adults&&r!==0)return {error:'كام بالغ مسافر معاك عشان نحدد التسكين الخاص؟'};
 if(!validRoom139(r,n))return {error:trip72Occupancy114({r,a:n})};
 const x={...blank(),party:n===1?'فرد':'أسرة',adults:n,room:r,budget:c.budget!==undefined?String(c.budget):'',basis:c.basis||'person',season:c.season||'',from:c.from||'',to:c.to||'',airport:c.origin==='القاهرة'?'cairo':c.origin?'borg':'',priority:c.priority||'price',duration:c.duration||0,airportMode:c.airportMode||'required',dateMode:c.dateMode||'required',kids:c.kids||0,babies:c.babies||0,install:c.install===true,hotel:c.hotel||'',company:c.company||'',destination:c.destination||'',all:true};
 const m=match(data(),x,rules());if(m.error)return {error:m.error};
 return {matches:m.matches.map(v=>v.o.id),alternatives:m.alternatives.map(v=>v.o.id),room:r,n, note:(c.season==='رمضان كامل'?'البرامج المعلنة باسم رمضان كامل؛ راجع تاريخ السفر والعودة الفعلي لأن الاسم مش ضمان إن الرحلة تشمل كل يوم من الشهر. ':'')+'الأسعار للفرد في '+roomPriceLabel114(r).replace('سعر الفرد في ','')+'؛ '+(c.basis==='total'?'الترشيح على إجمالي البالغين اللي اخترته. ':'')+'التوافر والتكلفة النهائية عند الاستفسار.'};
}
function chatCard296(id,r=0){
 if(!/^[A-Za-z0-9_-]{1,120}$/.test(id)||![0,1,2].includes(r)||window.SafirControl81&&!window.SafirControl81.fresh())return null;
 const o=activeBooking112(id);if(!o||!rules().eligible(o)||rules().hidden(o)||!Number.isFinite(o.prices?.[r])||o.prices[r]<=0||DurationPrice119.currency(o)!=='EGP')return null;
 const a=window.SafirArtModel238?.(o,r),image=window.SafirTripPhoto235?.(o);if(!a||typeof image!=='string'||!/^card-photos234\/\d{3}\.webp$/.test(image))return null;
 const num=window.SafirProgramReference173?.display?.(o)||'';
 return {id,title:a.title,company:companyName(o),logo:verifiedLogo105(o.company,o.license),number:num,hotel:o.hotel||'',madina:o.madina||'',date:a.date,duration:a.duration,airport:o.airport||'',price:a.price,per:o.prices[r],basis:a.basis,install:o.installments===true,image,url:publicTripURL49(o),caution:priceCaution95(o)||''};
}
function chatAction296(action,id,r=0,ensure=false){
 const c=chatCard296(id,r);if(!c)return null;
 if(action==='details'){window.SafirCardOpen235?.(id,r);return true}
 if(action==='favorite'){if(!ensure||!fav.includes(id))toggleState121(id,true);return fav.includes(id)}
 if(action==='compare'){if(!pair.includes(id))toggleState121(id,false);return pair.includes(id)}
 if(action==='inquiry'){openBooking112(id);return true}
 if(action==='image'){share69Open(id);return true}
 return null;
}
function chatCalculation296(id,c={},install=false){
 const o=activeBooking112(id);if(!o||window.SafirControl81&&!window.SafirControl81.fresh())return {error:'محتاجين نراجع بيانات البرنامج الحالية.'};
 const a=Number(c.adults),r=Number.isInteger(c.room)?c.room:0;
 if(!Number.isInteger(a)||a<1||a>50)return {error:'كام بالغ مسافر معاك؟'};
 if(!validRoom139(r,a))return {error:trip72Occupancy114({r,a})};
 if(!chatCard296(id,r))return {error:'سعر التسكين ده مش متاح للحساب.'};
 const s=trip81Norm({r,a,c:0,i:0,pay:install?'installment':'ask',quote:trip72Price(o,r),fromLink:false}),f=trip81Family(o,s);
 if(f.adult===null)return {error:'محتاجين نراجع سعر الغرفة.'};
 const x={room:r,a,total:f.adult,per:f.n,note:'حساب البالغين فقط، '+roomPriceLabel114(r).replace('سعر الفرد في ','')+'؛ مش إجمالي حجز مؤكد.'};
 if(install){const t=installmentTerms137(o,s);if(t)x.terms={down:t.down,left:t.left,regular:t.regular,last:t.last,months:t.months};else x.installUnavailable=true}
 return x;
}
function chatCompareLink296(ids,r=0,a=1){if(!Array.isArray(ids)||ids.length!==2||ids[0]===ids[1]||!ids.every(id=>chatCard296(id,r)))return '';const u=new URL('https://safiralharamain.com/umrah-catalogue/web-r1/');u.searchParams.set('compare',ids.join(','));u.searchParams.set('room',String(r));u.searchParams.set('adults',String(Number.isInteger(a)&&a>=1&&a<=50?a:1));return u.href}
window.SafirAdvisor296Catalog=Object.freeze({parse(raw,service='umrah'){return window.SafirSentence231.parse(raw,{names:names231(),service})},search:chatSearch296,card:chatCard296,action:chatAction296,calculate:chatCalculation296,compareLink:chatCompareLink296});
return {blank,validate,match,near,airportOf,page,start,reset,resumeStatus,edit240,saveChoice240,forgetChoice240,restoreChoice240,resumeMarkup240,set,next,backStep,details,preview,open,ask,watch,openAsk,applySuggestion,suggestions180,priorityEvidence180,readSentence231,setSentence231,clearSentence231,applySentence231,restoreSentence231,showAll231,share231,setMinor236,toggleResult236};
})();
function advisor117Page(){return advisor117.page()}
window.addEventListener('safir-entry-state206',()=>{if(window.safirAccountStore65?.active()||['pending','account'].includes(window.SafirEntryState206?.()))document.querySelectorAll('[data-advisor-resume240]').forEach(e=>e.remove())});
(()=>{const query=new URLSearchParams(location.search);if(query.get('advisor231')!=='1'||['trip','firm','results','catalog','compare','section'].some(k=>query.has(k)))return;let tries=0;const timer=setInterval(()=>{if(++tries>100){clearInterval(timer);return}if(typeof go==='function'&&typeof active==='string'&&!document.getElementById('portalBootR27')&&document.getElementById('page')?.childElementCount){clearInterval(timer);if(advisor117.restoreSentence231())advisor117.start()}},100)})();
function advisor117Button(){const s=advisor117.resumeStatus();return advisor117.resumeMarkup240()+'<button class="advEntry117" onclick="advisor117.start()"><b>'+(s.touched?'كمل اختياراتك مع المستشار':'مش عارف تختار؟ خلينا نساعدك')+'</b><small>'+(s.touched?'اختياراتك لسه محفوظة · خطوة '+(s.step+1)+' من 5':'جاوب خطوات بسيطة واختار من عروض حقيقية مناسبة ليك')+'</small><span aria-hidden="true">←</span></button>'}

let marketAlert117=0,marketScanned117=false;
function marketOpts117(){return {offers:()=>data(),storage:webStore,now:()=>Date.now(),eligible:o=>!viewLocal&&publicEligibleOffer105(o)&&!isHidden102(o),partial:partialCost106,defaultCurrency:"EGP",ownerSource:o=>isAslBrand105(o.company),openOffer:(id,r)=>{const o=activeBooking112(id);if(!o)return notice("العرض لم يعد متاحًا؛ راجع النتائج الحالية.");if(Number.isInteger(r)&&r>=0&&r<3&&trip72Price(o,r)>0){room=r;const prior=trip72States.get(id);persons=prior?.a??1;trip72States.set(id,trip81Norm({...prior,r,a:persons,pay:prior?.pay??"ask",quote:trip72Price(o,r),fromLink:false}))}go("details",id)}}}
function market117Page(){return head("مؤشر الأسعار وصياد الفرص")+'<div id="market117Root"></div>'}
function market117Draw(){if($("market117Root"))UmrahMarket117.mount($("market117Root"),marketOpts117())}
function market117Button(){if(!marketScanned117&&!viewLocal&&(!window.SafirControl81||window.SafirControl81.fresh())){marketScanned117=true;try{marketAlert117=UmrahMarket117.scan(marketOpts117()).alerts.length}catch(e){}}return '<button class="advEntry117 marketEntry117" onclick="go(&quot;market117Page&quot;)"><b>مؤشر الأسعار وصياد الفرص'+(marketAlert117&&(!window.SafirControl81||window.SafirControl81.fresh())?' · '+marketAlert117+' فرصة جديدة':'')+'</b><small>شوف أسعار متقاربة واحفظ بحثك على جهازك</small><span aria-hidden="true">←</span></button>'}
