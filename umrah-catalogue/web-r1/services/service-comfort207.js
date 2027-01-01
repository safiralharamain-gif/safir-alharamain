/* Public service appearance and compact navigation, using the existing catalogue preference. */
(()=>{'use strict';
const D=document,ROOT='/umrah-catalogue/web-r1/',KEY='safir-umrah-web-r1:prefs09';
if(!location.pathname.startsWith(ROOT)||location.pathname===ROOT||location.pathname===ROOT+'index.html'||window.SafirServiceComfort207)return;
window.SafirServiceComfort207=true;
const header=D.querySelector('.serviceHeader37,.site-head,.guide-head,header');if(!header)return;
const mk=(t,c,txt)=>{const e=D.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
const media=matchMedia('(min-width:1120px)');let themeBtn,status,volatile=null;
function loadPrefs(){try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:null}catch(_){return null}}
function isDark(){return volatile!==null?volatile:loadPrefs()?.dark===true}
function apply(){const dark=isDark();D.documentElement.classList.add('safirServiceTheme207');D.documentElement.classList.toggle('darkType',dark);D.body.classList.toggle('darkType',dark);window.SafirTheme218?.setMode(dark);
 if(themeBtn){themeBtn.textContent=dark?'☀':'☾';themeBtn.setAttribute('aria-pressed',String(dark));themeBtn.setAttribute('aria-label',dark?'الوضع الليلي مفعل؛ العودة للنهاري':'تشغيل الوضع الليلي');themeBtn.title=dark?'الوضع النهاري':'الوضع الليلي'}
}
function toggle(){const next=!isDark(),p=loadPrefs();try{if(!p)throw Error('invalid preferences');localStorage.setItem(KEY,JSON.stringify({...p,dark:next}));volatile=null}catch(_){volatile=next}
 if(window.SafirTheme218)window.SafirTheme218.run(apply);else apply();if(status)status.textContent=volatile===null?'تم حفظ وضع القراءة.':'تعذر حفظ الاختيار؛ تم تغيير المظهر مؤقتًا.'}
if(!D.querySelector('link[href*="service-comfort207.css"]')){const link=mk('link');link.rel='stylesheet';link.href=ROOT+'services/service-comfort207.css?v=service219';D.head.append(link)}apply();
const utility=header.querySelector('.serviceUtility37')||header;
themeBtn=mk('button','serviceTheme207');themeBtn.type='button';themeBtn.addEventListener('click',toggle);utility.append(themeBtn);
status=mk('span','serviceThemeStatus207');status.setAttribute('role','status');utility.append(status);apply();
addEventListener('storage',e=>{if(e.key===KEY||e.key===null){volatile=null;apply()}});addEventListener('pageshow',()=>{volatile=null;apply()});
function wrapDetails(node,label,cls){if(!node)return null;const wrap=mk('details',cls),summary=mk('summary','',label);wrap.append(summary);node.before(wrap);wrap.append(node);return wrap}
if(header.classList.contains('serviceHeader37')){
 const primary=header.querySelector('.primaryNav37');
 if(primary){const label=primary.querySelector('[aria-current="page"]')?.textContent.trim();
  const wrap=primary.closest('details.servicePrimaryWrap207')||wrapDetails(primary,'☰ القائمة','servicePrimaryWrap207');
  const summary=wrap.querySelector('summary');summary.setAttribute('aria-label','أقسام الموقع'+(label?' · '+label:''));
  D.documentElement.classList.add('safirServiceV1');
  // Keep optional account/app invitations in normal flow near the footer, not
  // above the current service form. Never remove or disable the controls.
  const moveRail=()=>{const rail=D.getElementById('safirEntryRail206'),footer=D.querySelector('body > footer');if(rail?.closest('.entryBar231'))return true;if(rail&&footer&&rail.nextElementSibling!==footer){footer.before(rail);return true}return !!(rail&&footer)};
  if(!moveRail()){const observer=new MutationObserver(()=>{if(moveRail())observer.disconnect()});observer.observe(D.body,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),15000)}
  // Preserve every original nav node and listener within the existing disclosure.
  // Desktop shortcuts are ordinary links to exact existing destinations only.
  const quick=header.querySelector(':scope > .serviceQuickV1')||mk('nav','serviceQuickV1');quick.setAttribute('aria-label','روابط سريعة');
  const destinations=['','programs','companies'];
  for(const section of quick.children.length?[]:destinations){
   const old=[...primary.querySelectorAll('a[href]')].find(a=>{const u=new URL(a.href,location.href);return u.origin===location.origin&&u.pathname===ROOT&&(u.searchParams.get('section')||'')===section});
   if(old){const a=mk('a','',old.textContent.trim());a.href=old.href;if(old.getAttribute('aria-current')==='page')a.setAttribute('aria-current','page');quick.append(a)}
  }
  utility.before(quick);
  const menuTools=wrap.querySelector(':scope > .serviceMenuToolsV1')||mk('div','serviceMenuToolsV1');if(!menuTools.parentElement)wrap.append(menuTools);
  // Keep legacy account route available without a second signup invitation
  // above the content. The actual account/download rail is the sole signup CTA.
  const movePersonalLink=()=>{const a=D.querySelector('.personal63-top-actions a.personal63-link');if(a){a.textContent='حسابي في سفير';menuTools.append(a);return true}return location.pathname.endsWith('/services/account.html')};
  if(!movePersonalLink()){const observer=new MutationObserver(()=>{if(movePersonalLink())observer.disconnect()});observer.observe(D.body,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),15000)}
  const extraUtility=[...utility.querySelectorAll(':scope > a:not(.contact37)')];
  const compactSelection=a=>{const section=new URL(a.href,location.href).searchParams.get('section');return ['compare','favorites'].includes(section)||['compare','favorites'].includes(a.dataset.dxNav)};
  for(const a of extraUtility)if(compactSelection(a))a.dataset.v1CompactSelection='1';
  const uniqueUtility=extraUtility.filter(a=>!compactSelection(a));
  const layout=()=>{
   if(media.matches&&!D.documentElement.classList.contains('safirService43')){
    if(!D.querySelector('.entryBar231')&&themeBtn.parentElement!==utility)utility.insertBefore(themeBtn,status);
    for(const a of uniqueUtility)if(a.parentElement!==utility)utility.insertBefore(a,themeBtn);
   }else{
    if(!D.querySelector('.entryBar231')&&themeBtn.parentElement!==utility)utility.append(themeBtn);
    // A service-specific utility action has no saved-strip equivalent: move
    // the exact original node into the menu rather than hiding it.
    for(const a of uniqueUtility)if(a.parentElement!==menuTools)menuTools.append(a);
   }
  };
  layout();media.addEventListener?.('change',layout);const putTheme=()=>{const bar=D.querySelector('.entryBar231');if(!bar)return false;if(themeBtn.parentElement!==bar)bar.prepend(themeBtn);return true};if(!putTheme()){const mo=new MutationObserver(()=>{if(putTheme())mo.disconnect()});mo.observe(D.body,{childList:true,subtree:true});setTimeout(()=>mo.disconnect(),15000)}
  wrap.addEventListener('keydown',e=>{if(e.key==='Escape'&&wrap.open){e.preventDefault();wrap.open=false;summary.focus()}});
  // A different service can have a static generic Services active marker;
  // leave original nav active states but label this menu with the actual brand.
  const actual=header.querySelector('.brand b')?.textContent.trim();if(actual)summary.setAttribute('aria-label','أقسام الموقع · '+actual);
 }
 const switcher=D.getElementById('safir-service-switch-151'),selections=D.getElementById('safir-selection-nav-190');
 if(switcher||selections){
  const hub=mk('div','serviceHub207');hub.setAttribute('aria-label','خدماتك واختياراتك');
  (switcher||selections).before(hub);
  if(switcher){const panel=wrapDetails(switcher,'خدمات أخرى','serviceExtra207');hub.append(panel)}
  if(selections){const panel=wrapDetails(selections,'اختياراتي المحفوظة','serviceExtra207');hub.append(panel)}
 }
}
})();
/* R219 service parity: existing actions and form nodes only. */
(()=>{'use strict';
 const m=document.querySelector('main.wrap');if(!m)return;
 const name=location.pathname.match(/\/services\/(?:([^/]+)\.html)?$/)?.[1]|| (location.pathname.endsWith('/services/')?'index':'');
 const publicPages=new Set(['index','flights','hajj','hotels','visa','transport','barcode','gift','store','blog','guides','haramain-guide','gallery','video','download','stay-preview','about','contact','faq','advertise','affiliate']);
 if(!publicPages.has(name))return;
 document.documentElement.classList.add('serviceParity219');
 // For these inquiry pages, preceding cards are explanations or inquiry-category shortcuts, not inventory.
 // Preserve category controls below the form and place commercial notes inside it.
 if(['flights','hajj','hotels'].includes(name)){
  const hero=m.querySelector(':scope > .hero'),form=m.querySelector(':scope > #request'),note=form?.previousElementSibling;
  if(hero&&form&&form.querySelector('form')){
    hero.after(form);
    const heading=form.querySelector(':scope > h2');
    if(note?.classList.contains('note')&&heading){heading.after(note);note.classList.add('parityNote219')}
  }
 }
 // Never hide content before an observer runs, or require animation for access.
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
 const seen=new WeakSet(),selector='.card,.storeProduct,.blogCard';
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;entry.target.dataset.serviceEntrance219='shown';observer.unobserve(entry.target)}},{threshold:.12});
 function register(){for(const card of m.querySelectorAll(selector)){if(!seen.has(card)){seen.add(card);observer.observe(card)}}}
 register();
 const mo=new MutationObserver(register);mo.observe(m,{subtree:true,childList:true});
 addEventListener('pagehide',()=>{mo.disconnect();observer.disconnect()},{once:true});
})();

/* Editorial tips are a separate, same-origin, non-comment module. */
;(()=>{const D=document,ROOT='/umrah-catalogue/web-r1/';if(!location.pathname.startsWith(ROOT+'services/')||D.querySelector('script[data-editorial-tips219]'))return;const s=D.createElement('script');s.src=ROOT+'editorial-tips219.js?v=1';s.defer=true;s.dataset.editorialTips219='1';D.head.append(s)})();

/* Optional, scoped local planner; single shared loader across catalogue and services. */
;(()=>{const D=document,ROOT="/umrah-catalogue/web-r1/";if(!location.pathname.startsWith(ROOT)||D.querySelector("script[data-tripfile-loader230]"))return;const s=D.createElement("script");s.src=ROOT+"trip-file230.js?v=release240";s.defer=true;s.dataset.tripfileLoader230="1";D.head.append(s)})();
