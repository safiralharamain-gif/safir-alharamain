/* Silky finite motion: batched reads, one observer, no snapping active entrances. */
(()=>{'use strict';
const mq=window.matchMedia?.('(prefers-reduced-motion: reduce)'),can=()=>!mq?.matches&&!document.hidden&&typeof Element.prototype.animate==='function';
const seen=new WeakSet(),observed=new WeakSet(),running=new Set(),effects=new Set(),pending=new Set(),opened=new WeakSet();let io,frame=0,serial=0;
const ease='cubic-bezier(.22,.72,.22,1)';
function animate(el,frames,opts={}){if(!can()||!el?.isConnected)return null;try{let a=el.animate(frames,{duration:720,easing:ease,fill:'backwards',...opts});running.add(a);a.finished.then(()=>running.delete(a),()=>running.delete(a));return a}catch(_){return null}}
function cancel(){for(let a of running)try{a.cancel()}catch(_){}running.clear();for(let n of effects)n.remove();effects.clear()}
mq?.addEventListener?.('change',()=>{if(mq.matches)cancel();else register(document.body)});document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();else register(document.body)});
function reveal(e,delay=0){if(seen.has(e)||!e.isConnected)return;seen.add(e);if(!can()||window.flowRoute128&&e.closest('#page'))return;
 const i=serial++,tag=e.matches('.shopTrip110')?'card':e.matches('.statsR4')?'facts':e.matches('.stories121Tile,.discoverCard101,.logoTileR4')?'tile':e.matches('#heroR4,.heroR4,.appHero123')?'hero':'section';
 let sign=i%2===0?-1:1,from=tag==='hero'?'translateY(22px) scale(.98)':tag==='tile'?'translateY(13px) scale(.94)':tag==='card'?'translate('+sign*30+'px,18px) scale(.985)':tag==='facts'?'translateY(-18px)':i%3===0?'translateY(26px)':'translateX('+sign*30+'px)';
 e.dataset.motion125=tag;animate(e,[{opacity:.55,transform:from},{opacity:1,transform:'none'}],{duration:tag==='hero'?840:tag==='card'?800:720,delay});
 let facts=e.matches('.statsR4')?[...e.querySelectorAll('b')]:tag==='card'?[...e.querySelectorAll('.program106amount')]:e.matches('.shopResultsHead110')?[...e.querySelectorAll('small')]:tag==='tile'?[...e.querySelectorAll('small')]:[];
 facts.forEach((n,j)=>{n.dataset.fact125='1';animate(n,[{opacity:.55,transform:'translateY(17px) scale(.96)'},{opacity:1,transform:'none'}],{duration:700,delay:delay+55+j*45})});
}
const targets='#heroR4,.heroR4,.quickR4,.statsR4,.stories121Band,.stories121Tile,.logoBandR4,.shopSearch110,.shopChips110,.shopResultsHead110,.shopTrip110,.discover101,.discoverCard101,.appTools124,.advEntry117,.webSidebarR2,.firmRow,#page>.top,#page>section.card,#page>.card,#page>.rate,#page>.service,#page>details';
const modalSelector='.bookingSheet112,.filterSheet121,.stories121Dialog,.artDialog119';
function register(root){if(!root||root.nodeType!==1)return;if(root.matches('.motion125Effect'))return;let list=[];if(root.matches(targets+','+modalSelector))list.push(root);list.push(...root.querySelectorAll(targets+','+modalSelector));for(let x of list)if(!seen.has(x)&&!observed.has(x))pending.add(x);if(pending.size&&!frame)frame=requestAnimationFrame(flush)}
function flush(){frame=0;if(!can()){pending.clear();return}
 let nodes=[...pending].filter(e=>e.isConnected&&!seen.has(e)&&!observed.has(e));pending.clear();if(!nodes.length)return;
 // Read geometry in one batch before any animations or other writes. Do not query every node on scroll.
 const v=document.getElementById('viewport')?.getBoundingClientRect(),top=Math.max(0,v?.top||0),bottom=Math.min(innerHeight,v?.bottom||innerHeight);
 const measured=nodes.map(e=>[e,e.getBoundingClientRect()]);let order=0;
 for(let [e,r] of measured){observed.add(e);
  if(e.matches(modalSelector)){seen.add(e);let shell=e.closest('#bookingOverlay112,#artworkOverlay119,#stories121Overlay,.filterSheet121')||e.parentElement;if(!opened.has(shell)){opened.add(shell);animate(e,[{opacity:.72,transform:'translateY(20px) scale(.99)'},{opacity:1,transform:'none'}],{duration:560});}else if(e.matches('.stories121Dialog')){let stage=e.querySelector('.stories121Stage');if(stage)animate(stage,[{opacity:.76,transform:'translateX(9px)'},{opacity:1,transform:'none'}],{duration:460});}continue}
  let shown=r.width>0&&r.height>0&&r.bottom>top&&r.top<bottom&&r.right>0&&r.left<innerWidth;
  if(shown)reveal(e,Math.min(order++,5)*40);else io?.observe(e)
 }}
