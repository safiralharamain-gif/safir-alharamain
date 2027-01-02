/* R206 progressive section navigation: original links/buttons retain their actions. */
(()=>{
'use strict';
const D=document,mq=matchMedia('(min-width:1100px)'),mk=(tag,text,cls)=>{let n=D.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
let opener=null,panel=null,homeNav=null,serial=0;
const goTo=s=>()=>go(s),href=p=>({href:p}),act=(s)=>({action:goTo(s)}),section=(mode)=>({action:()=>{if(active!=='home')go('home');homeReset109();if(mode==='installments')payment154='installments';else if(mode)sortMode=mode;showResults();goProgramsWebR2()}});
const CITY=city=>({action:()=>{window.safirExplorerCity205=city;window.safirExplorerTab66='';go('explorer118Page')}});
const groups={
 'الرئيسية':[['كل الخدمات',act('more')],['مستشار العمرة',act('advisor117Page')],['حسابي',href('services/account.html')]],
 'برامج العمرة':[['كل برامج العمرة',section('')],['عمرة بالتقسيط',section('installments')],['اختار بالميزانية',act('matcher')],['فنادق مكة',CITY('مكة المكرمة')],['فنادق المدينة',CITY('المدينة المنورة')]],
 'الشركات':[['دليل الشركات',act('national46')],['الشركات التي لها عروض',act('companies')],['تحقق من شركة',act('check47')],['دخول الشركات',href('services/company-login.html')],['سجل شركتك',{action:()=>p47Join()}]],
 'الرحلات الداخلية':[['برامج الرحلات الداخلية',href('services/travel.html')],['الفنادق والإقامة',href('services/hotels.html')],['المصيف والفلل',href('services/stay-preview.html')],['النقل',href('services/transport.html')]],
 'الحج':[['برامج واستفسارات الحج',href('services/hajj.html')],['دليل المناسك',href('services/guides.html')],['المصادر الرسمية',act('official47')]],
 'المتجر':[['متجر مستلزمات السفر',href('services/store.html')],['تجهيز الشنطة',act('packing')]],
 'الخدمات':[['دليل الخدمات',act('more')],['الطيران',href('services/flights.html')],['الفنادق والإقامة',href('services/hotels.html')],['التأشيرات',href('services/visa.html')],['الباركود',href('services/barcode.html')],['تواصل معنا',{action:()=>openBooking112()}]],
 'المدونة':[['المقالات والنصائح',href('services/blog.html')],['دليل الوجهات',href('services/haramain-guide.html')],['أدلة اختيار البرامج',href('guides/')],['رفيق المناسك',act('guides')]],
 'المعرض':[['صور الرحلات',href('services/gallery.html')],['الفيديو والبث',href('services/video.html')],['مجلس سفير',act('majlis106Main')]]
};
function close(restore=false){const from=opener;if(from)from.setAttribute('aria-expanded','false');panel?.remove();panel=opener=null;if(restore&&from?.isConnected)from.focus({preventScroll:true})}
function item(label,dst){const n=mk(dst.href?'a':'button',label,'nav205Item');if(dst.href){n.href=dst.href;n.addEventListener('click',()=>close())}else{n.type='button';n.onclick=()=>{close();dst.action()}}return n}
function place(){if(!panel||!opener)return;const r=(opener.closest('.nav205Parent')||opener).getBoundingClientRect(),w=Math.min(310,innerWidth-16);panel.style.width=w+'px';panel.style.left=Math.max(8,Math.min(innerWidth-w-8,(r.left+r.right-w)/2))+'px';panel.style.top=Math.min(Math.max(8,r.bottom+5),innerHeight-128)+'px';panel.style.maxHeight=Math.max(120,innerHeight-parseFloat(panel.style.top)-12)+'px'}
function open(button,label){
 if(button===opener){close(true);return}close();opener=button;button.setAttribute('aria-expanded','true');
 panel=mk('div','','nav205Panel');panel.id='safirNav205Panel';panel.setAttribute('role','region');panel.setAttribute('aria-label',label?'أقسام '+label:'أقسام الموقع');
 if(label){for(const [title,dst] of groups[label])panel.append(item(title,dst))}
 else{for(const [title,links] of Object.entries(groups)){const details=mk('details','','nav205Group'),summary=mk('summary',title);details.append(summary);for(const [name,dst] of links)details.append(item(name,dst));panel.append(details)}}
 D.body.append(panel);place();panel.querySelector('a,button,summary')?.focus({preventScroll:true})
}
function makeToggle(label){const b=mk('button',label?'▾':'أقسام الموقع ▾',label?'nav205Caret':'nav205Mobile');b.type='button';b.setAttribute('aria-label',label?'الأقسام الفرعية: '+label:'أقسام الموقع الفرعية');b.setAttribute('aria-controls','safirNav205Panel');b.setAttribute('aria-expanded','false');b.onclick=()=>open(b,label);return b}
function mount(){
 const nav=D.querySelector('.webPrimary37');
 if(!nav||nav===homeNav)return;homeNav=nav;
 for(const source of Array.from(nav.children)){
  const label=source.textContent.trim();if(!groups[label]||!source.matches('a,button'))continue;
  const wrap=mk('span','','nav205Parent');if(source.classList.contains('webStore55'))wrap.classList.add('nav205Store');
  source.before(wrap);wrap.append(source,makeToggle(label));source.addEventListener('click',()=>close());
 }
 nav.append(makeToggle(''));
}
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&opener){e.preventDefault();e.stopPropagation();close(true)}},true);
D.addEventListener('pointerdown',e=>{if(panel&&!panel.contains(e.target)&&!opener?.contains(e.target))close()},true);
D.addEventListener('focusin',e=>{if(panel&&!panel.contains(e.target)&&!opener?.contains(e.target))close()},true);
D.addEventListener('scroll',e=>{if(panel&&!panel.contains(e.target))place()},true);
window.addEventListener('resize',()=>{if(panel)place()},{passive:true});
mq.addEventListener?.('change',()=>close());
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',mount,{once:true});else mount()
})();