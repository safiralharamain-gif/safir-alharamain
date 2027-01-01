(function(g){'use strict';
const n=x=>String(x||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c));
function iso(s){if(typeof s!=='string'||!/^\d{4}-\d\d-\d\d$/.test(s))return NaN;const t=Date.parse(s+'T00:00:00Z');return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s?t:NaN}
// Explicit Gregorian ranges already written in the reviewed period (e.g.
// 2–16 February 2027). Require the stored departure and written trip length
// to agree. Never derive an end from start+duration or convert Hijri dates.
const months307={يناير:1,فبراير:2,مارس:3,ابريل:4,مايو:5,يونيو:6,يوليو:7,اغسطس:8,سبتمبر:9,اكتوبر:10,نوفمبر:11,ديسمبر:12};
function explicitRange307(o,start){
 if(!start||!Number.isInteger(o.days)||o.days<3||!String(o.sourceLabel||'').trim()||!Number.isFinite(iso(o.verified)))return '';
 const p=n(o.period).replace(/[أإآ]/g,'ا').replace(/[\u0640\u064b-\u065f]/g,'');
 const ranges=[...p.matchAll(/(?:^|[·|؛]\s*)(\d{1,2})\s*[-–—]\s*(\d{1,2})\s+(يناير|فبراير|مارس|ابريل|مايو|يونيو|يوليو|اغسطس|سبتمبر|اكتوبر|نوفمبر|ديسمبر)\s+(20\d{2})(?=\s*(?:$|[·|؛]))/g)];
 if(ranges.length!==1)return '';
 const [,a,b,month,y]=ranges[0],ym=y+'-'+String(months307[month]).padStart(2,'0')+'-',first=ym+String(a).padStart(2,'0'),last=ym+String(b).padStart(2,'0');
 if(first!==start||!Number.isFinite(iso(last))||iso(last)<iso(first)||(iso(last)-iso(first))/86400000+1!==o.days)return '';
 return last;
}
// One reviewed calendar-fact resolver: never infer a date from nights or duration.
function dates(o){
 if(!o)return {start:'',end:'',source:'',conflict:false};
 const start=Number.isFinite(iso(o.start))?o.start:'';
 const direct=[o.returnDate,o.end].filter(v=>v!==undefined&&v!==null&&v!=='');
 const labeled=[...n(o.period).matchAll(/(?:العودة|الرجوع)\s*[:：]?\s*(\d{4}-\d\d-\d\d)(?![\d-])/g)].map(m=>m[1]);
 const range=explicitRange307(o,start);
 const candidates=[...new Set([...direct,...labeled,...(range?[range]:[])])],invalid=!!o.start&&!start||candidates.some(v=>!Number.isFinite(iso(v)));
 const end=!invalid&&candidates.length===1&&(!start||candidates[0]>=start)?candidates[0]:'';
 const conflict=invalid||candidates.length>1||(!!start&&candidates.length===1&&Number.isFinite(iso(candidates[0]))&&candidates[0]<start);
 return {start,end,source:end?(direct.length?'field':'period'):'',conflict};
}
function dateDurationIssue(o){
 const d=dates(o);if(d.conflict)return 'مواعيد السفر أو العودة المعلنة متعارضة؛ محتاجين نراجعها مع الشركة.';
 if(d.start&&d.end&&Number.isInteger(o?.days)&&o.days>0){const calendar=(iso(d.end)-iso(d.start))/86400000+1;if(calendar!==o.days)return 'مدة الإعلان '+o.days+' يوم، لكن تاريخ السفر والعودة بيغطّي '+calendar+' يوم. محتاجين نراجع المدة مع الشركة.'}
 return '';
}
function duration(o){
 if(!o||!Number.isInteger(o.days)||o.days<1||o.days>99)return null;
 if(dateDurationIssue(o))return null;
 if(Number.isInteger(o.makkahNights)&&Number.isInteger(o.medinaNights)&&(o.makkahNights<0||o.medinaNights<0||o.makkahNights+o.medinaNights+1!==o.days))return null;
 for(const t of [o.title,o.period]){const x=n(t);for(const m of x.matchAll(/(?:^|[^\d])(\d{1,2})\s*(?:أيام|ايام|يوم(?:ا|اً|ًا)?)(?![\u0600-\u06ff])/g))if(Number(m[1])!==o.days)return null;
 if(/\d{1,2}\s*[-–—/إلى]+\s*\d{1,2}\s*(?:يوم|أيام|ايام)/.test(x))return null}
 return o.days
}
function currency(o,defaultCurrency='EGP'){return String(o?.currency||defaultCurrency).toUpperCase()}
function price(o,opts){if(!o||!Number.isInteger(opts.room)||opts.room<0||opts.room>2||!duration(o)||currency(o,opts.defaultCurrency)!==(opts.currency||'EGP')||opts.partial(o)||o.paused||o.demo)return null;
 const v=o.prices?.[opts.room];return typeof v==='number'&&Number.isFinite(v)&&v>0?v:null}
function groups(rows,opts){const map=new Map(),unranked=[];for(const o of rows){const v=price(o,opts);if(v===null){unranked.push(o);continue}const d=duration(o);if(!map.has(d))map.set(d,[]);map.get(d).push(o)}let result=[...map].sort((a,b)=>a[0]-b[0]).map(([days,rows])=>{rows.sort((a,b)=>price(a,opts)-price(b,opts)||String(a.start||'9999').localeCompare(String(b.start||'9999'))||String(a.id).localeCompare(String(b.id)));const lowest=price(rows[0],opts);return {days,rows,lowest,highest:price(rows.at(-1),opts),winners:rows.filter(o=>price(o,opts)===lowest)}});return {groups:result,unranked}}
function sameDuration(a,b,opts){return price(a,opts)!==null&&price(b,opts)!==null&&duration(a)===duration(b)}
function flatten(rows,opts){let x=groups(rows,opts);return x.groups.flatMap(g=>g.rows).concat(x.unranked)}
g.DurationPrice119={dates,dateDurationIssue,duration,price,currency,groups,flatten,sameDuration};if(typeof module!=='undefined'&&module.exports)module.exports=g.DurationPrice119;
})(typeof window==='undefined'?globalThis:window);
// Host adapters; invoked after app UI/global helpers loaded.
let priceDuration119=15,priceChoices119=[],priceUnranked119=0,discoverDuration119=15,discoverChoices119=[];
function fixedPublishedFare119(o){return !!o&&(!window.SafirControl81||window.SafirControl81.fresh()&&!window.SafirControl81.hasChanged(o))&&!partialCost106(o)&&!o.paused&&!o.demo&&!(o.central107&&!o.flightIncluded)&&typeof UmrahMarket117!=='undefined'&&UmrahMarket117.fixedFare66(o)}
function priceOpts119(r=room){return {room:r,currency:'EGP',partial:o=>!fixedPublishedFare119(o)}}
function eligiblePrice95(o,r=room){return DurationPrice119.price(o,priceOpts119(r))!==null}
function chooseDuration119(groups,wanted){return groups.some(x=>x.days===wanted)?wanted:groups.some(x=>x.days===15)?15:groups[0]?.days||0}
// A raw advertised duration may be inconsistent with dates; allow it only in the explicitly non-comparable group.
function advertisedDuration153(o){return Number.isInteger(o?.days)&&o.days>=1&&o.days<=99?o.days:null}
function priceDurationMatch153(o,n=priceDuration119){return DurationPrice119.duration(o)===n||DurationPrice119.duration(o)===null&&advertisedDuration153(o)===n}
function syncExactDuration153(){const a=Number(durationMin),b=Number(durationMax);if(durationMin!==''&&durationMax!==''&&Number.isInteger(a)&&a===b&&a>=1&&a<=99)priceDuration119=a}
function durationRows119(a){syncExactDuration153();const x=DurationPrice119.groups(a,priceOpts119());priceChoices119=[...new Set([...a.map(advertisedDuration153),priceDuration119])].filter(n=>Number.isInteger(n)&&n>0&&n<=99).sort((a,b)=>a-b);priceUnranked119=x.unranked.filter(o=>priceDurationMatch153(o)).length;return x.groups.find(g=>g.days===priceDuration119)?.rows||[]}
function durationSelector119(){return '<label>نفس مدة الرحلة<select aria-label="مدة مقارنة السعر" onchange="pickPriceDuration153(this.value)">'+priceChoices119.map(n=>'<option value="'+n+'" '+(n===priceDuration119?'selected':'')+'>'+daysLabel122(n)+'</option>').join('')+'</select></label>'}
function pickPriceDuration153(v){const n=Number(v);if(!Number.isInteger(n)||n<1||n>99||!priceChoices119.includes(n))return;if(durationMin!==''&&durationMax!==''&&Number(durationMin)===Number(durationMax)){durationMin=durationMax=String(n)}priceDuration119=n;shopPage110=1;showResults()}
function discoverySelector119(){return '<select aria-label="مدة المختارات" onchange="pickDiscoverDuration119(this.value)">'+discoverChoices119.map(n=>'<option value="'+n+'" '+(n===discoverDuration119?'selected':'')+'>'+daysLabel122(n)+'</option>').join('')+'</select>'}
function pickDiscoverDuration119(v){if(!discoverChoices119.includes(Number(v)))return;discoverDuration119=Number(v);discoveryIndex101=0;holdDiscover101();render()}
function rankedGroupsMarkup119(a,markup){const x=DurationPrice119.groups(a,priceOpts119());return x.groups.map(g=>'<h3>'+daysLabel122(g.days)+' · ترتيب السعر المعلن</h3>'+g.rows.map(markup).join('')).join('')+(x.unranked.length?'<h3>خارج ترتيب السعر · مدة أو أساس تكلفة غير مكتمل</h3>'+x.unranked.map(markup).join(''):'')}
function compareNotice119(a){return '<p class="notice">المقارنة السعرية داخل نفس المدة والتسكين ومكونات السعر المتوافقة فقط.</p>'}
function compareBadge119(o,a){const api=globalThis.UmrahComparison103;if(!api)return '';const key=api.priceKey79(o,room);const g=api.groups79(a,room).find(x=>x.key===key);return g&&g.rows.length>=2&&g.rows[0].prices[room]<g.rows.at(-1).prices[room]&&o.prices[room]===g.rows[0].prices[room]?'<span class="pill">الأقل سعرًا في مجموعة نفس المدة والشروط</span>':''}
