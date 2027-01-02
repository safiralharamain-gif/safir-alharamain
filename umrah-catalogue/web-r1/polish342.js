/* R342: user-chosen readability, soft photo fog and anchored navigation. No catalogue changes. */
(()=>{'use strict';
const D=document,R=D.documentElement;R.classList.add('safirPolish342');
const Q=(s,p=D)=>p.querySelector(s),KEY='iconMotion342',media=matchMedia('(prefers-reduced-motion: reduce)');
let trustText=null,trustStrip=null,trustHost=null,queued=false,choice='auto';
try{choice=localStorage.getItem('safir-umrah-web-r1:'+KEY)||'auto'}catch(_){}
if(!['auto','on','off'].includes(choice))choice='auto';
function relocateTrust(){
 const host=Q('.safirTrust235');if(host)trustHost=host;
 if(!trustText)trustText=trustHost?.querySelector('.safirTrustText255')||null;
 const hero=Q('#page #v1Opening');
 if(trustText&&hero){
  if(!trustStrip){trustStrip=D.createElement('p');trustStrip.className='safirTrust342';trustStrip.setAttribute('aria-label','خدمة سفير المجانية')}
  if(!trustStrip.contains(trustText))trustStrip.append(trustText);
  if(hero.nextElementSibling!==trustStrip)hero.after(trustStrip);
  if(trustHost)trustHost.classList.add('safirTrustMoved342');
 }else if(trustHost&&trustText){
  if(!trustHost.contains(trustText))trustHost.prepend(trustText);
  trustStrip?.remove();trustHost.classList.remove('safirTrustMoved342');
 }
}
function placeTray(){
 const menu=Q('#v1HeaderMenu'),tray=menu?.querySelector(':scope>.v1HeaderTray'),anchor=menu?.querySelector(':scope>summary');
 if(!tray||!anchor||anchor.getBoundingClientRect().width===0)return;
 const r=anchor.getBoundingClientRect(),w=Math.min(310,innerWidth-16),left=Math.max(8,Math.min(innerWidth-w-8,(r.left+r.right-w)/2)),top=Math.max(8,Math.min(r.bottom+6,innerHeight-112));
 const values={left:left+'px',top:top+'px',width:w+'px','max-height':Math.max(98,innerHeight-top-10)+'px'};
 for(const [p,v] of Object.entries(values))if(tray.style.getPropertyValue(p)!==v)tray.style.setProperty(p,v,'important');
}
function motion(){
 const simple=R.classList.contains('simple79'),active=choice==='on'&&!simple?'on':choice==='off'||simple?'off':'auto';
 if(R.dataset.iconMotion342!==active)R.dataset.iconMotion342=active;
 const select=Q('#safirIconMotion342');if(select&&select.value!==choice)select.value=choice;
 const status=Q('#safirIconMotionNote342'),s=active==='off'?'حركة الأيقونات متوقفة.':choice==='on'?'الحركة الخفيفة للأيقونات شغّالة باختيارك.':media.matches?'بنحترم إعداد الجهاز: الحركة متوقفة.':'على حسب إعدادات جهازك.';
 if(status&&status.textContent!==s)status.textContent=s;
}
function preferences(){
 const panel=Q('#v1AssistiveDock > div');if(!panel)return;
 if(!Q('.safirIconMotionPanel342',panel)){
  const wrap=D.createElement('div');wrap.className='safirIconMotionPanel342';
  wrap.innerHTML='<label for="safirIconMotion342">حركة الأيقونات</label><select id="safirIconMotion342" aria-describedby="safirIconMotionNote342"><option value="auto">حسب إعداد الجهاز</option><option value="on">شغّل الحركة الخفيفة</option><option value="off">وقّف الحركة</option></select><small id="safirIconMotionNote342"></small>';
  wrap.querySelector('select').addEventListener('change',e=>{choice=e.target.value;try{localStorage.setItem('safir-umrah-web-r1:'+KEY,choice)}catch(_){}motion()});panel.append(wrap);
 }
 motion()
}
function paint(){queued=false;relocateTrust();placeTray();preferences();motion()}
function queue(){if(!queued){queued=true;requestAnimationFrame(paint)}}
D.addEventListener('click',e=>{if(e.target.closest('#v1HeaderMenu>summary'))placeTray()},true);
D.addEventListener('focusin',e=>{if(e.target.closest('#v1HeaderMenu>summary'))placeTray()},true);
D.addEventListener('toggle',e=>{if(e.target.id==='v1HeaderMenu')placeTray()},true);
D.addEventListener('scroll',()=>{if(Q('#v1HeaderMenu[open]'))placeTray()},{passive:true,capture:true});
addEventListener('resize',queue,{passive:true});media.addEventListener?.('change',motion);
addEventListener('storage',e=>{if(e.key==='safir-umrah-web-r1:'+KEY){choice=['auto','on','off'].includes(e.newValue)?e.newValue:'auto';motion()}});
new MutationObserver(queue).observe(D.body,{childList:true,subtree:true});
new MutationObserver(motion).observe(R,{attributes:true,attributeFilter:['class']});
paint();
})();