function particle(x,y,kind){const e=document.createElement('span');e.className='motion125Effect '+kind;e.setAttribute('aria-hidden','true');e.style.left=x+'px';e.style.top=y+'px';document.body.append(e);effects.add(e);return e}
function remove(e){e.remove();effects.delete(e)}
function ripple(x,y){if(!can())return;let e=particle(x,y,'motion125Ripple');let a=animate(e,[{transform:'translate(-50%,-50%) scale(.22)',opacity:.8},{transform:'translate(-50%,-50%) scale(1.6)',opacity:0}],{duration:620,easing:'cubic-bezier(.18,.6,.24,1)'});if(a)a.finished.then(()=>remove(e),()=>remove(e));else remove(e)}
function fly(origin,heart,added){if(!can()||!origin?.width)return;let target=[...document.querySelectorAll('#nav button, .webHeaderR2 button')].find(b=>new RegExp(heart?'fav':'compare').test(b.getAttribute('onclick')||''));if(!target)return;let t=target.getBoundingClientRect(),x=origin.left+origin.width/2,y=origin.top+origin.height/2,dx=t.left+t.width/2-x,dy=t.top+t.height/2-y;if(t.bottom<0||t.top>innerHeight||t.width<1)return;
 if(!added){animate(target,[{transform:'scale(1)'},{transform:'scale(.94)',offset:.42},{transform:'none'}],{duration:460});return}
 for(let j=0;j<5;j++){let e=particle(x,y,'motion125Star');e.textContent=j===0?(heart?'♥':'✓'):'✦';let a=animate(e,[{opacity:0,transform:'translate(-50%,-50%) scale(.4)'},{opacity:1,transform:'translate(calc(-50% + '+(dx*.34+(j-2)*14)+'px),calc(-50% + '+(dy*.24-26-j*4)+'px)) scale('+(j===0?1:.45)+')',offset:.34},{opacity:.65,transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.22)',offset:.91},{opacity:0,transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.12)'}],{duration:900+j*14,delay:j*12,easing:'cubic-bezier(.24,.45,.28,1)'});if(a)a.finished.then(()=>{remove(e);if(j===0&&can()&&target.isConnected)animate(target,[{transform:'scale(1)'},{transform:'scale(1.12)',offset:.48},{transform:'none'}],{duration:460})},()=>remove(e));else remove(e)}
}
function install(){if(window.motion125Installed)return;window.motion125Installed=true;
 if(typeof IntersectionObserver==='function')io=new IntersectionObserver(entries=>{let i=0;for(let e of entries)if(e.isIntersecting){reveal(e.target,Math.min(i++,3)*35);io.unobserve(e.target)}},{threshold:.06});
 const mo=new MutationObserver(records=>{for(let r of records)for(let n of r.addedNodes)if(n.nodeType===1&&!n.matches('.motion125Effect'))register(n)});mo.observe(document.body,{childList:true,subtree:true});
 document.addEventListener('click',ev=>{let b=ev.target.closest?.('button:not(:disabled),a.primary,[role=button]');if(!b||!can())return;let r=b.getBoundingClientRect();if(r.width<1||r.height<1)return;let x=ev.detail?ev.clientX:r.left+r.width/2,y=ev.detail?ev.clientY:r.top+r.height/2;
 // No finish() snap: accelerate an active entrance from its current progress, while keeping input immediate.
 for(let a of running)if(a.effect?.target?.contains?.(b)&&a.playState==='running')try{a.updatePlaybackRate(1.35)}catch(_){}ripple(x,y);
 },true);
 const base=window.toggleState121;if(typeof base==='function'){if(typeof window.compareFlight124==='function')window.compareFlight124=()=>{};window.toggleState121=function(id,heart){let list=heart?fav:pair,was=list.includes(id),origin=document.activeElement?.getBoundingClientRect();let ret=base.apply(this,arguments),now=(heart?fav:pair).includes(id);if(was!==now){fly(origin,!!heart,now);let toast=document.getElementById('toast');if(toast&&toast.textContent)animate(toast,[{opacity:.5,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:560})}return ret}}
 const priceBase=window.priceMotion121;if(typeof priceBase==='function')window.priceMotion121=function(changed){if(!changed)return priceBase.apply(this,arguments);if(!can())return;const values=[...document.querySelectorAll('.program106amount')].map(e=>[e,e.getBoundingClientRect()]);values.forEach(([e,r],i)=>{if(r.bottom>0&&r.top<innerHeight&&r.width>0&&/\d|[٠-٩]/.test(e.textContent))animate(e,[{opacity:.65,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:580,delay:Math.min(i,3)*25})})};
 register(document.body)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install()
})();
