/* Official Anjum Makkah Matterport tours. Independent, exact-property, opt-in. */
(()=>{'use strict';
const D=document,section=D.getElementById('anjumOfficialTour166');
if(!section||D.body?.dataset.identity!=='hotel:انجم مكه'||!/^\/umrah-catalogue\/web-r1\/hotels\/makkah\/anjum-makkah\/(?:index\.html)?$/.test(location.pathname))return;
const models=Object.freeze({
 'single':['4XMxkn7Rty9','غرفة مفردة بإطلالة المدينة'],
 'classic':['ajLAw56KMF1','غرفة ثنائية كلاسيكية بإطلالة المدينة'],
 'deluxe':['aRsn1BDpTpX','غرفة ثنائية ديلوكس بإطلالة الحرم'],
 'junior':['ujzTsEWUT8R','جناح جونيور بإطلالة الحرم']
});
const choices=section.querySelector('[data-anjum-choices]'),host=section.querySelector('[data-anjum-player]'),status=section.querySelector('[data-anjum-status]'),close=section.querySelector('[data-anjum-close]');
if(!choices||!host||!status||!close)return;
let active=null,focus=null;
const clear=()=>{host.replaceChildren();host.hidden=true;close.hidden=true;active=null;};
function message(s){status.textContent=s;}
function gpu(){
 let gl=null;try{const c=D.createElement('canvas');gl=c.getContext('webgl2',{failIfMajorPerformanceCaveat:true})||c.getContext('webgl',{failIfMajorPerformanceCaveat:true});return !!gl;}catch(_){return false;}finally{try{gl?.getExtension('WEBGL_lose_context')?.loseContext();}catch(_){}}
}
const native=/SafirLiveApp\//i.test(navigator.userAgent||'');
section.hidden=false;
if(native){choices.hidden=true;message('الجولات التفاعلية غير متاحة حاليًا داخل التطبيق. تقدر تشوف معلومات الفندق وصوره المتاحة والبرامج هنا.');return;}
choices.addEventListener('click',e=>{
 if(!e.isTrusted)return;const b=e.target.closest('button[data-anjum-model]');if(!b||!choices.contains(b))return;
 const key=b.dataset.anjumModel;if(!Object.hasOwn(models,key))return;focus=b;
 if(active===key)return;
 clear();if(!gpu()){message('عرض الجولة ثلاثية الأبعاد غير متاح على جهازك حاليًا. تقدر تكمل مشاهدة معلومات الفندق والبرامج من هنا.');return;}
 const [id,label]=models[key],f=D.createElement('iframe');
 const u=new URL('https://my.matterport.com/show/');u.searchParams.set('m',id);f.src=u.href;
 f.title='جولة رسمية لفندق أنجم مكة: '+label;f.referrerPolicy='no-referrer';
 f.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox');f.setAttribute('allow','fullscreen');f.allowFullscreen=true;
 f.setAttribute('loading','eager');f.className='anjumTourFrame166';
 active=key;host.hidden=false;close.hidden=false;host.append(f);
 message('اختيارك: '+label+'. الجولة من المصدر الرسمي، وقد تحتاج وقتًا للتحميل. لا يعني ذلك تأكيد نوع غرفتك.');
});
close.addEventListener('click',()=>{clear();message('تم إغلاق الجولة. تقدر تختار جولة أخرى أو تكمل تصفح البرامج.');focus?.focus();});
window.addEventListener('pagehide',()=>clear());
})();
