/* Desktop and mobile destination preview. Original inquiry/archive actions remain authoritative. */
(()=>{'use strict';
 const D=document,grid=D.querySelector('.d66destgrid');if(!grid||grid.dataset.preview223==='1')return;
 const make=(tag,cls,txt)=>{const e=D.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
 const entries=[...grid.querySelectorAll(':scope > .d66destination')].map(card=>{
   const request=card.querySelector('[data-d66-request]'),archive=card.querySelector('[data-d66-dest]'),title=card.querySelector('b')?.textContent.trim(),summary=card.querySelector('small')?.textContent.trim();
   const figure=card.querySelector('.dxVisual190'),photo=figure?.querySelector('img'),caption=figure?.querySelector('figcaption');
   // Preview only the existing explicitly credited destination media. An old archive thumbnail is not proof of a destination photo's rights.
   const approved=photo&&caption?.querySelector('a[href="#dx-photo-credits"]')&&/^assets\/img\/dest207\/[a-z0-9-]+-384\.webp$/.test(photo.getAttribute('src')||'');
   return request&&title?{request,archive,title,summary,photo:approved?photo:null,caption:approved?caption:null}:null
 }).filter(Boolean);
 if(entries.length<2)return;
 const root=make('div','destinationPreview223'),list=make('div','destinationList223'),preview=make('section','destinationPane223'),figure=make('figure','destinationFigure223'),media=make('div','destinationMedia223'),fallback=make('div','destinationMissing223','صورة الوجهة غير متاحة'),cap=make('figcaption','destinationCaption223'),head=make('h3','destinationTitle223'),summary=make('p','destinationSummary223'),actions=make('div','destinationActions223'),explore=make('button','btn','شوف الرحلات السابقة'),request=make('button','btn light','استفسر عن رحلة جديدة');
 list.setAttribute('role','group');list.setAttribute('aria-label','اختار وجهة لمعاينتها');preview.setAttribute('aria-label','معاينة الوجهة المختارة');head.id='destinationTitle223';
 explore.type=request.type='button';fallback.setAttribute('role','img');fallback.setAttribute('aria-label','صورة الوجهة غير متاحة');media.append(fallback);figure.append(media,cap);actions.append(explore,request);preview.append(figure,head,summary,actions);root.append(list,preview);
 let index=-1,seq=0;
 function select(i){if(!Number.isInteger(i)||i<0||i>=entries.length||i===index)return;index=i;const e=entries[i],id=++seq;for(const [n,b] of buttons.entries())b.setAttribute('aria-pressed',String(n===i));head.textContent=e.title;summary.textContent=e.summary||'استفسر عن موعد جديد';explore.hidden=!e.archive;cap.replaceChildren();media.replaceChildren(fallback);fallback.hidden=false;fallback.textContent='صورة الوجهة غير متاحة';fallback.setAttribute('aria-label','صورة الوجهة غير متاحة');
   if(!e.photo){cap.textContent='لا توجد صورة مؤكدة للوجهة في هذا القسم.';return}
   cap.append(...[...e.caption.childNodes].map(n=>n.cloneNode(true)));
   fallback.textContent='بنحمّل صورة الوجهة…';fallback.setAttribute('aria-label',fallback.textContent);
   const img=make('img','destinationImage223');img.alt=e.photo.alt;img.width=768;img.height=480;img.decoding='async';img.loading='eager';
   img.addEventListener('load',()=>{if(seq!==id)return;fallback.hidden=true;img.hidden=false},{once:true});
   img.addEventListener('error',()=>{if(seq!==id)return;img.remove();fallback.hidden=false;fallback.textContent='صورة الوجهة غير متاحة';fallback.setAttribute('aria-label',fallback.textContent);cap.textContent='تعذر تحميل صورة الوجهة.'},{once:true});
   fallback.hidden=false;img.hidden=true;media.append(img);const src=e.photo.getAttribute('src'),srcset=e.photo.getAttribute('srcset');
   if(srcset&&/^assets\/img\/dest207\/[a-z0-9-]+-384\.webp 384w, assets\/img\/dest207\/[a-z0-9-]+-768\.webp 768w$/.test(srcset)){img.srcset=srcset;img.sizes='(max-width:800px) 92vw, 55vw'}
   img.src=src;
 }
 const hover=matchMedia('(hover:hover) and (pointer:fine)'),buttons=entries.map((e,i)=>{const b=make('button','destinationChoice223',e.title);b.type='button';b.setAttribute('aria-controls','destinationTitle223');b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>select(i));b.addEventListener('focus',()=>select(i));b.addEventListener('pointerenter',ev=>{if(hover.matches&&ev.pointerType==='mouse')select(i)});list.append(b);return b});
 explore.addEventListener('click',()=>entries[index]?.archive?.click());request.addEventListener('click',()=>entries[index]?.request.click());
 root.dataset.destinationPreview223='1';grid.before(root);grid.dataset.preview223='1';select(0);
})();
