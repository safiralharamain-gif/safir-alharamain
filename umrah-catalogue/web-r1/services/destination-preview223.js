/* Compact destination picker: retain originals, stories, requests and archive handlers.
   No second photo banner: the photograph appears in the primary hero or when opening the story. */
(()=>{'use strict';
 const D=document,grid=D.querySelector('.d66destgrid');if(!grid||grid.dataset.preview223==='1')return;
 const make=(tag,cls,txt)=>{const e=D.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
 const entries=[...grid.querySelectorAll(':scope > .d66destination')].map(card=>{
   const request=card.querySelector('[data-d66-request]'),archive=card.querySelector('[data-d66-dest]'),title=card.querySelector('b')?.textContent.trim(),summary=card.querySelector('small')?.textContent.trim();
   return request&&title?{request,archive,title,summary}:null
 }).filter(Boolean);
 if(entries.length<2)return;
 const root=make('div','destinationPreview223'),list=make('div','destinationList223'),preview=make('section','destinationPane223'),head=make('h3','destinationTitle223'),summary=make('p','destinationSummary223'),actions=make('div','destinationActions223'),story=make('button','btn light','حكاية الوجهة'),explore=make('button','btn','شوف الرحلات السابقة'),request=make('button','btn light','استفسر عن رحلة جديدة');
 list.setAttribute('role','group');list.setAttribute('aria-label','اختار وجهة');preview.setAttribute('aria-label','الوجهة المختارة');head.id='destinationTitle223';
 story.type=explore.type=request.type='button';actions.append(story,explore,request);preview.append(head,summary,actions);root.append(list,preview);
 function storyTrigger(name){return [...D.querySelectorAll('[data-story-destination]')].find(n=>n.dataset.storyDestination===name)?.querySelector('.dxStoryThumb222')||null}
 let index=-1;
 function select(i){if(!Number.isInteger(i)||i<0||i>=entries.length||i===index)return;index=i;const e=entries[i];for(const [n,b] of buttons.entries())b.setAttribute('aria-pressed',String(n===i));head.textContent=e.title;summary.textContent=e.summary||'استفسر عن موعد جديد';explore.hidden=!e.archive;story.hidden=!storyTrigger(e.title)}
 const buttons=entries.map((e,i)=>{const b=make('button','destinationChoice223',e.title);b.type='button';b.setAttribute('aria-controls','destinationTitle223');b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>select(i));list.append(b);return b});
 story.addEventListener('click',()=>{
   const btn=storyTrigger(entries[index]?.title),dialog=D.querySelector('.dxStoryDialog222');if(!btn)return;
   if(dialog){dialog.addEventListener('close',()=>{requestAnimationFrame(()=>{if(D.activeElement===D.body||D.activeElement===btn)story.focus({preventScroll:true})})},{once:true})}
   btn.click();
 });
 explore.addEventListener('click',()=>entries[index]?.archive?.click());request.addEventListener('click',()=>entries[index]?.request.click());
 root.dataset.destinationPreview223='1';root.dataset.compact238='1';grid.before(root);grid.dataset.preview223='1';select(0);
})();
