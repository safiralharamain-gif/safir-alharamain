// Match only published active offers; no inference from absent fields.
const advisor117=(()=>{
const blank=()=>({party:'أسرة',adults:2,room:2,kids:0,babies:0,budget:'',basis:'person',season:'',from:'',to:'',airport:'',priority:'price',duration:0,mobility:false,install:false,hotel:'',company:'',destination:'',all:false});
let p=blank(),step=0,draft=null,touched=false,sentence='',readback=null;
const clean=s=>String(s??'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\u064b-\u065f]/g,'').trim();
const date=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const pos=n=>Number.isFinite(n)&&n>0;
const airportOf=o=>{let s=clean(o.airport);return ['برج العرب','مطار برج العرب'].includes(s)?'borg':['القاهره','مطار القاهره'].includes(s)?'cairo':''};
const costReview=(o,partial)=>partial(o)||(/الشركة والمطار غير مذكورين/.test(String(o.flight||''))&&!/تذكرة الطيران|يشمل الطيران|شامل الطيران/.test(String(o.included||'')));
const seasons=['رجب','شعبان','رمضان','العشر الأواخر','شوال'];
const priorities180=Object.freeze({price:'الأوفر لنفس المدة',short:'أقصر مدة معلنة',early:'أقرب موعد محدد',near:'أقرب مسافة معلنة',hotel:'أعلى تصنيف رسمي للفندقين',senior:'فنادق بها تجهيزات إتاحة معلنة',direct:'طيران مباشر مذكور بالإعلان',family:'فنادق تعلن غرفًا عائلية'});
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
 if(x.season&&!seasons.includes(x.season)||!['','borg','cairo'].includes(x.airport)||!Object.prototype.hasOwnProperty.call(priorities180,x.priority))return 'راجع اختياراتك.';
 return '';
}
const near=o=>{ // Only a structured advertised distance; never infer it from a hotel's name or neighbourhood.
 let s=clean(o.distance);let m=s.match(/^(\d+(?:\.\d+)?)\s*(متر|م|km|كيلومتر|كم|m)$/i);if(!m)return null;let n=+m[1]*(/^(كم|كيلومتر|km)$/i.test(m[2])?1000:1);return pos(n)?n:null;
};
function match(rows,x,opts={}){
 const error=validate(x);if(error)return {error,matches:[],count:0};
 const partial=opts.partial||(()=>false),eligible=opts.eligible||(()=>true),hidden=opts.hidden||(()=>false);
 let a=[],alternatives=[];
 for(const o of rows||[]){
  if(!o||!eligible(o)||hidden(o)||!pos(o.prices?.[x.room])||DurationPrice119.currency(o)!=='EGP')continue;
  const review=costReview(o,partial)||!eligiblePrice95(o,x.room),why=[];if(review)why.push(priceCaution95(o)||'لا تتوافر مدة وأساس تكلفة صالحان للمقارنة السعرية.');
  let per=o.prices[x.room],d=near(o),total=per*x.adults;
  if(x.kids&&!pos(o.kid)||x.babies&&!pos(o.baby))continue;
  total+=x.kids*(o.kid||0)+x.babies*(o.baby||0);
  if(x.budget!==''&&(x.basis==='total'?total:per)>+x.budget)continue;
  if(x.season&&!clean([o.title,o.period,o.season].join(' ')).includes(clean(x.season)))continue;
  if(x.hotel&&![o.hotel,o.madina].some(v=>clean(v)===clean(x.hotel)))continue;
  if(x.company&&clean(companyName(o))!==clean(x.company))continue;
  if(x.destination==='مكة'&&!o.hotel||x.destination==='المدينة'&&!o.madina)continue;
  if(x.from&&(!date(o.start)||o.start<x.from)||x.to&&(!date(o.start)||o.start>x.to))continue;
  if(x.install&&o.installments!==true)continue;
  if(x.airport&&airportOf(o)!==x.airport){if(airportOf(o)||o.airport&&!/غير (?:مذكور|محدد|معلن|معروف)/.test(String(o.airport)))continue;why.push('مطار السفر غير مؤكد؛ تأكد من المطار المناسب ليك.');}
  if(x.mobility&&o.accessibilityConfirmed!==true)continue;
  if(x.duration&&DurationPrice119.duration(o)!==x.duration)continue;if(x.priority==='price'&&!why.length&&!eligiblePrice95(o,x.room))continue;
  if(x.priority==='near'&&d===null||x.priority==='short'&&!pos(o.days)||x.priority==='early'&&!date(o.start))continue;
  const evidence=priorityEvidence180(o,x.priority);if(!evidence)continue;
  const row={o,per,total,d,why,evidence};if(why.length)alternatives.push(row);else a.push(row);
 }
 alternatives.sort((u,v)=>String(u.o.start||'9999').localeCompare(String(v.o.start||'9999'))||String(u.o.id).localeCompare(String(v.o.id)));
 const alt=alternatives.slice(0,3),altCount=new Set(alternatives.map(r=>r.o.id)).size;let by=(u,v)=>['hotel','senior','direct','family'].includes(x.priority)?v.evidence.score-u.evidence.score||u.o.days-v.o.days||u.total-v.total:x.priority==='short'?u.o.days-v.o.days||u.total-v.total:x.priority==='early'?u.o.start.localeCompare(v.o.start)||u.total-v.total:x.priority==='near'?u.d-v.d||u.total-v.total:(u.o.days-v.o.days||u.total-v.total);
 a.sort((u,v)=>by(u,v)||String(u.o.id).localeCompare(String(v.o.id)));
 const seen=new Set, chosen=[];for(let row of a){let key=[clean(row.o.hotel),clean(row.o.madina),row.o.start||clean(row.o.period),row.o.days,airportOf(row.o)].join('|');if(seen.has(key))continue;seen.add(key);chosen.push(row)}
 if(x.priority==='price'){let ds=[...new Set(chosen.map(r=>r.o.days))];let target=ds.includes(15)?15:ds[0];let same=chosen.filter(r=>r.o.days===target);return resultShape180(same,alt,alternatives,altCount,x)}return resultShape180(chosen,alt,alternatives,altCount,x);
}
function resultShape180(rows,topAlt,allAlt,altCount,x){
 const value=r=>x.basis==='total'?r.total:r.per,min=rs=>rs.length?Math.min(...rs.map(value)):null;
 return {matches:x.all?rows:rows.slice(0,3),count:rows.length,alternatives:x.all?allAlt:topAlt,alternativeCount:altCount,minConfirmed:min(rows),minAdvertised:min(allAlt)};
}
function suggestions180(rows,x,opts){
 const base=match(rows,x,opts);if(base.error||base.count)return [];
 const a=[],currentAlt=base.alternativeCount||0;
 function add(key,label,change){const next={...x,...change},r=match(rows,next,opts);if(!r.error&&(r.count>0||(r.alternativeCount||0)>currentAlt))a.push({key,label,change,count:r.count,alternatives:r.alternativeCount||0});}
 if(x.budget!==''&&pos(+x.budget)){const unbound=match(rows,{...x,budget:''},opts),minimum=unbound.minConfirmed??unbound.minAdvertised;if(Number.isSafeInteger(Math.ceil(minimum))&&minimum>+x.budget&&minimum<=100000000)add('budget','زود الميزانية '+fmt(Math.ceil(minimum)-+x.budget)+' لتصبح '+fmt(Math.ceil(minimum)),{budget:String(Math.ceil(minimum))})}
 if(x.airport)add('airport','غيّر مطار السفر إلى '+(x.airport==='borg'?'القاهرة':'برج العرب'),{airport:x.airport==='borg'?'cairo':'borg'});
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
function suggestionMarkup180(){const items=suggestions180(data(),p,rules());return items.length?'<section class="card"><h3>تعديل بسيط ممكن يساعدك</h3><small>عدد النتائج محسوب قبل تغيير الاختيار من البيانات الحالية؛ البدائل ليست أسعارًا نهائية.</small>'+items.map(x=>'<button type="button" class="minor full" onclick="advisor117.applySuggestion('+esc(JSON.stringify(x.key))+')">'+esc(x.label)+'<br><small>'+esc('مطابق: '+programsLabel122(x.count))+' · '+esc('بدائل تحتاج تأكيدًا: '+programsLabel122(x.alternatives))+'</small></button>').join('')+'</section>':''}
const start=()=>{window.safirSectionResume218?.('advisor117Page');go('advisor117Page')};const reset=()=>{p=blank();step=0;draft=null;touched=false;sentence='';readback=null;if(active==='advisor117Page'){render();document.querySelector('.adv117')?.scrollIntoView({block:'start',behavior:'auto'})}else go('advisor117Page')};const resumeStatus=()=>({step,touched});
function set(k,v){if(!(k in p))return;touched=true;p[k]=['room','adults','kids','babies','duration'].includes(k)?Number(v):v;draft=null;if(k!=='all')p.all=false;if(k==='room'||k==='adults'){const info=document.getElementById('advRoom139');if(info)info.textContent=trip72Occupancy114({r:p.room,a:p.adults});roomLabels139(document.getElementById('adv82-room'),p.adults)}if(k==='party'&&v==='فرد'){p.adults=1;render()}}
const partyLine=()=>p.party+' · '+trip77Adults(p.adults)+(p.kids?' · '+p.kids+' طفل':'')+(p.babies?' · '+p.babies+' رضيع':'')+' · تسكين '+rooms[p.room];
const needLine=()=>[partyLine(),p.budget!==''?'ميزانية '+fmt(+p.budget)+' '+(p.basis==='total'?'إجمالي المجموعة':'للبالغ'):null,p.season,p.from||p.to?'السفر '+(p.from||'أي بداية')+' حتى '+(p.to||'أي نهاية'):null,p.airport?'مطار '+(p.airport==='borg'?'برج العرب':'القاهرة'):null,p.install?'تقسيط معلن فقط':null,p.duration?daysLabel122(p.duration):null,priorities180[p.priority],p.mobility?'أحتاج تأكيد سهولة الوصول':null,p.hotel?'الفندق: '+p.hotel:null,p.company?'الشركة: '+p.company:null,p.destination?'المدينة: '+p.destination:null].filter(Boolean).join(' · ');
const validateStep=()=>validate(p);
function next(){if(validateStep()){const bad=['adults','kids','babies'].find((k,i)=>!Number.isInteger(p[k])||p[k]<(i===0?1:0)||p[k]>50);const id=bad?'adv82-'+bad:p.budget!==''&&(!Number.isSafeInteger(+p.budget)||+p.budget<1||+p.budget>100000000)?'adv82-budget':p.from&&p.to&&p.from>p.to?'adv82-to':'';if(id&&document.getElementById(id))return window.SafirRequest66.invalid(id,validateStep());return notice(validateStep())}if(step<4){step++;touched=true}draft=null;render()}
function backStep(){if(step>0){step--;draft=null;render()}else goBack()}
function findResult(id){const r=result();return [...r.matches,...(r.alternatives||[])].find(x=>x.o.id===id)}
function advisorSelection126(o){return trip81Norm({r:p.room,a:p.adults,c:p.kids,i:p.babies,pay:p.install?'installment':'ask',quote:trip72Price(o,p.room),fromLink:false})}
function setTrip(o){room=p.room;persons=p.adults;trip72States.set(o.id,advisorSelection126(o))}
function details(id){const r=findResult(id);if(!r)return notice('العرض اتغير؛ حدّث الاختيار.');if(p.kids>20||p.babies>20)return window.SafirRequest66.startAdvisor({...p});setTrip(r.o);go('details',id)}
function preview(id){let r=findResult(id);if(!r)return notice('العرض اتغير، حدّث الاختيار.');if(p.kids>20||p.babies>20)return window.SafirRequest66.startAdvisor({...p});const context126=[p.budget!==''?'ميزانية البحث الأصلية: '+fmt(+p.budget)+' '+(p.basis==='total'?'للمجموعة':'للفرد'):null,p.season?'الموسم المطلوب: '+p.season:null,p.airport?'المطار المطلوب: '+(p.airport==='borg'?'برج العرب':'القاهرة'):null,p.mobility?'أحتاج تأكيد سهولة الوصول':null,p.hotel?'الفندق المطلوب: '+p.hotel:null,p.company?'الشركة المطلوبة: '+p.company:null,p.destination?'المدينة: '+p.destination:null,p.from||p.to?'الفترة المطلوبة: '+p.from+' - '+p.to:null,p.duration?'المدة المطلوبة: '+daysLabel122(p.duration):null].filter(Boolean).join('\n');draft={id,signature:snapshot115(r.o),context126,text:trip77InquiryText(r.o,advisorSelection126(r.o),context126)};render();document.getElementById('advDraft117')?.scrollIntoView({block:'nearest'})}
function open(){if(!draft)return;let r=findResult(draft.id);if(!r||snapshot115(r.o)!==draft.signature){draft=null;render();return notice('العرض اتغير؛ اختار من جديد.')}setTrip(r.o);openBooking112(draft.id,'',draft.context126)}
function ask(){window.SafirRequest66.startAdvisor({...p})}
function watch(){window.SafirWatch134?.openAdvisor({...p})}
function openAsk(){if(draft&&!draft.id)openBooking112('',draft.text)}
function reasons(r,alternative=false){
 const o=r.o,days=DurationPrice119.duration(o),lines=['التسكين '+rooms[p.room]+': سعر الفرد معلن '+fmt(r.per)];
 if(p.kids||p.babies)lines.push('سعر الأطفال والرضّع المطلوبين مذكور حسب الإعلان؛ راجع الأعمار والتسكين');
 if(p.budget!==''){const v=p.basis==='total'?r.total:r.per;lines.push((alternative?'البنود المعلنة فقط':'السعر المعلن')+' '+fmt(v)+' '+(p.basis==='total'?'للمجموعة':'للبالغ الواحد')+' ضمن الحد '+fmt(+p.budget)+(alternative?'؛ لا نؤكد الميزانية الكاملة':'') )}
 if(p.season)lines.push('الموسم المذكور في الإعلان مطابق لاختيارك: '+p.season);
 if(p.from||p.to)lines.push('موعد السفر المعلن '+o.start+' داخل الفترة اللي اخترتها');
 if(p.airport&&airportOf(o)===p.airport)lines.push('مطار المغادرة مطابق: '+(p.airport==='borg'?'برج العرب':'القاهرة'));
 if(p.duration&&days===p.duration)lines.push('مدة الرحلة المعلنة مطابقة: '+daysLabel122(days));
 if(p.install&&o.installments===true)lines.push('التقسيط مذكور بالإعلان؛ شروطه حسب تأكيد الشركة');
 if(p.mobility&&o.accessibilityConfirmed===true)lines.push('سهولة الوصول مذكورة بالإعلان');
 if(r.evidence?.text)lines.push(r.evidence.text);
 if(!alternative){
  if(p.priority==='price')lines.push('ترتيب حسب السعر المعلن لنفس مدة '+daysLabel122(days)+'؛ مش تقييمًا لجودة الخدمات');
  if(p.priority==='short'&&days)lines.push('المدة المعلنة '+daysLabel122(days));
  if(p.priority==='early')lines.push('الموعد المعلن '+o.start);
  if(p.priority==='near'&&r.d!==null)lines.push('المسافة المعلنة '+r.d+' متر؛ مش قياس طريق المشي');
 }
 return '<div class="advWhy79"><strong>ليه البرنامج ده مناسب ليك'+(alternative?' جزئيًا':'')+'؟</strong><ul>'+lines.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'
}

function names231(){const out=[];for(const o of data().filter(rules().eligible)){for(const v of [o.hotel,o.madina])if(v&&v.length<=100)out.push({kind:'hotel',name:v});const v=companyName(o);if(v&&v.length<=100)out.push({kind:'company',name:v})}return out.filter((v,i,arr)=>arr.findIndex(x=>x.kind===v.kind&&x.name===v.name)===i)}
function readSentence231(){sentence=document.getElementById('advSentence231')?.value||'';const X=window.SafirServiceSentence234;readback=X?.detect(sentence).length?X.parse(sentence,{names:names231()}):window.SafirSentence231.parse(sentence,{names:names231()});render();const box=document.getElementById('advSentenceReview231');if(readback?.cross&&box)X.review(box,readback,(spec,status)=>{if(!X.navigate(spec))status.textContent='راجع الاختيارات قبل المتابعة.'});box?.scrollIntoView({block:'nearest'})}
function setSentence231(v){sentence=v;readback=null;const el=document.getElementById('advSentenceReview231');if(el)el.replaceChildren()}
function clearSentence231(k){if(!['hotel','company','destination'].includes(k))return;p[k]='';render()}
function sentenceBox231(){const Q=window.SafirSentence231;if(!Q)return '';const r=readback;if(r?.cross)return '<section class="card"><h3>قولنا طلبك بالمصري</h3><label>اكتب احتياجك<textarea id="advSentence231" rows="3" maxlength="400" oninput="advisor117.setSentence231(this.value)">'+esc(sentence)+'</textarea></label><button type="button" onclick="advisor117.readSentence231()">اقرأ طلبك</button><div id="advSentenceReview231" aria-live="polite"></div>'+clearFilters231()+'</section>';if(!r)return '<section class="card"><h3>قولنا طلبك بالمصري</h3><label>اكتب احتياجك<textarea id="advSentence231" rows="3" maxlength="400" oninput="advisor117.setSentence231(this.value)" placeholder="عمرة من برج العرب في يناير 2027، 15 يوم، رباعي، بميزانية 55000 للفرد">'+esc(sentence)+'</textarea></label><button type="button" onclick="advisor117.readSentence231()">اقرأ طلبك</button><div id="advSentenceReview231" aria-live="polite"></div>'+clearFilters231()+'</section>';return '<section class="card"><h3>قولنا طلبك بالمصري</h3><label>اكتب احتياجك<textarea id="advSentence231" rows="3" maxlength="400" oninput="advisor117.setSentence231(this.value)">'+esc(sentence)+'</textarea></label><button type="button" onclick="advisor117.readSentence231()">اقرأ طلبك</button><div id="advSentenceReview231" aria-live="polite"><h4>فهمنا من طلبك</h4><ul>'+Object.entries(r.criteria).filter(([k])=>Q.labels[k]).map(([k,v])=>'<li>'+esc(Q.labels[k]+': '+Q.describe(k,v))+'</li>').join('')+'</ul>'+(r.criteria.yearReview?'<p>اختارنا أقرب سنة ميلادية للشهر؛ راجع التواريخ قبل التطبيق.</p>':'')+r.issues.map(x=>'<p class="notice">'+esc(x)+'</p>').join('')+(!r.issues.length&&r.found.length?'<button class="primary" type="button" onclick="advisor117.applySentence231()">راجع وطبّق الاختيارات</button>':'<p>عدّل الجملة أو استخدم الحقول اليدوية؛ لم نطبّق أي شرط تلقائيًا.</p>')+'</div>'+clearFilters231()+'</section>'}
function clearFilters231(){return ['hotel','company','destination'].filter(k=>p[k]).map(k=>'<button type="button" class="minor" onclick="advisor117.clearSentence231('+esc(JSON.stringify(k))+')">'+esc(p[k])+' ×</button>').join('')}
function safeSpec231(raw){const c=raw||{},out={};for(const k of ['adults','kids','babies','duration','budget','room'])if(Number.isInteger(c[k])&&c[k]>=(['room','kids','babies'].includes(k)?0:1)&&c[k]<=(['adults','kids','babies'].includes(k)?50:k==='duration'?99:k==='room'?2:100000000))out[k]=c[k];for(const k of ['from','to'])if(date(c[k]))out[k]=c[k];if(['person','total'].includes(c.basis))out.basis=c.basis;if(['الإسكندرية','برج العرب','القاهرة'].includes(c.origin))out.origin=c.origin;if(seasons.includes(c.season))out.season=c.season;if(c.install===true)out.install=true;if(Object.prototype.hasOwnProperty.call(priorities180,c.priority))out.priority=c.priority;if(['مكة','المدينة'].includes(c.destination))out.destination=c.destination;for(const k of ['hotel','company'])if(names231().some(x=>x.kind===k&&x.name===c[k]))out[k]=c[k];return out}
function applySentence231(){const q=readback;if(!q||q.issues.length||!q.found.length)return;const c=q.criteria;if(c.service==='domestic'){if(c.season||c.hotel||c.company)return notice('راجع بيانات الرحلة الداخلية في قسم الرحلات.');const u=new URL('services/travel.html',location.href);u.search='';u.hash='';const allowed=['destination','origin','adults','duration','from','to','budget','basis','room'];for(const k of allowed)if(c[k]!==undefined)u.searchParams.set('sentence_'+k,String(c[k]));location.assign(u.href);return}applySpec231(safeSpec231(c));render()}
function applySpec231(c){p={...p,hotel:c.hotel||'',company:c.company||'',destination:c.destination||'',...Object.fromEntries(['adults','kids','babies','duration','from','to','season','basis','room','install','priority'].filter(k=>c[k]!==undefined).map(k=>[k,c[k]])),...(c.budget!==undefined?{budget:String(c.budget)}:{}),...(c.origin?{airport:c.origin==='القاهرة'?'cairo':'borg'}:{}),all:false};if(c.adults===1)p.party='فرد';else if(c.adults>1)p.party='أسرة';touched=true;draft=null;readback=null;step=0}
function showAll231(){p.all=!p.all;render()}
function share231(){const c=safeSpec231({kids:p.kids,babies:p.babies,install:p.install,priority:p.priority,adults:p.adults,duration:p.duration,budget:p.budget===''?undefined:+p.budget,room:p.room,from:p.from,to:p.to,basis:p.basis,origin:p.airport==='borg'?'برج العرب':p.airport==='cairo'?'القاهرة':undefined,hotel:p.hotel,company:p.company,destination:p.destination,season:p.season});const u=new URL('https://safiralharamain.com/umrah-catalogue/web-r1/');u.searchParams.set('advisor231','1');for(const [k,v]of Object.entries(c))u.searchParams.set('as_'+k,String(v));const el=document.getElementById('advShare231');if(el){el.hidden=false;el.value=u.href;el.select()}}
function restoreSentence231(){const q=new URLSearchParams(location.search);if(q.get('advisor231')!=='1')return false;const raw={};for(const k of ['adults','kids','babies','duration','budget','room'])if(q.has('as_'+k)&&/^\d+$/.test(q.get('as_'+k)))raw[k]=Number(q.get('as_'+k));for(const k of ['from','to','basis','origin','hotel','company','destination','season','priority'])if(q.has('as_'+k))raw[k]=q.get('as_'+k);if(q.get('as_install')==='true')raw.install=true;applySpec231(safeSpec231(raw));return true}

function page(){
 let content='';
 if(step===0)content=sentenceBox231()+select('مين مسافر معاك؟','party',[['فرد','لوحدي'],['أسرة','مع الأسرة'],['أصدقاء','مع أصحاب'],['مجموعة','مجموعة']])+ '<div class="pair">'+input('عدد البالغين','adults','number','min="1" max="50"')+select('تسكين مفضل','room',rooms.map((r,i)=>[i,r+(validRoom139(i,p.adults)?'':' · غير مناسب للعدد')]))+'</div><p id="advRoom139" role="status">'+esc(trip72Occupancy114({r:p.room,a:p.adults}))+'</p><div class="pair">'+input('أطفال (إن وجد)','kids','number','min="0" max="50"')+input('رضّع (إن وجد)','babies','number','min="0" max="50"')+'</div><small>هنحسب الأسعار المعلنة لكل شخص؛ توزيع الغرف والخصوصية وأعمار الأطفال تحتاج اتفاقًا مع المكتب.</small>';
 if(step===1)content=select('الميزانية','basis',[['person','للبالغ الواحد'],['total','إجمالي المجموعة']])+input('الحد الأقصى بالجنيه (اختياري)','budget','number','min="1" max="100000000" inputmode="numeric"')
 if(step===1)content+=check('تقسيط معلن فقط (إن وجد)','install')+'<small>هنفصل البدائل اللي ناقصها تأكيد عن الترشيحات؛ السعر المعلن مش فاتورة نهائية.</small>';
 if(step===2)content=select('الموسم (حسب المُعلن)','season',[['','أي موسم'],...seasons.map(s=>[s,s])])+'<div class="pair">'+input('السفر من','from','date')+input('السفر حتى','to','date')+'</div>';
 if(step===3)content=select('مطار السفر','airport',[['','أي مطار'],['borg','برج العرب فقط'],['cairo','القاهرة فقط']])+select('مدة الرحلة','duration',[[0,'أي مدة · كل مدة لوحدها'],...[...new Set(data().filter(o=>rules().eligible(o)&&!rules().hidden(o)).map(o=>DurationPrice119.duration(o)).filter(Boolean))].sort((a,b)=>a-b).map(n=>[n,daysLabel122(n)])])+select('الأولوية','priority',Object.entries(priorities180).map(([k,v])=>[k,k==='price'?v+' (15 يومًا لو موجودة)':v]))+check('سهـولة وصول مؤكدة شرط أساسي','mobility')+'<small>أي شرط غير موثق يستبعد العرض؛ لا نفترض مسافة أو سهولة وصول أو تقسيط. الأولويات الجديدة تعتمد على وثائق الفندقين أو الإعلان فقط؛ لا تعني ضمان الغرف.</small>';
 if(step===4){let r=result();content='<h3>ترشيحاتك المناسبة</h3><p>'+esc(needLine())+'</p><small>النتائج من عروض الكتالوج النشطة. التوفر وتفاصيل السعر حسب وقت الحجز، ولا يعني الترشيح وجود مقاعد مؤكدة.</small>'+(!r.matches.length?'<p class="notice">ملقيناش عرضًا بيحقق كل الشروط المعلنة. جرّب تعدّل اختيارك أو اطلب مساعدة من فريقنا.</p>'+suggestionMarkup180():r.matches.map(x=>'<article class="card advResult117"><strong>'+esc(x.o.title)+'</strong><span>'+esc(companyName(x.o))+' · '+esc(x.o.start||x.o.period)+'</span><span>'+esc(x.o.hotel||'فندق غير محدد')+' · '+esc(x.o.airport||'مطار غير محدد')+'</span><b>'+fmt(x.per)+' / بالغ · '+fmt(x.total)+' إجمالي معلن</b>'+reasons(x)+compactArtwork119(x.o)+'<div class="actions"><button onclick="advisor117.details('+esc(JSON.stringify(x.o.id))+')">التفاصيل</button><button class="shopBook112" onclick="advisor117.preview('+esc(JSON.stringify(x.o.id))+')">اطلب حجز مبدئي</button></div></article>').join(''))+((r.alternatives||[]).length?'<section class="card"><h3>بدائل محتاجة تأكيد</h3><small>دي مش ترشيحات مؤكدة داخل الميزانية الكاملة، ولا داخلة في ترتيب الأرخص.</small>'+r.alternatives.map(x=>'<article class="card advAlternative117"><strong>'+esc(x.o.title)+'</strong><span> · '+esc(companyName(x.o))+' · '+esc(x.o.start||x.o.period)+'</span><p>'+esc(x.o.hotel||'فندق غير محدد')+' · '+esc(x.o.airport||'مطار غير محدد')+'</p><b>'+fmt(x.per)+' / بالغ · '+fmt(x.total)+' للبنود المعلنة فقط</b>'+reasons(x,true)+'<p class="notice"><strong>لسه محتاج تأكيد:</strong> '+esc(x.why.join(' '))+'</p>'+compactArtwork119(x.o)+'<div class="actions"><button onclick="advisor117.details('+esc(JSON.stringify(x.o.id))+')">التفاصيل</button><button class="shopBook112" onclick="advisor117.preview('+esc(JSON.stringify(x.o.id))+')">استفسر عن الرحلة</button></div></article>').join('')+'</section>':'')+(r.count>3||r.alternativeCount>3?'<button class="full minor" onclick="advisor117.showAll231()">'+(p.all?'اعرض أول 3 ترشيحات':'اعرض كل النتائج')+'</button>':'')+'<button class="full minor" onclick="advisor117.share231()">شارك المعايير العامة (بدون احتياج الحركة)</button><input id="advShare231" hidden readonly aria-label="رابط البحث العام"><button class="full minor" onclick="advisor117.ask()">اسأل فريقنا عن بديل</button><button class="full minor" onclick="advisor117.watch()">بلغني عند ظهور برنامج مشابه</button>'+(draft?'<section id="advDraft117" class="card"><h3>راجع رسالة الاستفسار</h3><textarea readonly rows="8" aria-label="مسودة رسالة قبل فتح واتساب">'+esc(draft.text)+'</textarea><small>الرسالة لن تُرسل تلقائيًا، ويمكنك تعديلها داخل واتساب.</small><button class="primary full" onclick="advisor117.'+(draft.id?'open()':'openAsk()')+'">اختار طريقة التواصل</button></section>':'')}
 const labels=['طلبك والمسافرون','الميزانية','موعد السفر','الانطلاق والأولوية','الترشيحات'];const stages='<ol class="advStages218" aria-label="مراحل اختيار الرحلة">'+labels.map((x,i)=>'<li '+(i===step?'aria-current="step"':'')+' data-stage218="'+(i<step?'done':i===step?'current':'pending')+'"><b>'+esc(x)+'</b><small>'+(i<step?'تم':i===step?'الخطوة الحالية':'متبقية')+'</small></li>').join('')+'</ol>';return head('خلينا نساعدك')+'<section class="adv117 card">'+stages+'<div class="advProgress117" role="progressbar" aria-valuemin="1" aria-valuemax="5" aria-valuenow="'+(step+1)+'" aria-label="خطوة '+(step+1)+' من 5">'+[0,1,2,3,4].map(i=>'<i '+(i<=step?'class="on"':'')+'></i>').join('')+'</div><small>خطوة '+(step+1)+' من 5</small><h2>'+['مين هيسافر؟','هنحسبها معاك','إمتى؟','الانطلاق والأولوية','اختياراتك'][step]+'</h2>'+content+'<div class="actions"><button onclick="advisor117.backStep()">رجوع</button>'+(step<4?'<button class="primary" onclick="advisor117.next()">التالي</button>'+(touched?'<button class="minor" type="button" onclick="advisor117.reset()">ابدأ من جديد</button>':''):'<button onclick="advisor117.reset()">ابدأ من جديد</button>')+'</div></section>';
}
return {blank,validate,match,near,airportOf,page,start,reset,resumeStatus,set,next,backStep,details,preview,open,ask,watch,openAsk,applySuggestion,suggestions180,priorityEvidence180,readSentence231,setSentence231,clearSentence231,applySentence231,restoreSentence231,showAll231,share231};
})();
function advisor117Page(){return advisor117.page()}
(()=>{const query=new URLSearchParams(location.search);if(query.get('advisor231')!=='1'||['trip','firm','results','catalog','compare','section'].some(k=>query.has(k)))return;let tries=0;const timer=setInterval(()=>{if(++tries>100){clearInterval(timer);return}if(typeof go==='function'&&typeof active==='string'&&!document.getElementById('portalBootR27')&&document.getElementById('page')?.childElementCount){clearInterval(timer);if(advisor117.restoreSentence231())advisor117.start()}},100)})();
function advisor117Button(){const s=advisor117.resumeStatus();return '<button class="advEntry117" onclick="advisor117.start()"><b>'+(s.touched?'كمل اختياراتك مع المستشار':'مش عارف تختار؟ خلينا نساعدك')+'</b><small>'+(s.touched?'احتفظنا باختياراتك أثناء التصفح · خطوة '+(s.step+1)+' من 5':'جاوب خطوات بسيطة واختار من عروض حقيقية مناسبة ليك')+'</small><span aria-hidden="true">←</span></button>'}

let marketAlert117=0,marketScanned117=false;
function marketOpts117(){return {offers:()=>data(),storage:webStore,now:()=>Date.now(),eligible:o=>!viewLocal&&publicEligibleOffer105(o)&&!isHidden102(o),partial:partialCost106,defaultCurrency:"EGP",ownerSource:o=>isAslBrand105(o.company),openOffer:(id,r)=>{const o=activeBooking112(id);if(!o)return notice("العرض لم يعد متاحًا؛ راجع النتائج الحالية.");if(Number.isInteger(r)&&r>=0&&r<3&&trip72Price(o,r)>0){room=r;const prior=trip72States.get(id);persons=prior?.a??1;trip72States.set(id,trip81Norm({...prior,r,a:persons,pay:prior?.pay??"ask",quote:trip72Price(o,r),fromLink:false}))}go("details",id)}}}
function market117Page(){return head("مؤشر الأسعار وصياد الفرص")+'<div id="market117Root"></div>'}
function market117Draw(){if($("market117Root"))UmrahMarket117.mount($("market117Root"),marketOpts117())}
function market117Button(){if(!marketScanned117&&!viewLocal&&(!window.SafirControl81||window.SafirControl81.fresh())){marketScanned117=true;try{marketAlert117=UmrahMarket117.scan(marketOpts117()).alerts.length}catch(e){}}return '<button class="advEntry117 marketEntry117" onclick="go(&quot;market117Page&quot;)"><b>مؤشر الأسعار وصياد الفرص'+(marketAlert117&&(!window.SafirControl81||window.SafirControl81.fresh())?' · '+marketAlert117+' فرصة جديدة':'')+'</b><small>شوف أسعار متقاربة واحفظ بحثك على جهازك</small><span aria-hidden="true">←</span></button>'}
