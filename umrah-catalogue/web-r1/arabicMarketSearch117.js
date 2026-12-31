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
 take('season',season.map(v=>[v,[v]]));
 take('room',[[0,['رباعي']],[1,['ثلاثي']],[2,['ثنائي','مزدوج']]]);
 take('basis',[['person',['للفرد','لكل فرد','لكل شخص','للشخص']],['total',['للاسرة','للاسره','للمجموعه','اجمالي','للكل']]])
 const party=new RegExp('(?<![\\p{L}\\p{N}])(?:ل)?(\\d{1,3}|'+Object.keys(words).join('|')+'|ثلاث|تلات)\\s*(?:اشخاص|افراد|بالغين|بالغ|كبار)(?![\\p{L}\\p{N}])','gu');
 work=work.replace(party,(m,v)=>{const x=words[v]||({ثلاث:3,تلات:3}[v])||Number(v);if(Number.isInteger(x)&&x>=1&&x<=50)add('adults',x);else note('راجع عدد البالغين.');return ' '});
 work=work.replace(/(?<![\p{L}\p{N}])(\d{1,2})\s*(?:ايام|يوم|يوما)(?![\p{L}\p{N}])/gu,(m,v)=>{if(+v>=1&&+v<=99)add('duration',+v);else note('راجع عدد الأيام.');return ' '});
 const dateOk=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
 work=work.replace(/(?<![\p{L}\p{N}])(?:من\s+)?(\d{4}-\d\d-\d\d)(?:\s+(?:الي|حتي|لحد)\s+(\d{4}-\d\d-\d\d))?(?![\p{L}\p{N}])/gu,(m,a,b)=>{if(dateOk(a)&&(!b||dateOk(b)&&a<=b)){add('from',a);add('to',b||a)}else note('تاريخ غير صحيح.');return ' '});
 for(let i=0;i<months.length;i++){const re=new RegExp('(?<![\\p{L}\\p{N}])(?:شهر\\s+)?'+months[i]+'(?:\\s+(20\\d{2}))?(?![\\p{L}\\p{N}])','gu');work=work.replace(re,(m,y)=>{const mm=String(i+1).padStart(2,'0');const today=new Date(),year=y?+y:today.getUTCFullYear()+(i<today.getUTCMonth()?1:0);if(!y)criteria.yearReview=true;add('from',year+'-'+mm+'-01');add('to',year+'-'+mm+'-'+new Date(Date.UTC(year,i+1,0)).getUTCDate());return ' '})}
 const money=/(?<![\p{L}\p{N}])(?:في\s+حدود|حدود|حد\s+اقصي|(?:ب)?ميزانيه|ميزانيتي|لحد|اقل\s+من|حتي)\s*(\d[\d,]*(?:\.\d{1,2})?)\s*(الف|الاف)?(?:\s*(?:جنيه|جنيهات|ج\.م))?(?![\p{L}\p{N}])/gu;
 work=work.replace(money,(m,v,s)=>{if(v.includes(',')&&!/^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(v)){note('راجع مبلغ الميزانية.');return ' '}const x=Number(v.replace(/,/g,''))*(s?1000:1);if(Number.isSafeInteger(x)&&x>0&&x<=100000000)add('budget',x);else note('راجع مبلغ الميزانية.');return ' '});
 if(criteria.budget!==undefined&&!criteria.basis)note('حدد الميزانية للفرد ولا إجمالي الأسرة.');
 if(criteria.service===undefined)criteria.service=opts.service||(criteria.destination&&!['مكة','المدينة'].includes(criteria.destination)?'domestic':'umrah');
 if(criteria.service==='umrah'&&criteria.destination&&!['مكة','المدينة'].includes(criteria.destination))note('الوجهة مش مكة أو المدينة؛ اختار الخدمة المناسبة.');
 if(criteria.service==='domestic'&&criteria.season)note('اختار موعد ميلادي للرحلات الداخلية.');
 if(/(?:مش|بدون|غير|لا)\s/.test(work))note('في شرط نفي محتاج تحديد يدوي.');
 let remainder=work.replace(/[؟?،,.;:!\-]/g,' ').replace(/(?<![\p{L}\p{N}])(?:عايز|عاوز|محتاج|ابحث|ادور|دور|عن|في|من|الي|ل|على|علي|رحله|رحلات|برنامج|فنادق|فندق|شركه|اشخاص|مصر|بالجنيه|جنيه|مصري|في حدود|و|ب|السفر)(?![\p{L}\p{N}])/gu,' ').replace(/\s+/g,' ').trim();
 if(remainder)note('في كلمات أو شروط محتاجة توضيح: '+remainder.slice(0,120));
 return {criteria,issues,complete:!issues.length,found};
}
const labels={service:'الخدمة',origin:'الانطلاق',destination:'الوجهة',adults:'عدد الأشخاص',duration:'المدة بالأيام',from:'من تاريخ',to:'حتى تاريخ',budget:'حد الميزانية بالجنيه',basis:'الميزانية',room:'التسكين',hotel:'الفندق',company:'الشركة',season:'الموسم'};
function describe(k,v){return k==='service'?(v==='domestic'?'الرحلات الداخلية':'العمرة'):k==='basis'?(v==='total'?'إجمالي الأسرة':'للفرد'):k==='room'?['رباعي','ثلاثي','ثنائي'][v]:String(v)}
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
 const h=el('h3','قولنا الرحلة اللي في بالك'),label=el('label','اكتب احتياجك'),input=el('textarea');input.rows=3;input.maxLength=400;input.placeholder='رحلة لسيوة من إسكندرية في فبراير لثلاثة أشخاص في حدود 9000 للفرد';label.append(input);const btn=el('button','اقرأ طلبك'),review=el('div');btn.type='button';btn.className='btn light';review.setAttribute('aria-live','polite');section.append(h,label,btn,review);host.prepend(section);let spec=null;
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
  if(spec.adults)set('dx-family-adults',spec.adults);
  $('dx-search')?.dispatchEvent(new Event('input',{bubbles:true}));$('dx-budget-tier')?.dispatchEvent(new Event('input',{bubbles:true}));
  const u=new URL(location.href);for(const k of keys){u.searchParams.delete('sentence_'+k);if(spec[k]!==undefined)u.searchParams.set('sentence_'+k,String(spec[k]))}u.searchParams.delete('offer');u.searchParams.set('sentence_apply','1');if(tier.value)u.searchParams.set('sentence_tier',tier.value);history.replaceState(history.state,'',u.href);
  status.textContent='تم تطبيق المعايير؛ عدد الأشخاص انتقل إلى حاسبة الأسرة. المدة والسعر حسب المعلن.';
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
