import {subject} from './core.mjs?v=comments206';
import {mountComments} from './client.mjs?v=release238';
import {makeNativeApi1} from './native-runtime.mjs?v=comments206';
const nativeApi=makeNativeApi1();
const ROOT='/umrah-catalogue/web-r1/';
// Other Android WebViews are ordinary browsers. Only the exact Safir engine
// token identifies the restricted, own-origin-only native WebView.
const NATIVE=/(?:^|\s)SafirLiveApp\/\d+(?:\s|$)/i.test(navigator.userAgent||'');
let apiPromise;
const api=()=>apiPromise||=(import('./runtime.mjs?v=comments206').then(m=>m.makePublicApi()).catch(e=>{apiPromise=null;throw e}));
const SERVICE=new Set(['travel','hotels','stay-preview','store','flights','visa','transport','hajj','advertise','affiliate','haramain-guide','video','gift','barcode']);
const make=(t,txt)=>{let e=document.createElement(t);if(txt)e.textContent=txt;return e};
const proxy={enabled:true,instant:true,listPage:async(s,c)=>(await api()).listPage(s,c),submit:async(s,t,i)=>(await api()).submit(s,t,i)};
let tripEntry=null;
function railFor(page,tripId,entry){
 let rail=page.querySelector(':scope > .sc205-trip-rail');
 if(rail?.dataset.tripRail205===tripId)return;
 rail?.remove();rail=make('aside');rail.className='sc205-trip-rail';rail.dir='rtl';rail.dataset.tripRail205=tripId;rail.setAttribute('aria-label','إجراءات البرنامج');
 const comment=make('button','سيب تعليقك'),share=make('button','شارك البرنامج'),help=make('small');comment.type=share.type='button';comment.className='sc205-comment-cta';share.className='sc205-share-cta';help.setAttribute('role','status');help.setAttribute('aria-live','polite');
 const still=()=>{try{return active==='details'&&detail===tripId&&rail.isConnected&&entry.isConnected&&page.querySelector('[data-trip114]')?.dataset.trip114===tripId}catch{return false}};
 comment.addEventListener('click',()=>{if(!still())return;const target=entry.querySelector('textarea')||entry.querySelector('h2')||entry;if(!target.matches('textarea'))target.tabIndex=-1;try{target.focus({preventScroll:true})}catch{target.focus()};entry.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});
 share.addEventListener('click',()=>{if(!still())return;const original=[...page.querySelectorAll('.share69Actions [data-share-photo69]')].find(b=>b.dataset.sharePhoto69===tripId);if(!original||original.disabled||original.getAttribute('aria-disabled')==='true'){help.textContent='راجع بيانات المسافرين وتوافر البرنامج الأول.';return}help.textContent='';original.click()});
 rail.append(comment,share,help);const top=page.querySelector(':scope > .top');if(top)top.after(rail);else page.prepend(rail);
}
function clearRail(page){page.querySelector(':scope > .sc205-trip-rail')?.remove()}
function build(id){
 // Domestic result cards retain the same subject and mounted instance, but
 // an inline disclosure makes the long form and list intentional. Closing
 // only changes presentation; it never discards the typed comment or receipt.
 const domestic=id.startsWith('domestic_'),box=make(domestic?'details':'section');
 box.dataset.comments199=id;box.className='commentEntry199'+(domestic?' dxCommentDisclosure221':'');box.dir='rtl';
 let host=box;
 if(domestic){box.append(make('summary','سيب تعليقك / شوف تعليقات الناس'));host=make('div');box.append(host)}
 if(NATIVE&&!nativeApi){
  host.setAttribute('aria-label','تعليقات الصفحة');host.append(make('h2','سيب تعليقك'),make('p','ميزة التعليق مباشرة في نفس الصفحة تحتاج تحديث تطبيق سفير. مش هنفتح لك صفحة تانية.'));return box;
 }
 box.dispose=mountComments(host,id,NATIVE?nativeApi:proxy);return box;
}
function detach(box){if(box){box.dispose?.();box.remove();}}
function attach(host,id,reuse=null){
 if(!id||!host)return null;
 const prior=host.querySelector(':scope > [data-comments199]');
 if(prior?.dataset.comments199===id)return prior;
 if(prior)detach(prior);
 const box=reuse?.dataset.comments199===id?reuse:build(id);host.append(box);return box;
}
function scan(){
 const path=location.pathname;if(!path.startsWith(ROOT))return;
 const relative=path.slice(ROOT.length);
 if(relative===''||relative==='index.html'){
  const page=document.querySelector('#page');if(!page)return;
  let id=null;try{if(typeof active==='string'&&active==='details'&&typeof detail==='string'&&document.querySelector('#page [data-trip114]')?.dataset.trip114===detail)id=subject('trip',detail)}catch{}
  if(id){
   if(tripEntry&&tripEntry.dataset.comments199!==id){detach(tripEntry);tripEntry=null}
   // The catalogue can replace #page during a price/status repaint. Reuse
   // the same comment form privately in memory, rather than losing its draft.
   tripEntry=attach(page,id,tripEntry);railFor(page,detail,tripEntry);
  }else{clearRail(page);detach(tripEntry);tripEntry=null;const e=page.querySelector(':scope > [data-comments199]');if(e)detach(e)}
  return;
 }
 const hm=/^hotels\/(makkah|madinah)\/([A-Za-z0-9_-]+)\/(?:index\.html)?$/.exec(relative);
 if(hm){attach(document.querySelector('main'),subject('hotel',hm[1]+'_'+hm[2]));return}
 const sm=/^services\/([A-Za-z0-9_-]+)\.html$/.exec(relative);if(!sm||!SERVICE.has(sm[1]))return;
 const main=document.querySelector('main');if(main)attach(main,subject('service',sm[1]));
 if(sm[1]==='travel')for(const card of document.querySelectorAll('[data-dx-card][data-id]'))attach(card,subject('domestic',card.dataset.id));
 if(sm[1]==='store'){const x=document.querySelector('#productDetail[data-comment-product199]');if(x)attach(x,subject('product',x.dataset.commentProduct199));}
}
let pending=false;function queue(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;scan()})}
const root=document.querySelector('#page')||document.querySelector('main')||document.body;
const watcher=new MutationObserver((records)=>{
 // Dispose removed service/product forms to cancel late fetches. Root trip
 // form may be reattached during a redraw; scan() decides its lifetime.
 for(const record of records)for(const node of record.removedNodes)if(node.nodeType===1){
   const boxes=[...(node.matches?.('[data-comments199]')?[node]:[]),...(node.querySelectorAll?.('[data-comments199]')||[])];
   for(const box of boxes)if(box!==tripEntry&&!box.isConnected)box.dispose?.();
 }
 queue();
});
watcher.observe(root,{childList:true,subtree:true,attributes:false});const product=document.getElementById('productDetail');if(product&&!root.contains(product))watcher.observe(product,{childList:true,subtree:true,attributes:true,attributeFilter:['data-comment-product199']});addEventListener('pageshow',queue);addEventListener('popstate',queue);scan();
