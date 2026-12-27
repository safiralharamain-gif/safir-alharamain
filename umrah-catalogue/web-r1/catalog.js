demo.push({id:'demo3',title:'عمرة ١٥ يوم',hotel:'برج الخير',area:'مكة المكرمة',period:'٢٦ أكتوبر',days:15,prices:[37500,39500,43500]})
demo.forEach((o,i)=>o.company=i%2?'شركة تجريبية ب':'شركة تجريبية أ')
let chosenFirm='',firmQuery='',lastFirmTab='companies',officeFilter=''
const companyName=o=>canonicalFirmName100(o.company,o.license)
const groupKey=n=>n.trim().replace(/\s+/g,' ').toLowerCase()
const searchNorm=s=>norm(s).replace(/[\u0640\u064b-\u0652]/g,'').replace(/\s+/g,' ')
function directory(a,extras=[]){
 let groups=new Map()
 for(let raw of extras.concat(a.filter(o=>!offerFirmConflict100(o)).map(companyName))){
  const name=canonicalFirmName100(raw);const key=groupKey(name)
  if(!groups.has(key))groups.set(key,{key,name,offers:[]})
 }
 for(let o of a){const k=groupKey(companyName(o));if(!groups.has(k))groups.set(k,{key:k,name:companyName(o),offers:[]});groups.get(k).offers.push(o)}
 return Array.from(groups.values()).sort((a,b)=>a.name.localeCompare(b.name,'ar'))
}
function companies(){
 return '<h2>شركات وعروض سفير</h2><div class="national46Tabs"><button type="button" onclick="go(&quot;national46&quot;)">دليل مصر بالكامل</button><button class="selected46" type="button">شركات وعروض سفير</button></div><p class="sub">'+firmCount105()+' جهة في دليل سفير · '+publicOfferFirmCount107()+' جهة لها برامج منشورة. عدد الفروع لا يساوي عدد الشركات.</p>'+firmGeo45()+'<div class="webCompanyFiltersR2"><select id="firmGovSelect45" class="byGov" aria-label="محافظة الشركة" onchange="firmGov45(this.value)">'+govOptions(firmRegion,'كل المحافظات · الإسكندرية أولًا')+'</select><input id="findFirm" type="search" aria-label="بحث عن شركة أو ترخيص" placeholder="اسم الشركة أو رقم الترخيص" value="'+esc(firmQuery)+'" oninput="firmQuery=this.value;firmPage=1;showFirms()"><label>عرض الدليل<select id="firmStatus107" onchange="firmStatus107Set(this.value)">'+[['all','كل الشركات'],['offers','لديها برامج'],['incomplete','بيانات تحتاج استكمال']].map(([key,label])=>'<option value="'+key+'" '+(firmStatus107===key?'selected':'')+'>'+label+'</option>').join('')+'</select></label><label><input type="checkbox" '+(onlyCompanyFavorites?'checked':'')+' onchange="onlyCompanyFavorites=this.checked;firmPage=1;showFirms()"> الشركات المفضلة</label><div id="firmExtra45">'+firmExtraControls45()+'</div></div><div id="firms"></div>'+partner45()+firmNext45();
}
function openFirm(el){companyTripBack112=null;chosenFirm=el.dataset.key;lastFirmTab=active==='companies'?'companies':'home';go('firm')}
function showFirms(){
 let a=publicFirms105();
 let rows=a.filter(g=>branchMatches102(profile(g.name),firmRegion)&&(!onlyOffers||g.offers.length)&&firmStatusMatch107(g)&&(!onlyCompanyFavorites||isFavoriteFirm100(g.key))&&(normalize091(g.name+' '+companyLicense(g.name)).includes(normalize091(firmQuery))||normalize091(firmDistrictName45(g.name)).includes(normalize091(firmQuery)))&&firmExtraMatch45(g)).sort(firmCompare45);
 const size=20,max=Math.max(1,Math.ceil(rows.length/size));firmPage=Math.min(max,Math.max(1,firmPage));
 $('firms').innerHTML=firmStatusChips45()+'<p class="sub space">عدد النتائج · '+rows.length+'</p>'+(onlyCompanyFavorites?savedUnavailableNotice105(companyFavorites.filter(k=>!a.some(g=>groupKey(canonicalFirmName100(k))===g.key)).length):'')+ (rows.slice((firmPage-1)*size,firmPage*size).map(g=>{
 let prices=g.offers.filter(o=>!partialCost106(o)).reduce((a,o)=>a.concat(o.prices),[]).filter(Boolean),r=alexProfile(g.name);
 return '<button class="firmRow" data-key="'+esc(g.key)+'" onclick="openFirm(this)">'+companyLogo(g.name)+'<span><strong>'+esc(g.name)+'</strong><small>'+esc('المقر: '+(profile(g.name).gov||'غير محدد')+(firmDistrictName45(g.name)?' · '+firmDistrictName45(g.name):''))+' · '+(g.offers.length?'عدد البرامج '+g.offers.length:'لم نتحقق من عرض منشور حديثًا')+'</small>'+(r?'<span class="licensed">ترخيص '+esc(r.license)+' · فئة '+esc(r.category)+'</span>':'')+(r&&govVerified111[r.license]?'<small class="licensed">مطابقة بيانات الوزارة · 26 ديسمبر</small>':'')+(r?.directoryScope111==='HBEOutside'?'<small>من خارج الإسكندرية · رحلات برج العرب</small>':'')+(r?branchSummary102(r):'')+(!verifiedLogo105(g.name,companyLicense(g.name))?'<small>الشعار قيد التحقق</small>':'')+(prices.length?'<b>من '+fmt(Math.min(...prices))+' للفرد</b>':g.offers.some(o=>o.estimateOnly106)?'<small>سعر يبدأ من · يحتاج تأكيدًا</small>':'')+'</span><span class="chev">‹</span></button>'
 }).join('')||'<p class="empty">لا توجد شركات مطابقة حاليًا</p>')+(max>1?'<div class="dirPager">'+btn('السابق',"firmPage--;showFirms()")+'<span>'+firmPage+' / '+max+'</span>'+btn('التالي',"firmPage++;showFirms()")+'</div>':'');
}
function publicBank(f){return f&&Array.isArray(f.companies)?f.companies.filter(x=>typeof x==='string'&&x.trim()&&x.length<=180):[]}
function companyLink(o){
 return `<button class="brandLink" data-key="${esc(groupKey(companyName(o)))}" onclick="openFirm(this)">${icon(1)}${esc(companyName(o))}${areaFor(o)?' · '+esc(areaFor(o)):''} ‹</button>`
}
function firm(){
 const g=publicFirms105().find(x=>x.key===chosenFirm)
 if(!g)return head('الشركة غير متاحة')+navigate('companies','كل الشركات','primary')
 return head(esc(g.name))+btn(isFavoriteFirm100(g.key)?'♥ محفوظة في مفضلة الشركات':'♡ احفظ الشركة','companyFavToggle(chosenFirm)','full')+profileCard(g)+'<div class="row space"><b>عدد البرامج · '+g.offers.length+'</b>'+btn('كل الشركات','allCompanies()','minor')+'</div>'+roomSelect('render()')+(g.offers.length?btn('معاينة كتالوج الشركة','openFirmCatalog100()','full minor'):'') +group66Summary(g)+group66Checkbox()+'<div class="space">'+(group66Rows(g.offers)||'<p>لم نتحقق من عرض منشور حديثًا لهذه الشركة؛ لا يعني ذلك عدم وجود رحلات.</p>')+'</div>'
}
const mainTabs=['home','companies','compare','fav','more']
const labels=['البرامج','الشركات','المقارنة','المفضلة','خدماتك']
const art=[paths[0],'M3 21H21M5 21V3H15V21M15 10H20V21M8 7H9M11 7H12M8 11H9M11 11H12M9 21V16H11V21','M2 4H5L8 16H19L22 7H6M11 20A1 1 0 1 1 9 20A1 1 0 1 1 11 20M19 20A1 1 0 1 1 17 20A1 1 0 1 1 19 20',paths[2],'M4 6H20M4 12H20M4 18H20']
function icon(i){return `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${art[i]}"/></svg>`}
function drawTabs(){
 let selected=['firm','national46','nationalCompany46'].includes(active)?'companies':active==='summary'?'compare':active==='details'?prev:active
 if(SAFIR_LIVE42){$('nav').innerHTML=mainTabs.map((t,i)=>navigate(t==='companies'?'national46':t,`<span class="symbol">${icon(i)}${t==='compare'&&availableCart105().length?'<b class="counter">'+availableCart105().length+'</b>':''}</span><span>${i===0?'الرئيسية':labels[i]}</span>`,(mainTabs.includes(selected)?selected:'more')===t?'sel':'')).join('');const homeTab=$('nav').querySelector('button');if(homeTab)homeTab.setAttribute('onclick','goHomeWebR2()');const menu=$('nav').querySelector('button:last-child');if(menu)menu.setAttribute('onclick','openPortal47()');return}
 $('nav').innerHTML='<button onclick="goHomeWebR2()">الرئيسية</button>'+mainTabs.map((t,i)=>navigate(t==='companies'?'national46':t,`<span class="symbol">${icon(i)}${t==='compare'&&availableCart105().length?'<b class="counter">'+availableCart105().length+'</b>':''}</span><span>${labels[i]}</span>`,(mainTabs.includes(selected)?selected:'more')===t?'sel':'')).join('');const programTab=$('nav').querySelectorAll('button')[1];if(programTab)programTab.setAttribute('onclick','goProgramsWebR2()');const menu=$('nav').querySelector('button:last-child');if(menu)menu.setAttribute('onclick','openPortal47()')
}
function more(){
 const groups=[
 ['اختيار ومقارنة','اختر اللي يناسبك وقارن البرامج',[['market117Page','مؤشر الأسعار وصياد الفرص'],['explorer118Page','دليل الفنادق والرحلات القريبة ومخطط المجموعة'],['advisor117Page','مش عارف تختار؟ خلينا نساعدك'],['matcher','اختار عمرتك بالميزانية'],['borg102','برامج من مطار برج العرب'],['leavePage102','عمرتي في إجازتي'],['ad','قارن بصورة إعلان'],['recent09','عروض راجعناها مؤخرًا'],['custom','اطلب برنامج يناسبك']]],
 ['حاسبات','خطط للتكلفة قبل الحجز',[['calc','حاسبة تكلفة الأسرة'],['doorPage102','التكلفة من باب البيت'],['paymentPage102','المقدم والقسط'],['money09','ميزانية المصروفات']]],
 ['رحلة المعتمر','كل أدوات رحلتك في مكان واحد',[['travel103','أدواتي أثناء العمرة'],['trip09','رحلتي الخاصة'],['guides','رفيق المعتمر والحاج']]],
 ['المجلس والتعلم','اللقاءات والأسئلة والإرشاد',[['majlis106Main','مجلس سفير الحرمين']]],
 ['المواسم','العروض السابقة والاستعداد',[['archive108','الأرشيف الموسمي'],['season108','استعد للموسم القادم']]],
 ['الإعدادات والتواصل','القراءة، البيانات، والمساعدة',[['settings09','راحة القراءة'],['hiddenPage102','البرامج المخفية واستعادتها'],['membership','العضوية وبيانات الشركات'],['contact','تواصل مع سفير الحرمين'],['welcome','شاشة الترحيب']]]
 ];
 return head('كل الخدمات')+safirLocalTools42()+'<section class="card firmNext45"><h3>اختصاراتك</h3><small>المفضلة والمقارنات محفوظة محليًا على الجهاز.</small><div class="actions">'+navigate('fav','المفضلة','minor')+navigate('compare','المقارنة','minor')+navigate('trip09','رحلتي','minor')+navigate('custom','صمّم رحلتك','minor')+navigate('explorer118Page','الفنادق','minor')+'</div></section>'+'<p class="shopHubLead110">اختار القسم اللي تحتاجه، وباقي الأدوات هتفضل في مكانها.</p><section class="legacyHub36" aria-label="خدمات السفر"><div><b>خدمات سفير الحرمين السياحية</b><small>الحج، الرحلات الداخلية، حجز الفنادق والطيران، والتأشيرات والباركود والنقل.</small></div><div class="legacyHub36links"><a href="services/">كل الخدمات السياحية</a><a href="services/travel.html">الرحلات الداخلية</a><a href="services/gallery.html">صور رحلاتنا</a><a href="services/guides.html">دليل العمرة والحج</a><a href="services/faq.html">الأسئلة الشائعة</a><a href="services/about.html">من نحن</a></div></section><div class="webServicesGridR2">'+groups.map(([title,desc,items],i)=>'<details class="shopGroup110" '+(i===0||window.innerWidth>=900?'open':'')+'><summary><b>'+title+'</b><small>'+desc+'</small></summary><div class="shopHubLinks110">'+items.map(([t,l])=>navigate(t,l+' <span aria-hidden="true">‹</span>')).join('')+'</div></details>').join('')+'</div><section class="card shopHubFoot110">'+btn('الشركات المفضلة','showSavedCompanies()','full')+'<small>تصفّح البرامج والشركات والخدمات من مكان واحد.</small></section>'
}
function cartKey(){return viewLocal?'localCart':isDemo()?'demoCart':'liveCart'}
function getCart(){return read(cartKey(),read('pair',[]))}
function persistCart(){save(cartKey(),pair);save('pair',pair)}
function clearCart(){if(confirm('تفريغ سلة المقارنة؟')){pair=[];persistCart();go('compare')}}
function compare(a){
 const rows=compareOrder102(pair.map(id=>a.find(o=>o.id===id)).filter(o=>o&&!partialCost106(o)))
 let top=head('سلة المقارنة')+savedUnavailableNotice105(unavailableSaved105(pair,a))
 if(!rows.length)return top+'<section class="card empty"><h3>السلة فاضية</h3><p class="sub space">اختار «+ قارن» على أي برنامج حتى لو من أكتر من شركة.</p>'+navigate('companies','شوف الشركات','primary')+navigate('home','كل البرامج','full')+'</section>'+navigate('ad','قارن بصورة إعلان','full')
 return top+roomSelect('render()')+'<div class="actions space">'+(rows.length>1?navigate('summary','قارن الآن ('+rows.length+')','primary'):navigate('home','أضف برنامجًا','primary'))+navigate('companies','شركات أخرى','minor')+'</div>'+
 '<div class="webCompareGridR2">'+rows.map(o=>`<section class="card picked"><span class="sub">${esc(companyName(o))}</span><h3>${esc(o.title)}</h3><p class="sub">${esc(o.period)} · ${esc(o.hotel)}</p><strong class="price">${fmt(o.prices[room])}</strong><small> للفرد</small><div class="actions"><button onclick="go('details','${o.id}')">التفاصيل</button><button class="danger" onclick="toggle('${o.id}')">إزالة</button></div><button class="full" onclick="pinCompare102('${o.id}')">${pin102===o.id?'إلغاء تثبيت المرجع':'ثبّت كمرجع للمقارنة'}</button></section>`).join('')+'</div>'+btn('تفريغ السلة','clearCart()','full danger')+navigate('ad','قارن بصورة إعلان','full')
}
function webCompareTableR2(rows){
 const cols=[['السعر للفرد',o=>fmt(o.prices[room])],['موعد السفر',o=>o.period],['مدة الرحلة',o=>o.days?o.days+' يومًا':'غير معلن'],['مطار السفر',o=>o.airport],['شركة الطيران',o=>o.flight],['فندق مكة',o=>o.hotel],['فندق المدينة',o=>o.madina],['طريقة السداد',o=>o.installments?'تقسيط معلن':'لم يُعلن تقسيط']];
 return '<div class="webCompareScrollR2" role="region" aria-label="جدول مقارنة البرامج" tabindex="0"><table class="webCompareTableR2"><thead><tr><th>التفاصيل</th>'+rows.map(o=>'<th>'+esc(companyName(o))+'<br><small>'+esc(o.title)+'</small></th>').join('')+'</tr></thead><tbody>'+cols.map(([name,get])=>'<tr><th scope="row">'+name+'</th>'+rows.map(o=>'<td>'+esc(get(o)||'غير معلن')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function summary(a){
 const rows=compareOrder102(pair.map(id=>a.find(o=>o.id===id)).filter(o=>o&&!partialCost106(o)))
 if(rows.length<2)return compare(a)
 
 const breakdown=(title,keys)=>'<details><summary>'+title+'</summary>'+keys.filter(k=>rows.some(o=>o[k])&&differenceField102(rows,k)).map(k=>'<div class="wide">'+esc(fields[k])+'</div>'+rows.map((o,i)=>line((i+1)+' · '+o.title+' / '+companyName(o),o[k])).join('')).join('')+'</details>'
 return head('مقارنة البرامج')+roomSelect('render()')+'<label><input type="checkbox" '+(onlyDifferences102?'checked':'')+' onchange="toggleDiff102(this.checked)"> اعرض اختلافات التفاصيل فقط</label>'+compareNotice119(rows)+
 webCompareTableR2(rows)+'<div class="webCompareGridR2">'+rows.map((o,i)=>`<section class="card"><span class="sub">${i+1} · ${esc(companyName(o))}</span><h3>${esc(o.title)}</h3><div class="sub">${esc(o.hotel)} · ${esc(o.period)}</div><strong class="price">${fmt(o.prices[room])}</strong> ${compareBadge119(o,rows)}${pin102===o.id?'<span class="pill">مرجع مثبت</span>':pinDifference102(o,rows)}</section>`).join('')+'</div>'+
 '<details><summary>كل أسعار التسكين للفرد</summary>'+rows.map(o=>'<div class="wide">'+esc(o.title)+' · '+esc(companyName(o))+'</div>'+rooms.map((r,i)=>line(r,fmt(o.prices[i]))).join('')).join('')+'</details>'+
 familyCompareRows(rows)+breakdown('المواعيد والسفر',['period','days','airport','flight','first'])+breakdown('الفنادق والإقامة',['hotel','area','distance','mekkaDays','madina','madinaDays','meals'])+breakdown('السداد والخدمات',['plan','deposit','months','included','excluded','notes'])+btn('مشاركة المقارنة','shareOffers(pair)','primary')+navigate('compare','تعديل السلة','full')
}
