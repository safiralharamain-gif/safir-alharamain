import {validate,displayName} from './core.mjs';
// Explicitly injected adapters. Live Firebase adapter is disabled until rules/registry are proven.
const el=(tag,text,cls)=>{let x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
export function mountComments(host,subject,api){
 if(!host||!subject||!api||!api.enabled)return ()=>{};
 const box=el('section',undefined,'safir-comments199');box.dir='rtl';box.setAttribute('aria-label','تعليقات الصفحة');
 const title=el('h2','اترك تعليقك'), intro=el('p','شارك رأيك أو استفسارك عن الخدمة. التعليقات بتظهر بعد مراجعتها، ومش محتاج تسجل حساب.');
 const list=el('div',undefined,'sc199-list'), refresh=el('button','تحديث التعليقات'), form=el('form'), label=el('label','تعليقك (من 3 إلى 600 حرف)');
 const input=el('textarea');input.required=true;input.minLength=3;input.maxLength=600;input.rows=4;input.placeholder='اكتب رأيك هنا من غير رقم تليفون أو بيانات شخصية';label.append(input);
 const name=el('p','هيظهر تعليقك باسم زائر، أو باسم حسابك لو كنت مسجل دخول.');
 const consentLabel=el('label'), consent=el('input');consent.type='checkbox';consent.required=true;consentLabel.append(consent,document.createTextNode(' موافق إن تعليقي والاسم الظاهر لحسابي (لو مسجل) يظهروا للناس بعد المراجعة.'));
 const post=el('button','إرسال التعليق'), status=el('p');status.setAttribute('role','status');status.setAttribute('aria-live','polite');post.type='submit';refresh.type='button';
 form.append(label,name,consentLabel,post,status);box.append(title,intro,list,refresh,form);host.append(box);
 let active=true,busy=false,seq=0,receipt=null;
 async function reload(){const q=++seq;refresh.disabled=true;try{const comments=await api.list(subject);if(!active||q!==seq)return;list.replaceChildren();if(!comments.length)list.append(el('p','لسه مفيش تعليقات. شاركنا رأيك!'));for(const c of comments){const article=el('article');article.append(el('strong',c.name||'زائر'),el('p',c.text));list.append(article)}}catch{if(active&&q===seq)list.replaceChildren(el('p','تعذر تحميل التعليقات. حاول تاني.'))}finally{if(active&&q===seq)refresh.disabled=false}}
 refresh.onclick=reload;
 form.onsubmit=async e=>{e.preventDefault();if(busy||!consent.checked)return;const v=validate(input.value);if(!v.ok){status.textContent='اكتب تعليق بين 3 و600 حرف.';return}if(receipt&&receipt.text!==v.text){status.textContent='اتأكد من نتيجة التعليق السابق قبل ما تغيّره.';return}busy=true;post.disabled=true;input.disabled=true;consent.disabled=true;status.textContent='جارٍ تسجيل التعليق…';try{
   if(!receipt)receipt={id:crypto.randomUUID().replace(/-/g,''),text:v.text};
   const result=await api.submit(subject,v.text,receipt.id);if(!active)return;
   if(result!=='saved')throw Error('no receipt');
   input.value='';consent.checked=false;receipt=null;status.textContent='تم تسجيل تعليقك، وهو في انتظار مراجعة الإدارة.';
 }catch(err){if(active)status.textContent=err?.code==='permission-denied'?'لم يتم التسجيل. حاول بعد دقيقة أو تواصل مع الإدارة.':'لم نتأكد من تسجيل التعليق. حاول تاني؛ لن ننشره مرتين.';if(err?.code==='permission-denied')receipt=null}
 finally{busy=false;if(active){post.disabled=false;input.disabled=false;consent.disabled=false}}};
 reload();return ()=>{active=false;seq++;box.remove()};
}
