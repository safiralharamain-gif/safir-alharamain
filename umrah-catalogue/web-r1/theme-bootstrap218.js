/* Safir R218: early preference bootstrap; no storage writes, no UI or animation until a user changes theme. */
(()=>{'use strict';
 const D=document,R=D.documentElement,ROOT='/umrah-catalogue/web-r1/',KEY='safir-umrah-web-r1:prefs09',scope=D.currentScript?.dataset.safirTheme;
 if(!location.pathname.startsWith(ROOT)||!['main','service','service-v1'].includes(scope)||window.SafirTheme218)return;
 const service=scope!=='main';let timer=0,ready=false,observer=null;
 const read=()=>{try{const p=JSON.parse(localStorage.getItem(KEY)||'{}');return p?.dark===true}catch(_){return false}};
 const reduced=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||(typeof webMotionReduced32==='function'&&webMotionReduced32())}catch(_){return true}};
 function setMode(dark){
  ready=true;
  R.dataset.safirTheme218=dark?'dark':'light';
  D.body?.classList.toggle('darkType',!!dark);
  if(service)R.classList.toggle('darkType',!!dark);
  observer?.disconnect();
 }
 function initial(){
  const dark=read();
  R.dataset.safirTheme218=dark?'dark':'light';
  if(service){R.classList.add('safirServiceTheme207');R.classList.toggle('darkType',dark);if(scope==='service-v1')R.classList.add('safirServiceV1')}
  if(D.body){D.body.classList.toggle('darkType',dark);observer?.disconnect();return true}
  return false
 }
 if(!initial()){
  observer=new MutationObserver(()=>{if(ready||initial())observer.disconnect()});
  observer.observe(R,{childList:true});
 }
 function run(change){
  if(typeof change!=='function')return;
  clearTimeout(timer);R.classList.remove('safirThemeSwitch218');
  if(reduced())return change();
  // Existing elements need their transition style applied before preferences change.
  // Only colour properties transition; motion, layout and existing handlers stay intact.
  R.classList.add('safirThemeSwitch218');getComputedStyle(R).transitionDuration;D.body?.getBoundingClientRect();
  try{return change()}finally{timer=setTimeout(()=>R.classList.remove('safirThemeSwitch218'),250)}
 }
 try{matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches){clearTimeout(timer);R.classList.remove('safirThemeSwitch218')}})}catch(_){}
 window.SafirTheme218=Object.freeze({setMode,run});
})();
