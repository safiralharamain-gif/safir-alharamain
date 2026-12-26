/* Premium finite motion: no data edits, no network, no extra persistent preferences. */
(()=>{'use strict';
const mq=window.matchMedia?.('(prefers-reduced-motion: reduce)'),can=()=>!mq?.matches&&!document.hidden&&typeof Element.prototype.animate==='function';
const seen=new WeakSet(),running=new Set(),effects=new Set();let io,queued=false,serial=0;
function animate(el,frames,opts={}){if(!can()||!el?.isConnected)return null;try{let a=el.animate(frames,{duration:520,easing:'cubic-bezier(.2,.8,.2,1)',fill:'none',...opts});running.add(a);a.finished.then(()=>running.delete(a),()=>running.delete(a));return a}catch(_){return null}}
function cancel(){for(let a of running)try{a.cancel()}catch(_){}running.clear();for(let n of effects)n.remove();effects.clear()}
mq?.addEventListener?.('change',()=>{if(mq.matches)cancel();else queue()});document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();else queue()});
function visible(e){let r=e.getBoundingClientRect();return e.isConnected&&r.height>0&&r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth}
function reveal(e,delay=0){if(seen.has(e)||!visible(e))return;seen.add(e);if(!can())return;
 const i=serial++,tag=e.matches('.shopTrip110')?'card':e.matches('.statsR4')?'facts':e.matches('.stories121Tile,.discoverCard101,.logoTileR4')?'tile':e.matches('#heroR4,.heroR4,.appHero123')?'hero':'section';
 let sign=i%2===0?-1:1,from=tag==='hero'?'translateY(32px) scale(.965)':tag==='tile'?'translateY(26px) scale(.78)':tag==='card'?'translate('+sign*38+'px,28px) scale(.965)':tag==='facts'?'translateY(-28px)':i%3===0?'translateY(35px)':'translateX('+sign*38+'px)';
 e.dataset.motion125=tag;animate(e,[{opacity:.28,transform:from},{opacity:1,transform:'translate(0,0) scale(1.014)',offset:.76},{opacity:1,transform:'none'}],{duration:tag==='hero'?780:tag==='card'?720:610,delay});
 let facts=e.matches('.statsR4')?[...e.querySelectorAll('b')]:tag==='card'?[...e.querySelectorAll('.program106amount')]:e.matches('.shopResultsHead110')?[...e.querySelectorAll('small')]:tag==='tile'?[...e.querySelectorAll('small')]:[];
 facts.forEach((n,j)=>{n.dataset.fact125='1';animate(n,[{opacity:.35,transform:'translateY(28px) scale(.87)'},{opacity:1,transform:'translateY(-4px) scale(1.10)',offset:.65},{opacity:1,transform:'none'}],{duration:600,delay:delay+100+j*85});});
}
const targets='#heroR4,.heroR4,.quickR4,.statsR4,.stories121Band,.stories121Tile,.logoBandR4,.shopSearch110,.shopChips110,.shopResultsHead110,.shopTrip110,.discover101,.discoverCard101,.appTools124,.advEntry117,.webSidebarR2,.firmRow,#page>.top,#page>section.card,#page>.card,#page>.rate,#page>.service,#page>details,.bookingSheet112,.filterSheet121,.stories121Dialog,.artDialog119';
function scan(){queued=false;if(!can())return;let n=0;for(let e of document.querySelectorAll(targets)){if(seen.has(e))continue;
 // Don't double-transform nested blocks/tiles while their parent is entering. Cards remain individual.
 if(e.matches('.stories121Tile,.discoverCard101,.logoTileR4')&&e.closest('.stories121Band,.discover101,.logoBandR4')&&!seen.has(e.closest('.stories121Band,.discover101,.logoBandR4'))){io?.observe(e);continue}
 if(visible(e)){reveal(e,Math.min(n++,7)*75);io?.unobserve(e)}else io?.observe(e)
 }}
