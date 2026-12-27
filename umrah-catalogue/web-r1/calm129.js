// Calm horizontal rail motion. Actual touch/keyboard interaction always wins.
(()=>{'use strict';
const mq=window.matchMedia?.('(prefers-reduced-motion: reduce)'),jobs=new Map(),originals=new WeakMap(),settles=new Map();
function clearSettle(el){let t=settles.get(el);if(t)clearTimeout(t);settles.delete(el)}
function restore(el){clearSettle(el);let s=originals.get(el);if(!s)return;el.style.scrollSnapType=s.snap;el.style.scrollBehavior=s.behavior;originals.delete(el)}
function stop(el,restoreSnap=false){clearSettle(el);let job=jobs.get(el);if(job){cancelAnimationFrame(job.frame);jobs.delete(el)}if(restoreSnap)restore(el)}
function rail(e){return e.target.closest?.('#discoverRail101,#stories121Rail,#logoRailR4')}
function settle(el){if(!originals.has(el)||jobs.has(el))return;clearSettle(el);settles.set(el,setTimeout(()=>{settles.delete(el);if(!jobs.has(el))restore(el)},200))}
function interrupt(e){let el=rail(e);if(el){stop(el,false);if(e.type==='wheel'||e.type==='keydown')settle(el)}}
document.addEventListener('pointerdown',interrupt,{passive:true,capture:true});document.addEventListener('touchstart',interrupt,{passive:true,capture:true});document.addEventListener('wheel',interrupt,{passive:true,capture:true});document.addEventListener('keydown',interrupt,true);
for(let event of ['pointerup','pointercancel','touchend','touchcancel','keyup'])document.addEventListener(event,e=>{let el=rail(e);if(el&&!jobs.has(el))settle(el)},{passive:true,capture:true});
document.addEventListener('scroll',e=>{let el=e.target;if(settles.has(el))settle(el)},true);
function clearAll(){for(let el of new Set([...jobs.keys(),...settles.keys()]))stop(el,true)}
mq?.addEventListener?.('change',()=>{if(mq.matches)clearAll()});document.addEventListener('visibilitychange',()=>{if(document.hidden)clearAll()});
window.calmStop129=(el)=>{if(el){stop(el,false);let s=originals.get(el);if(s)el.style.scrollBehavior=s.behavior;/* Keep snap temporarily off at a fractional offset so explicit pause is exact. The next manual gesture/arrow restores it after settling. */}};
window.calmRail129=(el,delta)=>{
 if(!el?.isConnected||!Number.isFinite(delta))return;
 if(mq?.matches){stop(el,true);el.scrollBy({left:delta,behavior:'auto'});return}
 stop(el,false);if(!originals.has(el))originals.set(el,{snap:el.style.scrollSnapType,behavior:el.style.scrollBehavior});
 const rtl=getComputedStyle(el).direction==='rtl',rr=el.getBoundingClientRect(),start=el.scrollLeft,extent=Math.max(0,el.scrollWidth-el.clientWidth),clamp=x=>rtl?Math.max(-extent,Math.min(0,x)):Math.max(0,Math.min(extent,x));
 let target=clamp(start+delta);
 // Align to actual child card snap positions so restoring snap never leaps at the end.
 if(el.children.length){const points=[0,rtl?-extent:extent];for(let c of el.children){let r=c.getBoundingClientRect();points.push(clamp(start+(rtl?r.right-rr.right:r.left-rr.left)))}target=points.reduce((a,x)=>Math.abs(x-target)<Math.abs(a-target)?x:a,target===0?0:points[0])}
 if(Math.abs(target-start)<1){restore(el);return}
 el.style.scrollSnapType='none';el.style.scrollBehavior='auto';let begin=null,job={frame:0};jobs.set(el,job);
 function tick(t){if(jobs.get(el)!==job)return;if(!el.isConnected||mq?.matches||document.hidden){stop(el,true);return}if(begin===null)begin=t;let p=Math.min(1,(t-begin)/760),ease=.5-.5*Math.cos(Math.PI*p);el.scrollLeft=start+(target-start)*ease;if(p<1)job.frame=requestAnimationFrame(tick);else{el.scrollLeft=target;jobs.delete(el);restore(el)}}
 job.frame=requestAnimationFrame(tick)
};
})();
// Continuous, reversible glide of real catalogue cards. No clones, synthetic prices, or network.
(()=>{
'use strict';
if(window.glide130Installed)return;window.glide130Installed=true;
const mq=matchMedia('(prefers-reduced-motion: reduce)'),hover=matchMedia('(hover: hover)'),sel='#stories121Rail,#discoverRail101,#logoRailR4',states=new Map(),held=new Map(),paused={};
let frame=0,timer=0,scanPending=false,blocked=false;
const prefs=id=>{if(!(id in paused)){try{paused[id]=!!read('glide130Paused_'+id,false)}catch(_){paused[id]=false}}return paused[id]};
const savePause=(id,v)=>{paused[id]=v;try{save('glide130Paused_'+id,v)}catch(_){}};
const pauseGlobal=()=>typeof heroPausedR4!=='undefined'&&heroPausedR4;
const pauseLocal=s=>s.el.id==='discoverRail101'?typeof discoveryPaused101!=='undefined'&&discoveryPaused101:prefs(s.el.id);
function kick(){if(frame||timer||document.hidden||mq.matches)return;frame=requestAnimationFrame(tick)}
function later(){if(!frame&&!timer&&!document.hidden&&!mq.matches)timer=setTimeout(()=>{timer=0;kick()},160)}
function wake(){if(timer){clearTimeout(timer);timer=0}kick()}
function releaseStyle(s){if(s.snap===null)return;s.el.style.scrollSnapType=s.snap;s.el.style.scrollBehavior=s.behavior;s.snap=null}
function freeze(s,delay=3200){s.ready=Math.max(s.ready,performance.now()+delay);s.last=0;s.speed=0;s.pos=null;wake()}
function controls(s){
 const el=s.el;if(el.id==='discoverRail101'){s.button=document.getElementById('pauseDiscover119');return}
 const section=el.closest('section'),head=section?.querySelector('.stories121Title,.logoHeadR4');if(!head)return;
 let b=head.querySelector('button[data-glide130]');if(!b){b=document.createElement('button');b.type='button';b.dataset.glide130=el.id;b.style.cssText='min-width:44px;min-height:44px;flex:none;padding:4px 8px;margin-inline-start:auto';head.insertBefore(b,head.lastElementChild);b.addEventListener('click',()=>{savePause(el.id,!prefs(el.id));freeze(s,450);syncButton(s);wake()})}s.button=b
}
function syncButton(s){const b=s.button;if(!b)return;let local=pauseLocal(s);if(s.el.id!=='discoverRail101'){const label=pauseGlobal()?'الحركة العامة متوقفة':local?'تشغيل الحركة':'إيقاف الحركة';if(b.textContent!==(local?'▶':'Ⅱ'))b.textContent=local?'▶':'Ⅱ';b.setAttribute('aria-label',label);b.setAttribute('title',label);b.setAttribute('aria-pressed',String(local))}b.disabled=mq.matches||pauseGlobal();if(s.el.id==='discoverRail101')b.setAttribute('title',pauseGlobal()?'الحركة العامة متوقفة':'إيقاف أو تشغيل الحركة')}
const observer=new IntersectionObserver(items=>{for(const x of items){let s=states.get(x.target);if(!s)continue;s.visible=x.isIntersecting&&x.intersectionRatio>.1;if(s.visible)freeze(s,350);else {s.last=0;s.speed=0;s.pos=null}}wake()},{threshold:[0,.12,.5]});
function motionSettings132(){
 if(typeof hero132SyncMotion==='function')hero132SyncMotion();
 if(!['more','settings09'].includes(active))return;const page=document.getElementById('page');if(!page)return;
 let card=page.querySelector('#motionSetting132');if(!card){card=document.createElement('section');card.id='motionSetting132';card.className='card';card.innerHTML='<h3>الحركة التلقائية</h3><p>الصور والشرائط تتحرك تلقائيًا عند تشغيل الحركة. إعداد تقليل الحركة في جهازك له الأولوية.</p><button type="button" id="motionToggle132" class="full"></button><button type="button" id="motionResume132" class="full">تشغيل كل الشرائط</button>';page.prepend(card);card.querySelector('#motionToggle132').onclick=()=>{pauseHeroR4();motionSettings132()};card.querySelector('#motionResume132').onclick=()=>{hero132ResumeAll();motionSettings132()}}
 const btn=card.querySelector('#motionToggle132'),label=heroPausedR4?'تشغيل الحركة التلقائية':'إيقاف الحركة التلقائية';if(btn.textContent!==label)btn.textContent=label;btn.setAttribute('aria-pressed',String(!heroPausedR4));card.querySelector('#motionResume132').hidden=!hero132IsPaused()
}
window.glide132ResumeAll=()=>{for(const id of ['stories121Rail','logoRailR4'])savePause(id,false);if(discoveryPaused101)toggleDiscover101();for(const s of states.values()){freeze(s,350);syncButton(s)}motionSettings132()};
function scan(){scanPending=false;motionSettings132();blocked=!!document.querySelector('[aria-modal="true"]:not([hidden])');for(const [el,s]of states){if(!el.isConnected){observer.unobserve(el);states.delete(el)}}for(const el of document.querySelectorAll(sel)){let s=states.get(el);if(!s){s={el,visible:false,ready:performance.now()+350,last:0,pos:null,speed:0,dir:1,snap:null,behavior:'',rtl:getComputedStyle(el).direction==='rtl'};states.set(el,s);observer.observe(el);controls(s);syncButton(s)}}wake()}
function queue(){if(!scanPending){scanPending=true;requestAnimationFrame(scan)}}
function tick(t){frame=0;let moved=false;
 for(const s of states.values()){
 const el=s.el;if(!el.isConnected)continue;
 if(blocked||document.hidden||mq.matches||pauseGlobal()||pauseLocal(s)||!s.visible||t<s.ready||[...held.values()].includes(el)||el.contains(document.activeElement)||(hover.matches&&el.matches(':hover'))){s.last=0;s.speed=0;s.pos=null;continue}
 const extent=el.scrollWidth-el.clientWidth;if(extent<4)continue;
 if(s.snap===null){s.snap=el.style.scrollSnapType;s.behavior=el.style.scrollBehavior}
 if(el.style.scrollSnapType!=='none')el.style.scrollSnapType='none';if(el.style.scrollBehavior!=='auto')el.style.scrollBehavior='auto';
 const actual=Math.max(0,Math.min(extent,(s.rtl?-1:1)*el.scrollLeft));
 if(s.pos===null||Math.abs(s.pos-actual)>2.5)s.pos=actual;
 if(!s.last){s.last=t;moved=true;continue}
 const dt=Math.min(.06,Math.max(0,(t-s.last)/1000));s.last=t;
 let remain=s.dir>0?extent-s.pos:s.pos;
 if(remain<.65){s.dir*=-1;s.speed=0;remain=s.dir>0?extent-s.pos:s.pos}
 const speed=Math.min(el.id==='discoverRail101'?30:39,Math.max(6,Math.sqrt(2*55*remain)));
 s.speed=Math.min(speed,s.speed+95*dt);s.pos=Math.max(0,Math.min(extent,s.pos+s.dir*s.speed*dt));el.scrollLeft=(s.rtl?-1:1)*s.pos;moved=true
 }
 if(moved)kick();else later()
}
function stateFor(e){const el=e.target.closest?.(sel);return el&&states.get(el)}
document.addEventListener('pointerdown',e=>{const s=stateFor(e);if(s){held.set(e.pointerId,s.el);freeze(s)}},{passive:true,capture:true});
for(const type of ['pointerup','pointercancel'])document.addEventListener(type,e=>{const el=held.get(e.pointerId);held.delete(e.pointerId);const s=states.get(el);if(s)freeze(s)},{passive:true,capture:true});
for(const type of ['wheel','keydown','focusin','focusout','scroll'])document.addEventListener(type,e=>{const s=stateFor(e);if(s&&type!=='scroll')freeze(s)},{passive:true,capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);if(timer)clearTimeout(timer);frame=timer=0}else{for(const s of states.values())freeze(s,350)}});
mq.addEventListener?.('change',()=>{if(mq.matches){if(frame)cancelAnimationFrame(frame);if(timer)clearTimeout(timer);frame=timer=0;for(const s of states.values()){releaseStyle(s);syncButton(s)}}else{for(const s of states.values()){syncButton(s);freeze(s,350)}}});
const prevRail=window.calmRail129,prevStop=window.calmStop129;
window.calmStop129=function(el){const s=states.get(el);if(s)freeze(s,450);return prevStop?.apply(this,arguments)};
window.calmRail129=function(el,delta){const s=states.get(el);if(s)freeze(s,4200);return prevRail?.apply(this,arguments)};
const oldStep=window.stepDiscover101;if(oldStep)window.stepDiscover101=function(delta,manual=false){if(!manual)return;const el=document.getElementById('discoverRail101');if(el){const cards=[...el.querySelectorAll('.discoverCard101')],edge=el.getBoundingClientRect().right;if(cards.length)discoveryIndex101=cards.reduce((a,c,i)=>Math.abs(c.getBoundingClientRect().right-edge)<Math.abs(cards[a].getBoundingClientRect().right-edge)?i:a,0)}return oldStep.apply(this,arguments)};
const oldToggle=window.toggleDiscover101;if(oldToggle)window.toggleDiscover101=function(){const out=oldToggle.apply(this,arguments),s=states.get(document.getElementById('discoverRail101'));if(s){freeze(s,450);syncButton(s)}return out};
const oldHeroPause=window.pauseHeroR4;if(oldHeroPause)window.pauseHeroR4=function(){const out=oldHeroPause.apply(this,arguments);for(const s of states.values()){freeze(s,350);syncButton(s)}return out};
const start=()=>{scan();new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});window.addEventListener('resize',queue,{passive:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
