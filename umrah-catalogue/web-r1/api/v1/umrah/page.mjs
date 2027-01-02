import {readPublicCatalogue} from './reader.mjs';
const q=id=>document.getElementById(id),status=q('status'),out=q('output'),check=q('verify'),download=q('download');
let verified=null;
async function run(){
 check.disabled=true;download.disabled=true;verified=null;out.textContent='';status.textContent='بنتحقق من آخر الكتالوج العام…';
 try{const row=await readPublicCatalogue();verified=JSON.stringify(row,null,2);out.textContent=verified;status.textContent='تم التحقق من '+row.programCount+' برنامج عام. السعر والتوافر النهائي مع الشركة.';download.disabled=false}
 catch(_){status.textContent='النسخة العامة محتاجة تحديث أو الاتصال بالمصدر مش متاح. مش هنعرض بيانات قديمة على إنها حالية. افتح كتالوج سفير للمتابعة.'}
 finally{check.disabled=false}
}
check.addEventListener('click',run);
download.addEventListener('click',async()=>{await run();if(!verified)return;const u=URL.createObjectURL(new Blob([verified],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='safir-public-umrah-verified.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
run();
