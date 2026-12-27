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
