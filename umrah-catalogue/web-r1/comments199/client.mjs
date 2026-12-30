import {validate} from './core.mjs';
const el=(tag,text,cls)=>{let x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
export function mountComments(host,subject,api){
 if(!host||!subject||!api||!api.enabled)return ()=>{};
 const box=el('section',undefined,'safir-comments199');box.dir='rtl';box.setAttribute('aria-label','تعليقات الصفحة');
 const title=el('h2','اترك تعليقك'), intro=el('p','شارك رأيك أو استفسارك عن الخدمة. التعليقات بتظهر بعد مراجعتها، ومش محتاج تسجل حساب.');
 const list=el('div',undefined,'sc199-list'), refresh=el('button','تحديث التعليقات'), more=el('button','عرض المزيد من التعليقات'), form=el('form'), label=el('label','تعليقك (من 3 إلى 600 حرف)');
 list.setAttribute('aria-live','polite');more.type='button';more.hidden=true;
 const input=el('textarea');input.required=true;input.minLength=3;input.maxLength=600;input.rows=4;input.placeholder='اكتب رأيك هنا من غير رقم تليفون أو بيانات شخصية';label.append(input);
 const name=el('p',api.identity==='guest'?'هيظهر تعليقك باسم زائر.':'هيظهر تعليقك باسم زائر، أو باسم حسابك لو كنت مسجل دخول.');
 const consentLabel=el('label'), consent=el('input');consent.type='checkbox';consent.required=true;consentLabel.append(consent,document.createTextNode(api.identity==='guest'?' موافق إن تعليقي يظهر باسم زائر للناس بعد المراجعة.':' موافق إن تعليقي والاسم الظاهر لحسابي (لو مسجل) يظهروا للناس بعد المراجعة.'));
 const post=el('button','إرسال التعليق'), status=el('p'), listStatus=el('p','جارٍ انتظار تحميل التعليقات…');status.setAttribute('role','status');status.setAttribute('aria-live','polite');listStatus.setAttribute('role','status');post.type='submit';refresh.type='button';
 form.append(label,name,consentLabel,post,status);box.append(title,intro,form,el('h3','التعليقات المنشورة'),listStatus,list,more,refresh);host.append(box);
 let active=true,busy=false,listBusy=false,seq=0,receipt=null,cursor=null,observer=null,loaded=false,shown=0;
 async function reload(append=false){
  if(listBusy||append&&!cursor)return;
  const q=++seq;listBusy=true;refresh.disabled=true;more.disabled=true;listStatus.textContent='جارٍ تحميل التعليقات…';
  try{
   const result=api.listPage?await api.listPage(subject,append?cursor:null):{comments:await api.list(subject),next:null};
   if(!active||q!==seq)return;if(!result||!Array.isArray(result.comments))throw Error('invalid list');
   if(!append){list.replaceChildren();shown=0}
   for(const c of result.comments){if(!c||typeof c.text!=='string'||c.text.length>600)continue;const article=el('article');article.append(el('strong',typeof c.name==='string'&&c.name.length<=40?c.name:'زائر'),el('p',c.text));list.append(article);shown++}
   cursor=result.next??null;more.hidden=cursor===null;loaded=true;
   listStatus.textContent=shown?'':'لسه مفيش تعليقات. شاركنا رأيك!';
  }catch{if(active&&q===seq)listStatus.textContent='تعذر تحميل التعليقات. حاول تاني.'}
  finally{if(active&&q===seq){listBusy=false;refresh.disabled=false;more.disabled=false}}
 }
 function visibleLoad(){if(observer){observer.disconnect();observer=null}if(!loaded&&!listBusy)void reload()}
 refresh.onclick=()=>{if(observer){observer.disconnect();observer=null}void reload()};more.onclick=()=>void reload(true);
 form.onsubmit=async e=>{e.preventDefault();if(busy||!consent.checked)return;const v=validate(input.value);if(!v.ok){status.textContent='اكتب تعليق بين 3 و600 حرف.';return}if(receipt&&receipt.text!==v.text){status.textContent='اتأكد من نتيجة التعليق السابق قبل ما تغيّره.';return}busy=true;post.disabled=true;input.disabled=true;consent.disabled=true;status.textContent='جارٍ تسجيل التعليق…';try{
   if(!receipt)receipt={id:crypto.randomUUID().replace(/-/g,''),text:v.text};
   const result=await api.submit(subject,v.text,receipt.id);if(!active)return;
   if(result!=='saved')throw Error('no receipt');
   input.value='';consent.checked=false;receipt=null;status.textContent='تم تسجيل تعليقك، وهو في انتظار مراجعة الإدارة.';
 }catch(err){if(active)status.textContent=err?.code==='permission-denied'?'لم يتم التسجيل. حاول بعد دقيقة أو تواصل مع الإدارة.':'لم نتأكد من تسجيل التعليق. حاول تاني؛ لن ننشره مرتين.';if(err?.code==='permission-denied')receipt=null}
 finally{busy=false;if(active){post.disabled=false;input.disabled=false;consent.disabled=false}}};
 // Direct form is visible without a disclosure or navigation. Only the
 // approved-list request waits until this section becomes visible, so a
 // page of domestic programme cards does not fan out background reads.
 if(typeof IntersectionObserver==='function'){observer=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting))visibleLoad()},{rootMargin:'120px'});observer.observe(box)}
 else void reload();
 return ()=>{active=false;seq++;observer?.disconnect();box.remove()};
}
