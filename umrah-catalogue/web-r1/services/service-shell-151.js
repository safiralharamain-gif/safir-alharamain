/* Shared Safir service navigation. Existing booking, account and app controls remain untouched. */
(() => {
  'use strict';
  const header = document.querySelector('.serviceHeader37');
  const primary = header?.querySelector('.primaryNav37');
  if (!primary || document.getElementById('safir-service-switch-151')) return;

  // Ignore version query strings, but distinguish the sections of the main catalogue.
  const key = href => {
    try {
      const url = new URL(href, location.href);
      if (url.origin !== location.origin || url.hash) return null;
      return url.pathname.replace(/\/index\.html$/, '/') + '|' + (url.searchParams.get('section') || '');
    } catch { return null; }
  };
  const primaryLinks = [
    ['الرئيسية', '../'],
    ['برامج العمرة', '../?section=programs'],
    ['الشركات', '../?section=companies'],
    ['الرحلات الداخلية', 'travel.html'],
    ['الحج', 'hajj.html'],
    ['المتجر', 'store.html'],
    ['الخدمات', 'index.html'],
    ['المقالات', 'guides.html'],
    ['المدونة', 'blog.html'],
    ['المعرض', 'gallery.html']
  ];
  const current = key(location.href.split('#')[0]);
  const find = href => [...primary.querySelectorAll('a[href]')].find(a => key(a.href) === key(href));
  const makeLink = (label, href) => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    return link;
  };
  // Insert only missing destinations, never replace an existing link or its handlers.
  primaryLinks.forEach(([label, href], i) => {
    if (find(href)) return;
    const link = makeLink(label, href);
    const next = primaryLinks.slice(i + 1).map(([, route]) => find(route)).find(Boolean);
    if (next) primary.insertBefore(link, next);
    else primary.append(link);
    if (key(href) === current && !primary.querySelector('[aria-current="page"]')) link.setAttribute('aria-current', 'page');
  });
  // Align the shared destinations with the catalogue's order without rebuilding
  // the header: preserve the original link nodes, labels, hrefs, active state,
  // listeners and any account-specific or service-specific destinations.
  const extras = [...primary.children].filter(node => !primaryLinks.some(([, route]) => node === find(route)));
  for (const [, href] of primaryLinks) {
    const link = find(href);
    if (link) primary.append(link);
  }
  for (const node of extras) primary.append(node);
  header.classList.add('safirShell151');

  const switcher = document.createElement('nav');
  switcher.id = 'safir-service-switch-151';
  switcher.className = 'safirServiceSwitch151';
  switcher.setAttribute('aria-label', 'التنقل بين خدمات سفير');
  const groups = [
    ['العمرة', '../?section=programs'],
    ['الحج', 'hajj.html'],
    ['الرحلات الداخلية', 'travel.html'],
    ['الفنادق', 'hotels.html'],
    ['المصيف (معاينة)', 'stay-preview.html'],
    ['النقل', 'transport.html'],
    ['الطيران', 'flights.html'],
    ['التأشيرات', 'visa.html'],
    ['المتجر', 'store.html'],
    ['حسابي', 'account.html'],
    ['كل الخدمات', 'index.html']
  ];
  for (const [label, href] of groups) {
    const link = makeLink(label, href);
    if (find(href)) link.classList.add('safirSwitchInPrimary151');
    if (key(href) === current) link.setAttribute('aria-current', 'page');
    switcher.append(link);
  }
  // Native mode already hides the web header navigation and owns its bottom bar.
  // Place the switch outside the header so both web and app can use it.
  const first=document.querySelector('main.wrap > .sf234Frame[data-initial345],main.wrap > section.hero[data-initial358]');(first&&!document.documentElement.classList.contains('safirService43')?first:header).after(switcher);
})();

/* R190: unified selection shortcuts, without merging incompatible service data.
 * Guest counts read existing storage keys; account-only selections remain in the
 * authenticated catalogue rather than inferring a user from cached identities.
 */
