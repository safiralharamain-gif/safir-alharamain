const alexProfile=name=>firmResolution100(name).record;
const publicCompanyNames=()=>[...new Set([...publicBank(effectiveFeed()),...directoryRecords102.map(x=>x.name)])];
let onlyOffers=false;
let firmPage=1;
function companyLogo(name,large=false){
 if(isAslBrand105(name))return '<img class="firmLogo'+(large?' bigLogo':'')+'" src="logowide.png" alt="شعار أصل المقام – سفير الحرمين">';
 const p=alexProfile(name);
 if(p&&p.logo&&/^firm\d+\.png$/.test(p.logo))return '<img class="firmLogo'+(large?' bigLogo':'')+'" src="'+esc(p.logo)+'" alt="شعار '+esc(name)+'">';
 return '<span class="seal firmPlaceholder" aria-label="الشعار قيد التحقق"><small>الشعار<br>قيد التحقق</small></span>';
}
function membershipNotice(){notice('إظهار العناوين والأرقام سيكون للمشتركين بعد ربط خدمة العضوية الآمنة. لم تُفعّل الاشتراكات بعد.')}
function companyLicense(name){let p=alexProfile(name);return p?p.license:''}
function branchMatches102(p,gov){return !gov||p.gov===gov||(branchInfo102[p.license]?.branches||[]).some(x=>x.gov===gov)}
function branchSummary102(p){const b=branchInfo102[p.license];return b?'<small class="sourceLine">فروع معلنة: '+esc(b.branches.map(x=>x.gov+(x.count?' ('+x.count+')':'')+(x.sourceTypes?.includes('secondary_unconfirmed')?' · يحتاج تأكيدًا':x.sourceTypes?.includes('company_declared')?' · معلن من الشركة':'')).join(' · '))+'</small>':''}
function branchProfile102(p){const b=branchInfo102[p.license];return '<div class="wide">المقر والفروع</div>'+line('محافظة المقر',p.gov||'غير معلن')+(b?branchSummary102(p):'')+(registryRechecked114[p.license]||govVerified111[p.license]?'<small class="sourceLine">مطابقة رقم الترخيص في مراجعة 26 ديسمبر 2026؛ لا يؤكد اعتماد الرحلة أو سريان الترخيص.</small>':'')+(p.directoryScope111==='HBEOutside'?'<p class="notice">مقر الشركة خارج الإسكندرية؛ رحلات من برج العرب منشورة، وليس لدينا إثبات فرع بالإسكندرية.</p>':'')+(p.directoryScope111==='portalAlex'?'<p class="notice">المقر بالبحيرة، ولم يثبت وجود فرع فعلي بالإسكندرية.</p>':'')}