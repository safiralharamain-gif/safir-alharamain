/* Planning tools: layout-only tabs. Content nodes remain mounted; no input, formula, or storage changes. */
(()=>{'use strict';
const labels=Object.freeze({payment:'المقدم والقسط',money:'ميزانية المصروفات',market:'مؤشر الأسعار وصياد الفرص'}),chosen=new Map(),clean=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const valid=(key,id)=>Object.hasOwn(labels,key)&&/^[a-z][a-z0-9-]{0,31}$/.test(id);
function ids(key,id){return ['planning201-'+key+'-tab-'+id,'planning201-'+key+'-panel-'+id]}
function pick(key,items){const current=chosen.get(key);return items.some(([id])=>id===current)?current:items[0][0]}
function markup(key,items){
 if(!Object.hasOwn(labels,key)||!items?.length||items.some(([id])=>!valid(key,id)))return items.map(x=>x[2]).join('');
 const active=pick(key,items);
 const tabs=items.map(([id,title])=>{const [tab,panel]=ids(key,id),on=id===active;return '<button type="button" role="tab" id="'+tab+'" aria-controls="'+panel+'" aria-selected="'+on+'" tabindex="'+(on?0:-1)+'" data-planning201-tab="'+id+'">'+clean(title)+'</button>'}).join('');
 const panels=items.map(([id,,html])=>{const [tab,panel]=ids(key,id);return '<section role="tabpanel" id="'+panel+'" aria-labelledby="'+tab+'" data-planning201-panel="'+id+'" tabindex="0"'+(id===active?'':' hidden')+'>'+html+'</section>'}).join('');
 return '<div class="safirPlanning201" data-planning201="'+key+'" dir="rtl"><div class="planning201-tabs" role="tablist" aria-label="'+clean(labels[key])+'">'+tabs+'</div>'+panels+'</div>'
}
function mount(root,key,items){if(!root||!items.length||!Object.hasOwn(labels,key)||items.some(([id])=>!valid(key,id)))return;const doc=root.ownerDocument,shell=doc.createElement('div');shell.innerHTML=markup(key,items.map(([id,title])=>[id,title,'']));const wrap=shell.firstElementChild;for(const [id,,node] of items)wrap.querySelector('[data-planning201-panel="'+id+'"]').append(node);root.append(wrap);return wrap}
function choose(key,id,focus=false){if(!valid(key,id))return false;const root=document.querySelector('[data-planning201="'+key+'"]');if(root&&!root.querySelector('[data-planning201-tab="'+id+'"]'))return false;chosen.set(key,id);if(!root)return true;let active;for(const tab of root.querySelectorAll('[data-planning201-tab]')){const on=tab.dataset.planning201Tab===id;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;if(on)active=tab}for(const panel of root.querySelectorAll('[data-planning201-panel]'))panel.hidden=panel.dataset.planning201Panel!==id;if(focus&&active)active.focus();return true}
document.addEventListener('click',e=>{const tab=e.target.closest?.('[data-planning201-tab]'),root=tab?.closest('[data-planning201]');if(root)choose(root.dataset.planning201,tab.dataset.planning201Tab)});
document.addEventListener('keydown',e=>{const tab=e.target.closest?.('[data-planning201-tab]'),root=tab?.closest('[data-planning201]');if(!root||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const tabs=[...root.querySelectorAll('[data-planning201-tab]')],i=tabs.indexOf(tab),dir=getComputedStyle(tab.parentElement).direction==='rtl'?-1:1;let n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?dir:-dir)+tabs.length)%tabs.length;e.preventDefault();choose(root.dataset.planning201,tabs[n].dataset.planning201Tab,true)});
function explorer(nav,active,activate){
 const tabs=[...nav.querySelectorAll('[data-explorer201-tab]')];nav.setAttribute('role','tablist');nav.setAttribute('aria-label','أدوات الفنادق والتخطيط');
 for(const t of tabs){const on=t.dataset.explorer201Tab===active;t.setAttribute('role','tab');t.id='explorer201-tab-'+t.dataset.explorer201Tab;t.setAttribute('aria-controls','explorer201-panel-'+t.dataset.explorer201Tab);t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1}
 nav.addEventListener('keydown',e=>{const tab=e.target.closest?.('[data-explorer201-tab]');if(!tab||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const i=tabs.indexOf(tab),dir=getComputedStyle(nav).direction==='rtl'?-1:1,n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?dir:-dir)+tabs.length)%tabs.length;e.preventDefault();activate(tabs[n].dataset.explorer201Tab)})
}
function explorerPanel(root,nav,active){const doc=root.ownerDocument,p=doc.createElement('section');p.id='explorer201-panel-'+active;p.className='planning201-explorer-panel';p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby','explorer201-tab-'+active);p.tabIndex=0;for(const node of [...root.childNodes])if(node!==nav)p.append(node);root.append(p);for(const tab of nav.querySelectorAll('[data-explorer201-tab]')){const id=tab.dataset.explorer201Tab;if(id===active)continue;const hidden=doc.createElement('section');hidden.id='explorer201-panel-'+id;hidden.className='planning201-explorer-panel';hidden.setAttribute('role','tabpanel');hidden.setAttribute('aria-labelledby','explorer201-tab-'+id);hidden.hidden=true;root.append(hidden)}}
const css=document.createElement('style');css.id='safirPlanningTabs201Style';css.textContent=`
.safirPlanning201,.planning201-shared,.ex118 .planning201-explorer-nav{--planning-bg:#F6F5F0;--planning-card:#fff;--planning-text:#20372E;--planning-gold:#816022;--planning-soft:#F3EAD7;--planning-line:#E2E6DF;--planning-muted:#4b6257;color:var(--planning-text);direction:rtl;min-width:0;max-width:100%;box-sizing:border-box}
.darkType :is(.safirPlanning201,.planning201-shared,.ex118 .planning201-explorer-nav){--planning-bg:#1e2923;--planning-card:#293a30;--planning-text:#fff5e4;--planning-gold:#f6d493;--planning-soft:#3e493a;--planning-line:#53675a;--planning-muted:#d3dfd3}
.safirPlanning201{padding:clamp(8px,2vw,19px);border-radius:16px;background:var(--planning-bg);display:grid;gap:12px}
.planning201-tabs,.ex118 .planning201-explorer-nav{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;min-width:0}
.safirPlanning201[data-planning201=market] .planning201-tabs{grid-template-columns:repeat(6,minmax(0,1fr))}
:is(.planning201-tabs,.ex118 .planning201-explorer-nav) button[role=tab]{display:flex;align-items:center;justify-content:center;border:1px solid var(--planning-line);border-radius:12px;background:var(--planning-card);color:var(--planning-text);min-height:48px;min-width:0;padding:9px 5px;margin:0;font:inherit;font-size:clamp(.8rem,1.6vw,.96rem);line-height:1.45;white-space:normal;overflow-wrap:anywhere;text-align:center}
:is(.planning201-tabs,.ex118 .planning201-explorer-nav) button[aria-selected=true]{background:var(--planning-soft);border-color:var(--planning-gold);color:var(--planning-gold);font-weight:bold}
:is(.planning201-tabs,.ex118 .planning201-explorer-nav) button:focus-visible,[data-planning201-panel]:focus-visible,.planning201-explorer-panel:focus-visible{outline:3px solid var(--planning-gold,#816022);outline-offset:2px}
.safirPlanning201 [data-planning201-panel]{display:grid;gap:10px;min-width:0;max-width:100%}
.safirPlanning201 [data-planning201-panel][hidden]{display:none!important}
.safirPlanning201 [data-planning201-panel] :is(input,select,textarea,button){max-width:100%;box-sizing:border-box;min-width:0}
.safirPlanning201 .card{margin:0;min-width:0;overflow-wrap:anywhere}
.safirPlanning201 [data-planning201-panel] :is(button,select,input:not([type=checkbox]):not([type=radio])){min-height:44px}
.planning201-shared{display:grid;gap:8px;border:1px solid var(--planning-line);border-radius:14px;background:var(--planning-card);padding:12px;margin:10px 0}
.planning201-shared label{min-width:0;font-weight:bold;color:var(--planning-text)}
.planning201-shared select{width:100%;min-height:44px;min-width:0;background:var(--planning-card);color:var(--planning-text);border-color:var(--planning-line)}
.planning201-explorer-panel{display:grid;gap:8px;min-width:0}.planning201-explorer-panel[hidden]{display:none!important}
.ex118 .planning201-explorer-nav{background:var(--planning-bg);padding:7px;border-radius:14px}
@media(max-width:1000px){.safirPlanning201[data-planning201=market] .planning201-tabs{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:390px){.planning201-tabs,.ex118 .planning201-explorer-nav{gap:5px}}
.largeType .safirPlanning201[data-planning201=market] .planning201-tabs{grid-template-columns:repeat(3,minmax(0,1fr))}
@media(prefers-reduced-motion:reduce){.safirPlanning201 *, .planning201-explorer-nav *{transition:none!important;animation:none!important}}
`;document.head.append(css);
window.SafirPlanningTabs201=Object.freeze({markup,mount,choose,explorer,explorerPanel});
})();