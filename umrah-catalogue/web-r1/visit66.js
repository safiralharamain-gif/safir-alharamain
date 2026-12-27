(()=>{
 'use strict';
 const endpoint='https://safir-visit-counter.safiralharamain.workers.dev/v1/visits';
 const hide=el=>{if(el)el.hidden=true};
 async function start(){
  const el=document.getElementById('safirVisitCounter66'); if(!el)return;
  hide(el);
  if(location.origin!=='https://safiralharamain.com')return;
  const readOnly=/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'')||navigator.webdriver||new URLSearchParams(location.search).has('qa');
  if(!/^https:\/\/[a-z0-9.-]+\/v1\/visits$/.test(endpoint))return;
  let id;
  if(!readOnly)try{
   id=sessionStorage.getItem('safir_visit_session_v1');
   if(!/^[0-9a-f]{32}$/.test(id||'')){
    id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
    sessionStorage.setItem('safir_visit_session_v1',id);
   }
  }catch(_){return;}
  try{
   const doneKey='safir_visit_counted_v1';
   const counted=readOnly||sessionStorage.getItem(doneKey)==='yes';
   const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),4500);
   let response;
   try{response=await fetch(endpoint,{method:counted?'GET':'POST',...(counted?{}:{body:id,headers:{'Content-Type':'text/plain'}}),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal});}finally{clearTimeout(timeout)}
   if(!response.ok)return;
   const data=await response.json();
   if(data?.ok!==true||data.metric!=='sessions_since_launch'||!Number.isSafeInteger(data.visits)||data.visits<0)return;
   if(!readOnly)sessionStorage.setItem(doneKey,'yes');
   const count=el.querySelector('[data-visit-count]');if(!count)return;
   count.textContent=new Intl.NumberFormat('ar-EG').format(data.visits);
   el.hidden=false;
  }catch(_){hide(el)}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
