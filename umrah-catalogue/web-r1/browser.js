const WEB_PREFIX='safir-umrah-web-r1:',webMemory=new Map();
const webStore={getItem(k){try{return window.localStorage.getItem(WEB_PREFIX+k)??webMemory.get(k)??null}catch(e){return webMemory.get(k)??null}},setItem(k,v){webMemory.set(k,String(v));try{window.localStorage.setItem(WEB_PREFIX+k,String(v))}catch(e){}}};
/* R32 web only: retire legacy invisible motion pauses once, preserve all other preferences. */
const webMotionKeys32=['heroPausedR4','discoveryPaused101',...['stories121Rail','logoRailR4','home134Lowest','home134Newest','home134Install','home134Makkah','home134Madina','home134Features','home134Majlis'].map(id=>'glide130Paused_'+id)];
if(webStore.getItem('webMotionMigration32')!=='1'){for(const k of webMotionKeys32)webStore.setItem(k,'false');webStore.setItem('webMotionMigration32','1')}
function webMotionOS32(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
function webMotionReduced32(){return webMotionOS32()&&webStore.getItem('webMotionAllowReduced32')!=='true'}
function webMotionModal32(){return [...document.querySelectorAll('[aria-modal="true"]')].some(e=>!e.hidden&&e.getAttribute('aria-hidden')!=='true'&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden')}
function webMotionContentFocused32(el){const f=document.activeElement;return !!(f&&f!==el&&el.contains(f)&&!f.matches('[data-web-motion32]'))}

const WEB_PUBLIC_NUMBERS=new Set(['+201150337383','+201155011636']);
const Device=Object.freeze({dial(n){if(WEB_PUBLIC_NUMBERS.has(n))location.href='tel:'+n},async copyPublicNumber(n){if(!WEB_PUBLIC_NUMBERS.has(n))return;try{await navigator.clipboard.writeText(n);notice('تم نسخ الرقم')}catch(e){const input=document.createElement('input');input.value=n;input.readOnly=true;document.getElementById('bookingOverlay112')?.querySelector('section')?.append(input);input.select();notice('حدد الرقم وانسخه يدويًا.')}},async share(text){const value=String(text||'');try{if(navigator.share){await navigator.share({text:value});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(value);notice('تم نسخ النص')}catch(e){const t=document.createElement('textarea');t.value=value;t.readOnly=true;document.getElementById('page').append(t);t.select();notice('حدد النص وانسخه يدويًا.')}}});window.Device=Device;
const viewLocal=false,local=()=>bundledFeed.offers;
