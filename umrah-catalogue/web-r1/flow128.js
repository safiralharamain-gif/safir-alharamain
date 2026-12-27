/* Fluid synchronous route continuity. Old visuals are inert local DOM ghosts, no network or route delay. */
(()=>{'use strict';
const mq=window.matchMedia?.('(prefers-reduced-motion: reduce)'),can=()=>!mq?.matches&&!document.hidden&&typeof Element.prototype.animate==='function';
const publicRoutes=new Set('welcome home companies firm more guides phase2Travel academy118 travel103 matcher settings09 recent09 catalog100 borg102 leavePage102 doorPage102 paymentPage102 hiddenPage102 umrah hajj verify faq summary filter compare fav details calc archive108 season108 advisor117Page market117Page explorer118Page majlis106Main'.split(' '));
const ease='cubic-bezier(.24,.72,.22,1)';let transition=null,backIntent=false,seq=0,lastCard=null,lastAt=0;const exits=new Set();
function state(){return typeof active==='string'?active:''}
function remove(t){if(!t)return;for(let a of t.animations)try{a.cancel()}catch(_){}for(let n of t.nodes)n.remove();if(transition===t){transition=null;window.flowRoute128=false}}
function stop(){remove(transition);for(let n of exits)n.remove();exits.clear()}
mq?.addEventListener?.('change',()=>{if(mq.matches)stop()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()},true);
function anim(t,node,frames,options){if(!node?.isConnected||!can())return null;try{let a=node.animate(frames,{duration:600,easing:ease,fill:'none',...options});t.animations.push(a);return a}catch(e){return null}}
function viewportBox(page){let pr=page.getBoundingClientRect(),v=document.getElementById('viewport')?.getBoundingClientRect(),l=Math.max(0,pr.left,v?.left??0),r=Math.min(innerWidth,pr.right,v?.right??innerWidth),top=Math.max(0,pr.top,v?.top??0),bottom=Math.min(innerHeight,pr.bottom,v?.bottom??innerHeight);return {l,r,top,bottom,w:r-l,h:bottom-top}}
const intersects=(r,b)=>r.width>0&&r.height>0&&r.right>b.l&&r.left<b.r&&r.bottom>b.top&&r.top<b.bottom;
function safeClone(node,allowForm=false){
 if(node.querySelectorAll('*').length>220)return null;const copy=node.cloneNode(true);let originalImages=[...node.querySelectorAll('img')],clonedImages=[...copy.querySelectorAll('img')];clonedImages.forEach((n,i)=>{let src=originalImages[i];if(!src?.complete||!src.naturalWidth){n.removeAttribute('src');n.removeAttribute('srcset');n.hidden=true;return}let r=src.getBoundingClientRect(),w=Math.min(360,Math.max(1,Math.round(r.width))),h=Math.min(480,Math.max(1,Math.round(r.height))),cv=document.createElement('canvas');cv.dataset.flowImage128='1';cv.width=w;cv.height=h;cv.style.width=r.width+'px';cv.style.height=r.height+'px';cv.style.borderRadius=getComputedStyle(src).borderRadius;cv.style.maxWidth='100%';try{let ctx=cv.getContext('2d'),q=Math.min(w/src.naturalWidth,h/src.naturalHeight),iw=src.naturalWidth*q,ih=src.naturalHeight*q;ctx.drawImage(src,(w-iw)/2,(h-ih)/2,iw,ih);n.replaceWith(cv)}catch(_){n.removeAttribute('src');n.hidden=true}});if(allowForm){let src=node.querySelectorAll('input,select,textarea'),dst=copy.querySelectorAll('input,select,textarea');src.forEach((e,i)=>{if(dst[i]&&e.type!=='password'){dst[i].value=e.value;dst[i].checked=e.checked}})}
 for(let n of [copy,...copy.querySelectorAll('*')]){
  if((/^(SCRIPT|IFRAME|VIDEO|AUDIO|OBJECT|EMBED)$/.test(n.tagName)||n.tagName==='CANVAS'&&!n.dataset.flowImage128)||(!allowForm&&/^(INPUT|TEXTAREA|SELECT|FORM)$/.test(n.tagName))||n.matches?.('input[type=password]')){if(n===copy)return null;n.remove();continue}
  for(let a of [...n.attributes||[]]){if(/^on/i.test(a.name)||['id','name','href','tabindex','autofocus','aria-live','role','aria-labelledby','aria-controls','action','method','formaction'].includes(a.name))n.removeAttribute(a.name)}
  if(n.tagName==='IMG'){let src=n.getAttribute('src')||'';n.removeAttribute('srcset');n.removeAttribute('loading');if(!/^[a-zA-Z0-9._-]+$/.test(src)){n.removeAttribute('src');n.hidden=true}}
 }
 copy.setAttribute('aria-hidden','true');return copy
}
function snapshot(t,page,box){
 if(box.w<50||box.h<50)return null;
 let layer=document.createElement('div');layer.className='flowGhost128 '+(document.body.classList.contains('shopHome110')?'shopHome110':'');layer.setAttribute('aria-hidden','true');layer.inert=true;
 Object.assign(layer.style,{left:box.l+'px',top:box.top+'px',width:box.w+'px',height:box.h+'px'});
 // Read visible blocks first. Large catalogue wrappers are traversed only to visible individual cards.
 let blocks=[],budget=10,remaining=360;
 function visit(el,depth){if(!el||budget<=0||!el.isConnected||el.matches('script,style'))return;let r=el.getBoundingClientRect();if(!intersects(r,box))return;
 if(depth<3&&(el.matches('#results,.shopGrid110,.webGridR2,.webResultsR2')||r.height>box.h*1.5&&el.childElementCount>3)){for(let child of el.children)visit(child,depth+1);return}
 if(el.querySelector('form,textarea,input[type=password]'))return;
 blocks.push([el,r]);budget--;
 }
 for(let n of page.children)visit(n,0);
 for(let [el,r] of blocks){let cost=el.querySelectorAll('*').length;if(cost>remaining)continue;remaining-=cost;let clone=safeClone(el);if(!clone)continue;let wrap=document.createElement('div');wrap.className='flowBlock128';Object.assign(wrap.style,{left:r.left-box.l+'px',top:r.top-box.top+'px',width:r.width+'px',height:r.height+'px'});clone.style.margin='0';clone.style.width='100%';clone.style.minWidth='0';clone.style.maxWidth='100%';clone.style.boxSizing='border-box';clone.style.transform='none';clone.style.animation='none';wrap.append(clone);layer.append(wrap)}
 if(!layer.childElementCount)return null;
 document.body.append(layer);t.nodes.push(layer);return layer
}
function selectedRect(){let el=document.querySelector('#nav button.sel,#nav button[aria-current=page]');return el?.getBoundingClientRect()||null}
function marker(t,old){if(!old?.width)return;let n=selectedRect();if(!n||!n.width||Math.abs(n.left-old.left)<2)return;let el=document.createElement('div');el.className='flowNav128';el.setAttribute('aria-hidden','true');Object.assign(el.style,{left:n.left+8+'px',top:n.bottom-5+'px',width:Math.max(12,n.width-16)+'px'});document.body.append(el);t.nodes.push(el);let a=anim(t,el,[{transform:'translateX('+(old.left-n.left)+'px) scaleX(.85)',opacity:.85},{transform:'none',opacity:1}],{duration:620});a?.finished.then(()=>el.remove(),()=>el.remove())}
function sharedPiece(t,from,id){if(!from||!id)return;let prev=document.activeElement?.closest?.('.shopTrip110')||(performance.now()-lastAt<800?lastCard:null),art=prev?.querySelector('.shopArtwork110');if(!art)return;let r=art.getBoundingClientRect();if(r.width<40||r.height<40||r.bottom<=0||r.top>=innerHeight)return;let clone=safeClone(art);if(!clone)return;let n=document.createElement('div');n.className='flowShared128';n.inert=true;n.setAttribute('aria-hidden','true');Object.assign(n.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});clone.style.width='100%';clone.style.margin='0';n.append(clone);document.body.append(n);t.nodes.push(n);return {n,r}}
function finishShared(t,shared){if(!shared)return;let to=document.querySelector('#page .programCard106.offerVisual,#page .shopArtwork110,#page .program106poster'),r=to?.getBoundingClientRect();if(!r||r.width<40||r.height<40||r.bottom<=0||r.top>=innerHeight){shared.n.remove();return}
 let old=shared.r,dx=r.left-old.left,dy=r.top-old.top,sx=r.width/old.width,sy=r.height/old.height;
 // Only use plausible shared geometry; fallback route crossfade safely.
 if(sx<.5||sx>2||sy<.5||sy>2){shared.n.remove();return}
 let a=anim(t,shared.n,[{transform:'translate(0,0) scale(1,1)',opacity:.92},{transform:'translate('+dx+'px,'+dy+'px) scale('+sx+','+sy+')',opacity:0}],{duration:630});
 a?.finished.then(()=>shared.n.remove(),()=>shared.n.remove())
}
function install(){if(window.flow128Installed)return;window.flow128Installed=true;
 document.addEventListener('pointerdown',e=>{lastCard=e.target.closest?.('.shopTrip110')||null;lastAt=performance.now()},{passive:true,capture:true});const go0=window.go,back0=window.goBack;if(typeof go0!=='function')return;
 window.go=function(t,id){
  const from=state(),oldDetail=typeof detail==='string'?detail:'',page=document.getElementById('page');
  if(!can()||!page||(typeof viewLocal!=='undefined'&&viewLocal)||!publicRoutes.has(from)||!publicRoutes.has(t)||t==='filter'||(from===t&&!(t==='details'&&id!==oldDetail))){stop();return go0.apply(this,arguments)}
  stop();let q={id:++seq,nodes:[],animations:[]},box=viewportBox(page),oldNav=selectedRect();transition=q;window.flowRoute128=true;
  let ghost=snapshot(q,page,box),shared=t==='details'?sharedPiece(q,from,id):null,d=backIntent?-1:1;
  let result;try{result=go0.apply(this,arguments)}catch(e){remove(q);throw e}
  if(state()===from&&(t!=='details'||(typeof detail==='string'&&detail===oldDetail))){remove(q);return result}
  // DOM route already changed synchronously. Ghost is decorative only; actual new controls immediately usable.
  let newPage=document.getElementById('page');
  if(ghost)anim(q,ghost,[{opacity:.86,transform:'none'},{opacity:.22,transform:'translateX('+(-d*12)+'px)',offset:.52},{opacity:0,transform:'translateX('+(-d*20)+'px) scale(.99)'}],{duration:550});
  anim(q,newPage,[{opacity:.84,transform:'translateX('+(d*18)+'px)'},{opacity:1,transform:'none'}],{duration:700});
  marker(q,oldNav);finishShared(q,shared);
  setTimeout(()=>{if(transition===q)remove(q)},760);return result
 };
 if(typeof back0==='function')window.goBack=function(){backIntent=true;try{return back0.apply(this,arguments)}finally{backIntent=false}};
 // Filter close: existing close runs immediately; leave only a visual non-interactive shell when possible.
 const close0=window.closeFilter121;if(typeof close0==='function')window.closeFilter121=function(){let d=document.querySelector('.filterSheet121[open]');if(!can()||!d||(typeof viewLocal!=='undefined'&&viewLocal))return close0.apply(this,arguments);let r=d.getBoundingClientRect(),clone=safeClone(d,true);if(!clone)return close0.apply(this,arguments);let n=document.createElement('div');n.className='flowFilterExit128';n.inert=true;n.setAttribute('aria-hidden','true');Object.assign(n.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});clone.removeAttribute('open');clone.style.display='block';clone.style.position='static';clone.style.width='100%';clone.style.height='100%';clone.style.margin='0';clone.style.maxHeight='none';n.append(clone);document.body.append(n);exits.add(n);let result=close0.apply(this,arguments);if(!result){n.remove();exits.delete(n);return result}let a=n.animate([{opacity:.85,transform:'none'},{opacity:0,transform:'translateY(37px)'}],{duration:560,easing:ease});const done=()=>{n.remove();exits.delete(n)};a.finished.then(done,done);setTimeout(done,630);return result};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install()
})();
