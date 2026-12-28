;(function (global) {
'use strict';
const STORE='umrahPreference103', ROOMS=['رباعي','ثلاثي','ثنائي'];
const digits=s=>String(s??'').replace(/[٠-٩۰-۹]/g,c=>('٠١٢٣٤٥٦٧٨٩'.indexOf(c)>=0?'٠١٢٣٤٥٦٧٨٩':'۰۱۲۳۴۵۶۷۸۹').indexOf(c)).replace(/[ـ\u064b-\u065f\u0670]/g,'');
const known=v=>v!==undefined&&v!==null&&String(v).trim()!==''&&!/^(?:غير محدد|غير معلوم|غير معروف|لا توجد بيانات|غير متاح|غير مؤكد|—|-)$/.test(String(v).trim());
const positive=v=>Number.isFinite(Number(v))&&Number(v)>0;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const text=(v)=>known(v)?String(v):'غير محدد بالإعلان';
const cash=(n)=>positive(n)?Number(n).toLocaleString('ar-EG')+' ج.م':'غير محدد';
function nightSplit(o){
 const n=digits(o.notes);if(!/ليل[هة]|ليال/.test(n))return null;
 const parts=(city)=>{let m=n.match(new RegExp('(\\d{1,2})\\s*(?:ليل[هة]|ليال[ٍ]?|ليالي)?\\s*(?:ب|في |بال)?'+city));if(!m)m=n.match(new RegExp(city+'\\s*(\\d{1,2})\\s*(?:ليل[هة]|ليال)'));if(m)return +m[1];return city==='(?:مكه|مكة)'?null:/ليلتان\s*(?:بال|في )?مدين[هة]/.test(n)?2:null};
 const m=parts('(?:مكه|مكة)'),d=parts('(?:ال)?مدين[هة]');
 if(m===null||d===null||m<1||d<1||m+d>100)return null;
 if(positive(o.days)&&Number(o.days)!==m+d+1)return {conflict:true,m,d};
 return {m,d,conflict:false};
}
function hotelStatus(v,notes){
 if(!known(v))return 'الفندق غير محدد';
 if(/(?:أو|او)\s+(?:ما\s+يماثل|ما\s+يعادل|بديل|مثيل)/.test(v)||/\s(?:أو|او)\s|\s\/\s/.test(v)||/الفندق.*(?:ما يماثله|يحتاج تأكيد)/.test(notes||''))return 'فندق بديل محتمل · يلزم التأكيد';
 if(/مجموعة|المنطقة المركزية/.test(v))return 'مجموعة فنادق أو منطقة · يلزم تحديد الاسم';
 return 'اسم فندق منشور · لا يعد تأكيد حجز';
}
function missing(o,r){
 const questions=[];
 if(!known(o.start))questions.push('ما تاريخ السفر والعودة بالميلادي بالضبط؟');
 else if(!known(o.end)&&!(typeof confirmedDates102==='function'&&confirmedDates102(o)))questions.push('ما تاريخ العودة النهائي؟');
 if(!known(o.airport)||!known(o.flight))questions.push('ما مطار المغادرة والطيران وهل التذكرة مؤكدة؟');
 if(!known(o.hotel)||!known(o.madina)||[hotelStatus(o.hotel,o.notes),hotelStatus(o.madina,o.notes)].some(x=>/بديل|تحديد/.test(x)))questions.push('هل تؤكدون اسمي فندقي مكة والمدينة؟ وهل يجوز الاستبدال؟');
 if(!nightSplit(o)||nightSplit(o).conflict)questions.push('كم ليلة إقامة في مكة والمدينة، وأيام الانتقال؟');
 if(!known(o.distance))questions.push('ما مسافة المشي الفعلية للحرم ووسيلة النقل إن وجدت؟');
 if(!known(o.meals))questions.push('هل توجد وجبات مشمولة؟');
 if(!known(o.included)||!known(o.excluded))questions.push('هل السعر يشمل الطيران والتأشيرة والباركود والانتقالات؟ وما المصاريف الإضافية؟');
 if(!positive(o.prices?.[r]))questions.push('ما سعر الفرد في غرفة '+ROOMS[r]+'؟');
 else questions.push('هل السعر المعلن للفرد في غرفة '+ROOMS[r]+' متاح حاليًا؟');
 questions.push('هل الغرفة خاصة ومؤكدة للمجموعة أم مشاركة، وكم سرير أساسي وإضافي؟');
 return questions;
}
function code(o,r){
 // Deterministic, local display reference; includes price snapshot to identify changed quote.
 const value=JSON.stringify([o.id,o.license||o.company||'',o.start||o.period||'',o.hotel||'',o.madina||'',r,positive(o.prices?.[r])?+o.prices[r]:null]);
 let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619)}
 return 'UM-'+(h>>>0).toString(36).toUpperCase().padStart(7,'0');
}
function draft(o,r){return ['السلام عليكم، أرغب في مراجعة برنامج العمرة المعلن:',text(o.title),'موعد: '+text(o.period||o.start),'مرجع العرض المحلي: '+code(o,r),'سعر الفرد المعلن: '+cash(o.prices?.[r])+(typeof incompletePriceLabel106==='function'&&incompletePriceLabel106(o)?' ('+incompletePriceLabel106(o)+')':'')+' · غرفة '+ROOMS[r],'أرجو تأكيد التفاصيل التالية:',...missing(o,r).map((q,i)=>(i+1)+'. '+q)].join('\n')}
function snapshot(o,r){return JSON.stringify([o.id,o.start,o.period,o.days,o.hotel,o.madina,o.airport,o.flight,o.prices?.[r],r])}
function reel(rows,r){
 if(rows.length<2)return 'اختار برنامجين على الأقل للمقارنة أولًا.';
 const [a,b]=rows;let v='مسودة ريلز للمراجعة · برنامجان من عروض منشورة، لا وعد بالتوفر.\n';
 for(const o of [a,b])v+='• '+text(o.title)+' | '+cash(o.prices?.[r])+' للفرد، '+ROOMS[r]+' | '+text(o.period||o.start)+' | مكة: '+text(o.hotel)+' | المدينة: '+text(o.madina)+'\n';
 if(samePrice79(a,b,r))v+='فرق سعر الفرد المعلن: '+Math.abs(a.prices[r]-b.prices[r]).toLocaleString('ar-EG')+' ج.م. ';
 if(positive(a.days)&&positive(b.days))v+='فرق المدة المعلنة: '+Math.abs(a.days-b.days)+' أيام. ';
 v+='راجع اختلاف الفندق والطيران والخدمات والمصاريف قبل الاختيار، واسأل عن السعر والتوفر الحالي.';
 return v;
}
function priceKey79(o,r){
 if(typeof DurationPrice119==='undefined'||typeof partialCost106!=='function'||partialCost106(o)||DurationPrice119.price(o,{room:r,currency:'EGP',partial:partialCost106})===null)return null;
 const basis=Number(o.airfareBasisEGP),included=String(o.included||''),notes=String(o.notes||'');
 if(Number.isFinite(basis)&&basis>0)return [r,DurationPrice119.currency(o),DurationPrice119.duration(o),'basis:'+basis].join('|');
 // Factual explicit inclusion only. Silence isn't an inclusion claim.
 if(/(?:تذاكر?\s+الطيران|تذكرة\s+الطيران|(?:يشمل|تشمل|شامل[ة]?)\s+الطيران)/.test(included)||/(?:السعر|البرنامج|الباقة)\s+(?:يشمل|تشمل|شامل[ة]?)\s+(?:تذاكر?\s+الطيران|تذكرة\s+الطيران|الطيران)/.test(notes)){
  if(/(?:محسوب|فرق|يضاف|متغير|زيادة).{0,25}(?:الطيران|التذكرة)|(?:الطيران|التذكرة).{0,25}(?:محسوب|فرق|يضاف|متغير|زيادة)/.test(included))return null;
  return [r,DurationPrice119.currency(o),DurationPrice119.duration(o),'included'].join('|')
 }
 return null
}
function samePrice79(a,b,r){const k=priceKey79(a,r);return !!k&&k===priceKey79(b,r)}
function groups79(rows,r){const map=new Map;for(const o of rows){const key=priceKey79(o,r);if(!key)continue;if(!map.has(key))map.set(key,[]);map.get(key).push(o)}return [...map].map(([key,rows])=>({key,rows:rows.slice().sort((a,b)=>a.prices[r]-b.prices[r])})).sort((a,b)=>a.key.localeCompare(b.key))}
function nightDelta(a,b,r){return null} // No causal per-night price estimate from heterogeneous packages.
function recommend(rows,r,criteria={}){
 const normalize=v=>digits(v).trim().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 const airport=normalize(criteria.airport||''),hotel=normalize(criteria.hotel||'');
 const budget=positive(criteria.budget)?+criteria.budget:null;
 const priority=['price','duration','date'].includes(criteria.priority)?criteria.priority:'price';
 const value=o=>priority==='price'?(positive(o.prices?.[r])?+o.prices[r]:Infinity):priority==='duration'?(positive(o.days)?+o.days:Infinity):(/^\d{4}-\d{2}-\d{2}$/.test(o.start||'')&&Number.isFinite(Date.parse(o.start))?Date.parse(o.start):Infinity);
 const accepted=rows.filter(o=>(!airport||normalize(o.airport||'')===airport)&&(!hotel||(normalize(o.hotel||'')===hotel&&!/بديل|تحديد/.test(hotelStatus(o.hotel,o.notes))))&&(!budget||positive(o.prices?.[r])&&+o.prices[r]<=budget));
 if(priority==='price'){const groups=groups79(accepted,r),good=groups.filter(g=>g.rows.length>1).flatMap(g=>g.rows),seen=new Set(good.map(o=>o.id));return good.map(o=>({o,known:true})).concat(accepted.filter(o=>!seen.has(o.id)).map(o=>({o,known:false})))}return accepted.slice().sort((a,b)=>{let x=value(a),y=value(b);return x===y?0:x<y?-1:1}).map(o=>({o,known:Number.isFinite(value(o))}));
}
function quiz(a,b,r,chosen){
 if(!a||!b||!['a','b'].includes(chosen))return '';
 const selected=chosen==='a'?a:b,other=chosen==='a'?b:a;
 let lines=['اختيارك: '+text(selected.title)+'.'];
 if(samePrice79(selected,other,r)){let d=selected.prices[r]-other.prices[r];lines.push(d===0?'السعر المعلن متساوٍ للتسكين نفسه.':(d<0?'أقل':'أعلى')+' في سعر الفرد بـ '+Math.abs(d).toLocaleString('ar-EG')+' ج.م.');}else lines.push('المدة أو مكونات السعر مش متوافقة أو ناقصة؛ قارن التفاصيل من غير ترتيب سعري مباشر.');
 if(positive(selected.days)&&positive(other.days)){let d=selected.days-other.days;lines.push(d===0?'المدة المعلنة متساوية.':d>0?'أطول بـ '+d+' أيام.':'أقصر بـ '+Math.abs(d)+' أيام.');}
 if(known(selected.hotel)&&known(other.hotel)&&selected.hotel!==other.hotel)lines.push('فندقا مكة مختلفان حسب الإعلان.');
 if(known(selected.airport)&&known(other.airport)&&selected.airport!==other.airport)lines.push('مطار المغادرة مختلف.');
 lines.push('لا توجد إجابة صحيحة للجميع؛ راجع مواصفات السكن والخدمات والتوفر.');
 return lines.join(' ');
}
function prefRead(storage){try{let a=JSON.parse(storage.getItem(STORE)||'{}');return a&&typeof a==='object'&&!Array.isArray(a)?a:{}}catch{return {}}}
function prefKey(o,r,mode){return JSON.stringify([mode,o.id,r])}
function prefSave(storage,k,reason,o,r){let a=prefRead(storage);reason=String(reason||'').trim().slice(0,300);if(!reason)delete a[k];else a[k]={reason,snapshot:snapshot(o,r)};try{storage.setItem(STORE,JSON.stringify(a));return true}catch{return false}}
const core={priceKey79,samePrice79,groups79,recommend,quiz,nightSplit,hotelStatus,missing,code,draft,reel,nightDelta,prefRead,prefKey,prefSave,snapshot};
if(typeof module!=='undefined'&&module.exports)module.exports=core;
global.UmrahComparison103=core;
if(!global.document||typeof global.data!=='function')return;
const docs=global.document;
function byId(id){return docs.getElementById(id)}
function current(){return data().find(o=>o.id===detail)}
function mode(){return viewLocal?'local':isDemo()?'demo':'live'}
function panel(o){
 if(!o)return '';
 const s=nightSplit(o),p=prefRead(webStore)[prefKey(o,room,mode())];
 let trip=s?(s.conflict?'<p class="notice">توزيع الليالي المعلن يحتاج مراجعة: لا يطابق عدد الأيام.</p>':'<div class="cp103-bar" aria-label="توزيع الليالي" dir="rtl"><span style="flex:'+s.m+'">مكة '+s.m+'</span><span style="flex:'+s.d+'">المدينة '+s.d+'</span></div><small>تقسيم الليالي حسب الإعلان، ترتيب وأوقات الانتقال غير مؤكدة.</small>'):'<p class="sub">لا يوجد تقسيم مؤكد لليالي في الإعلان.</p>';
 return '<section class="card cp103" id="cp103-detail"><h2>راجع قبل الحجز</h2><div>'+e(hotelStatus(o.hotel,o.notes))+' · مكة</div><div>'+e(hotelStatus(o.madina,o.notes))+' · المدينة</div>'+trip+'<p class="sub">عدد الأسرّة ووقت استلام/إخلاء الغرفة ومواعيد الانتقال والنقل غير محددة إلا إذا أكدتها الشركة.</p><p>مرجع العرض للتسكين '+e(ROOMS[room])+': <b dir="ltr">'+code(o,room)+'</b></p><details><summary>أسئلة تحتاج تأكيدًا</summary><ol>'+missing(o,room).map(x=>'<li>'+e(x)+'</li>').join('')+'</ol><textarea id="cp103-draft" rows="9" readonly>'+e(draft(o,room))+'</textarea><button type="button" id="cp103-share-draft">مشاركة المسودة للمراجعة</button></details><label>ليه اخترت البرنامج ده؟<textarea id="cp103-reason" maxlength="300" rows="3" placeholder="سبب تفضيلك، خاص بجهازك">'+e(p?.reason||'')+'</textarea></label>'+(p&&p.snapshot!==snapshot(o,room)?'<p class="notice">تغيّرت بيانات العرض أو السعر منذ حفظ التفضيل. راجع السبب قبل إعادة حفظه.</p>':'')+'<button id="cp103-save-reason" type="button">حفظ السبب على الجهاز</button><p class="sub" role="status" id="cp103-note"></p></section>';
}
function compareCriteria(rows){
 const airports=[...new Set(rows.map(o=>o.airport).filter(known))];
 const hotels=[...new Set(rows.map(o=>o.hotel).filter(known))];
 const options=(a)=>'<option value="">الكل</option>'+a.map(v=>'<option value="'+e(v)+'">'+e(v)+'</option>').join('');
 return '<details><summary>رتّب حسب أولوياتك وشروطك</summary><label>أهم شيء<select id="cp103-priority"><option value="price">أقل سعر فرد لنفس المدة</option><option value="date">أقرب موعد معلوم</option><option value="duration">أقصر مدة</option></select></label><label>مطار لا تتنازل عنه<select id="cp103-airport">'+options(airports)+'</select></label><label>فندق مكة (الاسم المفرد المحدد)<select id="cp103-hotel">'+options(hotels)+'</select></label><label>أقصى سعر للفرد (اختياري)<input type="number" min="1" id="cp103-budget"></label><button type="button" id="cp103-match">رتّب البرامج المختارة</button><p class="sub">المعلومة الناقصة تستبعد العرض من شرط إلزامي؛ لا نضمن توافر الغرفة الخاصة.</p><div id="cp103-matches" aria-live="polite"></div></details><details><summary>اختار البرنامج الأنسب ليك</summary><div class="cp103-quiz"><button id="cp103-quiz-a" type="button">'+e(rows[0].title)+'</button><button id="cp103-quiz-b" type="button">'+e(rows[1].title)+'</button></div><p id="cp103-quiz-result" aria-live="polite"></p></details>';
}
function comparePanel(rows){
 if(rows.length<2)return '';
 return '<section class="card cp103"><h2>اختيارات مبسطة</h2>'+compareCriteria(rows)+'<details><summary>مقارنة للوالدين بخط كبير</summary><div class="cp103-large">'+rows.map(o=>'<article><h3>'+e(o.title)+'</h3><p>'+e(text(o.period||o.start))+' · '+e(positive(o.days)?o.days+' يوم':'المدة غير محددة')+'</p><p>مكة: '+e(text(o.hotel))+'<br>المدينة: '+e(text(o.madina))+'</p><p>'+e(cash(o.prices?.[room]))+' للفرد · '+e(ROOMS[room])+'</p><p>'+e(hotelStatus(o.hotel,o.notes))+'</p></article>').join('')+'</div><small>السعر والتوفر يحتاجان تأكيدًا من الشركة.</small></details>'+'<p class="sub">الفرق في السعر لا يحدد وحده قيمة الفندق أو الليالي؛ راجع تفاصيل الإعلان.</p>'+'<details><summary>فكرة ريلز من أول برنامجين</summary><textarea id="cp103-reel" readonly rows="9">'+e(reel(rows,room))+'</textarea><button id="cp103-share-reel" type="button">مشاركة المسودة للمراجعة</button></details><p class="sub">تشابه المواعيد أو الفنادق لا يعني أنهما نفس الرحلة؛ نعرض كل عرض مستقلًا.</p></section>';
}
function shareDraft(value,status){if(global.Device&&typeof global.Device.share==='function'){global.Device.share(value);return}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(value).then(()=>{if(status)status.textContent='تم نسخ المسودة'}).catch(()=>{if(status)status.textContent='حدد نص المسودة وانسخه يدويًا'});return}if(status)status.textContent='حدد نص المسودة وانسخه يدويًا'}
function mount(){
 const page=byId('page');if(!page)return;
 if(active==='details'){let o=current();if(!o)return;page.insertAdjacentHTML('beforeend',panel(o));byId('cp103-save-reason').onclick=()=>{let ok=prefSave(webStore,prefKey(o,room,mode()),byId('cp103-reason').value,o,room);byId('cp103-note').textContent=ok?'تم حفظ السبب على جهازك':'تعذر حفظ السبب';};byId('cp103-share-draft').onclick=()=>shareDraft(byId('cp103-draft').value,byId('cp103-note'))}
 if(active==='summary'){const rows=compareOrder102(pair.map(id=>data().find(o=>o.id===id)).filter(o=>o&&!partialCost106(o)));page.insertAdjacentHTML('beforeend',comparePanel(rows));const b=byId('cp103-share-reel');if(b){b.onclick=()=>shareDraft(byId('cp103-reel').value);byId('cp103-match').onclick=()=>{const matched=recommend(rows,room,{priority:byId('cp103-priority').value,airport:byId('cp103-airport').value,hotel:byId('cp103-hotel').value,budget:byId('cp103-budget').value});byId('cp103-matches').innerHTML=matched.length?'<ol>'+matched.map(x=>'<li>'+e(x.o.title)+' · '+e(DurationPrice119.duration(x.o)?DurationPrice119.duration(x.o)+' يوم':'المدة غير مؤكدة')+' · '+e(cash(x.o.prices?.[room]))+(x.known?'':' · لا يدخل ترتيب السعر المباشر أو المعلومة المطلوبة ناقصة')+'</li>').join('')+'</ol>':'لا يوجد برنامج يطابق الشروط المؤكدة.'};byId('cp103-quiz-a').onclick=()=>{byId('cp103-quiz-result').textContent=quiz(rows[0],rows[1],room,'a')};byId('cp103-quiz-b').onclick=()=>{byId('cp103-quiz-result').textContent=quiz(rows[0],rows[1],room,'b')}}}
}
const originalRender=global.render;
if(typeof originalRender==='function'){global.render=function(){originalRender.apply(this,arguments);mount()};mount()}
})(typeof window!=='undefined'?window:globalThis);

