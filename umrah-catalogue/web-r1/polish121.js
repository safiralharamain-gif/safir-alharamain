// Session-only intro and navigation enhancement, no programme/storage changes.
function polishInstall121(){
 const viewport=$('viewport'),web=!!document.querySelector('.webHeaderR2'),positions=new Map();
 const key=()=>active==='details'?'details:'+detail:active==='firm'?'firm:'+chosenFirm:active;
 const position=()=>web?window.scrollY:viewport.scrollTop;
 const restore=n=>{if(web)window.scrollTo(0,n);else viewport.scrollTop=n};
 const baseGo=window.go,baseBack=window.goBack;
 window.go=function(t,id){closeCompareLimit156(false);const before=key();if(['details','firm'].includes(t))positions.set(before,position());return baseGo.apply(this,arguments)};
 window.goBack=function(){if(closeCompareLimit156()||closeStories121()||closeFilter121())return true;const before=key(),result=baseBack.apply(this,arguments),after=key();if(before!==after&&positions.has(after)){const n=positions.get(after);positions.delete(after);requestAnimationFrame(()=>{if(key()===after)restore(n)})}return result};
 const observe=()=>{const p=$('cp103-detail');if(active==='details'&&p&&!p.parentElement.matches('.reviewFold121')){let d=document.createElement('details');d.className='reviewFold121';let s=document.createElement('summary');s.textContent='مراجعة ونصائح إضافية قبل الحجز';p.before(d);d.append(s,p)}};
 if(typeof MutationObserver==='function'){const mo=new MutationObserver(observe);mo.observe($('page'),{childList:true,subtree:true})}observe();
 // A brief decorative brand flourish; no progress spinner and no block on interaction.
 if(!motionReduced119()&&!document.hidden){try{if(sessionStorage.getItem('safirBrand121'))return;sessionStorage.setItem('safirBrand121','1')}catch(e){return}
 const n=document.createElement('div');n.className='brandFlash121';n.setAttribute('aria-hidden','true');n.innerHTML='<img src="logowide.png" alt=""><i></i>';document.body.append(n);let remove=()=>n.remove();setTimeout(remove,740);document.addEventListener('pointerdown',remove,{once:true,capture:true});document.addEventListener('keydown',remove,{once:true,capture:true})
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',polishInstall121,{once:true});else polishInstall121();

