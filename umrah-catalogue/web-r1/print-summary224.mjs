/* Explicit local print preview; no account state, network submission, QR, or ticket generation. */
const ROOT='https://safiralharamain.com/umrah-catalogue/web-r1/';
function officialLink(value){
 try{
  const u=new URL(value,ROOT);
  if(u.origin!=='https://safiralharamain.com'||!u.pathname.startsWith('/umrah-catalogue/web-r1/'))return ROOT;
  const trip=u.searchParams.get('trip');u.search='';u.hash='';
  if(trip&&/^[A-Za-z0-9_-]{1,120}$/.test(trip))u.searchParams.set('trip',trip);
  return u.href;
 }catch(_){return ROOT}
}
export async function fillPrintWindow224(win,{title,lines,url,valid}){
 if(!win||win.closed||!valid())throw Error('stale');
 // Use a same-origin blank shell so inherited about:blank CSP/origin differences
 // do not block the print stylesheet. The shell URL contains no request data.
 let d=null;
 for(let i=0;i<100;i++){
  if(win.closed||!valid())throw Error('stale');
  try{if(win.location.href===ROOT+'print-summary224.html'&&win.document.readyState==='complete'&&win.document.querySelector('link[data-print-css224]')?.sheet){d=win.document;break}}catch(_){}
  await new Promise(resolve=>setTimeout(resolve,50));
 }
 if(!d)throw Error('print-shell-unavailable');
 win.opener=null;
 const make=(tag,text,cls)=>{const e=d.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
 d.documentElement.lang='ar';d.documentElement.dir='rtl';d.title='ملخص سفير للمراجعة';
 d.body.replaceChildren();
 const paper=make('main',null,'safirPrintPaper224');
 const head=make('header');head.append(make('p','أصل المقام · سفير الحرمين','printBrand224'),make('h1','ملخص استفسار للمراجعة'),make('h2',String(title||'استفسار من سفير')));
 paper.append(head);
 const list=make('ul',null,'printRows224');for(const line of lines){if(typeof line==='string'&&line.trim())list.append(make('li',line.trim()))}
 if(list.childElementCount)paper.append(list);else paper.append(make('p','لا توجد تفاصيل محددة في هذا الملخص. راجع استفسارك مع فريق سفير.'));
 const caveat=make('p','ليس تذكرة سفر أو تأكيد حجز أو إيصال دفع. السعر والتوفر حسب تأكيد الجهة المنفذة.','printCaveat224');
 paper.append(caveat,make('p','رابط سفير: '+officialLink(url),'printLink224'));
 const actions=make('div',null,'printActions224'),print=make('button','اطبع الملخص / احفظ PDF'),close=make('button','إغلاق المعاينة'),status=make('p','اختار الطباعة أو حفظ PDF من خيارات المتصفح إن كانت متاحة.','printStatus224');
 print.type=close.type='button';status.setAttribute('role','status');
 actions.append(print,close,status);paper.append(actions);d.body.append(paper);
 print.addEventListener('click',()=>{if(!valid()){print.disabled=true;status.textContent='الاختيارات اتغيّرت. اقفل المعاينة وجهّز ملخصًا جديدًا.';return}try{win.print()}catch(_){status.textContent='الطباعة مش متاحة في المتصفح ده. اقفل المعاينة واستخدم الصورة الموجودة في سفير.'}});
 close.addEventListener('click',()=>win.close());
 return paper;
}