/* Safir public startup pack: exact ordered sources. Regenerate via tools/build-safir-packs251.py. */

;/* arabicMarketSearch117.js */
/* Optional typed Arabic search parser, deterministic and local. No microphone, speech provider or network. */
(function(g){
'use strict';
const digit=s=>String(s||'').replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-0x660)).replace(/[۰-۹]/g,x=>String(x.charCodeAt(0)-0x6f0)).replace(/٫/g,'.').replace(/٬/g,',');
const norm=s=>digit(s).normalize('NFKC').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/[\u0640\u064b-\u065f]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
const n=s=>{let input=String(s);if(input.includes(',')&&!/^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(input))return NaN;let raw=input.replace(/,/g,'');return /^\d+(?:\.\d{1,2})?$/.test(raw)?+raw:NaN};
const seasonDefs=[
 ['شعبان واستقبال رمضان',/شعبان\s+و\s*(?:(?:استقبال|اول|بدايه)\s+)?رمضان|استقبال\s+رمضان/g],
 ['العشر الأواخر',/العشر\s+الاواخر(?:\s+من\s+رمضان)?/g],
 ['رمضان كامل',/رمضان\s+كامل|كامل\s+رمضان|شهر\s+رمضان\s+كامل/g],
 ['أول رمضان',/اول\s+رمضان|بدايه\s+رمضان/g],
 ['وسط رمضان',/وسط\s+رمضان|منتصف\s+رمضان/g],
 ['أواخر رمضان',/اواخر\s+رمضان|اخر\s+رمضان|ختام\s+رمضان/g],
 ['شعبان',/شعبان/g],['رمضان',/رمضان/g],['رجب',/رجب/g],['شوال',/شوال/g]
];
const airports=[['برج العرب',/(?:مطار\s+)?برج\s+العرب|من\s+(?:ال)?اسكندريه(?![\p{L}\p{N}])/gu],['القاهرة',/القاهره/g],['الأقصر',/الاقصر/g],['أسوان',/اسوان/g],['الغردقة',/الغردقه/g],['شرم الشيخ',/شرم\s+الشيخ/g],['سوهاج',/سوهاج/g],['أسيوط',/اسيوط/g],['سفنكس',/سفنكس/g]];
const currencies=[['EGP',/(?:جنيه|جنيهات)(?:\s+مصري)?|egp/g],['SAR',/ريال(?:\s+سعودي)?|sar/g],['USD',/دولار(?:\s+امريكي)?|usd/g]];
function parse(input,opts={}){
 const raw=String(input||'');if(raw.length>400)return {criteria:{},issues:['اختصر النص لأقل من 400 حرف.'],complete:false,missing:[]};
 let t=norm(raw),work=t,issues=[],criteria={},found=[];const note=s=>issues.push(s);
 function collect(label,defs){let values=[];for(const [key,re] of defs){if([...work.matchAll(re)].length){values.push(key);work=work.replace(re,' ')}}const a=[...new Set(values)];if(a.length===1){criteria[label]=a[0];found.push(label)}else if(a.length>1)note('أكثر من اختيار لـ '+({season:'الموسم',airport:'المطار',room:'التسكين',currency:'العملة'}[label]||label)+'؛ حدّد اختيارًا واحدًا.')}
 collect('season',seasonDefs);collect('airport',airports);collect('room',[[0,/رباعي/g],[1,/ثلاثي/g],[2,/ثنائي|مزدوج/g]]);
 // ISO travel date interval only. Never guess Hijri or relative dates.
 const dr=[...work.matchAll(/(?:من|بعد)\s+(\d{4}-\d{2}-\d{2})\s+(?:ال[ىي]|حتى|لحد)\s+(\d{4}-\d{2}-\d{2})/g)];
 const date=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
 if(dr.length===1){const a=dr[0][1],b=dr[0][2];if(date(a)&&date(b)&&a<=b){criteria.from=a;criteria.to=b;found.push('date');work=work.replace(dr[0][0],' ')}else note('نطاق السفر الميلادي غير صحيح.')}else if(dr.length>1)note('حدد نطاق سفر واحدًا.');
 // Punctuation (including Arabic comma and question mark) is a boundary, not a suffix.
 const durationForms=/(?<![\p{L}\p{N}])(?:(\d{1,2})\s*(?:ايام|يوم(?:ا)?)|(?:اسبوعين|اسبوعان|نص\s+شهر|نصف\s+شهر)|(?:شهر\s+كامل))(?![\p{L}\p{N}])/gu;
 const dm=[...work.matchAll(durationForms)];const days=dm.map(x=>x[1]!==undefined?Number(x[1]):/^اسبوع/.test(x[0])?14:/^(?:نص|نصف)/.test(x[0])?15:30);
 if(days.length===1&&days[0]>0&&days[0]<=99){criteria.days=days[0];found.push('days');work=work.replace(durationForms,' ')}else if(days.length)note('حدد مدة واحدة بالأيام.');
 // Read Egyptian Arabic tens, optional written units, or digits. Never round a malformed number.
 const tens={عشرين:20,عشرون:20,ثلاثين:30,تلاتين:30,ثلاثون:30,اربعين:40,اربعون:40,خمسين:50,خمسون:50,ستين:60,ستون:60,سبعين:70,سبعون:70,ثمانين:80,تمانين:80,ثمانون:80,تسعين:90,تسعون:90};
 const ones={واحد:1,اتنين:2,اثنين:2,تلاته:3,ثلاثه:3,اربعه:4,خمسه:5,سته:6,سبعه:7,تمانيه:8,ثمانيه:8,تسعه:9};
 const written='(?:(?:'+Object.keys(ones).join('|')+')\\s*و\\s*)?(?:'+Object.keys(tens).join('|')+')';
 const amount='(\\d[\\d,.]*|'+written+')\\s*(الف|الاف)?(?![\\p{L}\\p{N}])';
 function readAmount(v,suffix){let value=n(v);if(!Number.isFinite(value)){const split=v.match(new RegExp('^(?:('+Object.keys(ones).join('|')+')\\s*و\\s*)?('+Object.keys(tens).join('|')+')$'));if(!split||!suffix)return NaN;value=(ones[split[1]]||0)+tens[split[2]]}return value*(suffix?1000:1)}
 const amounts=[...work.matchAll(new RegExp('(?:ميزانيت(?:ي|نا|ك|ه)|(?:ب)?ميزانيه|حد\\s+اقصي|حد\\s+اقصى|حتى|لحد|لا\\s+يزيد\\s+عن|اقل\\s+من|اقصي\\s+سعر|اقصى\\s+سعر)\\s*(?:الفرد|للفرد|سعر)?\\s*'+amount,'gu'))];
 function budget(m){const price=readAmount(m[1],m[2]);if(Number.isFinite(price)&&price>0&&price<=100000000){criteria.budget=price;found.push('budget');work=work.replace(m[0],' ')}else note('راجع مبلغ الميزانية.')}
 if(amounts.length===1)budget(amounts[0]);else if(amounts.length>1)note('وجدت أكثر من ميزانية؛ حدّد واحدة.');
 const exact=[...work.matchAll(new RegExp('(?:سعر|بـ|بقيمه)\\s*'+amount,'gu'))];
 if(exact.length===1&&!criteria.budget){const price=readAmount(exact[0][1],exact[0][2]);if(Number.isFinite(price)&&price>0&&price<=100000000){criteria.quote=price;found.push('quote');work=work.replace(exact[0][0],' ');note('ذكرت سعرًا محددًا وليس ميزانية قصوى؛ استخدم تقييم السعر أو اكتب حدًا أقصى للبحث.')}}else if(exact.length)note('سعر إضافي غير واضح؛ راجعه.');
 // A lone explicit "ألف" amount in a search is shown as a maximum in the review.
 if(!amounts.length&&!exact.length){const bare=[...work.matchAll(new RegExp('(?<![\\p{L}\\p{N}])('+ '\\d[\\d,.]*|'+written+')\\s*(الف|الاف)(?![\\p{L}\\p{N}])','gu'))];if(bare.length===1)budget(bare[0]);else if(bare.length>1)note('وجدت أكثر من مبلغ؛ حدّد ميزانية واحدة.')}
 collect('currency',currencies);if(!criteria.currency&&!issues.some(x=>x.includes('العملة'))&&/^[A-Z]{3}$/.test(opts.defaultCurrency||'')){criteria.currency=opts.defaultCurrency;found.push('currencyDefault')}
 // Remove common intent words only. Remaining qualifiers are NOT supported or matched automatically.
 const rem=work.replace(/[؟?،,.;:!\-]/g,' ').replace(/(?:عمرة|عمره|عاوز|عايز|عاوزه|عايزه|محتاج|محتاجه|ابحث|دور|ادور|عن|في|من|على|مطار|بميزانيه|للفرد|الفرد|برنامج|رحله|رحلات|غرفه|مناسب|مناسبه|لي|لو|ممكن|هل|ده|دي|بسعر|سعر|بحد|حد|يكون|السفر|ذهاب|رجوع|العوده|و|ب|ل|ال|مصر)(?=\s|$)/g,' ').replace(/[؟?،,.;:!\-]/g,' ').replace(/\s+/g,' ').trim();
 if(rem)note('لم أفهم كل الشروط: '+rem.slice(0,180)+'. لا يتم تطبيقها تلقائيًا.');
 const missing=['room','season','airport','days','currency','budget'].filter(k=>criteria[k]===undefined);
 return {criteria,found,missing,issues,complete:missing.length===0&&issues.length===0,defaultCurrency:found.includes('currencyDefault')};
}
function mount(root,{defaultCurrency='EGP',onApply}={}){
 if(!root?.ownerDocument)return;const d=root.ownerDocument,el=(t,txt)=>{const e=d.createElement(t);if(txt!==undefined)e.textContent=txt;return e};
 const heading=el('h3','اكتب بحثك بالمصري'),label=el('label','مثال: عمرة شعبان، رباعي، من برج العرب، 15 يوم، حد أقصى 55 ألف جنيه'),input=el('textarea'),button=el('button','اقرأ البحث'),result=el('div');input.maxLength=400;input.rows=3;label.append(input);button.type='button';button.onclick=()=>{const r=parse(input.value,{defaultCurrency});result.replaceChildren();const names={room:'التسكين',season:'الموسم',airport:'المطار',days:'المدة',currency:'العملة',budget:'الميزانية للفرد',quote:'السعر المحدد',from:'السفر من',to:'السفر إلى'};for(const [k,v] of Object.entries(r.criteria)){result.append(el('p',(names[k]||k)+': '+(k==='room'?['رباعي','ثلاثي','ثنائي'][v]:v)))}if(r.defaultCurrency)result.append(el('small','العملة الافتراضية هي عملة الكتالوج. راجعها.'));for(const issue of r.issues)result.append(el('p',issue));if(r.missing.length)result.append(el('p','بيانات تحتاج استكمال: '+r.missing.map(x=>names[x]).join('، ')));result.append(el('small','هذا تحليل كلمات محلي؛ راجع كل الحقول. لا تُطبّق شروط غير مفهومة.'));if(r.complete&&typeof onApply==='function'){const apply=el('button','استخدم المعايير المقروءة');apply.type='button';apply.onclick=()=>onApply({...r.criteria});result.append(apply)}};
 root.replaceChildren(heading,label,button,result);
}
g.ArabicMarketSearch117=Object.freeze({parse,mount});if(typeof module==='object'&&module.exports)module.exports=g.ArabicMarketSearch117;
})(typeof window==='object'?window:globalThis);

/* Safir sentence review: deterministic, local, and URL only contains validated non-personal criteria. Existing price watch parser remains unchanged. */
(function(g){
'use strict';
const norm=s=>String(s??'').normalize('NFKC').replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-0x660)).replace(/[۰-۹]/g,x=>String(x.charCodeAt(0)-0x6f0)).replace(/٬/g,',').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u0640\u064b-\u065f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const escRE=s=>s.replace(/[.*+?^$\u007b\u007d()|[\]\\]/g,'\\$&');
const months=['يناير','فبراير','مارس','ابريل','مايو','يونيو','يوليو','اغسطس','سبتمبر','اكتوبر','نوفمبر','ديسمبر'];
const origins=[['الإسكندرية',['اسكندريه','الاسكندريه','اسكندريه عبر القاهره']],['القاهرة',['القاهره','قاهره']],['برج العرب',['برج العرب']]];
const destinations=['سيوة','الأقصر وأسوان','الأقصر','أسوان','الإسكندرية','الغردقة','شرم الشيخ','دهب','مرسى مطروح','الساحل الشمالي','العين السخنة','مرسى علم','الفيوم','بورسعيد','مكة','المدينة'];
const season=['العشر الأواخر','شعبان','رمضان','رجب','شوال'];
const words={واحد:1,اتنين:2,اثنين:2,تلاته:3,ثلاثه:3,ثلاثة:3,اربعه:4,خمسه:5,سته:6,سبعه:7,ثمانيه:8,تمانيه:8,تسعه:9,عشره:10};
function parse(raw,opts={}){
 let work=norm(raw),criteria={},issues=[],found=[];
 if(work.length>400)return {criteria,issues:['اختصر الطلب لأقل من 400 حرف'],complete:false};
 const note=t=>issues.push(t);
 const add=(k,v)=>{if(criteria[k]!==undefined&&criteria[k]!==v)note('أكتر من اختيار لـ '+k+'؛ راجع الطلب.');else {criteria[k]=v;found.push(k)}};
 function take(k,defs){for(const [v,names] of defs){for(const s of [...names].sort((a,b)=>b.length-a.length)){const re=new RegExp('(?<![\\p{L}\\p{N}])'+escRE(norm(s))+'(?![\\p{L}\\p{N}])','gu');if(re.test(work)){add(k,v);work=work.replace(re,' ')}}}}
 take('service',[['umrah',['عمرة','عمره']],['domestic',['رحلات داخلية','رحلة داخلية','رحله داخليه']]]);
 // Explicit route first, so Alexandria origin is not silently read as the destination.
 for(const [v,names] of origins)for(const name of names){const re=new RegExp('(?<![\\p{L}\\p{N}])(?:من|انطلاق من|مطار)\\s+(?:مطار\\s+)?'+escRE(norm(name))+'(?![\\p{L}\\p{N}])','gu');if(re.test(work)){add('origin',v);work=work.replace(re,' ')}}
 const known=(opts.names||[]).filter(x=>x&&typeof x.name==='string'&&x.name.length>=3&&x.name.length<=100).sort((a,b)=>b.name.length-a.name.length);
 // Exact full known hotel/company names only. Similar names are not merged.
 for(const k of ['hotel','company']){const hits=known.filter(x=>x.kind===k&&new RegExp('(?<![\\p{L}\\p{N}])'+escRE(norm(x.name))+'(?![\\p{L}\\p{N}])','u').test(work));
 if(hits.length){const top=hits[0],same=hits.filter(x=>norm(x.name)===norm(top.name));if(new Set(same.map(x=>x.name)).size>1)note('اسم '+(k==='hotel'?'الفندق':'الشركة')+' متشابه؛ اختاره يدوياً.');else{add(k,top.name);work=work.replace(new RegExp('(?<![\\p{L}\\p{N}])'+escRE(norm(top.name))+'(?![\\p{L}\\p{N}])','gu'),' ')}}}
 for(const v of [...destinations].sort((a,b)=>b.length-a.length)){const re=new RegExp('(?<![\\p{L}\\p{N}])(?:ل|الى|في|وجهه\\s+)?'+escRE(norm(v))+'(?![\\p{L}\\p{N}])','gu');if(re.test(work)){add('destination',v);work=work.replace(re,' ')}}
 take('season',[['رمضان كامل',['رمضان بالكامل','رمضان كامل','رمضان كله','كامل رمضان','طول رمضان','طوال رمضان','الشهر كله من رمضان','شهر رمضان بالكامل','شهر رمضان كامل']],...season.map(v=>[v,[v]])]);
 if(criteria.service!=='domestic'&&opts.service!=='domestic')take('priority',[['price',['اقتصاديه','اقتصادي','اقتصادية','اقتصادى','ارخص','الارخص','اوفر','الاوفر','اقل سعر','اقل تكلفه','بسعر قليل','رخيصه','رخيص']]]);
 take('room',[[0,['رباعي']],[1,['ثلاثي']],[2,['ثنائي','مزدوج']]]);
 take('install',[[true,['بالتقسيط','تقسيط','قسط','اقساط']]]);
 take('basis',[['person',['للفرد','لكل فرد','لكل شخص','للشخص']],['total',['للاسرة','للاسره','للمجموعه','اجمالي','للكل','للاتنين','للشخصين']]])
 work=work.replace(/(?<![\p{L}\p{N}])(?:انا\s+و(?:مراتي|زوجتي|جوزي|زوجي)|ل?شخصين|ل?فردين|ل?اتنين\s+بالغين)(?![\p{L}\p{N}])/gu,()=>{add('adults',2);return ' '});
 if(criteria.service==='umrah'||!criteria.service)work=work.replace(/(?<![\p{L}\p{N}])(?:و)?(?:عايزين\s+|عاوزين\s+|عايز\s+|عاوز\s+)?فندق\s+قريب\s+(?:من\s+)?الحرم(?![\p{L}\p{N}])/gu,()=>{add('priority','near');return ' '});
 const party=new RegExp('(?<![\\p{L}\\p{N}])(?:ل)?(\\d{1,3}|'+Object.keys(words).join('|')+'|ثلاث|تلات)\\s*(?:اشخاص|افراد|بالغين|بالغ|كبار)(?![\\p{L}\\p{N}])','gu');
 work=work.replace(party,(m,v)=>{const x=words[v]||({ثلاث:3,تلات:3}[v])||Number(v);if(Number.isInteger(x)&&x>=1&&x<=50)add('adults',x);else note('راجع عدد البالغين.');return ' '});
 work=work.replace(/(?<![\p{L}\p{N}])(\d{1,2})\s*(?:ايام|يوم|يوما)(?![\p{L}\p{N}])/gu,(m,v)=>{if(+v>=1&&+v<=99)add('duration',+v);else note('راجع عدد الأيام.');return ' '});
 const dateOk=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
 work=work.replace(/(?<![\p{L}\p{N}])(?:من\s+)?(\d{4}-\d\d-\d\d)(?:\s+(?:الي|حتي|لحد)\s+(\d{4}-\d\d-\d\d))?(?![\p{L}\p{N}])/gu,(m,a,b)=>{if(dateOk(a)&&(!b||dateOk(b)&&a<=b)){add('from',a);add('to',b||a)}else note('تاريخ غير صحيح.');return ' '});
 for(let i=0;i<months.length;i++){const re=new RegExp('(?<![\\p{L}\\p{N}])(?:شهر\\s+)?'+months[i]+'(?:\\s+(20\\d{2}))?(?![\\p{L}\\p{N}])','gu');work=work.replace(re,(m,y)=>{const mm=String(i+1).padStart(2,'0');const today=new Date(),year=y?+y:today.getUTCFullYear()+(i<today.getUTCMonth()?1:0);if(!y)criteria.yearReview=true;add('from',year+'-'+mm+'-01');add('to',year+'-'+mm+'-'+new Date(Date.UTC(year,i+1,0)).getUTCDate());return ' '})}
 const money=/(?<![\p{L}\p{N}])(?:و)?(?:في\s+حدود|حدود|حد\s+اقصي|(?:ب)?ميزانيه|ميزانيتي|معانا|معايا|لحد|اقل\s+من|حتي)\s*(\d[\d,]*(?:\.\d{1,2})?)\s*(الف|الاف)?(?:\s*(?:جنيه|جنيهات|ج\.م))?(?![\p{L}\p{N}])/gu;
 work=work.replace(money,(m,v,s)=>{if(v.includes(',')&&!/^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(v)){note('راجع مبلغ الميزانية.');return ' '}const x=Number(v.replace(/,/g,''))*(s?1000:1);if(Number.isSafeInteger(x)&&x>0&&x<=100000000)add('budget',x);else note('راجع مبلغ الميزانية.');return ' '});
 if(criteria.budget!==undefined&&!criteria.basis)note('حدد الميزانية للفرد ولا إجمالي الأسرة.');
 if(criteria.service===undefined)criteria.service=opts.service||(criteria.destination&&!['مكة','المدينة'].includes(criteria.destination)?'domestic':'umrah');
 if(criteria.service==='umrah'&&criteria.destination&&!['مكة','المدينة'].includes(criteria.destination))note('الوجهة مش مكة أو المدينة؛ اختار الخدمة المناسبة.');
 if(criteria.service==='domestic'&&criteria.season)note('اختار موعد ميلادي للرحلات الداخلية.');
 if(/(?:مش|بدون|غير|لا)\s/.test(work))note('في شرط نفي محتاج تحديد يدوي.');
 let remainder=work.replace(/[؟?،,.;:!\-]/g,' ').replace(/(?<![\p{L}\p{N}])(?:انا|عايزين|عاوزين|وعايزين|وعاوزين|عايز|عاوز|وعايز|وعاوز|اسافر|نسافر|محتاج|ابحث|ادور|دور|دورلي|هاتلي|وريني|عن|في|من|الي|ل|على|علي|رحله|رحلات|برنامج|فنادق|فندق|شركه|اشخاص|مصر|بالجنيه|جنيه|مصري|في حدود|و|ب|السفر|تكون|يكون|تبقي|تبقا|عايزها|عاوزها|لو سمحت|ممكن|من فضلك)(?![\p{L}\p{N}])/gu,' ').replace(/\s+/g,' ').trim();
 if(remainder)note('في كلمات أو شروط محتاجة توضيح: '+remainder.slice(0,120));
 return {criteria,issues,complete:!issues.length,found};
}
const labels={service:'الخدمة',origin:'الانطلاق',destination:'الوجهة',adults:'عدد الأشخاص',duration:'المدة بالأيام',from:'من تاريخ',to:'حتى تاريخ',budget:'حد الميزانية بالجنيه',basis:'الميزانية',room:'التسكين',hotel:'الفندق',company:'الشركة',season:'الموسم',priority:'أهم حاجة عندك'};
function describe(k,v){return k==='service'?(v==='domestic'?'الرحلات الداخلية':'العمرة'):k==='basis'?(v==='total'?'إجمالي الأسرة':'للفرد'):k==='room'?['رباعي','ثلاثي','ثنائي'][v]:k==='priority'&&v==='near'?'فندق قريب من الحرم':k==='priority'&&v==='price'?'الأوفر في السعر':String(v)}
g.SafirSentence231=Object.freeze({parse,norm,labels,describe});
})(typeof window==='object'?window:globalThis);

