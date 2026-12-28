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
