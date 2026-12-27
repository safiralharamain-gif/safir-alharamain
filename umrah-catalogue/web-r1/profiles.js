const govs='الإسكندرية|القاهرة|البحيرة|الجيزة|مطروح|الغربية|الدقهلية|الشرقية|القليوبية|المنوفية|كفر الشيخ|دمياط|بورسعيد|الإسماعيلية|السويس|الفيوم|بني سويف|المنيا|أسيوط|سوهاج|قنا|الأقصر|أسوان|البحر الأحمر|الوادي الجديد|شمال سيناء|جنوب سيناء'.split('|');
let region='',firmRegion='الإسكندرية';function profile(name){return alexProfile(name)||{gov:'',reg:''}}
function govOptions(selected,empty){
 return '<option value="">'+empty+'</option>'+govs.map(g=>'<option '+(selected===g?'selected':'')+'>'+g+'</option>').join('')
}
function profileCard(g){
 let p=profile(g.name);
 return '<section class="card identity">'+companyLogo(g.name,true)+((p.logo||isAslBrand105(g.name))?'<small class="sourceLine">شعار من المصدر الرسمي أو الملف الموثق للشركة</small>':'<small class="sourceLine">الشعار قيد التحقق</small>')+'<div class="idTop">ملف الشركة</div>'+branchProfile102(p)+(firmDistrictName45(g.name)?line('منطقة المقر المسجل',firmDistrictName45(g.name)):'')+(p.license?line('رقم الترخيص السياحي',p.license)+line('الفئة',p.category||'غير محددة')+'<small>'+(alexProfile(g.name)?'بيانات دليل غرفة شركات السياحة · '+esc(p.verifiedDate||'26 ديسمبر 2026')+'. التحقق من الترخيص الساري والنشاط قبل الحجز ضروري.':'رقم مدخل من الإدارة يحتاج تحققًا من السجل الرسمي.')+'</small>':'')+'<div class="row line"><span>السجل التجاري</span><bdi dir="ltr">'+esc(p.reg||'غير مُضاف')+'</bdi></div><details><summary>إظهار العنوان وأرقام التواصل 🔒</summary><p class="sub">هذه البيانات للمشتركين فقط. خدمة العضوية الآمنة لم تُفعّل بعد، ولا توجد أرقام مخزنة داخل التطبيق العام.</p>'+btn('عن العضوية','go(\'membership\')','locked full')+'</details></section>'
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
