const govs='الإسكندرية|القاهرة|البحيرة|الجيزة|مطروح|الغربية|الدقهلية|الشرقية|القليوبية|المنوفية|كفر الشيخ|دمياط|بورسعيد|الإسماعيلية|السويس|الفيوم|بني سويف|المنيا|أسيوط|سوهاج|قنا|الأقصر|أسوان|البحر الأحمر|الوادي الجديد|شمال سيناء|جنوب سيناء'.split('|');
let region='',firmRegion='';function profile(name){return alexProfile(name)||{gov:'',reg:''}}
function govOptions(selected,empty){
 return '<option value="">'+empty+'</option>'+govs.map(g=>'<option '+(selected===g?'selected':'')+'>'+g+'</option>').join('')
}
function profileCard(g){
 const p=profile(g.name);
 return '<section class="card identity">'+companyLogo(g.name,true)+'<div class="idTop">ملف الشركة</div>'+(p.license?line('رقم الترخيص السياحي',p.license)+line('الفئة',p.category||'غير محددة')+'<small>بيانات الترخيص من الدليل المسجل. التحقق من الترخيص الساري والنشاط قبل الحجز ضروري.</small>':'<small>هوية الجهة المعروضة حسب البرنامج المنشور.</small>')+navigate('contact','للحجز والاستفسار تواصل مع سفير الحرمين','primary full')+'</section>';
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
