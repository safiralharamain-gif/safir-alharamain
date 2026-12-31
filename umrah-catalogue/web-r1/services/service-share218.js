/* Public service-page sharing and optional contextual review. No customer data in shared URLs. */
(()=>{'use strict';
const D=document,W=window,base='/umrah-catalogue/web-r1/services/';
const publicPages=new Set(['index.html','hajj.html','travel.html','hotels.html','transport.html','flights.html','visa.html','store.html','stay-preview.html','gift.html','barcode.html','gallery.html','guides.html','blog.html','haramain-guide.html','video.html','about.html','faq.html','download.html','advertise.html','affiliate.html']);
const path=location.pathname;if(!path.startsWith(base))return;const slug=path.slice(base.length)||'index.html';if(!publicPages.has(slug))return;
const h=D.querySelector('main h1');if(!h)return;const title=h.textContent.trim(),url='https://safiralharamain.com'+base+slug;
const style=D.createElement('link');style.rel='stylesheet';style.href=base+'service-share218.css?site=share218';D.head.append(style);
const el=(tag,text,cls)=>{const x=D.createElement(tag);if(text)x.textContent=text;if(cls)x.className=cls;return x};
const icon=(path)=>{const s=D.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('width','20');s.setAttribute('height','20');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.8');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('aria-hidden','true');const p=D.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',path);s.append(p);return s};
const button=(label,d)=>{const b=el('button','','safirPublicShareButton218');b.type='button';if(d)b.append(icon(d));b.append(el('span',label));return b};
const shareIcon='M12 16V3M7 8l5-5 5 5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7',copyIcon='M9 8h10a2 2 0 0 1 2 2v10H9zM15 8V4H3v12h6';
const wrap=el('div','','safirPublicShare218'),open=button('مشاركة صفحة الخدمة',shareIcon);wrap.append(open);h.after(wrap);
let dialog=null,serial=0;const close=()=>{if(dialog?.open)dialog.close()};
function openDialog(){if(dialog?.open)return;const token=++serial;dialog=el('dialog','','safirPublicShareDialog218');dialog.setAttribute('dir','rtl');dialog.setAttribute('aria-label','مشاركة '+title);
 const head=el('h2','مشاركة '+title),note=el('p','ده رابط صفحة الخدمة العامة فقط، بدون بياناتك أو اختيارات نموذج الاستفسار. لم يتم إرسال شيء.'),input=el('input'),status=el('p','اختار الإجراء المناسب.','safirPublicShareStatus218'),actions=el('div','','safirPublicShareActions218');input.value=url;input.readOnly=true;input.dir='ltr';input.setAttribute('aria-label','رابط صفحة الخدمة');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const share=button('مشاركة الرابط',shareIcon),copy=button('نسخ الرابط',copyIcon),done=button('إغلاق');const current=()=>token===serial&&dialog?.isConnected&&dialog.open;
 share.hidden=typeof navigator.share!=='function';try{if(navigator.canShare&&navigator.canShare({title,url})===false)share.hidden=true}catch(_){share.hidden=true}
 share.onclick=async()=>{if(!current())return;try{await navigator.share({title,url});if(current())status.textContent='انتهت خيارات المشاركة؛ لا نؤكد إرسال شيء.'}catch(e){if(current())status.textContent=e?.name==='AbortError'?'تم إلغاء المشاركة.':'المشاركة المباشرة غير متاحة؛ تقدر تنسخ الرابط.'}};
 copy.onclick=async()=>{if(!current())return;try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(url);if(current())status.textContent='تم نسخ رابط صفحة الخدمة.'}catch(_){if(current()){input.focus();input.select();status.textContent='لم يتأكد النسخ التلقائي؛ حددنا الرابط لتنسخه يدويًا.'}}};
 done.onclick=close;actions.append(share,copy,done);dialog.append(head,note,input,actions,status);D.body.append(dialog);dialog.addEventListener('close',()=>{serial++;dialog?.remove();dialog=null;open.focus({preventScroll:true})},{once:true});try{dialog.showModal()}catch(_){dialog.remove();dialog=null;open.focus();const inline=el('input');inline.readOnly=true;inline.dir='ltr';inline.value=url;inline.setAttribute('aria-label','رابط الخدمة للنسخ اليدوي');wrap.append(inline);inline.select()}
}
open.addEventListener('click',openDialog);
const form=D.querySelector('form[data-service],form#hotel-request72');const foot=D.querySelector('footer .foot');
if(form&&foot){const review=button('راجع استفسار الخدمة قبل واتساب','M5 4h14v13H9l-4 4zM8 8h8M8 12h5');review.classList.add('safirContextContact218');foot.append(review);review.addEventListener('click',()=>{form.scrollIntoView({block:'start',behavior:'auto'});if(!form.reportValidity())return;if(typeof form.requestSubmit==='function')form.requestSubmit();else form.querySelector('[type=submit]')?.click()})}
})();