function queue(){if(!queued){queued=true;requestAnimationFrame(scan)}}
function particle(x,y,kind){const e=document.createElement('span');e.className='motion125Effect '+kind;e.setAttribute('aria-hidden','true');e.style.left=x+'px';e.style.top=y+'px';document.body.append(e);effects.add(e);return e}
function remove(e){e.remove();effects.delete(e)}
function ripple(x,y){if(!can())return;let e=particle(x,y,'motion125Ripple');let a=animate(e,[{transform:'translate(-50%,-50%) scale(.15)',opacity:.9},{transform:'translate(-50%,-50%) scale(1.7)',opacity:0}],{duration:430,easing:'ease-out'});if(a)a.finished.then(()=>remove(e),()=>remove(e));else remove(e)}
function fly(origin,heart,added){if(!can()||!origin?.width)return;let target=[...document.querySelectorAll('#nav button, .webHeaderR2 button')].find(b=>new RegExp(heart?'fav':'compare').test(b.getAttribute('onclick')||''));if(!target)return;let t=target.getBoundingClientRect(),x=origin.left+origin.width/2,y=origin.top+origin.height/2,dx=t.left+t.width/2-x,dy=t.top+t.height/2-y;if(!visible(target))return;
 if(!added){animate(target,[{transform:'scale(1)'},{transform:'scale(.87)'},{transform:'scale(1.12)'},{transform:'none'}],{duration:420});return}
 for(let j=0;j<5;j++){let e=particle(x,y,'motion125Star');e.textContent=j===0?(heart?'♥':'✓'):'✦';let a=animate(e,[{opacity:0,transform:'translate(-50%,-50%) scale(.3)'},{opacity:1,transform:'translate(calc(-50% + '+(dx*.38+(j-2)*19)+'px),calc(-50% + '+(dy*.18-34-j*5)+'px)) scale('+(j===0?1.15:.5)+')',offset:.35},{opacity:.85,transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.3)',offset:.85},{opacity:0,transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.1)'}],{duration:650+j*25,delay:j*18});if(a)a.finished.then(()=>remove(e),()=>remove(e));else remove(e)}
 setTimeout(()=>{if(can()&&target.isConnected)animate(target,[{transform:'scale(1)'},{transform:'scale(1.2)'},{transform:'scale(.96)'},{transform:'none'}],{duration:400})},650)
}
function install(){if(window.motion125Installed)return;window.motion125Installed=true;
 if(typeof IntersectionObserver==='function')io=new IntersectionObserver(entries=>{let i=0;for(let e of entries)if(e.isIntersecting&&visible(e.target)){reveal(e.target,Math.min(i++,5)*65);io.unobserve(e.target)}},{threshold:.07});
 const mo=new MutationObserver(queue);mo.observe(document.body,{childList:true,subtree:true});
 document.addEventListener('click',ev=>{let b=ev.target.closest?.('button:not(:disabled),a.primary,[role=button]');if(!b||!can()||!visible(b))return;let r=b.getBoundingClientRect(),x=ev.detail?ev.clientX:r.left+r.width/2,y=ev.detail?ev.clientY:r.top+r.height/2;
 // Finish entrance animation touching the control, so tap geometry is stable.
 for(let a of running)if(a.effect?.target?.contains?.(b))try{a.finish()}catch(_){}ripple(x,y);
 },true);
 const base=window.toggleState121;if(typeof base==='function'){if(typeof window.compareFlight124==='function')window.compareFlight124=()=>{};window.toggleState121=function(id,heart){let list=heart?fav:pair,was=list.includes(id),origin=document.activeElement?.getBoundingClientRect();let ret=base.apply(this,arguments),now=(heart?fav:pair).includes(id);if(was!==now){fly(origin,!!heart,now);let toast=document.getElementById('toast');if(toast&&toast.textContent)animate(toast,[{opacity:0,transform:'translateY(15px) scale(.95)'},{opacity:1,transform:'translateY(-2px) scale(1.03)',offset:.72},{opacity:1,transform:'none'}],{duration:450})}return ret}}
 // Room selection animates the real price text, never temporary invented digits.
 const priceBase=window.priceMotion121;if(typeof priceBase==='function')window.priceMotion121=function(changed){if(!changed)return priceBase.apply(this,arguments);if(!can())return;document.querySelectorAll('.program106amount').forEach((e,i)=>{if(visible(e)&&/\d|[٠-٩]/.test(e.textContent))animate(e,[{opacity:.2,transform:'translateY(16px) scale(.94)'},{opacity:1,transform:'translateY(-3px) scale(1.08)',offset:.68},{opacity:1,transform:'none'}],{duration:520,delay:Math.min(i,4)*40})})};
 queue()
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install()
})();
