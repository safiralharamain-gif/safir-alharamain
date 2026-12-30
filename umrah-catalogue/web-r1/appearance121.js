/* Optional appearance only. Reuses prefs09.dark; never changes programme or customer data. */
(function(){
 'use strict';
 const key='appearance121Decoration', allowed=['plain','crescent','geometry'], fonts=['ابحث عن برنامج أو فندق أو شركة'];
 const reduce=typeof matchMedia==='function'?webMotionQuery108():null;
 let decor='plain',hintIndex=0,searchRef=null,scheduled=false;
 try{const saved=localStorage.getItem(key);if(allowed.includes(saved))decor=saved}catch(_){}
 const svg=(kind)=>{
  const paths={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',moon:'<path d="M20.6 15.9A8.8 8.8 0 0 1 8.1 3.4 9.1 9.1 0 1 0 20.6 15.9Z"/>',top:'<path d="M12 19V5m-6 6 6-6 6 6M5 3h14"/>',filter:'<path d="M4 6h16M7 12h10m-7 6h4"/><circle cx="8" cy="6" r="1.5" fill="currentColor"/><circle cx="15" cy="12" r="1.5" fill="currentColor"/>',back:'<path d="M4 12h15m-6-6 6 6-6 6"/>',ornament:'<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/><path d="m12 8 4 4-4 4-4-4Z"/>'};
  const node=document.createElementNS('http://www.w3.org/2000/svg','svg');
  node.setAttribute('viewBox','0 0 24 24');node.setAttribute('aria-hidden','true');node.setAttribute('focusable','false');node.classList.add('appearanceIcon121');node.setAttribute('fill','none');node.setAttribute('stroke','currentColor');node.setAttribute('stroke-width','1.8');node.setAttribute('stroke-linecap','round');node.setAttribute('stroke-linejoin','round');
  /* Static authored SVG paths only; never use content supplied from external sources. */
  const p=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+paths[kind]+'</svg>','image/svg+xml').documentElement;for(const child of [...p.children])node.append(document.importNode(child,true));
  return node
 };
 const e=(tag,id,cls)=>{const x=document.createElement(tag);if(id)x.id=id;if(cls)x.className=cls;return x};
 const viewport=()=>document.getElementById('viewport');
 const toolbar=e('section','appearanceToolbar121','appearanceToolbar121');toolbar.setAttribute('aria-label','خيارات مظهر التطبيق');toolbar.hidden=true;
 const toggle=e('button','appearanceMode121','appearanceMode121');toggle.type='button';toggle.setAttribute('aria-label','الوضع الليلي');toggle.setAttribute('aria-pressed','false');
 const deco=e('label',null,'appearanceDeco121');deco.append(svg('ornament'));const picker=e('select','appearanceDeco121');picker.setAttribute('aria-label','زخرفة اختيارية');[['plain','بلا زخرفة'],['crescent','لمسة الهلال'],['geometry','زخرفة هندسية']].forEach(([v,label])=>{let o=e('option');o.value=v;o.textContent=label;picker.append(o)});picker.value=decor;deco.append(picker);toolbar.append(deco);
 const top=e('button','appearanceTop121','appearanceTop121');top.type='button';top.hidden=true;top.setAttribute('aria-label','الرجوع لأعلى الصفحة');top.title='الرجوع لأعلى الصفحة';top.append(svg('top'));
 function isDark(){return typeof prefs==='object'&&!!prefs.dark}
 function sync(){
   scheduled=false;
   const dark=isDark();if(toggle.getAttribute('aria-pressed')!==String(dark)||!toggle.firstChild){toggle.setAttribute('aria-pressed',String(dark));toggle.replaceChildren(svg(dark?'sun':'moon'));toggle.setAttribute('aria-label',dark?'تفعيل الوضع الفاتح':'تفعيل الوضع الليلي');toggle.title=toggle.getAttribute('aria-label')}
   if(document.body.dataset.appearance121!==decor)document.body.dataset.appearance121=decor;
   picker.value=decor;
   if(active==='settings09'&&!toolbar.isConnected)document.getElementById('page').append(toolbar);toolbar.hidden=active!=='settings09';toggle.hidden=active==='welcome';
   const s=document.querySelector('.shopSearch110 input[type=search]');
   if(s!==searchRef){searchRef=s;hintIndex=0;if(s){s.dataset.appearanceOriginal121=s.placeholder||fonts[0]}}
   const f=document.querySelector('.shopSearch110 button[aria-label="فلاتر البحث"]');
   if(f&&!f.dataset.appearanceIcon121){f.dataset.appearanceIcon121='true';for(const n of f.childNodes)if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/^\s*☷\s*/,'');f.prepend(svg('filter'))}
   document.querySelectorAll('#page button[onclick="goBack()"]').forEach(b=>{if(!b.dataset.appearanceIcon121&&b.childElementCount===0&&b.textContent.trim()==='→ رجوع'){b.dataset.appearanceIcon121='true';b.replaceChildren(svg('back'),document.createTextNode(' رجوع'));b.classList.add('appearanceBack121')}});
   updateTop(false)
 }
 function queue(){if(scheduled)return;scheduled=true;(typeof requestAnimationFrame==='function'?requestAnimationFrame:setTimeout)(sync)}
 function restore(){const s=searchRef;if(s&&s.dataset.appearanceOriginal121){s.placeholder=s.dataset.appearanceOriginal121;s.classList.remove('appearanceHint121')}}
 function cycle(){
  if(fonts.length===1){restore();return}const s=searchRef;
  if(!s||!s.isConnected||document.hidden||webMotionReduced32()||reduce?.matches||document.activeElement===s||s.value!==''||s.composing121){restore();return}
  const r=s.getBoundingClientRect();if(!r.width||r.bottom<=0||r.top>=innerHeight)return;
  hintIndex=(hintIndex+1)%fonts.length;s.placeholder=fonts[hintIndex];s.classList.remove('appearanceHint121');s.classList.add('appearanceHint121')
 }
 let lastTopView188=null,lastTopRoot188=null,lastTopModal188=null;
 function updateTop(force=true){
  const modal=!!document.querySelector('[aria-modal="true"]'),view=typeof active==='undefined'?'':active,root=document.getElementById('page')?.firstElementChild;
  // Scroll/resize listeners still refresh directly. Text mutations and hero frames do
  // not repeatedly force a layout merely to compute unchanged back-to-top visibility.
  if(force===false&&view===lastTopView188&&root===lastTopRoot188&&modal===lastTopModal188)return;
  lastTopView188=view;lastTopRoot188=root;lastTopModal188=modal;
  const blocked=modal||['editor','filter','welcome'].includes(view),v=viewport(),scroll=blocked?0:(v?.scrollTop||document.scrollingElement?.scrollTop||0);
  const hidden=blocked||scroll<480;
  if(hidden!==top.hidden){if(hidden&&document.activeElement===top)focusHead();top.hidden=hidden}
 }
 function focusHead(){const h=viewport()?.querySelector('header h1')||document.querySelector('#page h1,#page h2');if(h){if(!h.hasAttribute('tabindex'))h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}
 toggle.addEventListener('click',()=>{if(typeof setting!=='function')return;try{setting('dark',!isDark())}catch(_){}sync()});
 picker.addEventListener('change',()=>{if(!allowed.includes(picker.value))return;const next=picker.value;try{localStorage.setItem(key,next);decor=next}catch(_){notice('تعذر حفظ المظهر')}sync()});
 top.addEventListener('click',()=>{const v=viewport();if(v){if(typeof v.scrollTo==='function')v.scrollTo({top:0,behavior:reduce?.matches?'auto':'smooth'});else v.scrollTop=0}if(document.scrollingElement&&document.scrollingElement!==v)window.scrollTo({top:0,behavior:reduce?.matches?'auto':'smooth'});focusHead()});
 function init(){
  if(document.getElementById(toolbar.id)||!viewport())return;
  const web=document.querySelector('.webHeaderInnerR2');if(web){const contact=web.querySelector('.webContactR2'),wrap=e('div',null,'appearanceHead122');contact.before(wrap);wrap.append(contact,toggle)}else viewport().querySelector('header')?.append(toggle);document.body.append(top);
  document.addEventListener('focusin',ev=>{if(ev.target===searchRef)restore()});
  document.addEventListener('input',ev=>{if(ev.target===searchRef)restore()});
  document.addEventListener('compositionstart',ev=>{if(ev.target===searchRef){searchRef.composing121=true;restore()}});
  document.addEventListener('compositionend',ev=>{if(ev.target===searchRef)searchRef.composing121=false});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)restore();else queue()});
  if(reduce?.addEventListener)reduce.addEventListener('change',()=>{if(reduce.matches)restore()});
  viewport().addEventListener('scroll',updateTop,{passive:true});window.addEventListener('scroll',updateTop,{passive:true});window.addEventListener('resize',updateTop,{passive:true});
  if(typeof MutationObserver==='function'){const m=new MutationObserver(queue);m.observe(document.getElementById('page'),{childList:true,subtree:true});m.observe(document.body,{childList:true});m.observe(document.body,{attributes:true,attributeFilter:['class']})}
  setInterval(cycle,5200);sync()
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