(function(g){
'use strict';
if(typeof document==='undefined'||!location.pathname.endsWith('/services/travel.html'))return;
const Q=g.SafirSentence231,$=id=>document.getElementById(id),d=document;
const keys=['destination','origin','adults','duration','from','to','budget','basis','room'];
function mount(){
 const host=$('dx-region');if(!host||$('dxSentence231'))return;const section=d.createElement('section');section.id='dxSentence231';section.className='dx-card';section.style.marginBlock='12px';
 const el=(tag,t)=>{const x=d.createElement(tag);if(t!==undefined)x.textContent=t;return x};
 const h=el('h3','قولنا الرحلة اللي في بالك'),label=el('label','احكيلنا اللي في بالك'),input=el('textarea');input.rows=3;input.maxLength=400;input.placeholder='رحلة لسيوة من إسكندرية في فبراير لثلاثة أشخاص في حدود 9000 للفرد';label.append(input);const btn=el('button','شوف اللي فهمناه'),review=el('div');btn.type='button';btn.className='btn light';review.setAttribute('aria-live','polite');section.append(h,label,btn,review);host.prepend(section);let spec=null;
 const validDate=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
 const valid=(k,v)=>k==='destination'?['سيوة','الأقصر وأسوان','الأقصر','أسوان','الإسكندرية','الغردقة','شرم الشيخ','دهب','مرسى مطروح','الساحل الشمالي','العين السخنة','مرسى علم','الفيوم','بورسعيد'].includes(v):k==='origin'?['الإسكندرية','القاهرة','برج العرب'].includes(v):['from','to'].includes(k)?validDate(v):k==='basis'?['person','total'].includes(v):k==='room'?Number.isInteger(v)&&v>=0&&v<=2:Number.isSafeInteger(v)&&v>=1&&v<=(k==='adults'?50:k==='duration'?99:1000000);
 function present(r){spec=r.criteria;review.replaceChildren(el('h4','فهمنا من طلبك'));const list=el('ul');for(const k of keys)if(spec[k]!==undefined)list.append(el('li',Q.labels[k]+': '+Q.describe(k,spec[k])));review.append(list);if(spec.yearReview)review.append(el('p','اختارنا أقرب سنة للشهر؛ راجع التاريخ.'));for(const x of r.issues)review.append(el('p',x));if(r.issues.length)return;
 const type=el('label','أساس التسكين للسعر'),tier=el('select');for(const [v,t] of [['','اختار'],['single','فردي'],['double','ثنائي'],['triple','ثلاثي / عائلي']])tier.append(new Option(t,v));if(spec.room===1)tier.value='triple';if(spec.room===2)tier.value='double';if(spec.room===0)review.append(el('p','الرباعي غير متاح كفئة سعر في هذه الرحلات. اختار فئة مناسبة قبل البحث.'));type.append(tier);review.append(type);
 if(spec.budget)review.append(el('p',spec.basis==='total'?'إجمالي الأسرة يحتاج حاسبة الأسرة والتفاصيل؛ مش هنعتبر السعر للفرد أو نؤكد الإجمالي. اختار فئة السعر واطلب المساعدة.':'هنطبق سقف سعر الفرد المعلن بنفس فئة التسكين. لا يعني السعر حجزًا أو إجمالي الأسرة.'));
 const apply=el('button','طبّق المعايير'),status=el('p');apply.type='button';apply.className='btn';review.append(apply,status);
 apply.onclick=()=>{
  if(spec.budget&&spec.basis==='total'){status.textContent='إجمالي الأسرة مش مدعوم في فلتر السعر الحالي؛ جهّز استفسارًا بهذه المعايير أو استخدم حاسبة الأسرة لكل برنامج.';return}
  if(spec.budget&&!tier.value){status.textContent='اختار فئة التسكين علشان نقارن نفس أساس السعر.';tier.focus();return}
  const set=(id,v)=>{const x=$(id);if(!x)return false;x.value=String(v??'');return x.value===String(v??'')};
  const select=(id,v)=>{const x=$(id);if(!x)return false;const o=[...x.options].find(o=>Q.norm(o.textContent)===Q.norm(v)||Q.norm(o.value)===Q.norm(v));return o?set(id,o.value):false};
  // Reset existing search facets explicitly on applying this complete reviewed request.
  for(const id of ['dx-gov','dx-destgov','dx-search','dx-budget','dx-show','dx-dest','dx-origin','dx-month','dx-basis','dx-company','dx-from','dx-to','dx-days','dx-board','dx-transport','dx-experience','dx-date-preferred','dx-date-flex'])set(id,'');
  if(spec.destination&&!select('dx-dest',spec.destination))set('dx-search',spec.destination);
  if(spec.origin){if(spec.origin==='برج العرب'){if(!select('dx-origin',spec.origin)){const x=$('dx-origin');x.append(new Option(spec.origin+' (الطلب فقط)',spec.origin));set('dx-origin',spec.origin)}}else if(!select('dx-gov',spec.origin)){status.textContent='المحافظة غير موجودة في الفلتر.';return}}
  if(spec.from)set('dx-from',spec.from);if(spec.to)set('dx-to',spec.to);
  if(spec.duration&&!set('dx-days',spec.duration)){const x=$('dx-days');x.append(new Option(spec.duration+' أيام (الطلب فقط)',String(spec.duration)));set('dx-days',spec.duration)}
  if(tier.value)set('dx-budget-tier',tier.value);if(spec.budget)set('dx-budget',spec.budget);
  // Apply the complete reviewed request before refreshing the calculator.
  set('dx-family-adults',spec.adults??'');
  $('dx-search')?.dispatchEvent(new Event('input',{bubbles:true}));$('dx-budget-tier')?.dispatchEvent(new Event('input',{bubbles:true}));
  document.dispatchEvent(new Event('dx:sentence-applied265'));
  const u=new URL(location.href);for(const k of keys){u.searchParams.delete('sentence_'+k);if(spec[k]!==undefined)u.searchParams.set('sentence_'+k,String(spec[k]))}u.searchParams.delete('offer');u.searchParams.set('sentence_apply','1');u.searchParams.delete('sentence_tier');if(tier.value)u.searchParams.set('sentence_tier',tier.value);history.replaceState(history.state,'',u.href);
  status.textContent='تم تطبيق المعايير؛ الغرفة وعدد المسافرين اتنقلوا لحاسبة الأسرة.';
  if(typeof window.dxRenderFilters==='function')window.dxRenderFilters();
  review.querySelectorAll('[data-relax231]').forEach(x=>x.remove());const no=$('dx-region-result')?.textContent.includes('مفيش');if(no){for(const [label,ks] of [['وسّع الموعد فقط',['from','to']],['شيل حد الميزانية فقط',['budget','basis']],['غيّر المدة فقط',['duration']]])if(ks.some(k=>spec[k]!==undefined)){const relax=el('button',label);relax.type='button';relax.className='btn light';relax.dataset.relax231='1';relax.onclick=()=>{for(const k of ks)delete spec[k];present({criteria:spec,issues:[]});const s=review.querySelector('select');if(s)s.value=tier.value;review.querySelector('button.btn')?.click()};review.append(relax)}}
 };
 if(spec.adults)review.append(el('p','عدد الأشخاص للاحتساب بعد اختيار برنامج؛ لا نفترض توافر المقاعد.'));
 const ask=el('button','جهّز طلب رحلة بالاختيارات');ask.type='button';ask.className='btn light';ask.onclick=()=>{const f=d.querySelector('#request form');if(!f)return;const area=[...f.querySelectorAll('textarea')][0];if(area){const text=keys.filter(k=>spec[k]!==undefined).map(k=>Q.labels[k]+': '+Q.describe(k,spec[k])).join(' · ');area.value=[area.value,text].filter(Boolean).join('\n');area.dispatchEvent(new Event('input',{bubbles:true}))}d.querySelector('#request')?.scrollIntoView({block:'start'})};review.append(ask);
 const qs=new URLSearchParams(location.search),t=qs.get('sentence_tier');if(['single','double','triple'].includes(t))tier.value=t;if(qs.get('sentence_apply')==='1'&&Object.keys(spec).every(k=>keys.includes(k))&&Object.keys(spec).length)apply.click();
 }
 btn.onclick=()=>present(Q.parse(input.value,{service:'domestic'}));input.addEventListener('input',()=>{spec=null;review.replaceChildren()});
 const q=new URLSearchParams(location.search),raw={};for(const k of keys){if(!q.has('sentence_'+k))continue;const v=q.get('sentence_'+k),x=['adults','duration','budget','room'].includes(k)&&/^\d+$/.test(v)?Number(v):v;if(valid(k,x))raw[k]=x;else return}if(Object.keys(raw).length)present({criteria:raw,issues:raw.budget&&!raw.basis?['حدد الميزانية للفرد ولا الإجمالي.']:[]});
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})(window);

/* Safir cross-service sentence review. Local rules, fixed non-personal URL fields, manual enquiry only. */
(function(g){
'use strict';
const N=g.SafirSentence231.norm;
const types={hotel:'الفنادق والإقامة',transport:'النقل',flight:'الطيران'};
const routes={hotel:'hotels.html',transport:'transport.html',flight:'flights.html'};
const triggers={hotel:['فندق','فنادق','اقامه','حجز فندق','منتجع','شقه فندقيه','فيلا'],transport:['نقل','مواصلات','توصيل','سياره','ميكروباص','حافله','ليموزين','استقبال مطار','هاي اس'],flight:['طيران','تذكره','تذاكر','رحله طيران','تذكره طيران']};
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),word=s=>new RegExp('(?<![\\p{L}\\p{N}])'+reEsc(N(s))+'(?![\\p{L}\\p{N}])','gu');
const places=[['الإسكندرية',['الاسكندريه','اسكندريه']],['القاهرة',['القاهره','قاهره']],['برج العرب',['برج العرب']],['مكة',['مكه المكرمه','مكه']],['المدينة',['المدينه المنوره','المدينه']],['جدة',['جده']],['الرياض',['الرياض']],['الدمام',['الدمام']],['شرم الشيخ',['شرم الشيخ']],['الغردقة',['الغردقه']],['سيوة',['سيوه']],['الأقصر',['الاقصر']],['أسوان',['اسوان']],['مرسى مطروح',['مرسي مطروح']],['الساحل الشمالي',['الساحل الشمالي']],['العين السخنة',['العين السخنه']],['دهب',['دهب']],['الفيوم',['الفيوم']],['بورسعيد',['بورسعيد']],['أسيوط',['اسيوط']],['سوهاج',['سوهاج']],['سفنكس',['سفنكس']]];
const domestic=new Set(['الإسكندرية','القاهرة','برج العرب','شرم الشيخ','الغردقة','سيوة','الأقصر','أسوان','مرسى مطروح','الساحل الشمالي','العين السخنة','دهب','الفيوم','بورسعيد','أسيوط','سوهاج','سفنكس']);
const countries={'جدة':'السعودية','الرياض':'السعودية','الدمام':'السعودية'};
const months=['يناير','فبراير','مارس','ابريل','مايو','يونيو','يوليو','اغسطس','سبتمبر','اكتوبر','نوفمبر','ديسمبر'];
const airlines=['مصر للطيران','الخطوط السعودية','طيران ناس','العربية للطيران','إير كايرو','فلاي دبي','طيران الجزيرة','طيران الإمارات'];
const counts={واحد:1,اتنين:2,اثنين:2,تلاته:3,ثلاثه:3,ثلاث:3,تلات:3,اربعه:4,خمسه:5,سته:6,سبعه:7,تمانيه:8,ثمانيه:8,تسعه:9,عشره:10};
const choices={origin:places.map(x=>x[0]),destination:places.map(x=>x[0]),basis:['person','total','night'],currency:['EGP','SAR','USD','EUR','AED'],ticket:['ذهاب فقط','ذهاب وعودة'],room:['فردي','ثنائي','ثلاثي','رباعي','غرفة عائلية'],kind:['فندق','منتجع','شقة فندقية','فيلا خاصة','شقة مصيفية','تأجير سيارة','تأجير سيارة بسائق','هاي اس','ميكروباص','سيارة عائلية','حافلة','استقبال أو توديع في المطار'],degree:['اقتصادية','اقتصادية مميزة','أعمال','أولى'],dateMode:['exact','window']};
const labels={service:'الخدمة',origin:'الانطلاق',destination:'الوجهة',from:'من تاريخ',to:'حتى تاريخ',dateMode:'نوع الموعد',people:'عدد الأشخاص',duration:'المدة (أيام النقل / ليالي الإقامة)',budget:'الحد الأقصى للميزانية',basis:'أساس الميزانية',currency:'العملة',ticket:'نوع الرحلة',room:'نوع الغرفة',kind:'نوع الخدمة',degree:'الدرجة'};
const view=(k,v)=>k==='basis'?{person:'للفرد',total:'الإجمالي',night:'لليلة'}[v]:k==='dateMode'?{exact:'تاريخ محدد',window:'فترة مفضّلة'}[v]:String(v);
const nums={people:100,duration:365,budget:10000000};
const validDate=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x;
const fields=['origin','destination','from','to','dateMode','people','duration','budget','basis','currency','ticket','room','kind','degree'];
function safe(raw,service){const out={service};for(const k of fields){const v=raw[k];if(v===undefined||v==='')continue;if(choices[k]?.includes(v)||(['from','to'].includes(k)&&validDate(v))||(nums[k]&&Number.isInteger(v)&&v>0&&v<=nums[k]))out[k]=v}return out}
function detect(raw){const t=N(raw);return Object.entries(triggers).filter(([k,ss])=>ss.some(s=>word(s).test(t))).map(x=>x[0])}
function rootDetect(raw){const text=N(raw),hits=detect(raw);const existing=[...text.matchAll(/(?<![\p{L}\p{N}])(?:عمره|رحله داخليه|رحلات داخليه)(?![\p{L}\p{N}])/gu)][0];let first=Infinity;for(const s of hits)for(const term of triggers[s]){const m=text.matchAll(word(term)).next().value;if(m)first=Math.min(first,m.index)}return existing&&existing.index<first?[]:hits}
function parse(raw,opts={}){
 const text=N(raw);let work=text;const issues=[],notes=[],found=[],hits=detect(raw),c={service:opts.service||hits[0]};
 if(!types[c.service]||text.length>400)return {cross:true,criteria:c,found,issues:['حدد الخدمة أو اختصر الطلب لأقل من 400 حرف.'],notes};
 if(hits.length>1||hits.length===1&&hits[0]!==c.service)issues.push('طلبك فيه أكتر من خدمة؛ اختار خدمة واحدة وعدّل جملتك.');
 const add=(k,v)=>{if(c[k]!==undefined&&c[k]!==v)issues.push('أكتر من اختيار في '+labels[k]+'؛ راجع الحقل.');else{c[k]=v;found.push(k)}};
 const take=(k,defs)=>{for(const [v,ss] of defs)for(const t of [...ss].sort((a,b)=>b.length-a.length)){const r=word(t);if(r.test(work)){add(k,v);work=work.replace(r,' ')}}};
 take('kind',[['شقة فندقية',['شقه فندقيه']],['فيلا خاصة',['فيلا خاصه','فيلا']],['شقة مصيفية',['شقه مصيفيه']],['منتجع',['منتجع']],['تأجير سيارة بسائق',['سياره بسائق','تاجير سياره بسائق']],['تأجير سيارة',['تاجير سياره','ليموزين']],['هاي اس',['هاي اس']],['ميكروباص',['ميكروباص']],['سيارة عائلية',['سياره عائليه']],['حافلة',['حافله']],['استقبال أو توديع في المطار',['استقبال مطار','استقبال في المطار']]]);
 if(opts.names){const matches=opts.names.filter(x=>x.kind==='hotel'&&x.name?.length>=3&&word(x.name).test(work)).sort((a,b)=>b.name.length-a.name.length);if(matches.length&&c.service==='hotel'){const top=matches[0];if(matches.some(x=>N(x.name)===N(top.name)&&x.name!==top.name))issues.push('اسم الفندق متشابه؛ اكتبه في نموذج الإقامة يدويًا.');else{c.hotel=top.name;work=work.replace(word(top.name),' ');notes.push('اسم الفندق المقروء: '+top.name+'؛ ينتقل للنموذج في نفس التبويب فقط، ولا يوضع في الرابط.')}}}
 if(c.service==='flight')for(const airline of airlines){const r=word(airline);if(r.test(work)){if(c.airline&&c.airline!==airline)issues.push('أكتر من شركة طيران؛ راجع الاختيار.');else c.airline=airline;work=work.replace(r,' ')}}
 for(const ss of Object.values(triggers))for(const t of [...ss].sort((a,b)=>b.length-a.length))work=work.replace(word(t),' ');
 for(const [v,ss] of places)for(const s of ss){const r=new RegExp('(?<![\\p{L}\\p{N}])(?:من|انطلاق من)\\s+(?:مطار\\s+)?'+reEsc(N(s))+'(?![\\p{L}\\p{N}])','gu');if(r.test(work)){add('origin',v);work=work.replace(r,' ')}}
 for(const [v,ss] of places)for(const s of ss){const r=new RegExp('(?<![\\p{L}\\p{N}])(?:(?:الي|في|ل|وجهه)\\s*)?(?:مطار\\s+)?'+reEsc(N(s))+'(?![\\p{L}\\p{N}])','gu');if(r.test(work)){add('destination',v);work=work.replace(r,' ')}}
 take('ticket',[['ذهاب وعودة',['ذهاب وعوده','رايح جاي']],['ذهاب فقط',['ذهاب فقط','ذهاب بس']]]);
 take('room',choices.room.map(x=>[x,[x]]));take('degree',choices.degree.map(x=>[x,[x]]));
 take('basis',[['night',['لليله','لكل ليله','في الليله']],['person',['للفرد','لكل فرد','لكل شخص']],['total',['اجمالي','للاسرة','للاسره','للكل','للاقامه كلها','للمجموعه']]]);
 take('currency',[['EGP',['جنيه','جنيه مصري','جنيهات','egp']],['SAR',['ريال','ريال سعودي','sar']],['USD',['دولار','usd']],['EUR',['يورو','eur']],['AED',['درهم','درهم اماراتي','aed']]]);
 work=work.replace(/(?<![\p{L}\p{N}])(?:ل)?(?:شخصين|فردين|راكبين)(?![\p{L}\p{N}])/gu,(m)=>{add('people',2);return ' '});
 const p=new RegExp('(?<![\\p{L}\\p{N}])(?:ل)?(\\d{1,3}|'+Object.keys(counts).join('|')+')\\s*(?:اشخاص|افراد|ركاب|بالغين|بالغ|كبار|فرد)(?![\\p{L}\\p{N}])','gu');
 work=work.replace(p,(m,v)=>{const n=counts[v]||+v;if(n>0&&n<=100)add('people',n);else issues.push('راجع عدد الأشخاص.');return ' '});
 work=work.replace(/(?<![\p{L}\p{N}])(\d{1,3})\s*(ايام|يوم|يوما|ليالي|ليله)(?![\p{L}\p{N}])/gu,(m,v,unit)=>{if(+v<1||+v>365)issues.push('راجع المدة.');else if(c.service==='flight'||c.service==='hotel'&&!['ليالي','ليله'].includes(unit)||c.service==='transport'&&['ليالي','ليله'].includes(unit))issues.push('وحدة المدة مش مناسبة لنموذج الخدمة؛ راجعها.');else add('duration',+v);return ' '});
 work=work.replace(/(?<![\p{L}\p{N}])(?:(?:من|يوم|بتاريخ)\s+)?(\d{4}-\d\d-\d\d)(?:\s+(?:الي|حتي|لحد)\s+(\d{4}-\d\d-\d\d))?(?![\p{L}\p{N}])/gu,(m,a,b)=>{if(validDate(a)&&(!b||validDate(b)&&a<=b)){add('from',a);if(b)add('to',b);add('dateMode','exact')}else issues.push('التاريخ مش صحيح.');return ' '});
 for(let i=0;i<months.length;i++){const r=new RegExp('(?<![\\p{L}\\p{N}])(?:شهر\\s+)?'+months[i]+'(?:\\s+(20\\d{2}))?(?![\\p{L}\\p{N}])','gu');work=work.replace(r,(m,y)=>{const now=new Date(),yr=y?+y:now.getUTCFullYear()+(i<now.getUTCMonth()?1:0),mm=String(i+1).padStart(2,'0');if(!y)notes.push('اختارنا أقرب سنة للشهر؛ راجعها.');add('from',yr+'-'+mm+'-01');add('to',yr+'-'+mm+'-'+new Date(Date.UTC(yr,i+1,0)).getUTCDate());add('dateMode','window');return ' '})}
 work=work.replace(/(?<![\p{L}\p{N}])(?:في\s+حدود|حدود|حد\s+اقصي|(?:ب)?ميزانيه|ميزانيتي|لحد|اقل\s+من|حتي)\s*(\d[\d,]*(?:\.\d{1,2})?)\s*(الف|الاف)?(?![\p{L}\p{N}])/gu,(m,v,s)=>{const n=Number(v.replace(/,/g,''))*(s?1000:1);if((!v.includes(',')||/^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(v))&&Number.isInteger(n)&&n>0&&n<=nums.budget)add('budget',n);else issues.push('راجع مبلغ الميزانية.');return ' '});
 const remainder=work.replace(/[؟?،,.;:!\-]/g,' ').replace(/(?<![\p{L}\p{N}])(?:عايز|عاوز|محتاج|ابحث|ادور|دور|عن|في|من|الي|ل|على|علي|رحله|رحلات|برنامج|حجز|مطار|و|ب|السفر|تكون|يكون|تبقي|تبقا|عايزها|عاوزها|لو سمحت|ممكن|من فضلك)(?![\p{L}\p{N}])/gu,' ').replace(/\s+/g,' ').trim();
 if(remainder)issues.push('كلمات مش مفهومة (مش هنستخدمها تلقائيًا): '+remainder.slice(0,120));
 return {cross:true,criteria:c,found,issues,notes};
}
function checks(c){const e=[];if(c.budget&&(!c.basis||!c.currency))e.push('حدد أساس الميزانية والعملة قبل المتابعة.');if(c.from&&c.to&&c.to<c.from)e.push('راجع ترتيب التاريخين.');if((c.from||c.to)&&!c.dateMode)e.push('حدد هل الموعد تاريخ بالضبط ولا فترة مفضّلة.');if(c.dateMode==='exact'&&c.service==='hotel'&&c.from&&c.to&&c.to===c.from)e.push('المغادرة لازم تكون بعد الوصول.');if(c.service==='hotel'&&c.dateMode==='exact'&&c.from&&c.to&&c.duration&&Date.parse(c.to)-Date.parse(c.from)!==c.duration*86400000)e.push('عدد الليالي مش مطابق للتواريخ.');if(['transport','flight'].includes(c.service)&&c.origin&&c.origin===c.destination)e.push('الانطلاق لازم يختلف عن الوجهة.');if(c.ticket==='ذهاب فقط'&&c.to&&c.dateMode==='exact')e.push('نوع الذهاب فقط لا يقبل تاريخ عودة. عدّل الحقول.');if(['flight','transport'].includes(c.service)&&c.dateMode==='exact'&&c.to&&!c.ticket)e.push('حدد نوع التذكرة قبل استخدام تاريخ العودة.');if(c.service==='hotel'&&c.kind&&!choices.kind.slice(0,5).includes(c.kind)||c.service==='transport'&&c.kind&&!choices.kind.slice(5).includes(c.kind)||c.service==='flight'&&c.kind)e.push('نوع الخدمة مش مطابق؛ عدّله.');if(c.service!=='hotel'&&c.room)e.push('نوع الغرفة لا يخص هذه الخدمة. عدّله.');if(c.service!=='flight'&&c.degree)e.push('درجة الطيران لا تخص هذه الخدمة. عدّلها.');if(c.service==='hotel'&&c.ticket)e.push('نوع تذكرة الذهاب والعودة لا يخص الإقامة.');if(c.service==='flight'&&c.duration)e.push('مدة الرحلة بالأيام لا تحل محل تاريخ التذكرة.');return e}
function url(raw,base){const c=safe(raw,raw.service),u=new URL(routes[c.service],base);if(!new URL(base).pathname.includes('/services/'))u.pathname=u.pathname.replace(/\/([^/]+)$/,'/services/$1');u.search='';u.hash='';for(const k of fields)if(c[k]!==undefined)u.searchParams.set('ss_'+k,String(c[k]));u.searchParams.set('ss_review','1');return u}
function restore(raw,service){const q=new URLSearchParams(raw),c={service};if(q.get('ss_review')!=='1')return null;for(const k of fields){if(!q.has('ss_'+k))continue;const v=q.get('ss_'+k),x=nums[k]&&/^\d+$/.test(v)?+v:v;if(safe({[k]:x},service)[k]!==undefined)c[k]=x;else return null}return c}
function review(host,r,onApply){const d=host.ownerDocument,el=(tag,t)=>{const x=d.createElement(tag);if(t!==undefined)x.textContent=t;return x};host.replaceChildren();const c=r.criteria;host.append(el('h4','راجع اللي فهمناه: '+types[c.service]));for(const note of r.notes||[])host.append(el('p',note));for(const issue of r.issues||[])host.append(el('p',issue));if(r.issues?.length){host.append(el('p','عدّل الجملة أو الحقول ووافق صراحةً إن الكلام غير المقروء مش شرط مطلوب.'))}
 const box=el('div'),controls={};box.className='fields';box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px';
 for(const k of fields){if(!c[k]&&((c.service==='hotel'&&['origin','ticket','degree'].includes(k))||(c.service!=='hotel'&&k==='room')||(c.service==='flight'&&['duration','kind'].includes(k))||(c.service!=='flight'&&k==='degree')))continue;
  const label=el('label',labels[k]),x=el(choices[k]?'select':'input');if(choices[k]){x.append(new Option('بدون تحديد',''));for(const v of k==='kind'?(c.service==='hotel'?choices.kind.slice(0,5):choices.kind.slice(5)):choices[k])x.append(new Option(view(k,v),v))}else{x.type=nums[k]?'number':'date';if(nums[k]){x.min='1';x.max=String(nums[k]);x.step='1'}}x.value=c[k]??'';controls[k]=x;label.append(x);box.append(label)}
 let nameInput;if(['hotel','flight'].includes(c.service)){const k=c.service==='hotel'?'hotel':'airline',label=el('label',c.service==='hotel'?'اسم الفندق (اختياري، على الجهاز فقط)':'شركة الطيران المفضلة (اختياري، على الجهاز فقط)');nameInput=el('input');nameInput.type='text';nameInput.maxLength=100;nameInput.value=c[k]||'';label.append(nameInput);if(!location.pathname.includes('/services/'))label.append(el('small','لو كتبت اسم مختلف يدويًا، اكتبه مرة تانية في النموذج؛ مش هنحفظ نصك.'));box.append(label)}host.append(box);let ack;if(r.issues?.length){const lab=el('label','راجعت الحقول، والكلمات اللي لم تُفهم مش شروط هنطبقها.');ack=el('input');ack.type='checkbox';lab.prepend(ack);host.append(lab)}
 const action=el('button','استخدم الاختيارات في نموذج الاستفسار'),status=el('p');action.type='button';action.className='btn';status.setAttribute('role','status');host.append(action,status);host.append(el('small','ده تجهيز استفسار فقط؛ مفيش أسعار أو توافر مؤكد، ومش هنبعت أي رسالة تلقائيًا.'));
 action.onclick=()=>{const raw={service:c.service};for(const [k,x]of Object.entries(controls))if(x.value!==''){if(!x.checkValidity()){x.reportValidity();return}raw[k]=nums[k]?Number(x.value):x.value}const s=safe(raw,c.service),errs=checks(s);if(ack&&!ack.checked){status.textContent='أكّد إنك راجعت الكلمات غير المفهومة، أو عدّل الجملة.';return}if(errs.length){status.textContent=errs.join(' ');return}if(Object.keys(raw).length!==Object.keys(s).length){status.textContent='راجع قيمة أحد الحقول.';return}if(nameInput?.value.trim()){if(!nameInput.checkValidity()){nameInput.reportValidity();return}const k=s.service==='hotel'?'hotel':'airline';s[k]=nameInput.value.trim();if(c[k]===s[k])s.publicName=true}onApply(s,status)}
}
const generated=new WeakMap();function applyForm(c,form,status){const previous=generated.get(form)||new Map(),next=new Map();for(const [x,val] of previous){if(!x.disabled&&x.value===val){x.value='';x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))}}generated.set(form,next);const d=form.ownerDocument,field=name=>[...form.elements].find(x=>x.name===name&&!x.disabled),set=(name,value)=>{const x=field(name);if(!x||value===undefined||value==='')return false;if(x.tagName==='SELECT'&&![...x.options].some(o=>o.value===String(value)))return false;x.value=String(value);if(x.value!==String(value))return false;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}));next.set(x,x.value);return true};
 const rest=[],today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),mark=(k,v)=>rest.push(labels[k]+': '+view(k,v));
 let old=form.querySelector('textarea[name="ملاحظات / استفسار"]');
 let prefix=old?.value||'';
 // Replace only the generated block, preserve anything independently entered by customer.
 prefix=prefix.replace(/(?:^|\n)\[اختيارات البحث\]\n[\s\S]*?\n\[\/اختيارات البحث\](?=\n|$)/g,'').trim();
 if(c.service==='hotel'){
  if(c.kind)set('نوع الإقامة',c.kind);
  if(c.destination){const region=c.destination==='مكة'?'مكة المكرمة':c.destination==='المدينة'?'المدينة المنورة':domestic.has(c.destination)?'مصر':'خارج مصر';set('مكان الإقامة',region);if(region==='مصر'||region==='خارج مصر')set('المدينة / المنطقة',c.destination);if(region==='خارج مصر'&&countries[c.destination])set('الدولة',countries[c.destination])}
  if(c.hotel)set('اسم مكان الإقامة',c.hotel);
  if(c.origin)mark('origin',c.origin);
  if(c.room&&!set('نوع الغرفة',c.room))mark('room',c.room);
  if(c.duration&&!set('عدد الليالي',c.duration))mark('duration',c.duration);
  if(c.people)set('عدد الأفراد',c.people);
  if(c.dateMode==='exact'){if(c.from&&c.from>=today)set('تاريخ الوصول',c.from);else if(c.from)mark('from',c.from);if(c.to&&c.to>=today)set('تاريخ المغادرة',c.to);else if(c.to)mark('to',c.to)}
  if(c.budget){const region=field('مكان الإقامة')?.value,expected=['مكة المكرمة','المدينة المنورة'].includes(region)?'SAR':region==='مصر'?'EGP':null;const curr=expected===c.currency||!expected&&region==='خارج مصر'&&set('العملة',({EGP:'جنيه مصري (EGP)',SAR:'ريال سعودي (SAR)',USD:'دولار أمريكي (USD)',EUR:'يورو (EUR)',AED:'درهم إماراتي (AED)'})[c.currency]);if(curr&&['night','total'].includes(c.basis)){set('أساس ميزانية الإقامة',c.basis==='night'?'لليلة الواحدة':'إجمالي الإقامة');if(!set(c.basis==='night'?'ميزانية الليلة إلى':'إجمالي ميزانية الإقامة إلى',c.budget)){mark('budget',c.budget);mark('basis',c.basis);mark('currency',c.currency)}}else{mark('budget',c.budget);mark('basis',c.basis);mark('currency',c.currency);rest.push('ميزانية للاستفسار فقط؛ لم يتم تحويل العملة أو أساس السعر.')}}
 }else{
  const flight=c.service==='flight',airportCities=new Set(['القاهرة','برج العرب','جدة','المدينة','الرياض','الدمام','الأقصر','أسوان','شرم الشيخ','الغردقة','أسيوط','سوهاج','سفنكس']);if(c.origin){if(!flight||airportCities.has(c.origin))set(flight?'من مطار':'من',c.origin);else{mark('origin',c.origin);rest.push('مدينة انطلاق مطلوبة؛ المطار يحتاج تحديدًا.')}}if(c.destination){if(!flight||airportCities.has(c.destination))set(flight?'إلى مطار':'الوجهة',c.destination);else{mark('destination',c.destination);rest.push('الوجهة مدينة مطلوبة؛ المطار يحتاج تحديدًا.')}}if(c.ticket)set(flight?'نوع التذكرة':'نوع الرحلة',c.ticket);
  if(c.kind)set('نوع الخدمة',c.kind);if(flight&&c.airline)set('شركة الطيران المفضلة',c.airline);if(c.degree)set('الدرجة',c.degree);if(c.people)set(flight?'عدد الأفراد':'عدد الركاب',c.people);if(c.duration)set('مدة الإيجار (إن وجدت)',c.duration+' أيام');
  if(c.dateMode==='exact'){if(c.from&&c.from>=today)set('تاريخ الذهاب',c.from);else if(c.from)mark('from',c.from);if(c.to&&c.to>=today&&c.ticket==='ذهاب وعودة')set('تاريخ العودة (إن وجد)',c.to);else if(c.to)mark('to',c.to)}
  if(c.budget){mark('budget',c.budget);mark('basis',c.basis);mark('currency',c.currency);rest.push('ميزانية للاستفسار فقط، لا يوجد تأكيد للسعر.')}
 }
 if(c.dateMode==='window'){rest.push('فترة سفر مفضّلة، ليست حجزًا بتاريخ محدد: '+[c.from,c.to].filter(Boolean).join(' إلى '));if(c.service==='flight')set('تفضيل موعد ومسار السفر','مرن حسب السعر والرحلات')}
 if(old){const value=[prefix,rest.length?'[اختيارات البحث]\n'+rest.join('\n')+'\n[/اختيارات البحث]':''].filter(Boolean).join('\n');if(value.length<=old.maxLength){old.value=value;old.dispatchEvent(new Event('input',{bubbles:true}))}else{status.textContent='الملاحظات وصلت للحد؛ راجع الاختيارات يدويًا قبل تجهيز الرسالة.';return}}
 const any=Object.keys(c).length>1;if(!any){status.textContent='اختار معيار واحد على الأقل.';return}
 status.textContent='الاختيارات انتقلت لنموذج الاستفسار. راجعها وكمل البيانات المطلوبة بنفسك.';const u=url(c,location.href);history.replaceState(history.state,'',u.href);form.scrollIntoView({block:'start'});
}
function mount(){const service=Object.keys(routes).find(k=>location.pathname.endsWith('/services/'+routes[k]));if(!service)return;const d=document,form=d.querySelector(service==='hotel'?'#hotel-request72':'form[data-service]');if(!form||d.getElementById('serviceSentence234'))return;
 const section=d.createElement('section');section.id='serviceSentence234';section.className='card';const h=d.createElement('h3');h.textContent='قولنا محتاج إيه';const label=d.createElement('label');label.textContent='اكتب اللي محتاجه في جملة';const input=d.createElement('textarea');input.maxLength=400;input.rows=3;input.placeholder=service==='hotel'?'فندق في مكة في فبراير 2027 لثلاثة أشخاص في حدود 900 ريال لليلة':service==='flight'?'طيران من القاهرة إلى جدة في فبراير 2027 لشخصين':'نقل من الإسكندرية إلى القاهرة يوم 2027-02-20 لثلاثة أشخاص';label.append(input);const button=d.createElement('button');button.type='button';button.className='btn light';button.textContent='شوف اللي فهمناه';const host=d.createElement('div');host.setAttribute('aria-live','polite');section.append(h,label,button,host);form.before(section);
 const present=r=>review(host,r,(spec,status)=>applyForm(spec,form,status));
 button.onclick=()=>present(parse(input.value,{service}));input.oninput=()=>host.replaceChildren();
 const c=restore(location.search,service);if(c){let hotel,airline;try{const q=new URLSearchParams(location.search),token=q.get('ss_token'),v=JSON.parse(sessionStorage.getItem('safirSentence234Handoff')||'null');sessionStorage.removeItem('safirSentence234Handoff');if(token&&v?.token===token&&v.expires>Date.now()&&v.service===service){if(typeof v.hotel==='string')hotel=v.hotel;if(typeof v.airline==='string')airline=v.airline}}catch(_){}if(hotel)c.hotel=hotel;if(airline)c.airline=airline;present({criteria:c,issues:[],notes:hotel?['اسم الفندق المقروء: '+hotel]:[]})}
}
function navigate(c){if(!types[c.service]||checks(c).length)return false;const u=url(c,location.href);if(c.publicName&&((c.hotel&&typeof c.hotel==='string'&&c.hotel.length<=100)||(c.airline&&typeof c.airline==='string'&&c.airline.length<=100)))try{const token=crypto.randomUUID();sessionStorage.setItem('safirSentence234Handoff',JSON.stringify({token,service:c.service,hotel:c.hotel,airline:c.airline,expires:Date.now()+60000}));u.searchParams.set('ss_token',token)}catch(_){}location.assign(u.href);return true}
g.SafirServiceSentence234=Object.freeze({detect:rootDetect,parse,safe,checks,url,restore,review,navigate});
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount()}
})(typeof window==='object'?window:globalThis);

