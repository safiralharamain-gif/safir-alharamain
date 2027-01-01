(()=>{'use strict';
const d=document,root=d.documentElement;root.classList.add('safirHomeV1');
const desktop=matchMedia('(min-width:1100px)');
const icons={umrah:'<rect x="4" y="6" width="16" height="14" rx="1"/><path d="M4 10h16M12 6v14"/>',hajj:'<path d="M4 20V9l8-5 8 5v11H4zm5 0v-5h6v5"/>',travel:'<rect x="4" y="4" width="16" height="14" rx="3"/><path d="M4 12h16M7 18v2m10-2v2M8 15h.01m8 0h.01"/>',hotels:'<path d="M3 20V5h8v15m0-12h10v12M2 20h20M6 8h2m-2 4h2m6 0h4m-4 4h4"/>',flights:'<path d="m22 2-5 20-5-8-8-5 18-7zM12 14l10-12"/>',transport:'<path d="m4 10 2-5h12l2 5v9H4v-9Zm0 0h16M7 19v2m10-2v2M7 14h.01m10 0h.01"/>',visa:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',store:'<path d="M4 7h16l1 14H3L4 7Zm5 0V5a3 3 0 0 1 6 0v2"/>'};
const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>';
const specs=[['section=programs','umrah','العمرة'],['hajj.html','hajj','الحج'],['travel.html','travel','الرحلات الداخلية'],['hotels.html','hotels','الفنادق'],['flights.html','flights','الطيران'],['transport.html','transport','النقل'],['visa.html','visa','التأشيرات'],['store.html','store','المتجر']];
function services(){const rail=d.querySelector('#serviceStrip139 .service139Rail');if(!rail||rail.dataset.v1)return;rail.dataset.v1='1';const all=[...rail.querySelectorAll(':scope > a:not([aria-hidden="true"])')],chosen=[];for(const [part,k,label] of specs){const a=all.find(n=>n.getAttribute('href').includes(part));if(a){chosen.push(a);a.querySelector('span').innerHTML=svg(k);a.querySelector('b').textContent=label;rail.append(a)}}const det=d.createElement('details');det.className='v1OtherServices';det.innerHTML='<summary>باقي الخدمات والأدلة</summary><nav class="v1ExtrasRail" aria-label="باقي الخدمات"></nav>';for(const a of all.filter(a=>!chosen.includes(a)))det.lastChild.append(a);const tail=d.createElement('div');tail.className='v1ServicesTail255';const countdown=d.createElement('div');countdown.className='v1Ramadan255';countdown.innerHTML='<span aria-hidden="true">☾</span><strong data-safir-ramadan205 hidden></strong><small>الموعد المتوقع حسب الرؤية</small>';try{const n=p47Calendar(new Date()).ramadan;if(Number.isInteger(n)&&n>=0){const val=countdown.querySelector('strong');val.hidden=false;val.textContent=n===0?'رمضان متوقع اليوم · حسب الرؤية':'رمضان متوقع بعد '+n.toLocaleString('ar-EG')+' يوم · حسب الرؤية'}}catch(_){}const stream=d.createElement('a');stream.className='v1HaramLive255';stream.href='services/video.html';stream.innerHTML='<span aria-hidden="true">'+svg('hajj')+'</span><b>بث الحرم</b><small>شاهد البث الرسمي</small>';tail.append(det,countdown,stream);rail.after(tail);}
let appearanceHost=null;
function header(){const inner=d.querySelector('.webHeaderInnerR2'),nav=inner?.querySelector('.webPrimary37');if(!nav)return;const actual=inner.querySelector('.webContactR2');if(actual&&desktop.matches&&actual.parentNode!==inner)inner.append(actual);if(!inner.querySelector('.webContactR2,.v1Contact')){const contact=d.createElement('button');contact.type='button';contact.className='v1Contact';contact.textContent='تواصل معنا';contact.addEventListener('click',()=>openBooking112());inner.append(contact)}let menu=nav.querySelector('#v1HeaderMenu');if(!menu){menu=d.createElement('details');menu.id='v1HeaderMenu';menu.innerHTML='<summary aria-label="القائمة الرئيسية"><span aria-hidden="true">☰</span> القائمة</summary><div class="v1HeaderTray"></div>';nav.append(menu);menu.addEventListener('click',e=>{if(e.target.closest('a,button')&&!e.target.closest('.nav205Caret'))menu.open=false});}
 const tray=menu.lastChild;if(actual&&!desktop.matches&&actual.parentNode!==tray)tray.append(actual);const download=inner.querySelector('.entryDownload231');if(download&&download.parentNode!==tray)tray.append(download);const all=[...nav.children,...tray.children].filter(n=>n!==menu&&!n.matches('.v1HeaderAppearance'));const moving=all.filter(n=>n!==actual&&!n.matches('.talbiyahSetting234')&&n.matches('.nav205Parent,.nav205Mobile,button,a'));let main=0;
 for(const n of moving){const show=desktop.matches&&main<3&&!n.matches('.nav205Mobile,.entryDownload231');if(show)main++;const dest=show?nav:tray;if(n.parentNode!==dest){if(show)nav.insertBefore(n,menu);else tray.append(n)}}
 const appearance=appearanceHost||d.querySelector('.appearanceHead122');if(appearance){appearanceHost=appearance;appearance.classList.add('v1HeaderAppearance');appearance.classList.remove('v1HomeControlRow');appearance.setAttribute('aria-label','المظهر والتنبيهات');if(appearance.parentNode!==inner)inner.append(appearance);const bell=d.getElementById('safirBell206');if(bell&&bell.parentNode!==appearance)appearance.append(bell)}

}
function dock(){const vp=d.querySelector('#viewport'),footer=vp?.querySelector(':scope > .webFooterR2');if(!footer)return;let area=d.getElementById('v1HomeDock');if(!area){area=d.createElement('div');area.id='v1HomeDock';area.innerHTML='<details id="v1AssistiveDock"><summary>أدواتك اليومية والتفضيلات</summary><div></div></details><section class="v1AccountPanel" aria-label="الحساب والتطبيق"></section>';footer.before(area)}
 const helper=area.querySelector('#v1AssistiveDock > div'),account=area.querySelector('.v1AccountPanel');const ayah=d.querySelector('.ayah49'),head=d.querySelector('.webHeaderR2');if(ayah&&head&&ayah.nextElementSibling!==head)head.before(ayah);
 for(const q of ['#safirUtility143','#safir-selection-nav-190']){const n=d.querySelector(q);if(n&&n!==helper&&!helper.contains(n))helper.append(n)}
 const personal=d.querySelector('.personal63');if(personal&&!account.contains(personal))account.append(personal);const rail=d.getElementById('safirEntryRail206');if(rail&&!rail.closest('.entryBar231')&&!account.contains(rail))account.append(rail);const status=d.getElementById('control81-status');if(status&&status.parentNode!==vp)vp.insertBefore(status,vp.querySelector('#page'));
}
function shelves(){const shelf=d.querySelector('#home134Shelf');if(!shelf||shelf.dataset.v1)return;shelf.dataset.v1='1';const sections=[...shelf.querySelectorAll(':scope > section')];const hotels=sections.filter(s=>s.querySelector('.home134-hotel'));for(const s of hotels.reverse())shelf.prepend(s);}

// Entrance motion emulates the earlier alternating side entrances only on the existing V1 blocks.
// No hidden pre-state or persisted preferences: unsupported/paused/reduced clients see normal content.
const entranceSeen=new WeakSet(),entranceQueued=new WeakSet(),entranceRunning=new Set(),motionQ=typeof webMotionQuery108==='function'?webMotionQuery108():matchMedia('(prefers-reduced-motion:reduce)');
let entranceSerial=0;const entranceOnce=new Set();
const mayEnter=()=>!d.hidden&&!motionQ.matches&&!(typeof webMotionReduced32==='function'&&webMotionReduced32())&&typeof Element.prototype.animate==='function';
function cancelEntrance(){for(const a of entranceRunning)try{a.cancel()}catch(_){}entranceRunning.clear()}
function entranceKey(e){if(e.id)return e.id;if(e.matches('.homeV1Card'))return e.querySelector('.shopArtwork110')?.getAttribute('onclick')||'';if(e.matches('.home134-section'))return e.querySelector('.home134-rail')?.id||'';return e.classList[0]||''}
function enter(e,delay=0){if(entranceSeen.has(e)||!e.isConnected)return;entranceSeen.add(e);const key=entranceKey(e);if(key&&entranceOnce.has(key))return;if(key&&entranceOnce.size<600)entranceOnce.add(key);if(!mayEnter())return;const sign=entranceSerial++%2===0?1:-1,box=e.getBoundingClientRect(),distance=Math.min(16,Math.max(0,sign>0?innerWidth-box.right:box.left));try{const a=e.animate([{opacity:.94,transform:'translateX('+sign*distance+'px)'},{opacity:1,transform:'none'}],{duration:350,delay,easing:'cubic-bezier(.22,.72,.22,1)'});entranceRunning.add(a);a.finished.then(()=>entranceRunning.delete(a),()=>entranceRunning.delete(a));}catch(_){}}

const entranceIO=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{let i=0;for(const item of entries)if(item.isIntersecting){entranceIO.unobserve(item.target);enter(item.target,Math.min(i++,4)*35)}},{threshold:.08}):null;
function entrance(){if(!entranceIO)return;for(const e of d.querySelectorAll('#v1Opening,.webSearchWrapR2,#serviceStrip139,.v1HomeControlRow,.homeV1Card,.v1Assist,.v1Trust,.home134-section')){if(!entranceQueued.has(e)){entranceQueued.add(e);entranceIO.observe(e)}}}
motionQ.addEventListener?.('change',()=>{if(!mayEnter())cancelEntrance()});d.addEventListener('visibilitychange',()=>{if(d.hidden)cancelEntrance()});

// Successful selections are confirmed only after the original storage transaction succeeds.
// The message is in the selected card, never a floating obstruction, with the original action for undo.
let feedbackNode=null,feedbackTimer=0;
window.SafirV1Feedback216=function(change){
 if(typeof active!=='string'||active!=='home'||!change||typeof change.id!=='string')return false;
 const card=[...d.querySelectorAll('.homeV1Card')].find(n=>n.querySelector('.shopArtwork110')?.getAttribute('onclick')==="go('details','"+change.id+"')");
 const controls=card?.querySelector('.cardTools180');if(!controls)return false;
 if(feedbackNode){feedbackNode.remove();clearTimeout(feedbackTimer)}const toast=d.getElementById('toast');if(toast)toast.textContent='';
 const node=d.createElement('div');node.className='v1Feedback216';const msg=d.createElement('span');msg.setAttribute('role','status');msg.setAttribute('aria-live','polite');msg.textContent=change.text;
 node.append(msg);const actions=d.createElement('div');actions.className='v1FeedbackActions216';
 if(!change.heart&&!change.had){const open=d.createElement('button');open.type='button';open.textContent='قارن الآن';open.addEventListener('click',()=>go('compare'));actions.append(open)}
 // Ordinary add/remove can be undone using the original toggle. A replacement is atomic and must not
 // be falsely labelled reversible by a single toggle; leave the original compare action there.
 if(!change.replaced){
  const undo=d.createElement('button');undo.type='button';undo.textContent='تراجع';undo.disabled=true;
  const expected=change.next.join('|');undo.addEventListener('click',()=>{const actual=(change.heart?fav:pair);if(actual.join('|')!==expected){msg.textContent='تغيّرت اختياراتك، راجعها قبل التراجع.';undo.disabled=true;return}toggle(change.id,change.heart);});
  actions.append(undo);setTimeout(()=>{if(undo.isConnected)undo.disabled=false},360);
 }
 if(actions.childElementCount)node.append(actions);controls.after(node);feedbackNode=node;
 feedbackTimer=setTimeout(()=>{if(node.contains(d.activeElement))return;if(node.isConnected)node.remove();if(feedbackNode===node)feedbackNode=null},8000);
 return true
};

// One fixed-size feature phrase at a time. Stop out of view, while focused/hovered,
 // on explicit pause, background tabs, and all reduced-motion preferences.
 let featureHost=null,featureTimer=0,featureIndex=0,featurePaused=false,featureVisible=false,featureHover=false,featureFocus=false,featureObserver=null;
 const featureWords=['قارن البرامج','ابحث عن فندق','راجع الأسعار','احفظ اختياراتك'];
 const featureReduced=()=>motionQ.matches||typeof webMotionReduced32==='function'&&webMotionReduced32();
 function featureButton(){const btn=featureHost?.querySelector('.v1FeaturePause219');if(!btn)return;btn.hidden=featureReduced();btn.setAttribute('aria-pressed',String(featurePaused));const label=featurePaused?'استئناف تبديل كلمات المميزات':'إيقاف تبديل كلمات المميزات';btn.setAttribute('aria-label',label);btn.title=label;btn.firstElementChild.textContent=featurePaused?'▶':'Ⅱ'}
 function featureStop(){clearTimeout(featureTimer);featureTimer=0}
 function featureRun(){
  featureStop();featureButton();if(!featureHost?.isConnected||document.hidden||featureReduced()||!featureVisible||featurePaused||featureHover||featureFocus)return;
  featureTimer=setTimeout(()=>{
   if(!featureHost?.isConnected)return;
   const word=featureHost.querySelector('.v1FeatureWord219');if(!word)return;featureIndex=(featureIndex+1)%featureWords.length;word.textContent=featureWords[featureIndex];
   if(typeof word.animate==='function')try{word.animate([{opacity:.72,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'})}catch(_){}
   featureRun();
  },4500)
 }
 function featureCycle(){
  const next=d.querySelector('.v1FeatureCycle219');if(next===featureHost)return;featureStop();featureObserver?.disconnect();featureHost=next;featureHover=featureFocus=false;featureVisible=false;
  if(!next)return;const word=next.querySelector('.v1FeatureWord219'),button=next.querySelector('.v1FeaturePause219');if(!word||!button)return;word.textContent=featureWords[featureIndex];
  button.addEventListener('click',()=>{featurePaused=!featurePaused;featureRun()});
  next.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches){featureHover=true;featureRun()}});
  next.addEventListener('mouseleave',()=>{featureHover=false;featureRun()});
  next.addEventListener('focusin',()=>{featureFocus=true;featureRun()});
  next.addEventListener('focusout',e=>{if(!next.contains(e.relatedTarget)){featureFocus=false;featureRun()}});
  if(typeof IntersectionObserver==='function'){featureObserver=new IntersectionObserver(es=>{featureVisible=es.some(e=>e.isIntersecting);featureRun()},{threshold:.3});featureObserver.observe(next)}
  else featureVisible=true;
  featureRun();
 }
 motionQ.addEventListener?.('change',featureRun);d.addEventListener('visibilitychange',featureRun);
 let pending=false;function run(){pending=false;header();dock();services();shelves();entrance();featureCycle();}d.addEventListener('safir-first-layout257',run,{once:true});function queue(){if(!pending){pending=true;requestAnimationFrame(run)}}
d.addEventListener('keydown',e=>{const m=d.getElementById('v1HeaderMenu');if(m?.open&&e.key==='Escape'){e.stopPropagation();m.open=false;m.querySelector('summary').focus()}},true);d.addEventListener('pointerdown',e=>{const m=d.getElementById('v1HeaderMenu');if(m?.open&&!m.contains(e.target))m.open=false});desktop.addEventListener('change',queue);new MutationObserver(queue).observe(d.body,{childList:true,subtree:true});queue();
})();