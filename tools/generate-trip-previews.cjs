/* Deterministic Safir public Open Graph pages. No credentials, prices, personal data or network. */
'use strict';
const SITE='https://safiralharamain.com',ROOT='/umrah-catalogue/web-r1/',ID=/^[A-Za-z0-9_-]{1,120}$/;
const MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function hash64(value){let h=14695981039346656037n;for(let i=0;i<value.length;i++)h=BigInt.asUintN(64,(h^BigInt(value.charCodeAt(i)))*1099511628211n);return h}
function shortRef(id){if(!ID.test(id))return '';let v=hash64(id)&((1n<<50n)-1n),out='';const abc='0123456789ABCDEFGHJKMNPQRSTVWXYZ';for(let i=0;i<10;i++){out=abc[Number(v&31n)]+out;v>>=5n}return 'SF-'+out}
function identityPin(o){const fields=['id','title','company','start','returnDate','end','period','days','hotel','madina'];return hash64(JSON.stringify(fields.map(k=>o?.[k]??null))).toString(16).padStart(16,'0')}
function publicText(v){
 return String(v??'').replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)&15))
 .replace(/[\u200e\u200f\u061c\u202a-\u202e\u2066-\u2069]/g,'')
 .replace(/(?:https?:\/\/|www\.)\S+/gi,'').replace(/\b[\w.+-]+@[\w.-]+\.\w+\b/g,'')
 .replace(/(?:\+?20[\s-]*)?0?1[0125](?:[\s().-]*\d){8}(?!\d)/g,'').replace(/\b0?3(?:[\s-]*\d){7}(?!\d)/g,'')
 .replace(/\b\d{5,}\s*(?:جنيه(?:اً|ًا)?|ج\.?م\.?|ج\b|EGP)?/gi,'')
 .replace(/\d[\d,٬.]*\s*(?:جنيه(?:اً|ًا)?|ج\.?م\.?|EGP)(?![\p{L}])/giu,'')
 .replace(/\d+(?:[.,]\d+)?\s*(?:ألف|الف)\s*(?:جنيه|ج)?(?![\p{L}])/gu,'')
 .replace(/\s*[·|–—-]\s*(?:تاريخ\s+العودة|موعد\s+السفر|موعد\s+العودة)\s+غير\s+(?:معلن|محدد|مذكور)\s*$/,'')
 .replace(/\s+/g,' ').trim().slice(0,180);
}
function known(v){const s=publicText(v);return s&&!/^(?:[-—–]+|غير\s|لم\s|يحتاج\s|تحتاج\s|الشركة غير|المطار غير)/.test(s)&&!/(?:غير (?:مؤكد|مذكور|محدد|معلن)|يحتاج تأكيد|تحتاج تأكيد)/.test(s)?s:''}
function date(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return '';const t=Date.parse(s+'T00:00:00Z');if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==s)return '';let [y,m,d]=s.split('-').map(Number);return d+' '+MONTHS[m-1]+' '+y}
function days(v){return Number.isInteger(v)&&v>0&&v<=365?v===1?'يوم واحد':v===2?'يومان':v+' '+(v<=10?'أيام':'يومًا'):''}
function safeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function metadata(o){const t=publicText(o.title)||'عمرة',label=/^برنامج(?:\s|$)/.test(t)?t:'برنامج '+t,company=known(o.company),when=date(o.start)||known(o.period),end=date(o.returnDate||o.end);
 const title=[label,when].filter(Boolean).join(' | '),desc=[company,when?'السفر حسب الإعلان: '+when:'',end?'العودة: '+end:'',days(o.days),known(o.hotel)?'مكة حسب الإعلان: '+known(o.hotel):'',known(o.madina)?'المدينة حسب الإعلان: '+known(o.madina):'','افتح البرنامج لمعرفة الأسعار والتفاصيل الحالية.'].filter(Boolean).join(' · ');
 return {title,desc,company,when};
}
const PINNED_IMAGE={
  "asl1448_13_jan21": ["e87e3e7296697533", "/umrah-catalogue/web-r1/trip/asl1448_13_jan21/preview-371edb92fddcddb8.jpg"],
  "moon23a": [
    "38c2d4bd1328c626",
    "/umrah-catalogue/web-r1/trip/moon23a/preview-8fa3d921a5677d29.jpg"
  ],
  "hamsa2244_116_0": [
    "1837f7f840544fcf",
    "/umrah-catalogue/web-r1/trip/hamsa2244_116_0/preview-6c558026c299e765.jpg"
  ],
  "mahmoud999_r49_415": [
    "af5c3d77eb6e0301",
    "/umrah-catalogue/web-r1/trip/mahmoud999_r49_415/preview-62f992b77500368f.jpg"
  ],
  "truedream1161_r70_20270212_1": [
    "bd8b7d07518354ef",
    "/umrah-catalogue/web-r1/trip/truedream1161_r70_20270212_1/preview-b41f8f4a2f083232.jpg"
  ]
};
const GENERIC=ROOT+'media/og/safir.jpg';
const REDIRECT="'use strict';(()=>{const a=document.getElementById('open-program');if(!a)return;try{const u=new URL(a.getAttribute('href'),location.origin);if(u.origin!==location.origin||u.pathname!=='/umrah-catalogue/web-r1/'||u.hash||u.username||u.password||[...u.searchParams].length!==1||!/^[-A-Za-z0-9_]{1,120}$/.test(u.searchParams.get('trip')||''))return;location.replace(u.href)}catch(_){}})();\n";
function makePage(o,ref,pin){const {title,desc}=metadata(o),url=SITE+'/p/'+ref+'/',pinned=PINNED_IMAGE[o.id],img=SITE+(pinned&&pinned[0]===pin?pinned[1]:GENERIC),alt=pinned&&pinned[0]===pin?'عمرة مع سفير الحرمين':'سفير الحرمين',dest=ROOT+'?trip='+encodeURIComponent(o.id),e=safeHtml;
 return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'self\'; img-src \'self\'; base-uri \'none\'; form-action \'none\'"><meta name="safir-preview-id" content="'+e(o.id)+'"><title>'+e(title)+'</title><meta name="description" content="'+e(desc)+'"><meta property="og:type" content="website"><meta property="og:locale" content="ar_EG"><meta property="og:site_name" content="سفير الحرمين"><meta property="og:title" content="'+e(title)+'"><meta property="og:description" content="'+e(desc)+'"><meta property="og:url" content="'+e(url)+'"><meta property="og:image" content="'+e(img)+'"><meta property="og:image:secure_url" content="'+e(img)+'"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="'+e(alt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+e(title)+'"><meta name="twitter:description" content="'+e(desc)+'"><meta name="twitter:image" content="'+e(img)+'"><meta name="twitter:image:alt" content="'+e(alt)+'"><link rel="canonical" href="'+e(url)+'"><style>body{font:17px/1.7 Arial,sans-serif;background:#faf7ef;color:#26392e;margin:0;padding:20px}main{max-width:580px;margin:4vh auto;background:#fff;border:1px solid #c7aa68;padding:24px;border-radius:18px}img{width:100%;height:auto;border-radius:8px}a{display:block;padding:12px;background:#26392e;color:#fff;text-align:center;text-decoration:none;border-radius:8px}</style></head><body><main><h1>'+e(title)+'</h1><img src="'+e(img)+'" alt="'+e(alt)+'" width="1200" height="630"><p>'+e(desc)+'</p><a id="open-program" href="'+e(dest)+'">افتح تفاصيل البرنامج والأسعار الحالية</a></main><script defer src="/p/open.js"></script></body></html>\n';
}
function generate(feed){
 if(!feed||feed.schema!==1||feed.preview!==false||!Array.isArray(feed.offers)||!feed.offers.length)throw Error('Expected an already reviewed public schema-1 catalogue; not a signed envelope');
 const ids=new Set(),refs=new Set(),reserved=new Map(),map={},pages={};for(const o of feed.offers){if(!o||!ID.test(String(o.id||''))||ids.has(o.id))throw Error('Invalid/duplicate public ID');ids.add(o.id);const raw=o.id.toUpperCase().replace(/-/g,'');if(/^SF[0-9ABCDEFGHJKMNPQRSTVWXYZ]{10}$/.test(raw))reserved.set('SF-'+raw.slice(2),o.id)}
 for(const o of feed.offers){if(o.paused===true)continue;const ref=shortRef(o.id),pin=identityPin(o);if(refs.has(ref)||reserved.has(ref)&&reserved.get(ref)!==o.id)throw Error('Short ref collision: '+ref);refs.add(ref);map[o.id]=[ref,pin,...(PINNED_IMAGE[o.id]?.[0]===pin?[PINNED_IMAGE[o.id][1]]:[])];pages['p/'+ref+'/index.html']=makePage(o,ref,pin)}
 const index="/* Generated by tools/generate-trip-previews.cjs; public immutable routing pins, no prices. */\n(()=>{'use strict';const entries=Object.freeze("+JSON.stringify(map)+");"+hash64.toString()+";"+identityPin.toString()+";const refs=new Set(Object.values(entries).map(e=>e[0]));window.SafirTripPreview204=Object.freeze({hasRef:ref=>refs.has(ref),url:o=>{const p=o&&Object.hasOwn(entries,o.id)&&entries[o.id];if(!p||identityPin(o)!==p[1]||window.SafirProgramReference173?.label(o)!==p[0]||p[2]&&window.SafirControl81?.allowImage(o)!==true)return '';return 'https://safiralharamain.com/p/'+p[0]+'/';},image:o=>{const p=o&&Object.hasOwn(entries,o.id)&&entries[o.id];return p&&p[2]&&identityPin(o)===p[1]&&window.SafirControl81?.allowImage(o)===true?'https://safiralharamain.com'+p[2]:'';}})})();\n";
 pages['p/open.js']=REDIRECT;pages['umrah-catalogue/web-r1/trip-preview-index204.js']=index;return {map,pages,skipped:feed.offers.length-Object.keys(map).length};
}
function parseFeed(input){if(input.trimStart().startsWith('{'))return JSON.parse(input);const first=input.match(/^const bundledFeed=(.+?);\s*(?:\r?\n|$)/);if(!first)throw Error('Expected JSON public feed or the exact bundledFeed data.js declaration');return JSON.parse(first[1])}
if(typeof module!=='undefined')module.exports={generate,parseFeed,identityPin,shortRef,metadata};
if(typeof require==='function'&&require.main===module){
 const fs=require('node:fs'),path=require('node:path'),args=process.argv.slice(2),value=k=>args[args.indexOf(k)+1];
 if(!args.includes('--feed')||!args.includes('--root'))throw Error('Use node tools/generate-trip-previews.cjs --feed <public-data.js-or-verified-public-feed.json> --root <repo> [--write]');
 const root=path.resolve(value('--root')),feed=parseFeed(fs.readFileSync(value('--feed'),'utf8')),out=generate(feed);
 for(const [name,body] of Object.entries(out.pages)){const dest=path.resolve(root,name);if(!dest.startsWith(root+path.sep))throw Error('Output escapes repo');if(name.startsWith('p/SF-')&&fs.existsSync(dest)){const prior=fs.readFileSync(dest,'utf8').match(/<meta name="safir-preview-id" content="([^"]+)">/),next=body.match(/<meta name="safir-preview-id" content="([^"]+)">/);if(!prior||!next||prior[1]!==next[1])throw Error('Existing short page collision: '+name)}}
 if(args.includes('--write'))for(const [name,body] of Object.entries(out.pages)){const dest=path.join(root,name);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,body)}
 console.log(JSON.stringify({validPreviews:Object.keys(out.map).length,skippedPaused:out.skipped,files:Object.keys(out.pages).length,written:args.includes('--write')}));
}
