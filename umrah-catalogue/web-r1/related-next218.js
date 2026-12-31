/* R218: contextual reading/next-service links to existing public pages only.
   No offer metadata, search parameters, user storage, or navigation handlers are changed. */
(()=>{'use strict';
 const D=document,ROOT='/umrah-catalogue/web-r1/',path=location.pathname;
 if(!path.startsWith(ROOT)||window.SafirRelatedNext218)return;
 window.SafirRelatedNext218=true;
 const item=(label,path)=>[label,ROOT+'services/'+path];
 const hotels=[item('اختيار فندق مكة','blog-makkah-hotel.html'),item('اختيار فندق المدينة','blog-madinah-hotel.html')];
 const routes={
  'hotels.html':['راجع مكان الإقامة قبل الاختيار','أدلة من سفير تساعدك تقارن الموقع والخدمات.',hotels],
  'hajj.html':['استعد للخطوة الجاية','اقرأ عن ترتيب تجهيزات الحج قبل السفر.',[item('خطوات الاستعداد للحج','blog-hajj-timeline.html')]],
  'travel.html':['محتاج إقامة في وجهتك؟','ممكن تكمل تخطيط سفرك بطلب إقامة مناسبة.',[item('الفنادق والإقامة','hotels.html')]],
  'transport.html':['راجع اختيارات الانتقال','دليل مفيد عند التخطيط للتنقل بين الحرمين.',[item('دليل التنقل بين الحرمين','blog-haramain-transport.html')]],
  'flights.html':['لو رحلتك للحرمين','راجع التنقل بعد الوصول والتجهيزات قبل السفر.',[item('التنقل بين الحرمين','blog-haramain-transport.html'),item('قائمة تجهيز العمرة','blog-packing-list.html')]],
  'visa.html':['اقرأ عن إجراءات السفر للعمرة','دليل عملي عن إجراءات التأشيرة من مصر.',[item('تأشيرة العمرة من مصر','blog-from-egypt-visa.html')]],
  'store.html':['راجع اللي هتحتاجه في رحلتك','قائمة عملية تساعدك تجهز احتياجاتك قبل السفر.',[item('قائمة تجهيز السفر','blog-packing-list.html')]],
  'gift.html':['اختار رحلة مناسبة','اطلع على دليل الاختيار قبل طلب رحلة العمرة.',[item('ميزانية العمرة','blog-umrah-budget.html')]],
  'barcode.html':['راجع إجراءات السفر','دليل عملي عن التجهيزات والإجراءات قبل السفر للعمرة.',[item('تأشيرة العمرة من مصر','blog-from-egypt-visa.html')]]
 };
 const pathKey=href=>{try{const u=new URL(href,location.href);return u.origin===location.origin?u.pathname.replace(/\/index\.html$/,'/')+u.search+u.hash:null}catch(_){return null}};
 const create=(parent,config)=>{
  if(!parent||!config||parent.querySelector('.safirNext218'))return;
  const [title,desc,items]=config;
  const existing=new Set([...parent.querySelectorAll('a[href]')].map(a=>pathKey(a.href)));
  const unique=items.filter(([,href])=>!existing.has(pathKey(href)));
  if(!unique.length)return;
  const section=D.createElement('section');section.className='safirNext218';section.setAttribute('aria-labelledby','safirNextTitle218');
  const h=D.createElement('h2');h.id='safirNextTitle218';h.textContent=title;
  const p=D.createElement('p');p.textContent=desc;const links=D.createElement('div');links.className='safirNext218Links';
  for(const [label,href] of unique){const a=D.createElement('a');a.href=href;const text=D.createElement('span');text.textContent=label;const arrow=D.createElement('span');arrow.textContent='←';arrow.setAttribute('aria-hidden','true');a.append(text,arrow);links.append(a)}
  section.append(h,p,links);parent.append(section);
 };
 if(path===ROOT||path===ROOT+'index.html'){
  const page=D.getElementById('page');if(!page)return;
  const update=()=>{
   const current=D.body?.dataset.view;
   if(current==='details'&&page.querySelector('#detailCostReview171'))create(page,['خطوة تساعدك قبل الحجز','راجع اختيار الفندق أو جهّز احتياجاتك على مهلك.',[...hotels,item('قائمة تجهيز السفر','blog-packing-list.html')]]);
   else page.querySelector('.safirNext218')?.remove();
  };
  let pending=false;
  const queue=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;update()})};
  new MutationObserver(queue).observe(page,{childList:true});
  new MutationObserver(queue).observe(D.body,{attributes:true,attributeFilter:['data-view']});update();
 }else{
  const filename=path.slice((ROOT+'services/').length);
  if(path.startsWith(ROOT+'services/')&&routes[filename])create(D.querySelector('main'),routes[filename]);
 }
})();
