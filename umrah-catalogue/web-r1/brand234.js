/* Main catalog: visible brand follows the existing route, not the collection data. */
(()=>{'use strict';const d=document,mark=d.querySelector('.webBrandR2 .safirBrand234');if(!mark)return;
const names={home:'',haramain:'الحرمين',companies:'الشركات',custom:'حسب طلبك'};
function set(mode){if(!Object.hasOwn(names,mode))mode='home';if(mark.dataset.brand234===mode)return;mark.dataset.brand234=mode;const sub=names[mode];mark.setAttribute('aria-label','سفير'+(sub?' '+sub:''));mark.querySelector('.safirBrandSub234').textContent=sub}
let selected='home';const q=new URLSearchParams(location.search);
if(q.get('section')==='programs'||q.has('trip')||q.has('compare')||q.has('diff')||q.has('results')||q.has('catalog'))selected='programs';
if(q.get('section')==='companies'||q.has('firm'))selected='companies';
function reconcile(){const view=d.body?.dataset.view||'';if(['companies','firm','national46','nationalCompany46','check47','membership'].includes(view)){set('companies');return}
if(['details','liveResults82','sharedCatalog79','compare','summary','calc','matcher','borg102','advisor117Page','market117Page','filter'].includes(view)){set('haramain');return}
if(view==='custom'){set('custom');return}
if(view==='home'||!view){set(selected==='programs'?'haramain':selected==='companies'?'companies':'home');return}
set('home')}
window.SafirBrand234Route=name=>{selected=name==='programs'?'programs':'home';reconcile()};
new MutationObserver(reconcile).observe(d.body,{attributes:true,attributeFilter:['data-view']});reconcile();
})();