/* Four additional current service enquiry forms. No inventory, booking or eligibility inference. */
(function(g){
'use strict';
const prior=g.SafirServiceSentence234,N=g.SafirSentence231.norm;
const config={
 hajj:{title:'الحج',path:'hajj.html',words:['الحج','حج'],sample:'حج بري لشخصين في حدود 150000 جنيه للفرد',keys:['kind','people','budget','basis','currency','from','to','mode'],fields:{kind:'نوع الحج',people:'عدد المسافرين'}},
 visa:{title:'التأشيرات',path:'visa.html',words:['تاشيره','تاشيرات','فيزا'],sample:'تأشيرة للسعودية سياحية 90 يوم بتاريخ 2027-02-20',keys:['country','kind','duration','from','to','mode','budget','basis','currency'],fields:{country:'الدولة',kind:'نوع التأشيرة',duration:'المدة المطلوبة'}},
 gift:{title:'إهداء عمرة',path:'gift.html',words:['اهدي عمره','اهداء عمره','هديه عمره','عمرة هدية','هديه'],sample:'أهدي عمرة للوالدين لشخصين رمضان من برج العرب بميزانية 90000 جنيه إجمالي تقسيط',keys:['recipient','people','season','origin','budget','basis','currency','payment','from','to','mode'],fields:{recipient:'الهدية',people:'عدد المعتمرين',season:'الشهر المفضل',payment:'طريقة السداد',origin:'مطار السفر'}},
 barcode:{title:'الباركود',path:'barcode.html',words:['باركود','الباركود'],sample:'استخراج باركود جديد بتاريخ 2027-02-20',keys:['kind','from','to','mode','budget','basis','currency'],fields:{kind:'نوع الخدمة'}}
};
const opts={
 hajj:{kind:['بري','اقتصادي أ','اقتصادي ب','اقتصادي ج','خمس نجوم أ','خمس نجوم ب','VIP']},
 visa:{country:['السعودية','الإمارات','البحرين','عمان','أخرى'],kind:['عمرة B2C','عمرة بالباركود','سياحية','زيارة شخصية','أعمال','مرور','أخرى'],duration:['زيارة واحدة','90 يوم','متعددة السفريات','سنة','غير محدد']},
 gift:{recipient:['والدي','والدتي','الوالدين','زوجي','زوجتي','حد من الأسرة','شخص آخر'],season:['رجب','شعبان','رمضان','شوال','موعد آخر'],origin:['برج العرب','القاهرة','مطار آخر'],payment:['كاش','تقسيط إن كان متاحًا']},
 barcode:{kind:['استخراج باركود جديد','تجديد باركود','استفسار عن المتطلبات']}
};
const common={basis:['person','total'],currency:['EGP','SAR','USD','EUR','AED'],mode:['exact','window']};
const labels={kind:'نوع الخدمة',country:'الدولة',duration:'المدة المطلوبة',recipient:'الهدية لمين؟',people:'عدد الأشخاص',season:'الشهر المفضل',origin:'مطار السفر',payment:'طريقة السداد',budget:'سقف الميزانية',basis:'أساس الميزانية',currency:'العملة',from:'من تاريخ',to:'حتى تاريخ',mode:'نوع الموعد'};
const describe=(k,v)=>k==='basis'?{person:'للفرد',total:'إجمالي'}[v]:k==='mode'?{exact:'تاريخ محدد',window:'فترة مفضّلة'}[v]:String(v);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),word=s=>new RegExp('(?<![\\p{L}\\p{N}])'+esc(N(s))+'(?![\\p{L}\\p{N}])','gu');
const date=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x;
const choices=(s,k)=>opts[s]?.[k]||common[k];
const countMax=s=>s==='gift'?50:1000;
function safe(raw,s){if(!config[s])return null;const out={service:s};for(const k of config[s].keys){const v=raw[k];if(v===undefined||v==='')continue;if(choices(s,k)?.includes(v)||(['from','to'].includes(k)&&date(v))||(k==='people'&&Number.isInteger(v)&&v>0&&v<=countMax(s))||(k==='budget'&&Number.isInteger(v)&&v>0&&v<=10000000))out[k]=v;}return out}
function extraDetect(raw){const t=N(raw),found=[];for(const [s,c]of Object.entries(config))for(const phrase of c.words){const m=t.matchAll(word(phrase)).next().value;if(m)found.push({s,i:m.index,len:m[0].length})}found.sort((a,b)=>a.i-b.i||b.len-a.len);if(!found.length)return null;
 // Preserve explicit Umrah/domestic or the existing flight/transport/hotel intent when first in the sentence.
 const old=t.match(/(?<![\p{L}\p{N}])(?:عمره|رحله داخليه|رحلات داخليه|فندق|فنادق|طيران|نقل|تذكره)(?![\p{L}\p{N}])/u);
 if(old&&old.index<found[0].i)return null;return found[0].s}
const months=['يناير','فبراير','مارس','ابريل','مايو','يونيو','يوليو','اغسطس','سبتمبر','اكتوبر','نوفمبر','ديسمبر'];
const counts={واحد:1,اتنين:2,اثنين:2,تلاته:3,ثلاثه:3,ثلاث:3,تلات:3,اربعه:4,خمسه:5,سته:6,سبعه:7,تمانيه:8,ثمانيه:8,تسعه:9,عشره:10};
function parse(raw,s){let work=N(raw);const c={service:s},issues=[],notes=[],found=[];if(!config[s]||work.length>400)return {extra:true,cross:true,criteria:c,issues:['اختصر طلبك وحدد الخدمة.'],notes,found};
 const add=(k,v)=>{if(c[k]!==undefined&&c[k]!==v)issues.push('أكتر من اختيار في '+labels[k]+'؛ راجع الحقل.');else{c[k]=v;found.push(k)}};
 const take=(k,defs)=>{for(const [v,ss] of defs)for(const q of [...ss].sort((a,b)=>b.length-a.length)){const re=word(q);if(re.test(work)){add(k,v);work=work.replace(re,' ')}}};
 // Match specific service options before removing the service intent.
 if(s==='hajj')take('kind',opts.hajj.kind.map(v=>[v,[v]]));
 if(s==='visa'){take('country',opts.visa.country.filter(v=>v!=='أخرى').map(v=>[v,[v,'ل'+v, v.startsWith('ال')?'ل'+v.slice(1):'ل'+v]]));take('kind',opts.visa.kind.filter(v=>v!=='أخرى').map(v=>[v,[v]]));take('duration',opts.visa.duration.map(v=>[v,[v]]))}
 if(s==='gift'){take('recipient',opts.gift.recipient.map(v=>[v,[v,'ل'+v, v.startsWith('ال')?'ل'+v.slice(1):'ل'+v]]));take('season',opts.gift.season.map(v=>[v,[v]]));take('origin',opts.gift.origin.map(v=>[v,[v]]));take('payment',[['كاش',['كاش','نقدا']],['تقسيط إن كان متاحًا',['تقسيط إن كان متاحًا','تقسيط']]])}
 if(s==='barcode')take('kind',[['استخراج باركود جديد',['استخراج باركود جديد','باركود جديد']],['تجديد باركود',['تجديد باركود']],['استفسار عن المتطلبات',['استفسار عن المتطلبات','متطلبات الباركود']]]);
 for(const v of config[s].words.sort((a,b)=>b.length-a.length))work=work.replace(word(v),' ');
 if(s==='gift')work=work.replace(word('عمرة'),' ');
 if(['gift','hajj'].includes(s)){work=work.replace(/(?<![\p{L}\p{N}])(?:ل)?(?:شخصين|فردين)(?![\p{L}\p{N}])/gu,()=>{add('people',2);return ' '});const p=new RegExp('(?<![\\p{L}\\p{N}])(?:ل)?(\\d{1,3}|'+Object.keys(counts).join('|')+')\\s*(?:اشخاص|افراد|مسافرين|معتمرين|بالغين|فرد)(?![\\p{L}\\p{N}])','gu');work=work.replace(p,(m,v)=>{const n=counts[v]||+v;if(n>0&&n<=countMax(s))add('people',n);else issues.push('راجع العدد.');return ' '})}
 take('basis',[['person',['للفرد','لكل فرد','لكل شخص']],['total',['اجمالي','اجماليه','للاسرة','للاسره','للكل','للمجموعه']]]);
 take('currency',[['EGP',['جنيه','جنيه مصري','جنيهات','egp']],['SAR',['ريال','ريال سعودي','sar']],['USD',['دولار','usd']],['EUR',['يورو','eur']],['AED',['درهم','درهم اماراتي','aed']]]);
 work=work.replace(/(?<![\p{L}\p{N}])(?:(?:من|يوم|بتاريخ)\s+)?(\d{4}-\d\d-\d\d)(?:\s+(?:الي|حتي|لحد)\s+(\d{4}-\d\d-\d\d))?(?![\p{L}\p{N}])/gu,(m,a,b)=>{if(date(a)&&(!b||date(b)&&a<=b)){add('from',a);if(b)add('to',b);add('mode',b?'window':'exact')}else issues.push('التاريخ مش صحيح.');return ' '});
 for(let i=0;i<months.length;i++){const re=new RegExp('(?<![\\p{L}\\p{N}])(?:شهر\\s+)?'+months[i]+'(?:\\s+(20\\d{2}))?(?![\\p{L}\\p{N}])','gu');work=work.replace(re,(m,y)=>{const now=new Date(),year=y?+y:now.getUTCFullYear()+(i<now.getUTCMonth()?1:0),mm=String(i+1).padStart(2,'0');if(!y)notes.push('اختارنا أقرب سنة ميلادية؛ راجعها.');add('from',year+'-'+mm+'-01');add('to',year+'-'+mm+'-'+new Date(Date.UTC(year,i+1,0)).getUTCDate());add('mode','window');return ' '})}
 work=work.replace(/(?<![\p{L}\p{N}])(?:في\s+حدود|حدود|حد\s+اقصي|(?:ب)?ميزانيه|ميزانيتي|لحد|اقل\s+من|حتي)\s*(\d[\d,]*(?:\.\d{1,2})?)\s*(الف|الاف)?(?![\p{L}\p{N}])/gu,(m,v,suffix)=>{const n=Number(v.replace(/,/g,''))*(suffix?1000:1);if((!v.includes(',')||/^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(v))&&Number.isInteger(n)&&n>0&&n<=10000000)add('budget',n);else issues.push('راجع الميزانية.');return ' '});
 const rem=work.replace(/[؟?،,.;:!\-]/g,' ').replace(/(?<![\p{L}\p{N}])(?:عايز|عاوز|محتاج|ابحث|ادور|دور|عن|في|من|الي|ل|على|علي|رحله|رحلات|برنامج|حجز|و|ب|السفر|تكون|يكون|تبقي|تبقا|عايزها|عاوزها|لو سمحت|ممكن|من فضلك)(?![\p{L}\p{N}])/gu,' ').replace(/\s+/g,' ').trim();if(rem)issues.push('كلمات مش مفهومة (مش هنستخدمها تلقائيًا): '+rem.slice(0,120));
 return {extra:true,cross:true,criteria:c,issues,notes,found};
}
function check(c){const e=[];if(c.budget&&(!c.basis||!c.currency))e.push('حدد أساس الميزانية والعملة.');if((c.from||c.to)&&!c.mode)e.push('حدد نوع الموعد.');if(c.from&&c.to&&c.to<c.from)e.push('راجع التاريخين.');if(c.mode==='exact'&&c.to)e.push('التاريخ المحدد واحد؛ غيّر نوع الموعد لفترة أو احذف التاريخ الثاني.');if(c.service==='gift'&&c.from&&c.season)e.push('اختار الشهر الهجري أو التاريخ الميلادي، أو وضّح أحدهما في النموذج.');return e}
function makeURL(c,base){const x=safe(c,c.service),u=new URL(config[c.service].path,base);if(!new URL(base).pathname.includes('/services/'))u.pathname=u.pathname.replace(/\/([^/]+)$/,'/services/$1');u.search='';u.hash='';u.searchParams.set('sx_review','1');for(const k of config[c.service].keys)if(x[k]!==undefined)u.searchParams.set('sx_'+k,String(x[k]));return u}
function restore(s){const q=new URLSearchParams(location.search),raw={service:s};if(q.get('sx_review')!=='1')return null;for(const k of config[s].keys)if(q.has('sx_'+k)){const v=q.get('sx_'+k);raw[k]=['budget','people'].includes(k)&&/^\d+$/.test(v)?Number(v):v}const c=safe(raw,s);return Object.keys(c).length===Object.keys(raw).length?c:null}
function review(host,r,apply){const d=host.ownerDocument,el=(tag,t)=>{const x=d.createElement(tag);if(t!==undefined)x.textContent=t;return x},c=r.criteria,s=c.service;host.replaceChildren(el('h4','راجع اللي فهمناه: '+config[s].title));for(const note of r.notes||[])host.append(el('p',note));for(const issue of r.issues||[])host.append(el('p',issue));
 const fields=el('div'),controls={};fields.className='fields';fields.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px';
 for(const k of config[s].keys){const label=el('label',labels[k]),values=choices(s,k),x=el(values?'select':'input');if(values){x.append(new Option('بدون تحديد',''));for(const v of values)x.append(new Option(describe(k,v),v))}else{x.type=['people','budget'].includes(k)?'number':'date';if(x.type==='number'){x.min='1';x.max=String(k==='people'?countMax(s):10000000);x.step='1'}}x.value=c[k]??'';controls[k]=x;label.append(x);fields.append(label)}host.append(fields);
 let ack;if(r.issues?.length){const lab=el('label','راجعت الحقول، والكلمات غير المفهومة مش شروط هنطبقها.');ack=el('input');ack.type='checkbox';lab.prepend(ack);host.append(lab)}
 const button=el('button','استخدم الاختيارات في نموذج الاستفسار'),status=el('p');button.type='button';button.className='btn';status.setAttribute('role','status');host.append(button,status,el('small','ده استفسار فقط. لا يعني إن الخدمة متاحة، التأشيرة مقبولة، أو السعر مؤكد. مفيش إرسال تلقائي.'));
 button.onclick=()=>{const raw={service:s};for(const [k,x]of Object.entries(controls))if(x.value!==''){if(!x.checkValidity()){x.reportValidity();return}raw[k]=['people','budget'].includes(k)?+x.value:x.value}const c=safe(raw,s),errors=check(c);if(ack&&!ack.checked){status.textContent='راجع الكلمات اللي لم تُفهم، أو عدّل الجملة.';return}if(Object.keys(c).length!==Object.keys(raw).length||Object.keys(c).length===1){status.textContent='راجع الاختيارات وحدد معيارًا واحدًا على الأقل.';return}if(errors.length){status.textContent=errors.join(' ');return}apply(c,status)}
}
const generated=new WeakMap();
function applyForm(c,form,status){const conf=config[c.service],prior=generated.get(form)||new Map(),next=new Map(),field=n=>[...form.elements].find(x=>x.name===n&&!x.disabled),emit=x=>{x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))};
 for(const [x,v]of prior)if(!x.disabled&&x.value===v){x.value='';emit(x)}generated.set(form,next);
 const set=(n,v)=>{const x=field(n);if(!x||v===undefined||v==='')return false;if(x.tagName==='SELECT'&&![...x.options].some(o=>o.value===String(v)))return false;x.value=String(v);if(x.value!==String(v))return false;emit(x);next.set(x,x.value);return true};
 const notes=[];for(const [k,n]of Object.entries(conf.fields))if(c[k]!==undefined&&!set(n,c[k]))notes.push(labels[k]+': '+describe(k,c[k]));
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),dateField=c.service==='visa'?'تاريخ السفر المتوقع':c.service==='barcode'?'تاريخ السفر':null;
 if(c.from||c.to){if(c.from&&c.mode==='exact'&&dateField&&c.from>=today)set(dateField,c.from);else notes.push((c.mode==='window'?'فترة مفضّلة: ':'موعد مطلوب: ')+[c.from,c.to].filter(Boolean).join(' إلى '))}
 if(c.budget){if(c.service==='gift'&&c.basis==='total'&&c.currency==='EGP')set('الميزانية الإجمالية بالجنيه',c.budget);else notes.push('ميزانية للاستفسار فقط: '+c.budget+' '+c.currency+' '+describe('basis',c.basis)+' (بدون تحويل أو تأكيد سعر)')}
 const area=field(c.service==='gift'?'ملاحظات':'ملاحظات / استفسار');if(area){const keep=area.value.replace(/(?:^|\n)\[اختيارات البحث\]\n[\s\S]*?\n\[\/اختيارات البحث\](?=\n|$)/g,'').trim(),value=[keep,notes.length?'[اختيارات البحث]\n'+notes.join('\n')+'\n[/اختيارات البحث]':''].filter(Boolean).join('\n');if(value.length>area.maxLength){status.textContent='الملاحظات وصلت للحد؛ راجع الاختيارات يدويًا.';return}area.value=value;emit(area)}
 status.textContent='جهّزنا اختياراتك في النموذج. راجعها وكمل البيانات بنفسك.';history.replaceState(history.state,'',makeURL(c,location.href).href);form.scrollIntoView({block:'start'})
}
function mount(){const s=Object.keys(config).find(s=>location.pathname.endsWith('/services/'+config[s].path));if(!s)return;const d=document,form=d.querySelector('form[data-service]');if(!form||d.getElementById('serviceSentence235'))return;const section=d.createElement('section'),h=d.createElement('h3'),label=d.createElement('label'),input=d.createElement('textarea'),button=d.createElement('button'),host=d.createElement('div');section.id='serviceSentence235';section.className='card';h.textContent='قولنا محتاج إيه';label.textContent='اكتب اللي محتاجه في جملة';input.maxLength=400;input.rows=3;input.placeholder=config[s].sample;label.append(input);button.type='button';button.className='btn light';button.textContent='شوف اللي فهمناه';host.setAttribute('aria-live','polite');section.append(h,label,button,host);form.before(section);const show=r=>review(host,r,(c,status)=>applyForm(c,form,status));button.onclick=()=>show(parse(input.value,s));input.oninput=()=>host.replaceChildren();const c=restore(s);if(c)show({criteria:c,issues:[],notes:[]})}
g.SafirServiceSentence234=Object.freeze({...prior,detect(raw){const s=extraDetect(raw);return s?[s]:prior.detect(raw)},parse(raw,opts){const s=extraDetect(raw);return s?parse(raw,s):prior.parse(raw,opts)},review(host,r,apply){return r.extra?review(host,r,apply):prior.review(host,r,apply)},navigate(c){if(!config[c.service])return prior.navigate(c);if(check(c).length)return false;location.assign(makeURL(c,location.href).href);return true}});
g.SafirExtraSentence235=Object.freeze({parse,safe,check,makeURL,extraDetect});
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount()}
})(typeof window==='object'?window:globalThis);

