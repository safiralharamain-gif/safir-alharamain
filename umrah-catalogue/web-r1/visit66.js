/* R77: existing anonymous session counter, opt-in only. No public count or read requests. */
(()=>{
 'use strict';
 const endpoint='https://safir-visit-counter.safiralharamain.workers.dev/v1/visits';
 const ROOT='/umrah-catalogue/web-r1/', CONSENT='safir-visit-consent77', SESSION='safir_visit_session_v1', COUNTED='safir_visit_counted_v1';
 const excluded=/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'')||navigator.webdriver||new URLSearchParams(location.search).has('qa');
 const valid=x=>x?.enabled===true&&Number.isFinite(x.expires)&&x.expires>Date.now();
 function allowed(){try{return valid(JSON.parse(localStorage.getItem(CONSENT)||'null'))}catch(_){return false}}
 function settings(){
  const checkbox=document.getElementById('visitConsent77'),note=document.getElementById('visitConsentStatus77');
  if(!checkbox)return;
  checkbox.checked=allowed();if(excluded){checkbox.disabled=true;if(note)note.textContent='فتح التطبيق أو وضع الاختبار لا يُحتسب كزيارة للموقع.';return}
  checkbox.addEventListener('change',()=>{
   try{
    if(checkbox.checked)localStorage.setItem(CONSENT,JSON.stringify({enabled:true,expires:Date.now()+180*86400000}));
    else localStorage.removeItem(CONSENT);
    checkbox.checked=allowed();
    // Revocation removes only the random session token; preserve counted marker to avoid recounting.
    if(!checkbox.checked)try{sessionStorage.removeItem(SESSION);sessionStorage.removeItem('safir-attribution130:session')}catch(_){}
    if(note)note.textContent=checkbox.checked?'تم حفظ موافقتك. يمكنك إلغاؤها في أي وقت.':'تم إيقاف تسجيل الجلسات الجديدة من جهازك.';
   }catch(_){checkbox.checked=allowed();if(note)note.textContent='تعذر حفظ الاختيار على هذا الجهاز؛ لن نحتسب الزيارة دون موافقة محفوظة.'}
  });
 }
 async function start(){
  const legacy=document.getElementById('safirVisitCounter66');if(legacy)legacy.hidden=true;
  if(location.origin!=='https://safiralharamain.com')return;
  if(location.pathname===ROOT+'services/privacy.html'){settings();return}
  if(location.pathname!==ROOT&&location.pathname!==ROOT+'index.html')return;
  if(excluded||!allowed())return;
  let id;
  try{
   if(sessionStorage.getItem(COUNTED)==='yes')return;
   id=sessionStorage.getItem(SESSION);
   if(!/^[0-9a-f]{32}$/.test(id||'')){
    id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
    sessionStorage.setItem(SESSION,id);
   }
  }catch(_){return}
  if(!allowed())return;
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),4500);
  try{
   const r=await fetch(endpoint,{method:'POST',body:id,headers:{'Content-Type':'text/plain'},credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal});
   if(!r.ok)return;
   const data=await r.json();
   if(data?.ok===true&&data.metric==='sessions_since_launch'&&Number.isSafeInteger(data.visits)&&data.visits>=0)sessionStorage.setItem(COUNTED,'yes');
  }catch(_){}finally{clearTimeout(timeout)}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
