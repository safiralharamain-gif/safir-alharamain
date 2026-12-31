/* Progressive shared image transition for the existing program card action.
   Never replaces routing or Back; uses original click exactly once. */
(()=>{'use strict';
 const D=document,R=D.documentElement,W=window,mq=matchMedia('(prefers-reduced-motion: reduce)');
 let busy=false,replay=false;
 const moving=()=>!mq.matches&&!D.hidden&&!R.classList.contains('motionHidden119')&&!R.classList.contains('r24Quiet')&&!(typeof W.webMotionReduced32==='function'&&W.webMotionReduced32());
 const key=img=>{try{const u=new URL(img.getAttribute('src')||'',location.href);return u.origin===location.origin&&u.pathname.startsWith('/umrah-catalogue/web-r1/')?u.pathname:''}catch(_){return ''}};
 const rendered=img=>{const b=img.getBoundingClientRect();return !img.hidden&&b.width>8&&b.height>8&&getComputedStyle(img).visibility!=='hidden'};
 const shown=img=>{const b=img.getBoundingClientRect();return rendered(img)&&b.bottom>0&&b.top<innerHeight};
 const photo=img=>!!key(img)&&img.complete&&img.naturalWidth>0&&shown(img);
 D.addEventListener('click',e=>{
   if(replay||busy||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!moving()||typeof D.startViewTransition!=='function'||D.body.dataset.view==='details')return;
   const action=e.target.closest?.('.shopTrip110 .cardActions73 button[onclick],.shopTrip110 .shopArtwork110[onclick]');
   if(!action||e.target.closest('a,[data-hotel-photo-open115],[data-hotel-cover-open116]'))return;
   // Only the existing simple details action, no share/book/filter/etc or arbitrary handler.
   if(!/^go\('details','[A-Za-z0-9_-]{1,140}'\)$/.test(action.getAttribute('onclick')||''))return;
   const card=action.closest('.shopTrip110'),art=card?.querySelector('.shopArtwork110');if(!art)return;
   const pics=[...art.querySelectorAll('img')],clicked=e.target.closest('img'),src=clicked&&pics.includes(clicked)&&photo(clicked)?clicked:pics.find(photo);if(!src)return;
   const path=key(src),style=src.style.viewTransitionName;if(style&&style!=='none')return;
   // CSS uses a single fixed name scoped by the active root class; no duplicate image nodes.
   busy=true;R.classList.add('safirSharedCard223');src.style.viewTransitionName='safir-card-image223';
   let run=false,dest=null,destStyle='',destNamed=false,transition;
   const stop=()=>{if(!moving())transition?.skipTransition?.()};
   const original=()=>{if(run)return;run=true;replay=true;try{if(action.isConnected)action.click()}finally{replay=false}};
   const clear=()=>{src.style.viewTransitionName=style;if(destNamed)dest.style.viewTransitionName=destStyle;mq.removeEventListener?.('change',stop);D.removeEventListener('visibilitychange',stop);R.classList.remove('safirSharedCard223');busy=false};
   try{
     transition=D.startViewTransition(async()=>{original();if(D.body.dataset.view!=='details'||!moving()){transition?.skipTransition?.();return}
       const matches=[...D.querySelectorAll('#page img')].filter(img=>key(img)===path&&rendered(img));
       dest=matches[0];if(!dest){transition?.skipTransition?.();return}
       // Same original image only; if a later load changes to fallback, do not animate a false match.
       if(dest.decode)try{await Promise.race([dest.decode(),new Promise(resolve=>setTimeout(resolve,120))])}catch(_){}
       if(!dest.isConnected||key(dest)!==path||!rendered(dest)||!dest.complete||!dest.naturalWidth){transition?.skipTransition?.();return}
       destStyle=dest.style.viewTransitionName;if(destStyle&&destStyle!=='none'){transition?.skipTransition?.();return}
       dest.style.viewTransitionName='safir-card-image223';destNamed=true;
     });
   }catch(_){clear();return}
   // Once the platform accepted the transition, replay the original action exactly once inside its update.
   e.preventDefault();e.stopImmediatePropagation();
   transition.ready?.catch(()=>{});transition.updateCallbackDone?.catch(()=>{original()});transition.finished?.then(clear,()=>{original();clear()});
   mq.addEventListener?.('change',stop,{once:true});D.addEventListener('visibilitychange',stop,{once:true});
 },true);
})();