(() => {
  'use strict';
  const D = document, ROOT = '/umrah-catalogue/web-r1/';
  if (!location.pathname.startsWith(ROOT) || D.getElementById('safir-selection-nav-190')) return;
  const service = D.querySelector('.serviceHeader37'), main = !service && D.querySelector('.webHeaderR2');
  if (!service && !main) return;
  const domestic = location.pathname === ROOT+'services/travel.html';
  const ID = /^[A-Za-z0-9_-]{1,120}$/;
  const raw = key => { try { return localStorage.getItem(key) } catch { return null } };
  const json = key => { try { return JSON.parse(raw(key)||'null') } catch { return null } };
  const count = rows => Array.isArray(rows) ? new Set(rows.filter(v=>typeof v==='string'&&ID.test(v))).size : 0;
  const accountPending = () => {
    try { return raw('safir-account65-remember')==='1' || sessionStorage.getItem('safir-account65-remember')==='1' } catch { return true }
  };
  function counts() {
    let umrah = {favorite:null,compare:null};
    const logged = !!window.safirAccountStore65?.active();
    const pending = accountPending()&&!logged;
    if (main&&!pending&&typeof fav!=='undefined'&&typeof pair!=='undefined'){
      // Count the saved IDs (including unavailable programs), never prices.
      umrah = {favorite:count(fav),compare:count(pair)};
    } else if (!pending&&!logged) {
      const f = json('safir-umrah-web-r1:fav');
      const c = json('safir-umrah-web-r1:liveCart');
      umrah = {favorite:count(f),compare:count(Array.isArray(c)?c:json('safir-umrah-web-r1:pair'))};
    }
    const saved = json('safir-domestic-programs-v1')||{};
    let travel = {favorite:count(saved.favorites),compare:count(saved.compared)};
    if (domestic&&typeof window.safirDomesticSelections190==='function'){
      const d=window.safirDomesticSelections190();
      if(Number.isSafeInteger(d?.favorite)&&d.favorite>=0&&Number.isSafeInteger(d?.compare)&&d.compare>=0) travel=d;
    }
    return {umrah,travel};
  }
  if(![...D.querySelectorAll('link[rel=stylesheet]')].some(x=>x.href.includes('/services/service-shell-151.css'))){
    const css=D.createElement('link');css.rel='stylesheet';css.href=ROOT+'services/service-shell-151.css?site=selection190';D.head.append(css)
  }
  const strip=D.createElement('nav');strip.id='safir-selection-nav-190';strip.className='safirSelectionNav190';strip.setAttribute('aria-label','محفوظات ومقارنات أقسام سفير');
  const links=[];
  for(const [type,label,hrefs] of [['umrah','العمرة',[ROOT+'?section=compare',ROOT+'?section=favorites']],['travel','الرحلات الداخلية',[ROOT+'services/travel.html#dx-selection',ROOT+'services/travel.html#dx-region']]]){
    const group=D.createElement('div');group.className='safirSelectionGroup190';group.dataset.selectionType=type;const title=D.createElement('strong');title.textContent=label;group.append(title);
    ['compare','favorite'].forEach((mode,i)=>{
      const a=D.createElement('a'),labelText=i?'المفضلة':'المقارنة';a.href=hrefs[i];const t=D.createElement('span');t.textContent=labelText;
      const b=D.createElement('b');b.className='safirSelectionCount190';a.append(t,b);group.append(a);links.push({a,b,type,mode,label,labelText});
      if(main&&type==='umrah')a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||typeof go!=='function')return;e.preventDefault();go(i?'fav':'compare')});
      if(domestic&&type==='travel'){
        // Delegate to the already-established domestic navigation handler,
        // preserving its filter history and in-page favorite/matrix behavior.
        a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
          const target=D.querySelector('.serviceUtility37 a[data-dx-nav="'+(i?'favorites':'compare')+'"]');
          if(target){e.preventDefault();target.click()}
        });
      }
    });
    strip.append(group)
  }
  const note=D.createElement('span');note.className='safirSelectionNote190';note.textContent='كل نوع له مقارنة مستقلة؛ اطلع على اختياراتك المحفوظة.';strip.append(note);
  const first=D.querySelector('main.wrap > .sf234Frame[data-initial345],main.wrap > section.hero[data-initial358]');(first&&!D.documentElement.classList.contains('safirService43')?first:(service||main)).after(strip);
  function update(){
    const c=counts();
    for(const {a,b,type,mode,label,labelText} of links){
      const n=c[type][mode],v=n===null?'الحساب':String(n),aria=label+' · '+labelText+(n===null?' · افتح حسابك للمراجعة':' · '+n+' محفوظة');
      if(b.textContent!==v)b.textContent=v;
      if(a.getAttribute('aria-label')!==aria)a.setAttribute('aria-label',aria);
    }
    // Show cross-section shortcuts once when the current section already has a visible top utility.
    // Main phone/native bottom nav is not a top utility, so both groups remain available above.
    const top=service?.querySelector('.serviceUtility37')||D.getElementById('nav');
    const hasTop=top&&top.getClientRects().length&&getComputedStyle(top).position!=='fixed'&&(!main||!matchMedia('(max-width:767px)').matches)&&(!service||(!matchMedia('(max-width:1119px)').matches&&!D.documentElement.classList.contains('safirService43')));
    const nativeMain=main&&D.documentElement.classList.contains('safirNative43');
    const localType=domestic?'travel':'umrah';
    for(const group of strip.querySelectorAll('[data-selection-type]'))group.hidden=!!(hasTop&&!nativeMain&&group.dataset.selectionType===localType);
    // Existing service header and native bottom tabs keep their own destination.
    // On domestic pages the original local handlers stay untouched.
    if(!service)return;
    for(const a of D.querySelectorAll('.serviceUtility37 a,.safirServiceNav43 a')){
      const local=a.dataset.dxNav,section=new URL(a.href,location.href).searchParams.get('section');
      const mode=local==='compare'||section==='compare'?'compare':local==='favorites'||section==='favorites'?'favorite':null;
      if(!mode)continue;
      const type=local?'travel':'umrah',n=c[type][mode];let badge=a.querySelector('.safirSelectionBadge190');
      if(!badge){badge=D.createElement('b');badge.className='safirSelectionBadge190';badge.setAttribute('aria-hidden','true');a.append(badge)}
      const v=n===null?'الحساب':String(n);if(badge.textContent!==v)badge.textContent=v;badge.hidden=n!==null&&!n;
      const aria=(type==='travel'?'الرحلات الداخلية':'العمرة')+' · '+(mode==='favorite'?'المفضلة':'المقارنة')+(n===null?' · افتح حسابك للمراجعة':' · '+n+' محفوظة');
      if(a.getAttribute('aria-label')!==aria)a.setAttribute('aria-label',aria);
    }
  }
  let scheduled=false;
  const queue=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;update()})};
  window.addEventListener('resize',queue);window.addEventListener('storage',queue);window.addEventListener('pageshow',queue);window.addEventListener('focus',queue);
  window.addEventListener('safir-account-choice65',queue);window.addEventListener('safir-domestic-selection190',queue);
  const source=main?D.getElementById('nav'):domestic?D.getElementById('dx-selection-count'):null;
  if(source)new MutationObserver(queue).observe(source,{childList:true,subtree:true,characterData:true});
  update();
})();

