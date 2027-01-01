/* Domestic destination stories and factual itinerary. Existing records and photos only. */
(()=>{'use strict';
const D=document,source=window.SafirDomesticStory222,hero=D.querySelector('.dxSlides207');
if(!source||!hero)return;
const n=(tag,text,cls)=>{const e=D.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const date=iso=>{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(iso||''))return 'التاريخ يحتاج تأكيدًا';
 try{return new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'long',year:'numeric',timeZone:'Africa/Cairo'}).format(new Date(iso+'T12:00:00Z'))}catch{return iso}
};
const list=items=>{const u=n('ul');for(const item of items)u.append(n('li',item));return u};
function timeline(r,compactOrigin=false){
 const box=n('section',null,'dxTimeline222');box.setAttribute('aria-label','مسار الرحلة حسب المواعيد المنشورة');
 box.append(n('h4','مسار الرحلة المنشور'));
 const ol=n('ol');
 function stage(title,when,desc){
   const li=n('li'),dot=n('span',String(ol.children.length+1),'dxTimelineStep222');dot.setAttribute('aria-hidden','true');
   const content=n('div');content.append(n('strong',title),n('p',when,'dxTimelineDate222'));
   if(desc)content.append(n('p',desc));li.append(dot,content);ol.append(li);
 }
 stage('الانطلاق المعلن',date(r.departureDate),[compactOrigin?r.baseOrigin:r.origin,r.transport].filter(Boolean).join(' · '));
 stage('الإقامة المنشورة',date(r.start)+' – '+date(r.end),[r.property,r.board,Number.isInteger(r.nights)?(r.nights===2?'ليلتان إقامة':r.nights===1?'ليلة إقامة':r.nights+' ليالٍ إقامة'):''].filter(Boolean).join(' · '));
 if(r.explicitReturn)stage('العودة المعلنة',r.explicitReturn,'توقيت الوصول يحتاج تأكيدًا.');
 else stage('نهاية الإقامة المعلنة',date(r.end),'توقيت العودة والوصول يحتاج تأكيدًا.');
 box.append(ol,n('p','ده ملخص للمواعيد المنشورة، مش جدول يومي مؤكد. توقيت التجمع والزيارات والانتقالات اليومية يحتاج تأكيدًا.','dxTimelineNote222'));
 if(r.variableTransport)box.append(n('p','تكلفة وسيلة النقل تحتاج تأكيدًا حسب تفاصيل العرض.','dxTimelineNote222'));
 return box;
}
function meetingCard(r){
 const box=n('section',null,'dxMeeting223');box.setAttribute('aria-label','نقطة التجمع والانطلاق');
 box.append(n('h4','نقطة التجمع والانطلاق'),n('p',r.meetingPoint||'مكان الانطلاق الدقيق غير منشور.','dxMeetingPublished223'),n('p','نقطة التجمع الدقيقة وموعدها ووقت الوصول يحتاجوا تأكيد من الشركة.','dxMeetingNote223'));
 const ask=n('button','اسأل عن نقطة التجمع والموعد','dxMeetingAsk223');ask.type='button';
 const status=n('p',null,'dxMeetingStatus223');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 ask.addEventListener('click',()=>{if(!source.askDeparture(r.id))status.textContent='البرنامج ده مش موجود حاليًا ضمن العروض المنشورة. اطلب استفسارًا جديدًا.';else status.textContent=''});
 if(!r.meetingPoint)ask.disabled=true;
 box.append(ask,status);return box;
}
for(const card of D.querySelectorAll('[data-dx-card][data-id]')){
 const detail=card.querySelector('.dxMore221'),r=source.forCard(card.dataset.id);
 if(!detail||!r||detail.querySelector('.dxTimeline222'))continue;
 const summary=detail.querySelector(':scope > summary'),steps=timeline(r,true),meeting=meetingCard(r);if(summary)summary.after(meeting,steps);else detail.prepend(meeting,steps);
 const policy=detail.querySelector('.dxPolicy224'),ask=policy?.querySelector('.dxPolicyAsk224'),status=policy?.querySelector('.dxPolicyStatus224');
 if(ask&&status){ask.hidden=false;ask.addEventListener('click',()=>{if(!source.askPolicy(r.id))status.textContent='البرنامج ده مش موجود حاليًا ضمن العروض المنشورة. اطلب استفسارًا جديدًا.';else status.textContent=''})}
}
// Each existing photograph is the story entry. The existing carousel is not
// duplicated; previous/next/play, caption and attribution remain in place.
const photos=[...hero.querySelectorAll('[data-dx-slide][data-story-destination]')];
if(!photos.length)return;
let trigger=null,story=null,step=0,selected=null,restoreFocus=true,gesture=null;
const dialog=n('dialog',null,'dxStoryDialog222');dialog.dir='rtl';dialog.setAttribute('aria-labelledby','dx-story-title222');
const header=n('header',null,'dxStoryHeader222'),title=n('h2');title.id='dx-story-title222';
const close=n('button','إغلاق','dxStoryClose222');close.type='button';close.setAttribute('aria-label','إغلاق قصة الوجهة');
header.append(title,close);
const choiceBox=n('label','اختار البرنامج المنشور','dxStoryChoice222'),choice=n('select');choiceBox.append(choice);
const content=n('section',null,'dxStoryScene222');content.setAttribute('aria-label','محتوى قصة الوجهة');
const nav=n('nav',null,'dxStoryNav222');nav.setAttribute('aria-label','تنقل بين مشاهد القصة');
const previous=n('button','السابق'),next=n('button','التالي'),count=n('span',null,'dxStoryCount222');
previous.type=next.type='button';count.setAttribute('role','status');count.setAttribute('aria-live','polite');
nav.append(previous,count,next);
dialog.append(header,choiceBox,content,nav);D.body.append(dialog);
function requestDestination(dest){
 const original=[...D.querySelectorAll('[data-d66-request]')].find(b=>b.dataset.d66Request===dest);
 if(original){original.click();return}
 const f=D.querySelector('#request select[name="الوجهة"]');
 if(f&&[...f.options].some(o=>o.value===dest)){f.value=dest;f.dispatchEvent(new Event('input',{bubbles:true}));D.getElementById('request').scrollIntoView({block:'start'});f.focus({preventScroll:true})}
}
function closeTo(action){
 restoreFocus=false;dialog.close();requestAnimationFrame(action);
}
function imageScene(figure){
 const f=n('figure',null,'dxStoryPhoto222'),original=figure.querySelector('img'),caption=figure.querySelector('figcaption');
 if(original){const img=original.cloneNode(true);img.removeAttribute('id');img.loading='eager';img.decoding='async';img.draggable=false;f.append(img)}
 if(caption){const label=caption.cloneNode(true);
   for(const a of label.querySelectorAll('a[href="#dx-photo-credits"]'))a.addEventListener('click',e=>{e.preventDefault();closeTo(()=>{const credits=D.getElementById('dx-photo-credits');if(credits){credits.open=true;credits.scrollIntoView({block:'start'});credits.querySelector('summary')?.focus({preventScroll:true})}})});
   f.append(label);
 }
 return f;
}
function render(){
 if(!story)return;
 const r=selected,destination=story.destination;dialog.dataset.scene=String(step+1);dialog.dataset.offerId=r?.id||'';
 content.replaceChildren();
 choiceBox.hidden=!story.offers.length;nav.hidden=!r;
 const labels=['صورة الوجهة','المزارات والأنشطة المنشورة','مواعيد البرنامج المنشورة'];
 count.textContent=r?'مشهد '+(step+1)+' من 3 · '+labels[step]:'';
 previous.disabled=step===0;next.disabled=step===2;
 if(!r){
   content.append(n('h3','صورة الوجهة'),imageScene(story.figure),n('p','لا يوجد برنامج منشور للوجهة دي حاليًا. تقدر تبعت استفسار من غير التزام.','dxStoryNote222'));
   const ask=n('button','استفسر عن الوجهة','dxStoryAction222');ask.type='button';ask.addEventListener('click',()=>closeTo(()=>requestDestination(destination)));content.append(ask);return
 }
 content.append(n('h3',labels[step]),n('p',r.title,'dxStoryOfferName222'));
 if(step===0){
   content.append(imageScene(story.figure),n('p','دي صورة للوجهة، مش صورة الفندق أو مكان الإقامة ولا وعد بزيارة المكان المصوّر.','dxStoryNote222'));
 }else if(step===1){
   const activities=r.included.filter(x=>/زيار|مزار|مرشد|معبد|بحير/.test(x));
   if(activities.length){content.append(n('h4','إيه اللي داخل في السعر؟'),list(activities))}
   else content.append(n('p','البرنامج المنشور لا يحدد نشاطًا أو زيارة بالاسم. اسألنا عن التفاصيل.','dxStoryNote222'));
   if(r.excluded.length)content.append(n('h4','حاجات اختيارية أو بتدفعها زيادة أو محتاجة تأكيد'),list(r.excluded));
   content.append(n('p','ترتيب الزيارات ومواعيدها مش منشورة بدقة وبتحتاج تأكيدًا؛ الصورة العامة مش دليل على زيارة المكان.','dxStoryNote222'));
 }else{
   content.append(timeline(r),n('p','البرنامج منشور للاستفسار؛ التوافر والأسعار النهائية بتحتاج تأكيد.','dxStoryNote222'));
   const go=n('button','افتح تفاصيل البرنامج','dxStoryAction222');go.type='button';go.addEventListener('click',()=>closeTo(()=>{if(!source.openOffer(r.id))requestDestination(destination)}));content.append(go);
 }
}
function change(delta){if(!selected)return;const value=Math.max(0,Math.min(2,step+delta));if(value===step)return;step=value;render();if(D.activeElement===next&&next.disabled)previous.focus({preventScroll:true});if(D.activeElement===previous&&previous.disabled)next.focus({preventScroll:true})}
previous.addEventListener('click',()=>change(-1));next.addEventListener('click',()=>change(1));
choice.addEventListener('change',()=>{selected=story?.offers.find(x=>x.id===choice.value)||null;step=0;render()});
close.addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{gesture=null;const old=trigger;trigger=null;if(restoreFocus&&old?.isConnected)old.focus({preventScroll:true});story=null;selected=null;step=0});
dialog.addEventListener('keydown',e=>{
 if(e.target.matches?.('select,input,textarea')||!selected)return;
 if(e.key==='ArrowLeft'){e.preventDefault();change(1)}
 else if(e.key==='ArrowRight'){e.preventDefault();change(-1)}
 else if(e.key==='Home'){e.preventDefault();step=0;render()}
 else if(e.key==='End'){e.preventDefault();step=2;render()}
});
content.addEventListener('pointerdown',e=>{
 if(!selected||!e.isPrimary||e.button!==0||e.target.closest('button,a,select,input,textarea'))return;
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY};
});
content.addEventListener('pointerup',e=>{
 const g=gesture;gesture=null;if(!g||g.id!==e.pointerId)return;
 const dx=e.clientX-g.x,dy=e.clientY-g.y;if(Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)*1.3){e.preventDefault();change(dx<0?1:-1)}
});
content.addEventListener('pointercancel',()=>{gesture=null});
photos.forEach((figure,index)=>{
 const img=figure.querySelector('img');if(!img)return;const destination=figure.dataset.storyDestination;
 if(!destination)return;
 const button=n('button',null,'dxStoryThumb222');button.type='button';button.setAttribute('aria-label','اكتشف '+destination);
 const badge=n('span','حكاية الوجهة','dxStoryBadge222'),position=n('span',(index+1)+' / '+photos.length,'dxStoryPosition222');
 badge.setAttribute('aria-hidden','true');position.setAttribute('aria-hidden','true');
 img.draggable=false;img.before(button);button.append(img,badge,position);
 button.addEventListener('click',()=>{
  if(typeof dialog.showModal!=='function'){requestDestination(destination);return}
  if(dialog.open)return;
  trigger=button;restoreFocus=true;step=0;const offers=source.offersFor(destination);story={destination,figure,offers};selected=offers[0]||null;
  title.textContent='حكاية '+destination;choice.replaceChildren(...offers.map(r=>new Option(r.title+' · '+date(r.departureDate),r.id)));
  if(selected)choice.value=selected.id;render();dialog.showModal();close.focus({preventScroll:true});
 });
});
})();