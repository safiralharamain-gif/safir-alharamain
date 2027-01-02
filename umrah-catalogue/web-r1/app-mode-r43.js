'use strict';
(()=>{if(!(navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40'))return;document.documentElement.classList.add('safirNative43');if(location.pathname.includes('/services/'))document.documentElement.classList.add('safirService43')})();

/* R50: all service views use the public revision watcher, without reloading active viewing/form sessions. */
(()=>{if(!location.pathname.startsWith('/umrah-catalogue/web-r1/services/'))return;
 function start(){if([...document.scripts].some(s=>s.src.includes('/live-update-r41.js')))return;const script=document.createElement('script');script.src='/umrah-catalogue/web-r1/live-update-r41.js?site=r111';document.head.append(script)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* R52 service pages share the same local consent and location controls. */
(()=>{if(!location.pathname.startsWith('/umrah-catalogue/web-r1/services/'))return;
 function start(){if([...document.scripts].some(s=>s.src.includes('/location52.js')))return;const script=document.createElement('script');script.src='/umrah-catalogue/web-r1/location52.js?site=account231';document.head.append(script)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
})();

/* R63 optional, local display preferences also on service pages. */
(()=>{if(!location.pathname.startsWith('/umrah-catalogue/web-r1/services/'))return;
function start(){if([...document.scripts].some(s=>s.src.includes('/personal63.js')))return;const css=document.createElement('link');css.rel='stylesheet';css.href='/umrah-catalogue/web-r1/personal63.css?site=r103';if(!document.querySelector('link[href*="/personal63.css"]'))document.head.append(css);const script=document.createElement('script');script.src='/umrah-catalogue/web-r1/personal63.js?site=first345-cee7902b0564';document.head.append(script)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
})();
