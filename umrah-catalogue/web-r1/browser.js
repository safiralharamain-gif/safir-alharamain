const WEB_PREFIX='safir-umrah-web-r1:',webMemory=new Map();
// R65 verified-account choices are isolated from guest storage in this page.
const accountKeys65=new Set(['fav','liveCart','pair','r27RecentPublicOfferIds','companyFav09']);
let accountStore65=null;
const webStore={getItem(k){if(accountStore65&&accountKeys65.has(k))return accountStore65.get(k)??null;try{return window.localStorage.getItem(WEB_PREFIX+k)??webMemory.get(k)??null}catch(e){return webMemory.get(k)??null}},setItem(k,v){v=String(v);if(accountStore65&&accountKeys65.has(k)){if(accountStore65.get(k)!==v){accountStore65.set(k,v);window.dispatchEvent(new CustomEvent('safir-account-choice65',{detail:{key:k}}))}return}webMemory.set(k,v);try{window.localStorage.setItem(WEB_PREFIX+k,v)}catch(e){}}};
window.safirAccountStore65={active:()=>accountStore65!==null,enter(values){accountStore65=new Map(Object.entries(values).map(([k,v])=>[k,JSON.stringify(v)]))},leave(){accountStore65=null}};

/* R32 web only: retire legacy invisible motion pauses once, preserve all other preferences. */
const webMotionKeys32=['heroPausedR4','discoveryPaused101',...['stories121Rail','logoRailR4','home134Lowest','home134Newest','home134Install','home134Makkah','home134Madina','home134Features','home134Majlis'].map(id=>'glide130Paused_'+id)];
for(const k of webMotionKeys32)webStore.setItem(k,'false');
const webMotionMedia108=matchMedia('(prefers-reduced-motion: reduce)'),webMotionEvents108=new EventTarget(),webMotionKey108='motionPreference108';
const webMotionModes108=['auto','on','off'];let webMotionChoice108=webStore.getItem(webMotionKey108);if(!webMotionModes108.includes(webMotionChoice108))webMotionChoice108='on';
function webMotionOS32(){return webMotionMedia108.matches}
function webMotionNative108(){return document.documentElement.classList.contains('safirNative43')}
function webMotionReduced32(){const simple=document.documentElement.classList.contains('simple79');return simple||(webMotionNative108()||webMotionChoice108==='auto'?webMotionOS32():webMotionChoice108==='off')}
function webMotionQuery108(){if(webMotionNative108())return webMotionMedia108;return {get matches(){return webMotionReduced32()},media:webMotionMedia108.media,addEventListener:(...a)=>webMotionEvents108.addEventListener(...a),removeEventListener:(...a)=>webMotionEvents108.removeEventListener(...a)}}
function webMotionPref108(){return webMotionChoice108}
const webMotionCSS108=new WeakMap();let webMotionLast108=null,webMotionCSSForced108=false;
function webMotionRefreshCSS108(){if(webMotionNative108())return;const effective=webMotionReduced32(),raw=webMotionOS32(),forced=effective!==raw;if(!forced&&!webMotionCSSForced108)return;webMotionCSSForced108=forced;
 const walk=rules=>{for(const r of rules||[]){if(r.media&&r.type===CSSRule.MEDIA_RULE){let original=webMotionCSS108.get(r);if(!original&&/\(prefers-reduced-motion\s*:\s*(?:reduce|no-preference)\)/i.test(r.media.mediaText)){original=r.media.mediaText;webMotionCSS108.set(r,original)}if(original){const next=forced?original.replace(/\(prefers-reduced-motion\s*:\s*(reduce|no-preference)\)/gi,(_,v)=>(v.toLowerCase()==='reduce')===effective?'(min-width: 0px)':'(max-width: 0px)'):original;if(r.media.mediaText!==next)try{r.media.mediaText=next}catch(_){}}}if(r.cssRules)walk(r.cssRules)}};
 // Only same-origin, document-owned CSS. Other media/accessibility conditions are untouched.
 for(const sheet of document.styleSheets){if(sheet.href){try{const u=new URL(sheet.href,location.href);if(u.origin!==location.origin||!u.pathname.startsWith('/umrah-catalogue/web-r1/'))continue}catch(_){continue}}try{walk(sheet.cssRules)}catch(_){}}
}
function webMotionNotify108(){const current=webMotionReduced32();webMotionRefreshCSS108();if(current!==webMotionLast108){webMotionLast108=current;webMotionEvents108.dispatchEvent(new Event('change'))}window.dispatchEvent(new CustomEvent('safir-motion-pref108'))}
function webMotionSet108(value){if(webMotionNative108()||!webMotionModes108.includes(value))return;webMotionChoice108=value;webStore.setItem(webMotionKey108,value);webMotionNotify108()}
function webMotionInstall108(){webMotionLast108=webMotionReduced32();if(webMotionNative108()){webMotionMedia108.addEventListener?.('change',webMotionNotify108);return}webMotionNotify108();webMotionMedia108.addEventListener?.('change',webMotionNotify108);window.addEventListener('safir-comfort79',webMotionNotify108);window.addEventListener('storage',e=>{if(e.key===WEB_PREFIX+webMotionKey108){const v=webStore.getItem(webMotionKey108);webMotionChoice108=webMotionModes108.includes(v)?v:'on';webMotionNotify108()}});let queued=false;const queue=()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;webMotionRefreshCSS108()})};new MutationObserver(queue).observe(document.head,{childList:true,subtree:true,characterData:true});new MutationObserver(()=>{if(webMotionReduced32()!==webMotionLast108)webMotionNotify108()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});document.addEventListener('load',e=>{if(e.target?.tagName==='LINK')queue()},true)}
function webMotionModal32(){return [...document.querySelectorAll('[aria-modal="true"]')].some(e=>!e.hidden&&e.getAttribute('aria-hidden')!=='true'&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden')}
function webMotionContentFocused32(el){const f=document.activeElement;return !!(f&&f!==el&&el.contains(f)&&!f.matches('[data-web-motion32]'))}

const WEB_PUBLIC_NUMBERS=new Set((window.SafirBusinessContacts168?.list||[]).map(c=>c.international));
const Device=Object.freeze({dial(n){if(WEB_PUBLIC_NUMBERS.has(n)&&window.SafirBusinessContacts168?.canDial(n))location.href='tel:'+n;else if(WEB_PUBLIC_NUMBERS.has(n))notice('انسخ الرقم واتصل به من تطبيق الهاتف.')},async copyPublicNumber(n){if(!WEB_PUBLIC_NUMBERS.has(n))return;try{await navigator.clipboard.writeText(n);notice('تم نسخ الرقم')}catch(e){const input=document.createElement('input');input.value=n;input.readOnly=true;document.getElementById('bookingOverlay112')?.querySelector('section')?.append(input);input.select();notice('حدد الرقم وانسخه يدويًا.')}},async share(text){const value=String(text||'');if(SAFIR_LIVE42&&navigator.userActivation?.isActive){if(!value||value.length>10000)return;try{location.assign(SAFIR_PATH42+'native-share?text='+encodeURIComponent(value))}catch(_){}return;}try{if(navigator.share){await navigator.share({text:value});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(value);notice('تم نسخ النص')}catch(e){const t=document.createElement('textarea');t.value=value;t.readOnly=true;document.getElementById('page').append(t);t.select();notice('حدد النص وانسخه يدويًا.')}}});window.Device=Device;
const viewLocal=false,local=()=>bundledFeed.offers;

/* R42: only public preference state, no native JavaScript bridge. */
const SAFIR_LIVE42=(navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40'),SAFIR_PATH42='/umrah-catalogue/web-r1/';
if(SAFIR_LIVE42)document.documentElement.classList.add('safirNative43');
webMotionInstall108();

function safirLocalTools42(){return SAFIR_LIVE42?'<section class="card shopHubFoot110"><a class="full" href="'+SAFIR_PATH42+'native-tools">أدوات التطبيق المحلية ←</a></section>':''}
if(SAFIR_LIVE42){(()=>{
 const MAX=131072,LIMIT=512,id=/^[A-Za-z0-9_-]{1,120}$/;
 const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const exact=(o,keys)=>!!o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===keys.length&&keys.every(k=>has(o,k));
 function ids(a){if(!Array.isArray(a)||a.length>LIMIT||a.some(x=>typeof x!=='string'||!id.test(x)))throw Error('IDs');return [...new Set(a)]}
 function parsed(k,def){const val=webStore.getItem(k);return val===null?def:JSON.parse(val)}
 function current(){const p=parsed('prefs09',{});return{fav:ids(parsed('fav',[])),liveCart:ids(parsed('liveCart',parsed('pair',[]))),prefs:{large:p.large===true,dark:p.dark===true}}}
 window.safirPublicExport42=()=>{try{return current()}catch(_){return null}};
 window.safirPublicImport42=(incoming,merge)=>{try{
 if(typeof merge!=='boolean')return false;
 if(typeof incoming==='string'){if(incoming.length>MAX)return false;incoming=JSON.parse(incoming)}
 if(!exact(incoming,['fav','liveCart','prefs'])||!exact(incoming.prefs,['large','dark'])||typeof incoming.prefs.large!=='boolean'||typeof incoming.prefs.dark!=='boolean'||JSON.stringify(incoming).length>MAX)return false;
 const next={fav:ids(incoming.fav),liveCart:ids(incoming.liveCart),prefs:incoming.prefs};
 if(typeof active!=='string'||active!=='home'||viewLocal||document.querySelector('dialog[open], [aria-modal="true"]')||document.activeElement?.matches('input,textarea,select,[contenteditable="true"]'))return false;
 const own=current();if(merge){next.fav=ids([...new Set([...own.fav,...next.fav])]);next.liveCart=ids([...new Set([...own.liveCart,...next.liveCart])]);if(next.liveCart.length>4&&next.liveCart.some(x=>!own.liveCart.includes(x))){notice('دمج النسخ هيزوّد برامج المقارنة عن 4. قلّل اختيارات المقارنة الأول، أو استعد النسخة بالكامل بدل الدمج.');return false}next.prefs={large:own.prefs.large||next.prefs.large,dark:own.prefs.dark||next.prefs.dark}}
 const vals={fav:next.fav,liveCart:next.liveCart,pair:next.liveCart,prefs09:{...parsed('prefs09',{}),...next.prefs}};
 const prior=Object.fromEntries(Object.keys(vals).map(k=>[k,webStore.getItem(k)]));
 try{for(const [k,v] of Object.entries(vals)){const raw=JSON.stringify(v);webStore.setItem(k,raw);if(localStorage.getItem(WEB_PREFIX+k)!==raw)throw Error('write')}}catch(_){for(const[k,v]of Object.entries(prior)){try{if(v===null){localStorage.removeItem(WEB_PREFIX+k);webMemory.delete(k)}else webStore.setItem(k,v)}catch(_){}}return false}
 fav.splice(0,fav.length,...next.fav);pair.splice(0,pair.length,...next.liveCart);Object.assign(prefs,next.prefs);applyPrefs();render();return true;
 }catch(_){return false}};
})()}
