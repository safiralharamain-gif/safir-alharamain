import {subject} from './core.mjs';
import {mountComments} from './client.mjs';
const ROOT='/umrah-catalogue/web-r1/', NATIVE=/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent);
let apiPromise;
const api=()=>apiPromise||=(import('./runtime.mjs').then(m=>m.makePublicApi()));
const SERVICE=new Set(['travel','hotels','stay-preview','store','flights','visa','transport','hajj','advertise','affiliate','haramain-guide','video','gift','barcode']);
const make=(t,txt)=>{let e=document.createElement(t);if(txt)e.textContent=txt;return e};
function attach(host,id){
 if(!id||!host)return;
 const prior=host.querySelector(':scope > [data-comments199]');
 if(prior?.dataset.comments199===id)return;
 if(prior){prior.dispose?.();prior.remove();}
 const d=make('details');d.dataset.comments199=id;d.className='commentEntry199';const summary=make('summary','تفاعل معانا · اترك تعليقك');d.append(summary);host.append(d);
 let started=false;
 d.addEventListener('toggle',async()=>{if(!d.open||started)return;started=true;
  if(NATIVE){const link=make('a','افتح التعليقات في بوابة سفير');link.href='https://safir-accounts.web.app/comments/?subject='+encodeURIComponent(id);d.append(make('p','النسخة الحالية من التطبيق تحتاج فتح البوابة الآمنة للتعليق.'),link);return;}
  const load=make('p','جارٍ تحميل التعليقات…');d.append(load);try{const a=await api();if(d.isConnected){load.remove();d.dispose=mountComments(d,id,a)}}catch{if(d.isConnected)load.textContent='التعليقات غير متاحة دلوقتي.'}
 });
}
function scan(){
 const path=location.pathname;if(!path.startsWith(ROOT))return;
 const relative=path.slice(ROOT.length);
 if(relative===''||relative==='index.html'){
  const page=document.querySelector('#page');if(!page)return;
  let id=null;try{if(typeof active==='string'&&active==='details'&&typeof detail==='string'&&document.querySelector('#page [data-trip114]')?.dataset.trip114===detail)id=subject('trip',detail)}catch{}
  if(id)attach(page,id);else{const e=page.querySelector(':scope > [data-comments199]');if(e){e.dispose?.();e.remove()}}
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
const watcher=new MutationObserver(queue);watcher.observe(root,{childList:true,subtree:true,attributes:false});const product=document.getElementById('productDetail');if(product&&!root.contains(product))watcher.observe(product,{childList:true,subtree:true,attributes:true,attributeFilter:['data-comment-product199']});addEventListener('pageshow',queue);addEventListener('popstate',queue);scan();
