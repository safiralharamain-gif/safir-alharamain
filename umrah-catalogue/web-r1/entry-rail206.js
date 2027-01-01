/* Optional always-available membership/download invitation; no data collection. */
(()=>{'use strict';
const D=document,ROOT='/umrah-catalogue/web-r1/',PORTAL='https://safir-accounts.web.app/?mode=customer&entry=google',FOLD='safir-entry206-folded',FLAG='safir-account65-remember';
if(!location.pathname.startsWith(ROOT)||window.SafirEntryRail206)return;window.SafirEntryRail206=true;
const native=/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'');
D.documentElement.classList.toggle('safirNative235',native);
const get=(k,session=false)=>{try{return (session?sessionStorage:localStorage).getItem(k)}catch(_){return null}};
let folded=get(FOLD)==='1'||get(FOLD)===null&&matchMedia('(max-width:767px)').matches,rail,google,download231,toggle,actions,menu,menuSummary,menuCustomer,guestLinks=[],signedActions,signedButtons,queued=false;
const node=(t,c,txt)=>{const e=D.createElement(t);if(c)e.className=c;if(txt)e.textContent=txt;return e};
function localAccount(){try{const state=window.SafirEntryState206?.();if(state==='account'||state==='pending')return true;if(state==='guest')return false}catch(_){}return get(FLAG)==='1'||get(FLAG,true)==='1'}
function blocker(){return [...D.querySelectorAll('dialog[open],[aria-modal="true"]:not([hidden]),.services200Dialog[open]')].some(e=>e.getClientRects().length>0)}
function hidden(e,v){if(e&&e.hidden!==v)e.hidden=v}
function accountControl231(){return D.querySelector('.personal63-top-actions :is(button.account65-login,a.account65-native)')}
function directCustomer231(e){const b=accountControl231();if(b?.tagName==='BUTTON'&&!b.disabled){e.preventDefault();const signed=window.SafirEntryState206?.()==='account';b.click();if(signed){const settings=D.querySelector('.account65-options:not([hidden])');if(settings){settings.scrollIntoView({block:'nearest',behavior:'auto'});settings.querySelector('a,button')?.focus({preventScroll:true})}}}else if(b?.tagName==='BUTTON'&&b.disabled)e.preventDefault();}
function openSettings235(){const b=accountControl231(),settings=D.querySelector('.account65-options');if(settings&&b?.tagName==='BUTTON'&&!b.disabled){if(settings.hidden)b.click();settings.scrollIntoView({block:'nearest',behavior:'auto'});settings.querySelector('a,button')?.focus({preventScroll:true})}else location.assign('https://safir-accounts.web.app/?mode=customer')}
function choose235(view){if(typeof go==='function'){go(view);return}location.assign(ROOT+'?section='+(view==='fav'?'favorites':'compare'))}
function signout235(){const b=[...D.querySelectorAll('.account65-options button')].find(x=>x.textContent.trim()==='تسجيل الخروج'&&!x.disabled);if(b)b.click()}
function mountMenu231(header){const old=D.getElementById('safirBootLogin232'),box=old||node('div','entryMenu231');menu=box.querySelector('details')||node('details','entryMenuDetails231');menuSummary=menu.querySelector('summary')||node('summary','','تسجيل الدخول');let links=menu.querySelector('.entryMenuLinks231');if(links){[menuCustomer]=links.querySelectorAll('a');}else{menuCustomer=node('a','','دخول العميل');menuCustomer.href=PORTAL;const co=node('a','','دخول الشركة');co.href='https://safir-accounts.web.app/?mode=company&entry=google';const market=node('a','','المسوّق · انضمام');market.href=ROOT+'services/affiliate.html#request';links=node('div','entryMenuLinks231');links.append(menuCustomer,co,market);menu.append(menuSummary,links);box.append(menu)}
 guestLinks=[...links.querySelectorAll('a')];menuCustomer.addEventListener('click',e=>{menu.open=false;directCustomer231(e)});guestLinks.slice(1).forEach(a=>a.addEventListener('click',()=>{menu.open=false}));
 signedActions=node('div','entrySigned235');signedActions.hidden=true;signedActions.setAttribute('aria-label','اختيارات حسابك');
 const action=(label,run)=>{const b=node('button','entryAction235',label);b.type='button';b.addEventListener('click',()=>{if(window.SafirEntryState206?.()!=='account')return;menu.open=false;run()});signedActions.append(b);return b};
 action('بيانات حسابي',openSettings235);action('المفضلة',()=>choose235('fav'));action('مقارناتي',()=>choose235('compare'));
 const requests=node('a','entryAction235','استفساراتي');requests.href='https://safir-accounts.web.app/?mode=customer';requests.addEventListener('click',e=>{if(window.SafirEntryState206?.()!=='account'){e.preventDefault();return}menu.open=false});signedActions.append(requests);
 const exit=action('تسجيل الخروج',signout235);exit.classList.add('entrySignout235');links.append(signedActions);
 menu.addEventListener('toggle',()=>{if(menu.open&&window.SafirEntryState206?.()==='guest')window.SafirPrewarmLoginSdk231?.()});return box}

function render(){
 if(!rail)return;const account=localAccount(),serviceAuth=/\/services\/(?:account|company-login)\.html$/.test(location.pathname);const ctl=accountControl231();if(ctl&&menu?.isConnected)hidden(ctl,true);const signed=window.SafirEntryState206?.()==='account';const standalone=!D.querySelector('.webHeaderR2')&&!native,remembered=standalone&&account&&!signed;const first=signed?window.SafirAccountFirstName231?.()||'':'',label=signed?(first?'أهلًا يا '+first:'حسابي'):remembered?'حسابي':'تسجيل الدخول',customerLabel=signed?'حساب العميل':remembered?'افتح حسابي':'دخول العميل';if(menuSummary&&menuSummary.textContent!==label)menuSummary.textContent=label;if(menuCustomer&&menuCustomer.textContent!==customerLabel)menuCustomer.textContent=customerLabel;guestLinks.forEach(a=>hidden(a,signed));hidden(signedActions,!signed);if(menuSummary)menuSummary.title=label;hidden(google,account||serviceAuth);hidden(rail,account||serviceAuth);const modal=blocker();if(menu){menu.inert=modal;if(modal)menu.open=false}const blocked=modal||rail.classList.contains('entry206Editing');hidden(download231,true);D.documentElement.classList.toggle('safirAccountSigned233',signed);const promo=D.getElementById('nativeJoin233');if(promo){promo.hidden=account||serviceAuth||blocked||get('safir-native-join233-dismissed',true)==='1';D.body.classList.toggle('nativeJoinVisible233',!promo.hidden)}rail.classList.toggle('entry206Blocked',blocked);rail.inert=blocked;if(blocked)rail.setAttribute('aria-hidden','true');else rail.removeAttribute('aria-hidden');
 actions.classList.toggle('entry206Folded',folded);
 toggle.setAttribute('aria-expanded',String(!folded));toggle.setAttribute('aria-label',folded?'إظهار دعوة التسجيل':'طي دعوة التسجيل');const icon=folded?'⌄':'⌃';if(toggle.textContent!==icon)toggle.textContent=icon;
}
function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render()})}
function mount(){
 if(D.getElementById('safirEntryRail206'))return;
 if(!D.querySelector('link[data-entry206]')){const l=node('link');l.rel='stylesheet';l.href=ROOT+'entry-rail206.css?site=release235';l.dataset.entry206='1';D.head.append(l)}
 rail=node('aside','entry206Rail');rail.id='safirEntryRail206';rail.setAttribute('aria-label','انضم لسفير');
 actions=node('div','entry206Actions');actions.id='safirEntryActions206';
 google=node('a','entry206Link entry206Google');google.href=PORTAL;google.setAttribute('aria-label','ادخل بحساب Google');google.append(node('span','entry206Mark','G'),node('span','entry206Text','ادخل بحساب Google'));
 google.addEventListener('click',directCustomer231);actions.append(google);
 toggle=node('button','entry206Toggle','⌄');toggle.type='button';toggle.setAttribute('aria-controls',actions.id);toggle.addEventListener('click',()=>{folded=!folded;try{localStorage.setItem(FOLD,folded?'1':'0')}catch(_){}render()});
 rail.append(toggle,actions);
 // A normal-flow dock reserves its own space. It never floats over buttons, forms,
 // cards, the store cart, or comments, at any viewport, zoom or scroll position.
 const header=D.querySelector('.webHeaderR2,.serviceHeader37,.hotelHeader95,header');
 const box=mountMenu231(header),bootBar=!native&&header?.querySelector(':scope > .entryBar231[data-service-boot266]'),bar=bootBar||node('div','entryBar231');download231=node('a','entryDownload231','تحميل التطبيق');download231.href=ROOT+'services/download.html';download231.setAttribute('aria-label','تحميل تطبيق سفير');bar.append(box,download231,rail);if(bootBar){/* already in its final header slot */}else if(header?.classList.contains('webHeaderR2')){const inner=header.querySelector('.webHeaderInnerR2');(inner||header).append(bar)}else if(header?.parentElement)header.after(bar);else D.body.prepend(bar);D.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});D.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menuSummary.focus({preventScroll:true})}});
 if(native&&!D.getElementById('nativeJoin233')){const p=node('aside','nativeJoin233');p.id='nativeJoin233';p.setAttribute('aria-label','سجّل في سفير');p.append(node('strong','','نورت سفير! سجّل مجانًا'),node('p','','احفظ اختياراتك وقارن رحلاتك بسهولة.'));const row=node('div','nativeJoinActions233'),a=node('a','','ادخل بحساب Google'),later=node('button','','كمّل كزائر');a.href=PORTAL;a.addEventListener('click',()=>{try{sessionStorage.setItem('safir-native-join233-dismissed','1')}catch(_){}p.hidden=true;D.body.classList.remove('nativeJoinVisible233')});later.type='button';later.onclick=()=>{try{sessionStorage.setItem('safir-native-join233-dismissed','1')}catch(_){}p.hidden=true;D.body.classList.remove('nativeJoinVisible233')};row.append(a,later);p.append(row);D.body.append(p)}
 render();
 const m=new MutationObserver(queue);m.observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','aria-modal','hidden','data-view']});
 addEventListener('storage',queue);addEventListener('pageshow',queue);addEventListener('safir-entry-state206',queue);
 // Avoid a fixed rail covering form input while mobile keyboard is open.
 D.addEventListener('focusin',e=>{if(e.target.matches?.('input:not([type=button]):not([type=checkbox]):not([type=radio]),textarea,select')&&!rail.contains(e.target)){rail.classList.add('entry206Editing');render()}});
 D.addEventListener('focusout',()=>{setTimeout(()=>{if(!D.activeElement?.matches('input,textarea,select')){rail.classList.remove('entry206Editing');render()}},50)});
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
/* R206 independent customer notification header, same-origin static assets. */
;(()=>{const d=document,ROOT='/umrah-catalogue/web-r1/';if(!location.pathname.startsWith(ROOT)||d.querySelector('script[data-safir-bell206]'))return;const s=d.createElement('script');s.src=ROOT+'customer-bell206.js?site=bell252';s.dataset.safirBell206='1';s.defer=true;d.head.append(s)})();
