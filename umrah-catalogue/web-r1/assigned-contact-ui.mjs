import {createOwnerContactAssignment,createEmployeeContactInbox,manualContactURL,contactUIError} from './assigned-contact-client.mjs';
const E=(tag,text,attrs={})=>{const e=document.createElement(tag);if(text!==undefined&&text!==null)e.textContent=String(text);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,String(v));return e};
const button=(text,id,css='light')=>E('button',text,{type:'button',class:css,'data-action':id});
const status=()=>E('p','',{role:'status','aria-live':'polite',class:'notice'});
const set=(el,text)=>el.textContent=text;
const services={unspecified:'غير محدد',umrah:'عمرة',hajj:'حج',domestic:'رحلات داخلية',hotels:'فنادق',flights:'طيران',transport:'نقل',visa:'تأشيرات',other:'خدمة أخرى'};
const time=t=>t?.toMillis?new Date(t.toMillis()).toLocaleString('ar-EG'):''; 
// Owner queue provides a real selected lead row and source. This is not another
// lead enumeration or contact collector. No staff UID typed by owner from memory.
export function createOwnerAssignmentControl({root,enabled=false,auth,db,F,ownerGate,confirmAction=msg=>window.confirm(msg)}={}){
 if(!root||enabled!==true||!ownerGate?.())return null;
 const client=createOwnerContactAssignment({enabled,auth,db,F,ownerGate});let active=null,turn=0,busy=false;
 const box=E('section',null,{class:'card contact-assignment','aria-label':'تعيين متابع معتمد',lang:'ar',dir:'rtl'}),heading=E('h3','تعيين موظف للمتابعة'),notice=E('p','الرقم يظهر فقط للإدارة والموظف المعتمد المعيّن طالما موافقة العميل سارية. لا يوجد إرسال تلقائي.',{class:'notice'}),msg=status(),body=E('div');box.append(heading,notice,msg,body);root.append(box);box.hidden=true;
 const clear=()=>{turn++;active=null;busy=false;client.clear();body.replaceChildren();set(msg,'');box.hidden=true};
 async function open({source,leadUid}){
  clear();if(!ownerGate()||!auth.currentUser)return;
  const myTurn=++turn;box.hidden=false;set(msg,'جاري التحقق من التعيين والموظفين…');
  const current=()=>turn===myTurn&&ownerGate()&&!!auth.currentUser;
  try{
   const [staff,assignment]=await Promise.all([client.listStaff(),client.currentAssignment(source,leadUid)]);
   if(!current())return;active={source,leadUid,staff,assignment};
   body.replaceChildren();
   const old=staff.find(s=>s.uid===assignment?.staffUid);
   body.append(E('p',assignment?.active?(old?'المتابع الحالي: '+old.label:'يوجد تعيين سابق لحساب لم يعد ظاهرًا في القائمة المعتمدة.'):'مفيش تعيين نشط لهذا الاستفسار.'));
   if(!staff.length)body.append(E('p','لسه مفيش موظفين معتمدين للصلاحية دي. المتابعة تفضل لدى الإدارة فقط.'));
   const label=E('label','اختار موظف معتمد'),sel=E('select',null,{'aria-label':'الموظف المعتمد','data-field':'staff'});
   sel.append(E('option','اختار من الموظفين المعتمدين',{value:''}));
   for(const r of staff)sel.append(E('option',r.label,{value:r.uid}));
   label.append(sel);body.append(label);
   const assign=button(assignment?.active?'غيّر التعيين':'عيّن الموظف','assign',''),revoke=button('ألغِ التعيين','revoke');
   assign.disabled=true;revoke.disabled=!assignment?.active;sel.addEventListener('change',()=>{assign.disabled=busy||!sel.value||(assignment?.active&&sel.value===assignment.staffUid)});
   async function doChange(isActive){
    if(!current()||busy||!active)return;
    const staffUid=isActive?sel.value:assignment?.staffUid;if(!staffUid)return;
    const prompt=isActive?'تأكد إن الموظف ده هو المسؤول عن متابعة الاستفسار. الرقم هيظهر له فقط مع استمرار الموافقة.':'تأكيد سحب صلاحية المتابعة من التعيين الحالي؟';
    if(!confirmAction(prompt))return;
    busy=true;assign.disabled=true;revoke.disabled=true;sel.disabled=true;set(msg,'جاري التأكد من صلاحية التعيين…');
    try{const result=await client.change({source,leadUid,staffUid,active:isActive,expectedRevision:assignment?.revision??0});if(current()){await open({source,leadUid});if(ownerGate())set(msg,result.active?'تم تسجيل التعيين في السجل.':'تم إلغاء التعيين في السجل.')}}catch(e){if(current())set(msg,contactUIError(e))}
    finally{if(current()){busy=false;sel.disabled=false;assign.disabled=!sel.value;revoke.disabled=!assignment?.active}}
   }
   assign.onclick=()=>doChange(true);revoke.onclick=()=>doChange(false);body.append(assign,revoke);
   set(msg,'اختار الموظف المسؤول بعد التأكد من صلاحية حسابه.');
  }catch(e){if(current())set(msg,contactUIError(e))}
 }
 return Object.freeze({open,clear,destroy(){clear();box.remove()}});
}
// Private staff page must only mount after actual verified staff-role read. No
// public route and no role detection by email/name. Contact reveal is deliberate.
export async function mountEmployeeAssignmentInbox({root,enabled=false,auth,db,F,staffGate,confirmAction=msg=>window.confirm(msg),openExternal=url=>location.assign(url)}={}){
 if(!root||enabled!==true||!staffGate?.()||!auth?.currentUser)return null;
 const client=createEmployeeContactInbox({enabled,auth,db,F,staffGate});try{await client.verifyRole()}catch{client.clear();return null}
 const uid=auth.currentUser.uid,box=E('section',null,{class:'card assigned-contact-inbox',lang:'ar',dir:'rtl'}),msg=status(),list=E('div',null,{class:'fields'}),detail=E('section',null,{class:'notice','aria-live':'polite'}),refresh=button('حدّث الاستفسارات المعينة','refresh');
 box.append(E('h2','استفساراتي المعيّنة'),E('p','الرقم أدخله العميل بنفسه ولم نتحقق من ملكيته. اعرض رقمًا واحدًا فقط عند الحاجة، ولا تشاركه أو تنسخه خارج المتابعة.',{class:'notice'}),msg,refresh,list,detail);root.append(box);
 let dead=false,selected=null,timer=null,stopLead=null,sequence=0;
 const alive=()=>!dead&&auth.currentUser?.uid===uid&&staffGate();
 const clearDetail=()=>{sequence++;selected=null;if(timer)clearTimeout(timer);timer=null;if(stopLead)stopLead();stopLead=null;detail.replaceChildren()};
 async function reveal(row){
  clearDetail();const mine=sequence;set(msg,'جاري التأكد من التعيين والموافقة…');
  try{
   const result=await client.reveal(row.source,row.leadUid);if(!alive()||mine!==sequence)return;
   selected={row,shown:result};detail.replaceChildren(E('h3','وسيلة التواصل للاستفسار المعين'),E('p',result.warning),E('p',result.phone,{dir:'ltr','data-field':'contact-phone'}),E('p',services[result.service]||'استفسار من حساب عميل'));
   const text=E('textarea',null,{'aria-label':'راجع نص واتساب قبل فتحه',maxlength:600});text.value='السلام عليكم، معاك فريق سفير. بنراجع الاستفسار اللي حضرتك قدمته.';
   const call=button('افتح الاتصال','manual-call',''),whats=button('افتح واتساب (المراجعة والإرسال عليك)','manual-whatsapp');
   async function manual(kind){
    if(!alive()||!selected)return;const shown=selected,oldSequence=sequence;
    if(!confirmAction(kind==='call'?'تفتح تطبيق الاتصال بنفسك؟':'راجع النص. تفتح واتساب فقط بدون إرسال تلقائي؟'))return;
    try{const again=await client.reveal(row.source,row.leadUid);if(!alive()||!selected||sequence!==oldSequence||again.phone!==shown.shown.phone){clearDetail();return}const url=manualContactURL(again.phone,kind,kind==='whatsapp'?text.value:'');clearDetail();openExternal(url)}
    catch(e){clearDetail();set(msg,contactUIError(e))}
   }
   call.onclick=()=>manual('call');whats.onclick=()=>manual('whatsapp');detail.append(E('label','نص واتساب المقترح (اختياري وقابل للتعديل)'),text,call,whats);
   set(msg,'الرقم ظاهر مؤقتًا. لازم تراجع قبل إجراء التواصل.');
   timer=setTimeout(()=>clearDetail(),60000);
   const stop=await client.watchRevealed(row.source,row.leadUid,result.updatedAt,()=>{clearDetail();set(msg,'الموافقة أو بيانات الاستفسار اتغيّرت. اعرض الرقم بعد تحديث الحالة.')});
   if(mine!==sequence||!alive())stop();else stopLead=stop;
  }catch(e){if(alive()&&mine===sequence){clearDetail();set(msg,contactUIError(e))}}
 }
 async function load(){clearDetail();list.replaceChildren();refresh.disabled=true;set(msg,'جاري تحميل التعيينات…');
  try{await client.verifyRole();const rows=(await Promise.all([client.listOwn('guest'),client.listOwn('customer')])).flat();if(!alive())return;
   for(const row of rows){const block=E('div',null,{class:'card assigned-contact-row'}),label=row.source==='guest'?'استفسار زائر':'استفسار حساب Google';block.append(E('b',label),E('small',time(row.updatedAt)));const open=button('اعرض الرقم بإذن العميل','reveal-contact');open.onclick=()=>reveal(row);block.append(open);list.append(block)}
   set(msg,rows.length?'اختار استفسار من التعيينات الحالية.':'مفيش استفسارات معيّنة لحسابك دلوقتي.');
  }catch(e){if(alive()){clearDetail();set(msg,contactUIError(e))}}
  finally{if(alive())refresh.disabled=false}
 }
 refresh.onclick=load;
 const hide=()=>{if(document.hidden)clearDetail()},blur=()=>clearDetail();
 document.addEventListener('visibilitychange',hide);window.addEventListener('blur',blur);
 try{for(const source of ['guest','customer'])await client.watchAssignments(source,ids=>{if(selected&&selected.row.source===source&&!ids.includes(selected.row.leadUid))clearDetail()},()=>{clearDetail();list.replaceChildren();set(msg,'تم تغيير الصلاحية أو التعيينات. حدّث القائمة.')});
  await client.watchRole(()=>{clearDetail();list.replaceChildren();set(msg,'صلاحية المتابعة غير متاحة دلوقتي.')});
 }catch{clearDetail()}
 await load();
 return Object.freeze({refresh:load,clear(){dead=true;clearDetail();client.clear();document.removeEventListener('visibilitychange',hide);window.removeEventListener('blur',blur);box.remove()}});
}
