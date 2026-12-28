(() => {
  'use strict';
  const btn=document.getElementById('articleShare'), status=document.getElementById('articleShareStatus'), fallback=document.getElementById('articleShareFallback'), caption=document.getElementById('articleCaption'), copy=document.getElementById('articleCopy');
  if(!btn||!status||!fallback||!caption||!copy)return;
  const h=document.querySelector('.articleStandaloneNext h1'), desc=document.querySelector('.articleStandaloneNext .blogExcerpt');
  if(!h||!desc)return;
  const title=h.textContent.trim(), url=btn.dataset.url;
  const text='📚 '+title+'\n\n'+desc.textContent.trim()+'\n\nمدونة سفير الحرمين · رحلة تليق بمقامك\n'+url;
  let file=null, loading=false;
  caption.value=text;
  async function prepare(){
    if(file||loading)return;
    loading=true;
    try {
      const target=new URL(btn.dataset.image,location.href);
      if(target.origin!==location.origin)throw Error('origin');
      const res=await fetch(target,{credentials:'same-origin'});
      if(!res.ok)throw Error('image');
      const blob=await res.blob();
      if(!blob.size||blob.type!=='image/jpeg')throw Error('image');
      file=new File([blob],target.pathname.split('/').pop(),{type:'image/jpeg'});
    }catch(_){file=null}finally{loading=false}
  }
  async function copyText(){
    try{await navigator.clipboard.writeText(text);return true}catch(_){return false}
  }
  async function showFallback(){
    fallback.hidden=false;
    const copied=await copyText();
    status.textContent=copied?'تم نسخ الكابشن والرابط. احفظ الصورة وأرفقها مع الرسالة.':'احفظ الصورة وانسخ الكابشن يدويًا وأرفقهما معًا. لم يتم إرسال أي شيء.';
  }
  btn.addEventListener('click',async()=>{
    if(!file){
      if(loading){status.textContent='جارٍ تجهيز صورة المقال. اضغط مرة أخرى بعد لحظات.';return}
      status.textContent='جارٍ تجهيز صورة المقال…';
      await prepare();
      if(file){status.textContent='الصورة جاهزة. اضغط للمشاركة بالصورة والتفاصيل.';return}
      fallback.hidden=false;
      status.textContent='تعذر تجهيز الصورة الآن. يمكنك حفظها من الرابط ثم نسخ الكابشن؛ لم تتم المشاركة.';
      return;
    }
    const payload={title,text,files:[file]};
    try{
      if(navigator.share&&navigator.canShare&&navigator.canShare(payload)){
        await navigator.share(payload);
        status.textContent='تم تجهيز مشاركة الصورة والتفاصيل.';
        return;
      }
    }catch(e){if(e&&e.name==='AbortError'){status.textContent='تم إلغاء المشاركة.';return}}
    // Technical fallback only: never open a text-only share or message composer.
    const link=document.createElement('a');
    const blobURL=URL.createObjectURL(file);
    link.href=blobURL;link.download=file.name;document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(blobURL),60000);
    await showFallback();
  });
  copy.addEventListener('click',async()=>{
    const ok=await copyText();
    if(!ok){caption.focus();caption.select()}
    status.textContent=ok?'تم نسخ الكابشن والرابط. أرفق الصورة عند الإرسال.':'حددنا النص لتنسخه يدويًا. أرفق الصورة عند الإرسال.';
  });
  prepare();
})();
