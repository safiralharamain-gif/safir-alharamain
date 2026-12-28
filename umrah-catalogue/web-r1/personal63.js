/* Display-only personalization. No login tokens, account privileges, telemetry or gender inference. */
(()=>{'use strict';
const d=document,KEY='safir-personal63',styles=['neutral','masculine','feminine'],BASE='/umrah-catalogue/web-r1/';
const clean=x=>{if(!x||typeof x.name!=='string'||!styles.includes(x.style))return null;const name=x.name.normalize('NFC').trim().replace(/\s+/g,' ');if(name.length>32||name&&!/^[\p{L}\p{M}][\p{L}\p{M} .’'-]*$/u.test(name))return null;return {name,style:'neutral'}};
let p={name:'',style:'neutral'},pending=null,accountChange=null;
try{p=clean(JSON.parse(localStorage.getItem(KEY)))||p}catch{}
function save(x){p=clean(x)||{name:'',style:'neutral'};if(accountChange){accountChange({...p});return}try{if(p.name)localStorage.setItem(KEY,JSON.stringify(p));else localStorage.removeItem(KEY)}catch{}}
if(location.hash.startsWith('#safir-personal=')){
 try{const raw=location.hash.slice(16);if(raw.length<=700){const v=clean(JSON.parse(decodeURIComponent(raw)));if(v){if(new URL(d.referrer||location.origin).origin==='https://safir-accounts.web.app')save(v);else pending=v}}}catch{}
 try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
}
const say=neutral=>neutral;
const voc=()=>p.name?' يا '+p.name:'';
const el=(tag,cls,text)=>{const x=d.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x};
const button=(text,fn)=>{const b=el('button','personal63-button',text);b.type='button';b.addEventListener('click',fn);return b};
let bar,greeting,context,toggle,edit,formName,status;
function phrase(){
 const service111=location.pathname.startsWith(BASE+'services/')?location.pathname.slice((BASE+'services/').length):'';
 const servicePhrases111={
  'hajj.html':'ربنا يكتبلك حجًا مبرورًا'+voc()+' ويرزقك التوفيق.',
  'travel.html':'خلّينا نختار الرحلة اللي تناسبك'+voc()+'، وابدأ التخطيط لرحلتك الجاية.',
  'archive.html':'تصفّح رحلاتنا السابقة'+voc()+' واستكشف وجهتك الجاية.',
  'flights.html':'خلّينا نساعدك تختار رحلة الطيران اللي تناسبك'+voc()+'.',
  'hotels.html':'خلّينا نساعدك تختار الإقامة اللي تناسبك'+voc()+'.',
  'visa.html':'خلّينا نراجع احتياجات سفرك'+voc()+' ومتطلبات التأشيرة.',
  'transport.html':'خلّينا نختار وسيلة النقل اللي تناسبك'+voc()+'.',
  'store.html':'جهّز احتياجات سفرك'+voc()+' مع متجر سفير.',
  'index.html':'اختار الخدمة السياحية اللي تناسبك'+voc()+'.'
 };
 if(Object.prototype.hasOwnProperty.call(servicePhrases111,service111))return servicePhrases111[service111];
 if(/^trip-(?:fb-[A-Za-z0-9]+|legacy-[0-9]+)\.html$/.test(service111))return 'شوف تفاصيل الرحلة السابقة'+voc()+' واستفسر عن الرحلة الجاية.';
 const r=d.body.dataset.view||'';
 switch(r){
 case 'compare':return say('خلّينا نقارن الرحلات مع بعض','بص','بصي')+voc()+(p.style==='neutral'?' ونشوف الأنسب.': '، خلّينا نقارن الرحلات ونشوف الأنسب.');
 case 'fav':return 'دي اختياراتك اللي حفظتها'+voc()+'، كلها في مكان واحد.';
 case 'details':return say('خلّينا نشوف تفاصيل الرحلة','خد بالك','خدي بالك')+voc()+'، خلّينا نراجع التفاصيل والسعر مع بعض قبل الحجز.';
 case 'calc':return 'خلّينا نحسب تكلفة رحلتك'+voc()+' من غير مفاجآت.';
 case 'advisor117Page':return 'قول لنا اللي يناسبك'+voc()+' وهنساعدك تختار عمرتك.';
 case 'companies':case 'national46':return 'اختيارات من شركات سياحة مختلفة'+voc()+'، شوف البرامج وقارن براحتك.';
 case 'firm':case 'nationalCompany46':return 'دي برامج الشركة'+voc()+'، خلّينا نشوف اللي يناسبك.';
 case 'custom':case 'contact':return 'إحنا معاك'+voc()+'، احكي لنا عن الرحلة اللي بتتمناها.';
 default:return p.name?'ربنا يكتبلك العمرة قريبًا ❤️':'ربنا يرزقك زيارة بيته الحرام.';
 }
}
const mappings={
 'شوفتها قبل كده':()=>p.name?'رحلات شوفتها في سفير قبل كده'+voc():'شوفتها قبل كده',
 'ممكن يعجبك كمان':()=>p.name?'ممكن يعجبك كمان'+voc():'ممكن يعجبك كمان',
 'الشركات التي أتابعها':()=>p.name?'الشركات اللي بتتابعها'+voc():'الشركات اللي بتتابعها',
 'المفضلة':()=>p.name?'المفضلة بتاعتك'+voc():'المفضلة',
 'المقارنة':()=>p.name?'خلّينا نقارن'+voc():'المقارنة',
 'تكلفة الأسرة':()=>p.name?'نحسب تكلفة الأسرة'+voc():'تكلفة الأسرة',
 'اطلب برنامج يناسبك':()=>p.name?'نختار رحلة تناسبك'+voc():'اختار رحلة تناسبك',
 'مستشار العمرة':()=>p.name?'مستشار العمرة معاك'+voc():'مستشار العمرة'
};
function refresh(){
 if(!bar)return;
 const title=p.name?'أهلًا'+voc():'أهلًا بيك';
 if(greeting.textContent!==title)greeting.textContent=title;
 const msg=phrase();if(context.textContent!==msg)context.textContent=msg;
 const bt='تعديل الاسم';if(toggle.textContent!==bt)toggle.textContent=bt;
 // Restrict text changes to headings; never change offer data, prices, controls or link accessible names.
 for(const h of d.querySelectorAll('#page h1,#page h2,#page h3')){
  if(h.children.length)continue;
  const original=h.dataset.personal63Original||h.textContent.trim();
  if(!mappings[original])continue;
  h.dataset.personal63Original=original;const target=mappings[original]();
  if(h.textContent!==target)h.textContent=target;
 }
}
function open(){edit.hidden=false;toggle.setAttribute('aria-expanded','true');formName.value=pending?pending.name:p.name;refresh();formName.focus()}
function close(){edit.hidden=true;toggle.setAttribute('aria-expanded','false');pending=null;status.textContent=''}
function mountUtility143(){
 if(!location.pathname.startsWith(BASE)||location.pathname.includes('/services/')||!d.getElementById('page')||typeof p47Calendar!=='function')return;
 const box=el('aside','safirUtility143');box.id='safirUtility143';box.setAttribute('aria-label','تاريخ اليوم وتطبيق سفير');box.hidden=d.body.dataset.view!=='home';
 const date=el('div','safirDate143');let dayKey='';const update=()=>{let info;try{info=p47Calendar()}catch{return}if(info.greg===dayKey)return;dayKey=info.greg;date.replaceChildren(el('strong','',info.greg),el('small','','بتوقيت القاهرة · '+info.hijri+' (تقريبي)'));
 if(Number.isInteger(info.ramadan)&&info.ramadan>=0){date.append(el('strong','',info.ramadan===0?'الموعد الفلكي المتوقع لرمضان اليوم':'باقي '+info.ramadan.toLocaleString('ar-EG')+' يوم على رمضان'));const note=el('small','','موعد فلكي متوقع، يُحسم بالرؤية الشرعية · ');const source=el('a','','المصدر');source.href='https://www.nriag.sci.eg/wp-content/uploads/2026/11/arabic2026-Final-WEB.pdf#page=76';source.target='_blank';source.rel='noopener noreferrer';note.append(source);date.append(note)}};
 box.append(date);update();setInterval(update,60000);d.addEventListener('visibilitychange',()=>{if(!d.hidden)update()});
 const native=/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'');let dismissed=false;try{dismissed=localStorage.getItem('safir-download-nudge143')==='1'}catch{}
 if(!native&&!dismissed){const app=el('div','safirDownloadNudge143');app.id='safirDownloadNudge143';const a=el('a','','حمّل تطبيق سفير للموبايل');a.href=BASE+'services/download.html';const close=el('button','','×');close.type='button';close.setAttribute('aria-label','إغلاق رسالة تحميل التطبيق');close.addEventListener('click',()=>{app.hidden=true;try{localStorage.setItem('safir-download-nudge143','1')}catch{}});app.append(a,close);box.append(app)}
 bar.after(box);new MutationObserver(()=>{box.hidden=d.body.dataset.view!=='home'}).observe(d.body,{attributes:true,attributeFilter:['data-view']});
}
function mount(){
 const header=d.querySelector('header.webHeaderR2,header.serviceHeader37');if(!header||bar)return;
 bar=el('section','personal63');bar.setAttribute('aria-label','سفير معاك');
 const row=el('div','personal63-row'),words=el('div','personal63-words');
 greeting=el('strong','personal63-title');context=el('p','personal63-context');words.append(greeting,context);
 toggle=button('',()=>edit.hidden?open():close());toggle.classList.add('personal63-namePref');toggle.hidden=!location.pathname.endsWith('/services/account.html');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','personal63-edit');
 const actions=el('div','personal63-top-actions');actions.append(toggle);const pref=button('تفضيلات السفر',()=>window.safirLocationOpen52?.());pref.className='personal63-travel';if(location.pathname.startsWith(BASE+'services/'))actions.append(pref);if(!location.pathname.endsWith('/services/account.html')){const a=el('a','personal63-link','سجّل حسابك المجاني في سفير');a.href=BASE+'services/account.html';actions.append(a)}row.append(words,actions);bar.append(row);
 const trust=el('p','personal63-trust','خدمتنا مجانية، والحجز بسعر شركة السياحة وشروطها وقت التأكيد.');
 bar.append(trust);
 edit=el('form','personal63-edit');edit.id='personal63-edit';edit.hidden=true;
 const desc=el('p','','اختياري تمامًا. الاسم بيتحفظ في حسابك لو سجلت دخول، أو على الجهاز لو بتتصفح كضيف. تقدر تعدله أو تمسحه.');
 const nameLabel=el('label','','تحب نناديك بإيه؟');formName=el('input');formName.type='text';formName.maxLength=32;formName.autocomplete='given-name';formName.placeholder='مثلاً أحمد أو منى';nameLabel.append(formName);
 const controls=el('div','personal63-controls'),submit=el('button','personal63-save','تمام، احفظ');submit.type='submit';
 const account=el('a','personal63-link','حسابي في سفير');account.href=BASE+'services/account.html';
 controls.append(submit,button('امسح اسمي',()=>{save({name:'',style:'neutral'});close();refresh();toggle.focus()}),account,button('إلغاء',()=>{close();toggle.focus()}));
 status=el('p','personal63-status');status.setAttribute('role','status');
 edit.append(desc,nameLabel,controls,status);bar.append(edit);header.after(bar);
 edit.addEventListener('submit',e=>{e.preventDefault();const v=clean({name:formName.value,style:'neutral'});if(!v){status.textContent='اكتب اسم بسيط من حروف فقط، لحد ٣٢ حرف.';return}save(v);close();refresh();toggle.focus()});
 refresh();mountUtility143(); // No automatic name-entry prompt. Legacy editor remains available in account preferences.
 const page=d.getElementById('page');if(page){let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})};new MutationObserver(schedule).observe(page,{childList:true,subtree:true});new MutationObserver(schedule).observe(d.body,{attributes:true,attributeFilter:['data-view']})}
 window.addEventListener('storage',e=>{if(!accountChange&&e.key===KEY){try{p=clean(JSON.parse(e.newValue))||{name:'',style:'neutral'}}catch{p={name:'',style:'neutral'}}refresh()}});
}
window.safirPersonal65={enter(value,cb){accountChange=cb;p=clean(value)||{name:'',style:'neutral'};pending=null;refresh()},leave(){accountChange=null;try{p=clean(JSON.parse(localStorage.getItem(KEY)))||{name:'',style:'neutral'}}catch{p={name:'',style:'neutral'}}refresh()}};
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
