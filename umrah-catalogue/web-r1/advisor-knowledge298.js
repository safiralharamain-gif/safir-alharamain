/* Public knowledge adapter. Read current published FAQ/policy pages only, never
   private pages, scripts, forms or unreviewed customer content. No model/API. */
(()=>{'use strict';
const R='/umrah-catalogue/web-r1/';
const sources=Object.freeze({
 faq:'services/faq.html',booking:'services/booking-conditions.html'
});
const norm=s=>String(s??'').normalize('NFKC').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u0640\u064b-\u065f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().toLowerCase();
// Aliases establish intent, never an authoritative answer. Content always comes
// from the matching current, published heading. Do not infer eligibility or price.
const topics=Object.freeze([
 ['about','faq','من نحن؟',/^(?:مين (?:انتو|انتم|سفير)|من نحن|ايه سفير|سفير عباره عن ايه|ايه هو سفير|ايه شركه سفير)$/],
 ['services','faq','إيه الخدمات؟',/^(?:ايه (?:هي )?الخدمات(?: اللي عندكم)?|عندكم خدمات ايه|(?:انتو )?بتقدموا ايه|بتعملوا ايه|خدمات سفير ايه)$/],
 ['extras','faq','إيه الخدمات الإضافية؟',/^(?:ايه الخدمات الاضافيه|فيه خدمات تانيه|الاضافات ايه)$/],
 ['booking','faq','إزاي أحجز؟',/^(?:ازاي احجز(?: الرحله| العمره)?|احجز ازاي|الحجز ازاي|ايه خطوات الحجز|طريقه الحجز|اعمل حجز ازاي)$/],
 ['cancellation','faq','هل ينفع تغيير أو إلغاء الحجز؟',/^(?:(?:هل )?(?:ينفع|اقدر) (?:الغي|اغير) (?:الحجز|الرحله|حجزي)|الغاء الحجز ازاي|ازاي الغي الحجز|ممكن الغي الحجز)$/],
 ['installment','faq','هل فيه تقسيط؟',/^(?:(?:هل )?في(?:ه)? تقسيط|بتقسطوا|عندكم تقسيط|ينفع التقسيط|ممكن اقسط)$/],
 ['family','faq','هل فيه برامج للعائلات؟',/^(?:(?:هل )?في(?:ه)? برامج للعائلات|عندكم رحلات عائليه|في رحلات للاسر)$/],
 ['group','faq','هل فيه عروض للمجموعات؟',/^(?:(?:هل )?في(?:ه)? عروض للمجموعات|عندكم عروض للمجموعات|في خصم للمجموعات)$/],
 ['visa','faq','إيه خطوات التأشيرة؟',/^(?:ايه خطوات التاشيره|التاشيره بتتعمل ازاي|ازاي اقدم على التاشيره)$/],
 ['passport','faq','إيه مستندات استخراج الجواز؟',/^(?:ايه (?:مستندات|اوراق) (?:استخراج )?(?:الباسبور|الجواز|جواز السفر)|محتاج ايه عشان اعمل جواز سفر|اطلع باسبور ازاي)$/],
 ['payment','faq','إيه وسائل الدفع؟',/^(?:ايه (?:وسائل|طرق) الدفع|هدفع ازاي|ادفع ازاي|ممكن ادفع بالفيزا|الدفع ازاي|طريقه الدفع)$/],
 ['refund','booking','هستردّ فلوسي إزاي؟',/^(?:هسترد فلوسي ازاي|استرد فلوسي ازاي|ازاي ارجع فلوسي|فلوسي هترجع ازاي|ارجع المبلغ ازاي|شروط الاسترداد)$/],
 ['discount','booking','كارت خصم أو عرض خاص',/^(?:استخدم كارت الخصم ازاي|ازاي استخدم كارت الخصم|كارت الخصم بيشتغل ازاي|شروط كارت الخصم)$/],
 ['receipt','booking','السداد والإيصال',/^(?:هل فتح الواتساب معناه الحجز اتاكد|الواتساب مش معناه حجز|استلم ايصال ازاي|ايه اثبات الدفع|اثبات الحجز ايه)$/],
 ['change','booking','أغيّر الاسم أو الموعد؟',/^(?:ازاي اغير الاسم|ممكن اغير الموعد|ينفع اغير المعاد|اغير موعد السفر ازاي)$/],
 ['cancelled','booking','الرحلة اتغيّرت أو اتلغت',/^(?:الرحله اتلغت اعمل ايه|الرحله اتغيرت اعمل ايه|لو الرحله اتلغت|ماذا لو اتلغت الرحله)$/]
]);
function topic(raw){const n=norm(raw).replace(/^(?:لو سمحت|ممكن اعرف|عايز اعرف|عاوز اعرف|من فضلك) /,'').replace(/ (?:لو سمحت|من فضلك)$/,'');return topics.find(x=>norm(x[2])===n||x[3].test(n))||null}
// Data-driven extension: approved entries can be added/revised in JSON without
// recompiling the matcher. No dynamic regex/eval/selector or executable action.
const dynamicRegistryPath='advisor-registry300.json';
const safePath=p=>typeof p==='string'&&/^(?:services\/[a-z0-9][a-z0-9-]{0,90}\.html|guides\/[a-z0-9][a-z0-9-]{0,90}\/index\.html|hotels\/[a-z0-9][a-z0-9-]{0,100}\.html)$/.test(p)&&!/(?:^|\/)(?:account|admin|company-login|affiliate|trip-fb-|trip-legacy-)/.test(p);
const idOk=t=>typeof t==='string'&&/^[a-z0-9-]{1,60}$/.test(t);
const textOk=(s,max)=>typeof s==='string'&&s.trim().length>0&&s.length<=max&&!/[<>\u0000-\u001f]/.test(s);
let registryState=null,registryRequest=null;
function validateBank(x){
 if(x?.schema!==1||x.reviewState!=='approved'||!Array.isArray(x.topics)||x.topics.length>500||!Array.isArray(x.sections)||x.sections.length>40)throw Error('bank schema');
 const sections=new Map(),topics=new Map();for(const s of x.sections){if(s?.status!=='approved'||!idOk(s.id)||sections.has(s.id)||!textOk(s.name,90)||!textOk(s.welcome,160)||!safePath(s.source)||!Array.isArray(s.paths)||s.paths.length>100||!s.paths.every(p=>p==='index.html'||safePath(p)))continue;sections.set(s.id,Object.freeze({id:s.id,name:s.name,welcome:s.welcome,source:s.source,paths:[...s.paths]}))}
 for(const t of x.topics){
  if(t?.status!=='approved'||!idOk(t.id)||topics.has(t.id)||!sections.has(t.scope)||t.action!=='answer'||!['details','heading'].includes(t.sourceType)||!safePath(t.source)||!Array.isArray(t.headings)||t.headings.length<1||t.headings.length>5||!t.headings.every(h=>textOk(h,180))||!Array.isArray(t.aliases)||t.aliases.length<1||t.aliases.length>25||!t.aliases.every(v=>textOk(v,180)))continue;
  const g=t.groups||[];if(!Array.isArray(g)||g.length>4||g.some(a=>!Array.isArray(a)||!a.length||a.length>8||!a.every(v=>textOk(v,60))))continue;
  topics.set(t.id,Object.freeze({id:t.id,scope:t.scope,action:'answer',sourceType:t.sourceType,source:t.source,headings:[...t.headings],aliases:t.aliases.map(tokenize300),groups:g.map(a=>a.map(norm))}))
 }return {sections,topics}
}
async function registry300(){if(registryRequest)return registryRequest;registryState=null;registryRequest=(async()=>{
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500);
 try{const url=new URL(R+dynamicRegistryPath,location.origin),r=await fetch(url,{credentials:'omit',redirect:'error',cache:'no-store',signal:controller.signal});if(!r.ok||new URL(r.url||url.href).origin!==location.origin)throw Error('registry');const content=await r.text();if(content.length>300000)throw Error('size');const b=validateBank(JSON.parse(content));registryState=b;return b}catch(_){return null}finally{clearTimeout(timer)}
 })().finally(()=>registryRequest=null);return registryRequest}
// Strip only bounded polite wrappers; never discard travel constraints or negation.
function tokenize300(raw){
 let n=norm(raw);
 for(let i=0;i<3;i++){
  const next=n.replace(/^(?:لو سمحت|لو سمحتوا|ممكن اعرف|ممكن اسال|عايز اعرف|عاوز اعرف|حابب اعرف|حابه اعرف|من فضلك|معلش|بعد اذنك|لو تكرمت|لو تكرمتم) /,'').replace(/ (?:لو سمحت|لو سمحتوا|من فضلك|بعد اذنك|لو تكرمت|لو تكرمتم)$/,'');
  if(next===n)break;n=next;
 }return n;
}
async function localTopic300(raw,scope){
 const normalized=tokenize300(raw);
 // Obvious catalogue commands use the existing parser immediately; don't
 // make a trip search wait for the knowledge registry on slow connections.
 if(/^(?:عاوز|عايز|عاوزين|عايزين|دورلي|هاتلي|وريني|ابحث|دور) /.test(normalized)&&/(?:عمره|رحله|رحلات|برنامج)/.test(normalized)&&/(?:رمضان|شعبان|رجب|سيوه|الاقصر|الغردقه|جنيه|الف|اقتصادي|اقتصاديه|من برج العرب)/.test(normalized)&&!/(?:^| )(?:ازاي|ايه|هل|ينفع|ممكن)(?: |$)/.test(normalized))return null;
 if(/^(?:فردي|ثنائي|ثلاثي|رباعي|للفرد|للشخص|اجمالي|للاتنين)$/.test(normalized))return null;
 const bank=await registry300();if(!bank)return topic(raw)?'source-unavailable':null;
 const n=normalized;if(n.length>180||!n)return null;
 const matches=[...bank.topics.values()].filter(t=>t.aliases.includes(n));if(matches.length===1)return 'registry:'+matches[0].id;
 if(matches.length>1){const same=matches.filter(x=>x.scope===scope);return same.length===1?'registry:'+same[0].id:null}
 if(!/(?:^| )(?:ايه|هل|ينفع|ازاي|ممكن|عندكم|الفرق|الورق|فرق)(?: |$)/.test(n))return null;
 const padded=' '+n+' ';const broad=[...bank.topics.values()].filter(t=>t.groups.length>=2&&t.groups.every(group=>group.some(s=>padded.includes(' '+s+' '))));
 const same=broad.filter(x=>x.scope===scope);return broad.length===1?'registry:'+broad[0].id:same.length===1?'registry:'+same[0].id:null
}
async function readDynamic300(id,signal){
 const t=registryState?.topics.get(id.slice(9));if(!t||!safePath(t.source))return null;
 const url=new URL(R+t.source,location.origin),r=await fetch(url,{credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal});
 if(!r.ok||new URL(r.url||url.href).origin!==location.origin)throw Error('source');
 const raw=await r.text();if(raw.length>800000)throw Error('size');const doc=new DOMParser().parseFromString(raw,'text/html'),canon=doc.querySelector('link[rel=canonical]')?.getAttribute('href');
 if(!canon||new URL(canon,url).origin!==url.origin||new URL(canon,url).pathname!==url.pathname)throw Error('canonical');
 const answers=[];
 for(const label of t.headings){
 let node;if(t.sourceType==='details'){const hit=[...doc.querySelectorAll('main details')].filter(h=>!h.closest('[hidden],[aria-hidden=true]')&&norm(h.querySelector(':scope > summary')?.textContent)===norm(label));if(hit.length!==1)return null;node=hit[0]}
 else{const found=[...doc.querySelectorAll('main h2,main h3')].filter(h=>!h.closest('[hidden],[aria-hidden=true]')&&norm(h.textContent)===norm(label));if(found.length!==1)return null;node=found[0].nextElementSibling;if(!node||node.tagName!=='P'||node.closest('[hidden],[aria-hidden=true]'))return null}
 const clone=node.cloneNode(true);clone.querySelectorAll('summary,script,style,form,iframe,[hidden],[aria-hidden=true]').forEach(e=>e.remove());const text=clone.textContent.replace(/\s+/g,' ').trim();if(!text||text.length>600)return null;answers.push(t.headings.length>1?'• '+label+': '+text:text)}
 const answer=answers.join('\n');if(answer.length>1200)return null;return {id,path:t.source,question:t.headings[0],answer}
}

window.SafirAdvisorKnowledge298=Object.freeze({topic:localTopic300,read:(id,signal)=>typeof id==='string'&&id.startsWith('registry:')?readDynamic300(id,signal):Promise.resolve(null), path:id=>typeof id==='string'&&id.startsWith('registry:')?registryState?.topics.get(id.slice(9))?.source||null:sources[topics.find(x=>x[0]===id)?.[1]]||null,topics:topics.map(x=>x[0]),registry:registry300});
})();
