/* The presentation switch belongs to current result cards only. No filtering, router, or storage. */
(()=>{'use strict';const D=document;let mode='compact',scheduled=false,root=null,observer=null;const touched=new WeakSet();
const selectors='.shopGrid110 .v1QuickGlance218,#r25HotelRecords .r25HotelExtra,.r25OtherResults .v1QuickGlance218';
function disclosures(host){return [...host.querySelectorAll(selectors)]}
function setMode(next){if(!['compact','detailed'].includes(next)||!root)return;mode=next;for(const e of disclosures(root)){touched.add(e);e.open=mode==='detailed'}paint()}
function paint(){scheduled=false;const next=D.getElementById('results');if(root!==next){observer?.disconnect();root=next;if(root){observer=new MutationObserver(queue);observer.observe(root,{childList:true,subtree:true})}}if(!root)return;
 const cards=disclosures(root),old=root.querySelector(':scope > .resultsDisplay223'),heading=root.querySelector(':scope > .shopResultsHead110');if(!cards.length||!heading){old?.remove();return}
 let box=old;if(!box){box=D.createElement('div');box.className='resultsDisplay223';box.setAttribute('role','group');box.setAttribute('aria-label','طريقة عرض النتائج');const label=D.createElement('span');label.textContent='عرض النتائج';box.append(label);for(const [key,label] of [['compact','مختصر'],['detailed','تفاصيل أكثر']]){const b=D.createElement('button');b.type='button';b.dataset.resultsDisplay223=key;b.textContent=label;b.addEventListener('click',()=>setMode(key));box.append(b)}heading.after(box)}
 for(const b of box.querySelectorAll('button')){const yes=b.dataset.resultsDisplay223===mode;if(b.getAttribute('aria-pressed')!==String(yes))b.setAttribute('aria-pressed',String(yes))}
 for(const e of cards)if(!touched.has(e)){touched.add(e);if(mode==='detailed')e.open=true}
}
function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(paint)}}
function start(){const page=D.getElementById('page');if(page)new MutationObserver(queue).observe(page,{childList:true});queue()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
