/* Shared public service chrome. Move existing account, bell, appearance and navigation
 * nodes; never infer identity, create a second bell, or change native app navigation. */
(()=>{'use strict';
 const D=document,ROOT='/umrah-catalogue/web-r1/',P=location.pathname;
 if(!P.startsWith(ROOT)||P===ROOT||P===ROOT+'index.html'||window.SafirServiceHeader238||/(?:SafirLiveApp\/|(?:^|[;\s(])wv(?:[;\s)]|$))/i.test(navigator.userAgent||''))return;
 if(!/^(?:services\/[^/]+\.html|(?:hotels|guides)\/(?:[^/]+\/)*(?:index\.html)?)$/.test(P.slice(ROOT.length)))return;
 const header=D.querySelector('header.serviceHeader37,header.site-head,header.guide-head');if(!header)return;
 window.SafirServiceHeader238=true;
 const mk=(tag,cls,text)=>{const n=D.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
 const loaded=fragment=>[...D.scripts].some(s=>s.src.includes(fragment));
 const script=(path,marker)=>{const s=mk('script');s.src=ROOT+path;s.defer=true;if(marker)s.dataset[marker]='1';D.head.append(s)};
 // For legacy pages with no utility row, give the established appearance helper
 // an explicit host so it never treats the actual logo as an extra menu link.
 const service=header.classList.contains('serviceHeader37');
 let utility=header.querySelector('.serviceUtility37');
 if(service&&!utility){utility=mk('div','serviceUtility37');header.append(utility)}
 if(!window.SafirEntryRail206&&!loaded('/entry-rail206.js'))script('entry-rail206.js?site=stable266','safirEntry206');
 if(!window.SafirServiceComfort207&&!loaded('/services/service-comfort207.js'))script('services/service-comfort207.js?site=stable266','safirComfort207');
 const small=matchMedia('(max-width:1099px)');
 let contactOrigin=null,queued=false;
 const currentLabel=()=>header.querySelector('[data-brand234][aria-label]')?.getAttribute('aria-label')||header.querySelector('[aria-current="page"]')?.textContent.trim()||'سفير';
 function compactLegacyNav(){
  // The established service menu is the sole navigation disclosure.
  // Older video/guide/hotel shells have only simple original links: preserve exact nodes.
  if(header.querySelector('.servicePrimaryWrap207,.servicePanel238'))return;
  if(header.querySelector('.primaryNav37'))return; // service-comfort wraps it
  const nav=header.querySelector('.v48HeaderLinks');
  const originals=nav?[nav]:[...header.children].filter(n=>n.matches('a[href]:not(.brand):not(.guide-brand)'));
  if(!originals.length)return;
  const details=mk('details','servicePanel238'),summary=mk('summary','','☰ القائمة'),panel=mk('div','serviceMenuToolsV1');
  summary.setAttribute('aria-label','أقسام الموقع · '+currentLabel());
  details.append(summary,panel);header.append(details);for(const n of originals)panel.append(n);
  details.addEventListener('keydown',e=>{if(e.key==='Escape'&&details.open){e.preventDefault();details.open=false;summary.focus()}});
 }
 function layout(){
  const bar=D.querySelector('.entryBar231'),theme=D.querySelector('.serviceTheme207');
  if(!bar)return;
  header.classList.add('safirUnifiedHeader238');if(header.classList.contains('safirStatic266')&&header.querySelector('.serviceTheme207'))header.classList.add('safirHydrated266');
  if(bar.parentElement!==header)header.append(bar);
  if(theme&&theme.parentElement!==bar)bar.prepend(theme);
  compactLegacyNav();
  const menu=header.querySelector('.servicePrimaryWrap207,.servicePanel238');
  const summary=menu?.querySelector(':scope > summary');
  if(summary){const label='أقسام الموقع · '+currentLabel();if(summary.getAttribute('aria-label')!==label)summary.setAttribute('aria-label',label)}
  // Keep the existing contact link accessible but don't consume a second toolbar
  // on small screens. Its original href and listener are preserved.
  const contact=header.querySelector('a.contact37'),tools=menu?.querySelector('.serviceMenuToolsV1');
  if(contact&&utility&&tools){
   if(!contactOrigin&&contact.parentElement===utility)contactOrigin=utility;
   if(small.matches&&contact.parentElement!==tools)tools.append(contact);
   else if(!small.matches&&contactOrigin&&contact.parentElement!==contactOrigin)contactOrigin.prepend(contact);
  }
  // This label has always been supplied by the identity module; cached flags
  // alone are not a member name or verification. No account DOM is created here.
 }
 function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;layout()})}
 const mo=new MutationObserver(queue);mo.observe(D.body,{childList:true,subtree:true});small.addEventListener?.('change',queue);
 addEventListener('pageshow',queue);layout();
 // Repositioning is structural only and does not read/write customer records.
})();

/* R296: the same public advisor entry on services, guides and hotel pages,
 * including the app WebView. Auth/account screens never load guest conversations. */
;(()=>{'use strict';const d=document,R='/umrah-catalogue/web-r1/',p=location.pathname;
 if(!p.startsWith(R)||/\/services\/(?:account|company-login|affiliate)\.html$/.test(p)||d.querySelector('script[data-safir-advisor296]'))return;
 const s=d.createElement('script');s.src=R+'advisor-launch296.js?site=advisor299';s.defer=true;s.dataset.safirAdvisor296='1';d.head.append(s);
})();
