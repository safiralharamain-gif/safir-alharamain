const govs='الإسكندرية|القاهرة|البحيرة|الجيزة|مطروح|الغربية|الدقهلية|الشرقية|القليوبية|المنوفية|كفر الشيخ|دمياط|بورسعيد|الإسماعيلية|السويس|الفيوم|بني سويف|المنيا|أسيوط|سوهاج|قنا|الأقصر|أسوان|البحر الأحمر|الوادي الجديد|شمال سيناء|جنوب سيناء'.split('|');
let region='',firmRegion='';function profile(name){return alexProfile(name)||{gov:'',reg:''}}
function govOptions(selected,empty){
 return '<option value="">'+empty+'</option>'+govs.map(g=>'<option '+(selected===g?'selected':'')+'>'+g+'</option>').join('')
}
/* Public office addresses only, verified registry identity; no supplier contact or commercial fields. */
const companyOffice120=Object.freeze({"999":{"name":"المحمود للسياحة","registered":"2/9 شارع النصر، المعادي، القاهرة","branches":["مدينة نصر، القاهرة","شبرا، القاهرة","بورسعيد","السويس"]},"2554":{"name":"الدهمه للسياحه","registered":"56 شارع مصطفى النحاس، مدينة نصر، القاهرة (الدور الثاني)"},"2202":{"name":"يونيك ترافيل","registered":"برج كريم، شارع ماهر الناقة، دمنهور، البحيرة","locations":["13 شارع مسجد السد العالي، دمنهور","ميدان الصينية أمام نادي السلام الرياضي، إدكو"]},"1978":{"name":"فيرست ماس انترناشيونال تورز","registered":"38 شارع أبو بكر الصديق، مصر الجديدة، القاهرة (الدور السادس، وحدة 602)","branches":["221 شارع بورسعيد، سبورتنج، الإسكندرية (الدور الثالث، شقة 26)"]},"2184":{"name":"صفا تورز","registered":"655 طريق الحرية، جناكليس، الإسكندرية","locations":["661 طريق الحرية، جناكليس، الإسكندرية"],"branches":["شارع عبد السلام الشاذلي، دمنهور، البحيرة"],"visitCheck":true},"2189":{"name":"داماس ترافيل","registered":"51 شارع بهاء الدين الغتوري، سموحة، الإسكندرية (الدور الثاني، شقة 202)","branches":["16 ب عمارات العبور، صلاح سالم، مصر الجديدة، القاهرة (الدور الثامن)"]}});
function companyOfficePanel120(g,p){const v=companyOffice120[String(p.license||'')];if(!v||v.name!==g.name||!companyVerified115(g.name,p.license))return '';return '<div class="wide" data-company-office120>المقر والفروع</div>'+line('المقر المسجل',v.registered)+(v.locations||[]).map(x=>line('عنوان معلن من الشركة',x)).join('')+(v.branches||[]).map(x=>line('فرع معلن من الشركة',x)).join('')+(v.visitCheck?'<small>عنوان المقر المعلن مختلف عن العنوان المسجل؛ تأكد قبل الزيارة.</small>':'');}
function profileCard(g){
 const p=profile(g.name);
 return '<section class="card identity">'+companyLogo(g.name,true)+'<div class="idTop">'+esc(g.name)+firmBadge115(g.name)+'</div>'+(companyVerified115(g.name,p.license)?line('رقم الترخيص السياحي',p.license)+line('الفئة','أ')+companyBadgeScope115()+companyOfficePanel120(g,p):isAslBrand105(g.name)?'<small>التسويق والمتابعة: أصل المقام – سفير الحرمين. الشركة السياحية المنفذة حسب كل برنامج.</small>':'<small>الجهة المعلنة؛ لم يتم التحقق من بيانات الترخيص.</small>')+navigate('contact','للحجز والاستفسار تواصل مع سفير الحرمين','primary full')+'</section>';
}
function areaFor(o){return profile(companyName(o)).gov}
function priority(g){return g===govs[0]?0:g?1:2}
function welcome(){
 return `<section class="welcome">
 <div class="arch"><div class="crescent"></div><img class="brandWide" src="logowide.png" alt="شعار سفير الحرمين"><div class="filigree">✦</div></div>
 <h1>برامج العمرة</h1><div class="motto">رحلة تليق بمقامك</div>
 <p>قارن بين الشركات والفنادق والأسعار<br>واختار البرنامج اللي يناسبك</p>
 <button class="start" onclick="begin('home')">تصفّح البرامج <span>←</span></button>
 <button class="alex" onclick="begin('companies')">شركات الإسكندرية</button></section>`
}
function begin(t){
 save('introSeen',true)
 if(t==='companies'){firmRegion=govs[0];firmQuery=''}
 go(t)
}
function allCompanies(){firmDistrict45='';firmPart45='any';firmQuery=firmRegion='';onlyOffers=false;firmStatus107='all';onlyCompanyFavorites=false;firmPage=1;go('companies')}