;

;/* advisorMarket117.js */
/* Market prices and opportunity hunter: local-only, no network or notification permissions. */
(function(g){
'use strict';
const ARCHIVE_HISTORY360={"schema":1,"sources":[{"version":1,"issuedAt":"2026-12-29T20:50:21.987Z","digest":"329ee22938aec38e64a771e6bf835e2e9429e46564e93174c675d860b2fa2495","records":396,"activeRecords":389},{"version":2,"issuedAt":"2026-12-30T04:54:09.051Z","digest":"6c1c8f2bb5e87bba0b8229031661386a8ac890eac1794864ce3ba505fbeb2155","records":396,"activeRecords":380},{"version":3,"issuedAt":"2026-12-30T14:37:12.631Z","digest":"1d40c8735dbadda1c5b6beeef1da8b398b66b6c9f75bcdc9a2de7356f126e703","records":396,"activeRecords":380},{"version":4,"issuedAt":"2026-12-30T23:36:08.147Z","digest":"8ffed2f35de72fba54c00234a40c6c717b41be0d4c882c40fa4547fb54f92d13","records":396,"activeRecords":368}],"intervals":[{"from":1,"to":2,"activeBefore":389,"activeAfter":380,"matched":380,"termsSame":380,"knownRoomPairs":1133,"changedRoomPairs":0,"changedOffers":0,"strictRoomPairs":0,"groups":[]},{"from":2,"to":3,"activeBefore":380,"activeAfter":380,"matched":380,"termsSame":380,"knownRoomPairs":1133,"changedRoomPairs":0,"changedOffers":0,"strictRoomPairs":0,"groups":[]},{"from":3,"to":4,"activeBefore":380,"activeAfter":368,"matched":368,"termsSame":368,"knownRoomPairs":1097,"changedRoomPairs":0,"changedOffers":0,"strictRoomPairs":0,"groups":[]}],"whole":{"from":1,"to":4,"activeBefore":389,"activeAfter":368,"matched":368,"termsSame":368,"knownRoomPairs":1097,"changedRoomPairs":0,"changedOffers":0,"strictRoomPairs":0,"groups":[]}}; // generated by tools/safir-historical-prices360.cjs
const AIRPORTS=['برج العرب','القاهرة','الأقصر','أسوان','الغردقة','شرم الشيخ','سوهاج','أسيوط','سفنكس'];
const KEY='umrahMarket117:v1',ROOMS=['رباعي','ثلاثي','ثنائي'],SEASONS=['رجب','شعبان','شعبان واستقبال رمضان','أول رمضان','وسط رمضان','رمضان كامل','العشر الأواخر','أواخر رمضان','رمضان','شوال'];
const fmt=n=>Number(n).toLocaleString('ar-EG',{maximumFractionDigits:2});
const nowOf=o=>typeof o.now==='function'?o.now():Date.now();
const norm=s=>String(s||'').normalize('NFKC').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/[\u0640\u064b-\u065f]/g,'').trim().replace(/\s+/g,' ').toLowerCase();
const day=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''))&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
function seasonOf(o){
 const t=norm([o.season,o.title,o.period].filter(Boolean).join(' '));
 if(/العشر\s*(?:الايام\s*)?الاواخر/.test(t))return 'العشر الأواخر';
 if(/استقبال رمضان|شعبان.*رمضان|رمضان.*شعبان/.test(t))return 'شعبان واستقبال رمضان';
 if(/رمضان كامل|كامل رمضان|شهر رمضان كامل/.test(t))return 'رمضان كامل';
 if(/اخر رمضان|اواخر رمضان|ختام رمضان/.test(t))return 'أواخر رمضان';
 if(/اول رمضان|بدايه رمضان/.test(t))return 'أول رمضان';
 if(/وسط رمضان|منتصف رمضان/.test(t))return 'وسط رمضان';
 if(/شوال/.test(t)&&!/رمضان/.test(t))return 'شوال';
 if(/رمضان/.test(t))return 'رمضان';if(/شعبان/.test(t))return 'شعبان';if(/رجب/.test(t))return 'رجب';
 return ''
}
function airportOf(raw){const s=norm(raw).replace(/^مطار\s+/, '').replace(/\s+الدولي$/, '');if(/^(برج العرب|القاهره|الاقصر|اسوان|الغردقه|شرم الشيخ|سوهاج|اسيوط|سفنكس)$/.test(s))return {'برج العرب':'برج العرب','القاهره':'القاهرة','الاقصر':'الأقصر','اسوان':'أسوان','الغردقه':'الغردقة','شرم الشيخ':'شرم الشيخ','سوهاج':'سوهاج','اسيوط':'أسيوط','سفنكس':'سفنكس'}[s];return ''}
const isPrice=x=>typeof x==='number'&&Number.isFinite(x)&&x>0&&x<=100000000;
const validID=x=>typeof x==='string'&&/^[-A-Za-z0-9_]{1,80}$/.test(x);
// Confirm full fare only when the public row records affirmative inclusion; a flight name alone is not evidence.
function airfareIncluded66(o){return !!o&&!o.airfareUnknown108&&!o.flightExcluded105&&(o.airfareUnknown108===false||o.flightIncluded===true||/(?:تذكرت[اي]|تذكر[ةه]|تذاكر)\s+(?:ال)?طيران|الطيران\s+(?:مشمول|شامل)/.test(String(o.included||'')))}
function fareRisk95(o){
 if(!o)return {air:false,basis:null,fx:false,fees:false,starting:false};
 const normalize=s=>String(s??'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[ـ\u064b-\u065f]/g,'');
 const terms=normalize([o.included,o.excluded,o.notes].filter(Boolean).join('؛ ')),sentences=terms.split(/[؛\n]|\.\s|·/);
 let basis=Number(o.airfareBasisEGP)>0?Number(o.airfareBasisEGP):null,air=!!basis;
 for(const s of sentences){
  if(!/(?:الطيران|تذكرة|تذاكر|التذكرة)/.test(s))continue;
  if(/(?:فرق|فروق|متغير|تقديري|تقديرية|مقدر(?:ة)?|قابل(?:ة)? للتغيير|سعرها التقديري|يضاف|محسوب على|مبني على|أساس\s+(?:سعر\s+)?(?:التذكرة|تذكرة)|زيادة)/.test(s)&&!/غير مشمول|لا يشمل|بدون تذكرة|غير شامل/.test(s)){
   air=true;const m=s.match(/(?:التقديري(?:ة)?|محسوب(?:ة)?(?: على)?|بقيمة|مقدر(?:ة)?(?: ب)?|أساس\s+(?:سعر\s+)?(?:التذكرة|تذكرة))\s*([\d,٬]+)\s*(?:جنيه|ج(?:\s|$))/);if(!basis&&m){const n=Number(m[1].replace(/[,٬]/g,''));if(n>0&&n<1000000)basis=n}
  }
 }
 const fx=/(?:سعر (?:ال)?صرف|تغير سعر الريال|تقلب الصرف|السعر الصرفي)[^؛.·\n]{0,65}(?:قابل|تغيير|يتغير|تعديل|فرق|فروق|يتحمل)|(?:فروق|فرق|تغير|تقلب|تعديل)[^؛.·\n]{0,65}(?:الصرف|الريال)|السعر قابل للتعديل مع تغير سعر الريال/.test(terms)||(/سعر (?:ال)?صرف\s*\d/.test(terms)&&/أي زيادة قبل السفر|فروق محتملة/.test(terms));
 const fees=/(?:رسوم|ضوابط)[^؛.·\n]{0,45}(?:جديدة محتملة|جديدة يتحمل|قد تتغير)|(?:فروق|فرق)[^؛.·\n]{0,65}الرسوم الجديدة/.test(terms);
 const starting=!!o.estimateOnly106||/(?:الأسعار|السعر)[^؛.·\n]{0,55}(?:يبدأ|تبدأ) من/.test(terms);
 return {air,basis,fx,fees,starting}
}
function fixedFare66(o){if(!airfareIncluded66(o)||o.estimateOnly106||o.flightExcluded105||o.airfareUnknown108)return false;const risk=fareRisk95(o);return !risk.air&&!risk.fx&&!risk.starting}
function fareTerms66(o){return ['license','company','title','period','start','returnDate','end','days','airport','flight','hotel','madina','area','distance','first','makkahNights','medinaNights','mekkaDays','madinaDays','meals','included','excluded','installments','plan','deposit','months','airfareBasisEGP','airfareUnknown108','flightExcluded105','flightIncluded','estimateOnly106','priceState','notes'].map(k=>o[k]??'')}
// Exact published service terms only. Missing fields cannot prove equality; this
// display gate does not change eligibility, stored watch keys or raw prices.
function serviceBasis222(o){
 const clause=x=>typeof x==='string'?x.normalize('NFKC').replace(/[ـ\u064b-\u065f]/g,'').replace(/\s+/g,' ').trim():'';
 const values=[o?.included,o?.excluded,o?.meals].map(clause);
 if(values.some(x=>!x||/^(?:غير (?:معلن|محدد|معروف|متاح|مذكور|معلوم|معلنه|محدده|موضح)(?: بالاعلان)?|لم يذكر|لم يعلن|(?:يحتاج|تحتاج) تاكيد(?:ا)?|[-—؟]+)$/.test(norm(x))))return null;
 return JSON.stringify(values);
}
function comparableSample222(rows){return rows.length>0&&rows.every(r=>typeof r.serviceBasis222==='string'&&r.serviceBasis222===rows[0].serviceBasis222)}
function fareIdentity66(o){return JSON.stringify([o.id,...fareTerms66(o),String(o.currency||'EGP').toUpperCase()])}
function isComplete(o,opts){
 const now=nowOf(opts);
 if(typeof DurationPrice119!=='undefined'&&!DurationPrice119.duration(o))return false;
 if(!o||!fixedFare66(o)||fareRisk95(o).fees||!validID(o.id)||o.paused||o.demo||o.estimateOnly106||o.flightExcluded105||o.airfareUnknown108||o.central107&&!o.flightIncluded||!Number.isFinite(Date.parse(o.until))||Date.parse(o.until)<=now||!Number.isInteger(o.days)||o.days<1||o.days>99||!Array.isArray(o.prices)||o.prices.length!==3||!String(o.hotel||'').trim()||!String(o.madina||'').trim())return false;
 if(!day(o.start)||o.start<new Date(now).toISOString().slice(0,10))return false;
 const end=o.returnDate||o.end;if(end&&(!day(end)||o.start&&(end<o.start||(Date.parse(end)-Date.parse(o.start))/86400000+1!==o.days)))return false;
 // A known public row source is mandatory. The app's owner-brand approved asset can be recognized by caller's explicit adapter only.
 try{if(typeof opts.eligible!=='function'||opts.eligible(o)!==true||typeof opts.partial!=='function'||opts.partial(o)!==false)return false}catch(e){return false}
 return true
}
// Conservative exact duplicate identity; ambiguous repeated ID with differing fields is dropped instead of choosing a price.
function stableKey(o,r,price,currency,season,airport){return JSON.stringify([...fareTerms66(o),airport,season,currency,r,price])}
function rows(opts){
 if(g.SafirControl81&&!g.SafirControl81.fresh())return [];
 let input;try{input=typeof opts.offers==='function'?opts.offers():opts.offers}catch(e){return []}
 if(!Array.isArray(input))return [];
 const byID=new Map(),conflicts=new Set();
 for(const o of input){if(!o||!validID(o.id))continue;const prev=byID.get(o.id);if(!prev){byID.set(o.id,o);continue}const signature=x=>JSON.stringify([fareIdentity66(x),x.season,x.prices,x.paused,x.until]);if(signature(prev)!==signature(o))conflicts.add(o.id)}
 const seen=new Set(),out=[];
 for(const [id,o] of [...byID].sort((a,b)=>a[0].localeCompare(b[0]))){
  if(conflicts.has(id)||g.SafirControl81?.hasChanged(o)||!isComplete(o,opts))continue;
  const currency=String(o.currency||opts.defaultCurrency||'').toUpperCase(),season=seasonOf(o),airport=airportOf(o.airport);
  if(!/^[A-Z]{3}$/.test(currency)||!season||!airport||!norm(o.license||o.company))continue;
  const verified=[o.verified,o.priceReviewDate].filter(x=>day(x)&&x<=new Date(nowOf(opts)).toISOString().slice(0,10)).sort().pop()||'';
  const src=String(o.sourceLabel||'').trim();let owner=false;try{owner=typeof opts.ownerSource==='function'&&opts.ownerSource(o)===true}catch(e){}if(!verified&&!src&&!owner)continue;
  for(let r=0;r<3;r++){const price=o.prices[r];if(!isPrice(price))continue;
   const key=stableKey(o,r,price,currency,season,airport);if(seen.has(key))continue;seen.add(key);
   out.push({id,provider:norm(o.license||o.company),makkahTarget:targetKey(o.hotel),madinaTarget:targetKey(o.madina),company:String(o.company||''),title:String(o.title||''),room:r,currency,season,airport,days:o.days,start:day(o.start)?o.start:'',price,verified,source:src,serviceBasis222:serviceBasis222(o),identity:JSON.stringify([fareIdentity66(o),airport,season,currency,r])})
  }
 }
 return out
}
const groupKey=r=>JSON.stringify([r.room,r.currency,r.season,r.airport,r.days]);
function statistical(a){const sorted=a.map(x=>x.price).sort((a,b)=>a-b),n=sorted.length;if(!n)return null;const m=Math.floor(n/2),dates=a.map(x=>x.verified).filter(Boolean).sort();return {count:n,providers:new Set(a.map(x=>x.provider)).size,min:sorted[0],max:sorted[n-1],median:n%2?sorted[m]:(sorted[m-1]+sorted[m])/2,mean:sorted.reduce((s,x)=>s+x,0)/n,oldest:dates[0]||'',newest:dates.at(-1)||'',freshnessKnown:dates.length,ids:a.map(x=>x.id).sort()}}
function groups(rs){const m=new Map();for(const r of rs){const k=groupKey(r);if(!m.has(k))m.set(k,[]);m.get(k).push(r)}return [...m].map(([key,rows])=>({key,room:rows[0].room,currency:rows[0].currency,season:rows[0].season,airport:rows[0].airport,days:rows[0].days,rows,stats:statistical(rows),comparable:comparableSample222(rows)})).sort((a,b)=>a.room-b.room||a.currency.localeCompare(b.currency)||SEASONS.indexOf(a.season)-SEASONS.indexOf(b.season)||a.airport.localeCompare(b.airport)||a.days-b.days)}
// Partition exact documented terms within the existing category without changing
// its persisted criterion or mixing unknown terms. Unknown rows remain browsable.
function cohorts234(group){
 if(!group)return [];
 if(group.comparable)return [{...group,basis:group.rows[0].serviceBasis222,cohortId:'only'}];
 const known=new Map(),unknown=[];
 for(const r of group.rows){const basis=typeof r.serviceBasis222==='string'&&r.serviceBasis222?r.serviceBasis222:null;if(!basis)unknown.push(r);else{if(!known.has(basis))known.set(basis,[]);known.get(basis).push(r)}}
 const cohorts=[...known].map(([basis,rows])=>({...group,key:JSON.stringify([group.key,basis]),basis,cohortId:basis,rows,stats:statistical(rows),comparable:true})).sort((a,b)=>b.stats.count-a.stats.count||b.stats.providers-a.stats.providers||a.basis.localeCompare(b.basis));
 if(unknown.length)cohorts.push({...group,key:JSON.stringify([group.key,null]),basis:null,cohortId:'unknown',rows:unknown,stats:statistical(unknown),comparable:false});
 return cohorts
}
function quote(group,value){if(!group||!isPrice(value))return {status:'invalid',label:'أدخل سعر الفرد والتسكين والموسم والمطار والمدة المطابقة.'};const s=group.stats;if(group.comparable!==true)return {status:'insufficient',label:'المكونات المعلنة أو الإضافات والوجبات مختلفة أو ناقصة؛ مش هنحكم على السعر بالمقارنة بين خدمات غير متطابقة.'};if(s.count<3||s.providers<2)return {status:'insufficient',label:'العينة قليلة ولا تكفي للحكم على مناسبة السعر.',stats:s};const status=value<s.min?'below':value>s.max?'above':'within';return {status,label:{below:'السعر أقل من أسعار العينة المطابقة؛ راجع المكونات والتوفر.',above:'السعر أعلى من نطاق العينة المطابقة؛ راجع تفاصيل الخدمة.',within:'السعر داخل نطاق العينة المطابقة؛ قارن المكونات والفندق قبل الحجز.'}[status],deltaMedian:value-s.median,stats:s}}
// Follow exact named company/hotel targets, never fuzzy-match or infer unknown names.
const WATCH_TARGETS=['companyTarget','makkahTarget','madinaTarget'];
function targetKey(v){
 if(typeof v!=='string'||v.length>160||/[\x00-\x1f\x7f<>]/.test(v))return '';
 const x=norm(v);return x&&!/^(?:غير (?:معلن|محدد|معروف|متاح|مذكور|معلوم)|لم (?:يذكر|يعلن)|يحتاج تاكيد|فندق غير محدد|[-–—؟]+)$/.test(x)?x:'';
}
function watchTargetValues(o){return {companyTarget:targetKey(String(o.license||o.company||'')),makkahTarget:targetKey(o.hotel),madinaTarget:targetKey(o.madina)}}
function watchTargetChoices(opts){
 const maps=Object.fromEntries(WATCH_TARGETS.map(k=>[k,new Map()]));let offers;
 try{offers=typeof opts.offers==='function'?opts.offers():opts.offers}catch(_){return maps}
 for(const o of Array.isArray(offers)?offers:[]){if(!o)continue;try{if(typeof opts.eligible!=='function'||opts.eligible(o)!==true)continue}catch(_){continue}
  const keys=watchTargetValues(o),labels={companyTarget:o.company,makkahTarget:o.hotel,madinaTarget:o.madina};
  for(const k of WATCH_TARGETS)if(keys[k]&&typeof labels[k]==='string'&&labels[k].trim()&&!maps[k].has(keys[k]))maps[k].set(keys[k],labels[k].trim())
 }return maps;
}
const hasTarget=c=>WATCH_TARGETS.some(k=>!!c[k]);
function validCriterion(c){
 if(!obj(c)||!validID(c.id)||['__proto__','constructor','prototype'].includes(c.id)||!Number.isInteger(c.room)||c.room<0||c.room>=3||!/^[A-Z]{3}$/.test(c.currency)||typeof c.paused!=='boolean'||c.from&&!day(c.from)||c.to&&!day(c.to)||c.from&&c.to&&c.from>c.to)return false;
 if(WATCH_TARGETS.some(k=>c[k]!==undefined&&(typeof c[k]!=='string'||c[k]!==''&&targetKey(c[k])!==c[k])))return false;
 const named=hasTarget(c),duration=Number.isInteger(c.days)&&c.days>=1&&c.days<=99;
 return (SEASONS.includes(c.season)||named&&c.season==='')&&(!!airportOf(c.airport)||named&&c.airport==='')&&(duration||named&&c.days===null)&&(isPrice(c.budget)||named&&c.budget===null);
}
function criterion(input,id){
 const rawAirport=String(input.airport||'');const airport=airportOf(rawAirport);if(rawAirport&&!airport)return null;
 const c={id,room:Number(input.room),currency:String(input.currency||''),season:String(input.season||''),airport,days:input.days===null||input.days===''?null:Number(input.days),budget:input.budget===null||input.budget===''?null:Number(input.budget),paused:!!input.paused,from:String(input.from||''),to:String(input.to||'')};
 for(const k of WATCH_TARGETS){if(input[k]===undefined||input[k]==='')continue;const target=targetKey(input[k]);if(!target)return null;c[k]=target}
 return validCriterion(c)?c:null;
}
function match(c,r){return validCriterion(c)&&!c.paused&&c.room===r.room&&c.currency===r.currency&&(!c.season||c.season===r.season)&&(!c.airport||c.airport===r.airport)&&(!c.days||c.days===r.days)&&(c.budget===null||r.price<=c.budget)&&(!c.from||r.start&&r.start>=c.from)&&(!c.to||r.start&&r.start<=c.to)&&(!c.companyTarget||c.companyTarget===r.provider)&&(!c.makkahTarget||c.makkahTarget===r.makkahTarget)&&(!c.madinaTarget||c.madinaTarget===r.madinaTarget)}
const empty=()=>({version:1,watches:[],seen:{},history:{}});
function readState(storage){
 try{if(!storage||typeof storage.getItem!=='function')return {state:empty(),error:true};let raw=storage.getItem(KEY);if(raw===null)return {state:empty(),error:false};const p=JSON.parse(raw);
 if(Array.isArray(p))return p.length<=20&&p.every(validCriterion)&&new Set(p.map(c=>c.id)).size===p.length?{state:{...empty(),watches:p},error:false,migrated:true}:{state:empty(),error:true};
 if(!obj(p)||p.version!==1||!Array.isArray(p.watches)||!obj(p.seen)||!obj(p.history)||p.watches.length>20||!p.watches.every(validCriterion)||new Set(p.watches.map(c=>c.id)).size!==p.watches.length)return {state:empty(),error:true};
 return {state:p,error:false}
 }catch(e){return {state:empty(),error:true}}
}
function writeState(storage,p){try{const raw=JSON.stringify(p);storage.setItem(KEY,raw);return storage.getItem(KEY)===raw}catch(e){return false}}
function baselineWatch134(opts,c){const out=Object.create(null),basis=Object.create(null);for(const r of rows(opts).filter(r=>match({...c,paused:false},r))){const k='offer:'+r.id+':'+r.room;out[k]=r.price;basis[k]=r.identity||''}return{out,basis}}
function setBaselineWatch134(state,opts,c){const x=baselineWatch134(opts,c);state.seen[c.id]=x.out;if(!obj(state.watchBasis134))state.watchBasis134={};state.watchBasis134[c.id]=x.basis;if(Array.isArray(state.watchAlerts134))state.watchAlerts134=state.watchAlerts134.filter(a=>a.watchId!==c.id)}
function changeWatch(opts,input,id){
 if(g.SafirControl81&&(!g.SafirControl81.fresh()||g.safirRevisionPending50?.()))return false;
 const {state,error}=readState(opts.storage);if(error)return false;
 if(id&&state.watches.some(c=>c.id===id)){const prior=state.watches.find(c=>c.id===id),next=criterion(input,id);if(!next)return false;state.watches=state.watches.map(c=>c.id===id?next:c);if(JSON.stringify({...prior,paused:false})!==JSON.stringify({...next,paused:false}))setBaselineWatch134(state,opts,next);return writeState(opts.storage,state)}
 let fresh='watch_'+nowOf(opts).toString(36)+'_'+Math.random().toString(36).slice(2,9);while(state.watches.some(c=>c.id===fresh))fresh+='x';const c=criterion(input,fresh);if(!c)return false;const fields=x=>JSON.stringify({...x,id:'',paused:false}),prior=state.watches.find(x=>fields(x)===fields(c));if(prior){if(prior.paused&&!c.paused){prior.paused=false;setBaselineWatch134(state,opts,prior);return writeState(opts.storage,state)}return true}if(state.watches.length>=20)return false;state.watches.push(c);setBaselineWatch134(state,opts,c);return writeState(opts.storage,state)
}
function removeWatch(opts,id){const {state,error}=readState(opts.storage);if(error)return false;state.watches=state.watches.filter(c=>c.id!==id);delete state.seen[id];if(obj(state.watchBasis134))delete state.watchBasis134[id];if(Array.isArray(state.watchAlerts134))state.watchAlerts134=state.watchAlerts134.filter(a=>a.watchId!==id);return writeState(opts.storage,state)}
function pauseWatch(opts,id){const {state,error}=readState(opts.storage);if(error)return false;const c=state.watches.find(c=>c.id===id);if(!c)return false;c.paused=!c.paused;if(!c.paused){if(g.SafirControl81&&(!g.SafirControl81.fresh()||g.safirRevisionPending50?.()))return false;setBaselineWatch134(state,opts,c)}else if(Array.isArray(state.watchAlerts134))state.watchAlerts134=state.watchAlerts134.filter(a=>a.watchId!==id);return writeState(opts.storage,state)}
// Local price-change history: compare exact unchanged offer identity, only complete active fares.
// Keep the latest real catalogue change on the device; first view creates a baseline without claiming changes.
const PRICE_KEY66='safir-market-prices66-v1';
function controlDocumented66(r){try{const o=typeof g.activeBooking112==='function'?g.activeBooking112(r.id):g.SafirControl81.getFeed().offers.find(x=>x.id===r.id);return !!o&&!o.paused&&fixedFare66(o)&&!fareRisk95(o).fees&&!g.SafirControl81.hasChanged(o)&&o.prices?.[r.room]===r.price&&r.identity===JSON.stringify([fareIdentity66(o),airportOf(o.airport),seasonOf(o),String(o.currency||'EGP').toUpperCase(),r.room])}catch(_){return false}}
function priceChanges66(opts,rs){
 if(g.SafirControl81&&!g.SafirControl81.fresh())return [];
 if(g.SafirControl81)rs=rs.filter(controlDocumented66);
 const stable=rs.filter(r=>r.start&&r.identity).sort((a,b)=>a.identity.localeCompare(b.identity));
 if(stable.length>5000)return [];
 const current=stable.map(r=>[r.identity,r.price]);let prior;
 try{const raw=opts.storage.getItem(PRICE_KEY66);if(raw&&raw.length>2500000)return [];prior=raw?JSON.parse(raw):null;
 if(prior&&(!Array.isArray(prior.rows)||prior.rows.length>5000||!prior.rows.every(x=>Array.isArray(x)&&x.length===2&&typeof x[0]==='string'&&isPrice(x[1]))||!Array.isArray(prior.changes)||prior.changes.length>500))return [];
 const exact=prior&&JSON.stringify(prior.rows)===JSON.stringify(current),map=new Map(prior?.rows||[]);
 if(exact)return prior.changes.filter(x=>Array.isArray(x)&&x.length===3&&typeof x[0]==='string'&&isPrice(x[1])&&isPrice(x[2])&&x[1]!==x[2]&&stable.some(r=>r.identity===x[0]&&r.price===x[2]));
 // If the data is temporarily unavailable, retain baseline instead of treating an empty feed as changes.
 if(!current.length)return [];
 const changes=stable.filter(r=>map.has(r.identity)&&map.get(r.identity)!==r.price).map(r=>[r.identity,map.get(r.identity),r.price]).slice(0,500);
 opts.storage.setItem(PRICE_KEY66,JSON.stringify({rows:current,changes,date:new Date(nowOf(opts)).toISOString()}));return changes
 }catch{return []}
}
function calendar66(group,month){
 if(!group||!/^\d{4}-\d{2}$/.test(month)||!day(month+'-01'))return [];
 const by=new Map();
 for(const r of group.rows){if(!day(r.start)||!r.start.startsWith(month+'-'))continue;let a=by.get(r.start);if(!a)by.set(r.start,a=[]);a.push(r)}
 return [...by].sort((a,b)=>a[0].localeCompare(b[0])).map(([date,rows])=>({date,rows:rows.sort((a,b)=>a.price-b.price||a.id.localeCompare(b.id)),min:comparableSample222(rows)?Math.min(...rows.map(r=>r.price)):null}));
}
function ackWatch134(opts,watchId){const {state,error}=readState(opts.storage);if(error)return false;const all=Array.isArray(state.watchAlerts134)?state.watchAlerts134:[],ack=new Set(all.filter(a=>a.watchId===watchId).map(a=>a.offerId+'|'+a.room));state.watchAlerts134=all.filter(a=>!ack.has(a.offerId+'|'+a.room));return writeState(opts.storage,state)}
function scan(opts){
 if(g.SafirControl81&&(!g.SafirControl81.fresh()||g.safirRevisionPending50?.()))return {alerts:[],matches:[],changes:[],storageError:false,stale:true};
 const rs=rows(opts),changes=priceChanges66(opts,rs),{state,error}=readState(opts.storage);if(error)return {alerts:[],matches:[],storageError:true};
 const before=JSON.stringify(state),matches=[],current=new Map();if(!obj(state.watchBasis134))state.watchBasis134={};
 let stored=Array.isArray(state.watchAlerts134)?state.watchAlerts134.filter(a=>obj(a)&&validID(a.watchId)&&validID(a.offerId)&&Number.isInteger(a.room)&&a.room>=0&&a.room<3&&isPrice(a.price)&&typeof a.identity==='string'&&a.identity.length<=1500).slice(-100):[];
 for(const c of state.watches){if(c.paused)continue;const hits=rs.filter(r=>match(c,r)).sort((a,b)=>a.price-b.price||a.id.localeCompare(b.id));matches.push({criterion:c,rows:hits});
  const hadBaseline=obj(state.seen[c.id])&&obj(state.watchBasis134[c.id]),seen=hadBaseline?state.seen[c.id]:Object.create(null),basis=hadBaseline?state.watchBasis134[c.id]:Object.create(null);
  for(const r of hits){const k='offer:'+r.id+':'+r.room,ck=c.id+'|'+k;current.set(ck,r);const prior=Object.prototype.hasOwnProperty.call(seen,k)?seen[k]:null,oldBasis=basis[k];
   if(hadBaseline&&(!isPrice(prior)||oldBasis===r.identity&&r.price<prior)){stored=stored.filter(a=>!(a.watchId===c.id&&a.offerId===r.id&&a.room===r.room));stored.push({watchId:c.id,offerId:r.id,room:r.room,price:r.price,identity:r.identity||'',from:isPrice(prior)?prior:null})}
   seen[k]=r.price;basis[k]=r.identity||'';
  }
  if(Object.keys(seen).length>2500||Object.keys(basis).length>2500)return {alerts:[],matches,storageError:true};
  state.seen[c.id]=seen;state.watchBasis134[c.id]=basis;
 }
 state.watchAlerts134=stored.filter(a=>{const r=current.get(a.watchId+'|offer:'+a.offerId+':'+a.room);return r&&r.price===a.price&&(r.identity||'')===a.identity}).slice(-100);
 if(JSON.stringify(state)!==before&&!writeState(opts.storage,state))return {alerts:[],matches,storageError:true};
 const seen=new Set(),alerts=state.watchAlerts134.flatMap(a=>{const r=current.get(a.watchId+'|offer:'+a.offerId+':'+a.room),key=a.offerId+':'+a.room;if(!r||seen.has(key))return [];seen.add(key);return [{watchId:a.watchId,offer:r,from:a.from}]});
 return {alerts,matches,changes,storageError:false}
}
function history(opts,group){
 if(g.SafirControl81&&(!g.SafirControl81.fresh()||group&&!group.rows.every(controlDocumented66)))return {label:'لا توجد مقارنة موثقة حديثًا لهذه الفئة'};
 if(!group||group.comparable!==true||group.stats.count<3||group.stats.providers<2)return {label:'لا توجد مقارنة تاريخية كافية'};
 const {state,error}=readState(opts.storage);if(error)return {label:'لا توجد مقارنة تاريخية كافية؛ الحفظ المحلي غير متاح'};
 const date=new Date(nowOf(opts)).toISOString().slice(0,10),idKey=JSON.stringify(group.rows.map(r=>r.identity).sort());
 const list=Array.isArray(state.history[group.key])?state.history[group.key].filter(x=>day(x.date)&&isPrice(x.median)&&typeof x.ids==='string').slice(-12):[];
 const prior=list.filter(x=>x.date<date&&x.ids===idKey).at(-1);
 const sameDay=list.findIndex(x=>x.date===date);const snap={date,median:group.stats.median,ids:idKey};
 if(sameDay>=0)list[sameDay]=snap;else list.push(snap);state.history[group.key]=list.slice(-12);
 if(Object.keys(state.history).length>200||!writeState(opts.storage,state))return {label:'لا توجد مقارنة تاريخية كافية؛ لم يُحفظ القياس'};
 if(!prior)return {label:'لا توجد مقارنة تاريخية كافية'};
 return {label:'فرق وسيط نفس مجموعة البرامج بين نسختين محليتين محفوظتين (ليس اتجاهًا للسوق)',date:prior.date,delta:group.stats.median-prior.median}
}
function label(group){return ROOMS[group.room]+' · '+group.currency+' · '+group.season+' · '+group.airport+' · '+group.days+' يوم'}
// Separate descriptive advertised-price chart. It never substitutes for the strict comparable market index.
function advertisedSeason242(opts,room=0,duration=15,basis='fixed',airport=''){
 if(g.SafirControl81&&!g.SafirControl81.fresh())return [];
 let offers;try{offers=typeof opts.offers==='function'?opts.offers():opts.offers}catch{return []}
 if(!Array.isArray(offers)||!Number.isInteger(room)||room<0||room>2||!Number.isInteger(duration)||duration<1||duration>99||!['fixed','excluded','variable','unknown'].includes(basis))return [];
 const map=new Map(),ids=new Set(),now=nowOf(opts);
 for(const o of offers){
  if(!o||!validID(o.id)||ids.has(o.id)||o.demo||o.paused||!Number.isFinite(Date.parse(o.until))||Date.parse(o.until)<=now||o.start&&(!day(o.start)||o.start<new Date(now).toISOString().slice(0,10)))continue;
  try{if(opts.eligible(o)!==true)continue}catch{continue}
  if(g.SafirControl81?.hasChanged(o))continue;
  const actual=g.DurationPrice119?.duration(o)??(typeof g.DurationPrice119==='undefined'?o.days:null),season=seasonOf(o),a=airportOf(o.airport),price=o.prices?.[room],r=fareRisk95(o);
  if(actual!==duration||!season||airport&&a!==airport||!isPrice(price)||String(o.currency||opts.defaultCurrency||'').toUpperCase()!=='EGP')continue;
  const fare=o.flightExcluded105?'excluded':r.air||r.fx||r.fees||r.starting?'variable':fixedFare66(o)?'fixed':'unknown';
  if(fare!==basis)continue;
  const provider=norm(o.license||o.company);if(!provider)continue;ids.add(o.id);
  if(!map.has(season))map.set(season,[]);map.get(season).push({price,provider,id:o.id,verified:day(o.verified)?o.verified:''});
 }
 return SEASONS.filter(x=>map.has(x)).map(season=>{const st=statistical(map.get(season));return {season,count:st.count,providers:st.providers,median:st.count>=3&&st.providers>=2?st.median:null}});
}
function seasonChart242(opts,doc){
 const E=(tag,t)=>{const e=doc.createElement(tag);if(t!==undefined)e.textContent=t;return e};
 const block=E('details');block.className='market-season242';block.append(E('summary','أسعار العمرة حسب الموسم'),E('p','وصف للأسعار المعلنة من كتالوج سفير، مش متوسط السوق أو تكلفة نهائية. اختر نفس المدة والتسكين وأساس الطيران. الخدمات والفنادق قد تختلف بين العروض.'));
 const control=E('div');control.className='market-season-controls242';
 const choose=(title,options,value)=>{const l=E('label',title),sel=E('select');for(const [k,t] of options){const x=E('option',t);x.value=k;sel.append(x)}sel.value=String(value);sel.onchange=draw;l.append(sel);control.append(l);return sel};
 const r=choose('الغرفة',ROOMS.map((t,i)=>[String(i),t]),0),duration=choose('المدة',Array.from({length:31},(_,i)=>[String(i+5),(i+5)+' يوم']),15),b=choose('أساس السعر',[['fixed','الطيران مشمول حسب الإعلان'],['excluded','بدون طيران'],['variable','تقديري أو متغير'],['unknown','الشمول غير واضح']],'fixed'),a=choose('مطار السفر',[['','كل المطارات'],...AIRPORTS.map(x=>[x,x])],'');
 const chart=E('div');chart.className='market-season-bars242';chart.setAttribute('aria-live','polite');block.append(control,chart);
 function draw(){chart.replaceChildren();const rows=advertisedSeason242(opts,+r.value,+duration.value,b.value,a.value),known=rows.filter(x=>x.median!==null),max=Math.max(0,...known.map(x=>x.median));
 if(!rows.length){chart.append(E('p','مفيش عروض مطابقة للاختيارات دي. جرّب مدة أو أساس سعر تاني.'));return}
 for(const row of rows){const item=E('div');item.className='market-season-row242';const label=E('div');label.append(E('strong',row.season),E('small',row.count+' عرض · '+row.providers+' جهة'));item.append(label);
 if(row.median===null)item.append(E('p','عينة محدودة: مفيش وسيط موثوق'));
 else{const track=E('div');track.className='market-season-track242';const bar=E('div');bar.className='market-season-bar242';bar.style.width=(row.median/max*100).toFixed(1)+'%';bar.setAttribute('aria-hidden','true');track.append(bar);item.append(E('b',fmt(row.median)+' ج'),track)}
 chart.append(item)}
 chart.append(E('small','الوسيط بيظهر لما فيه ٣ عروض على الأقل من جهتين مختلفتين. لا تعتبره مقارنة متجانسة؛ راجع مؤشر الأسعار الدقيق.'))
 }
 draw();return block;
}
// Historical signed snapshots, independent of the device's watch history and today's availability.
function archiveHistory360(doc){
 const E=(tag,text)=>{const e=doc.createElement(tag);if(text!==undefined)e.textContent=text;return e};
 const block=E('details');block.className='market-season242';block.id='market-history360';
 block.append(E('summary','سجل أسعار سفير التاريخي'));
 const report=ARCHIVE_HISTORY360,whole=report?.whole,sources=report?.sources||[];
 if(!whole||sources.length<2){block.append(E('p','لسه مفيش نسختين موثقتين من الكتالوج للمقارنة.'));return block}
 const date=s=>new Intl.DateTimeFormat('ar-EG',{dateStyle:'medium',timeStyle:'short',timeZone:'Africa/Cairo'}).format(new Date(s));
 block.append(E('p',fmt(sources.length)+' لقطات محفوظة من كتالوج سفير، من '+date(sources[0].issuedAt)+' لحد '+date(sources.at(-1).issuedAt)+' بتوقيت القاهرة.'));
 block.append(E('p','في '+fmt(whole.termsSame)+' برنامج مشترك بنفس التفاصيل المسجلة، قارنّا '+fmt(whole.knownRoomPairs)+' سعر معلن للتسكينات بين أول وآخر لقطة. '+(whole.knownRoomPairs?(whole.changedRoomPairs?'اتغير '+fmt(whole.changedRoomPairs)+' سعر في '+fmt(whole.changedOffers)+' برنامج.':'الأسعار اللي قدرنا نقارنها مفيهاش تغيير بين اللقطتين.'):'مفيش أسعار معلنة مشتركة كفاية للمقارنة.')));
 block.append(E('p','دي ملاحظات عن نسخ قديمة، مش أسعار للحجز النهارده، ومش دليل إن أسعار السوق ثابتة. مش عندنا قياس مستمر بين اللقطات.'));
 const groups=whole.groups||[];
 if(!groups.length)block.append(E('strong','العينة المتجانسة مش كافية لعرض اتجاه للأسعار.'));
 else{
  block.append(E('h4','وسيط نفس البرامج المتجانسة في اللقطتين'));
  for(const row of groups){const item=E('div');item.className='market117-hit';
   const title=E('b',row.season+' · '+row.airport+' · '+fmt(row.days)+' يوم · '+ROOMS[row.room]);
   const label=E('small',fmt(row.count)+' سعر من '+fmt(row.providers)+' جهة · نفس تفاصيل الشمول والإضافات والوجبات');
   item.append(title,label,E('p','الوسيط في البداية '+fmt(row.previousMedian)+' ج، وفي النهاية '+fmt(row.nextMedian)+' ج'));block.append(item)
  }
 }
 const detail=E('details');detail.append(E('summary','شوف تواريخ ومقارنات اللقطات'));
 for(const source of sources){const p=E('p','نسخة '+fmt(source.version)+' · '+date(source.issuedAt)+' · '+fmt(source.records)+' سجل في الأرشيف');detail.append(p)}
 for(const pair of report.intervals){detail.append(E('p','من نسخة '+fmt(pair.from)+' لـ '+fmt(pair.to)+': '+fmt(pair.knownRoomPairs)+' سعر بنفس تفاصيل البرنامج، '+fmt(pair.changedRoomPairs)+' تغيّر.'))}
 block.append(detail,E('small','تحققنا من التوقيع والبصمة لكل نسخة. ما بنحسبش وسيط تاريخي إلا لنفس البرامج والموسم والمطار والمدة والتسكين، وبنود التكلفة الواضحة والمتطابقة، من ٣ عروض على الأقل وجهتين مختلفتين. لوحة أسعار الموسم الحالية منفصلة عن الأرشيف.'));
 return block
}
function mount(root,opts){
 if(!root||!root.ownerDocument)return;const doc=root.ownerDocument,elem=(tag,text,attrs={})=>{const e=doc.createElement(tag);if(text!==undefined)e.textContent=text;for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e},append=(n,...a)=>{n.append(...a);return n};
 let selected='',selectedCohort='',editID='',msg='',quoteValue='',dateFrom='',dateTo='',budgetValue='',watchSpec=null,calendarMonth='',calendarDate='';
 const makeBtn=(s,f)=>{const b=elem('button',s,{type:'button'});b.onclick=f;return b};
 const section=(title)=>append(elem('section',undefined,{class:'card market117-card'}),elem('h3',title));
 const input=(id,type,placeholder,value)=>elem('input',undefined,{id,type,placeholder,value:value||'',...(type==='number'?{min:1,max:100000000,step:'any'}:{})});
 const field=(labelText,e)=>append(elem('label',labelText),e);
 const select=(id,choices,v)=>{const e=elem('select',undefined,{id});for(const [key,label] of choices){const o=elem('option',label,{value:key});o.selected=String(key)===String(v);e.append(o)}return e};
 function render(){
  if(g.SafirControl81&&!g.SafirControl81.fresh()){if(!root.querySelector('[data-market-control-stale]'))root.prepend(elem('p',g.SafirControl81.staleNote(),{class:'notice',role:'status','data-market-control-stale':''}));return}
  const gs=groups(rows(opts));if(!gs.some(g=>g.key===selected))selected=gs[0]?.key||'';
  const baseGroup=gs.find(g=>g.key===selected),cohorts=cohorts234(baseGroup),result=scan(opts);
  if(!cohorts.some(g=>g.cohortId===selectedCohort))selectedCohort=cohorts[0]?.cohortId||'';
  const current=cohorts.find(g=>g.cohortId===selectedCohort);
  root.replaceChildren(elem('h2','مؤشر أسعار العمرة وصياد الفرص'),elem('p','مقارنة عينة من الأسعار المعلنة للخدمات الموضحة، التي ذكرت شمول الطيران من غير أساس تذكرة متغير، حسب نفس التسكين والعملة والموسم والمطار والمدة. بنعرض المؤشر بس لما بنود الشمول والإضافات والوجبات المعلنة تتطابق. السعر النهائي والتوفر حسب تأكيد الشركة؛ مش تقييم نهائي للجودة.',{class:'sub'}));
  const pick=elem('select',undefined,{id:'market117-group','aria-label':'فئة المقارنة'});for(const x of gs){const o=elem('option',label(x),{value:x.key});o.selected=x.key===selected;pick.append(o)}pick.onchange=()=>{selected=pick.value;selectedCohort='';calendarMonth=calendarDate='';quoteValue='';if(!editID)watchSpec=null;render();root.querySelector('#market117-group')?.focus()};
  const shared=elem('div',undefined,{class:'planning201-shared'});if(!gs.length){const unavailable=elem('option','لا توجد فئات متجانسة حاليًا',{value:''});pick.append(unavailable);pick.disabled=true}shared.append(field('اختر الفئة حسب الموسم والمطار والمدة',pick));
  if(cohorts.length>1){const basisSelect=select('market234-cohort',cohorts.map((g,i)=>[g.cohortId,(g.comparable?'مجموعة شروط معلنة '+(i+1):'المكونات تحتاج تأكيدًا')+' · '+g.stats.count+' عرض']),selectedCohort);basisSelect.onchange=()=>{selectedCohort=basisSelect.value;calendarMonth=calendarDate=quoteValue='';render();root.querySelector('#market234-cohort')?.focus()};shared.append(field('مكونات السعر داخل الفئة',basisSelect),elem('small','قسمنا '+baseGroup.stats.count+' عرض حسب مكونات السعر المعلنة، من غير جمع الشروط المختلفة. اختر المجموعة اللي تناسبك.'))}
  root.append(shared);
  const board=section('لوحة الأسعار المعلنة');if(!gs.length)board.append(elem('p','مفيش حاليًا عينة كافية بأساس تكلفة ثابت وموسم ومطار ومدة محددة. باقي العروض متاحة في الكتالوج بأسعارها المعلنة مع توضيح التكاليف المتغيرة أو الناقصة.'),makeBtn('استعرض كل البرامج',()=>{if(typeof g.go==='function')g.go('home')}));
  if(!current)board.append(elem('small','عدم وجود عينة لا يعني عدم وجود برامج أو أن سعرها صفر.'));
  else{
   const t=current.stats,enough=current.comparable&&t.count>=3&&t.providers>=2;
   board.append(elem('p','عينة من كتالوج سفير: '+t.count+' عرض · '+t.providers+' جهة معلنة'));
   if(enough)board.append(elem('p','الأدنى '+fmt(t.min)+' · الأعلى '+fmt(t.max)+' '+current.currency+' · الوسيط '+fmt(t.median)+' · المتوسط '+fmt(t.mean)));
   else if(current.comparable)board.append(elem('p','العينة محدودة. بنعرض الأسعار الفردية المعلنة فقط؛ مش هنطلع أقل سعر عام أو نطاق أو وسيط من عدد غير كافٍ.'));
   else board.append(elem('p','بنود الشمول أو الإضافات والوجبات ناقصة. مش هنجمع الأسعار في أقل سعر أو نطاق أو وسيط يوحي إنها متساوية؛ تقدر تراجع كل عرض بنفسه.'));
   if(current.basis){try{const terms=JSON.parse(current.basis);if(Array.isArray(terms)&&terms.length===3){const details=elem('details');details.append(elem('summary','مكونات السعر المعلنة في المجموعة'),...terms.map((v,i)=>elem('p',['المشمول','غير المشمول والإضافات','الوجبات'][i]+': '+(typeof g.safePublicText100==='function'?g.safePublicText100(v):String(v).replace(/https?:\/\/\S+|www\.\S+/gi,'').replace(/(?:\+?20|0)[0-9٠-٩]{9,12}/g,'')).trim())));board.append(details)}}catch(_){}}
   board.append(elem('small',t.freshnessKnown?'رصد المصدر بتاريخ بين '+t.oldest+' و'+t.newest+' · '+t.freshnessKnown+' من '+t.count+' عرض لها تاريخ مراجعة':'تواريخ المصادر غير مؤرخة؛ لا يُفترض أنها حديثة'),elem('small','الوسيط يظهر من 3 عروض متوافقة على الأقل ومن جهتين مختلفتين؛ الأرقام ليست متوسط سوق مصر كله.'));
   if(!enough)for(const r of current.rows.slice(0,10)){const row=append(elem('div',undefined,{class:'market117-hit'}),elem('span',r.company+' · '+r.title+' · '+fmt(r.price)+' '+r.currency+' للفرد حسب الإعلان'));if(typeof opts.openOffer==='function')row.append(makeBtn('التفاصيل',()=>opts.openOffer(r.id,r.room)));board.append(row)}
   if(enough){const hist=history(opts,current);board.append(elem('p',hist.label+(hist.date?' · '+hist.date+' · فرق '+fmt(hist.delta)+' '+current.currency:''),{class:'sub'}))}
  }
  if(g.SafirControl81&&g.SafirControl81.getFeed().offers.some(o=>g.SafirControl81.hasChanged(o)))board.append(elem('p','الأسعار التي عدلتها الإدارة تظهر في الكتالوج؛ لا تدخل مؤشر الأسعار الموثقة لحين مراجعة شروط السعر والطيران.',{class:'sub'}));
  board.append(seasonChart242(opts,doc),archiveHistory360(doc));
  const panels=[['index','مؤشر الأسعار',board]];
  // One shared exact category selector drives the calendar, price indicator and review.
  const cal=section('تقويم أسعار السفر');
  cal.append(elem('p','المواعيد المعلنة في الفئة المختارة؛ الرقم في يوم فيه عرض واحد هو سعره المعلن؛ يظهر أقل سعر في يوم متعدد العروض فقط عند تطابق المكونات المعلنة. اليوم الفاضي لا يعني إن مفيش رحلات، بس مفيش سعر مكتمل مطابق في بياناتنا.',{class:'sub'}));
  const months=[...new Set((current?.rows||[]).filter(r=>day(r.start)).map(r=>r.start.slice(0,7)))].sort();
  if(!months.length)cal.append(elem('p','مفيش مواعيد معلنة بتاريخ محدد في الفئة دي.'));
  else{
   if(!months.includes(calendarMonth)){calendarMonth=months[0];calendarDate=''}
   const monthPick=select('market66Month',months.map(m=>[m,new Intl.DateTimeFormat('ar-EG',{year:'numeric',month:'long',timeZone:'UTC'}).format(new Date(m+'-01T00:00:00Z'))]),calendarMonth);
   monthPick.onchange=()=>{calendarMonth=monthPick.value;calendarDate='';render()};
   cal.append(field('شهر السفر',monthPick));
   const dates=calendar66(current,calendarMonth),by=new Map(dates.map(x=>[x.date,x]));
   const holder=elem('div',undefined,{class:'market66-calendar','aria-label':'تقويم شهر السفر'});
   ['س','ح','ن','ث','ر','خ','ج'].forEach((d,i)=>holder.append(elem('strong',d,{'aria-label':['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'][i]})));
   const first=new Date(calendarMonth+'-01T00:00:00Z'),offset=(first.getUTCDay()+1)%7;
   for(let j=0;j<offset;j++)holder.append(elem('span','',{'aria-hidden':'true'}));
   const days=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
   for(let j=1;j<=days;j++){const date=calendarMonth+'-'+String(j).padStart(2,'0'),item=by.get(date);
    if(!item){holder.append(elem('div',String(j),{class:'market66-noDate','aria-label':date+' لا يوجد سعر مطابق معلن'}));continue}
    const b=makeBtn('',()=>{calendarDate=date;render();document.getElementById('market66-date-results')?.scrollIntoView({block:'nearest'});});b.className='market66-date';b.setAttribute('aria-pressed',String(calendarDate===date));b.setAttribute('aria-label',date+' '+(item.min!==null?(item.rows.length===1?'سعر معلن ':'أقل سعر ')+fmt(item.min)+' '+current.currency:item.rows.length+' عرض، راجع التفاصيل')+'، '+item.rows.length+' عرض');
    b.append(elem('b',String(j)),elem('small',item.min!==null?fmt(item.min):item.rows.length+' عرض'));holder.append(b)
   }
   cal.append(holder);
   const chosen=by.get(calendarDate);if(chosen){const hits=elem('div',undefined,{id:'market66-date-results'});hits.append(elem('h4',chosen.date+' · '+chosen.rows.length+' عرض'));for(const r of chosen.rows){const result=append(elem('div',undefined,{class:'market117-hit'}),elem('span',r.company+' · '+r.title+' · '+fmt(r.price)+' '+r.currency));if(typeof opts.openOffer==='function')result.append(makeBtn('التفاصيل',()=>opts.openOffer(r.id,r.room)));hits.append(result)}cal.append(hits)}
  }
  panels.push(['calendar','تقويم السفر',cal]);
  const changed=section('آخر تغيّرات الأسعار عندك');
  changed.append(elem('p','نقارن نفس البرنامج ونفس تفاصيله وتسكينه بين نسختين حقيقيتين شاهدتهما على هذا الجهاز؛ مش سجل يومي للسوق ولا إشعار خارجي.',{class:'sub'}));
  const prior=new Map((result.changes||[]).map(x=>[x[0],x]));const changeRows=(current?.rows||[]).filter(r=>prior.has(r.identity));
  if(!changeRows.length)changed.append(elem('p','مفيش تغيّر سعر موثق لهذه الفئة منذ حفظ آخر مقارنة فعلية، أو دي أول زيارة.'));
  else for(const r of changeRows.slice(0,15)){const [,before,after]=prior.get(r.identity);const row=append(elem('div',undefined,{class:'market117-hit'}),elem('span',r.company+' · '+r.title+' · '+fmt(before)+' ← '+fmt(after)+' '+r.currency+' ('+(after<before?'انخفض':'ارتفع')+' '+fmt(Math.abs(after-before)) +')'));if(typeof opts.openOffer==='function')row.append(makeBtn('التفاصيل',()=>opts.openOffer(r.id,r.room)));changed.append(row)}
  panels.push(['changes','تغير الأسعار',changed]);

  const calc=section('هل السعر ده مناسب؟'),val=input('market117-quote','number','سعر الفرد',quoteValue),out=elem('p','',{role:'status'});
  calc.append(field('سعر الفرد في نفس الفئة والعملة',val),makeBtn('راجع السعر',()=>{quoteValue=val.value;const r=quote(current,Number(quoteValue));out.textContent=r.label+(Number.isFinite(r.deltaMedian)?' فرق الوسيط: '+fmt(r.deltaMedian)+' '+current.currency:'')}),out);panels.push(['review','تقييم عرض',calc]);
  const watch=section('صياد الفرص على جهازك');watch.append(elem('p','تابع شركة أو فندق بتحبه، أو اختار الموسم والمطار والمدة والحد الأقصى للسعر. هنوريك العروض الجديدة المكتملة والسعر الأقل لما تفتح سفير أو تحدّثه. المتابعة على الجهاز ده بس، ومفيش رسائل أو إشعارات في الخلفية.',{class:'sub'}));
  const wspec=watchSpec||current||{room:0,currency:opts.defaultCurrency||'EGP',season:'شعبان',airport:'برج العرب',days:15};
  const wr=select('market117-watchroom',ROOMS.map((v,i)=>[i,v]),wspec.room),wc=select('market117-watchcurrency',[...new Set([opts.defaultCurrency||'EGP',...gs.map(x=>x.currency),wspec.currency])].map(x=>[x,x]),wspec.currency),ws=select('market117-watchseason',[['','أي موسم'],...SEASONS.map(x=>[x,x])],wspec.season),wa=select('market117-watchairport',[['','أي مطار'],...AIRPORTS.map(x=>[x,x])],wspec.airport),wd=input('market117-watchdays','number','عدد الأيام',wspec.days);
  const b=input('market117-budget','number','الميزانية للفرد',budgetValue),df=input('market117-from','date','',dateFrom),dt=input('market117-to','date','',dateTo);
  const choices=watchTargetChoices(opts),targetLabels={companyTarget:'شركة السياحة',makkahTarget:'فندق مكة',madinaTarget:'فندق المدينة'};
  const targetName=(k,v)=>choices[k].get(v)||v;
  const targetSelect=k=>{const list=[...choices[k]].sort((a,b)=>a[1].localeCompare(b[1],'ar'));if(wspec[k]&&!choices[k].has(wspec[k]))list.unshift([wspec[k],wspec[k]+' (محفوظ)']);return select('market117-'+k,[['','أي '+targetLabels[k]],...list],wspec[k]||'')};
  const ts=Object.fromEntries(WATCH_TARGETS.map(k=>[k,targetSelect(k)]));
  const readWatch=()=>({room:Number(wr.value),currency:wc.value,season:ws.value,airport:wa.value,days:wd.value,...Object.fromEntries(WATCH_TARGETS.map(k=>[k,ts[k].value]))});
  const onlyTarget=makeBtn('تابع من غير شروط تانية',()=>{if(!WATCH_TARGETS.some(k=>ts[k].value)){msg='اختار شركة أو فندق الأول.';watch.querySelector('[role=status]').textContent=msg;return}ws.value=wa.value=wd.value=b.value=df.value=dt.value=''});
  const watchLabel=c=>[ROOMS[c.room],c.currency,c.season,c.airport,c.days?c.days+' يوم':'',...WATCH_TARGETS.filter(k=>c[k]).map(k=>targetLabels[k]+': '+targetName(k,c[k]))].filter(Boolean).join(' · ');
  watch.append(...WATCH_TARGETS.map(k=>field(targetLabels[k]+' (اختياري)',ts[k])),onlyTarget,field('التسكين',wr),field('العملة',wc),field('الموسم',ws),field('مطار السفر',wa),field('مدة الرحلة بالأيام',wd),field('الحد الأقصى للفرد',b),field('السفر من (اختياري)',df),field('إلى (اختياري)',dt),makeBtn(editID?'حفظ التعديل':'احفظ معيار البحث',()=>{budgetValue=b.value;dateFrom=df.value;dateTo=dt.value;const wasPaused=!!(editID&&watchSpec?.paused);watchSpec={...readWatch(),paused:wasPaused};const ok=changeWatch(opts,{...watchSpec,budget:budgetValue,from:dateFrom,to:dateTo},editID||undefined);msg=ok?'حفظنالك المتابعة على الجهاز ده.':'اختار شركة أو فندق، أو كمّل الموسم والمطار والمدة والميزانية. راجع التاريخ ومساحة الحفظ.';if(ok){editID='';budgetValue=dateFrom=dateTo='';watchSpec=null}render()}),elem('p',msg,{role:'status'}));
  if(result.alerts.length)watch.append(elem('p',result.alerts.length+' فرصة جديدة أو سعر أقل في أحدث كتالوج محمّل.',{class:'notice',role:'status'}));
  const s=readState(opts.storage);if(s.error||result.storageError)watch.append(elem('p','الحفظ المحلي غير متاح؛ لن نفترض أن التنبيه تم حفظه.'));
  for(const c of s.state.watches){const item=append(elem('div',undefined,{class:'market117-watch'}),elem('b',watchLabel(c)+(c.budget===null?'':' · لحد '+fmt(c.budget))+(c.paused?' · موقوف':'')),elem('small',(c.from||c.to)?'تاريخ السفر: '+(c.from||'أي تاريخ')+' – '+(c.to||'أي تاريخ'):'أي تاريخ سفر معلوم داخل الفئة'));
   const hit=result.matches.find(m=>m.criterion.id===c.id)?.rows||[];
   item.append(elem('p',c.paused?'البحث متوقف':hit.length+' عرض مطابق حاليًا'));
   const notifications=new Map(result.alerts.filter(a=>a.watchId===c.id).map(a=>[a.offer.id+'|'+a.offer.room,a]));
   const ordered=hit.filter(r=>notifications.has(r.id+'|'+r.room)).concat(hit.filter(r=>!notifications.has(r.id+'|'+r.room)));
   const addHit=(container,r)=>{const line=append(elem('div',undefined,{class:'market117-hit'}),elem('span',r.company+' · '+r.title+' · '+fmt(r.price)+' '+r.currency));const update=notifications.get(r.id+'|'+r.room);if(update)line.append(elem('small',Number.isFinite(update.from)&&update.from>r.price?'السعر المعلن انخفض من '+fmt(update.from)+' إلى '+fmt(r.price)+' '+r.currency:'عرض مطابق جديد في آخر بيانات محمّلة',{class:'notice'}));if(typeof opts.openOffer==='function')line.append(makeBtn('التفاصيل',()=>opts.openOffer(r.id,r.room)));container.append(line)};
   for(const r of ordered.slice(0,6))addHit(item,r);
   if(ordered.length>6){const extra=elem('details');extra.append(elem('summary','اعرض باقي النتائج ('+(ordered.length-6)+')'));for(const r of ordered.slice(6))addHit(extra,r);item.append(extra)}
   if((s.state.watchAlerts134||[]).some(a=>a.watchId===c.id))item.append(makeBtn('تمت مراجعة التنبيهات',()=>{msg=ackWatch134(opts,c.id)?'تمت مراجعة التنبيهات المحلية.':'تعذر الحفظ.';render()}));item.append(makeBtn('تعديل',()=>{editID=c.id;watchSpec=c;selected=groupKey(c);selectedCohort='';budgetValue=c.budget===null?'':String(c.budget);dateFrom=c.from;dateTo=c.to;msg='عدّل المعيار ثم احفظ.';render()}),makeBtn(c.paused?'استئناف':'إيقاف',()=>{msg=pauseWatch(opts,c.id)?'تم تحديث البحث محليًا.':'تعذر الحفظ.';render()}),makeBtn('حذف',()=>{if(typeof g.confirm==='function'&&!g.confirm('حذف معيار البحث من هذا الجهاز؟'))return;msg=removeWatch(opts,c.id)?'تم حذف المعيار محليًا.':'تعذر الحذف.';if(editID===c.id){editID='';watchSpec=null;budgetValue=dateFrom=dateTo=''}render()}));watch.append(item)
  }
  panels.push(['watch','صياد الفرص',watch]);
  const box=section('بحث بالمصري');
  if(g.ArabicMarketSearch117&&typeof g.ArabicMarketSearch117.mount==='function'){
   g.ArabicMarketSearch117.mount(box,{defaultCurrency:opts.defaultCurrency||'EGP',onApply:c=>{editID='';watchSpec=c;budgetValue=String(c.budget);dateFrom=c.from||'';dateTo=c.to||'';msg='راجع المعايير المقروءة ثم اضغط حفظ. لم يتم حفظها تلقائيًا.';g.SafirPlanningTabs201?.choose('market','watch');render();g.SafirPlanningTabs201?.choose('market','watch',true)}})
  }else box.append(elem('p','البحث بالكلمات غير متاح حاليًا. يمكنك إدخال المعايير مباشرة في صياد الفرص.'));
  panels.push(['arabic','بحث بالمصري',box]);if(g.SafirPlanningTabs201)g.SafirPlanningTabs201.mount(root,'market',panels);else root.append(...panels.map(x=>x[2]));
 }
 if(!doc.getElementById('market66-calendar-style')){const style=elem('style',undefined,{id:'market66-calendar-style'});style.textContent='.market66-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;direction:rtl;text-align:center;margin:12px 0;align-items:stretch}.market66-calendar>strong{font-size:12px;color:#96743b}.market66-calendar .market66-date,.market66-noDate{min-width:0;min-height:54px;padding:3px 0!important;margin:0!important;border-radius:8px;text-align:center;font-variant-numeric:tabular-nums}.market66-date{background:#f7edda;color:#60451f;border:1px solid #d7bd88;font-family:inherit}.market66-date[aria-pressed=true]{background:#9c7436;color:#fff}.market66-calendar .market66-date small{display:block;font-size:clamp(9px,1.7vw,13px);line-height:1.45;overflow-wrap:anywhere}.market66-calendar .market66-noDate{color:#8f8572;background:#ece7dc55;font-size:14px;padding-top:6px!important}.market66-calendar .market66-date b{display:block;font-size:15px}';doc.head.append(style)}
 if(g.SafirControl81)root.addEventListener('click',e=>{if(!g.SafirControl81.fresh()&&e.target?.closest?.('button')){e.preventDefault();e.stopImmediatePropagation();if(!root.querySelector('[data-market-control-stale]'))root.prepend(elem('p',g.SafirControl81.staleNote(),{class:'notice',role:'status','data-market-control-stale':''}))}},true);
 root.setAttribute('dir','rtl');root.classList.add('market117');render();return {refresh:render}
}
g.UmrahMarket117=Object.freeze({KEY,PRICE_KEY66,airfareIncluded66,fixedFare66,fareRisk95,fareIdentity66,serviceBasis222,comparableSample222,cohorts234,calendar66,priceChanges66,ROOMS,SEASONS,seasonOf,airportOf,rows,groups,groupKey,statistical,quote,criterion,match,watchTargetChoices,readState,changeWatch,removeWatch,pauseWatch,ackWatch134,scan,history,advertisedSeason242,mount});
if(typeof module==='object'&&module.exports)module.exports=g.UmrahMarket117;
})(typeof window==='object'?window:globalThis);

;