;(()=>{const base='/umrah-catalogue/web-r1/comments199/';const d=document;if(!d.querySelector('link[data-comments199-css]')){const l=d.createElement('link');l.rel='stylesheet';l.href=base+'comments.css?v=comment205auto';l.dataset.comments199Css='1';d.head.append(l)}import(base+'mount.mjs?v=release238').catch(()=>{})})();

/* R206 independent entry rail: same-origin UI assets only, no campaign or account data. */
;(()=>{const d=document,base='/umrah-catalogue/web-r1/';if(!location.pathname.startsWith(base)||d.querySelector('script[data-safir-entry206]'))return;const s=d.createElement('script');s.src=base+'entry-rail206.js?site=release238';s.dataset.safirEntry206='1';s.defer=true;d.head.append(s)})();

/* Shared service theme and compact service navigation (separate from accounts/bell). */
;(()=>{const d=document,ROOT='/umrah-catalogue/web-r1/';if(!location.pathname.startsWith(ROOT)||location.pathname===ROOT||location.pathname===ROOT+'index.html'||d.querySelector('script[data-safir-comfort207]'))return;const s=d.createElement('script');s.src=ROOT+'services/service-comfort207.js?site=release234';s.dataset.safirComfort207='1';s.defer=true;d.head.append(s)})();

/* Optional, scoped local planner; single shared loader across catalogue and services. */
;(()=>{const D=document,ROOT="/umrah-catalogue/web-r1/";if(!location.pathname.startsWith(ROOT)||D.querySelector("script[data-tripfile-loader230]"))return;const s=D.createElement("script");s.src=ROOT+"trip-file230.js?v=language249";s.defer=true;s.dataset.tripfileLoader230="1";D.head.append(s)})();
