import {validate,publicContact206} from './core.mjs?v=comments206';
const el=(tag,text,cls)=>{let x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
export function mountComments(host,subject,api){
 if(!host||!subject||!api||!api.enabled)return ()=>{};
 const box=el('section',undefined,'safir-comments199');box.dir='rtl';box.setAttribute('aria-label','تعليقات الصفحة');
 const title=el('h2','اترك تعليقك'), intro=el('p','شارك رأيك أو اسأل عن الخدمة. مش محتاج تسجل حساب.');
 const list=el('div',undefined,'sc199-list'), more=el('button','عرض المزيد من التعليقات'), form=el('form'), label=el('label','تعليقك (من 3 إلى 600 حرف)');
 list.setAttribute('aria-live','polite');more.type='button';more.hidden=true;
 const input=el('textarea');input.required=true;input.minLength=3;input.maxLength=600;input.rows=4;input.placeholder='اكتب رأيك من غير موبايل أو بريد أو عنوان أو رقم جواز';label.append(input);
 const disclosure=el('p',api.instant===true?(api.identity==='guest'?'بالضغط على نشر التعليق، هيظهر تعليقك للناس باسم زائر فور التسجيل، وقد يُخفى المحتوى المخالف بعد المراجعة.':'بالضغط على نشر التعليق، هيظهر تعليقك واسمك الظاهر (أو زائر) للناس فور التسجيل، وقد يُخفى المحتوى المخالف بعد المراجعة.'):(api.identity==='guest'?'بالضغط على نشر التعليق، تعليقك هيظهر للناس باسم زائر بعد الفحص.':'بالضغط على نشر التعليق، تعليقك واسمك الظاهر (أو زائر) هيظهروا للناس بعد الفحص.'),'sc205-disclosure');
 const post=el('button','نشر التعليق'), status=el('p'), listStatus=el('p','جارٍ انتظار تحميل التعليقات…');status.setAttribute('role','status');status.setAttribute('aria-live','polite');listStatus.setAttribute('role','status');post.type='submit';
 form.append(label,disclosure,post,status);box.append(title,intro,form,el('h3','التعليقات المنشورة'),listStatus,list,more);host.append(box);
 let active=true,busy=false,listBusy=false,seq=0,receipt=null,cursor=null,observer=null,loaded=false,shown=0,pageShown=true,retryUsed=false,retryTimer=null,postRefreshQueued=false;
 const followups=new Set();
 function clearFollowups(){for(const t of followups)clearTimeout(t);followups.clear();if(retryTimer!==null){clearTimeout(retryTimer);retryTimer=null}}
 function onPageHide(){pageShown=false;clearFollowups()}
 function onPageShow(){pageShown=true;flushReceiptRefresh()}
 function flushReceiptRefresh(){if(postRefreshQueued&&active&&pageShown&&host.isConnected&&box.isConnected&&document.visibilityState==='visible'&&!listBusy){postRefreshQueued=false;void reload()}}
 function requestReceiptRefresh(){postRefreshQueued=true;flushReceiptRefresh()}
 function scheduleFollowups(){
  clearFollowups();if(!active||!pageShown||document.visibilityState!=='visible')return;
  // Only the exact component that saved a comment refreshes its public list.
  // There is no receipt/private read or polling loop. Hidden/detached pages skip.
  for(const delay of [45000,90000]){const timer=setTimeout(()=>{followups.delete(timer);if(active&&pageShown&&host.isConnected&&box.isConnected&&document.visibilityState==='visible'&&!listBusy)void reload()},delay);followups.add(timer)}
 }
 window.addEventListener('pagehide',onPageHide);window.addEventListener('pageshow',onPageShow);document.addEventListener('visibilitychange',flushReceiptRefresh);
 async function reload(append=false){
  if(listBusy||append&&!cursor)return;
  const q=++seq;listBusy=true;more.disabled=true;listStatus.textContent='جارٍ تحميل التعليقات…';
  try{
   const result=api.listPage?await api.listPage(subject,append?cursor:null):{comments:await api.list(subject),next:null};
   if(!active||q!==seq)return;if(!result||!Array.isArray(result.comments))throw Error('invalid list');
   if(!append){list.replaceChildren();shown=0}
   for(const c of result.comments){if(!c||typeof c.text!=='string'||c.text.length>600)continue;const article=el('article');article.append(el('strong',typeof c.name==='string'&&c.name.length<=40?c.name:'زائر'),el('p',c.text));list.append(article);shown++}
   cursor=result.next??null;more.hidden=cursor===null;loaded=true;
   listStatus.textContent=shown?'':'لسه مفيش تعليقات. شاركنا رأيك!';
  }catch{if(active&&q===seq){
   // An authoritative refresh must not keep potentially withdrawn comments
   // visible if the server list could not be read. Never use a cached list.
   if(!append){list.replaceChildren();shown=0;cursor=null;more.hidden=true}
   if(!append&&!retryUsed&&pageShown&&document.visibilityState==='visible'){retryUsed=true;listStatus.textContent='تعذر تحميل التعليقات، بنحاول تاني…';retryTimer=setTimeout(()=>{retryTimer=null;if(active&&pageShown&&host.isConnected&&box.isConnected&&document.visibilityState==='visible'&&!listBusy)void reload()},10000)}
   else listStatus.textContent=append?'تعذر تحميل المزيد. جرّب عرض المزيد مرة تانية.':'تعذر تحميل التعليقات دلوقتي.';
  }}
  finally{if(active&&q===seq){listBusy=false;more.disabled=false;flushReceiptRefresh()}}
 }
 function visibleLoad(){if(observer){observer.disconnect();observer=null}if(!loaded&&!listBusy)void reload()}
 more.onclick=()=>void reload(true);
 form.onsubmit=async e=>{e.preventDefault();if(busy)return;const v=validate(input.value);if(!v.ok){status.textContent='اكتب تعليق بين 3 و600 حرف.';return}if(api.instant===true&&publicContact206(v.text)){status.textContent='من فضلك اكتب تعليقك من غير رقم موبايل أو بريد إلكتروني. بياناتك الشخصية مش مكانها التعليقات.';return}if(receipt&&receipt.text!==v.text){status.textContent='اتأكد من نتيجة التعليق السابق قبل ما تغيّره.';return}busy=true;post.disabled=true;input.disabled=true;status.textContent='جارٍ تسجيل التعليق…';try{
   if(!receipt)receipt={id:crypto.randomUUID().replace(/-/g,''),text:v.text};
   const result=await api.submit(subject,v.text,receipt.id);if(!active)return;
   if(result!=='saved')throw Error('no receipt');
   input.value='';receipt=null;status.textContent='تم تسجيل تعليقك. شكرًا لمشاركتك!';scheduleFollowups();if(api.instant===true)requestReceiptRefresh();
 }catch(err){if(active)status.textContent=err?.code==='permission-denied'?'لم يتم التسجيل. حاول بعد دقيقة أو تواصل مع الإدارة.':'لم نتأكد من تسجيل التعليق. حاول تاني؛ لن ننشره مرتين.';if(err?.code==='permission-denied')receipt=null}
 finally{busy=false;if(active){post.disabled=false;input.disabled=false}}};
 // Direct form is visible without a disclosure or navigation. Only the
 // approved-list request waits until this section becomes visible, so a
 // page of domestic programme cards does not fan out background reads.
 if(typeof IntersectionObserver==='function'){observer=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting))visibleLoad()},{rootMargin:'120px'});observer.observe(box)}
 else void reload();
 return ()=>{active=false;seq++;clearFollowups();window.removeEventListener('pagehide',onPageHide);window.removeEventListener('pageshow',onPageShow);document.removeEventListener('visibilitychange',flushReceiptRefresh);observer?.disconnect();box.remove()};
}
