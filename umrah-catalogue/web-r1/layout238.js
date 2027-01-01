/* R238: consolidate the existing home sales path and mobile navigation; preserve routes and storage. */
(()=>{'use strict';
const D=document,W=window,mq=matchMedia('(max-width:1099px)');
const native=()=>D.documentElement.classList.contains('safirNative43')||/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'');
const searchIcon='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>';
const accountIcon='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21v-2a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v2"/></svg>';
function hide(b,yes){if(!b)return;b.hidden=yes;if(yes)b.style.setProperty('display','none','important');else b.style.removeProperty('display')}
const selector=action=>`button[onclick="${action}"]`;
function updateNav(){
 const nav=D.getElementById('nav');if(!nav||native()||nav.hasAttribute('data-boot-inert220'))return;
 const program=nav.querySelector(selector('goProgramsWebR2()'));
 if(!program)return;
 const mobile=mq.matches,home=nav.querySelector(selector('goHomeWebR2()')),company=nav.querySelector(selector("go('national46')")),compare=nav.querySelector(selector("go('compare')")),fav=nav.querySelector(selector("go('fav')")),more=nav.querySelector(selector('openPortal47()'));
 let account=nav.querySelector('#navAccount238');
 if(!mobile){if(account)account.remove();hide(company,false);hide(more,false);hide(compare,true);hide(fav,true);if(program.dataset.layout238){program.firstElementChild.innerHTML=program.dataset.layout238;delete program.dataset.layout238;program.lastElementChild.textContent='البرامج';program.title='البرامج';program.setAttribute('aria-label','البرامج')};nav.style.setProperty('grid-template-columns','repeat(4,minmax(0,1fr))','important');return}
 hide(home,false);hide(program,false);hide(compare,false);hide(fav,false);hide(company,true);hide(more,true);
 nav.style.setProperty('grid-template-columns','repeat(5,minmax(0,1fr))','important');
 if(!program.dataset.layout238){program.dataset.layout238=program.firstElementChild.innerHTML;program.firstElementChild.innerHTML=searchIcon;program.lastElementChild.textContent='دوّر';program.title='دوّر على البرامج';program.setAttribute('aria-label','دوّر على البرامج');if(!program.dataset.searchJump238){program.dataset.searchJump238='1';program.addEventListener('click',()=>{if(!mq.matches||native())return;requestAnimationFrame(()=>requestAnimationFrame(()=>D.getElementById('search234')?.scrollIntoView({block:'start',behavior:'auto'})))})}}
 if(compare){const count=compare.querySelector('.counter')?.textContent.trim()||'0',label='قارن';if(compare.lastElementChild.textContent!==label)compare.lastElementChild.textContent=label;compare.title=label;compare.setAttribute('aria-label',label+'، '+count+' برامج');if(!compare.querySelector('.counter')){const badge=D.createElement('b');badge.className='counter';badge.textContent='0';compare.firstElementChild.append(badge)}}
 if(!account){account=D.createElement('button');account.id='navAccount238';account.type='button';account.innerHTML='<span class="symbol">'+accountIcon+'</span><span>حسابي</span>';account.setAttribute('aria-label','حسابي');account.title='حسابي';account.addEventListener('click',()=>location.assign('services/account.html'));nav.append(account)}
}
const oldNav=W.navAccessibility220;if(typeof oldNav==='function')W.navAccessibility220=function(){const result=oldNav.apply(this,arguments);updateNav();return result};
// Use the existing results disclosure even for the no-filter first visit, to put cards above repetitive controls.
const oldResultOptions=W.resultOptionsEligible219;if(typeof oldResultOptions==='function')W.resultOptionsEligible219=function(filtered,count){const open=resultOptionsOpen219,old=oldResultOptions.apply(this,arguments);if(!filtered&&count>0){resultOptionsOpen219=open;return true}return old};
let disclosureOpen=history.state?.safirBack65?.anchor172?.scope==="section:discoverRail101";
function compactHome(){
 if(native()||typeof active!=='string'||active!=='home')return;
 const page=D.getElementById('page'),rail=D.getElementById('shopDiscovery110'),results=D.getElementById('results');if(!page||!rail||!results)return;
 if(!rail.parentElement.matches('.featuredDisclosure238')){const det=D.createElement('details');det.className='featuredDisclosure238';det.open=disclosureOpen;const sm=D.createElement('summary');sm.innerHTML='<b>عمرات مميزة</b><small>مختارات من شركات مختلفة</small>';rail.before(det);det.append(sm,rail);det.addEventListener('toggle',()=>{if(det.isConnected){disclosureOpen=det.open;if(det.open&&rail.hasAttribute('data-lazy-featured256')&&!rail.firstElementChild)rail.innerHTML=discovery101()}})}
 const det=rail.parentElement;if(det.hidden!==rail.hidden)det.hidden=rail.hidden;if(det.open&&rail.hasAttribute('data-lazy-featured256')&&!rail.firstElementChild)rail.innerHTML=discovery101();
 // The previous trust section remains after the catalogue, but expanded duplicates don't claim space.
 // No controls are cloned and all existing links, IDs and click handlers are retained.
 const assist=page.querySelector('#homeSecondary73 .v1Assist');const inline=results.querySelector('.safirInlineAssist234');if(assist&&inline&&!assist.hidden)assist.hidden=true;
}
let queued=false;function run(){queued=false;compactHome();updateNav()}D.addEventListener('safir-first-layout257',run,{once:true});function queue(){if(!queued){queued=true;requestAnimationFrame(run)}}
function install(){const page=D.getElementById('page'),nav=D.getElementById('nav');if(page)new MutationObserver(queue).observe(page,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});if(nav)new MutationObserver(queue).observe(nav,{childList:true});mq.addEventListener?.('change',queue);queue();if(typeof active==='string'&&active==='home'&&D.getElementById('results')?.querySelector('.shopResultsHead110')&&!D.getElementById('resultsOptions219')&&typeof showResults==='function')showResults()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();